// Küçük bir geometri kurucu: bütün binalar ve anıtlar bununla üretilir.
// Yerel eksenler: a = sağ, b = ileri, y = yukarı. Dünya: x = doğu, z = -kuzey.
import * as THREE from 'three';
import { L, SIZE } from './textures.js';

export const hex = h => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const mul = (c, k) => [Math.min(255, c[0] * k), Math.min(255, c[1] * k), Math.min(255, c[2] * k)];

export class Geo {
  constructor(cap = 4096) { this.n = 0; this.m = 0; this.P = new Float32Array(cap * 3); this.N = new Int8Array(cap * 4); this.T = new Float32Array(cap * 2); this.C = new Uint8Array(cap * 4); this.I = new Uint32Array(cap * 2); this.frame(0, 0, 0, 1); this.y = 0; }
  frame(x, n, fx, fn, y = 0) { const l = Math.hypot(fx, fn); this.ox = x; this.on = n; this.fx = fx / l; this.fn = fn / l; this.y = y; return this; }
  _grow() { const g = (A, k) => { const B = new A.constructor(A.length * 2); B.set(A); return B; }; this.P = g(this.P); this.N = g(this.N); this.T = g(this.T); this.C = g(this.C); }
  // tek köşe (yerel konum + yerel normal)
  v(a, y, b, na, ny, nb, u, w, c, lay) {
    if ((this.n + 1) * 3 > this.P.length) this._grow();
    const i = this.n++, { fx, fn } = this;
    this.P[i * 3] = this.ox + a * fn + b * fx; this.P[i * 3 + 1] = this.y + y; this.P[i * 3 + 2] = -(this.on - a * fx + b * fn);
    this.N[i * 4] = (na * fn + nb * fx) * 127; this.N[i * 4 + 1] = ny * 127; this.N[i * 4 + 2] = -(-na * fx + nb * fn) * 127;
    this.T[i * 2] = u; this.T[i * 2 + 1] = w;
    this.C[i * 4] = c[0]; this.C[i * 4 + 1] = c[1]; this.C[i * 4 + 2] = c[2]; this.C[i * 4 + 3] = lay;
    return i;
  }
  t(i, j, k) { if (this.m + 3 > this.I.length) { const B = new Uint32Array(this.I.length * 2); B.set(this.I); this.I = B; } this.I[this.m++] = i; this.I[this.m++] = j; this.I[this.m++] = k; }
  // dört köşe [a,y,b]; dışarıdan bakınca saat yönünün tersi
  quad(p, q, r, s, lay, c, o = {}) {
    const ux = q[0] - p[0], uy = q[1] - p[1], ub = q[2] - p[2]; let wx = s[0] - p[0], wy = s[1] - p[1], wb = s[2] - p[2];
    if (Math.abs(wx) + Math.abs(wy) + Math.abs(wb) < 1e-5) { wx = r[0] - p[0]; wy = r[1] - p[1]; wb = r[2] - p[2]; }
    let nx = -(uy * wb - ub * wy), ny = -(ub * wx - ux * wb), nb = -(ux * wy - uy * wx); const l = Math.hypot(nx, ny, nb) || 1; nx /= l; ny /= l; nb /= l;
    const S = SIZE[lay] ?? SIZE[0], lu = Math.hypot(ux, uy, ub), lw = Math.hypot(wx, wy, wb);
    const U = o.u ?? lu / S[0], W = o.w ?? lw / S[1], v0 = o.v0 ?? 0, c0 = o.ao ? mul(c, o.ao) : c;
    const du = q => ((q[0] - p[0]) * ux + (q[1] - p[1]) * uy + (q[2] - p[2]) * ub) / (lu * lu || 1);
    const i = this.v(p[0], p[1], p[2], nx, ny, nb, 0, v0, c0, lay), j = this.v(q[0], q[1], q[2], nx, ny, nb, U, v0, c0, lay);
    const k = this.v(r[0], r[1], r[2], nx, ny, nb, U * du(r), v0 + W, c, lay), m = this.v(s[0], s[1], s[2], nx, ny, nb, U * du(s), v0 + W, c, lay);
    this.t(i, j, k); this.t(i, k, m);
  }
  tri(p, q, r, lay, c) { this.quad(p, q, r, r, lay, c); }
  wall(a0, b0, a1, b1, y0, y1, lay, c, o = {}) {
    const S = (SIZE[lay] ?? SIZE[0]), len = Math.hypot(a1 - a0, b1 - b0);
    const win = lay >= 1 && lay <= 5 || lay === L.MOSQ || lay === L.DRUM;
    const u = win ? Math.max(1, Math.round(len / (S[0] / (lay === L.DRUM ? 1 : 2)))) / (lay === L.DRUM ? 1 : 2) : len / S[0];
    this.quad([a0, y0, b0], [a1, y0, b1], [a1, y1, b1], [a0, y1, b0], lay, c, { ao: .62, ...o, u: o.u ?? u });
  }
  // merkez (a,b), boyut wa x wb
  box(a, b, wa, wb, y0, y1, lay, c, o = {}) {
    const x0 = a - wa / 2, x1 = a + wa / 2, n0 = b - wb / 2, n1 = b + wb / 2;
    this.wall(x0, n0, x1, n0, y0, y1, lay, c, o); this.wall(x1, n0, x1, n1, y0, y1, lay, c, o); this.wall(x1, n1, x0, n1, y0, y1, lay, c, o); this.wall(x0, n1, x0, n0, y0, y1, lay, c, o);
    if (!o.open) this.quad([x0, y1, n0], [x1, y1, n0], [x1, y1, n1], [x0, y1, n1], o.top ?? L.LEAD, o.topc ?? c);
    if (o.bottom) this.quad([x0, y0, n1], [x1, y0, n1], [x1, y0, n0], [x0, y0, n0], L.PLAIN, c);
  }
  // kesik koni / silindir / çokgen prizma
  frus(a, b, y0, y1, r0, r1, seg, lay, c, o = {}) {
    const S = (SIZE[lay] ?? SIZE[0]), ph = o.ph ?? 0, sm = o.smooth ?? seg > 8, sl = (r0 - r1) / Math.max(.01, y1 - y0), nl = Math.hypot(1, sl);
    const cb = o.ao ? mul(c, o.ao) : c, per = Math.PI * 2 * Math.max(r0, r1), U = o.u ?? Math.max(1, Math.round(per / S[0])), W = o.w ?? Math.hypot(y1 - y0, r0 - r1) / S[1], A0 = o.a0 ?? 0, A1 = o.a1 ?? 1;
    const at = i => ph + (A0 + (A1 - A0) * i / seg) * Math.PI * 2;
    if (sm) {
      const s0 = this.n;
      for (let i = 0; i <= seg; i++) { const t = at(i), x = Math.cos(t), z = Math.sin(t); this.v(a + x * r0, y0, b + z * r0, x / nl, sl / nl, z / nl, U * i / seg, 0, cb, lay); this.v(a + x * r1, y1, b + z * r1, x / nl, sl / nl, z / nl, U * i / seg, W, c, lay); }
      for (let i = 0; i < seg; i++) { const k = s0 + i * 2; this.t(k, k + 2, k + 3); this.t(k, k + 3, k + 1); }
    } else for (let i = 0; i < seg; i++) { const t = at(i), q = at(i + 1); this.quad([a + Math.cos(t) * r0, y0, b + Math.sin(t) * r0], [a + Math.cos(q) * r0, y0, b + Math.sin(q) * r0], [a + Math.cos(q) * r1, y1, b + Math.sin(q) * r1], [a + Math.cos(t) * r1, y1, b + Math.sin(t) * r1], lay, c, { ao: o.ao, u: U / seg, w: W }); }
    if (o.cap && r1 > .01) { const s0 = this.n; this.v(a, y1, b, 0, 1, 0, 0, 0, c, o.capl ?? L.PLAIN); for (let i = 0; i <= seg; i++) { const t = at(i); this.v(a + Math.cos(t) * r1, y1, b + Math.sin(t) * r1, 0, 1, 0, 0, 0, c, o.capl ?? L.PLAIN); } for (let i = 0; i < seg; i++) this.t(s0, s0 + i + 1, s0 + i + 2); }
  }
  // kubbe: r yarıçap, h yükseklik
  dome(a, b, y, r, h, seg = 24, rows = 7, c = LEAD, o = {}) {
    const lay = o.lay ?? L.LEAD, s0 = this.n, A0 = o.a0 ?? 0, A1 = o.a1 ?? 1, U = Math.max(2, Math.round(2 * Math.PI * r / (SIZE[lay] ?? SIZE[0])[0]));
    for (let j = 0; j <= rows; j++) { const p = j / rows * Math.PI / 2, cr = Math.cos(p), sy = Math.sin(p); let nr = cr / r, ny = sy / h; const l = Math.hypot(nr, ny); nr /= l; ny /= l;
      for (let i = 0; i <= seg; i++) { const t = (A0 + (A1 - A0) * i / seg) * Math.PI * 2, x = Math.cos(t), z = Math.sin(t); this.v(a + x * r * cr, y + h * sy, b + z * r * cr, x * nr, ny, z * nr, U * i / seg, p * r / (SIZE[lay] ?? SIZE[0])[1], c, lay); } }
    for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const k = s0 + j * (seg + 1) + i, q = k + seg + 1; this.t(k, k + 1, q + 1); if (j < rows - 1) this.t(k, q + 1, q); }
    if (o.alem) this.alem(a, b, y + h - .1, o.alem);
  }
  alem(a, b, y, h) { const g = GOLD; this.frus(a, b, y, y + h * .55, h * .045, h * .03, 5, L.PLAIN, g); this.dome(a, b, y + h * .16, h * .12, h * .12, 6, 2, g, { lay: L.PLAIN }); this.dome(a, b, y + h * .38, h * .085, h * .085, 6, 2, g, { lay: L.PLAIN }); this.frus(a, b, y + h * .55, y + h, h * .07, .01, 5, L.PLAIN, g); }
  poly(ring, holes, y, lay, c) { // düz çatı
    const S = (SIZE[lay] ?? SIZE[0]); let idx;
    const all = holes.length ? ring.concat(...holes) : ring;
    if (!holes.length && ring.length === 4 && convex(ring)) idx = [[0, 1, 2], [0, 2, 3]];
    else idx = THREE.ShapeUtils.triangulateShape(ring.map(p => new THREE.Vector2(p[0], p[1])), holes.map(h => h.map(p => new THREE.Vector2(p[0], p[1]))));
    const s0 = this.n; for (const p of all) this.v(p[0], y, p[1], 0, 1, 0, p[0] / S[0], p[1] / S[1], c, lay);
    for (const t of idx) this.t(s0 + t[0], s0 + t[1], s0 + t[2]);
  }
  // dörtgen taban üzerine kırma çatı
  hip(r, y, h, lay, c, over = .45) {
    let q = r; const d = (i, j) => Math.hypot(q[i][0] - q[j][0], q[i][1] - q[j][1]);
    if (d(0, 1) + d(2, 3) < d(1, 2) + d(3, 0)) q = [q[1], q[2], q[3], q[0]];
    const cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cn = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
    q = q.map(p => { const l = Math.hypot(p[0] - cx, p[1] - cn) || 1, k = 1 + over * 1.3 / l; return [cx + (p[0] - cx) * k, cn + (p[1] - cn) * k]; });
    const L1 = (d(0, 1) + d(2, 3)) / 2, W1 = (d(1, 2) + d(3, 0)) / 2, e = Math.min(.5, .5 * W1 / L1 * .95);
    const m0 = [(q[3][0] + q[0][0]) / 2, (q[3][1] + q[0][1]) / 2], m1 = [(q[1][0] + q[2][0]) / 2, (q[1][1] + q[2][1]) / 2];
    const A = [m0[0] + (m1[0] - m0[0]) * e, y + h, m0[1] + (m1[1] - m0[1]) * e], B = [m1[0] + (m0[0] - m1[0]) * e, y + h, m1[1] + (m0[1] - m1[1]) * e];
    const P = q.map(p => [p[0], y, p[1]]);
    this.quad(P[0], P[1], B, A, lay, c); this.quad(P[2], P[3], A, B, lay, c); this.tri(P[1], P[2], B, lay, c); this.tri(P[3], P[0], A, lay, c);
  }
  gable(a, b, wa, wb, y, h, lay, c, wl, wc) { // mahya b yönünde
    const x0 = a - wa / 2, x1 = a + wa / 2, n0 = b - wb / 2, n1 = b + wb / 2;
    this.quad([x1, y, n0], [x1, y, n1], [a, y + h, n1], [a, y + h, n0], lay, c); this.quad([x0, y, n1], [x0, y, n0], [a, y + h, n0], [a, y + h, n1], lay, c);
    this.tri([x0, y, n0], [x1, y, n0], [a, y + h, n0], wl ?? L.PLAIN, wc ?? c); this.tri([x1, y, n1], [x0, y, n1], [a, y + h, n1], wl ?? L.PLAIN, wc ?? c);
  }
  // kemerli açıklık: (a0,b0)-(a1,b1) arasında, y0..y1; kemer başlangıcı ys
  arch(a0, b0, a1, b1, y0, ys, y1, pier, lay, c, seg = 8, point = 1.12) {
    const len = Math.hypot(a1 - a0, b1 - b0), da = (a1 - a0) / len, db = (b1 - b0) / len, S = (SIZE[lay] ?? SIZE[0]), na = db, nb = -da;
    const at = (s, y) => this.v(a0 + da * s, y, b0 + db * s, na, 0, nb, s / S[0], y / S[1], c, lay);
    const face = (s0, s1, ya, yb) => { const i = at(s0, ya), j = at(s1, ya), k = at(s1, yb), m = at(s0, yb); this.t(i, j, k); this.t(i, k, m); };
    if (pier > 0) { face(0, pier, y0, y1); face(len - pier, len, y0, y1); }
    const r = (len - 2 * pier) / 2; let px = pier, py = ys;
    for (let i = 1; i <= seg; i++) { const t = Math.PI * (1 - i / seg), x = pier + r + Math.cos(t) * r, y = Math.min(y1 - .05, ys + Math.pow(Math.sin(t), .92) * r * point); const A = at(px, py), B = at(x, y), C = at(x, y1), D = at(px, y1); this.t(A, B, C); this.t(A, C, D); px = x; py = y; }
  }
  mesh(mat) {
    const g = new THREE.BufferGeometry(), n = this.n;
    g.setAttribute('position', new THREE.BufferAttribute(this.P.slice(0, n * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.N.slice(0, n * 4), 4, true));
    g.setAttribute('uv', new THREE.BufferAttribute(this.T.slice(0, n * 2), 2)); g.setAttribute('aCol', new THREE.BufferAttribute(this.C.slice(0, n * 4), 4, true));
    g.setIndex(new THREE.BufferAttribute(n < 65536 ? new Uint16Array(this.I.subarray(0, this.m)) : this.I.slice(0, this.m), 1)); g.computeBoundingSphere(); g.computeBoundingBox();
    const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; return m;
  }
}
export const LEAD = [142, 147, 154], GOLD = [226, 178, 74], STONE = [214, 205, 188], WHITE = [238, 234, 226], TILEC = [186, 98, 66];
function convex(r) { for (let i = 0; i < 4; i++) { const a = r[i], b = r[(i + 1) % 4], c = r[(i + 2) % 4]; if ((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) < 0) return false; } return true; }
