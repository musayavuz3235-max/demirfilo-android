// Sinema turu: hazır kamera hareketleriyle kendi kendine oynayan şehir filmi
import * as THREE from 'three';
import { obstacle, W } from './world.js';
import { PLACES } from './places.js';
// [yer, başlangıç açısı, dönüş, uzaklık0→1, yükseklik0→1, bakış yüksekliği, saat, drone kadrajda mı]
const S = [['sultanahmet', -2.3, .75, 260, 150, 46, 84, .8, 'day', 1], ['ayasofya', -2.6, .8, 210, 150, 100, 62, .8, 'day', 0], ['topkapi', -2.2, .7, 330, 190, 60, 70, .8, 'day', 1], ['gulhane', -2.9, .5, 210, 120, 70, 48, .9, 'day', 0], ['eminonu', .9, .8, 330, 220, 30, 60, .8, 'dusk', 1], ['suleymaniye', .5, .8, 270, 180, 120, 60, .8, 'dusk', 0], ['universite', -1.9, .7, 230, 140, 40, 76, .9, 'dusk', 1], ['galata', -1.7, 1.1, 170, 110, 60, 110, .8, 'dusk', 0], ['kizkulesi', 2.6, 1.0, 190, 90, 12, 30, .9, 'dusk', 1], ['ortakoy', -1.0, .7, 170, 110, 12, 26, 1, 'night', 0], ['kopru', -2.3, .5, 900, 620, 40, 95, .7, 'night', 1], ['ayasofya', 2.4, .7, 260, 170, 90, 60, .8, 'night', 0]];
const LEN = 9;
export class Cinema {
  constructor(app) { this.app = app; this.on = false; }
  start() { const a = this.app; if (a.game.race) a.game.stopRace(); a.mis.stop(); this.on = true; this.i = -1; this.t = LEN; this.keep = a.set.time; this.pos = a.drone.p.clone(); this.kyaw = a.drone.yaw; this.first = 1; document.body.classList.remove('title'); document.body.classList.add('cine'); a.audio.start(); }
  stop() { if (!this.on) return; const a = this.app; this.on = false; a.cEnd = performance.now(); document.body.classList.remove('cine'); a.time(this.keep); if (a.playing) { a.drone.p.copy(this.pos); a.drone.yaw = this.kyaw; a.drone.v.set(0, 0, 0); a.sp = null; } else a.begin(); }
  update(dt, t, c) {
    this.t += dt; if (this.t >= LEN - .45 && !this.f) { this.f = 1; document.body.classList.add('kara'); } if (this.t >= LEN) { this.f = 0; this.t = 0; this.i++; if (this.i >= S.length) { document.body.classList.remove('kara'); return this.stop(); } const s = S[this.i], p = this.p = PLACES.find(p => p.id === s[0]); this.app.time(s[8], true); this.app.ui.caption(p.ad); this.lo = 0; for (let i = 0; i <= 24; i++) { const q = this.cam(i / 24); this.lo = Math.max(this.lo, obstacle(q.x, -q.z) + 7 - q.y); } this.app.dirty = true; setTimeout(() => document.body.classList.remove('kara'), 60); }
    const s = S[this.i], p = this.p, u = this.t / LEN, k = u + Math.sin(u * 6.283) * -.03, D = this.app.drone; c.position.copy(this.cam(k)); if (this.lo > 0) c.position.y += this.lo; const y0 = W.dem ? 0 : 0, look = new THREE.Vector3(p.x, y0 + p.h * s[7] * .8, -p.n); c.up.set(0, 1, 0); c.lookAt(look); c.rotation.z = Math.sin(t * .5) * .008; const fv = this.app.baseFov - 10; if (Math.abs(c.fov - fv) > .1) { c.fov = fv; c.updateProjectionMatrix(); }
    if (s[9]) { const f = look.clone().sub(c.position).normalize(), r = new THREE.Vector3(-f.z, 0, f.x).normalize(); const q = c.position.clone().addScaledVector(f, 9 + u * 9).addScaledVector(r, -4 + u * 7); q.y += -1.2 + Math.sin(t * .9) * .35 + u * 1.2; D.g.visible = true; D.g.position.copy(q); D.g.rotation.set(-.16, Math.atan2(-f.x, -f.z) - .25 + u * .3, -.10); } else D.g.visible = false; D.p.copy(c.position); D.spin(dt, 1); D.g.scale.setScalar(1.15);
  }
  cam(k) { const s = S[this.i], p = this.p, a = s[1] + s[2] * k, r = s[3] + (s[4] - s[3]) * k; return new THREE.Vector3(p.x + Math.cos(a) * r, s[5] + (s[6] - s[5]) * k, -(p.n + Math.sin(a) * r)); }
}
