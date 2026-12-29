// Bütün dünyayı çizen ortak gölgelendiriciler. Işık, kar, sis ve gece aydınlatması tek yerde.
import * as THREE from 'three';

export const U = {
  uTex: { value: null }, uNoise: { value: null },
  uSun: { value: new THREE.Vector3(-0.38, 0.5, 0.78).normalize() },
  uSunCol: { value: new THREE.Color() }, uSkyAmb: { value: new THREE.Color() }, uGndAmb: { value: new THREE.Color() },
  uHorizon: { value: new THREE.Color() }, uZenith: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() },
  uFogK: { value: 1 / 3000 }, uNight: { value: 0 }, uTime: { value: 0 }, uSnowAmt: { value: 1 },
  uShadow: { value: null }, uShM: { value: new THREE.Matrix4() }, uShC: { value: new THREE.Vector4(0, 0, 0, 0) }, uRefl: { value: null }, uReM: { value: new THREE.Matrix4() }, uReflK: { value: 0 },
  uBounds: { value: new THREE.Vector4(-2688, 6016, -4992, 2560) }, // x0,x1,z0,z1
};

export const COMMON = /* glsl */`
uniform sampler2D uNoise; uniform vec3 uSun,uSunCol,uSkyAmb,uGndAmb,uHorizon,uZenith,uGlow;
uniform float uFogK,uNight,uTime,uSnowAmt; uniform vec4 uBounds;
vec3 skyColor(vec3 d){
  float h=clamp(d.y,0.,1.);
  vec3 c=mix(uHorizon,uZenith,pow(h,.55));
  float s=max(dot(normalize(vec3(d.x,max(d.y,.0),d.z)),uSun),0.);
  return c+uGlow*(pow(s,5.)*.35+pow(s,40.)*.45);
}
vec3 lin(vec3 c){return c*c*(c*.305+.695);}
vec3 toScreen(vec3 c){
  c=max(c,0.); c=c*(1.+c*.12)/(1.+c*.42);           // yumuşak parlaklık sınırı
  return pow(c,vec3(1./2.2));
}
vec3 fogged(vec3 c,vec3 wp){
  vec3 v=wp-cameraPosition; float d=length(v); v/=max(d,.001);
  float f=1.-exp(-pow(d*uFogK,1.3));
  float e=min(min(wp.x-uBounds.x,uBounds.y-wp.x),min(wp.z-uBounds.z,uBounds.w-wp.z));
  f=max(f,1.-smoothstep(40.,950.,e));               // dünyanın kenarı kar sisine karışır
  return mix(c,skyColor(vec3(v.x,max(v.y,.0)*.6,v.z)),f);
}
precision highp sampler2DShadow;
uniform sampler2DShadow uShadow; uniform mat4 uShM; uniform vec4 uShC;
float shadowAt(vec3 wp,vec3 n){                      // 1 = güneş, 0 = gölge
  if(uShC.z<1.) return 1.;
  float e=smoothstep(uShC.z*.8,uShC.z,length(wp.xz-uShC.xy)); if(e>=1.) return 1.;
  vec3 s=(uShM*vec4(wp+n*.55,1.)).xyz; float k=uShC.w*1.1;
  float r=texture(uShadow,s+vec3(-k,-k*.4,0.))+texture(uShadow,s+vec3(k*.4,-k,0.))+texture(uShadow,s+vec3(k,k*.4,0.))+texture(uShadow,s+vec3(-k*.4,k,0.));
  return mix(r*.25,1.,e);
}
vec3 lightAt(vec3 n,vec3 wp){
  float d=dot(n,uSun);
  return mix(uGndAmb,uSkyAmb,n.y*.5+.5)+uSunCol*max(d*.92+.08,0.)*(d>-.08?shadowAt(wp,n):0.);
}
`;

const worldVert = /* glsl */`
attribute vec4 aCol; varying vec3 vN,vW,vC; varying vec2 vUv; varying float vL;
#ifdef USE_INSTANCING_COLOR
varying vec3 vTint;
#endif
#ifdef BIRD
attribute float aPhase; uniform float uTime;
#endif
void main(){
  vec3 p=position; vec3 n=normal;
  #ifdef BIRD
    float w=sin(uTime*7.+aPhase*6.28)*smoothstep(-.3,.6,sin(uTime*.5+aPhase*40.));
    p.y+=abs(p.x)*w*.75; p.x*=1.-abs(w)*.18;
  #endif
  vec4 wp=vec4(p,1.);
  #ifdef USE_INSTANCING
    wp=instanceMatrix*wp; n=mat3(instanceMatrix)*n;
  #endif
  wp=modelMatrix*wp; vN=mat3(modelMatrix)*n; vW=wp.xyz; vUv=uv; vC=aCol.rgb; vL=floor(aCol.a*255.+.5);
  #ifdef USE_INSTANCING_COLOR
    vTint=instanceColor;
  #endif
  gl_Position=projectionMatrix*viewMatrix*wp;
}`;

const worldFrag = /* glsl */`
precision highp sampler2DArray;
uniform sampler2DArray uTex; uniform float uFlood,uBase,uNoSnow; uniform vec3 uEmis;
varying vec3 vN,vW,vC; varying vec2 vUv; varying float vL;
#ifdef USE_INSTANCING_COLOR
varying vec3 vTint;
#endif
${COMMON}
float hash(vec2 p){p=fract(p*vec2(.1031,.1130)+.17);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
void main(){
  vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n;
  vec2 dx=dFdx(vUv),dy=dFdy(vUv);
  float L=floor(vL+.5); vec3 tint=lin(vC); bool deck=L==100.; if(deck) L=15.;
  #ifdef USE_INSTANCING_COLOR
    if(L>199.){tint*=vTint;L=0.;}
  #endif
  bool apt=L>.5&&L<3.5;
  if(apt&&vUv.y<.5) L=6.;
  vec4 t=textureGrad(uTex,vec3(vUv,L),dx,dy);
  vec3 tx=lin(t.rgb);
  float win=t.a>.02?t.a:0.;
  if(L==0.||L>6.5&&L<9.5||L==11.||L>12.5) win=0.;
  vec3 V=normalize(cameraPosition-vW);
  vec3 alb=mix(tint*tx*1.12,tx,win);
  // kar: yukarı bakan yüzeylerde birikir
  float n1=texture2D(uNoise,vW.xz*.021).r, n2=texture2D(uNoise,vW.xz*.13+vW.y*.05).g;
  float n3=texture2D(uNoise,vW.xz*.6+vW.y*.2).b; float up=n.y+(n1-.5)*.30+(n2-.5)*.26+(n3-.5)*.20+(L==9.?(t.g-.72)*.45:0.);
  float lo=L==8.?.52:L==9.?.66:.46, hi=L==8.?.90:L==9.?.98:.74;
  float snow=smoothstep(lo,hi,up)*uSnowAmt*(1.-uNoSnow);
  if(deck){ float e=abs(vUv.y-.5); snow*=smoothstep(.40,.47,e+(n2-.5)*.10); alb=tint*tx*2.2; float ln=step(abs(abs(e)-.20),.004)*step(.5,fract(vUv.x*.6))+step(e,.005); alb=mix(alb,vec3(.7),ln*.7); }
  float dust=deck?0.:smoothstep(.62,.9,n2+n1*.35)*.09*uSnowAmt*(1.-uNoSnow)*step(-.2,n.y);
  snow=max(snow,dust*(1.-win));
  vec3 sc=vec3(.80,.845,.90)*(.86+.14*n1+.12*n2); if(L==9.) sc*=.86+.14*t.g;
  alb=mix(alb,sc,snow);
  vec3 li=lightAt(n,vW);
  vec3 c=alb*li;
  // cam yansıması ve gece ışıkları
  if(win>0.){
    float fr=pow(1.-max(dot(n,V),0.),3.);
    c+=win*skyColor(reflect(-V,n))*(.10+.5*fr)*(1.-uNight*.8);
    c+=win*uSunCol*pow(max(dot(reflect(-V,n),uSun),0.),90.)*2.2*shadowAt(vW,n);
    vec2 cell=floor(vUv*vec2(2.,2.))+floor(vC.xy*97.)+floor(vec2(vW.x,vW.z)*.02);
    float lit=step(L==6.?.25:.58,hash(cell));
    vec3 wc=mix(vec3(1.,.62,.26),vec3(1.,.80,.52),hash(cell+7.3));
    c+=win*lit*wc*uNight*(L==6.?1.25:.85)*(1.-snow);
  }
  // tarihi yapıların gece projektör aydınlatması
  if(uFlood>0.){
    float h=max(vW.y-uBase,0.);
    float g=(.16+.95*exp(-h/17.))*(1.-.55*abs(n.y))*(.72+.28*dot(n.xz,vec2(.6,.8)));
    c+=alb*vec3(1.,.64,.32)*uFlood*uNight*g*.95;
  }
  c+=uEmis*tint;
  gl_FragColor=vec4(toScreen(fogged(c,vW)),1.);
}`;

export function worldMaterial(o = {}) {
  const m = new THREE.ShaderMaterial({
    vertexShader: worldVert, fragmentShader: worldFrag, side: o.side ?? THREE.FrontSide, defines: o.defines ?? {},
    uniforms: { ...U, uFlood: { value: o.flood ?? 0 }, uBase: { value: o.base ?? 0 }, uNoSnow: { value: o.noSnow ?? 0 }, uEmis: { value: new THREE.Vector3(...(o.emis ?? [0, 0, 0])) } },
  });
  return m;
}

export function groundMaterial(core, far, coast, coreRect, world) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uCore: { value: core }, uFar: { value: far }, uCoast: { value: coast }, uCR: { value: coreRect }, uWR: { value: world }, uDrone: { value: new THREE.Vector4(0, 0, 0, 0) } },
    vertexShader: `varying vec3 vN,vW; void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader: /* glsl */`
precision highp sampler2DArray;
uniform sampler2DArray uTex; uniform sampler2D uCore,uFar,uCoast; uniform vec4 uCR,uWR,uDrone; varying vec3 vN,vW;
${COMMON}
void main(){
  vec2 w=vec2((vW.x-uWR.x)/uWR.z,(-vW.z-uWR.y)/uWR.w);
  if(texture2D(uCoast,w).r<.502) discard;
  vec2 cu=vec2((vW.x-uCR.x)/uCR.z,(-vW.z-uCR.y)/uCR.z);
  vec3 g=texture2D(uFar,w).rgb;
  vec2 b=min(cu,1.-cu); float inC=smoothstep(.0,.02,min(b.x,b.y));
  if(inC>0.) g=mix(g,texture2D(uCore,vec2(cu.x,1.-cu.y)).rgb,inC);
  float d=length(vW-cameraPosition), near=1.-smoothstep(60.,420.,d);
  float n1=texture2D(uNoise,vW.xz*.011).r,n2=texture2D(uNoise,vW.xz*.07).g,n3=texture2D(uNoise,vW.xz*.45).b;
  vec3 pv=lin(texture(uTex,vec3(vW.xz*.16,15.)).rgb);
  float clr=g.r, urb=g.g;
  float n4=texture2D(uNoise,vW.xz*1.7).a, nr=mix(.5,n3,.35+.65*near), k=n1*.30+n2*.42+nr*.28+(n4-.5)*.18*near;
  vec3 hard=mix(vec3(.30,.295,.285),vec3(.085,.09,.10),smoothstep(.55,.86,clr))*mix(vec3(1.),pv*1.9,near*.85);
  vec3 soil=vec3(.17,.145,.105);
  vec3 base=mix(soil,hard,smoothstep(.25,.6,urb));
  vec3 snow=vec3(.80,.845,.90)*(.86+.12*n1+.06*n2+(.10*n3+.05*n4-.05)*near);
  float cov=smoothstep(-.13,.13,k*.86+.13-clr);
  cov=max(cov,.07);
  vec3 slush=mix(snow,vec3(.47,.49,.515)*(.8+.4*n3),smoothstep(.16,.62,clr)*.72);   // çiğnenmiş kar
  vec3 a=mix(base,slush,clamp(cov,0.,1.)*uSnowAmt);
  vec3 n=normalize(vN+vec3((n3-.5)*.42+(n4-.5)*.30,0.,(n2-.5)*.30+(n4-n3)*.36)*near);
  float sh=g.b; float ds=length(vW.xz-uDrone.xy); sh*=1.-uDrone.w*.5*(1.-smoothstep(uDrone.z*.35,uDrone.z,ds));
  vec3 c=a*lightAt(n,vW)*mix(.62,1.,sh);
  float gl=pow(max(dot(reflect(normalize(vW-cameraPosition),n),uSun),0.),24.); c+=uSunCol*gl*.22*cov*near*step(.62,n4);   // kar pırıltısı
  c*=mix(vec3(.86,.92,1.06),vec3(1.),sh);
  // gece sokak lambaları: yolların sıcak ışıltısı
  float lamp=smoothstep(.35,.8,g.r)*(.45+.55*smoothstep(.45,.75,n1*.6+n2*.4));
  c+=a*vec3(1.,.60,.27)*uNight*lamp*.9+a*vec3(1.,.62,.32)*uNight*.10*urb;
  gl_FragColor=vec4(toScreen(fogged(c,vW)),1.);
}`,
  });
}

export function waterMaterial(coast, world) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uCoast: { value: coast }, uWR: { value: world } },
    vertexShader: `varying vec3 vW; void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: /* glsl */`
uniform sampler2D uCoast,uRefl; uniform mat4 uReM; uniform float uReflK; uniform vec4 uWR; varying vec3 vW;
${COMMON}
void main(){
  vec3 V=cameraPosition-vW; float d=length(V); V/=d;
  vec2 p=vW.xz; float t=uTime;
  vec3 a=texture2D(uNoise,p*.0085+vec2(t*.006,t*.004)).rgb, b=texture2D(uNoise,p*.037-vec2(t*.012,-t*.008)).gba, e=texture2D(uNoise,p*.145+vec2(-t*.034,t*.024)).bar;
  float k=1./(1.+d*.0045), k2=1./(1.+d*.0012);
  vec2 nn=(a.xy-.5)*.16*k2+(b.xy-.5)*.42*k2+(e.xy-.5)*.55*k;
  vec3 n=normalize(vec3(nn.x,1.,nn.y));
  float fr=.03+.97*pow(1.-max(dot(n,V),0.),5.);
  vec3 R=reflect(-V,n); R.y=abs(R.y);
  vec3 deep=mix(vec3(.018,.070,.088),vec3(.006,.012,.022),uNight);
  vec3 scat=mix(vec3(.030,.095,.108),vec3(.005,.010,.018),uNight)*(.55+.9*b.x*a.x+.35*(e.x-.5)*k);
  vec3 c=deep*.9+scat;
  vec3 rf=skyColor(R)*.90;
  if(uReflK>.5){ vec4 q=uReM*vec4(vW,1.); vec2 ru=q.xy/q.w+nn*vec2(.10,.32)*k2; vec4 r=texture2D(uRefl,clamp(ru,.002,.998)); rf=mix(rf,lin(r.rgb)*1.05,r.a*.92); fr=min(1.,fr+r.a*.10); }
  c=mix(c,rf,fr*.92);
  float s=pow(max(dot(R,uSun),0.),70.); c+=uSunCol*s*.7;
  float sd=texture2D(uCoast,vec2((vW.x-uWR.x)/uWR.z,(-vW.z-uWR.y)/uWR.w)).r;
  float sh=smoothstep(.36,.50,sd);
  float foam=smoothstep(.62,.82,e.x*.6+b.y*.4+sh*.20)*sh*.5+smoothstep(.70,.80,e.x*.55+b.z*.45)*smoothstep(.52,.7,a.x)*.42*k2;
  c=mix(c,vec3(.72,.78,.82)*(uSkyAmb*1.1+.02),foam);
  c+=vec3(1.,.58,.25)*uNight*sh*.10*(.4+e.x);
  gl_FragColor=vec4(toScreen(fogged(c,vW)),1.);
}`,
  });
}

export function skyMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { ...U },
    vertexShader: `varying vec3 vD; void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,
    fragmentShader: /* glsl */`
varying vec3 vD; ${COMMON}
void main(){
  vec3 d=normalize(vD); vec3 c=skyColor(vec3(d.x,max(d.y,0.),d.z));
  if(d.y>0.){
    vec2 q=d.xz/(d.y+.22);
    float n=texture2D(uNoise,q*.055+uTime*.0012).r*.55+texture2D(uNoise,q*.14-uTime*.002).g*.30+texture2D(uNoise,q*.37).b*.15;
    float m=smoothstep(0.,.35,d.y);
    c*=1.+(n-.5)*.50*m;
    c+=uGlow*smoothstep(.56,.75,n)*.10*m;
  }
  gl_FragColor=vec4(toScreen(c),1.);
}`,
  });
}
