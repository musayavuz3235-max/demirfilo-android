// Cephe, taş, kurşun kubbe, kiremit vb. dokuların hepsi açılışta tuvale çizilir (dışarıdan resim yok).
import * as THREE from 'three';

export const L = { PLAIN: 0, APT1: 1, APT2: 2, AHSAP: 3, KAGIR: 4, MODERN: 5, SHOP: 6, STONE: 7, LEAD: 8, TILE: 9, MOSQ: 10, BRICK: 11, DRUM: 12, OLD: 13, STEEL: 14, PAVE: 15 };
// Doku karesinin metre cinsinden boyu [yatay, dikey]
export const SIZE = [[8, 8], [6, 6.2], [6, 6.2], [5.4, 6.2], [6, 8.4], [6, 6.6], [6, 6.2], [4, 4], [4, 4], [3, 3], [5.6, 8.4], [4, 4], [3, 4], [6, 6], [4, 4], [6, 6]];

export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export function noiseTexture() {
  const N = 256, d = new Uint8Array(N * N * 4), R = rng(7);
  const ch = [[4, 8, 16, 32], [8, 16, 32, 64], [16, 32, 64, 128], [32, 64, 128, 256]];
  for (let c = 0; c < 4; c++) {
    const f = new Float32Array(N * N); let amp = 1, sum = 0;
    for (const cells of ch[c]) {
      const g = new Float32Array(cells * cells).map(R), s = N / cells;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const fx = x / s, fy = y / s, ix = fx | 0, iy = fy | 0; let u = fx - ix, v = fy - iy; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
        const a = g[iy % cells * cells + ix % cells], b = g[iy % cells * cells + (ix + 1) % cells], e = g[(iy + 1) % cells * cells + ix % cells], h = g[(iy + 1) % cells * cells + (ix + 1) % cells];
        f[y * N + x] += amp * ((a * (1 - u) + b * u) * (1 - v) + (e * (1 - u) + h * u) * v);
      }
      sum += amp; amp *= .55;
    }
    let mn = 9, mx = -9; for (const v of f) { if (v < mn) mn = v; if (v > mx) mx = v; }
    for (let i = 0; i < N * N; i++) d[i * 4 + c] = 255 * (f[i] - mn) / (mx - mn);
  }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

export function facadeArray(S, aniso) {
  const cv = document.createElement('canvas'), mv = document.createElement('canvas'); cv.width = cv.height = mv.width = mv.height = S;
  const g = cv.getContext('2d', { willReadFrequently: true }), m = mv.getContext('2d', { willReadFrequently: true });
  const R = rng(11), out = new Uint8Array(S * S * 4 * 16), u = v => v * S;
  const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(u(x), u(y), u(w), u(h)); };
  const mask = (x, y, w, h) => { m.fillStyle = '#fff'; m.fillRect(u(x), u(y), u(w), u(h)); };
  const speck = (n, a) => { for (let i = 0; i < n; i++) { const v = R() < .5 ? 0 : 255; g.fillStyle = `rgba(${v},${v},${v},${a * R()})`; const r = u(.004 + R() * .03); g.fillRect(R() * S, R() * S, r, r * (.4 + R())); } };
  const glass = (x, y, w, h) => { const q = g.createLinearGradient(0, u(y), 0, u(y + h)); q.addColorStop(0, '#59656f'); q.addColorStop(.5, '#3a444d'); q.addColorStop(1, '#262d34'); g.fillStyle = q; g.fillRect(u(x), u(y), u(w), u(h)); mask(x, y, w, h); };
  const sill = (x, y, w) => { rect(x - .012, y, w + .024, .016, '#fff'); rect(x - .012, y + .016, w + .024, .01, '#7d7a76'); };
  const arch = (c, x, y, w, h, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(u(x), u(y + h)); c.lineTo(u(x), u(y + w * .5)); c.arc(u(x + w / 2), u(y + w * .5), u(w / 2), Math.PI, 0); c.lineTo(u(x + w), u(y + h)); c.closePath(); c.fill(); };
  const pointed = (c, x, y, w, h, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(u(x), u(y + h)); c.lineTo(u(x), u(y + w * .62)); c.quadraticCurveTo(u(x + w * .06), u(y + w * .18), u(x + w / 2), u(y)); c.quadraticCurveTo(u(x + w * .94), u(y + w * .18), u(x + w), u(y + w * .62)); c.lineTo(u(x + w), u(y + h)); c.closePath(); c.fill(); };
  const blocks = (rows, cols, base, vary, joint, y0 = 0, y1 = 1) => {
    const bh = (y1 - y0) / rows;
    for (let r = 0; r < rows; r++) for (let c = -1; c <= cols; c++) {
      const v = base + (R() - .5) * vary, o = (r % 2) * .5, x = (c + o) / cols;
      g.fillStyle = `rgb(${v},${v * .985},${v * .955})`; g.fillRect(u(x), u(y0 + r * bh), u(1 / cols), u(bh));
      if (c === -1 && !(r % 2)) continue;
      g.fillStyle = `rgba(60,55,50,${joint})`; g.fillRect(u(x), u(y0 + r * bh), Math.max(1, u(.006)), u(bh)); g.fillRect(u(x), u(y0 + r * bh), u(1 / cols), Math.max(1, u(.006)));
    }
  };
  const draw = [
    () => { rect(0, 0, 1, 1, '#ececec'); speck(500, .05); },
    () => { // apartman: çerçeveli pencereler
      rect(0, 0, 1, 1, '#f0f0f0'); speck(350, .05);
      for (const y of [0, .5]) { rect(0, y + .478, 1, .022, '#c9c7c3'); rect(0, y + .472, 1, .007, '#fff');
        for (const x of [.13, .63]) { rect(x - .02, y + .09, .28, .30, '#fbfbfb'); glass(x, y + .11, .24, .26); rect(x + .113, y + .11, .014, .26, '#f4f4f2'); rect(x, y + .19, .24, .01, '#f4f4f2'); sill(x - .01, y + .375, .26); } }
    },
    () => { // apartman: Fransız balkon + pencere
      rect(0, 0, 1, 1, '#eeeeee'); speck(350, .05);
      for (const y of [0, .5]) { rect(0, y + .485, 1, .015, '#bdb9b3');
        glass(.08, y + .09, .17, .36); rect(.158, y + .09, .012, .36, '#f4f4f2'); rect(.05, y + .29, .23, .012, '#33363a'); for (let i = 0; i < 9; i++) rect(.055 + i * .027, y + .30, .006, .16, '#33363a'); rect(.04, y + .455, .25, .02, '#fff');
        for (const x of [.40, .70]) { rect(x - .015, y + .11, .21, .27, '#dcd9d4'); glass(x, y + .125, .18, .24); rect(x + .084, y + .125, .012, .24, '#f0efec'); sill(x - .01, y + .365, .2); } }
    },
    () => { // ahşap Osmanlı evi
      rect(0, 0, 1, 1, '#ededed'); for (let i = 0; i < 48; i++) rect(0, i / 48, 1, .004, 'rgba(40,30,20,.34)'); speck(300, .06);
      for (const y of [0, .5]) { rect(0, y + .465, 1, .035, '#ffffff'); rect(0, y + .497, 1, .006, '#555');
        for (const x of [.07, .40, .73]) { rect(x - .025, y + .055, .25, .37, '#fff'); rect(x - .035, y + .04, .27, .022, '#fff'); glass(x, y + .075, .20, .33); rect(x + .094, y + .075, .012, .33, '#fff'); rect(x, y + .22, .2, .012, '#fff'); sill(x - .02, y + .41, .24); } }
    },
    () => { // kagir, kemerli pencereli taş bina
      blocks(16, 5, 236, 20, .16);
      for (const y of [0, .5]) { rect(0, y + .47, 1, .03, '#f8f6f0'); rect(0, y + .497, 1, .006, '#6b665f');
        for (const x of [.13, .63]) { arch(g, x - .035, y + .06, .31, .365, '#fbf9f3'); arch(g, x, y + .09, .24, .335, '#36404a'); arch(m, x, y + .09, .24, .335, '#fff'); rect(x + .113, y + .1, .014, .32, '#e9e5dc'); rect(x, y + .215, .24, .012, '#e9e5dc'); sill(x - .03, y + .42, .30); }
        rect(-.03, y, .06, .47, '#faf8f2'); rect(.47, y, .06, .47, '#faf8f2'); rect(.97, y, .06, .47, '#faf8f2'); }
    },
    () => { // modern cephe
      rect(0, 0, 1, 1, '#d5d8da'); for (const y of [0, .5]) { glass(0, y + .1, 1, .30); for (let i = 0; i < 6; i++) rect(i / 6, y + .1, .012, .3, '#dfe3e6'); rect(0, y + .4, 1, .018, '#fff'); } speck(120, .04);
    },
    () => { // zemin kat dükkân
      rect(0, 0, 1, 1, '#b9b4ad'); speck(200, .06); rect(0, .5, 1, .5, '#a39d95');
      const aw = ['#8e3b32', '#2f5a63', '#8a6a34', '#4b5a43'];
      for (let i = 0; i < 2; i++) { const x = i * .5; glass(x + .04, .64, .26, .30); glass(x + .33, .62, .12, .36); rect(x + .17, .64, .01, .3, '#d8d3ca'); rect(x + .02, .555, .45, .055, aw[i * 2]); rect(x + .02, .54, .45, .018, '#fff'); rect(x + .02, .94, .3, .06, '#77716a'); }
      rect(0, .5, 1, .025, '#e8e6e2');
    },
    () => { blocks(10, 5, 226, 26, .20); speck(500, .06); },
    () => { // kurşun kubbe kaplaması
      rect(0, 0, 1, 1, '#e6e9ee'); speck(700, .09); for (let i = 0; i < 6; i++) { rect(i / 6, 0, .014, 1, 'rgba(255,255,255,.75)'); rect(i / 6 + .014, 0, .014, 1, 'rgba(30,38,48,.42)'); } for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) rect(i / 6, (r + (i % 2) * .5) / 3, 1 / 6, .008, 'rgba(30,38,48,.30)');
    },
    () => { // alaturka kiremit
      for (let r = 0; r < 10; r++) for (let c = 0; c < 12; c++) { const v = 205 + R() * 50; g.fillStyle = `rgb(${v},${v * .97},${v * .94})`; g.fillRect(u(c / 12), u(r / 10), u(1 / 12) + 1, u(.1) + 1); }
      for (let c = 0; c < 12; c++) { rect(c / 12, 0, .026, 1, 'rgba(30,8,0,.48)'); rect(c / 12 + .04, 0, .02, 1, 'rgba(255,240,225,.30)'); } for (let r = 0; r < 10; r++) rect(0, r / 10, 1, .012, 'rgba(30,8,0,.42)');
    },
    () => { // cami duvarı: iki sıra sivri kemerli pencere
      blocks(18, 6, 232, 20, .15); rect(0, 0, 1, .03, '#fbfaf6'); rect(0, .03, 1, .008, '#66625b');
      for (const x of [.13, .63]) { pointed(g, x - .03, .09, .30, .33, '#fbfaf5'); pointed(g, x, .125, .24, .285, '#3d474f'); pointed(m, x, .125, .24, .285, '#fff'); for (let i = 1; i < 4; i++) rect(x + i * .06 - .003, .14, .006, .26, '#d9d5cb'); for (let i = 1; i < 5; i++) rect(x, .16 + i * .05, .24, .006, '#d9d5cb');
        rect(x - .025, .55, .29, .36, '#f8f6f0'); pointed(g, x + .01, .50, .22, .1, '#efece3'); rect(x + .01, .59, .22, .30, '#3a4249'); mask(x + .01, .59, .22, .30); for (let i = 1; i < 4; i++) rect(x + .01 + i * .055 - .003, .59, .007, .3, '#8a8f92'); for (let i = 1; i < 4; i++) rect(x + .01, .59 + i * .075, .22, .007, '#8a8f92'); }
    },
    () => { // taş-tuğla almaşık örgü
      for (let r = 0; r < 4; r++) { blocks(2, 5, 230, 24, .2, r / 4, r / 4 + .15); for (let k = 0; k < 4; k++) { rect(0, r / 4 + .15 + k * .025, 1, .025, k % 2 ? '#c97f5e' : '#d8b196'); for (let i = 0; i < 14; i++) rect((i + k * .5) / 14, r / 4 + .15 + k * .025, .005, .025, 'rgba(80,45,30,.4)'); } } speck(300, .07);
    },
    () => { // kasnak: sık kemerli pencere
      blocks(8, 4, 232, 16, .12); rect(0, 0, 1, .06, '#fbfaf6'); rect(0, .06, 1, .012, '#6a665f'); rect(0, .94, 1, .06, '#f4f2ec');
      arch(g, .24, .17, .52, .72, '#fdfcf8'); arch(g, .30, .22, .40, .65, '#3b454d'); arch(m, .30, .22, .40, .65, '#fff'); for (let i = 1; i < 4; i++) rect(.30 + i * .1 - .006, .26, .012, .6, '#d5d0c5'); for (let i = 1; i < 6; i++) rect(.30, .28 + i * .095, .40, .012, '#d5d0c5');
    },
    () => { // eski sur duvarı
      for (let r = 0; r < 16; r++) { const b = r % 6 > 3; for (let c = 0; c < 12; c++) { const v = (b ? 178 : 208) + R() * 46 - 23, w = 1 / 12; g.fillStyle = b ? `rgb(${v * 1.04},${v * .78},${v * .62})` : `rgb(${v},${v * .95},${v * .86})`; g.fillRect(u(c * w + (r % 2) * w / 2), u(r / 16), u(w) + 1, u(1 / 16) + 1); g.fillStyle = 'rgba(40,30,20,.4)'; g.fillRect(u(c * w + (r % 2) * w / 2), u(r / 16), 2, u(1 / 16)); } rect(0, r / 16, 1, .006, 'rgba(40,30,20,.45)'); } speck(600, .1);
    },
    () => { rect(0, 0, 1, 1, '#e2e5e8'); for (let i = 0; i < 4; i++) { rect(i / 4, 0, .012, 1, '#8b9299'); rect(0, i / 4, 1, .012, '#8b9299'); } speck(200, .06); },
    () => { // arnavut kaldırımı / plak taş
      rect(0, 0, 1, 1, '#6e6a64'); for (let r = 0; r < 14; r++) for (let c = 0; c < 10; c++) { const v = 138 + R() * 54; g.fillStyle = `rgb(${v},${v * .985},${v * .96})`; g.fillRect(u((c + (r % 2) * .5) / 10) + 1, u(r / 14) + 1, u(.1) - 2, u(1 / 14) - 2); if (r % 2 && c === 9) g.fillRect(0, u(r / 14) + 1, u(.05) - 1, u(1 / 14) - 2); }
    },
  ];
  draw.forEach((f, i) => {
    m.fillStyle = '#000'; m.globalAlpha = 1; m.fillRect(0, 0, S, S); f();
    const a = g.getImageData(0, 0, S, S).data, b = m.getImageData(0, 0, S, S).data, o = i * S * S * 4;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const s = ((S - 1 - y) * S + x) * 4, t = o + (y * S + x) * 4; out[t] = a[s]; out[t + 1] = a[s + 1]; out[t + 2] = a[s + 2]; out[t + 3] = b[s]; }
  });
  const t = new THREE.DataArrayTexture(out, S, S, 16); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = aniso; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}
