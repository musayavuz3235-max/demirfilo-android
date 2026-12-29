// Görevler: her görev sırayla yapılan adımlardan oluşur
import * as THREE from 'three';
import { obstacle, surface } from './world.js';
import { PLACES } from './places.js';
const P = id => PLACES.find(p => p.id === id), top = id => { const p = P(id); let h = 0; for (let a = -14; a <= 14; a += 4) for (let b = -14; b <= 14; b += 4) h = Math.max(h, obstacle(p.x + a, p.n + b)); return [p.x, p.n, h + 14]; };
export const MISSIONS = [
  { id: 'ilk', ad: 'İlk uçuş', alt: 'Kalk, Ayasofya’yı fotoğrafla, piste in', sure: 150, adim: () => [{ t: 'yuksel', y: 45, m: 'Sağ kolu yukarı it, 45 metreye çık' }, { t: 'git', p: [262, -520, 84], r: 30, m: 'Ayasofya’nın önüne uç' }, { t: 'foto', id: 'ayasofya', m: 'Ayasofya’yı kadraja al, fotoğraf çek' }, { t: 'in', pad: 'meydan', m: 'Sultanahmet pistine in' }] },
  { id: 'salep', ad: 'Sıcak salep', alt: 'Eminönü’nden Kız Kulesi’ne soğumadan yetiştir', sure: 170, adim: () => [{ t: 'in', pad: 'eminonu', m: 'Eminönü pistine in, paketi al' }, { t: 'in', pad: 'kizkulesi', yuk: 1, m: 'Salebi Kız Kulesi’ne götür' }] },
  { id: 'kubbe', ad: 'Kubbe denetimi', alt: 'Dört yapının üstünde kar yükünü ölç', sure: 210, adim: () => ['ayasofya', 'sultanahmet', 'beyazit', 'suleymaniye'].map(i => ({ t: 'git', p: top(i), r: 20, sn: 4, m: `${P(i).ad} üstünde bekle` })) },
  { id: 'vapur', ad: 'Vapur çekimi', alt: 'Seyir hâlindeki vapura 25 saniye eşlik et', sure: 150, adim: a => { const D = a.drone.p, b = [...a.life.boats].sort((p, q) => Math.hypot(p.x - D.x, p.n + D.z) - Math.hypot(q.x - D.x, q.n + D.z))[0]; return [{ t: 'izle', b, r: 60, sn: 25, m: 'Vapura 60 metreden yakın kal' }]; } },
  { id: 'kayip', ad: 'Kayıp çocuk', alt: 'Gülhane’de sinyali izleyerek kırmızı montluyu bul', sure: 180, adim: () => { const s = [[430, 60], [520, 190], [395, 170], [560, 60], [470, 260]], q = s[Math.floor(Math.random() * s.length)]; return [{ t: 'git', p: [410, -20, 52], r: 45, m: 'Gülhane Parkı’na uç' }, { t: 'ara', p: q, r: 22, sn: 3, m: 'Sinyal' }]; } },
  { id: 'gece', ad: 'Gece Boğazı', alt: 'Gece ışıklarında köprünün altından geç', sure: 200, gece: 1, adim: () => [{ t: 'git', p: [2360, 940, 30], r: 45, m: 'Kız Kulesi’ne uç' }, { t: 'git', p: [4330, 3560, 24], r: 45, m: 'Köprüye yaklaş, alçal' }, { t: 'git', p: [4989, 3715, 30], r: 30, m: 'Köprünün altından geç' }, { t: 'in', pad: 'ortakoy', m: 'Ortaköy pistine in' }] },
];
export class Missions {
  constructor(app) {
    this.app = app; const s = app.game.s; s.gorev ||= {}; this.cur = null; const G = new THREE.Group();
    const m = new THREE.MeshBasicMaterial({ color: 0x8a5a34 }), k = new THREE.Mesh(new THREE.BoxGeometry(.42, .30, .42), m), l = new THREE.Mesh(new THREE.BoxGeometry(.44, .05, .10), new THREE.MeshBasicMaterial({ color: 0xc23a2a })); l.position.y = .15; const ip = new THREE.Mesh(new THREE.BoxGeometry(.012, .75, .012), new THREE.MeshBasicMaterial({ color: 0x30363c })); ip.position.y = -.42; k.position.y = -.92; l.position.y = -.76; G.add(ip, k, l); G.position.y = -.05; G.visible = false; app.drone.g.add(G); this.box = G; this.sw = [0, 0, 0, 0];
    const kid = this.kid = new THREE.Group(); const add = (g, c, y) => { const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c })); o.position.y = y; kid.add(o); return o; }; add(new THREE.CylinderGeometry(.16, .34, .8, 10), 0xc8201c, .75); add(new THREE.SphereGeometry(.17, 12, 8), 0xd9b093, 1.28); add(new THREE.SphereGeometry(.19, 12, 8, 0, 7, 0, 1.5), 0xc8201c, 1.33); this.arm = add(new THREE.BoxGeometry(.09, .6, .09), 0xc8201c, 1.35); this.arm.position.x = .28; kid.scale.setScalar(1.25); kid.visible = false; app.scene.add(kid);
  }
  start(id) { const { app } = this, M = MISSIONS.find(m => m.id === id); app.game.race && app.game.stopRace(); this.stop(); if (M.gece && app.set.time !== 'night') app.setOpt('time', 'night'); this.cur = { M, i: -1, t: 0, st: M.adim(app), h0: app.sim.hull }; this.next(); }
  stop() { this.cur = null; this.box.visible = this.kid.visible = false; this.target = null; this.app.ui.mission(null); }
  next() {
    const c = this.cur; c.i++; c.hold = 0; const s = c.st[c.i]; if (!s) return this.done(); this.box.visible = !!s.yuk; this.target = null; if (c.i) this.app.audio.chime(c.i);
    if (s.t === 'git') this.target = new THREE.Vector3(s.p[0], Math.max(s.p[2], obstacle(s.p[0], s.p[1]) + 10), -s.p[1]); if (s.t === 'in') { const p = s.p = this.app.sim.pads.find(p => p.id === s.pad) || this.app.sim.home; this.target = new THREE.Vector3(p.x, p.y + 1, -p.n); }
    if (s.t === 'foto') { const p = P(s.id); this.target = new THREE.Vector3(p.x, p.h, -p.n); } if (s.t === 'ara') { this.kid.position.set(s.p[0], surface(...s.p), -s.p[1]); this.kid.visible = true; } this.app.ui.toast(s.t === 'ara' ? 'Sinyal güçlenen yöne uç' : s.m, 'gorev');
  }
  photo(r) { const s = this.cur?.st[this.cur.i]; if (s?.t === 'foto' && r?.id === s.id) this.next(); }
  update(dt, t, D) {
    if (this.box.visible) { const w = this.sw; for (const [i, a] of [[0, D.tilt.x], [1, D.tilt.y]]) { w[i + 2] += (-(w[i] + a * 1.5) * 9 - w[i + 2] * 1.1) * dt; w[i] += w[i + 2] * dt; } this.box.rotation.set(w[0], 0, w[1]); }
    const c = this.cur; if (!c) return; c.t += dt; const s = c.st[c.i], n = -D.p.z; let e = '', in_ = false;
    if (s.t === 'yuksel') { const h = D.p.y - Math.max(0, surface(D.p.x, n)); e = `${Math.round(h)} m`; if (h > s.y) return this.next(); }
    if (s.t === 'git') { const d = this.target.distanceTo(D.p); in_ = d < s.r; e = km(d); if (in_ && !s.sn) return this.next(); }
    if (s.t === 'in') { const d = Math.hypot(s.p.x - D.p.x, s.p.n - n); e = km(d); if (D.landed && d < 4.5) return this.next(); }
    if (s.t === 'foto') e = km(this.target.distanceTo(D.p));
    if (s.t === 'izle') { this.target = new THREE.Vector3(s.b.x, 14, -s.b.n); const d = this.target.distanceTo(D.p); in_ = d < s.r; e = km(d); }
    if (s.t === 'ara') { this.arm.rotation.z = Math.sin(t * 7) * .6; const d = Math.hypot(s.p[0] - D.p.x, s.p[1] - n); in_ = d < s.r; const k = Math.max(3, Math.round(100 * Math.exp(-d / 95))); e = `%${in_ ? 100 : k}`; this.bt = (this.bt || 0) - dt; if (this.bt <= 0) { this.bt = .16 + (1 - k / 100) * 1.5; this.app.audio.beep(1, .04); } }
    if (s.sn) { c.hold = in_ ? c.hold + dt : Math.max(0, c.hold - dt * .5); if (in_) e = `${Math.max(0, s.sn - c.hold).toFixed(0)} sn`; if (c.hold >= s.sn) return this.next(); }
    this.app.ui.mission(c, s.m, e, c.i, c.st.length);
  }
  done() { const c = this.cur, g = this.app.game, h = this.app.sim.hull; const y = 1 + (c.t <= c.M.sure ? 1 : 0) + (h >= Math.min(95, c.h0 - 1) ? 1 : 0); g.s.gorev[c.M.id] = Math.max(g.s.gorev[c.M.id] || 0, y); g.save(); this.stop(); this.app.audio.chime(6); this.app.ui.result(c.M.ad, y, c.t, c.M.sure); }
}
const km = m => m < 950 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1).replace('.', ',')} km`;
