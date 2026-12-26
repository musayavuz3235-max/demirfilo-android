// Drone modeli, uçuş fiziği ve "şuraya uç" otomatik pilotu
import * as THREE from 'three';
import { Geo } from './geo.js';
import { L } from './textures.js';
import { worldMaterial } from './shaders.js';
import { obstacle, surface, W } from './world.js';

export class Drone {
  constructor(scene) {
    this.p = new THREE.Vector3(60, 70, 760); this.v = new THREE.Vector3(); this.yaw = .5; this.yawV = 0; this.tilt = new THREE.Vector2(); this.auto = null; this.bump = 0; this.thr = 0;
    const g = this.g = new THREE.Group(); g.rotation.order = 'YXZ'; scene.add(g); const mat = worldMaterial({ noSnow: .82 }), sh = [226, 230, 234], dk = [44, 48, 54], ac = [30, 122, 140];
    const B = new Geo(6000).frame(0, 0, 0, 1);                                   // ileri = kuzey (-z)
    for (const [y, r, h] of [[0, 1, .30]]) { B.dome(0, 0, y, .62, h, 22, 6, sh, { lay: L.PLAIN }); B.frus(0, 0, y - .16, y, .46, .62, 22, L.PLAIN, dk, { smooth: true }); }
    B.box(0, .36, .52, .62, -.13, .13, L.PLAIN, sh); B.box(0, .10, .30, 1.0, .10, .33, L.PLAIN, ac); B.box(0, -.52, .40, .30, -.10, .14, L.PLAIN, dk);
    this.rotors = [];
    for (const [a, b] of [[1, 1], [1, -1], [-1, -1], [-1, 1]]) {
      const x = a * 1.02, z = b * .98, l = Math.hypot(x, z), d = [x / l, z / l]; for (let i = 0; i < 6; i++) { const t0 = .32 + i / 6 * (l - .32), t1 = t0 + (l - .32) / 6 + .01, w = .105 - i * .008; B.frame(0, 0, d[0], d[1]); B.box(0, (t0 + t1) / 2, w * 2, t1 - t0, .0 + i * .012, .11 + i * .012, L.PLAIN, i > 3 ? dk : sh); } B.frame(0, 0, 0, 1);
      B.frus(x, z, -.02, .24, .14, .12, 12, L.PLAIN, dk, { smooth: true, cap: 1 }); B.frus(x, z, -.42, 0, .035, .05, 6, L.PLAIN, dk); B.box(x, z, .15, .15, -.045, -.02, L.PLAIN, b > 0 ? [255, 60, 50] : [60, 255, 120]);
    }
    for (const s of [-1, 1]) { B.frus(s * .34, .30, -.44, -.12, .025, .03, 5, L.PLAIN, dk); B.frus(s * .34, -.36, -.44, -.12, .025, .03, 5, L.PLAIN, dk); B.box(s * .34, -.03, .05, 1.0, -.47, -.43, L.PLAIN, dk); }
    this.body = B.mesh(mat); this.body.matrixAutoUpdate = true; g.add(this.body);
    const C = new Geo(600).frame(0, 0, 0, 1); C.box(0, .05, .24, .22, -.12, .10, L.PLAIN, dk); C.frus(0, 0, 0, .01, .01, .01, 5, L.PLAIN, dk); C.dome(0, .14, -.02, .085, .09, 10, 3, [20, 26, 34], { lay: L.PLAIN }); this.gim = C.mesh(mat); this.gim.matrixAutoUpdate = true; this.gim.position.set(0, -.22, -.62); g.add(this.gim);
    const bl = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uS: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u; uniform float uS; void main(){float r=length(u); if(r>1.) discard; float a=atan(u.y,u.x)+uS; float b=pow(abs(cos(a)),22.)*.55+pow(abs(cos(a+.5)),6.)*.14+.12; gl_FragColor=vec4(vec3(.10,.12,.14)+smoothstep(.93,.98,r)*.5,b*(1.-smoothstep(.9,1.,r))*smoothstep(.02,.12,r));}' });
    for (const [a, b] of [[1, 1], [1, -1], [-1, -1], [-1, 1]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 1.24).rotateX(-Math.PI / 2), bl.clone()); m.position.set(a * 1.02, .27, -b * .98); g.add(m); this.rotors.push(m); m.userData.d = a * b; }
    const glow = document.createElement('canvas'); glow.width = glow.height = 64; const q = glow.getContext('2d'), gr = q.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = gr; q.fillRect(0, 0, 64, 64); this.glowTex = new THREE.CanvasTexture(glow);
    this.leds = [[1, 1, 0xff4433], [-1, 1, 0xff4433], [1, -1, 0x44ff88], [-1, -1, 0x44ff88]].map(([a, b, c]) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTex, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); s.scale.setScalar(.5); s.position.set(a * 1.02, -.08, -b * .98); g.add(s); return s; });
    g.scale.setScalar(1.15);
  }
  /* c: {fwd, side, up, yaw} -1..1 ; camYaw: komutların yönü; boost: 1 veya 2.4 */
  step(dt, c, boost, t) {
    const manual = Math.abs(c.fwd) + Math.abs(c.side) + Math.abs(c.up) + Math.abs(c.yaw) > .06; if (this.auto && manual) { this.auto = null; this.onCancel?.(); }
    const max = 17 * boost, climb = 9 * Math.min(boost, 1.8); const want = new THREE.Vector3(); let yawT = -c.yaw * 1.55;
    if (this.auto) {
      const A = this.auto, dx = A.x - this.p.x, dz = A.z - this.p.z, d = Math.hypot(dx, dz), head = Math.atan2(-dx, -dz); let e = head - this.yaw; e = Math.atan2(Math.sin(e), Math.cos(e));
      const spd = Math.min(d * .55 + .6, d > 500 ? 68 : 40); let safe = 0; const ux = dx / (d || 1), uz = dz / (d || 1), look = Math.min(d, 60 + spd * 4.2);
      for (let s = 0; s <= look; s += 7) safe = Math.max(safe, this.top(this.p.x + ux * s, this.p.z + uz * s, this.p.y) + 12 - Math.max(0, s - 60) * .10);
      const arr = d < 120 ? A.y : Math.max(A.y, 58); const ty = Math.max(arr, d > 8 ? safe : A.y, this.top(A.x, A.z, A.y) + 3 > A.y && d < 40 ? this.top(A.x, A.z, A.y) + 4 : 0); want.y = THREE.MathUtils.clamp((ty - this.p.y) * .9, -16, 20);
      const blocked = this.top(this.p.x + ux * 26, this.p.z + uz * 26, this.p.y) > this.p.y - 2 && d > 26; const k = blocked ? .12 : Math.max(.15, 1 - Math.abs(e) * .55); want.x = ux * spd * k; want.z = uz * spd * k;
      if (d > 14) yawT = THREE.MathUtils.clamp(e * 2, -1.7, 1.7); else if (A.look != null) { let q = A.look - this.yaw; q = Math.atan2(Math.sin(q), Math.cos(q)); yawT = THREE.MathUtils.clamp(q * 1.7, -1.2, 1.2); if (d < 4 && Math.abs(q) < .05 && Math.abs(ty - this.p.y) < 2) { const f = this.auto; this.auto = null; this.onArrive?.(f); } }
      if (d < 5 && A.look == null && Math.abs(ty - this.p.y) < 2.5) { const f = this.auto; this.auto = null; this.onArrive?.(f); }
    } else { const s = Math.sin(this.yaw), k = Math.cos(this.yaw); want.set((-s * c.fwd + k * c.side) * max, c.up * climb, (-k * c.fwd - s * c.side) * max); }
    const a = 1 - Math.exp(-dt * (this.auto ? 1.7 : manual ? 2.1 : 1.6)); this.v.x += (want.x - this.v.x) * a; this.v.z += (want.z - this.v.z) * a; this.v.y += (want.y - this.v.y) * (1 - Math.exp(-dt * 3)); this.yawV += (yawT - this.yawV) * (1 - Math.exp(-dt * 5)); this.yaw += this.yawV * dt;
    this.move(dt);
    // gövde eğimi
    const s = Math.sin(this.yaw), k = Math.cos(this.yaw), vf = -s * this.v.x - k * this.v.z, vs = k * this.v.x - s * this.v.z; const tx = THREE.MathUtils.clamp(-vf / 60 - (want.x * -s + want.z * -k - vf) / 70, -.5, .5), tz = THREE.MathUtils.clamp(-vs / 45 - (want.x * k - want.z * s - vs) / 70 + this.yawV * .06, -.5, .5); this.tilt.x += (tx - this.tilt.x) * (1 - Math.exp(-dt * 5)); this.tilt.y += (tz - this.tilt.y) * (1 - Math.exp(-dt * 5));
    this.g.position.copy(this.p); this.g.position.y += Math.sin(t * 1.9) * .06 + Math.sin(t * 3.1) * .03; this.g.rotation.set(this.tilt.x, this.yaw, this.tilt.y + Math.sin(t * 2.3) * .008); this.gim.rotation.x = -this.tilt.x - .12; this.thr = Math.min(1, this.v.length() / 45 + Math.max(0, this.v.y) / 20);
    for (const r of this.rotors) r.material.uniforms.uS.value += dt * (34 + this.thr * 24) * r.userData.d; const bl = Math.sin(t * 6) > .2 ? 1 : .35; this.leds.forEach((l, i) => { l.material.opacity = i > 1 ? bl : .9; }); this.bump = Math.max(0, this.bump - dt * 2);
  }
  top(x, z, y) { const n = -z; let h = obstacle(x, n); const g = W.galataDeck?.(x, n); if (g != null && y > g) h = Math.max(h, g); return h; }
  move(dt) { // yumuşak çarpışma: duvara değince kayarak sekme
    const R = 1.7, p = this.p, m = W.meta.world; const nx = p.x + this.v.x * dt, nz = p.z + this.v.z * dt; let hit = 0; const f = (x, z) => { let h = -1; for (const [a, b] of [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R]]) h = Math.max(h, this.top(x + a, z + b, p.y)); return h; };
    const lift = 2.2; if (f(nx, p.z) < p.y - .9 + (Math.abs(this.v.x) < 3 ? .3 : 0)) p.x = nx; else { hit = Math.abs(this.v.x); this.v.x *= -.32; } if (f(p.x, nz) < p.y - .9) p.z = nz; else { hit = Math.max(hit, Math.abs(this.v.z)); this.v.z *= -.32; } if (hit > .5) this.v.y += lift * dt * 20;
    p.y += this.v.y * dt; const h = f(p.x, p.z) + 1.0; if (p.y < h) { p.y += Math.min(h - p.y, dt * 30 + .02); if (this.v.y < 0) { if (this.v.y < -5) hit = Math.max(hit, 6); this.v.y = 0; } } p.y = Math.min(p.y, 420); if (hit > 5 && this.bump <= 0) { this.bump = 1; this.onBump?.(hit); }
    p.x = THREE.MathUtils.clamp(p.x, m[0] + 420, m[1] - 380); p.z = THREE.MathUtils.clamp(p.z, -m[3] + 380, -m[2] - 420);
  }
  goTo(x, z, y, look = null, meta) { this.auto = { x, z, y, look, meta }; }
}
