// Görüntü katmanı: güneş gölgesi, su yansıması, köşe gölgelenmesi (AO), ışık parlaması ve renk ayarı.
import * as THREE from 'three';
import { U } from './shaders.js';
import { W, shore } from './world.js';

const VS = 'varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,0.,1.);}';
const pass = (fs, un) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: un, depthTest: false, depthWrite: false });
const R0 = 430; // gölge haritasının yarı genişliği (m)

export class FX {
  constructor(r, q, twig) {
    this.r = r; this.q = q; this.on = !!q.post; this.ao = !!q.ao; this.v2 = new THREE.Vector2();
    this.cam2 = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.qs = new THREE.Scene(); this.qs.add(this.quad);
    /* gölge */
    if (q.shadow) {
      const n = q.shadow, d = new THREE.DepthTexture(n, n, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter;
      this.sh = new THREE.WebGLRenderTarget(n, n, { depthTexture: d, generateMipmaps: false }); this.sc = new THREE.OrthographicCamera(-R0, R0, R0, -R0, 10, 2400); this.sn = n; this.sf = new THREE.Vector3(1e9, 0, 0); this.ss = new THREE.Vector3();
      this.dm = new THREE.ShaderMaterial({ side: THREE.DoubleSide, colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1.6, polygonOffsetUnits: 4, vertexShader: 'void main(){ vec4 w=vec4(position,1.);\n#ifdef USE_INSTANCING\nw=instanceMatrix*w;\n#endif\ngl_Position=projectionMatrix*viewMatrix*modelMatrix*w; }', fragmentShader: 'void main(){gl_FragColor=vec4(1.);}' });
      this.tm = new THREE.ShaderMaterial({ side: THREE.DoubleSide, colorWrite: false, uniforms: { uTwig: { value: twig } }, vertexShader: 'varying vec2 vT; void main(){vT=uv; vec4 w=vec4(position,1.);\n#ifdef USE_INSTANCING\nw=instanceMatrix*w;\n#endif\ngl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: 'uniform sampler2D uTwig; varying vec2 vT; void main(){ if(vT.x>-.5&&texture2D(uTwig,vT).a<.35) discard; gl_FragColor=vec4(1.); }' });
      U.uShadow.value = d;
    }
    /* su yansıması */
    if (q.refl) { this.rc = new THREE.PerspectiveCamera(); this.rt = new THREE.WebGLRenderTarget(4, 4, { generateMipmaps: false }); U.uRefl.value = this.rt.texture; }
    if (!this.on) return;
    const rt = o => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false, generateMipmaps: false, ...o });
    this.main = rt({ depthBuffer: true, samples: q.msaa, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
    this.b = [rt(), rt(), rt(), rt()]; this.aoT = [rt(), rt()];
    const S = 'uniform sampler2D t; uniform vec2 px; varying vec2 u; ';
    this.mB = pass(S + 'uniform float night; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.)*px; c+=texture2D(t,u+o).rgb; } c*=.25; float l=max(c.r,max(c.g,c.b)); float s=l-min(c.r,min(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.93-s*.45-night*.24,1.06-s*.35-night*.20,l),1.); }', { night: U.uNight, t: { value: null }, px: { value: new THREE.Vector2() } });
    this.mG = pass(S + 'void main(){ vec3 c=texture2D(t,u).rgb*.227; c+=(texture2D(t,u+px*1.385).rgb+texture2D(t,u-px*1.385).rgb)*.316; c+=(texture2D(t,u+px*3.231).rgb+texture2D(t,u-px*3.231).rgb)*.0703; gl_FragColor=vec4(c,1.); }', { t: { value: null }, px: { value: new THREE.Vector2() } });
    const DEP = 'uniform sampler2D dT; uniform vec2 nf; float zv(vec2 p){ float z=texture2D(dT,p).r; return nf.x*nf.y/(nf.y-z*(nf.y-nf.x)); }';
    this.mA = pass(`precision highp float; ${DEP} uniform vec2 tn,px; varying vec2 u;
vec3 P(vec2 p){ float z=zv(p); return vec3((p*2.-1.)*tn*z,-z); }
void main(){ vec3 p=P(u); float z=-p.z; if(z>900.){ gl_FragColor=vec4(1.); return; }
  vec3 a=P(u+vec2(px.x,0.))-p, a2=p-P(u-vec2(px.x,0.)), b=P(u+vec2(0.,px.y))-p, b2=p-P(u-vec2(0.,px.y));
  vec3 n=normalize(cross(abs(a.z)<abs(a2.z)?a:a2,abs(b.z)<abs(b2.z)?b:b2));
  float R=clamp(z*.05,.5,5.), rs=R/(z*tn.y)*.5; float ph=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283, o=0.;
  for(int i=0;i<10;i++){ float k=(float(i)+.5)/10., g=ph+float(i)*2.4; vec3 v=P(u+vec2(cos(g)*tn.y/tn.x,sin(g))*rs*sqrt(k))-p; float l=length(v); o+=max(dot(v,n)/max(l,.001)-.12,0.)*(1.-smoothstep(R*.6,R*1.6,l)); }
  float ao=1.-o/10.*1.9; gl_FragColor=vec4(mix(clamp(ao,.25,1.),1.,smoothstep(350.,900.,z))); }`, { dT: { value: this.main.depthTexture }, nf: { value: new THREE.Vector2() }, tn: { value: new THREE.Vector2() }, px: { value: new THREE.Vector2() } });
    this.mAb = pass(S + 'void main(){ float c=0.; for(int x=0;x<4;x++) for(int y=0;y<4;y++) c+=texture2D(t,u+(vec2(float(x),float(y))-1.5)*px).r; gl_FragColor=vec4(c/16.); }', { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.mC = pass(`uniform sampler2D t,b0,b1,aT; uniform float ao,night,asp,lens,tm; varying vec2 u;
float h(vec2 p){ p=fract(p*vec2(.1031,.1130)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
void main(){ vec2 p=u; float wet=0.;
  if(lens>0.){ for(int k=0;k<2;k++){ float s=k==0?5.:9.; vec2 g=vec2(u.x*asp,u.y)*s, c=floor(g); float r=h(c+float(k)*17.), l=fract(tm*.05+r); if(r>.62){ vec2 o=fract(g)-.5-(vec2(h(c+3.),h(c+5.))-.5)*.5; float R=.05+.13*h(c+9.), d=length(o); float m=smoothstep(R,R*.55,d)*smoothstep(0.,.06,l)*(1.-smoothstep(.55,1.,l))*lens; p-=o*m*.22; wet+=m; } } }
  vec3 c=texture2D(t,p).rgb; if(ao>0.) c*=mix(1.,texture2D(aT,p).r,ao);
  vec3 bl=texture2D(b0,p).rgb*.55+texture2D(b1,p).rgb*.75; c+=bl*mix(.24,1.05,night)*(1.-c*.6);
  c=pow(c*1.04,vec3(.94)); c=mix(c,c*c*(3.-2.*c),.36); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.20); c*=mix(vec3(.965,.99,1.05),vec3(1.035,1.,.955),smoothstep(.15,.85,l));
  vec2 v=(u-.5)*vec2(1.,.9); c*=1.-dot(v,v)*.55; c+=wet*.03; c+=(h(gl_FragCoord.xy+fract(tm)*61.)-.5)*.014; gl_FragColor=vec4(c,1.); }`,
    { t: { value: this.main.texture }, b0: { value: this.b[1].texture }, b1: { value: this.b[3].texture }, aT: { value: this.aoT[1].texture }, ao: { value: 0 }, night: U.uNight, asp: { value: 1 }, lens: { value: 0 }, tm: U.uTime });
  }
  size() {
    this.r.getDrawingBufferSize(this.v2); const w = this.v2.x, h = this.v2.y; if (w === this.w && h === this.h) return; this.w = w; this.h = h; const d = k => [Math.max(2, w / k | 0), Math.max(2, h / k | 0)];
    if (this.rt) this.rt.setSize(...d(this.q.refl)); if (!this.main) return; this.main.setSize(w, h); this.b[0].setSize(...d(4)); this.b[1].setSize(...d(4)); this.b[2].setSize(...d(12)); this.b[3].setSize(...d(12)); for (const t of this.aoT) t.setSize(...d(2)); this.mC.uniforms.asp.value = w / h;
  }
  blit(m, to) { this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.qs, this.cam2); }
  // Şehir durağan: gölge haritası yalnızca odak ya da güneş yer değiştirince çizilir
  shadow(scene, f, height) {
    if (!this.sh) return; const s = U.uSun.value; if (Math.hypot(f.x - this.sf.x, f.z - this.sf.z) < 45 && s.distanceToSquared(this.ss) < 2e-5 && !this.dirty) return; this.dirty = false;
    const c = this.sc; this.sf.copy(f); this.ss.copy(s); const px = 2 * R0 / this.sn; c.position.copy(s).multiplyScalar(1100).add(f); c.up.set(0, 1, 0); c.lookAt(f); c.updateMatrixWorld();
    const o = new THREE.Vector3(0, 0, 0).applyMatrix4(c.matrixWorldInverse.copy(c.matrixWorld).invert()), dx = o.x - Math.round(o.x / px) * px, dy = o.y - Math.round(o.y / px) * px; c.position.add(new THREE.Vector3(dx, dy, 0).applyQuaternion(c.quaternion)); c.updateMatrixWorld();
    const r = this.r, ac = r.autoClear; r.setRenderTarget(this.sh); r.autoClear = false; r.clear(); c.layers.set(1); scene.overrideMaterial = this.dm; r.render(scene, c); c.layers.set(2); scene.overrideMaterial = this.tm; r.render(scene, c); scene.overrideMaterial = null; r.autoClear = ac; r.setRenderTarget(null);
    U.uShM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse); U.uShC.value.set(f.x, f.z, R0 * .72, 1 / this.sn);
  }
  reflect(scene, c) {
    if (!this.rt) return; const p = c.position; let near = p.y < 320; if (near) { let m = 1e9; for (let i = 0; i < 8; i++) for (const d of [0, 250, 600]) m = Math.min(m, shore(p.x + Math.cos(i * .785) * d, -p.z + Math.sin(i * .785) * d)); near = m < 2; } U.uReflK.value = near ? 1 : 0; if (!near) return;
    const v = this.rc, d = new THREE.Vector3(0, 0, -1).applyQuaternion(c.quaternion), up = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quaternion); v.position.set(p.x, -p.y, p.z); v.up.set(up.x, -up.y, up.z); v.lookAt(p.x + d.x, -p.y - d.y, p.z + d.z); v.updateMatrixWorld(); v.projectionMatrix.copy(c.projectionMatrix); v.projectionMatrixInverse.copy(c.projectionMatrixInverse); v.layers.set(3);
    U.uReM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse.copy(v.matrixWorld).invert());
    const keep = W.chunks.map(m => { const s = m.geometry.boundingSphere, k = [m.visible, m.geometry.drawRange.count]; m.visible = m.visible && s.center.distanceTo(p) - s.radius < 2600; m.geometry.setDrawRange(0, Math.min(k[1], m.userData.mid)); return k; });
    const r = this.r, a = r.getClearAlpha(); r.setRenderTarget(this.rt); r.setClearAlpha(0); r.clear(); r.render(scene, v); r.setClearAlpha(a); r.setRenderTarget(null); W.chunks.forEach((m, i) => { m.visible = keep[i][0]; m.geometry.setDrawRange(0, keep[i][1]); });
  }
  render(scene, c, focus, lens = 0) {
    this.size(); this.shadow(scene, focus); this.reflect(scene, c); const r = this.r; if (!this.on) { r.setRenderTarget(null); r.render(scene, c); return; }
    r.setRenderTarget(this.main); r.render(scene, c); const { w, h } = this, C = this.mC.uniforms;
    if (this.ao) { const A = this.mA.uniforms, t = Math.tan(c.fov * Math.PI / 360); A.nf.value.set(c.near, c.far); A.tn.value.set(t * c.aspect, t); A.px.value.set(1 / w, 1 / h); this.blit(this.mA, this.aoT[0]); this.mAb.uniforms.t.value = this.aoT[0].texture; this.mAb.uniforms.px.value.set(2 / w, 2 / h); this.blit(this.mAb, this.aoT[1]); } C.ao.value = this.ao ? .9 : 0;
    this.mB.uniforms.t.value = this.main.texture; this.mB.uniforms.px.value.set(1 / w, 1 / h); this.blit(this.mB, this.b[0]);
    const g = (s, d, x, y) => { this.mG.uniforms.t.value = s.texture; this.mG.uniforms.px.value.set(x, y); this.blit(this.mG, d); }, b = this.b; g(b[0], b[2], 12 / w, 0); g(b[2], b[3], 0, 12 / h); g(b[3], b[2], 18 / w, 0); g(b[2], b[3], 0, 18 / h); // geniş hale
    const x = this.b0x ||= new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }); if (x.width !== b[0].width || x.height !== b[0].height) x.setSize(b[0].width, b[0].height); g(b[0], x, 4 / w, 0); g(x, b[1], 0, 4 / h);
    C.lens.value = lens; this.blit(this.mC, null);
  }
}
