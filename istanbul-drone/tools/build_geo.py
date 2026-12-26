"""Ham coğrafi veriyi oyunun okuduğu küçük dosyalara çevirir.

Kullanım:  python3 build_geo.py <fetch_geo.py çıktı klasörü>
Gerekli:   pip install pyarrow numpy scipy pillow shapely

Koordinatlar: metre, x = doğu, n = kuzey, başlangıç noktası (28.975 D, 41.012 K).
"""
import json
import math
import os
import struct
import sys
import time

import numpy as np
import pyarrow.parquet as pq
import shapely
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
from shapely import STRtree
from shapely.ops import linemerge, unary_union

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "web", "static", "data")
os.makedirs(OUT, exist_ok=True)
Image.MAX_IMAGE_PIXELS = None

LON0, LAT0 = 28.975, 41.012
KX, KY = 111320 * math.cos(math.radians(LAT0)), 111050
X0, X1, N0, N1 = -2688, 6016, -2560, 4992           # dünya sınırları
CX0, CN0, CS = -1850, -1400, 3072                     # ayrıntılı çekirdek kare
DEM_STEP = 16
WORLD = shapely.box(X0, N0, X1, N1)
CORE = shapely.box(CX0, CN0, CX0 + CS, CN0 + CS)
t0 = time.time()


def log(*a):
    print(f"[{time.time() - t0:5.1f}s]", *a, flush=True)


def proj(a):
    return np.c_[(a[:, 0] - LON0) * KX, (a[:, 1] - LAT0) * KY]


def load(name, cols):
    t = pq.read_table(os.path.join(SRC, name + ".parquet"), columns=cols + ["geometry"]).to_pydict()
    g = shapely.transform(shapely.from_wkb(t["geometry"]), proj)
    keep = shapely.intersects(g, WORLD)
    d = {c: [v for v, k in zip(t[c], keep) if k] for c in cols}
    if "names" in d:
        d["names"] = [(n or {}).get("primary") or "" for n in d["names"]]
    d["g"] = g[keep]
    return d


def hash01(x, y, k=0):
    h = (int(x * 7) * 73856093) ^ (int(y * 7) * 19349663) ^ (k * 83492791)
    h = (h ^ (h >> 13)) * 1274126177 & 0xFFFFFFFF
    return ((h ^ (h >> 16)) & 0xFFFF) / 65536


def polys(g):
    if g.geom_type == "Polygon":
        yield g
    elif hasattr(g, "geoms"):
        for q in g.geoms:
            yield from polys(q)


def lines(g):
    if g.geom_type == "LineString":
        yield g
    elif hasattr(g, "geoms"):
        for q in g.geoms:
            yield from lines(q)


bld = load("building", ["names", "class", "height", "num_floors"])
seg = load("segment", ["names", "class", "subtype", "road_flags", "rail_flags"])
use = load("land_use", ["names", "class", "subtype"])
land = load("land", ["class", "subtype"])
inf = load("infrastructure", ["names", "class", "height"])
wat = load("water", ["class", "subtype"])


def surface(g, flags):
    """Hattın tünelde kalan kısımlarını atar."""
    for f in flags or []:
        if "is_tunnel" in (f.get("values") or []):
            a, b = f.get("between") or (0, 1)
            if g.geom_type != "LineString":
                return shapely.LineString()
            cut = shapely.ops.substring(g, a, b, normalized=True)
            g = g.difference(cut.buffer(0.3)) if b - a < 0.999 else shapely.LineString()
    return g


import shapely.ops  # noqa: E402
# Kapalıçarşı'nın üstü örtülü sokakları veride "tünel" sayılır; çarşının sınırı bunlardan çıkar
kc = shapely.box(-662, -246, -470, -62)
kc_lanes = [g for g, c in zip(seg["g"], seg["class"]) if c in ("footway", "pedestrian") and kc.contains(g)]
seg["g"] = np.array([surface(g, a or b) for g, a, b in zip(seg["g"], seg["road_flags"], seg["rail_flags"])])
keep = [not g.is_empty for g in seg["g"]]
seg = {k: ([v for v, q in zip(seg[k], keep) if q] if k != "g" else seg["g"][np.array(keep)]) for k in seg}
log("yüklendi", len(bld["g"]))

# ---------------------------------------------------------------- deniz / kıyı
sea = unary_union([g for g, c in zip(wat["g"], wat["class"])
                   if c == "ocean" and g.geom_type in ("Polygon", "MultiPolygon")]).intersection(WORLD)
coast = []
frame = WORLD.exterior.buffer(1.5)
for p in polys(sea):
    for ring in [p.exterior, *p.interiors]:
        for l in lines(linemerge([q for q in lines(ring.difference(frame))]) if ring.intersects(frame) else shapely.LineString(ring.coords)):
            l = l.simplify(0.8)
            if l.length > 12:
                coast.append(np.asarray(l.coords))
log("kıyı parçaları", len(coast), sum(len(c) for c in coast))


def raster(shape, x0, n1, s, items, ss=1, mode="L", bg=0):
    """items: (geom, değer[, çizgi genişliği m]) listesini piksel görüntüsüne çizer."""
    h, w = shape
    im = Image.new(mode, (w * ss, h * ss), bg)
    d = ImageDraw.Draw(im)
    k = s * ss
    for it in items:
        g, v = it[0], it[1]
        if len(it) > 2:
            wd = max(1, int(round(it[2] * k)))
            for l in lines(g):
                c = [((a - x0) * k, (n1 - b) * k) for a, b in l.coords]
                d.line(c, fill=v, width=wd, joint="curve")
                if wd > 3:
                    r = wd / 2
                    for a, b in (c[0], c[-1]):
                        d.ellipse([a - r, b - r, a + r, b + r], fill=v)
        else:
            for p in polys(g):
                d.polygon([((a - x0) * k, (n1 - b) * k) for a, b in p.exterior.coords], fill=v)
    if ss > 1:
        im = im.resize((w, h), Image.BOX)
    return np.asarray(im).astype(np.float32)


# Deniz maskesi (deliklerle birlikte) 2 m çözünürlükte -> işaretli uzaklık
S2 = 0.5
sh2 = (int((N1 - N0) * S2), int((X1 - X0) * S2))
im = Image.new("L", (sh2[1] * 2, sh2[0] * 2), 0)
dr = ImageDraw.Draw(im)
for p in polys(sea):
    dr.polygon([((a - X0), (N1 - b)) for a, b in p.exterior.coords], fill=255)
    for r in p.interiors:
        dr.polygon([((a - X0), (N1 - b)) for a, b in r.coords], fill=0)
seam = np.asarray(im.resize((sh2[1], sh2[0]), Image.BOX)) > 127
sdf = (ndi.distance_transform_edt(~seam) - ndi.distance_transform_edt(seam)) / S2   # + kara, - deniz
sd4 = sdf[::2, ::2]
Image.fromarray(np.clip(128 + sd4 * 6, 0, 255).astype(np.uint8)).save(os.path.join(OUT, "coast.png"), optimize=True)
log("kıyı uzaklığı", sd4.shape)

# ---------------------------------------------------------------- yükseklik
T = np.zeros((7 * 256, 7 * 256), np.float32)
for i in range(7):
    for j in range(7):
        a = np.asarray(Image.open(os.path.join(SRC, "dem", f"{9508 + i}_{6138 + j}.png")).convert("RGB")).astype(np.float32)
        T[j * 256:j * 256 + 256, i * 256:i * 256 + 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
T = np.maximum(T, 0)
nx, nn = (X1 - X0) // DEM_STEP + 1, (N1 - N0) // DEM_STEP + 1
gx, gn = np.meshgrid(X0 + np.arange(nx) * DEM_STEP, N0 + np.arange(nn) * DEM_STEP)
lon, lat = gx / KX + LON0, np.radians(gn / KY + LAT0)
Z = 2 ** 14
px = ((lon + 180) / 360 * Z - 9508) * 256
py = ((1 - np.log(np.tan(lat) + 1 / np.cos(lat)) / math.pi) / 2 * Z - 6138) * 256
dem = ndi.map_coordinates(ndi.gaussian_filter(T, 3.2), [py, px], order=1)
sd = ndi.map_coordinates(sdf, [np.clip((N1 - gn) * S2, 0, sh2[0] - 1), np.clip((gx - X0) * S2, 0, sh2[1] - 1)], order=1)
k = np.clip(sd / 60, 0, 1)
dem = 1.7 + np.maximum(dem - 1.7, 0) * (k * k * (3 - 2 * k))

# Büyük yapıların ve meydanların altını düzle
PADS = [  # x, n, yarıçap, geçiş
    (424, -385, 72, 40), (140, -735, 75, 40), (60, -660, 60, 40), (20, -715, 50, 40), (110, -585, 40, 40), (280, -520, 60, 40),
    (-935, 466, 95, 40), (-244, 547, 60, 30), (-815, -195, 60, 40), (-945, 140, 75, 40), (-905, -110, 40, 40),
    (-1503, 208, 55, 40), (-387, -186, 40, 30), (504, -248, 50, 30), (700, -60, 45, 40), (720, 20, 70, 40), (880, 20, 60, 40),
    (3677, -1757, 70, 40), (3640, -410, 160, 50), (170, 362, 60, 40),
]
for x, n, r, f in PADS:
    d = np.hypot(gx - x, gn - n)
    m = d < r
    lv = np.median(dem[m])
    w = np.clip((r + f - d) / f, 0, 1)
    w = w * w * (3 - 2 * w)
    dem = dem * (1 - w) + lv * w
dem = np.maximum(dem, 1.7).astype(np.float32)
(np.round(dem * 100).astype("<u2")).tofile(os.path.join(OUT, "dem.bin"))
log("dem", dem.shape, dem.max())


def hgt(x, n):
    return ndi.map_coordinates(dem, [[(n - N0) / DEM_STEP], [(x - X0) / DEM_STEP]], order=1, mode="nearest")[0]


# ---------------------------------------------------------------- binalar
SKIP = {"Ayasofya", "Sultanahmet Camii", "Süleymaniye Camii", "Yeni Camii", "Beyazıt Camii", "Nuruosmaniye Camisi",
        "Rüstem Paşa Camii", "Şehzadebaşı Camii", "Büyük Mecidiye Camii", "Seraskerlik Kapısı",
        "Beyazıt Kulesi Anıt Müzesi", "Galata Kulesi", "Adalet kulesi", "Alman Çeşmesi", "III. Ahmet Çeşmesi",
        "Bâbüsselâm", "Bâb-ı Hümâyûn", "Dolmabahçe Saat Kulesi", "Aya İrini Kilisesi", "Kız Kulesi"}
SKIP_AT = [(526, -417, 9), (2445, 1010, 45), (-20, -741, 8), (1, -707, 6), (-945, 140, 20)]
# ad -> (yükseklik m, biçim)
R_GENEL, R_AHSAP, R_KAGIR, R_MODERN, R_DEPO, R_KUBBELI, R_CAMI, R_TURBE, R_KILISE, R_SARAY, R_BUYUK = range(11)
NAMED = {
    "Mısır Çarşısı": (9, R_KUBBELI), "İstanbul Arkeoloji Müzesi": (15, R_KAGIR), "Çinili Köşk": (10, R_KUBBELI),
    "Harem-i Hümayûn": (12, R_SARAY), "Bâbüssaâde": (9, R_SARAY), "Bağdad Köşkü": (9, R_TURBE), "Revan Köşkü": (9, R_TURBE),
    "Sofa Köşkü": (6, R_SARAY), "Mecidiye Köşkü": (8, R_KAGIR), "Fatih Köşkü": (10, R_KUBBELI), "Alay Köşkü": (12, R_SARAY),
    "Haydarpaşa Tren İstasyonu": (24, R_BUYUK), "İstanbul-Sirkeci": (11, R_KAGIR), "Eski Sultanahmet Adliye Binası": (15, R_KAGIR),
    "Marmara Üniversitesi Cumhuriyet Müzesi": (16, R_KAGIR), "İstanbul Üniversitesi Kapı Köşkü": (9, R_KAGIR),
    "İstanbul Üniversitesi Hukuk Fakültesi": (15, R_KAGIR), "İstanbul Üniversitesi Siyasal Bilgiler Fakültesi": (16, R_KAGIR),
    "İstanbul Üniversitesi Edebiyat Fakültesi": (20, R_KAGIR), "Dolmabahçe Sarayı Muayede Salonu": (24, R_SARAY),
    "Dolmabahçe Sarayı Selamlık Bölümü": (15, R_KAGIR), "Dolmabahçe Sarayı Harem Bölümü": (15, R_KAGIR),
    "Sultan Ahmet Türbesi": (11, R_KUBBELI), "Kuleli Askerî Lisesi": (16, R_KAGIR), "Akasya Kule": (194, R_MODERN),
}
OTTO = ("medrese", "hamam", "imaret", "kervansaray", "külliye", "bedesten", "arasta", "darüşşifa", "sebil", " han", "hanı", "müze", "kütüphane")
TURBE = ("türbe", "turbe")


PARK = shapely.STRtree([g for t in (use, land) for g, c in zip(t["g"], t["class"])
                        if c in ("park", "garden", "cemetery", "zoo", "forest", "wood") and g.geom_type != "Point"])


def classify(i):
    g, name, cl = bld["g"][i], bld["names"][i], bld["class"][i]
    c = g.centroid
    x, n, area, low = c.x, c.y, g.area, name.lower()
    if name in SKIP or any(math.hypot(x - a, n - b) < r for a, b, r in SKIP_AT):
        return None
    if name in NAMED:
        return NAMED[name]
    r, r2 = hash01(x, n), hash01(x, n, 3)
    if cl == "mosque" or low.endswith("camii") or low.endswith("camisi") or low.endswith("mescidi"):
        return (min(16, 5 + math.sqrt(area) * 0.28), R_CAMI) if area > 60 else (5, R_KAGIR)
    if any(k in low for k in TURBE) or (area < 320 and len(shapely.get_coordinates(g.simplify(0.8))) >= 9 and
                                         shapely.minimum_bounding_radius(g) ** 2 * math.pi < area * 1.35 and x < 1100 and n < 900):
        return 7, R_TURBE
    if any(k in low for k in OTTO) and x < 1100 and n < 1100:
        return 7.5 if area > 500 else 6, R_KUBBELI
    if cl in ("church", "cathedral"):
        return 14, R_KILISE
    if 590 < x < 960 and -110 < n < 270:                      # Topkapı Sarayı
        return (9 if area > 300 else 6), R_SARAY
    if cl in ("shed", "roof", "garage", "service", "carport", "greenhouse", "kiosk"):
        return 3.5, R_DEPO
    fl = bld["num_floors"][i]
    park = len(PARK.query(c, predicate="intersects")) > 0
    if park and not bld["height"][i] and not fl:              # park içindeki köşk, kafe, büfe
        return (4.2 if area < 260 else 7.0), R_KAGIR
    if 380 < x < 1000 and -260 < n < 430 and not bld["height"][i]:
        fl = min(fl or 2, 2)                                  # sarayın birinci avlusu ve Gülhane çevresi
    if not fl:
        if area < 25: fl = 1
        elif area < 55: fl = 2 + (r > .6)
        elif x < 1200 and n < 1000:                          # tarihi yarımada
            if x > -200 and n < -470: fl = 2 + int(r * 3)
            elif x < -400: fl = 3 + int(r * 3.4)
            else: fl = 3 + int(r * 2.9)
        elif x > 2200 and n < 3000: fl = 3 + int(r * 3.2)      # Üsküdar
        elif n > 2600: fl = 4 + int(r * 4.4)                    # Şişli / Beşiktaş
        else: fl = 4 + int(r * 3)                             # Beyoğlu
        if area > 2500: fl = min(fl, 4)
    h = bld["height"][i] or fl * 3.1 + 0.8
    if h < 2.5: h = 3
    if cl in ("industrial", "warehouse", "train_station", "transportation", "hangar"):
        return min(h, 9), R_DEPO
    if cl in ("university", "school", "museum", "government", "hospital", "public", "library", "civic"):
        return h, R_KAGIR
    if cl in ("hotel", "office", "commercial") and area > 500 and not (-250 < x < 700 and n < -400):
        return h, R_MODERN
    if x > -150 and x < 760 and n < -430 and fl <= 3 and r2 < .5:
        return h, R_AHSAP
    if x < 1300 and n > 250 and area > 420 and r2 < .55 or (-600 < x < 700 and 1000 < n < 1500 and area > 250 and r2 < .6):
        return h, R_KAGIR                                     # Eminönü / Karaköy hanları
    return h, (R_MODERN if fl > 9 else R_GENEL)


B = []
for i in range(len(bld["g"])):
    c = bld["g"][i].centroid
    if not (X0 + 20 < c.x < X1 - 20 and N0 + 20 < c.y < N1 - 20): continue
    r = classify(i)
    if r is None: continue
    core = CORE.contains(c)
    for g in polys(bld["g"][i]):
        a = g.area
        if a < (12 if core else 35): continue
        if r[1] in (R_CAMI,):
            q = g.minimum_rotated_rectangle
        elif core:
            q = g.simplify(0.5)
        else:
            q = g.minimum_rotated_rectangle
            if a / max(q.area, 1) < 0.72 and a > 220: q = g.simplify(2.0)
        if q.geom_type != "Polygon" or q.is_empty: continue
        holes = [h for h in q.interiors if shapely.Polygon(h).area > 40]
        q = shapely.geometry.polygon.orient(shapely.Polygon(q.exterior, holes))
        B.append((q, r[0], r[1]))

# Kapalıçarşı kaynak veride bina olarak yok: çarşı sokaklarının ızgarasından üretilir
hull = unary_union(kc_lanes).buffer(4).convex_hull.difference(unary_union([b[0].buffer(1) for b in B if b[0].intersects(kc)]))
bazaar = max(polys(hull.buffer(-3).buffer(2)), key=lambda p: p.area).simplify(1.5)
B.append((shapely.geometry.polygon.orient(shapely.Polygon(bazaar.exterior)), 8.5, R_KUBBELI))
log("bina", len(B), "Kapalıçarşı m²", round(bazaar.area))

out = bytearray()
CH = 512
B.sort(key=lambda b: (int((b[0].centroid.y - N0) // CH), int((b[0].centroid.x - X0) // CH), -b[0].area * b[1]))
cnt = 0
for q, h, st in B:
    c = q.centroid
    rings = [np.asarray(r.coords)[:-1] for r in [q.exterior, *q.interiors]]
    if len(rings) > 12: rings = rings[:12]
    if any(len(r) > 250 for r in rings): continue
    out += struct.pack("<HHHBB", round((c.x - X0) * 5), round((c.y - N0) * 5), round(h * 10), st, len(rings))
    ox, on = round((c.x - X0) * 5) / 5 + X0, round((c.y - N0) * 5) / 5 + N0
    for r in rings:
        out += struct.pack("<BB", len(r), 0)
        out += np.round((r - [ox, on]) * 20).astype("<i2").tobytes()
    cnt += 1
open(os.path.join(OUT, "buildings.bin"), "wb").write(struct.pack("<I", cnt) + out)
log("buildings.bin", len(out) // 1024, "KB")

# ---------------------------------------------------------------- zemin dokuları
HERO = [(n, g) for n, g in zip(bld["names"], bld["g"]) if n in SKIP]
HH = {"Ayasofya": 30, "Sultanahmet Camii": 26, "Süleymaniye Camii": 26, "Yeni Camii": 22, "Beyazıt Kulesi Anıt Müzesi": 60, "Galata Kulesi": 50}
RW = {"motorway": (18, 235), "trunk": (15, 230), "primary": (12, 225), "secondary": (10, 215), "tertiary": (8, 200),
      "residential": (5.2, 150), "living_street": (5, 140), "unclassified": (5, 150), "service": (3.6, 130), "unknown": (3, 110),
      "pedestrian": (5, 135), "footway": (2.4, 115), "steps": (2.6, 100), "path": (1.8, 90), "cycleway": (2.2, 120), "track": (2.5, 90)}
order = ["track", "path", "unknown", "steps", "footway", "cycleway", "service", "pedestrian", "living_street", "unclassified",
         "residential", "tertiary", "secondary", "primary", "trunk", "motorway"]
roads = sorted([(g, c) for g, c, s in zip(seg["g"], seg["class"], seg["subtype"]) if s == "road" and c in RW], key=lambda q: order.index(q[1]))
rails = [(g, c) for g, c, s in zip(seg["g"], seg["class"], seg["subtype"]) if s == "rail" and c in ("standard_gauge", "tram", "unknown")]
green = [(g, c) for g, c in zip(use["g"], use["class"]) if c in ("park", "grass", "garden", "cemetery", "grave_yard", "flowerbed", "meadow", "zoo", "nature_reserve", "allotments", "orchard")]
green += [(g, c) for g, c in zip(land["g"], land["class"]) if c in ("forest", "wood", "grass", "grassland", "scrub", "heath") and g.geom_type != "Point"]
plaza = [g for g, c in zip(use["g"], use["class"]) if c in ("plaza", "pedestrian")]


def ground(x0, n0, w, h, s, name, ss, q):
    n1 = n0 + h / s
    box = shapely.box(x0, n0, x0 + w / s, n1)
    f = lambda gs: [g for g in gs if g.intersects(box)]
    sh = (h, w)
    # G: kentsel yüzey (0 toprak/çim, 1 taş/asfalt),  R: kardan temizlenmişlik
    gi = [(g, 40) for g, c in green if g.intersects(box)]
    gi += [(g, 235) for g in f(plaza)]
    gi += [(g, 255, RW[c][0] + 1.5) for g, c in roads if g.intersects(box)]
    gi += [(g, 200, 4.5) for g, c in rails if g.intersects(box)]
    G = raster(sh, x0, n1, s, gi, ss, bg=150)
    ri = [(g, 6) for g, c in green if g.intersects(box)]
    ri += [(g, 92) for g in f(plaza)]
    ri += [(g, RW[c][1], RW[c][0]) for g, c in roads if g.intersects(box)]
    ri += [(g, 150, 3.2) for g, c in rails if g.intersects(box)]
    R = raster(sh, x0, n1, s, ri, ss, bg=46)
    R = ndi.gaussian_filter(R, 0.8 * s)
    rng = np.random.default_rng(3)
    nz = sum(ndi.zoom(rng.random((h // k + 2, w // k + 2)).astype(np.float32), k, order=1)[:h, :w] * a for k, a in ((4, .3), (12, .4), (40, .3)))
    R = np.clip(R * (0.72 + 0.56 * nz), 0, 255)
    # B: gölge + çevresel karartma
    H = raster(sh, x0, n1, s, [(b[0], min(255, int(b[1] * 2 + 1))) for b in B if b[0].intersects(box)]
               + [(g, 2 * HH.get(n, 14)) for n, g in HERO if g.intersects(box)]) / 2
    az, el = math.radians(205), math.radians(30)            # alçak kış güneşi
    dx, dn = math.sin(az), math.cos(az)
    sun = np.zeros(sh, np.float32)
    step = max(1.5, 1.2 / s)
    for i in range(1, int(48 / step)):
        d = i * step
        ox, oy = int(round(dx * d * s)), int(round(-dn * d * s))
        sl = np.zeros(sh, np.float32)
        ys, xs = slice(max(0, -oy), h - max(0, oy)), slice(max(0, -ox), w - max(0, ox))
        yt, xt = slice(max(0, oy), h - max(0, -oy)), slice(max(0, ox), w - max(0, -ox))
        sl[ys, xs] = H[yt, xt]
        sun = np.maximum(sun, (sl > d * math.tan(el)).astype(np.float32))
    M = (H > 0.5).astype(np.float32)
    ao = ndi.gaussian_filter(M, 3.2 * s) * .65 + ndi.gaussian_filter(M, 9 * s) * .45
    sh_ = np.maximum(ndi.gaussian_filter(sun, 1.4 * s), 0)
    BB = np.clip(255 * (1 - .42 * sh_) * (1 - .55 * np.clip(ao, 0, 1)), 0, 255)
    Image.merge("RGB", [Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)) for a in (R, G, BB)]).save(os.path.join(OUT, name), quality=q, method=4)
    log(name, os.path.getsize(os.path.join(OUT, name)) // 1024, "KB")
    return R, H


Rc, Hc = ground(CX0, CN0, 4096, 4096, 4096 / CS, "ground_core.webp", 1, 82)
Rf, Hf = ground(X0, N0, (X1 - X0) // 4, (N1 - N0) // 4, 0.25, "ground_far.webp", 3, 86)

# ---------------------------------------------------------------- ağaçlar
rng = np.random.default_rng(41)
fs = 0.25
occ = (ndi.maximum_filter(Hf, 2) > 0.5) | (Rf > 105)
occc = (ndi.maximum_filter(Hc, 5) > 0.5) | (Rc > 100)


def free(x, n):
    if CX0 < x < CX0 + CS - 1 and CN0 < n < CN0 + CS - 1:
        return not occc[int((CN0 + CS - n) * 4096 / CS), int((x - CX0) * 4096 / CS)]
    return not occ[min(occ.shape[0] - 1, int((N1 - n) * fs)), min(occ.shape[1] - 1, int((x - X0) * fs))]


trees, grid = [], {}


def add(x, n, t, sc, dmin):
    k = (int(x // 6), int(n // 6))
    for a in range(-1, 2):
        for b in range(-1, 2):
            for (p, q) in grid.get((k[0] + a, k[1] + b), ()):
                if (p - x) ** 2 + (q - n) ** 2 < dmin * dmin: return
    grid.setdefault(k, []).append((x, n))
    trees.append((x, n, t, sc))


for g, c in zip(land["g"], land["class"]):
    if c == "tree" and WORLD.contains(g): add(g.x, g.y, int(rng.random() < .8), .75 + rng.random() * .4, 3)
seaprep = sea.buffer(4); shapely.prepare(seaprep)
for g, c in green:
    g = g.intersection(WORLD)
    if g.is_empty or c in ("flowerbed", "heath"): continue
    cc = g.centroid
    incore = CORE.contains(cc)
    per = {"forest": 95, "wood": 95, "cemetery": 170, "grave_yard": 120}.get(c, 230)
    if incore: per = {"grass": 210, "cemetery": 110, "grave_yard": 90}.get(c, 135)
    if g.area < 150: continue
    x0, n0, x1, n1 = g.bounds
    m = int(min(2600 if incore else 700, g.area / per) * (x1 - x0) * (n1 - n0) / g.area)
    m = min(m, 9000)
    pts = np.c_[rng.uniform(x0, x1, m), rng.uniform(n0, n1, m)]
    shapely.prepare(g)
    pts = pts[shapely.contains_xy(g, pts[:, 0], pts[:, 1])]
    if len(pts): pts = pts[~shapely.contains_xy(seaprep, pts[:, 0], pts[:, 1])]
    for x, n in pts:
        if not free(x, n): continue
        r = rng.random()
        t = (2 if r < .75 else 3) if c in ("cemetery", "grave_yard") else (0 if r < .42 else 1 if r < .78 else 3 if r < .92 else 2)
        # Sultanahmet meydanı ve kıyı çimleri seyrek kalsın
        add(float(x), float(n), t, .7 + rng.random() * .6, 5.2 if incore else 7)
ta = np.zeros(len(trees), dtype=[("x", "<u2"), ("n", "<u2"), ("t", "u1"), ("s", "u1")])
ta["x"] = [(t[0] - X0) * 5 for t in trees]; ta["n"] = [(t[1] - N0) * 5 for t in trees]
ta["t"] = [t[2] for t in trees]; ta["s"] = [int(t[3] * 100) for t in trees]
ta.tofile(os.path.join(OUT, "trees.bin"))
log("ağaç", len(trees))

# ---------------------------------------------------------------- yollar / hatlar
rl = lambda c, d=1: [[round(float(a), d), round(float(b), d)] for a, b in c]
P = {"world": [X0, X1, N0, N1], "core": [CX0, CN0, CS], "demStep": DEM_STEP, "demSize": [nx, nn], "chunk": CH}
P["coast"] = [rl(c) for c in coast]
tram = [g for g, c in zip(seg["g"], seg["class"]) if c == "tram"]


def tram_route(a, b):
    """Tramvay raylarını birleştirip iki nokta arasındaki tek hattı çıkarır (Dijkstra)."""
    import heapq
    V, Eg = [], {}
    def node(p):
        for i, q in enumerate(V):
            if abs(q[0] - p[0]) < 1 and abs(q[1] - p[1]) < 1: return i
        V.append(p); return len(V) - 1
    ends = []
    for g in tram:
        for l in lines(g):
            c = [node(q) for q in l.simplify(.4).coords]
            ends += [c[0], c[-1]]
            for i, j in zip(c, c[1:]):
                d = math.dist(V[i], V[j]); Eg.setdefault(i, []).append((j, d)); Eg.setdefault(j, []).append((i, d))
    for i in set(ends):
        for j in range(len(V)):
            d = math.dist(V[i], V[j])
            if 0 < d < 25: Eg[i].append((j, d * 6)); Eg[j].append((i, d * 6))
    s0, t0_ = (min(range(len(V)), key=lambda i: math.dist(V[i], q)) for q in (a, b))
    D, pr, h = {s0: 0}, {}, [(0, s0)]
    while h:
        d, i = heapq.heappop(h)
        if i == t0_: break
        for j, w in Eg.get(i, []):
            if d + w < D.get(j, 1e18): D[j] = d + w; pr[j] = i; heapq.heappush(h, (d + w, j))
    r = [t0_]
    while r[-1] != s0: r.append(pr[r[-1]])
    return [V[i] for i in r[::-1]]


T1 = shapely.LineString(tram_route((-1900, -258), (300, 1640))).simplify(.5)
log("T1 tramvay", round(T1.length), "m")
P["tram"] = rl(T1.coords)
cars = []
for g, c in roads:
    if c in ("primary", "secondary", "trunk", "motorway") and g.length > 90:
        near = g.distance(CORE) < 1
        if near or c in ("trunk", "motorway"): cars.append((g, c))
P["roads"] = [{"c": c[0], "p": rl(l.simplify(.7).coords)} for g, c in cars for l in lines(g) if l.length > 90]
walk = []
foc = unary_union([shapely.Point(x, n).buffer(r) for x, n, r in
                   [(60, -640, 190), (330, -480, 170), (-900, -180, 170), (-300, 640, 200), (-900, 440, 160), (430, 80, 260), (720, -20, 190), (520, -300, 150), (-940, 60, 190), (-150, 640, 220), (-160, 890, 260)]])
for g, c in roads:
    if c in ("footway", "pedestrian", "path", "living_street") and g.length > 28 and foc.contains(g):
        walk += [rl(l.simplify(.6).coords) for l in lines(g) if l.length > 28]
P["walks"] = walk
ferry = [g for g, s in zip(seg["g"], seg["subtype"]) if s == "water"]
P["ferries"] = [rl(l.simplify(4).coords, 0) for g in sorted(ferry, key=lambda g: -g.length) for l in lines(g.intersection(WORLD)) if l.length > 900]
P["walls"] = [rl(l.simplify(.8).coords) for g, c in zip(inf["g"], inf["class"]) if c in ("wall", "city_wall") for l in lines(g.boundary if g.geom_type == "Polygon" else g) if l.length > 22]
P["minarets"] = [[round(g.x, 1), round(g.y, 1)] for g, c in zip(inf["g"], inf["class"]) if c == "minaret" for g in [g.centroid]]
P["piers"] = [[n, round(g.centroid.x), round(g.centroid.y)] for g, c, n in zip(inf["g"], inf["class"], inf["names"]) if c == "ferry_terminal" and n]
json.dump(P, open(os.path.join(OUT, "world.json"), "w"), ensure_ascii=False, separators=(",", ":"))
log("world.json", os.path.getsize(os.path.join(OUT, "world.json")) // 1024, "KB",
    {k: len(v) for k, v in P.items() if isinstance(v, list)})
