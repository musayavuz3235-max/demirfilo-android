// Keşif defteri, kar kristalleri, halka parkuru ve fotoğraf değerlendirmesi
import * as THREE from 'three';
import { PLACES, COURSES } from './places.js';
import { obstacle } from './world.js';
import { U, COMMON } from './shaders.js';

const KEY = 'istanbul-kar-1';
const store = { get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* gizli kip */ } } };
const N = 5;

export class Game {
  constructor(scene, ui, audio) {
    this.ui = ui; this.audio = audio; this.s = store.get(); this.s.gez ||= {}; this.s.foto ||= {}; this.s.kr ||= {}; this.s.sure ||= {}; this.near = null; this.race = null;
    const mat = this.mat = new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, uniforms: { ...U, uC: { value: new THREE.Color(.10, .62, .74) } }, vertexShader: 'varying vec3 vN,vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: `varying vec3 vN,vW; uniform vec3 uC; ${COMMON} void main(){ vec3 V=normalize(cameraPosition-vW); float f=1.-abs(dot(normalize(vN),V)); vec3 c=uC*(.75+.6*f)+vec3(.55,.75,.8)*pow(f,3.); float d=length(cameraPosition-vW); gl_FragColor=vec4(toScreen(mix(c,fogged(c,vW),.55)),.96); }` });
    const g = this.flake(), R = 26, glow = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), r = q.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(120,235,255,.85)'); r.addColorStop(.3, 'rgba(40,190,225,.35)'); r.addColorStop(1, 'rgba(0,150,200,0)'); q.fillStyle = r; q.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
    this.cr = []; for (const p of PLACES) { const got = this.s.kr[p.id] || 0; for (let i = 0; i < N; i++) { const a = i / N * 6.283 + p.x * .01, r = p.r * (.62 + .30 * (i % 2)), x = p.x + Math.cos(a) * r, n = p.n + Math.sin(a) * r; let top = 0; for (let a = -8; a <= 8; a += 4) for (let b = -8; b <= 8; b += 4) top = Math.max(top, obstacle(x + a, n + b)); let y = Math.max(p.h - 14 + (i % 3) * 9, top + 6); if (p.id === 'kopru') y = [30, 85, 32, 88, 40][i]; if (got & (1 << i)) continue; const m = new THREE.Mesh(g, mat); m.position.set(x, y, -n); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, transparent: true, depthWrite: false })); s.scale.setScalar(9); m.add(s); m.userData = { p, i }; scene.add(m); this.cr.push(m); } }
    // halkalar
    this.rings = new THREE.Group(); scene.add(this.rings); this.ringG = new THREE.TorusGeometry(9, .55, 10, 48); this.ringM = [this.mk([.95, .30, .18]), this.mk([.10, .62, .74])];
  }
  mk(c) { const u0 = this.mat.uniforms; this.mat.uniforms = {}; const m = this.mat.clone(); this.mat.uniforms = u0; m.uniforms = { ...U, uC: { value: new THREE.Color(...c) } }; return m; }
  flake() { const P = [], I = []; const box = (cx, cy, l, w, a) => { const s = P.length / 3, c = Math.cos(a), d = Math.sin(a); for (const z of [-.16, .16]) for (const [x, y] of [[0, -w], [l, -w * .7], [l, w * .7], [0, w]]) P.push(cx + x * c - y * d, cy + x * d + y * c, z); I.push(s, s + 2, s + 1, s, s + 3, s + 2, s + 4, s + 5, s + 6, s + 4, s + 6, s + 7); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; I.push(s + i, s + j, s + j + 4, s + i, s + j + 4, s + i + 4); } }; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; box(0, 0, 2, .16, a); for (const t of [.85, 1.35]) for (const q of [-1, 1]) box(Math.cos(a) * t, Math.sin(a) * t, .62 - t * .16, .11, a + q * 1.05); } let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g = g.toNonIndexed(); g.computeVertexNormals(); return g; }
  save() { store.set(this.s); }
  count(k) { let n = 0, v = this.s.kr[k] || 0; while (v) { n += v & 1; v >>= 1; } return n; }
  totals() { return { gez: PLACES.filter(p => this.s.gez[p.id]).length, foto: PLACES.filter(p => this.s.foto[p.id]).length, kr: PLACES.reduce((s, p) => s + this.count(p.id), 0), yer: PLACES.length, krTop: PLACES.length * N }; }
  nearest(x, n) { let b = null, bd = 1e9; for (const p of PLACES) { const d = Math.hypot(p.x - x, p.n - n) - p.r; if (d < bd) { bd = d; b = p; } } return [b, bd]; }
  update(dt, t, dr) {
    const p = dr.p; for (let i = this.cr.length - 1; i >= 0; i--) { const m = this.cr[i], d = m.position.distanceTo(p); m.visible = d < 750 && !this.race; if (!m.visible) continue; m.rotation.y = t * 1.3 + i; const s = 1 + Math.max(0, d - 60) / 200; m.scale.setScalar(s); if (d < 7.5) { const { p: q, i: k } = m.userData; this.s.kr[q.id] = (this.s.kr[q.id] || 0) | (1 << k); this.save(); m.removeFromParent(); this.cr.splice(i, 1); const c = this.count(q.id); this.audio.chime(c); this.ui.toast(c === N ? `${q.ad}: bütün kristaller tamam` : `Kar kristali ${c}/${N}`, 'kristal'); this.ui.progress(); } }
    const [b, bd] = this.nearest(p.x, -p.z); const away = dr.auto?.meta && dr.auto.meta !== b.ad; if (bd < 40 && b !== this.near && !away) { this.near = b; const first = !this.s.gez[b.id]; if (first) { this.s.gez[b.id] = 1; this.save(); this.audio.chime(6); this.ui.progress(); } if (!this.race) this.ui.card(b, first); } if (bd > 160) this.near = null;
    if (this.race) this.raceStep(dt, t, dr);
  }
  arrive(ad) { const b = PLACES.find(p => p.ad === ad); if (!b) return; this.near = b; const first = !this.s.gez[b.id]; if (first) { this.s.gez[b.id] = 1; this.save(); this.audio.chime(6); } this.ui.card(b, first); }
  startRace(id, dr) { this.onRace?.(); this.stopRace(); dr.landed = false; dr.spool = 1; const c = COURSES.find(c => c.id === id); this.race = { c, i: 0, t: 0, on: false }; c.p.forEach(([x, n, y], i) => { const m = new THREE.Mesh(this.ringG, this.ringM[1]); m.position.set(x, Math.max(y, obstacle(x, n) + 12), -n); const q = c.p[Math.min(i + 1, c.p.length - 1)], r = c.p[Math.max(i - 1, 0)]; m.rotation.y = Math.atan2(q[0] - r[0], -(q[1] - r[1])); this.rings.add(m); }); const [a, b] = c.p, h = Math.atan2(-(b[0] - a[0]), b[1] - a[1]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), bx = a[0] - (b[0] - a[0]) / l * 45, bn = a[1] - (b[1] - a[1]) / l * 45; dr.auto = null; dr.v.set(0, 0, 0); dr.p.set(bx, Math.max(this.rings.children[0].position.y, obstacle(bx, bn) + 6), -bn); dr.yaw = h; this.ui.race(this.race); }
  stopRace() { this.race = null; this.rings.clear(); this.ui.race(null); }
  raceStep(dt, t, dr) {
    const r = this.race, ch = this.rings.children; if (!r.on && dr.v.length() > 2) r.on = true; if (r.on) r.t += dt; ch.forEach((m, i) => { m.visible = i >= r.i && i < r.i + 4; m.material = this.ringM[i === r.i ? 0 : 1]; m.scale.setScalar(i === r.i ? 1.05 + Math.sin(t * 5) * .05 : .9); });
    const m = ch[r.i], d = m.position.distanceTo(dr.p); r.target = m.position; if (d < 10.5) { r.i++; this.audio.chime(r.i % 5); if (r.i >= ch.length) { const id = r.c.id, best = this.s.sure[id], rec = !best || r.t < best; if (rec) { this.s.sure[id] = r.t; this.save(); } const tt = r.t; this.stopRace(); this.audio.chime(6); this.ui.raceEnd(r.c, tt, rec, best); return; } } this.ui.raceTick(r, d);
  }
  photo(cam) { // kadrajda hangi yapı var, ne kadar ortada?
    const v = new THREE.Vector3(); let best = null; for (const p of PLACES) { v.set(p.x, p.h, -p.n); const d = v.distanceTo(cam.position); if (d > 1100) continue; v.project(cam); if (v.z > 1 || Math.abs(v.x) > .85 || Math.abs(v.y) > .9) continue; const s = 1 - Math.hypot(v.x * .8, v.y * .6) * .75, z = Math.min(1, p.r * 3.2 / d), k = Math.max(0, s * (.35 + .65 * z)); if (!best || k > best.k) best = { p, k }; }
    if (!best || best.k < .28) return null; const pct = Math.round(Math.min(1, best.k * 1.08) * 100), first = !this.s.foto[best.p.id]; this.s.foto[best.p.id] = Math.max(this.s.foto[best.p.id] || 0, pct); this.save(); this.ui.progress(); return { ad: best.p.ad, pct, first, id: best.p.id };
  }
}
export { PLACES, COURSES, N };
