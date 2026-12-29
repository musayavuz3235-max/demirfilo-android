// Uçuş simülasyonu: pil, rüzgâr, hasar, iniş pistleri ve eve dönüş
import * as THREE from 'three';
import { Geo } from './geo.js';
import { L } from './textures.js';
import { worldMaterial, U, COMMON } from './shaders.js';
import { obstacle, ground, shore } from './world.js';

export const MODES = [{ ad: 'Sinema', k: .42 }, { ad: 'Normal', k: 1 }, { ad: 'Spor', k: 2.6 }];
const PADS = [['meydan', 'Sultanahmet Meydanı', 20, -690, 130], ['eminonu', 'Eminönü', -170, 640, 180], ['universite', 'Beyazıt Meydanı', -872, -150, 130], ['topkapi', 'Topkapı Sarayı', 700, -80, 170], ['suleymaniye', 'Süleymaniye', -860, 560, 200], ['galata', 'Galata', -20, 1450, 200], ['kizkulesi', 'Kız Kulesi', 2445, 1010, 60], ['ortakoy', 'Ortaköy', 4353, 3921, 160]];
function clear(x, n, r) { const g = ground(x, n); if (shore(x, n) < r * .6) return false; for (let i = 0; i < 12; i++) for (const k of [.5, 1]) { const a = i * .5236, u = x + Math.cos(a) * r * k, w = n + Math.sin(a) * r * k; if (Math.abs(obstacle(u, w) - g) > 1.1) return false; } return true; }

export class Sim {
  constructor(scene, app) {
    this.app = app; this.bat = 100; this.hull = 100; this.w = new THREE.Vector3(); this.on = app.set.sim !== false; this.warn = 0; this.pads = [];
    for (const [id, ad, x, n, R] of PADS) { let b = null; for (const need of [11, 7, 4]) { for (let r = 0; r <= R && !b; r += 6) for (let i = 0; i < 16 && !b; i++) { const a = i * .3927 + r, u = x + Math.cos(a) * r, w = n + Math.sin(a) * r; if (clear(u, w, need)) b = [u, w]; } if (b) break; } if (id === 'kizkulesi') { let r = 8; while (r < 90 && [-5, 0, 5].some(o => obstacle(x - r, n + o) > .6 || shore(x - r, n + o) > -1)) r += 2; this.pads.push({ id, ad, x: x - r - 4, n, y: 2.1, deniz: 1 }); } else if (b) this.pads.push({ id, ad, x: b[0], n: b[1], y: ground(...b) + .3 }); }
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#26313b'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#f2b134'; g.lineWidth = 12; g.beginPath(); g.arc(128, 128, 108, 0, 7); g.stroke(); g.setLineDash([16, 12]); g.lineWidth = 5; g.beginPath(); g.arc(128, 128, 84, 0, 7); g.stroke(); g.fillStyle = '#f5f7f9'; for (const r of [[84, 74, 22, 108], [150, 74, 22, 108], [84, 117, 88, 22]]) g.fillRect(...r); const t = new THREE.CanvasTexture(c); t.anisotropy = 4;
    const m = new THREE.ShaderMaterial({ uniforms: { ...U, t: { value: t } }, vertexShader: 'varying vec2 u; varying vec3 vW; void main(){u=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: `varying vec2 u; varying vec3 vW; uniform sampler2D t; ${COMMON} void main(){ vec3 a=lin(texture2D(t,u).rgb); float s=smoothstep(.60,.74,texture2D(uNoise,vW.xz*.21).g*.7+texture2D(uNoise,vW.xz*.9).b*.35)*uSnowAmt*.8; vec3 c=mix(a,vec3(.8,.85,.9),s)*lightAt(vec3(0.,1.,0.),vW)+a*uNight*.5; gl_FragColor=vec4(toScreen(fogged(c,vW)),1.); }` });
    const G = new Geo(900).frame(0, 0, 0, 1); for (const p of this.pads) { G.frus(p.x, p.n, p.y - (p.deniz ? 3.4 : 1.6), p.y - .02, 3.5, 3.4, 28, L.PLAIN, [92, 98, 104]); for (let i = 0; i < 6; i++) { const a = i * 1.047; G.frus(p.x + Math.cos(a) * 3.25, p.n + Math.sin(a) * 3.25, p.y - .02, p.y + .14, .10, .08, 6, L.PLAIN, [255, 196, 70], { cap: 1 }); } const d = new THREE.Mesh(new THREE.CircleGeometry(3.05, 32).rotateX(-Math.PI / 2), m); d.position.set(p.x, p.y, -p.n); scene.add(d); }
    const e = G.mesh(worldMaterial({ noSnow: .9, emis: [.05, .05, .05] })); scene.add(e); this.home = this.pads[0];
  }
  padAt(x, n) { return this.pads.find(p => Math.hypot(p.x - x, p.n - n) < 3.6); }
  nearestPad(x, n) { return this.pads.reduce((a, b) => Math.hypot(a.x - x, a.n - n) < Math.hypot(b.x - x, b.n - n) ? a : b); }
  update(dt, t, D) {
    const ui = this.app.ui; if (!this.on) { this.bat = this.hull = 100; this.w.set(0, 0, 0); D.wind = null; }
    else { const g = Math.sin(t * .21) * .5 + Math.sin(t * .57 + 1) * .3 + Math.sin(t * 1.7 + 2) * .2, h = Math.max(0, D.p.y - Math.max(0, ground(D.p.x, -D.p.z))), s = (3.4 + 1.9 * g) * (.55 + Math.min(1.1, h / 140)), a = .5 + Math.sin(t * .031) * .5; this.w.set(Math.cos(a) * s, 0, Math.sin(a) * -s); D.wind = this.w; }
    const p = this.padAt(D.p.x, -D.p.z);
    if (D.landed) { if (p) { if (this.bat < 100 || this.hull < 100) { this.bat = Math.min(100, this.bat + dt * 14); this.hull = Math.min(100, this.hull + dt * 14); this.chg = true; } else if (this.chg) { this.chg = false; ui.toast('Pil doldu, drone hazır'); this.app.audio.chime(6); } } this.warn = this.bat < 25 ? this.warn : 0; return; }
    if (!this.on) return; const sp = Math.hypot(D.v.x - this.w.x, D.v.z - this.w.z); this.bat = Math.max(0, this.bat - dt * (.085 + sp * sp * 2.6e-5 + Math.max(0, D.v.y) * .006)); // sakin uçuşta yaklaşık 18 dakika
    if (this.bat < 25 && this.warn < 1) { this.warn = 1; ui.toast('Pil %25: inecek bir pist düşün', 'uyari'); this.app.audio.beep(2); }
    if (this.bat < 10 && this.warn < 2) { this.warn = 2; if (!this.app.game.race && !this.app.mis.cur) { this.app.landAt(this.nearestPad(D.p.x, -D.p.z)); ui.toast('Pil %10: en yakın piste dönülüyor', 'uyari'); } else ui.toast('Pil %10: hemen in', 'uyari'); this.app.audio.beep(4); }
    if (this.bat <= 0) this.lost('Pil bitti'); if (this.hull <= 0) this.lost('Drone düştü');
  }
  hit(v) { if (!this.on) return; this.hull = Math.max(0, this.hull - Math.min(40, Math.max(0, v - 4) * 1.9)); if (this.hull > 0 && this.hull < 40) this.app.ui.toast(`Pervaneler hasarlı: %${Math.round(this.hull)}`, 'uyari'); }
  lost(m) { const { app } = this, p = this.nearestPad(app.drone.p.x, -app.drone.p.z); app.game.race && app.game.stopRace(); app.mis.stop(); app.fade(() => { this.bat = this.hull = 100; this.warn = 0; app.drone.park(p); app.sp = null; app.ui.toast(`${m}. Yedek drone ${p.ad} pistinde`, 'uyari'); }); this.bat = Math.max(this.bat, .5); this.hull = Math.max(this.hull, .5); }
}
