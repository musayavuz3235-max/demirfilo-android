// Drone modeli, uçuş fiziği ve "şuraya uç" otomatik pilotu
import * as THREE from 'three';
import { droneMaterial, droneModel } from './dronemesh.js';
import { obstacle, surface, W } from './world.js';

export class Drone {
  constructor(scene) {
    this.p = new THREE.Vector3(60, 70, 760); this.v = new THREE.Vector3(); this.yaw = .5; this.yawV = 0; this.tilt = new THREE.Vector2(); this.auto = null; this.bump = 0; this.thr = 0;
    const g = this.g = new THREE.Group(); g.rotation.order = 'YXZ'; scene.add(g); const mt = this.mat = droneMaterial(), M = droneModel(); this.landed = false; this.spool = 1; this.wind = null;
    this.body = new THREE.Mesh(M.body, mt); g.add(this.body); this.gim = new THREE.Mesh(M.gimbal, mt); this.gim.position.set(0, -.13, -.66); g.add(this.gim); this.rotors = []; this.props = [];
    const pm = droneMaterial(true), bl = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uS: { value: 0 }, uA: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u; uniform float uS,uA; void main(){float r=length(u); if(r>1.) discard; float a=atan(u.y,u.x)+uS; float b=pow(abs(cos(a)),14.)*.34+pow(abs(cos(a+.6)),5.)*.12+.07; vec3 c=mix(vec3(.07,.08,.10),vec3(.95,.45,.15),smoothstep(.90,.94,r)*.8); gl_FragColor=vec4(c,uA*(b+smoothstep(.90,.94,r)*.12)*(1.-smoothstep(.95,1.,r))*smoothstep(.05,.14,r));}' });
    for (const [a, b] of [[1, 1], [1, -1], [-1, -1], [-1, 1]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 1.26).rotateX(-Math.PI / 2), bl.clone()); m.position.set(a * 1.02, .262, -b * .98); g.add(m); this.rotors.push(m); m.userData.d = a * b; const p = new THREE.Mesh(M.prop, pm); p.position.copy(m.position); g.add(p); this.props.push(p); }
    const glow = document.createElement('canvas'); glow.width = glow.height = 64; const q = glow.getContext('2d'), gr = q.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = gr; q.fillRect(0, 0, 64, 64); this.glowTex = new THREE.CanvasTexture(glow);
    this.leds = [[1, 1, 0xff4433], [-1, 1, 0xff4433], [1, -1, 0x44ff88], [-1, -1, 0x44ff88]].map(([a, b, c]) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTex, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); s.scale.setScalar(.26); s.position.set(a * 1.02, -.08, -b * .98); g.add(s); return s; });
    g.scale.setScalar(1.15);
  }
  spin(dt, k) { // pervaneler: yavaşken kanat, hızlıyken bulanık disk
    this.ph = (this.ph || 0) + dt * k * k * (34 + this.thr * 24); this.rotors.forEach((r, i) => { const d = r.userData.d, u = r.material.uniforms; u.uS.value = this.ph * d; u.uA.value = Math.max(0, k - .25) * 1.33; r.visible = k > .25; this.props[i].rotation.y = this.ph * d * 1.7; this.props[i].visible = k < .8; }); }
  park(p) { this.auto = null; this.v.set(0, 0, 0); this.p.set(p.x, p.y + 1, -p.n); this.landed = true; this.spool = 0; this.yawV = 0; this.tilt.set(0, 0); }
  /* c: {fwd, side, up, yaw} -1..1 ; camYaw: komutların yönü; boost: 1 veya 2.4 */
  step(dt, c, boost, t) {
    const manual = Math.abs(c.fwd) + Math.abs(c.side) + Math.abs(c.up) + Math.abs(c.yaw) > .06; if (this.auto && manual) { this.auto = null; this.onCancel?.(); }
    if (this.landed) { // yerde: kol yukarı ya da hedef verilince motorlar çalışır
      const go = c.up > .25 || this.auto; this.spool = Math.min(1, Math.max(0, this.spool + (go ? dt / 1.3 : -dt / .9))); this.v.set(0, 0, 0); this.thr = this.spool * .3; this.g.position.set(this.p.x, this.p.y - .50, this.p.z); this.g.rotation.set(0, this.yaw, 0); this.gim.rotation.x = -.05; this.spin(dt, this.spool); this.leds.forEach(l => { l.material.opacity = .25 + .3 * (Math.sin(t * 3) > 0); });
      if (this.spool >= 1) { this.landed = false; this.lift = .9; this.v.y = 2.5; this.onTake?.(); } return; }
    this.lift = Math.max(0, (this.lift || 0) - dt); this.spool = 1;
    const max = 17 * boost, climb = 9 * Math.min(boost, 1.8); const want = new THREE.Vector3(); let yawT = -c.yaw * 1.55;
    if (this.auto?.land && Math.hypot(this.auto.x - this.p.x, this.auto.z - this.p.z) < 1.6) { const A = this.auto; want.set((A.x - this.p.x) * 1.2, -Math.min(5, Math.max(1.1, (this.p.y - A.land.y) * .35)), (A.z - this.p.z) * 1.2); yawT = 0; }
    else if (this.auto) {
      const A = this.auto, dx = A.x - this.p.x, dz = A.z - this.p.z, d = Math.hypot(dx, dz), head = Math.atan2(-dx, -dz); let e = head - this.yaw; e = Math.atan2(Math.sin(e), Math.cos(e));
      const spd = Math.min(d * .55 + .6, d > 500 ? 68 : 40); let safe = 0; const ux = dx / (d || 1), uz = dz / (d || 1), look = Math.min(d, 60 + spd * 4.2);
      const vl = Math.hypot(this.v.x, this.v.z), vx = this.v.x / (vl || 1), vz = this.v.z / (vl || 1); // minare gibi ince engeller: yolun iki yanı ve savrulma yönü de taranır
      for (let s = 0; s <= look; s += 4) for (const o of [-6, 0, 6]) safe = Math.max(safe, this.top(this.p.x + ux * s - uz * o, this.p.z + uz * s + ux * o, this.p.y) + 12 - Math.max(0, s - 60) * .10);
      if (vl > 8 && d > 20) for (let s = 0; s <= vl * 2; s += 4) safe = Math.max(safe, this.top(this.p.x + vx * s, this.p.z + vz * s, this.p.y) + 9);
      const arr = d < 120 ? A.y : Math.max(A.y, 58); const ty = Math.max(arr, d > 8 ? safe : A.y, this.top(A.x, A.z, A.y) + 3 > A.y && d < 40 ? this.top(A.x, A.z, A.y) + 4 : 0); want.y = THREE.MathUtils.clamp((ty - this.p.y) * .9, -16, 20);
      let blocked = false; if (d > 26) for (let s = 10; s <= Math.min(d - 10, 26 + vl * .9); s += 4) for (const o of [-4, 0, 4]) if (this.top(this.p.x + ux * s - uz * o, this.p.z + uz * s + ux * o, this.p.y) > this.p.y - 2) blocked = true; const k = blocked ? .12 : Math.max(.15, 1 - Math.abs(e) * .55); want.x = ux * spd * k; want.z = uz * spd * k;
      if (d > 14) yawT = THREE.MathUtils.clamp(e * 2, -1.7, 1.7); else if (A.look != null) { let q = A.look - this.yaw; q = Math.atan2(Math.sin(q), Math.cos(q)); yawT = THREE.MathUtils.clamp(q * 1.7, -1.2, 1.2); if (d < 4 && Math.abs(q) < .05 && Math.abs(ty - this.p.y) < 2) { const f = this.auto; this.auto = null; this.onArrive?.(f); } }
      if (d < 5 && !A.land && A.look == null && Math.abs(ty - this.p.y) < 2.5) { const f = this.auto; this.auto = null; this.onArrive?.(f); }
    } else { const s = Math.sin(this.yaw), k = Math.cos(this.yaw); want.set((-s * c.fwd + k * c.side) * max, c.up * climb, (-k * c.fwd - s * c.side) * max); }
    if (this.wind && !this.auto) { const w = this.wind; want.x += w.x * .10; want.z += w.z * .10; this.v.x += w.x * dt * .30 * Math.sin(t * 1.3); this.v.z += w.z * dt * .30 * Math.sin(t * 1.1 + 1); }
    if (this.lift > 0) want.y = Math.max(want.y, 5);
    const a = 1 - Math.exp(-dt * (this.auto ? 1.7 : manual ? 2.1 : 1.6)); this.v.x += (want.x - this.v.x) * a; this.v.z += (want.z - this.v.z) * a; this.v.y += (want.y - this.v.y) * (1 - Math.exp(-dt * 3)); this.yawV += (yawT - this.yawV) * (1 - Math.exp(-dt * 5)); this.yaw += this.yawV * dt;
    this.move(dt);
    // gövde eğimi
    const s = Math.sin(this.yaw), k = Math.cos(this.yaw), vf = -s * this.v.x - k * this.v.z, vs = k * this.v.x - s * this.v.z; const tx = THREE.MathUtils.clamp(-vf / 60 - (want.x * -s + want.z * -k - vf) / 70, -.5, .5), tz = THREE.MathUtils.clamp(-vs / 45 - (want.x * k - want.z * s - vs) / 70 + this.yawV * .06, -.5, .5); this.tilt.x += (tx - this.tilt.x) * (1 - Math.exp(-dt * 5)); this.tilt.y += (tz - this.tilt.y) * (1 - Math.exp(-dt * 5));
    this.g.position.copy(this.p); this.g.position.y += Math.sin(t * 1.9) * .06 + Math.sin(t * 3.1) * .03; { let wx = 0, wz = 0; if (this.wind) { const w = this.wind; wx = (-s * w.x - k * w.z) * .010; wz = (k * w.x - s * w.z) * .010; } this.g.rotation.set(this.tilt.x + wx + Math.sin(t * 2.7) * .006, this.yaw, this.tilt.y + wz + Math.sin(t * 2.3) * .010); } this.gim.rotation.x = -this.tilt.x - .12; this.thr = Math.min(1, this.v.length() / 45 + Math.max(0, this.v.y) / 20);
    this.spin(dt, 1); const bl = Math.sin(t * 6) > .2 ? 1 : .35; this.leds.forEach((l, i) => { l.material.opacity = i > 1 ? bl : .9; }); this.bump = Math.max(0, this.bump - dt * 2);
  }
  top(x, z, y) { const n = -z; let h = obstacle(x, n); if (this.pad) h = Math.max(h, this.pad(x, n)); const g = W.galataDeck?.(x, n); if (g != null && y > g) h = Math.max(h, g); return h; }
  move(dt) { // yumuşak çarpışma: duvara değince kayarak sekme
    const R = 1.7, p = this.p, m = W.meta.world; const nx = p.x + this.v.x * dt, nz = p.z + this.v.z * dt; let hit = 0; const f = (x, z) => { let h = -1; for (const [a, b] of [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R]]) h = Math.max(h, this.top(x + a, z + b, p.y)); return h; };
    const lift = 2.2; if (f(nx, p.z) < p.y - .9 + (Math.abs(this.v.x) < 3 ? .3 : 0)) p.x = nx; else { hit = Math.abs(this.v.x); this.v.x *= -.32; } if (f(p.x, nz) < p.y - .9) p.z = nz; else { hit = Math.max(hit, Math.abs(this.v.z)); this.v.z *= -.32; } if (hit > .5) this.v.y += lift * dt * 20;
    p.y += this.v.y * dt; const h = f(p.x, p.z) + 1.0; if (p.y < h) { p.y += Math.min(h - p.y, dt * 30 + .02); if (this.v.y < 0) { if (this.v.y > -5 && Math.hypot(this.v.x, this.v.z) < 3.5 && !(this.lift > 0) && this.canLand?.(p.x, -p.z)) { this.landed = true; this.auto = null; this.spool = 1; this.v.set(0, 0, 0); this.yawV = 0; this.tilt.set(0, 0); this.onLand?.(); return; } if (this.v.y < -5) hit = Math.max(hit, 6); this.v.y = 0; } } p.y = Math.min(p.y, 420); if (hit > 5 && this.bump <= 0) { this.bump = 1; this.onBump?.(hit); }
    p.x = THREE.MathUtils.clamp(p.x, m[0] + 420, m[1] - 380); p.z = THREE.MathUtils.clamp(p.z, -m[3] + 380, -m[2] - 420);
  }
  goTo(x, z, y, look = null, meta, land = null) { this.auto = { x, z, y, look, meta, land }; }
}
