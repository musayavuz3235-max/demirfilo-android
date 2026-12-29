import * as THREE from 'three';
import { U, COMMON, skyMaterial } from './shaders.js';
import { noiseTexture, facadeArray } from './textures.js';
import { loadData, initHeights, buildTerrain, buildCity, buildTrees, updateLOD, W, obstacle, surface, shore } from './world.js';
import { buildLandmarks } from './landmarks.js';
import { setTime, updateEnv, setSnow } from './env.js';
import { Drone } from './drone.js';
import { Life } from './life.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { Game, PLACES } from './game.js';
import { UI } from './ui.js';
import { FX } from './fx.js';
import { Sim, MODES } from './sim.js';
import { Missions } from './missions.js';
import { Cinema } from './cinema.js';

const Q = {
  low: { core: 2048, aniso: 1, tex: 256, far: 3400, lod1: 650, lod2: 1500, tree: 750, snow: 3600, cars: 60, people: 130, gulls: 45, smoke: 24, pr: 1, low: 1, shadow: 1024 },
  mid: { core: 4096, aniso: 4, tex: 512, far: 5200, lod1: 1100, lod2: 2300, tree: 1300, snow: 8000, cars: 130, people: 300, gulls: 72, smoke: 50, pr: 1.5, shadow: 2048, post: 1, ao: 1, msaa: 2, refl: 3 },
  high: { core: 4096, aniso: 8, tex: 512, far: 8000, lod1: 1900, lod2: 3400, tree: 2300, snow: 12500, cars: 200, people: 480, gulls: 90, smoke: 80, pr: 2, shadow: 4096, post: 1, ao: 1, msaa: 4, refl: 2 },
};
const SK = 'istanbul-kar-ayar', DEF = { time: 'day', snow: .6, sound: true, sim: true, swap: false, q: guess() };
function guess() { const m = navigator.deviceMemory || 4, c = navigator.hardwareConcurrency || 4; return m <= 3 || c <= 4 && m < 4 ? 'low' : 'mid'; }
let saved = {}; try { saved = JSON.parse(localStorage.getItem(SK)) || {}; } catch { /* yok */ }
const CAMS = ['Takip', 'Pilot', 'Sinema'], TIMES = [['day', 'Gündüz'], ['dusk', 'Akşam'], ['night', 'Gece']];

const cv = document.getElementById('gl');
class App {
  constructor() { this.set = { ...DEF, ...saved }; if (!Q[this.set.q]) this.set.q = 'mid'; this.q = Q[this.set.q]; this.playing = false; this.paused = false; this.cam = 0; this.mode = 1; this.dist = 9.5; this.pitch = -.20; this.orb = 0; this.t = 0; this.ui = new UI(this); this.audio = new Audio(); this.audio.set(this.set.sound); }
  async boot() {
    const ui = this.ui, q = this.q; let r;
    try { r = this.r = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance', stencil: false }); if (!r.capabilities.isWebGL2) throw 0; } catch { ui.fail('Bu cihazda 3B görüntü (WebGL 2) açılamadı. Android System WebView güncellemesi gerekebilir.'); return; }
    r.outputColorSpace = THREE.LinearSRGBColorSpace; r.info.autoReset = true; this.capPR = Math.min(devicePixelRatio || 1, q.pr); this.pr = this.capPR; const scene = this.scene = new THREE.Scene(); const cam = this.camera = new THREE.PerspectiveCamera(60, 1, .35, 15000); cam.rotation.order = 'YXZ'; this.resize(); addEventListener('resize', () => this.resize());
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); location.reload(); });
    const tick = () => new Promise(f => setTimeout(f)); ui.load(.03, 'Şehir kuruluyor'); await tick();
    U.uNoise.value = noiseTexture(); U.uTex.value = facadeArray(q.tex, Math.min(q.aniso, r.capabilities.getMaxAnisotropy())); setTime(this.set.time, true); setSnow(this.set.snow); updateEnv(1);
    await loadData(q, f => ui.load(f, 'Harita açılıyor')); initHeights(); W.smoke = []; buildTerrain(scene, q); ui.load(.25, 'Binalar yükseliyor'); await tick();
    await buildCity(scene, q, f => ui.load(f), tick); ui.load(.68, 'Kubbeler örülüyor'); await tick(); buildLandmarks(scene); ui.load(.8, 'Ağaçlara kar yağıyor'); await tick(); buildTrees(scene, q); ui.load(.88); await tick();
    this.fx = new FX(r, q, W.twig); this.sky = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), skyMaterial()); this.sky.material.depthTest = true; this.sky.frustumCulled = false; this.sky.renderOrder = 5; scene.add(this.sky);
    this.life = new Life(scene, q); this.life.setSnow(this.set.snow); this.drone = new Drone(scene); this.drone.onArrive = a => { if (a?.look != null) this.game.arrive(a.meta); }; this.drone.onBump = h => { this.sim.hit(h); this.audio.bump(); window.Android?.tick?.(); }; this.game = new Game(scene, ui, this.audio); this.marker(); this.sim = new Sim(scene, this); this.mis = new Missions(this); this.cine = new Cinema(this); this.game.onRace = () => this.mis.stop(); this.drone.canLand = (x, n) => shore(x, n) > 2 || !!this.sim.padAt(x, n); this.drone.pad = (x, n) => this.sim.padAt(x, n)?.y ?? -1; this.drone.onLand = () => { this.audio.burst(240, .12, .8); const p = this.sim.padAt(this.drone.p.x, -this.drone.p.z); this.ui.toast(p ? (this.sim.on && this.sim.bat < 99 ? `${p.ad} pisti: pil doluyor` : `${p.ad} pistine indin`) : 'İndin. Kalkmak için sağ kolu yukarı it'); }; ui.buildMap(); ui.load(.95); await tick();
    this.input = new Input(cv, { tap: (x, y) => this.tap(x, y), zoom: k => { this.dist = Math.min(60, Math.max(5, this.dist * k)); }, touch: () => { document.getElementById('card').hidden = true; }, key: c => this.key(c) }); addEventListener('pointerdown', () => { if (this.cine.on && this.cine.t > .6) this.cine.stop(); });
    document.addEventListener('visibilitychange', () => { this.audio.pause(document.hidden); this.last = 0; }); this.last = 0; this.labels(); this.titleP = new THREE.Vector3(); this.frame(performance.now(), true); ui.load(1); this.loop = t => { requestAnimationFrame(this.loop); this.frame(t); }; requestAnimationFrame(this.loop); this.ready = true;
  }
  resize() { const w = innerWidth, h = innerHeight; this.r.setPixelRatio(this.pr); this.r.setSize(w, h, false); this.camera.aspect = w / h; this.baseFov = w > h ? 58 : 72; this.camera.fov = this.baseFov; this.camera.updateProjectionMatrix(); }
  labels() { this.ui.labels(CAMS[this.cam], TIMES.find(t => t[0] === this.set.time)[1], MODES[this.mode].ad, this.mode); }
  begin() { document.body.classList.remove('title'); this.playing = true; this.audio.start(); this.blend = 1; this.from = { p: this.camera.position.clone(), q: this.camera.quaternion.clone() }; const d = this.drone, h = this.sim.home; d.park(h); d.yaw = Math.atan2(-(424 - h.x), -386 - h.n); this.orb = 0; this.pitch = -.10; this.sp = null; setTimeout(() => { if (d.landed && !d.auto) d.goTo(h.x - Math.sin(d.yaw) * 14, -h.n - Math.cos(d.yaw) * 14, h.y + 30, d.yaw, null); }, 900); setTimeout(() => { if (!this.game.s.ip) { this.ui.toast('Uçmak istediğin yere dokun'); this.game.s.ip = 1; this.game.save(); } }, 7000); }
  nextCam() { this.cam = (this.cam + 1) % 3; this.labels(); } toggleFast() { this.mode = (this.mode + 1) % 3; this.labels(); }
  time(v, now) { setTime(v, now); }
  fade(f) { const b = document.body.classList; if (this.fading) return; this.fading = 1; b.add('kara'); setTimeout(() => { f(); this.fading = 0; b.remove('kara'); }, 480); }
  landAt(p) { if (this.game.race) this.game.stopRace(); this.drone.goTo(p.x, -p.n, p.y + 7, null, `${p.ad} pisti`, p); this.mk.position.set(p.x, p.y, -p.n); }
  goHome() { const D = this.drone; if (D.landed && this.sim.padAt(D.p.x, -D.p.z)) return this.ui.toast('Zaten pisttesin'); this.landAt(this.sim.nearestPad(D.p.x, -D.p.z)); }
  nextTime() { const i = TIMES.findIndex(t => t[0] === this.set.time); this.setOpt('time', TIMES[(i + 1) % 3][0]); }
  setOpt(k, v) { const old = this.set[k]; this.set[k] = v; try { localStorage.setItem(SK, JSON.stringify(this.set)); } catch { /* yok */ } if (k === 'time') setTime(v); if (k === 'snow') { this.life.setSnow(v); setSnow(v); } if (k === 'sound') this.audio.set(v); if (k === 'sim') this.sim.on = v; if (k === 'q' && old !== v) location.reload(); this.labels(); }
  key(c) { if (!this.playing) { if (c === 'Enter' && this.ready) this.begin(); return; } if (c === 'KeyV') this.nextCam(); if (c === 'KeyM') this.ui.sheet ? this.ui.close() : this.ui.open('map'); if (c === 'KeyT') this.nextTime(); if (c === 'KeyF') this.photo(); if (c === 'ShiftLeft') this.toggleFast(); if (c === 'KeyH') this.goHome(); if (c === 'Escape' && this.ui.sheet) this.ui.close(); }
  back() { if (this.cine?.on) { this.cine.stop(); return true; } if (this.ui.sheet) { this.ui.close(); return true; } if (this.shot) { this.ui.pol(null); return true; } if (performance.now() - (this.bk || -9e9) < 2200) return false; this.bk = performance.now(); this.ui.toast('Çıkmak için bir kez daha geri bas'); return true; } // Android geri tuşu; false dönünce uygulama kapanır
  /* hedefe uçuş */
  marker() { const g = new THREE.CylinderGeometry(1, 1, 1, 28, 1, true).translate(0, .5, 0); this.mk = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...U }, vertexShader: 'varying vec2 u; varying vec3 vW; void main(){u=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: `varying vec2 u; varying vec3 vW; ${COMMON} void main(){ float a=pow(1.-u.y,1.7)*.62; a+=(1.-smoothstep(.0,.02,abs(fract(u.y*4.-uTime*.7)-.5)-.02))*.25*(1.-u.y); gl_FragColor=vec4(toScreen(vec3(.80,.10,.05)*1.2),a); }` })); this.mk.visible = false; this.mk.renderOrder = 18; this.scene.add(this.mk); }
  tap(sx, sy) {
    if (this.cine.on || performance.now() - (this.cEnd || 0) < 300 || !this.playing || this.game.race || this.shot) return; const c = this.camera, d = new THREE.Vector3(sx / innerWidth * 2 - 1, 1 - sy / innerHeight * 2, .5).unproject(c).sub(c.position).normalize(), p = c.position.clone(); let t = 6, hit = null; while (t < 4500) { const x = c.position.x + d.x * t, y = c.position.y + d.y * t, z = c.position.z + d.z * t, h = obstacle(x, -z); if (y <= h) { hit = [x, h, z]; break; } if (y > 500 || d.y > 0 && y > 260) break; t += Math.min(26, Math.max(1.6, (y - h) * .45)); }
    const D = this.drone; if (hit) { const nm = this.game.nearest(hit[0], -hit[2]); D.goTo(hit[0], hit[2], hit[1] + (hit[1] - surface(hit[0], -hit[2]) > 3 ? 11 : 9), null, nm[1] < -10 ? nm[0].ad : null); this.mk.position.set(hit[0], hit[1] - 1, hit[2]); } else { const l = 420; D.goTo(D.p.x + d.x * l, D.p.z + d.z * l, Math.min(260, Math.max(20, D.p.y + d.y * l)), null, 'Bu yöne'); this.mk.position.set(D.auto.x, surface(D.auto.x, -D.auto.z), D.auto.z); } this.audio.burst(1400, .05, .5); window.Android?.tick?.();
  }
  flyTo(id) { const p = PLACES.find(q => q.id === id), [x, n] = p.from; if (this.game.race) this.game.stopRace(); this.drone.goTo(x, -n, p.y, Math.atan2(-(p.x - x), p.n - n), p.ad); this.mk.position.set(x, obstacle(x, n), -n); }
  flyPoint(x, n) { if (this.game.race) this.game.stopRace(); const h = obstacle(x, n); this.drone.goTo(x, -n, h + 28, null, null); this.mk.position.set(x, h, -n); }
  cancelAuto() { this.drone.auto = null; }
  /* fotoğraf */
  photo() { if (this.shot || !this.playing) return; this.fx.render(this.scene, this.camera, this.focus()); let src; try { src = cv.toDataURL('image/jpeg', .92); } catch { return; } this.audio.shutter(); this.ui.flash(); const g = this.game.photo(this.camera), dt = new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }); this.mis.photo(g); this.shot = { src, t: g ? g.ad : this.placeName(), s: g ? `Kadraj %${g.pct}${g.first ? ', defterine eklendi' : ''} · ${dt}` : dt }; this.drone.auto = null; this.ui.pol(this.shot); }
  photoClosed() { this.shot = null; }
  savePhoto() { const s = this.shot; if (!s) return; const n = `istanbul-kar-${Date.now()}.jpg`; if (window.Android?.savePhoto) { const ok = window.Android.savePhoto(s.src, n); this.ui.toast(ok ? 'Galeriye kaydedildi' : 'Kaydedilemedi, izni verip tekrar dene'); if (!ok) return; } else { const a = document.createElement('a'); a.href = s.src; a.download = n; document.body.appendChild(a); a.click(); a.remove(); this.ui.toast('Fotoğraf indiriliyor'); } this.ui.pol(null); }
  placeName() { const p = this.drone.p, x = p.x, n = -p.z, [b, d] = this.game.nearest(x, n); if (d < 150) return b.ad; if (shore(x, n) < 0) return n > 560 && x < 330 ? 'Haliç' : n < -900 || x < 1100 && n < 200 ? 'Marmara Denizi' : 'İstanbul Boğazı'; if (x < 1200 && n < 1000) return x > 250 && n < -500 ? 'Cankurtaran' : x > 100 && n > 180 ? 'Sirkeci' : x < -1250 ? 'Şehzadebaşı' : x < -700 && n < -330 ? 'Kumkapı' : n < -620 ? (x > -350 ? 'Küçük Ayasofya' : 'Kadırga') : n < -330 ? 'Çemberlitaş' : n > 480 ? 'Tahtakale' : 'Fatih'; if (x > 2500 && n < 2700 && x > n * .7 + 1300) return n < -900 ? 'Haydarpaşa' : 'Üsküdar'; if (x > 4600 && n < 3700) return 'Beylerbeyi'; if (x < 700) return n < 1800 ? 'Karaköy' : 'Beyoğlu'; return x > 3700 ? 'Ortaköy' : 'Beşiktaş'; }

  focus() { const c = this.camera, f = new THREE.Vector3(0, 0, -1).applyQuaternion(c.quaternion), l = Math.hypot(f.x, f.z) || 1; return new THREE.Vector3(c.position.x + f.x / l * 190, 20, c.position.z + f.z / l * 190); }
  frame(now, force) {
    if (!force && document.hidden) return; let dt = this.last ? Math.max(0, now - this.last) / 1000 : .016; this.last = now; this.adapt(dt); dt = Math.min(dt, .05); if (this.paused && !force) { return; } this.t += dt; const t = this.t, D = this.drone, c = this.camera; U.uTime.value = t; updateEnv(dt);
    this.drone.mat.uniforms.uIce.value = .75;
    if (this.cine.on) this.cine.update(dt, t, c);
    else if (this.playing) {
      const f = this.shot ? { fwd: 0, side: 0, up: 0, yaw: 0, look: [0, 0] } : this.input.read(this.set.swap); const [ly, lp] = f.look; if (D.auto || this.cam === 2) this.orb -= ly; else { D.yaw -= ly; this.orb *= Math.exp(-dt * 3); } this.pitch = THREE.MathUtils.clamp(this.pitch - lp, -1.25, .55); if (!D.auto && this.cam !== 2 && Math.abs(f.fwd) + Math.abs(f.side) > .3 && !lp) this.pitch += ((this.cam === 1 ? -.12 : -.20) - this.pitch) * (1 - Math.exp(-dt * .5));
      this.sim.update(dt, t, D); D.step(dt, f, MODES[this.mode].k, t); this.mis.update(dt, t, D); this.game.update(dt, t, D); this.view(dt, t); this.hud(now, dt);
    } else { // açılış: Sultanahmet çevresinde yavaş tur
      const a = t * .045 + .6, x = 270, n = -560, R = 330; c.position.set(x + Math.cos(a) * R, 122 + Math.sin(t * .1) * 14, -n + Math.sin(a) * R); const o = Math.atan2(c.position.x - x, c.position.z + n); c.rotation.set(-.20, o, 0); D.p.set(x + Math.cos(a) * R - Math.sin(o - .32) * 13, c.position.y - 3.4 + Math.sin(t) * .3, -n + Math.sin(a) * R - Math.cos(o - .32) * 13); D.yaw = o + 1.1 + Math.sin(t * .2) * .2; D.g.position.copy(D.p); D.g.rotation.set(-.1, D.yaw, -.06); D.g.visible = true; D.spin(dt, 1); if (this.cam) this.cam = 0;
    }
    c.updateMatrixWorld(); const gu = W.gmat.uniforms.uDrone.value, h = D.p.y - surface(D.p.x, -D.p.z); gu.set(D.p.x, D.p.z, 1.6 + h * .06, Math.max(0, 1 - h / 70)); this.life.update(dt, t, c, this.playing ? D.v : new THREE.Vector3(), U.uNight.value); this.lodT = (this.lodT || 0) - dt; if (this.lodT <= 0 || force) { updateLOD(c, this.q); this.lodT = .2; }
    const co = Math.max(0, -shore(D.p.x, -D.p.z)), bt = Math.min(...this.life.boats.map(b => Math.hypot(b.x - D.p.x, b.n + D.p.z))); this.audio.update(dt, D.thr, D.v.length(), this.playing && !this.cine.on && D.spool > .05, co > 0 ? 0 : 60, bt); if (this.dirty) { this.fx.dirty = true; updateLOD(c, this.q); this.dirty = false; } const st = Math.floor(t * 2); if (st !== this.st) { this.st = st; if (st < 6) this.fx.dirty = true; } this.fx.render(this.scene, c, this.focus(), this.playing && this.cam === 1 && !this.cine.on ? .8 * this.set.snow + .2 : 0);
  }
  view(dt, t) {
    const D = this.drone, c = this.camera, sp = D.v.length(); D.g.visible = this.cam !== 1; let yaw = D.yaw + this.orb, P = new THREE.Vector3();
    if (this.cam === 1) { P.copy(D.g.position); P.x -= Math.sin(D.yaw) * .9; P.z -= Math.cos(D.yaw) * .9; P.y -= .2; c.position.copy(P); c.rotation.set(this.pitch + D.tilt.x * .25, yaw, D.tilt.y * .55); }
    else { const R = this.cam === 2 ? this.dist * 1.9 : this.dist; if (this.cam === 2) { this.orb += dt * .10; } const pt = this.pitch, ch = Math.cos(pt), T = D.g.position; P.set(T.x + Math.sin(yaw) * ch * R, T.y - Math.sin(pt) * R + R * .10, T.z + Math.cos(yaw) * ch * R); const h = Math.max(obstacle(P.x, -P.z), W.galataDeck(P.x, -P.z) ?? 0) + 1.3; const deck = W.galataDeck(P.x, -P.z); if (P.y < h && !(deck != null && T.y < deck)) P.y = h; this.sp ||= P.clone(); const off = this.sp.sub(T), w = P.clone().sub(T), k = 1 - Math.exp(-dt * 9); off.lerp(w, k); this.sp = off.add(T); this.sp.x -= D.v.x * dt * .35; this.sp.z -= D.v.z * dt * .35; c.position.copy(this.sp); const lx = T.x - c.position.x, ly = T.y + R * .22 - c.position.y, lz = T.z - c.position.z; c.rotation.set(Math.atan2(ly, Math.hypot(lx, lz)), Math.atan2(-lx, -lz), D.tilt.y * .10); }
    if (D.bump > .6) { c.position.x += (Math.random() - .5) * .25; c.position.y += (Math.random() - .5) * .25; }
    if (this.blend > 0) { this.blend = Math.max(0, this.blend - dt / 2.2); const k = this.blend ** 2 * (3 - 2 * this.blend); c.position.lerp(this.from.p, k); c.quaternion.slerp(this.from.q, k); if (this.blend === 0) c.rotation.order = 'YXZ'; }
    const fv = this.baseFov + Math.min(13, sp * .22); if (Math.abs(fv - c.fov) > .05) { c.fov += (fv - c.fov) * (1 - Math.exp(-dt * 3)); c.updateProjectionMatrix(); }
    const a = D.auto || this.mis.target; this.mk.visible = !!a; if (a) { if (!D.auto) { const q = this.mis.target; this.mk.position.set(q.x, surface(q.x, -q.z), q.z); if (this.mis.cur?.st[this.mis.cur.i].t === 'ara') this.mk.visible = false; } const d = c.position.distanceTo(this.mk.position); this.mk.scale.set(1.1 + d * .006, 14 + d * .10, 1.1 + d * .006); }
  }
  hud(now) { const D = this.drone; if (now - (this.hT || 0) > 90) { this.hT = now; this.ui.tele(D.p, D.v.length(), D.yaw, this.placeName()); this.ui.mini(D.p, D.yaw, D.auto); this.ui.sim(this.sim, D, this.cam === 1); this.ui.auto(D.auto, D.auto ? Math.hypot(D.auto.x - D.p.x, D.auto.z - D.p.z) : 0); } const R = this.game.race?.target || this.mis.target; if (!R) this.ui.arrow(null); if (R) { const v = R.clone().project(this.camera), beh = v.z > 1; if (!beh && Math.abs(v.x) < .8 && Math.abs(v.y) < .8) this.ui.arrow(null); else { let x = v.x * this.camera.aspect, y = v.y; if (beh) { x = -x; y = -Math.abs(y); } this.ui.arrow(Math.atan2(x, y)); } } }
  adapt(dt) { // akıcılığı korumak için çözünürlüğü kendiliğinden ayarlar
    if (dt > .4 || this.noAdapt) return; this.fa = (this.fa ?? dt) * .96 + dt * .04; this.ft = (this.ft || 0) + dt; if (this.ft < 1.6) return; this.ft = 0; const lo = Math.max(.6, this.capPR * .5); let p = this.pr; if (this.fa > 1 / 30 && p <= lo + .01) { if (this.fx.ao) this.fx.ao = false; else if (this.fx.rt) { this.fx.rt = null; U.uReflK.value = 0; } else this.fx.on = false; this.fa = 1 / 40; } if (this.fa > 1 / 33) p = Math.max(lo, p * .87); else if (this.fa < 1 / 54 && p < this.capPR) p = Math.min(this.capPR, p * 1.07); if (Math.abs(p - this.pr) > .01) { this.pr = p; this.resize(); }
  }
}
const app = window.app = new App(); app.boot().catch(e => { console.error(e); app.ui.fail('Şehir yüklenemedi. Uygulamayı kapatıp yeniden açmayı dene.'); });
