// Şehir: arazi, kıyı, 53 bin bina, ağaçlar ve çarpışma yükseklik haritası.
import * as THREE from 'three';
import { Geo, LEAD, STONE, WHITE, TILEC, hex } from './geo.js';
import { L, SIZE, rng } from './textures.js';
import { worldMaterial, groundMaterial, waterMaterial, COMMON, U } from './shaders.js';

export const W = { meta: null, dem: null };
const CH = 512;

const bin = u => fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.arrayBuffer(); });
async function tex(u, size, opt = {}) {
  const b = await fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.blob(); });
  let im = await createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
  if (size && im.width > size) { const c = document.createElement('canvas'); c.width = size; c.height = Math.round(im.height * size / im.width); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, c.width, c.height); im.close(); im = c; }
  const t = new THREE.Texture(im); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.minFilter = opt.nomip ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter; t.generateMipmaps = !opt.nomip; t.anisotropy = opt.aniso ?? 1; t.needsUpdate = true;
  return t;
}

export async function loadData(q, step) {
  const d = 'data/', M = W.meta = await fetch(d + 'world.json').then(r => r.json()); step(.08);
  const [dem, bld, trees, core, far, coast] = await Promise.all([bin(d + 'dem.bin'), bin(d + 'buildings.bin'), bin(d + 'trees.bin'), tex(d + 'ground_core.webp', q.core, { aniso: q.aniso }), tex(d + 'ground_far.webp', 0, { aniso: 2 }), tex(d + 'coast.png', 0, { nomip: true })]);
  step(.2);
  W.dem = new Float32Array(new Uint16Array(dem)).map(v => v / 100); W.bld = new DataView(bld); W.trees = trees; W.core = core; W.far = far; W.coast = coast;
  const [x0, x1, n0, n1] = M.world, [cx, cn, cs] = M.core;
  W.X0 = x0; W.X1 = x1; W.N0 = n0; W.N1 = n1;
  // görüntüler yukarıdan aşağı (kuzey üstte): v ekseni ters
  W.wr = new THREE.Vector4(x0, n1, x1 - x0, -(n1 - n0)); W.cr = new THREE.Vector4(cx, cn, cs, 0);
  const c = document.createElement('canvas'); c.width = coast.image.width; c.height = coast.image.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(coast.image, 0, 0); const px = g.getImageData(0, 0, c.width, c.height).data; W.cw = c.width; W.chh = c.height; W.sd = new Uint8Array(c.width * c.height); for (let i = 0; i < W.sd.length; i++) W.sd[i] = px[i * 4];
}
export function shore(x, n) { const i = Math.round((x - W.X0) / 4), j = Math.round((W.N1 - n) / 4); if (i < 0 || j < 0 || i >= W.cw || j >= W.chh) return -20; return (W.sd[j * W.cw + i] - 128) / 6; }
export function ground(x, n) { // arazi yüksekliği (deniz üstünde 0)
  const s = W.meta.demStep, [w, h] = W.meta.demSize; let u = (x - W.X0) / s, v = (n - W.N0) / s; u = Math.min(Math.max(u, 0), w - 1.001); v = Math.min(Math.max(v, 0), h - 1.001);
  const i = u | 0, j = v | 0, a = u - i, b = v - j, D = W.dem, k = j * w + i; return (D[k] * (1 - a) + D[k + 1] * a) * (1 - b) + (D[k + w] * (1 - a) + D[k + w + 1] * a) * b;
}
export const surface = (x, n) => shore(x, n) > 0 ? ground(x, n) : 0;

/* ---------- çarpışma haritası ---------- */
const H = { c: null, f: null };
export function initHeights() { H.cn = 1536; H.c = new Float32Array(H.cn * H.cn); H.fw = Math.ceil((W.X1 - W.X0) / 4); H.fh = Math.ceil((W.N1 - W.N0) / 4); H.f = new Float32Array(H.fw * H.fh); }
export function obstacle(x, n) { // en yüksek engel; yoksa zemin
  const [cx, cn, cs] = W.meta.core; let h = 0;
  if (x > cx && x < cx + cs && n > cn && n < cn + cs) h = H.c[((n - cn) / 2 | 0) * H.cn + ((x - cx) / 2 | 0)];
  else { const i = (x - W.X0) / 4 | 0, j = (n - W.N0) / 4 | 0; if (i >= 0 && j >= 0 && i < H.fw && j < H.fh) h = H.f[j * H.fw + i]; }
  return Math.max(h, surface(x, n));
}
function fillGrid(g, w, h, ox, on, s, tri, top) { // üçgeni ızgaraya işle
  const p = tri.map(q => [(q[0] - ox) / s - .5, (q[1] - on) / s - .5, q[2]]);
  const y0 = Math.max(0, Math.floor(Math.min(p[0][1], p[1][1], p[2][1]))), y1 = Math.min(h - 1, Math.ceil(Math.max(p[0][1], p[1][1], p[2][1])));
  const x0 = Math.max(0, Math.floor(Math.min(p[0][0], p[1][0], p[2][0]))), x1 = Math.min(w - 1, Math.ceil(Math.max(p[0][0], p[1][0], p[2][0])));
  const d = (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[2][0] - p[0][0]) * (p[1][1] - p[0][1]);
  if (Math.abs(d) < 1e-6 || (x1 - x0 < 2 && y1 - y0 < 2)) { const v = top ?? Math.max(p[0][2], p[1][2], p[2][2]); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (g[y * w + x] < v) g[y * w + x] = v; return; }
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const a = ((x - p[0][0]) * (p[2][1] - p[0][1]) - (p[2][0] - p[0][0]) * (y - p[0][1])) / d, b = ((p[1][0] - p[0][0]) * (y - p[0][1]) - (x - p[0][0]) * (p[1][1] - p[0][1])) / d;
    if (a < -.25 || b < -.25 || a + b > 1.25) continue; const v = top ?? Math.max(0, Math.min(Math.max(p[0][2], p[1][2], p[2][2]), p[0][2] + (p[1][2] - p[0][2]) * a + (p[2][2] - p[0][2]) * b)); if (g[y * w + x] < v) g[y * w + x] = v;
  }
}
export function stampTri(a, b, c, top) { const [cx, cn, cs] = W.meta.core; const t = [a, b, c]; if (t.some(p => p[0] > cx && p[0] < cx + cs && p[1] > cn && p[1] < cn + cs)) fillGrid(H.c, H.cn, H.cn, cx, cn, 2, t, top); fillGrid(H.f, H.fw, H.fh, W.X0, W.N0, 4, t, top); }
export function stampMesh(geo) { const P = geo.P, I = geo.I; for (let i = 0; i < geo.m; i += 3) { const q = [0, 1, 2].map(k => { const v = I[i + k] * 3; return [P[v], -P[v + 2], P[v + 1]]; }); stampTri(q[0], q[1], q[2]); } }

/* ---------- arazi ---------- */
export function buildTerrain(scene, q) {
  const mat = W.gmat = groundMaterial(W.core, W.far, W.coast, W.cr, W.wr); const tiles = W.tiles = [];
  for (let n0 = W.N0; n0 < W.N1; n0 += CH) for (let x0 = W.X0; x0 < W.X1; x0 += CH) {
    let any = false; for (let j = 0; j <= 32 && !any; j++) for (let i = 0; i <= 32; i++) if (shore(x0 + i * 16, n0 + j * 16) > -1) { any = true; break; } if (!any) continue;
    const lod = [mk(x0, n0, 32), mk(x0, n0, 8)]; const a = new THREE.Mesh(lod[0], mat); a.matrixAutoUpdate = false; a.userData = { lod, cx: x0 + CH / 2, cz: -(n0 + CH / 2) }; a.renderOrder = 2; scene.add(a); tiles.push(a);
  }
  function mk(x0, n0, k) {
    const s = CH / k, m = k + 3, P = new Float32Array(m * m * 3), N = new Float32Array(m * m * 3), I = [];
    for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
      const ii = Math.min(Math.max(i - 1, 0), k), jj = Math.min(Math.max(j - 1, 0), k), x = x0 + ii * s, n = n0 + jj * s, sk = i !== ii + 1 || j !== jj + 1, v = (j * m + i) * 3, e = 16;
      P[v] = x; P[v + 1] = ground(x, n) - (sk ? 9 : 0); P[v + 2] = -n;
      const dx = (ground(x - e, n) - ground(x + e, n)) / (2 * e), dn = (ground(x, n - e) - ground(x, n + e)) / (2 * e), l = Math.hypot(dx, 1, dn); N[v] = dx / l; N[v + 1] = 1 / l; N[v + 2] = -dn / l;
      if (i < m - 1 && j < m - 1) { const a = j * m + i; I.push(a, a + 1, a + m + 1, a, a + m + 1, a + m); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(I); g.computeBoundingSphere(); return g;
  }
  // deniz
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(26000, 26000, 1, 1).rotateX(-Math.PI / 2), waterMaterial(W.coast, W.wr)); sea.position.set(1600, 0, -1200); sea.frustumCulled = false; sea.renderOrder = 3; scene.add(sea);
  // rıhtım duvarları
  const G = new Geo(8192);
  for (const c of W.meta.coast) for (let i = 1; i < c.length; i++) { const [a, b] = [c[i - 1], c[i]], h = Math.max(ground(a[0], a[1]), 1.7), h2 = Math.max(ground(b[0], b[1]), 1.7); for (const [p, q, hp, hq] of [[a, b, h, h2], [b, a, h2, h]]) G.quad([p[0], -1.5, p[1]], [q[0], -1.5, q[1]], [q[0], hq + .25, q[1]], [p[0], hp + .25, p[1]], L.STONE, [128, 124, 118], { ao: .4 }); }
  const mq = G.mesh(worldMaterial()); mq.frustumCulled = false; mq.layers.enable(1); mq.layers.enable(3); scene.add(mq);
}

/* ---------- binalar ---------- */
const FACADE = ['e9dcc0', 'dcc19a', 'd3a184', 'c4c4bf', 'efeae0', 'b9c3b1', 'afc0ca', 'd1b48c', 'b98570', 'e4d2a4', 'd9d3c8', 'cbb6a4', 'e8e4da', 'bfa98f'].map(h => hex(parseInt(h, 16)));
const WOOD = ['f0ebe0', 'ab7460', 'cfb07c', '8fa9a5', 'c98f79', 'e7dcc3', '8d9fb5', 'a7b48f'].map(h => hex(parseInt(h, 16)));
const KAGIRC = ['ded3bf', 'd3c6ae', 'e6dfd1', 'c9bca6', 'd8c3a5', 'cfc9bf'].map(h => hex(parseInt(h, 16)));
const PALACE = [226, 214, 190];

export async function buildCity(scene, q, step, tick) {
  const D = W.bld, N = D.getUint32(0, true), mat = W.bmat = worldMaterial(); let o = 4; const R = rng(5);
  const chunks = new Map(); W.chunks = []; const [cx0, cn0, cs] = W.meta.core;
  const get = (x, n) => { const k = ((n - W.N0) / CH | 0) * 64 + ((x - W.X0) / CH | 0); let c = chunks.get(k); if (!c) { c = { g: new Geo(8192), marks: [], core: false }; chunks.set(k, c); } return c; };
  let last = performance.now();
  for (let b = 0; b < N; b++) {
    const x = D.getUint16(o, true) / 5 + W.X0, n = D.getUint16(o + 2, true) / 5 + W.N0, h = D.getUint16(o + 4, true) / 10, st = D.getUint8(o + 6), nr = D.getUint8(o + 7); o += 8; const rings = [];
    for (let r = 0; r < nr; r++) { const k = D.getUint8(o); o += 2; const a = []; for (let i = 0; i < k; i++, o += 4) a.push([D.getInt16(o, true) / 20 + x, D.getInt16(o + 2, true) / 20 + n]); rings.push(a); }
    const c = get(x, n), core = x > cx0 && x < cx0 + cs && n > cn0 && n < cn0 + cs; c.core ||= core;
    building(c.g.frame(0, 0, 0, 1), rings, x, n, h, st, core, R); c.marks.push(c.g.m);
    if (!(b & 511) && performance.now() - last > 60) { step(.25 + .4 * b / N); await tick(); last = performance.now(); }
  }
  for (const [k, c] of chunks) {
    const m = c.g.mesh(mat), M = c.marks, at = f => M[Math.min(M.length - 1, Math.floor(M.length * f))];
    m.userData = { full: c.g.m, mid: at(.62), low: at(.28) }; m.renderOrder = 1; m.layers.enable(1); m.layers.enable(3); scene.add(m); W.chunks.push(m); c.g = null;
  }
  W.bld = null;
}
function obb(r) { // en uzun kenara hizalı kutu
  let bl = 0, d = [1, 0]; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > bl) { bl = l; d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; } }
  let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const p of r) { const u = p[0] * d[0] + p[1] * d[1], v = -p[0] * d[1] + p[1] * d[0]; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  const u = (u0 + u1) / 2, v = (v0 + v1) / 2; return { x: u * d[0] - v * d[1], n: u * d[1] + v * d[0], w: u1 - u0, d: v1 - v0, dx: d[0], dn: d[1] };
}
const inside = (p, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
const edge = (p, rs) => { let m = 1e9; for (const r of rs) for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); m = Math.min(m, Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t)); } return m; };
const pick = (a, r) => a[Math.floor(r() * a.length)];

function building(G, rings, x, n, h, st, core, R) {
  const r0 = rings[0]; let y0 = 1e9, ym = 0; for (const p of r0) { const g = ground(p[0], p[1]); y0 = Math.min(y0, g); ym = Math.max(ym, g); }
  let y1 = Math.max(y0 + h, ym + 2.6); const area = Math.abs(r0.reduce((s, p, i) => { const q = r0[(i + 1) % r0.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
  const bx = st === 6 || st === 7 || st === 5 || st === 8 || st === 10 || st === 9 ? obb(r0) : null;
  let lay, col, S, roof = 0, rc = TILEC;
  switch (st) {
    case 1: lay = L.AHSAP; col = pick(WOOD, R); roof = 1; break;
    case 2: lay = L.KAGIR; col = pick(KAGIRC, R); roof = area < 500 ? 1 : 0; break;
    case 3: lay = L.MODERN; col = pick([[190, 200, 208], [208, 205, 198], [168, 178, 186]], R); break;
    case 4: lay = L.PLAIN; col = pick([[186, 180, 170], [160, 166, 170], [172, 150, 132]], R); roof = area < 900 ? 1 : 0; rc = [126, 132, 138]; break;
    case 5: lay = h > 8 ? L.BRICK : L.BRICK; col = [222, 206, 184]; break;
    case 7: lay = L.STONE; col = STONE; break;
    case 8: lay = L.KAGIR; col = [206, 190, 170]; break;
    case 9: lay = L.MOSQ; col = PALACE; roof = 1; rc = [128, 134, 142]; break;
    case 10: lay = L.KAGIR; col = [216, 200, 172]; break;
    default: lay = R() < .58 ? L.APT1 : L.APT2; col = pick(FACADE, R); roof = R() < .8 ? 1 : 0;
  }
  if (st === 6) { smallMosque(G, bx, y0, h, core, R); stampBox(r0, y0 + h + Math.min(bx.w, bx.d) * .32); return; }
  { const k = .86 + R() * .2; col = [col[0] * k, col[1] * k, col[2] * k]; }
  S = SIZE[lay]; const yb = y0 - 1.5, base = -1.5 / S[1];
  for (const r of rings) for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; G.wall(a[0], a[1], b[0], b[1], yb, y1, lay, col, { v0: base, w: (y1 - yb) / S[1] }); }
  const holes = rings.slice(1), quad = r0.length === 4 && !holes.length;
  if (st === 5) { // medrese, han, çarşı: küçük kubbeler dizisi
    G.poly(r0, holes, y1, L.LEAD, LEAD); const big = area > 9000, s = big ? 9 : 5.6, rr = s * .40, c = Math.ceil(bx.w / s / 2), e = Math.ceil(bx.d / s / 2);
    for (let i = -c; i <= c; i++) for (let j = -e; j <= e; j++) { const u = i * s, v = j * s, p = [bx.x + u * bx.dx - v * bx.dn, bx.n + u * bx.dn + v * bx.dx]; if (!inside(p, r0) || holes.some(q => inside(p, q)) || edge(p, rings) < rr * .95) continue;
      if (big && (i + j * 2) % 5) { if (j % 2) continue; G.frame(p[0], p[1], bx.dx, bx.dn); G.gable(0, 0, s * 1.55, s, y1, 2.2, L.TILE, TILEC, L.BRICK, col); G.frame(0, 0, 0, 1); }
      else { G.frus(p[0], p[1], y1 - .2, y1 + .7, rr * 1.03, rr, 8, L.STONE, STONE); G.dome(p[0], p[1], y1 + .7, rr, rr * .8, core ? 10 : 6, 3); }
      if (!big && !((i * 7 + j * 3) % 4)) G.box(p[0] + rr, p[1] + rr, .8, .8, y1, y1 + 2.6, L.STONE, STONE); }
  } else if (st === 7) { G.poly(r0, holes, y1, L.LEAD, LEAD); const r = Math.min(bx.w, bx.d) * .44; G.frus(bx.x, bx.n, y1, y1 + r * .35, r, r * .97, 12, L.STONE, STONE, { smooth: true }); G.dome(bx.x, bx.n, y1 + r * .35, r * .97, r * .85, 16, 5, LEAD, { alem: 1.8 }); }
  else if (st === 8) { G.poly(r0, holes, y1, L.PLAIN, LEAD); G.frame(bx.x, bx.n, bx.dx, bx.dn); G.gable(0, 0, bx.d * .9, bx.w * .94, y1, bx.d * .28, L.TILE, TILEC, L.STONE, STONE); G.box(0, -bx.w * .42, 4.5, 4.5, y1 - 1, y1 + 9, L.DRUM, STONE); G.frus(0, -bx.w * .42, y1 + 9, y1 + 15, 3.2, .05, 4, L.LEAD, LEAD, { ph: Math.PI / 4 }); G.frame(0, 0, 0, 1); }
  else if (st === 9 && area > 900) { // saray: irili ufaklı kurşun kubbeler ve bacalar
    G.poly(r0, holes, y1, L.LEAD, LEAD); const s = 9.5, c = Math.ceil(bx.w / s / 2), e = Math.ceil(bx.d / s / 2);
    for (let i = -c; i <= c; i++) for (let j = -e; j <= e; j++) { const p = [bx.x + i * s * bx.dx - j * s * bx.dn, bx.n + i * s * bx.dn + j * s * bx.dx], k = R(); if (!inside(p, r0) || edge(p, rings) < 4.2) continue;
      if (k < .5) { const r = 3 + R() * 1.4; G.frus(p[0], p[1], y1, y1 + 1.6, r, r, 12, L.STONE, STONE); G.dome(p[0], p[1], y1 + 1.6, r, r * .75, 14, 4, LEAD, { alem: 1.6 }); }
      else if (k < .85) { G.frame(p[0], p[1], bx.dx, bx.dn); G.hip([[-4.4, -4.4], [4.4, -4.4], [4.4, 4.4], [-4.4, 4.4]], y1 + 1.2, 2.4, L.LEAD, LEAD, .5); G.box(0, 0, 8.4, 8.4, y1, y1 + 1.2, L.PLAIN, PALACE, { open: 1 }); G.frame(0, 0, 0, 1); }
      if (R() < .4) { G.box(p[0] + 4, p[1] + 3, 1.1, 1.1, y1, y1 + 4.4, L.STONE, STONE); G.dome(p[0] + 4, p[1] + 3, y1 + 4.4, .7, .7, 6, 2); } }
  } else if (roof && quad && area < (st === 9 ? 900 : 720)) {
    const w = Math.min(Math.hypot(r0[0][0] - r0[1][0], r0[0][1] - r0[1][1]), Math.hypot(r0[1][0] - r0[2][0], r0[1][1] - r0[2][1])), rh = Math.min(3.6, w * .25);
    const k = .82 + R() * .3; G.hip(r0, y1, rh, rc === TILEC ? L.TILE : L.LEAD, [rc[0] * k, rc[1] * k, rc[2] * k], st === 1 || st === 9 ? .9 : .4);
    if (core && R() < .55) { const p = r0[0], q = r0[2], t = .34; G.box(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, .8, .8, y1 + rh * .2, y1 + rh + 1.1, L.BRICK, [205, 170, 150]); }
    if (w > 3 && core && st === 0 && R() < .16 && W.smoke) W.smoke.push([r0[0][0] + (r0[2][0] - r0[0][0]) * .34, y1 + rh + 1.2, r0[0][1] + (r0[2][1] - r0[0][1]) * .34]);
  } else {
    G.poly(r0, holes, y1, L.PLAIN, [150, 148, 146]);
    if (core && area > 90 && R() < .7) { const p = r0[0], q = r0[r0.length >> 1], c = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (inside(c, r0) && !holes.some(z => inside(c, z)) && edge(c, rings) > 2.4) G.box(c[0], c[1], 3, 3.6, y1, y1 + 2.4, L.PLAIN, col); }
  }
  if (st === 10) haydarpasa(G, r0, y1, col);
  stampBox(r0, y1 + (roof ? 1.5 : .3));
}
function stampBox(r, top) { for (let i = 1; i < r.length - 1; i++) if (r.length === 4) stampTri(r[0], r[i], r[i + 1], top); if (r.length !== 4) for (const t of THREE.ShapeUtils.triangulateShape(r.map(p => new THREE.Vector2(p[0], p[1])), [])) stampTri(r[t[0]], r[t[1]], r[t[2]], top); }
function haydarpasa(G, r, y, c) { // dik arduvaz çatı ve köşe kuleleri
  const b = obb(r); G.frame(b.x, b.n, b.dx, b.dn); const w = b.d, l = b.w; G.box(0, 0, w * .9, l * .9, y, y + 1.2, L.STONE, c); G.hip([[-w * .45, -l * .45], [w * .45, -l * .45], [w * .45, l * .45], [-w * .45, l * .45]], y + 1.2, 11, L.LEAD, [104, 112, 124]);
  for (const s of [-1, 1]) for (const f of [-1, 1]) { G.frus(s * w * .46, f * l * .46, y - 24, y + 7, 5, 5, 12, L.KAGIR, c, { smooth: true }); G.frus(s * w * .46, f * l * .46, y + 7, y + 20, 5.6, .1, 12, L.LEAD, [104, 112, 124]); }
  G.frame(0, 0, 0, 1);
}
function smallMosque(G, b, y0, h, core, R) { // mahalle camii: kubbe + tek minare
  let fx = b.dx, fn = b.dn; const q = [.67, -.742]; for (const [x, n] of [[b.dx, b.dn], [-b.dx, -b.dn], [b.dn, -b.dx], [-b.dn, b.dx]]) if (x * q[0] + n * q[1] > fx * q[0] + fn * q[1]) { fx = x; fn = n; }
  const along = Math.abs(fx * b.dx + fn * b.dn) > .7, len = along ? b.w : b.d, wid = along ? b.d : b.w, s = Math.min(wid, len), c = R() < .6 ? STONE : WHITE, sg = core ? 16 : 10;
  G.frame(b.x, b.n, fx, fn, y0); const bk = Math.max(0, (len - s) / 2), r = s * .40, dh = h * .3 + 1;
  G.box(0, bk * .5, wid * .98, Math.max(s, len - bk * .5) * .98, -1.5, h, L.MOSQ, c); G.frus(0, bk, h, h + dh, r * 1.04, r, sg, L.DRUM, c, { smooth: true, w: 1 }); G.dome(0, bk, h + dh, r, r * .82, sg, 5, LEAD, { alem: 2 });
  if (s > 13) for (const i of [-1, 1]) for (const j of [-1, 1]) G.dome(i * s * .40, bk + j * s * .40, h, s * .1, s * .1, 7, 2);
  if (bk > 2.5) { const k = Math.max(3, Math.round(wid / 5)); for (let i = 0; i < k; i++) G.dome((i + .5 - k / 2) * wid / k, -len / 2 + 2.4, h - .1, Math.min(2.3, wid / k * .45), 1.6, 7, 2); }
  const mh = h + 9 + s * .72; minaret(G, wid * .49, -len / 2 + Math.min(len * .35, bk * 2 + 1), mh, Math.max(.95, s * .045), s > 24 ? 2 : 1, c, core ? 10 : 6);
  if (s > 32) minaret(G, -wid * .49, -len / 2 + Math.min(len * .35, bk * 2 + 1), mh, Math.max(.95, s * .045), 2, c, core ? 10 : 6);
  G.frame(0, 0, 0, 1);
}
// h: külah ucuna kadar yükseklik
export function minaret(G, a, b, h, r, bal, c = WHITE, seg = 14, o = {}) {
  const cone = h * .15, top = h - cone - h * .035, bs = o.base ?? h * .2, lay = o.lay ?? L.STONE; G.box(a, b, r * 3, r * 3, -1.5, bs * .78, lay, c, { open: 1 }); G.frus(a, b, bs * .78, bs, r * 1.75, r * 1.05, 8, lay, c, { ph: Math.PI / 8 });
  G.frus(a, b, bs, top, r * 1.03, r * .86, seg, lay, c, { smooth: true });
  const span = top - bs; for (let i = 0; i < bal; i++) { const y = bal === 1 ? bs + span * .80 : bal === 2 ? bs + span * (.52 + i * .30) : bs + span * (.40 + i * .235); G.frus(a, b, y - r * 1.5, y, r * .95, r * 1.75, seg, L.STONE, c); G.frus(a, b, y, y + .95, r * 1.75, r * 1.75, seg, L.DRUM, c, { u: seg, w: .5, cap: 1 }); G.dome(a, b, y, r * 1.66, .1, seg, 1, c, { lay: L.PLAIN }); }
  G.frus(a, b, top, top + .4, r * 1.12, r * 1.12, seg, L.STONE, c); G.frus(a, b, top + .4, h - h * .03, r * 1.12, .05, seg, L.LEAD, [112, 119, 129]); G.alem(a, b, h - h * .045, Math.max(1.6, h * .05));
}

/* ---------- ağaçlar ---------- */
export function buildTrees(scene, q) {
  const D = new DataView(W.trees), N = D.byteLength / 6, B = new Map();
  for (let i = 0; i < N; i++) { const x = D.getUint16(i * 6, true) / 5 + W.X0, n = D.getUint16(i * 6 + 2, true) / 5 + W.N0, t = D.getUint8(i * 6 + 4), s = D.getUint8(i * 6 + 5) / 100; const k = ((n - W.N0) / 256 | 0) * 128 + ((x - W.X0) / 256 | 0); let c = B.get(k); if (!c) B.set(k, c = [[], [], [], []]); c[t].push([x, n, s]); }
  const G = [bareTree(3, 1.25), bareTree(8, .95), conifer(1), conifer(0)], mat = treeMaterial(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), R = rng(77); W.treeChunks = [];
  for (const c of B.values()) c.forEach((a, t) => {
    if (!a.length) return; const im = new THREE.InstancedMesh(G[t], mat, a.length); a.sort(() => R() - .5);
    a.forEach(([x, n, s], i) => { Q.setFromAxisAngle(Y, R() * 6.28); const k = s * (.92 + R() * .16); M.compose(new THREE.Vector3(x, ground(x, n) - .15, -n), Q, new THREE.Vector3(k, s, k)); im.setMatrixAt(i, M); });
    im.computeBoundingSphere(); im.matrixAutoUpdate = false; im.userData.n = a.length; im.layers.enable(2); scene.add(im); W.treeChunks.push(im);
  });
}
function treeGeo(P, N, T, C, I) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setAttribute('aC', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g; }
function bareTree(seed, sc) { // gövde + ince dal kartları
  const R = rng(seed), P = [], N = [], T = [], C = [], I = []; const H = 11 * sc;
  const limb = (a, b, r0, r1) => { const d = new THREE.Vector3().subVectors(b, a).normalize(), u = new THREE.Vector3(0, 0, 1).cross(d).normalize(); if (u.lengthSq() < .1) u.set(1, 0, 0); const v = new THREE.Vector3().crossVectors(d, u), s = P.length / 3, k = 5; for (let i = 0; i <= k; i++) { const t = i / k * 6.283, x = Math.cos(t), y = Math.sin(t); for (const [p, r] of [[a, r0], [b, r1]]) { P.push(p.x + (u.x * x + v.x * y) * r, p.y + (u.y * x + v.y * y) * r, p.z + (u.z * x + v.z * y) * r); N.push(u.x * x + v.x * y, u.y * x + v.y * y, u.z * x + v.z * y); T.push(-1, -1); C.push(.20, .165, .135); } } for (let i = 0; i < k; i++) { const q = s + i * 2; I.push(q, q + 2, q + 3, q, q + 3, q + 1); } };
  const o = new THREE.Vector3(), f = new THREE.Vector3(.2, H * .36, .1); limb(o, f, .36 * sc, .26 * sc);
  for (let i = 0; i < 5; i++) { const t = i / 5 * 6.28 + R(), e = new THREE.Vector3(Math.cos(t) * H * (.2 + R() * .1), H * (.62 + R() * .16), Math.sin(t) * H * (.2 + R() * .1)); limb(f, e, .17 * sc, .05 * sc); }
  for (let i = 0; i < 7; i++) { // dal kartı
    const t = i / 7 * 6.28 + R() * .5, w = H * (.36 + R() * .1), tilt = i < 5 ? .25 + R() * .35 : 1.1, d = i < 5 ? H * .13 : 0, cx = Math.cos(t) * d, cz = Math.sin(t) * d, y0 = i < 5 ? H * .30 : H * .55, ux = -Math.sin(t), uz = Math.cos(t), vx = Math.cos(t) * Math.sin(tilt), vy = Math.cos(tilt), vz = Math.sin(t) * Math.sin(tilt), hh = H * .72, s = P.length / 3;
    for (const [a, b] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { P.push(cx + ux * w * a + vx * hh * (b - (i < 5 ? 0 : .5)), y0 + vy * hh * b, cz + uz * w * a + vz * hh * (b - (i < 5 ? 0 : .5))); const l = Math.hypot(ux * a * .6 + vx, .75, uz * a * .6 + vz); N.push((ux * a * .6 + vx) / l, .75 / l, (uz * a * .6 + vz) / l); T.push((a + 1) / 2, b); C.push(1, 1, 1); } I.push(s, s + 1, s + 2, s, s + 2, s + 3);
  }
  return treeGeo(P, N, T, C, I);
}
function conifer(cypress) {
  const R = rng(9), P = [], N = [], T = [], C = [], I = [], K = [];
  if (cypress) for (let i = 0; i < 7; i++) { const t = i / 6; K.push([1.25 * Math.sin(.5 + t * 2.35) + .18, 1 + i * 2, 3.4]); } else for (let i = 0; i < 7; i++) K.push([3.5 * (1 - i / 7.6), 1.5 + i * 1.45, 2.5]);
  K.forEach(([r, y, h], q) => { const s = P.length / 3, k = 11, ph = R() * 6; for (let i = 0; i <= k; i++) { const e = i % k, t = e / k * 6.283 + ph, j = (e % 2 ? 1.12 : .74) * (.9 + (Math.sin(e * 7.3 + q * 3) + 1) * .1), x = Math.cos(t), z = Math.sin(t), d = e % 2 ? .55 : 0;
    P.push(x * r * j, y - d * (cypress ? .4 : 1), z * r * j); N.push(x * .85, .35, z * .85); T.push(cypress ? -3 : -2, 0); C.push(.038, .062, .042); P.push(x * r * .12, y + h, z * r * .12); N.push(x * .7, .75, z * .7); T.push(cypress ? -3 : -2, 0); C.push(.075, .11, .07); }
    for (let i = 0; i < k; i++) { const g = s + i * 2; I.push(g, g + 1, g + 3, g, g + 3, g + 2); } });
  const s = P.length / 3; for (let i = 0; i <= 5; i++) { const t = i / 5 * 6.283; for (const y of [-.3, 2.4]) { P.push(Math.cos(t) * .22, y, Math.sin(t) * .22); N.push(Math.cos(t), 0, Math.sin(t)); T.push(-1, -1); C.push(.15, .12, .1); } } for (let i = 0; i < 5; i++) { const q = s + i * 2; I.push(q, q + 1, q + 3, q, q + 3, q + 2); }
  return treeGeo(P, N, T, C, I);
}
function twigTexture() { // özyinelemeli çıplak dal; üst kenarlarda kar
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), R = rng(21); g.lineCap = 'round';
  const seg = []; const br = (x, y, a, l, w, d) => { const x2 = x + Math.cos(a) * l, y2 = y - Math.sin(a) * l; seg.push([x, y, x2, y2, w]); if (d > 0) { const k = d > 3 ? 3 : 2 + (R() < .55 ? 1 : 0); for (let i = 0; i < k; i++) br(x2, y2, a + (R() - .5) * 1.35, l * (.62 + R() * .24), w * .66, d - 1); if (R() < .6) br(x + (x2 - x) * .55, y + (y2 - y) * .55, a + (R() < .5 ? -1 : 1) * (.5 + R() * .5), l * .6, w * .55, d - 1); } };
  for (const a of [1.57, 1.05, 2.1]) br(S / 2, S - 4, a, S * .20, 8, 5);
  g.strokeStyle = '#4a3f36'; for (const s of seg) { g.lineWidth = Math.max(1.5, s[4]); g.beginPath(); g.moveTo(s[0], s[1]); g.lineTo(s[2], s[3]); g.stroke(); }
  g.strokeStyle = '#eef3f8'; for (const s of seg) { g.lineWidth = Math.max(1.3, s[4] * .62); const o = Math.max(.8, s[4] * .34); g.globalAlpha = Math.abs(s[2] - s[0]) > Math.abs(s[3] - s[1]) * .45 ? 1 : .35; g.beginPath(); g.moveTo(s[0], s[1] - o); g.lineTo(s[2], s[3] - o); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; return t;
}
function treeMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { ...U, uTwig: { value: W.twig = twigTexture() } },
    vertexShader: `attribute vec3 aC; varying vec3 vN,vW,vC; varying vec2 vT; uniform float uTime; void main(){vec4 w=instanceMatrix*vec4(position,1.); float s=sin(uTime*1.3+w.x*.21+w.z*.17)*.012*position.y; w.x+=s; w.z+=s*.6; vW=w.xyz; vN=normalize(mat3(instanceMatrix)*normal); vT=uv; vC=aC; gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `uniform sampler2D uTwig; varying vec3 vN,vW,vC; varying vec2 vT; ${COMMON}
void main(){ vec3 a=vC; vec3 n=normalize(vN);
  if(vT.x>-.5){ vec4 t=texture2D(uTwig,vT); float d=length(vW-cameraPosition); if(t.a<mix(.42,.16,smoothstep(40.,500.,d))) discard; a=lin(t.rgb/max(t.a,.3)); a=mix(a,vec3(.62,.655,.70),.18*uSnowAmt); }
  else { float k=texture2D(uNoise,vW.xz*.55+vW.y*.37).g; if(!gl_FrontFacing) a*=.45; float s=vT.x<-1.5?smoothstep(.50,.66,k*.8+n.y*(vT.x<-2.5?.14:.30)):smoothstep(.5,.8,n.y+k*.4)*.6; a=mix(a,vec3(.78,.83,.885),s*uSnowAmt); }
  vec3 c=a*lightAt(n,vW)*(.72+.28*smoothstep(0.,6.,vW.y)); gl_FragColor=vec4(toScreen(fogged(c,vW)),1.); }`,
  });
}

/* ---------- görüş mesafesine göre ayrıntı ---------- */
export function updateLOD(cam, q) {
  const p = cam.position;
  for (const t of W.tiles) { const d = Math.hypot(t.userData.cx - p.x, t.userData.cz - p.z); const g = t.userData.lod[d < 1300 ? 0 : 1]; if (t.geometry !== g) t.geometry = g; }
  for (const m of W.chunks) { const s = m.geometry.boundingSphere, d = Math.max(0, s.center.distanceTo(p) - s.radius); m.visible = d < q.far; m.geometry.setDrawRange(0, d < q.lod1 ? m.userData.full : d < q.lod2 ? m.userData.mid : m.userData.low); }
  for (const m of W.treeChunks) { const s = m.boundingSphere, d = Math.max(0, s.center.distanceTo(p) - s.radius); m.visible = d < q.tree; const f = d < q.tree * .3 ? 1 : d < q.tree * .6 ? .6 : .35; m.count = Math.max(1, Math.ceil(m.userData.n * f)); }
}
