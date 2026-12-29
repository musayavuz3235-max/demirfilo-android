// Elle modellenen simge yapılar. Konum, yön, kubbe yarıçapı ve minare yerleri gerçek ölçülerdendir.
import * as THREE from 'three';
import { Geo, LEAD, GOLD, STONE, WHITE, TILEC } from './geo.js';
import { L } from './textures.js';
import { worldMaterial } from './shaders.js';
import { ground, stampMesh, minaret, W } from './world.js';

const PINK = [214, 158, 130], CREAM = [226, 216, 196], GREY = [176, 172, 164], DARK = [70, 66, 62], WINE = [150, 74, 60], CONE = [112, 119, 129], ROSE = [205, 170, 150];
const Q4 = [[1, 1], [1, -1], [-1, -1], [-1, 1]];

function add(scene, G, base, o = {}) {
  const m = G.mesh(worldMaterial({ flood: o.flood ?? 1, base, ...o })); m.layers.enable(1); m.layers.enable(3); scene.add(m); if (!o.ghost) stampMesh(G); (W.heroes ||= []).push(m); return m;
}
// sütunlu, kemerli, kubbeli revak: (a0,b0)->(a1,b1), dış yüzü yürüyüş yönünün sağında
function portico(G, a0, b0, a1, b1, n, depth, h, r, c, o = {}) {
  const da = (a1 - a0) / n, db = (b1 - b0) / n, l = Math.hypot(da, db), na = db / l, nb = -da / l;
  for (let i = 0; i < n; i++) {
    const x = a0 + da * i, y = b0 + db * i; if (!o.closed) { G.arch(x, y, x + da, y + db, 0, h * .55, h, l * .07, L.STONE, c, 8); G.arch(x + da, y + db, x, y, 0, h * .55, h, l * .07, L.STONE, c, 6); G.frus(x, y, 0, h * .55, .38, .32, 7, L.STONE, WHITE, { smooth: true }); }
    const mx = x + da / 2 - na * depth / 2, my = y + db / 2 - nb * depth / 2; G.frus(mx, my, h - .1, h + .7, r * 1.02, r, 12, L.STONE, c); G.dome(mx, my, h + .7, r, r * .72, 14, 4, LEAD, { alem: r * .55 });
  }
  const P = (x, y) => [x, h, y]; const p0 = P(a0, b0), p1 = P(a1, b1), p2 = P(a1 - na * depth, b1 - nb * depth), p3 = P(a0 - na * depth, b0 - nb * depth); G.quad(p0, p1, p2, p3, L.LEAD, LEAD);
}
/* Selatin camii: a/b ekseninde ana kubbe merkezli. o: r kubbe, top kubbe tepesi, hall [yan, arka(-b), kıble(+b)], semi 'x4'|'x2', court [yarı en, derinlik, revak kubbe r] */
function selatin(G, o) {
  const { r, top, hw, hb, hf, c } = o, wall = o.wall ?? top * .30, dh = r * .82, drum = top * .085, dy = top - dh - drum, sr = o.sr ?? r * .92, sy = dy - sr * .74;
  G.box(0, (hf - hb) / 2, hw * 2, hf + hb, -2, wall, L.MOSQ, c);
  const ih = (hw + Math.min(hf, hb)) / 2, t2 = Math.min(ih * .84, r * 1.95); G.box(0, 0, t2 * 2, t2 * 2, wall, wall + (sy - wall) * .55, L.MOSQ, c, { w: .5 });
  const k = r * 1.09; G.box(0, 0, k * 2, k * 2, wall, dy - .6, L.STONE, c);                 // ana kubbe altı küp
  G.frus(0, 0, dy - .8, dy + drum, r * 1.07, r * 1.03, 28, L.DRUM, c, { u: 28, w: 1, smooth: true }); G.frus(0, 0, dy + drum, dy + drum + .45, r * 1.09, r * 1.05, 28, L.STONE, WHITE); G.dome(0, 0, dy + drum + .4, r * 1.03, dh, 40, 10, LEAD, { alem: r * .34 });
  for (let i = 0; i < 28; i++) { const t = (i + .5) / 28 * 6.2832; G.box(Math.cos(t) * r * 1.09, Math.sin(t) * r * 1.09, .7, .7, dy, dy + drum * .92, L.STONE, c); } // payandalar
  const sides = o.semi === 'x2' ? [[0, 1], [0, -1]] : [[0, 1], [0, -1], [1, 0], [-1, 0]];
  for (const [x, z] of sides) {
    const px = x * k * .93, pz = z * k * .93; G.frus(px, pz, sy - top * .055, sy, sr * 1.03, sr, 26, L.DRUM, c, { u: 20, w: .7, smooth: true }); G.dome(px, pz, sy, sr, sr * .74, 30, 7);
    const er = sr * .46, eo = sr * .86; for (const s of [-1, 1]) { const ex = px + (x * .78 + z * s * .74) * eo, ez = pz + (z * .78 + x * s * .74) * eo, ey = sy - er * 1.15; G.frus(ex, ez, wall - .5, ey, er * 1.05, er, 14, L.DRUM, c, { u: 9, w: .7, smooth: true }); G.dome(ex, ez, ey, er, er * .78, 16, 4, LEAD, { alem: er * .4 }); }
  }
  for (const [x, z] of Q4) { // ağırlık kuleleri ve köşe kubbeleri
    G.frus(x * k * 1.02, z * k * 1.02, wall, dy + drum * .75, r * .20, r * .19, 8, L.STONE, c); G.dome(x * k * 1.02, z * k * 1.02, dy + drum * .75, r * .205, r * .26, 12, 4, LEAD, { alem: r * .16 });
    const q = t2 * .83, cr = o.cr ?? r * .30; G.frus(x * q, z * q, wall, wall + (sy - wall) * .72, cr * 1.04, cr, 12, L.DRUM, c, { u: 8, w: .6, smooth: true }); G.dome(x * q, z * q, wall + (sy - wall) * .72, cr, cr * .8, 14, 4, LEAD, { alem: cr * .45 });
    if (o.outer) { const ax = x * hw * .86, az = z > 0 ? hf * .86 : -hb * .86; G.frus(ax, az, wall, wall + 1.4, cr * .9, cr * .88, 12, L.STONE, c); G.dome(ax, az, wall + 1.4, cr * .88, cr * .7, 12, 4, LEAD, { alem: cr * .4 }); }
  }
  if (o.semi === 'x2') for (const s of [-1, 1]) { // yan kemer aynası ve beş kubbeli yan sahın
    G.box(s * k * 1.0, 0, 1.2, k * 1.7, wall, dy - .4, L.DRUM, c, { w: 3 }); const n = 5; for (let i = 0; i < n; i++) { const cr = r * (i % 2 ? .23 : .36), z = (i - 2) * hw * .40; G.frus(s * (hw + k) * .5, z, wall, wall + 1.8, cr * 1.03, cr, 14, L.STONE, c); G.dome(s * (hw + k) * .5, z, wall + 1.8, cr, cr * .8, 16, 4, LEAD, { alem: cr * .4 }); }
    for (const z of [-1, 1]) G.box(s * k * 1.02, z * k * .96, 3, 3, wall, dy + drum, L.STONE, c);
  }
  if (o.court) { // avlu
    const [cw, cd, cr] = o.court, b1 = -hb, b0 = -hb - cd, h = o.ch ?? wall * .62, nw = Math.round(cw * 2 / (cr * 2.35)), nd = Math.round(cd / (cr * 2.35)), t = cr * 2.3;
    G.wall(-cw, b0, cw, b0, -2, h, L.MOSQ, c, { w: 1 }); G.wall(cw, b0, cw, b1, -2, h, L.MOSQ, c, { w: 1 }); G.wall(-cw, b1, -cw, b0, -2, h, L.MOSQ, c, { w: 1 });
    portico(G, cw - t, b0 + t, -cw + t, b0 + t, nw - 2, t, h, cr, c); portico(G, -cw + t, b0, -cw + t, b1, nd, t, h, cr, c); portico(G, cw - t, b1, cw - t, b0, nd, t, h, cr, c); portico(G, -cw, b1 - t, cw, b1 - t, nw, t, h + 1.6, cr, c);
    for (const [x, z] of [[-1, 0], [1, 0]]) { G.dome(x * (cw - t / 2), b0 + t / 2, h, cr, cr * .8, 12, 4); }
    G.box(0, b0, 8.5, 3.4, -2, h * 1.75, L.STONE, WHITE); G.arch(-3, b0 - 1.75, 3, b0 - 1.75, 0, h * .7, h * 1.35, .8, L.STONE, [120, 112, 102], 10); G.dome(0, b0, h * 1.75, 2.4, 2, 12, 4, LEAD, { alem: 1.6 });
    const m = (b0 + b1) / 2; G.frus(0, m, -1, 3.6, 2.9, 2.9, 6, L.DRUM, WHITE, { u: 6, w: 1 }); G.dome(0, m, 3.6, 3.5, 2, 12, 4, LEAD, { alem: 1.4 }); // şadırvan
  }
}
const flagAt = []; export const flags = flagAt;

export function buildLandmarks(scene) {
  let G, y; const at = (x, n, fx, fn, b = ground(x, n)) => { G = new Geo(20000); y = b; return G.frame(x, n, fx, fn, b); };

  /* Sultanahmet Camii: 6 minare, 4 yarım kubbe, 26 kubbeli avlu */
  at(158.4, -750, .7, -.714); selatin(G, { r: 12.6, top: 43, hw: 26.5, hb: 26, hf: 26, wall: 15, c: [224, 220, 210], court: [30, 31 + 23, 2.9], ch: 9.5, outer: 1, cr: 3.6 });
  for (const [a, b] of [[-28.6, -28.4], [28.6, -28.4], [-28.6, 28.4], [28.6, 28.4]]) minaret(G, a, b, 64, 1.55, 3, [228, 224, 214], 16); for (const a of [-31, 31]) minaret(G, a, -83, 54, 1.45, 2, [228, 224, 214], 16);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) G.dome(s * 28.5, -20 + i * 8, 9, 1.9, 1.3, 10, 3); for (const s of [-1, 1]) G.box(s * 28.5, 0, 4.2, 48, -2, 9, L.DRUM, [224, 220, 210], { w: 2 });
  add(scene, G, y);

  /* Ayasofya */
  at(424.1, -385.7, .843, -.538);
  { const c = PINK, s2 = [198, 146, 120];
    G.box(0, 1, 70, 74, -2, 13, L.MOSQ, c, { w: 1.5 }); G.box(0, 1, 66, 70, 13, 21.5, L.DRUM, c, { w: 2 }); G.box(0, -42, 62, 12, -2, 14, L.MOSQ, c); G.box(0, -50, 60, 6, -2, 8.5, L.KAGIR, s2); // yan sahınlar, narteksler
    G.box(0, 0, 36, 37, 20, 40, L.STONE, c); G.box(0, 0, 40, 40, 39.6, 41.4, L.STONE, c);
    for (const s of [-1, 1]) { G.box(s * 18.4, 0, 1, 31, 22, 39, L.DRUM, s2, { w: 4 }); // timpanon
      for (const f of [-1, 1]) { G.box(s * 27.5, f * 15.4, 20, 7.4, -2, 33, L.STONE, c); G.quad([s * 37.5, 33, f * 15.4 - s * 3.7], [s * 37.5, 33, f * 15.4 + s * 3.7], [s * 17.5, 39.5, f * 15.4 + s * 3.7], [s * 17.5, 39.5, f * 15.4 - s * 3.7], L.LEAD, LEAD); for (const z of [-3.7, 3.7]) G.tri(...(z * s < 0 ? [[s * 37.5, 33, f * 15.4 + z], [s * 17.5, 39.5, f * 15.4 + z], [s * 17.5, 33, f * 15.4 + z]] : [[s * 17.5, 33, f * 15.4 + z], [s * 17.5, 39.5, f * 15.4 + z], [s * 37.5, 33, f * 15.4 + z]]), L.STONE, c); G.box(s * 21, f * 15.4, 4.4, 4.4, 38, 41.5, L.STONE, c); G.dome(s * 21, f * 15.4, 41.5, 2.3, 1.8, 10, 3); } }
    G.frus(0, 0, 41, 45.4, 17.6, 17, 40, L.DRUM, c, { u: 40, w: 1.1, smooth: true }); for (let i = 0; i < 40; i++) { const t = (i + .5) / 40 * 6.2832; G.box(Math.cos(t) * 17.5, Math.sin(t) * 17.5, 1, 1, 41, 45.2, L.STONE, c); }
    G.dome(0, 0, 45.2, 16.8, 10.6, 48, 11, LEAD, { alem: 4.6 });
    for (const f of [-1, 1]) { G.frus(0, f * 18, 22, 27.5, 16.6, 16.2, 28, L.DRUM, c, { u: 22, w: 1.3, smooth: true }); G.dome(0, f * 18, 27.5, 16.2, 12.6, 32, 8); for (const s of [-1, 1]) { G.frus(s * 14, f * 29.5, 14, 21.5, 7.6, 7.4, 18, L.DRUM, c, { u: 10, w: 1.6, smooth: true }); G.dome(s * 14, f * 29.5, 21.5, 7.4, 6.2, 18, 5); } }
    G.frus(0, 40, -2, 20, 7.6, 7.4, 3, L.DRUM, c, { u: 6, w: 5, a0: -.02, a1: .52, smooth: false }); G.dome(0, 38, 20, 7.6, 6, 20, 5); G.frus(0, 36, 13, 20.2, 8.4, 8.4, 14, L.STONE, c);
    for (let i = 0; i < 6; i++) G.box(-25 + i * 10, -55, 2.6, 6, -2, 12 + (i % 2) * 3, L.STONE, s2); for (const s of [-1, 1]) for (const f of [-1, 0, 1]) { G.box(s * 38, f * 22 + 4, 7, 5, -2, 15, L.STONE, s2); }
    for (const [s, f] of [[-26, 28], [26, 28], [-26, -26], [26, -26]]) { G.frus(s, f, 21, 23, 4.6, 4.5, 12, L.STONE, c); G.dome(s, f, 23, 4.5, 3.4, 14, 4); }
    minaret(G, 39.8, -53, 60, 2.9, 1, CREAM, 14, { base: 24 }); minaret(G, -32.6, -53.5, 60, 2.9, 1, CREAM, 14, { base: 24 }); minaret(G, -33.4, 43.3, 60, 2.5, 1, [188, 104, 78], 8, { lay: L.BRICK, base: 20 }); minaret(G, 39, 53.3, 60, 1.9, 1, WHITE, 14, { base: 18 }); }
  add(scene, G, y);

  /* Süleymaniye Camii */
  at(-921, 449, .67, -.742); { const c = [226, 218, 200]; selatin(G, { r: 13.6, top: 53, hw: 31.5, hb: 31, hf: 33, wall: 17, semi: 'x2', c, court: [29, 46, 3], ch: 10.5, sr: 12.6, cr: 4 });
    for (const a of [-34.6, 34.6]) { minaret(G, a, -33.5, 76, 1.95, 3, c, 16); minaret(G, a * .96, -79.5, 56, 1.65, 2, c, 16); } for (const s of [-1, 1]) { G.box(s * 33.5, 0, 5, 52, -2, 11, L.DRUM, c, { w: 2 }); for (let i = 0; i < 9; i++) G.dome(s * 33.5, -22 + i * 5.5, 11, 1.7, 1.1, 8, 3); } }
  add(scene, G, y);

  /* Yeni Cami */
  at(-236, 540, .688, -.727); selatin(G, { r: 9.2, top: 38, hw: 21, hb: 21, hf: 21, wall: 13, c: [212, 206, 194], court: [19.5, 37, 2.4], ch: 8.5, outer: 1 }); for (const a of [-22.5, 22.5]) minaret(G, a, -23, 54, 1.45, 3, [216, 210, 198], 14); add(scene, G, y);
  /* Beyazıt Camii */
  at(-804, -205.5, .633, -.774); selatin(G, { r: 9, top: 40, hw: 20.5, hb: 20.5, hf: 20.5, wall: 14, semi: 'x2', c: [218, 208, 190], court: [20.5, 40, 2.8], ch: 8.5, cr: 3.2 });
  for (const s of [-1, 1]) { G.box(s * 29, -20, 18, 12, -2, 8, L.MOSQ, [218, 208, 190]); for (let i = 0; i < 3; i++) G.dome(s * (23.5 + i * 5.6), -20, 8, 2.5, 1.9, 12, 4); minaret(G, s * 40.3, -20.8, 52, 1.6, 1, s > 0 ? [206, 178, 156] : CREAM, 14, { lay: s > 0 ? L.BRICK : L.STONE }); } add(scene, G, y);
  /* Şehzade, Nuruosmaniye, Rüstem Paşa */
  at(-1492, 196, .676, -.737); selatin(G, { r: 9.8, top: 38, hw: 21, hb: 21, hf: 21, wall: 13, c: CREAM, court: [21, 42, 2.8], ch: 8.5, outer: 1 }); for (const a of [-23, 23]) minaret(G, a, -22, 55, 1.6, 2, CREAM, 14); add(scene, G, y);
  at(-380, -192, .7, -.714); { const c = CREAM; G.box(0, 0, 34, 34, -2, 15, L.MOSQ, c); G.box(0, 0, 30, 30, 15, 27, L.DRUM, c, { w: 2 }); for (const [x, z] of Q4) { G.frus(x * 14.5, z * 14.5, 15, 31, 2.2, 2.1, 8, L.STONE, c); G.dome(x * 14.5, z * 14.5, 31, 2.2, 2.6, 10, 4, LEAD, { alem: 1.8 }); } G.frus(0, 0, 27, 32, 14.4, 14, 32, L.DRUM, c, { u: 26, w: 1, smooth: true }); G.dome(0, 0, 32, 14, 12, 40, 10, LEAD, { alem: 4 }); G.box(0, 20, 12, 7, -2, 14, L.MOSQ, c); G.dome(0, 20, 14, 5.4, 4, 16, 5); for (let i = 0; i < 11; i++) { const t = Math.PI * (1 + i / 10); G.frus(Math.cos(t) * 17, -17 + Math.sin(t) * 22, -2, 8, 3, 3, 10, L.STONE, c); G.dome(Math.cos(t) * 17, -17 + Math.sin(t) * 22, 8, 3, 2.3, 12, 4); } for (const a of [-19.7, 19.7]) minaret(G, a, -19, 58, 1.35, 2, WHITE, 14); } add(scene, G, y);
  at(-524, 632, .7, -.71); { const c = [214, 200, 178]; G.box(0, 0, 40, 33, -2, 6, L.KAGIR, c); G.box(0, 3, 27, 21, 6, 17, L.MOSQ, c); G.box(0, 3, 18, 18, 17, 20, L.STONE, c); G.frus(0, 3, 20, 23, 8.2, 8, 24, L.DRUM, c, { u: 18, w: 1, smooth: true }); G.dome(0, 3, 23, 8, 6.8, 28, 8, LEAD, { alem: 2.6 }); for (const [x, z] of Q4) { G.dome(x * 8.6, 3 + z * 8.6, 17.4, 3.6, 3, 14, 4); G.frus(x * 9, 3 + z * 9, 17, 22, 1, .9, 8, L.STONE, c); } portico(G, -14, -12, 14, -12, 5, 5, 6, 2.3, c, { closed: 1 }); minaret(G, -15, -8, 44, 1.2, 1, c, 12); } add(scene, G, y);

  /* Aya İrini */
  at(507, -248, .76, -.65); { const c = [200, 152, 124]; G.box(0, -12, 30, 52, -2, 15, L.BRICK, c, { open: 1 }); G.gable(0, -14, 30, 48, 15, 5.5, L.TILE, TILEC, L.BRICK, c); G.box(0, 14, 34, 26, -2, 17, L.BRICK, c); G.frus(0, 14, 17, 27, 9.6, 9.4, 20, L.DRUM, c, { u: 20, w: 2, smooth: true }); G.dome(0, 14, 27, 9.6, 5, 28, 6, TILEC, { lay: L.TILE, alem: 2 }); G.frus(0, -4, 17, 21.5, 8.4, 8.2, 20, L.BRICK, c); G.dome(0, -4, 21.5, 8.4, 4, 24, 5, TILEC, { lay: L.TILE }); G.frus(0, 28, -2, 15, 6.6, 6.5, 8, L.BRICK, c, { cap: 1 }); G.dome(0, 28, 15, 6.6, 4, 16, 4, TILEC, { lay: L.TILE }); } add(scene, G, y);

  /* Sultanahmet Meydanı: dikilitaşlar ve Alman Çeşmesi */
  at(32, -671, .6, .8); G.box(0, 0, 9, 9, -1, .5, L.STONE, GREY); G.box(0, 0, 4.4, 4.4, .5, 2.6, L.STONE, GREY); G.box(0, 0, 3.4, 3.4, 2.6, 5.4, L.STONE, WHITE); { const c = [206, 150, 128]; const f = Math.SQRT1_2; G.frus(0, 0, 5.8, 23.2, 2.2 * f * 1.35, 1.55 * f * 1.35, 4, L.PLAIN, c, { ph: Math.PI / 4, smooth: false }); G.frus(0, 0, 23.2, 25.6, 1.55 * f * 1.35, .02, 4, L.PLAIN, c, { ph: Math.PI / 4 }); for (const [x, z] of Q4) G.box(x * .9, z * .9, .4, .4, 5.4, 5.9, L.PLAIN, GOLD); } add(scene, G, y);
  at(9, -700, .6, .8); G.frus(0, 0, -1, .4, 3.4, 3.4, 20, L.STONE, GREY, { cap: 1 }); for (let i = 0; i < 26; i++) for (let k = 0; k < 3; k++) { const t = i * .5 + k * 2.094; G.frus(Math.cos(t) * .32, Math.sin(t) * .32, .4 + i * .19, .66 + i * .19, .3, .3, 6, L.PLAIN, [74, 104, 88]); } add(scene, G, y);
  at(-16, -728, .6, .8); G.box(0, 0, 8, 8, -1, .5, L.STONE, GREY); G.box(0, 0, 4.6, 4.6, .5, 3.6, L.STONE, GREY); G.frus(0, 0, 3.6, 31, 2.6, 1.3, 4, L.OLD, [206, 192, 170], { ph: Math.PI / 4, smooth: false }); G.frus(0, 0, 31, 32.4, 1.3, .1, 4, L.OLD, [206, 192, 170], { ph: Math.PI / 4 }); add(scene, G, y);
  at(141, -543, 0, 1); G.frus(0, 0, -1, 1, 5.4, 5.4, 8, L.STONE, WHITE, { cap: 1 }); G.frus(0, 0, 1, 2.4, 2.4, 2.4, 8, L.STONE, WHITE, { cap: 1 }); for (let i = 0; i < 8; i++) { const t = i / 8 * 6.283, q = (i + 1) / 8 * 6.283; G.frus(Math.cos(t) * 4, Math.sin(t) * 4, 1, 4.6, .3, .26, 8, L.PLAIN, [70, 88, 74]); G.arch(Math.cos(t) * 4.2, Math.sin(t) * 4.2, Math.cos(q) * 4.2, Math.sin(q) * 4.2, 4.2, 4.8, 7, .15, L.PLAIN, WHITE, 8); } G.frus(0, 0, 7, 7.4, 4.7, 4.7, 16, L.PLAIN, GOLD, { cap: 1 }); G.dome(0, 0, 7.4, 4.3, 3.4, 24, 7, [78, 128, 108], { alem: 1.8 }); add(scene, G, y);
  /* III. Ahmet Çeşmesi */
  at(526, -417, .68, .73); G.box(0, 0, 9, 9, -1, 6, L.MOSQ, [216, 208, 190], { w: 1 }); for (const [x, z] of Q4) { G.frus(x * 4.6, z * 4.6, -1, 6, 1.7, 1.7, 10, L.DRUM, WHITE, { w: 1 }); G.dome(x * 3.4, z * 3.4, 8, 1.1, 1.3, 10, 3, LEAD, { alem: .9 }); } G.hip([[-7, -7], [7, -7], [7, 7], [-7, 7]], 6, 2.6, L.LEAD, LEAD, 0); G.frus(0, 0, 7, 9, 1.6, 1.6, 10, L.STONE, WHITE); G.dome(0, 0, 9, 1.6, 1.9, 12, 4, LEAD, { alem: 1.2 }); add(scene, G, y);

  /* Topkapı: Bâb-ı Hümâyûn, Bâbüsselâm, Adalet Kulesi, Matbah-ı Âmire bacaları */
  at(545, -378, -.68, -.73); G.box(0, 0, 38, 13, -2, 12, L.STONE, CREAM); G.arch(-4.4, 6.6, 4.4, 6.6, 0, 4.6, 10.4, 1, L.STONE, WHITE, 12); G.box(0, 6.55, 5.8, .3, 0, 7.6, L.PLAIN, DARK); G.box(0, 6.7, 7, .3, 8.8, 10.2, L.PLAIN, [44, 70, 62]); for (const s of [-1, 1]) { G.arch(s * 11 - 3, 6.6, s * 11 + 3, 6.6, 0, 4, 8, .6, L.STONE, GREY, 8); G.frus(s * 19, 0, -2, 14, 3.2, 3.1, 10, L.STONE, CREAM, { cap: 1 }); } for (let i = 0; i < 19; i++) for (const b of [-6, 6]) G.box(-18 + i * 2, b, 1, 1, 12, 13.2, L.STONE, CREAM); add(scene, G, y);
  at(694, -66, -.42, -.907); G.box(0, 0, 46, 15, -2, 11, L.STONE, CREAM); G.arch(-4, 7.6, 4, 7.6, 0, 4.4, 9.5, 1, L.STONE, WHITE, 12); G.box(0, 7.55, 5.6, .3, 0, 7.2, L.PLAIN, DARK); for (let i = 0; i < 23; i++) G.box(-22 + i * 2, 7, 1, 1, 11, 12.2, L.STONE, CREAM); for (const s of [-1, 1]) { G.frus(s * 8.6, 8, -2, 15.5, 3.5, 3.3, 8, L.STONE, [220, 208, 188]); G.frus(s * 8.6, 8, 15.5, 16.3, 3.9, 3.9, 8, L.STONE, WHITE); G.frus(s * 8.6, 8, 16.3, 27, 3.9, .05, 8, L.LEAD, CONE); G.alem(s * 8.6, 8, 26.5, 2.4); } portico(G, 18, -8, -18, -8, 7, 6, 7, 2.2, CREAM); add(scene, G, y);
  at(700.5, 51, .47, .88); G.box(0, 0, 9, 9, -2, 25, L.STONE, [222, 212, 192]); G.box(0, 0, 10, 10, 25, 26, L.STONE, WHITE); G.box(0, 0, 7.6, 7.6, 26, 33.5, L.DRUM, WHITE, { w: 1 }); G.box(0, 0, 9, 9, 33.5, 34.4, L.STONE, WHITE); G.frus(0, 0, 34.4, 38, 5.8, 3, 4, L.LEAD, CONE, { ph: Math.PI / 4 }); G.frus(0, 0, 38, 50, 3, .05, 4, L.LEAD, CONE, { ph: Math.PI / 4 }); G.alem(0, 0, 49.5, 3); add(scene, G, y);
  at(806, -22, .49, .87); for (let i = 0; i < 10; i++) { const b = -70 + i * 14.4; G.frus(6, b, 8, 10.4, 4.6, 4.4, 12, L.STONE, CREAM); G.dome(6, b, 10.4, 4.4, 3.4, 16, 5); for (const a of [2.4, 9.8]) { G.frus(a, b + 7, 7, 15, 1.5, .85, 8, L.STONE, CREAM); G.dome(a, b + 7, 15, 1, .9, 8, 3); } } G.box(6, -5, 13, 150, -2, 8.4, L.KAGIR, CREAM); add(scene, G, y);

  /* İstanbul Üniversitesi: anıtsal kapı, merkez bina, Beyazıt Kulesi */
  at(-904, -112, -.12, -.9927); { const c = [224, 214, 196]; for (const s of [-1, 1]) { G.box(s * 11.4, 0, 7.4, 11, -2, 17, L.KAGIR, c); for (const [x, z] of Q4) { G.box(s * 11.4 + x * 3.2, z * 5, 1.5, 1.5, 17, 19.6, L.STONE, WHITE); } for (let i = 0; i < 4; i++) for (const z of [-5, 5]) G.box(s * 11.4 - 2 + i * 1.3, z, .7, .7, 17, 18.3, L.STONE, WHITE); }
    for (const z of [5.4, -5.4]) { const f = z > 0 ? 1 : -1; for (const [x0, x1, h] of [[-7.7, -3.2, 5.5], [-3.2, 3.2, 7], [3.2, 7.7, 5.5]]) G.arch(f > 0 ? x1 : x0, z, f > 0 ? x0 : x1, z, 0, h, 13.4, .8, L.STONE, c, 12, 1.2); } G.box(0, 0, 15.4, 10.9, 13.4, 16, L.STONE, WHITE, { bottom: 1 }); G.box(0, 5.5, 9, .4, 13.8, 15.5, L.PLAIN, [40, 78, 66]); G.box(0, 0, 7, 9, 16, 18.4, L.STONE, c); for (let i = 0; i < 12; i++) for (const z of [-5, 5]) G.box(-7 + i * 1.27, z, .7, .8, 16, 17.2, L.STONE, WHITE); for (const s of [-1, 1]) { G.box(s * 4.4, 0, 2, 8, -2, 13.4, L.STONE, c); } flagAt.push([0, y + 18.4, 0, G.ox, G.on]); } add(scene, G, y);
  at(-939, 139, -.12, -.9927); { const c = [218, 206, 184]; G.box(0, 0, 122, 34, -2, 18, L.KAGIR, c); for (const s of [-1, 0, 1]) { G.box(s * 48, 0, 26, 44, -2, 20, L.KAGIR, c); G.hip([[s * 48 - 13, -22], [s * 48 + 13, -22], [s * 48 + 13, 22], [s * 48 - 13, 22]], 20, 5, L.LEAD, CONE, .6); } G.hip([[-60, -17], [60, -17], [60, 17], [-60, 17]], 18, 5.5, L.LEAD, CONE, .6); for (let i = 0; i < 6; i++) G.frus(-8 + i * 3.2, 25, 0, 12, .7, .6, 10, L.STONE, WHITE); G.box(0, 24, 19, 5, 12, 13.6, L.STONE, WHITE, { bottom: 1 }); G.gable(0, 24, 5, 19, 13.6, 0, L.LEAD, LEAD); } add(scene, G, y);
  at(-849, 87, 0, 1); { const c = [232, 226, 212]; G.frus(0, 0, -2, 8, 6.6, 5.4, 8, L.STONE, c); G.frus(0, 0, 8, 10, 5.6, 5, 16, L.STONE, c); G.frus(0, 0, 10, 50, 4.4, 3.5, 20, L.STONE, c, { smooth: true }); G.frus(0, 0, 50, 53, 3.5, 6, 16, L.STONE, c); let q = 53; for (const [r, h] of [[6, 7.5], [4.6, 6], [3.7, 5], [2.8, 4.2]]) { G.frus(0, 0, q, q + h, r, r * .98, 16, L.DRUM, c, { u: 12, w: 1, smooth: true }); G.frus(0, 0, q + h, q + h + .6, r * 1.1, r * 1.1, 16, L.STONE, WHITE, { cap: 1 }); q += h + .6; } G.dome(0, 0, q, 2.6, 2, 16, 4); G.frus(0, 0, q + 1.8, 88, .22, .08, 6, L.PLAIN, [230, 230, 230]); W.beyazit = [-849, y + 62, -87]; } add(scene, G, y);

  /* Çemberlitaş */
  at(-312.3, -383, 0, 1); G.box(0, 0, 9, 9, -1, 6, L.STONE, GREY); for (let i = 0; i < 7; i++) { G.frus(0, 0, 6 + i * 3.9, 9.7 + i * 3.9, 1.75, 1.72, 16, L.PLAIN, [104, 62, 58], { smooth: true }); G.frus(0, 0, 9.6 + i * 3.9, 10 + i * 3.9, 1.95, 1.95, 16, L.PLAIN, [60, 56, 56]); } G.frus(0, 0, 33.4, 35, 1.9, 1.9, 12, L.STONE, GREY, { cap: 1 }); add(scene, G, y);
  /* Gotlar Sütunu (Gülhane) */
  at(893, 293, 0, 1); G.box(0, 0, 4, 4, -1, 2.4, L.STONE, GREY); G.frus(0, 0, 2.4, 16, .85, .75, 14, L.PLAIN, CREAM, { smooth: true }); G.box(0, 0, 2.4, 2.4, 16, 17.8, L.STONE, WHITE); add(scene, G, y);

  /* Galata Kulesi */
  at(-66, 1514.5, 0, 1, ground(-66, 1514) - 2); { const c = [204, 190, 166]; G.frus(0, 0, -2, 40, 8.6, 8.2, 28, L.OLD, c, { smooth: true }); for (const h of [14, 22, 30, 36]) for (let i = 0; i < 8; i++) { const t = i / 8 * 6.283; G.box(Math.cos(t) * 8.05, Math.sin(t) * 8.05, 1.1, 1.1, h, h + 2.4, L.PLAIN, DARK); } G.frus(0, 0, 40, 41, 8.9, 8.9, 28, L.STONE, c, { cap: 1 }); G.frus(0, 0, 41, 46.5, 7.7, 7.7, 28, L.DRUM, c, { u: 14, w: 1, smooth: true }); G.frus(0, 0, 46.5, 47.2, 9.2, 9.2, 28, L.STONE, WHITE, { cap: 1 }); G.frus(0, 0, 47.2, 48.2, 9.1, 9.1, 28, L.STEEL, [90, 92, 94]); G.frus(0, 0, 47.2, 51.5, 7, 7, 28, L.DRUM, c, { u: 14, w: 1, smooth: true }); G.frus(0, 0, 51.5, 65, 8, .3, 28, L.LEAD, [96, 110, 128], { smooth: true }); G.alem(0, 0, 64.5, 4); } add(scene, G, y);
  /* Kız Kulesi */
  at(2445, 1010, .2, .98, 1.4); { const c = WHITE; G.frus(0, 0, -3, 1.2, 21, 20, 14, L.STONE, GREY, { cap: 1, capl: L.PAVE }); G.box(2, 0, 20, 17, 1, 7.5, L.DRUM, c, { w: 1.4 }); G.hip([[-8, -8.5], [12, -8.5], [12, 8.5], [-8, 8.5]], 7.5, 2.4, L.TILE, TILEC, .5); G.box(-6, 0, 8, 8, 1, 15.5, L.STONE, c); G.box(-6, 0, 9.6, 9.6, 15.5, 16.3, L.STONE, WHITE); G.frus(-6, 0, 16.3, 20.8, 3.4, 3.3, 8, L.DRUM, c, { u: 8, w: 1 }); G.frus(-6, 0, 20.8, 21.3, 4.1, 4.1, 8, L.STONE, WHITE, { cap: 1 }); G.dome(-6, 0, 21.3, 3.3, 3.4, 16, 6, CONE); G.frus(-6, 0, 24.5, 33, .14, .07, 6, L.PLAIN, WHITE); flagAt.push([-6, y + 32.4, 0, G.ox, G.on, G.fx, G.fn]); } add(scene, G, y);
  /* Ortaköy Camii */
  at(4353, 3921, -.62, -.78); { const c = [240, 234, 224]; G.box(0, 4, 17, 17, -2, 17, L.DRUM, c, { w: 2.4 }); G.box(0, -12, 26, 15, -2, 9, L.KAGIR, c); G.hip([[-13, -19.5], [13, -19.5], [13, -4.5], [-13, -4.5]], 9, 2, L.LEAD, LEAD, .3); for (const [x, z] of Q4) { G.frus(x * 8.2, 4 + z * 8.2, 0, 20, 1.2, 1.1, 8, L.STONE, WHITE); G.dome(x * 8.2, 4 + z * 8.2, 20, 1.3, 1.8, 10, 4, LEAD, { alem: 1 }); } G.frus(0, 4, 17, 20.5, 8, 7.6, 24, L.DRUM, c, { u: 16, w: .8, smooth: true }); G.dome(0, 4, 20.5, 7.6, 6.6, 28, 8, LEAD, { alem: 2.6 }); for (const a of [-9.4, 9.4]) minaret(G, a, -5.5, 39, .95, 1, WHITE, 12); } add(scene, G, y);
  /* Dolmabahçe Saat Kulesi */
  at(1794, 2849, .4, .9); { const c = [236, 230, 218]; G.box(0, 0, 8.5, 8.5, -1, 6, L.KAGIR, c); G.box(0, 0, 6.6, 6.6, 6, 12, L.DRUM, c, { w: 1 }); G.box(0, 0, 5.2, 5.2, 12, 18, L.STONE, c); G.box(0, 0, 4, 4, 18, 23, L.DRUM, c, { w: 1 }); G.dome(0, 0, 23, 1.8, 2.4, 12, 4, LEAD, { alem: 2 }); } add(scene, G, y);
  /* Selimiye Kışlası köşe kuleleri */
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { at(3640 + (a * .70 + b * .71) * 118, -410 + (b * .70 - a * .71) * 118, .71, .70); const c = [214, 196, 160]; G.box(0, 0, 17, 17, -2, 24, L.KAGIR, c); G.box(0, 0, 10, 10, 24, 32, L.DRUM, c, { w: 1 }); G.frus(0, 0, 32, 40, 7, .05, 4, L.LEAD, CONE, { ph: Math.PI / 4 }); add(scene, G, y); }

  bridges(scene); walls(scene);
}

function deckPath(G, pts, w, h, lay, c, side = L.STEEL, sc = [120, 126, 132]) { // [a, b, üst kot] boyunca tabliye
  for (let i = 1; i < pts.length; i++) { const [a0, b0, y0] = pts[i - 1], [a1, b1, y1] = pts[i], l = Math.hypot(a1 - a0, b1 - b0), na = (b1 - b0) / l * w / 2, nb = -(a1 - a0) / l * w / 2;
    G.quad([a0 + na, y0, b0 + nb], [a1 + na, y1, b1 + nb], [a1 - na, y1, b1 - nb], [a0 - na, y0, b0 - nb], 100, c, { u: l / 6, w: 1 }); G.quad([a0 - na, y0 - h, b0 - nb], [a1 - na, y1 - h, b1 - nb], [a1 + na, y1 - h, b1 + nb], [a0 + na, y0 - h, b0 + nb], L.PLAIN, [96, 98, 100]);
    for (const s of [1, -1]) { const p = s > 0 ? [a0, b0, y0, a1, b1, y1] : [a1, b1, y1, a0, b0, y0], qa = na * s, qb = nb * s; G.quad([p[0] + qa, p[2] - h, p[1] + qb], [p[3] + qa, p[5] - h, p[4] + qb], [p[3] + qa, p[5] + 1.05, p[4] + qb], [p[0] + qa, p[2] + 1.05, p[1] + qb], side, sc); G.quad([p[3] + qa, p[5], p[4] + qb], [p[0] + qa, p[2], p[1] + qb], [p[0] + qa, p[2] + 1.05, p[1] + qb], [p[3] + qa, p[5] + 1.05, p[4] + qb], side, sc); } }
}
function rod(G, a0, y0, b0, a1, y1, b1, r, c) { const d = new THREE.Vector3(a1 - a0, y1 - y0, b1 - b0), u = new THREE.Vector3(0, 1, 0).cross(d); if (u.lengthSq() < .01) u.set(1, 0, 0); u.normalize().multiplyScalar(r); const v = d.clone().cross(u).normalize().multiplyScalar(r); const p = (s, t, e) => e ? [a1 + u.x * s + v.x * t, y1 + u.y * s + v.y * t, b1 + u.z * s + v.z * t] : [a0 + u.x * s + v.x * t, y0 + u.y * s + v.y * t, b0 + u.z * s + v.z * t]; const k = [[1, 0], [-.5, .87], [-.5, -.87]]; for (let i = 0; i < 3; i++) { const q = k[i], w = k[(i + 1) % 3]; G.quad(p(w[0], w[1], 0), p(q[0], q[1], 0), p(q[0], q[1], 1), p(w[0], w[1], 1), L.PLAIN, c); } }
const road = [104, 106, 110];

function bridges(scene) {
  let G;
  /* 15 Temmuz Şehitler (Boğaziçi) Köprüsü: ana açıklık 1074 m, kuleler 165 m, tabliye 64 m */
  G = new Geo(20000).frame(4989, 3715, .6187, -.7856, 0); { const c = [190, 198, 206], pts = []; for (let i = -39; i <= 39; i++) { const b = i * 20; pts.push([0, b, 64 + 3.5 * (1 - (b / 780) ** 2)]); } deckPath(G, pts, 33, 3, L.PLAIN, road);
    const cab = b => { const u = Math.abs(b) / 537; return u <= 1 ? 72 + 90 * u * u : 162 - (Math.abs(b) - 537) * .395; };
    for (const s of [-1, 1]) { for (const a of [-14.5, 14.5]) { G.frus(a, s * 537, ground(4989 + .6187 * s * 537, 3715 - .7856 * s * 537) - 4, 165, 3.7, 3, 4, L.STEEL, c, { ph: Math.PI / 4 }); } for (const h of [60, 108, 160]) G.box(0, s * 537, 26, 4.4, h - 3, h + 2.5, L.STEEL, c, { bottom: 1 }); for (const b of [600, 655, 710, 765]) for (const a of [-11, 11]) G.box(a, s * b, 3, 3, -4, 62, L.STEEL, c); }
    for (const a of [-14.5, 14.5]) { for (let i = -39; i < 39; i++) { rod(G, a, cab(i * 20), i * 20, a, cab(i * 20 + 20), i * 20 + 20, .55, [150, 158, 166]); if (Math.abs(i) < 27) rod(G, a, 64, i * 20, a, cab(i * 20), i * 20, .11, [150, 158, 166]); } } }
  W.bosphorus = add(scene, G, 0, { flood: .0, ghost: 1 }); W.bosphorus.material.uniforms.uEmis.value.set(0, 0, 0);
  /* Galata Köprüsü */
  G = new Geo(12000).frame(-153, 894, .4797, .8774, 0); { const c = [186, 190, 194], P = []; for (let i = -13; i <= 13; i++) { const b = i * 19.5; P.push([0, b, Math.max(2.2, 4.6 + 4.4 * (1 - (b / 234) ** 2))]); } deckPath(G, P, 42, 1.5, L.PLAIN, road); for (const s of [-1, 1]) for (const f of [-1, 1]) { G.box(s * 14.5, f * 128, 12, 172, 1.2, 1.8, L.PAVE, GREY); G.box(s * 13.4, f * 128, 8, 168, 1.8, 5.4, L.SHOP, [196, 170, 140], { w: .5, u: 24 }); for (let i = 0; i < 9; i++) G.box(s * 12, f * (48 + i * 20), 3.4, 3.4, -4, 1.4, L.STONE, GREY); }
    for (const s of [-1, 1]) for (const f of [-1, 1]) { G.box(s * 21.5, f * 40, 5, 5, -4, 14.6, L.STONE, c); G.box(s * 21.5, f * 40, 5.6, 5.6, 14.6, 18, L.MODERN, c, { w: .5 }); G.hip([[s * 21.5 - 3, f * 40 - 3], [s * 21.5 + 3, f * 40 - 3], [s * 21.5 + 3, f * 40 + 3], [s * 21.5 - 3, f * 40 + 3]], 18, 1.8, L.LEAD, CONE, .3); } }
  add(scene, G, 0, { flood: .5, ghost: 1 }); W.galataDeck = (x, n) => { const b = (x + 153) * .4797 + (n - 894) * .8774, a = (x + 153) * .8774 - (n - 894) * .4797; return Math.abs(b) < 253 && Math.abs(a) < 21 ? Math.max(2.2, 4.6 + 4.4 * (1 - (b / 234) ** 2)) : null; };
  /* Atatürk Köprüsü ve Haliç Metro Köprüsü */
  G = new Geo(4000).frame(-829, 1355, .851, .525, 0); { const P = []; for (let i = -9; i <= 9; i++) P.push([0, i * 29.5, 5 + 1.6 * (1 - (i / 8) ** 2)]); deckPath(G, P, 25, 1.4, L.PLAIN, road); for (let i = -11; i <= 11; i++) G.box(0, i * 21, 22, 5, -3, 4, L.STONE, GREY); } add(scene, G, 0, { flood: .2, ghost: 1 });
  G = new Geo(8000).frame(-701, 1187, .589, .808, 0); { const P = [], c = [232, 234, 234]; for (let i = -23; i <= 23; i++) P.push([0, i * 20, 13]); deckPath(G, P, 14, 3, L.PLAIN, [140, 142, 146]); for (const s of [-1, 1]) { G.frus(0, s * 90, -4, 65, 2.6, 1.2, 10, L.STEEL, c, { smooth: true }); for (let i = 1; i < 10; i++) for (const f of [-1, 1]) rod(G, 0, 60 - (9 - i) * 2.4, s * 90, 0, 13, s * 90 + f * i * 9.4, .14, c); } for (let i = -11; i <= 11; i++) if (Math.abs(i * 40) > 105) G.frus(0, i * 40, -4, 11, 1.8, 1.8, 10, L.STONE, GREY); G.box(0, 0, 11, 150, 13, 19, L.MODERN, c, { w: 1 }); } add(scene, G, 0, { flood: .3, ghost: 1 });
}

// Sur-ı Sultânî (Gülhane/Topkapı), sahil surları ve bahçe duvarları
function walls(scene) {
  const G = new Geo(20000), run = (p, h, t, tw) => { for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1) continue; const k = Math.ceil(l / 14), dx = (b[0] - a[0]) / l, dn = (b[1] - a[1]) / l;
    for (let j = 0; j < k; j++) { const m = (j + .5) * l / k, x = a[0] + dx * m, n = a[1] + dn * m, y = Math.min(ground(a[0] + dx * j * l / k, a[1] + dn * j * l / k), ground(a[0] + dx * (j + 1) * l / k, a[1] + dn * (j + 1) * l / k)); G.frame(x, n, dx, dn, y); G.box(0, 0, t, l / k + .3, -1.5, h, L.OLD, [206, 192, 170]); if (h > 6) for (let q = 0; q < 5; q++) G.box(0, (q - 2) * 2.8, t, 1.3, h, h + 1.3, L.OLD, [206, 192, 170]); }
    if (tw && l > 25) for (let j = 0; j <= l / tw; j++) { const x = a[0] + dx * j * tw, n = a[1] + dn * j * tw; G.frame(x, n, dx, dn, ground(x, n)); G.box(0, 0, 7, 7, -2, h + 4, L.OLD, [200, 184, 162]); for (const [u, v] of Q4) G.box(u * 2.9, v * 2.9, 1.2, 1.2, h + 4, h + 5.4, L.OLD, [200, 184, 162]); } } };
  run([[525, -368], [500, -346], [470, -318], [434, -286], [412, -262], [385, -232], [362, -190], [346, -158]], 8, 2, 75); run([[322, -142], [304, -124], [290, -112]], 8, 2); run([[283, -92], [288, -40], [298, 10], [309, 60], [322, 110], [331, 165], [343, 215], [372, 262], [420, 300], [500, 345], [600, 395], [690, 430]], 8, 2, 70); run([[558, -396], [600, -430], [650, -470], [720, -520], [800, -575], [868, -622]], 8, 2, 80);
  run([[878, -640], [820, -700], [760, -752], [690, -812], [620, -875]], 7, 2, 60); run([[1020, 60], [1018, -40], [1005, -140], [980, -260], [950, -380], [915, -500]], 6, 2, 70);
  for (const p of W.meta.walls) { const c = p[p.length >> 1]; if (c[0] < 1100 && c[1] < 900) run(p, 3.2, .7, 0); }
  add(scene, G, 40, { flood: .45 });
}
