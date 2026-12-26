"""İstanbul için açık coğrafi verileri indirir (Overture Maps + AWS Terrain Tiles).

Kullanım:  python3 fetch_geo.py <çıktı_klasörü>
Gerekli:   pip install pyarrow
Sonra:     python3 build_geo.py <aynı_klasör>

Oyunu derlemek için bunu çalıştırmak GEREKMEZ; üretilmiş veriler
web/static/data/ altında hazır durur.
"""
import concurrent.futures as cf
import os
import sys
import urllib.request

import pyarrow.compute as pc
import pyarrow.dataset as ds
import pyarrow.fs as pafs
import pyarrow.parquet as pq

RELEASE = "2026-12-16.0"
W, S, E, N = 28.935, 40.985, 29.055, 41.062
LAYERS = ["buildings/building", "buildings/building_part", "transportation/segment",
          "base/land_use", "base/land", "base/infrastructure", "base/water"]


def main(out):
    os.makedirs(os.path.join(out, "dem"), exist_ok=True)
    s3 = pafs.S3FileSystem(anonymous=True, region="us-west-2",
                           proxy_options=os.environ.get("HTTPS_PROXY"))
    box = ((pc.field("bbox", "xmin") < E) & (pc.field("bbox", "xmax") > W)
           & (pc.field("bbox", "ymin") < N) & (pc.field("bbox", "ymax") > S))
    for layer in LAYERS:
        theme, typ = layer.split("/")
        d = ds.dataset(f"overturemaps-us-west-2/release/{RELEASE}/theme={theme}/type={typ}/",
                       filesystem=s3, format="parquet")
        t = d.to_table(filter=box)
        pq.write_table(t, os.path.join(out, typ + ".parquet"))
        print(typ, t.num_rows)

    def tile(xy):
        x, y = xy
        url = f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/14/{x}/{y}.png"
        with urllib.request.urlopen(url) as r, open(os.path.join(out, "dem", f"{x}_{y}.png"), "wb") as f:
            f.write(r.read())

    with cf.ThreadPoolExecutor(8) as ex:
        list(ex.map(tile, [(x, y) for x in range(9508, 9515) for y in range(6138, 6145)]))


if __name__ == "__main__":
    main(sys.argv[1])
