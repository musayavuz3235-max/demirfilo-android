// Drone modeli: yumuşak gövde, kollar, motorlar, iniş ayakları ve gimbal kamera. İleri = -z.
import * as THREE from 'three';
import { U, COMMON } from './shaders.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);

class Mesh { // renk + (pürüz, metal, ışıma) taşıyan üçgen toplayıcı
  constructor() { this.P = []; this.C = []; this.M = []; this.I = []; }
  // kesitleri [x,y,z,yarıGenişlik,yarıYükseklik] süper elips olan boru
  sweep(s, c, m, e = 2.6, seg = 20) {
    const b = this.P.length / 3, f = t => Math.sign(t) * Math.abs(t) ** (2 / e);
    s.forEach((k, i) => { const a = s[Math.max(0, i - 1)], z = s[Math.min(s.length - 1, i + 1)], T = V(z[0] - a[0], z[1] - a[1], z[2] - a[2]).normalize(), S = V().crossVectors(T, Math.abs(T.y) > .95 ? V(0, 0, 1) : UP).normalize(), N = V().crossVectors(S, T); for (let j = 0; j <= seg; j++) { const q = j / seg * Math.PI * 2, u = f(Math.cos(q)) * k[3], w = f(Math.sin(q)) * k[4]; this.P.push(k[0] + S.x * u + N.x * w, k[1] + S.y * u + N.y * w, k[2] + S.z * u + N.z * w); this.C.push(...c); this.M.push(...m); } });
    for (let i = 0; i < s.length - 1; i++) for (let j = 0; j < seg; j++) { const p = b + i * (seg + 1) + j, q = p + seg + 1; this.I.push(p, p + 1, q, q, p + 1, q + 1); }
    for (const [i, d] of [[0, 1], [s.length - 1, 0]]) { const o = this.P.length / 3, k = s[i]; this.P.push(k[0], k[1], k[2]); this.C.push(...c); this.M.push(...m); const r = b + i * (seg + 1); for (let j = 0; j <= seg; j++) { this.P.push(...this.P.slice((r + j) * 3, (r + j) * 3 + 3)); this.C.push(...c); this.M.push(...m); } for (let j = 0; j < seg; j++) d ? this.I.push(o, o + 2 + j, o + 1 + j) : this.I.push(o, o + 1 + j, o + 2 + j); }
  }
  cyl(x, z, y0, y1, r0, r1, c, m, seg = 20) { this.sweep([[x, y0, z, r0, r0], [x, y1, z, r1, r1]], c, m, 2, seg); }
  box(x, y, z, w, h, d, c, m) { this.sweep([[x, y, z + d / 2, w / 2, h / 2], [x, y, z - d / 2, w / 2, h / 2]], c, m, 9, 24); }
  geo() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3)); g.setAttribute('aC', new THREE.Float32BufferAttribute(this.C, 3)); g.setAttribute('aM', new THREE.Float32BufferAttribute(this.M, 3)); g.setIndex(this.I); g.computeVertexNormals();
    const p = g.attributes.position, n = g.attributes.normal, seen = new Map(); // dikişteki normalleri eşitle
    for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 5e3)).join(); const a = seen.get(k); if (a === undefined) { seen.set(k, i); continue; } const N = V().fromBufferAttribute(n, i), O = V().fromBufferAttribute(n, a); if (N.dot(O) > .8) { N.add(O).normalize(); n.setXYZ(i, N.x, N.y, N.z); n.setXYZ(a, N.x, N.y, N.z); } }
    return g;
  }
}
export function droneMaterial(dbl) {
  return new THREE.ShaderMaterial({
    side: dbl ? THREE.DoubleSide : THREE.FrontSide, uniforms: { ...U, uIce: { value: 0 } },
    vertexShader: 'attribute vec3 aC,aM; varying vec3 vN,vW,vC,vM,vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vP=position; vN=mat3(modelMatrix)*normal; vC=aC; vM=aM; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `varying vec3 vN,vW,vC,vM,vP; uniform float uIce; ${COMMON}
void main(){ vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 v=normalize(cameraPosition-vW), a=vC; float ro=vM.x, me=vM.y;
  float fr=smoothstep(.55,.95,n.y)*smoothstep(.42,.62,texture2D(uNoise,vP.xz*.9).g+.15*texture2D(uNoise,vP.xz*3.1).b)*uIce; a=mix(a,vec3(.82,.86,.92),fr*(1.-me)); ro=mix(ro,.85,fr);
  float nv=max(dot(n,v),.001), sh=shadowAt(vW+n*.4,n); vec3 h=normalize(v+uSun); float nh=max(dot(n,h),0.), al=ro*ro, D=al*al/(3.14*pow(nh*nh*(al*al-1.)+1.,2.));
  vec3 F0=mix(vec3(.045),a,me), F=F0+(1.-F0)*pow(1.-nv,5.)*(1.-ro*.7);
  vec3 R=reflect(-v,n); vec3 env=R.y>0.?skyColor(R):mix(uHorizon,uGndAmb*1.3,smoothstep(0.,-.35,R.y)); env=mix(env,mix(uGndAmb,uSkyAmb,R.y*.5+.5),ro);
  float nl=max(dot(n,uSun),0.);
  vec3 c=a*(1.-me)*(mix(uGndAmb*1.25,uSkyAmb,n.y*.5+.5)+uSunCol*nl*sh)+env*F+uSunCol*sh*nl*min(D,14.)*F*.6;
  c+=a*vM.z*2.2; c+=a*uNight*.05; gl_FragColor=vec4(toScreen(c),1.); }`,
  });
}
export function droneModel() {
  const G = new Mesh(), W = [.085, .10, .12], K = [.028, .032, .038], A = [.95, .22, .03], MT = [.55, .57, .60], sh = [.30, .25, 0], dk = [.55, 0, 0], mt = [.28, 1, 0];
  G.sweep([[0, .02, -.80, .05, .03], [0, .035, -.77, .15, .075], [0, .05, -.66, .225, .115], [0, .07, -.44, .29, .15], [0, .085, -.10, .315, .165], [0, .08, .26, .285, .155], [0, .06, .55, .215, .12], [0, .045, .68, .14, .08], [0, .04, .71, .05, .03]], W, sh, 2.9, 32);
  G.sweep([[0, -.05, -.62, .17, .05], [0, -.065, -.40, .235, .085], [0, -.07, .20, .235, .095], [0, -.05, .56, .16, .06]], K, dk, 3.4, 26);
  G.sweep([[0, .205, .56, .10, .02], [0, .222, .45, .155, .042], [0, .232, .05, .175, .05], [0, .225, -.10, .15, .03]], K, [.38, 0, 0], 4, 24); // pil
  G.sweep([[0, .236, -.20, .012, .006], [0, .228, -.52, .012, .006]], A, [.3, 0, 0], 4, 8);
  for (let i = 0; i < 4; i++) G.box(-.06 + i * .04, .276, .30, .022, .012, .022, [.1, .95, .45], [.4, 0, 1]);
  for (const s of [-1, 1]) { G.cyl(s * .12, -.752, .02, .05, .03, .03, [.02, .02, .03], [.08, .3, 0], 12); G.box(s * .285, .05, .12, .05, .05, .20, K, dk); }
  G.box(0, .145, .715, .16, .018, .012, [1, .16, .06], [.4, 0, 1]);
  for (const a of [-1, 1]) for (const b of [-1, 1]) { // kollar: b=1 arka
    const x = a * 1.02, z = b * .98, y = .10; G.sweep([[a * .16, .03, b * .30, .105, .07], [a * .42, .055, b * .50, .078, .05], [a * .74, .075, b * .755, .058, .038], [x, .085, z, .062, .036]], W, sh, 2.6, 16);
    G.sweep([[a * .40, .092, b * .485, .012, .016], [a * .76, .102, b * .77, .012, .014]], A, sh, 4, 8);
    G.cyl(x, z, y - .09, y + .02, .085, .10, K, dk); G.cyl(x, z, y + .02, y + .125, .092, .088, MT, mt, 24); G.cyl(x, z, y + .06, y + .072, .096, .096, K, dk, 24); G.cyl(x, z, y + .125, y + .185, .03, .018, K, [.3, .6, 0], 12);
    G.sweep([[x, .03, z, .038, .038], [x * .985, -.20, z * .99, .026, .022], [x * .975, -.40, z * .985, .034, .034]], K, dk, 2, 12); G.sweep([[x * .975, -.405, z * .985 - .07, .02, .018], [x * .975, -.42, z * .985, .032, .022], [x * .975, -.405, z * .985 + .07, .02, .018]], K, [.8, 0, 0], 2.4, 10);
    G.box(x, .015, z + b * .085, .05, .03, .02, b < 0 ? [1, .10, .05] : [.05, 1, .3], [.4, 0, .8]);
  }
  const g = G.geo(), C = new Mesh(); // gimbal
  C.sweep([[0, .10, .02, .05, .05], [0, .02, .02, .045, .045]], K, dk, 2, 14); C.sweep([[0, 0, .14, .075, .07], [0, 0, .11, .10, .09], [0, 0, -.06, .105, .095], [0, 0, -.10, .08, .075]], [.10, .11, .12], [.3, .6, 0], 3.4, 22); C.sweep([[0, 0, -.09, .066, .066], [0, 0, -.135, .066, .066]], K, [.25, .5, 0], 2, 22); C.sweep([[0, 0, -.13, .052, .052], [0, 0, -.142, .034, .034], [0, 0, -.146, .006, .006]], [.015, .02, .05], [.05, .5, 0], 2, 20);
  for (const s of [-1, 1]) C.box(s * .125, .01, .02, .018, .05, .07, MT, mt);
  // pervane: burulmuş iki kanat
  const P = new Mesh(); for (const s of [0, Math.PI]) { const q = []; for (let i = 0; i <= 8; i++) { const t = i / 8, r = .03 + t * .58, w = .012 + .052 * Math.sin(Math.min(1, t * 1.25 + .12) * 2.3) * (1 - t * .25), d = (1 - t) * .05; q.push([r, w, d]); } const b = P.P.length / 3; for (const [r, w, d] of q) for (const k of [-1, 1]) { const x = r, z = k * w, y = k * d * .5; P.P.push(x * Math.cos(s) - z * Math.sin(s), y, x * Math.sin(s) + z * Math.cos(s)); P.C.push(...(r > .54 ? [.85, .30, .05] : K)); P.M.push(.4, 0, 0); } for (let i = 0; i < 8; i++) P.I.push(b + i * 2, b + i * 2 + 1, b + i * 2 + 2, b + i * 2 + 2, b + i * 2 + 1, b + i * 2 + 3); }
  return { body: g, gimbal: C.geo(), prop: P.geo() };
}
