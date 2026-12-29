(()=>{var Pa="171";var ch=0,Al=1,hh=2;var Rl=1,uh=2,Wn=3,dn=0,Oe=1,de=2,hi=0,Oi=1,Ei=2,Cl=3,Il=4,dh=5,_i=100,fh=101,ph=102,mh=103,gh=104,xh=200,vh=201,_h=202,yh=203,la=204,ca=205,Mh=206,Sh=207,bh=208,Eh=209,wh=210,Th=211,Ah=212,Rh=213,Ch=214,La=0,Da=1,Na=2,Bi=3,Ua=4,Fa=5,Oa=6,Ba=7,Pl=0,Ih=1,Ph=2,ui=0,Lh=1,Dh=2,Nh=3,Uh=4,Fh=5,Oh=6,Bh=7;var Ll=300,$i=301,Zi=302,za=303,ka=304,xr=306,zi=1e3,Bn=1001,ha=1002,en=1003,zh=1004;var vr=1005;var Ne=1006,Ha=1007;var mn=1008;var Xn=1009,Dl=1010,Nl=1011,Cs=1012,Va=1013,In=1014,Pn=1015,Is=1016,Ga=1017,Wa=1018,Ki=1020,Ul=35902,Fl=1021,Ol=1022,Ke=1023,Bl=1024,zl=1025,Fi=1026,ki=1027,Xa=1028,qa=1029,kl=1030,Ya=1031;var $a=1033,_r=33776,yr=33777,Mr=33778,Sr=33779,Za=35840,Ka=35841,Ja=35842,Qa=35843,ja=36196,to=37492,eo=37496,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,lo=37814,co=37815,ho=37816,uo=37817,fo=37818,po=37819,mo=37820,go=37821,br=36492,xo=36494,vo=36495,Hl=36283,_o=36284,yo=36285,Mo=36286;var Js=2300,ua=2301,oa=2302,_l=2400,yl=2401,Ml=2402;var kh=3200,Hh=3201;var Vh=0,Gh=1,Mn="",un="srgb",Ge="srgb-linear",Qs="linear",le="srgb";var Ui=7680;var Sl=519,Wh=512,Xh=513,qh=514,Er=515,Yh=516,$h=517,Zh=518,Kh=519,da=35044,Vl=35048;var Gl="300 es",zn=2e3,js=2001,ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fc=1234567,Zs=Math.PI/180,ws=180/Math.PI;function ii(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Xt(s,t,e){return Math.max(t,Math.min(e,s))}function Wl(s,t){return(s%t+t)%t}function vd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function _d(s,t,e){return s!==t?(e-s)/(t-s):0}function Ks(s,t,e){return(1-e)*s+e*t}function yd(s,t,e,n){return Ks(s,t,1-Math.exp(-e*n))}function Md(s,t=1){return t-Math.abs(Wl(s,t*2)-t)}function Sd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function bd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Ed(s,t){return s+Math.floor(Math.random()*(t-s+1))}function wd(s,t){return s+Math.random()*(t-s)}function Td(s){return s*(.5-Math.random())}function Ad(s){s!==void 0&&(Fc=s);let t=Fc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rd(s){return s*Zs}function Cd(s){return s*ws}function Id(s){return(s&s-1)===0&&s!==0}function Pd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ld(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Dd(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),d=a((t+n)/2),u=r((t-n)/2),h=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*d,l*u,l*h,o*c);break;case"YZY":s.set(l*h,o*d,l*u,o*c);break;case"ZXZ":s.set(l*u,l*h,o*d,o*c);break;case"XZX":s.set(o*d,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*d,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Rn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function oe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ln={DEG2RAD:Zs,RAD2DEG:ws,generateUUID:ii,clamp:Xt,euclideanModulo:Wl,mapLinear:vd,inverseLerp:_d,lerp:Ks,damp:yd,pingpong:Md,smoothstep:Sd,smootherstep:bd,randInt:Ed,randFloat:wd,randFloatSpread:Td,seededRandom:Ad,degToRad:Rd,radToDeg:Cd,isPowerOfTwo:Id,ceilPowerOfTwo:Pd,floorPowerOfTwo:Ld,setQuaternionFromProperEuler:Dd,normalize:oe,denormalize:Rn},Et=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=i,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],b=i[1],v=i[4],_=i[7],E=i[2],w=i[5],S=i[8];return r[0]=a*x+o*b+l*E,r[3]=a*g+o*v+l*w,r[6]=a*m+o*_+l*S,r[1]=c*x+d*b+u*E,r[4]=c*g+d*v+u*w,r[7]=c*m+d*_+u*S,r[2]=h*x+f*b+p*E,r[5]=h*g+f*v+p*w,r[8]=h*m+f*_+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=d*a-o*c,h=o*l-d*r,f=c*r-a*l,p=e*u+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-d*n)*x,t[2]=(o*n-i*a)*x,t[3]=h*x,t[4]=(d*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Qo.makeScale(t,e)),this}rotate(t){return this.premultiply(Qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qo=new Ft;function Xl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jh(){let s=tr("canvas");return s.style.display="block",s}var Oc={};function Ji(s){s in Oc||(Oc[s]=!0,console.warn(s))}function Qh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function jh(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tu(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Bc=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){let s={enabled:!0,workingColorSpace:Ge,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(i.r=Es(i.r),i.g=Es(i.g),i.b=Es(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mn?Qs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ge]:{primaries:t,whitePoint:n,transfer:Qs,toXYZ:Bc,fromXYZ:zc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Bc,fromXYZ:zc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}var jt=Nd();function si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var as,fa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{as===void 0&&(as=tr("canvas")),as.width=t.width,as.height=t.height;let n=as.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=as}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ud=0,er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(jo(i[a].image)):r.push(jo(i[a]))}else r=jo(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function jo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fd=0,Fe=class s extends ri{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Bn,i=Bn,r=Ne,a=mn,o=Ke,l=Xn,c=s.DEFAULT_ANISOTROPY,d=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ii(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Ll;Fe.DEFAULT_ANISOTROPY=1;var ce=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(f+1)/2,E=(m+1)/2,w=(d+h)/4,S=(u+x)/4,A=(p+g)/4;return v>_&&v>E?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=w/n,r=S/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=A/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=S/r,i=A/r),this.set(n,i,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-x)/b,this.z=(h-d)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends ri{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Fe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new er(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hi=class extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],d=n[i+2],u=n[i+3],h=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u;return}if(o===1){t[e+0]=h,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==h||c!==f||d!==p){let g=1-o,m=l*h+c*f+d*p+u*x,b=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let E=Math.sqrt(v),w=Math.atan2(E,m*b);g=Math.sin(g*w)/E,o=Math.sin(o*w)/E}let _=o*b;if(l=l*g+h*_,c=c*g+f*_,d=d*g+p*_,u=u*g+x*_,g===1-o){let E=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=E,c*=E,d*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],u=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+d*u+l*f-c*h,t[e+1]=l*p+d*h+c*u-o*f,t[e+2]=c*p+d*f+o*h-l*u,t[e+3]=d*p-o*u-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),u=o(r/2),h=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*f*p,this._y=c*f*u-h*d*p,this._z=c*d*p+h*f*u,this._w=c*d*u-h*f*p;break;case"YXZ":this._x=h*d*u+c*f*p,this._y=c*f*u-h*d*p,this._z=c*d*p-h*f*u,this._w=c*d*u+h*f*p;break;case"ZXY":this._x=h*d*u-c*f*p,this._y=c*f*u+h*d*p,this._z=c*d*p+h*f*u,this._w=c*d*u-h*f*p;break;case"ZYX":this._x=h*d*u-c*f*p,this._y=c*f*u+h*d*p,this._z=c*d*p-h*f*u,this._w=c*d*u+h*f*p;break;case"YZX":this._x=h*d*u+c*f*p,this._y=c*f*u+h*d*p,this._z=c*d*p-h*f*u,this._w=c*d*u-h*f*p;break;case"XZY":this._x=h*d*u-c*f*p,this._y=c*f*u-h*d*p,this._z=c*d*p+h*f*u,this._w=c*d*u+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],u=e[10],h=n+o+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(d-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+i*c-r*l,this._y=i*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-i*o,this._w=a*d-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,o),u=Math.sin((1-e)*d)/c,h=Math.sin(e*d)/c;return this._w=a*u+this._w*h,this._x=n*u+this._x*h,this._y=i*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),d=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*d,this.y=n+l*d+o*c-r*u,this.z=i+l*u+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new L,kc=new fn,kn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),Fr.subVectors(this.max,ks),os.subVectors(t.a,ks),ls.subVectors(t.b,ks),cs.subVectors(t.c,ks),fi.subVectors(ls,os),pi.subVectors(cs,ls),Pi.subVectors(os,cs);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Pi.z,Pi.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Pi.z,0,-Pi.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Pi.y,Pi.x,0];return!el(e,os,ls,cs,Fr)||(e=[1,0,0,0,1,0,0,0,1],!el(e,os,ls,cs,Fr))?!1:(Or.crossVectors(fi,pi),e=[Or.x,Or.y,Or.z],el(e,os,ls,cs,Fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Jn=[new L,new L,new L,new L,new L,new L,new L,new L],wn=new L,Ur=new kn,os=new L,ls=new L,cs=new L,fi=new L,pi=new L,Pi=new L,ks=new L,Fr=new L,Or=new L,Li=new L;function el(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Li.fromArray(s,r);let o=i.x*Math.abs(Li.x)+i.y*Math.abs(Li.y)+i.z*Math.abs(Li.z),l=t.dot(Li),c=e.dot(Li),d=n.dot(Li);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Od=new kn,Hs=new L,nl=new L,ai=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Od.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(nl)),this.expandByPoint(Hs.copy(t.center).sub(nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new L,il=new L,Br=new L,mi=new L,sl=new L,zr=new L,rl=new L,nr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){il.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(il);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Br),o=mi.dot(this.direction),l=-mi.dot(Br),c=mi.lengthSq(),d=Math.abs(1-a*a),u,h,f,p;if(d>0)if(u=a*l-o,h=a*o-l,p=r*d,u>=0)if(h>=-p)if(h<=p){let x=1/d;u*=x,h*=x,f=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=p?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(il).addScaledVector(Br,h),f}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);let n=Qn.dot(this.direction),i=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,a=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,a=(t.min.y-h.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,i,r){sl.subVectors(e,t),zr.subVectors(n,t),rl.crossVectors(sl,zr);let a=this.direction.dot(rl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;mi.subVectors(this.origin,t);let l=o*this.direction.dot(zr.crossVectors(mi,zr));if(l<0)return null;let c=o*this.direction.dot(sl.cross(mi));if(c<0||l+c>a)return null;let d=-o*mi.dot(rl);return d<0?null:this.at(d/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class s{constructor(t,e,n,i,r,a,o,l,c,d,u,h,f,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,d,u,h,f,p,x,g)}set(t,e,n,i,r,a,o,l,c,d,u,h,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*d,f=a*u,p=o*d,x=o*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*d,f=l*u,p=c*d,x=c*u;e[0]=h+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*d,e[9]=-o,e[2]=f*o-p,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*d,f=l*u,p=c*d,x=c*u;e[0]=h-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*d,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*d,f=a*u,p=o*d,x=o*u;e[0]=l*d,e[4]=p*c-f,e[8]=h*c+x,e[1]=l*u,e[5]=x*c+h,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*d,e[4]=x-h*u,e[8]=p*u+f,e[1]=u,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=f*u+p,e[10]=h-x*u}else if(t.order==="XZY"){let h=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=h*u+x,e[5]=a*d,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*d,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bd,t,zd)}lookAt(t,e,n){let i=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),gi.crossVectors(n,cn),gi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),gi.crossVectors(n,cn)),gi.normalize(),kr.crossVectors(cn,gi),i[0]=gi.x,i[4]=kr.x,i[8]=cn.x,i[1]=gi.y,i[5]=kr.y,i[9]=cn.y,i[2]=gi.z,i[6]=kr.z,i[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],b=n[3],v=n[7],_=n[11],E=n[15],w=i[0],S=i[4],A=i[8],M=i[12],y=i[1],I=i[5],N=i[9],O=i[13],k=i[2],Y=i[6],G=i[10],et=i[14],W=i[3],st=i[7],dt=i[11],yt=i[15];return r[0]=a*w+o*y+l*k+c*W,r[4]=a*S+o*I+l*Y+c*st,r[8]=a*A+o*N+l*G+c*dt,r[12]=a*M+o*O+l*et+c*yt,r[1]=d*w+u*y+h*k+f*W,r[5]=d*S+u*I+h*Y+f*st,r[9]=d*A+u*N+h*G+f*dt,r[13]=d*M+u*O+h*et+f*yt,r[2]=p*w+x*y+g*k+m*W,r[6]=p*S+x*I+g*Y+m*st,r[10]=p*A+x*N+g*G+m*dt,r[14]=p*M+x*O+g*et+m*yt,r[3]=b*w+v*y+_*k+E*W,r[7]=b*S+v*I+_*Y+E*st,r[11]=b*A+v*N+_*G+E*dt,r[15]=b*M+v*O+_*et+E*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],u=t[6],h=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-i*c*u-r*o*h+n*c*h+i*o*f-n*l*f)+x*(+e*l*f-e*c*h+r*a*h-i*a*f+i*c*d-r*l*d)+g*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*d-n*c*d)+m*(-i*o*d-e*l*u+e*o*h+i*a*u-n*a*h+n*l*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=t[9],h=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],b=u*g*c-x*h*c+x*l*f-o*g*f-u*l*m+o*h*m,v=p*h*c-d*g*c-p*l*f+a*g*f+d*l*m-a*h*m,_=d*x*c-p*u*c+p*o*f-a*x*f-d*o*m+a*u*m,E=p*u*l-d*x*l-p*o*h+a*x*h+d*o*g-a*u*g,w=e*b+n*v+i*_+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=b*S,t[1]=(x*h*r-u*g*r-x*i*f+n*g*f+u*i*m-n*h*m)*S,t[2]=(o*g*r-x*l*r+x*i*c-n*g*c-o*i*m+n*l*m)*S,t[3]=(u*l*r-o*h*r-u*i*c+n*h*c+o*i*f-n*l*f)*S,t[4]=v*S,t[5]=(d*g*r-p*h*r+p*i*f-e*g*f-d*i*m+e*h*m)*S,t[6]=(p*l*r-a*g*r-p*i*c+e*g*c+a*i*m-e*l*m)*S,t[7]=(a*h*r-d*l*r+d*i*c-e*h*c-a*i*f+e*l*f)*S,t[8]=_*S,t[9]=(p*u*r-d*x*r-p*n*f+e*x*f+d*n*m-e*u*m)*S,t[10]=(a*x*r-p*o*r+p*n*c-e*x*c-a*n*m+e*o*m)*S,t[11]=(d*o*r-a*u*r-d*n*c+e*u*c+a*n*f-e*o*f)*S,t[12]=E*S,t[13]=(d*x*i-p*u*i+p*n*h-e*x*h-d*n*g+e*u*g)*S,t[14]=(p*o*i-a*x*i-p*n*l+e*x*l+a*n*g-e*o*g)*S,t[15]=(a*u*i-d*o*i+d*n*l-e*u*l-a*n*h+e*o*h)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*a,0,c*l-i*o,d*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,u=o+o,h=r*c,f=r*d,p=r*u,x=a*d,g=a*u,m=o*u,b=l*c,v=l*d,_=l*u,E=n.x,w=n.y,S=n.z;return i[0]=(1-(x+m))*E,i[1]=(f+_)*E,i[2]=(p-v)*E,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(h+m))*w,i[6]=(g+b)*w,i[7]=0,i[8]=(p+v)*S,i[9]=(g-b)*S,i[10]=(1-(h+x))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=hs.set(i[0],i[1],i[2]).length(),a=hs.set(i[4],i[5],i[6]).length(),o=hs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Tn.copy(this);let c=1/r,d=1/a,u=1/o;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=d,Tn.elements[5]*=d,Tn.elements[6]*=d,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=zn){let l=this.elements,c=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),h=(n+i)/(n-i),f,p;if(o===zn)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===js)f=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=zn){let l=this.elements,c=1/(e-t),d=1/(n-i),u=1/(a-r),h=(e+t)*c,f=(n+i)*d,p,x;if(o===zn)p=(a+r)*u,x=-2*u;else if(o===js)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hs=new L,Tn=new ne,Bd=new L(0,0,0),zd=new L(1,1,1),gi=new L,kr=new L,cn=new L,Hc=new ne,Vc=new fn,pn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],d=i[9],u=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kd=0,Gc=new L,us=new fn,jn=new ne,Hr=new L,Vs=new L,Hd=new L,Vd=new fn,Wc=new L(1,0,0),Xc=new L(0,1,0),qc=new L(0,0,1),Yc={type:"added"},Gd={type:"removed"},ds={type:"childadded",child:null},al={type:"childremoved",child:null},nn=class s extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new pn,n=new fn,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new Ft}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Wc,t)}rotateY(t){return this.rotateOnAxis(Xc,t)}rotateZ(t){return this.rotateOnAxis(qc,t)}translateOnAxis(t,e){return Gc.copy(t).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wc,t)}translateY(t){return this.translateOnAxis(Xc,t)}translateZ(t){return this.translateOnAxis(qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hr.copy(t):Hr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Vs,Hr,this.up):jn.lookAt(Hr,Vs,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),us.setFromRotationMatrix(jn),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yc),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gd),al.child=t,this.dispatchEvent(al),al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yc),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),u=a(t.shapes),h=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};nn.DEFAULT_UP=new L(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new L,ti=new L,ol=new L,ei=new L,fs=new L,ps=new L,$c=new L,ll=new L,cl=new L,hl=new L,ul=new ce,dl=new ce,fl=new ce,ni=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),An.subVectors(t,e),i.cross(An);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){An.subVectors(i,e),ti.subVectors(n,e),ol.subVectors(t,e);let a=An.dot(An),o=An.dot(ti),l=An.dot(ol),c=ti.dot(ti),d=ti.dot(ol),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(c*l-o*d)*h,p=(a*d-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(a,ei.y),l.addScaledVector(o,ei.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return ul.setScalar(0),dl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,n),fl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ul,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(t,e,n,i){return An.subVectors(n,e),ti.subVectors(t,e),An.cross(ti).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),An.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;fs.subVectors(i,n),ps.subVectors(r,n),ll.subVectors(t,n);let l=fs.dot(ll),c=ps.dot(ll);if(l<=0&&c<=0)return e.copy(n);cl.subVectors(t,i);let d=fs.dot(cl),u=ps.dot(cl);if(d>=0&&u<=d)return e.copy(i);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(fs,a);hl.subVectors(t,r);let f=fs.dot(hl),p=ps.dot(hl);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(ps,o);let g=d*p-f*u;if(g<=0&&u-d>=0&&f-p>=0)return $c.subVectors(r,i),o=(u-d)/(u-d+(f-p)),e.copy(i).addScaledVector($c,o);let m=1/(g+x+h);return a=x*m,o=h*m,e.copy(n).addScaledVector(fs,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function pl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=Wl(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=pl(a,r,t+1/3),this.g=pl(a,r,t),this.b=pl(a,r,t-1/3)}return jt.toWorkingColorSpace(this,i),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return jt.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Xt(Ve.r*255,0,255))*65536+Math.round(Xt(Ve.g*255,0,255))*256+Math.round(Xt(Ve.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Ve.copy(this),e);let n=Ve.r,i=Ve.g,r=Ve.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=un){jt.fromWorkingColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,i=Ve.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Vr);let n=Ks(xi.h,Vr.h,e),i=Ks(xi.s,Vr.s,e),r=Ks(xi.l,Vr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Lt;Lt.NAMES=eu;var Wd=0,oi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Oi,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ca,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==la&&(n.blendSrc=this.blendSrc),this.blendDst!==ca&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Hn=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new L,Gr=new Et,ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=da,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==da&&(t.usage=this.usage),t}};var sr=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xd=0,_n=new ne,ml=new nn,ms=new L,hn=new kn,Gs=new kn,Le=new L,ue=class s extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xl(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(hn.min,Gs.min),hn.expandByPoint(Le),Le.addVectors(hn.max,Gs.max),hn.expandByPoint(Le)):(hn.expandByPoint(Gs.min),hn.expandByPoint(Gs.max))}hn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Le.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(t,c),Le.add(ms)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new L,l[A]=new L;let c=new L,d=new L,u=new L,h=new Et,f=new Et,p=new Et,x=new L,g=new L;function m(A,M,y){c.fromBufferAttribute(n,A),d.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),h.fromBufferAttribute(r,A),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,y),d.sub(c),u.sub(c),f.sub(h),p.sub(h);let I=1/(f.x*p.y-p.x*f.y);isFinite(I)&&(x.copy(d).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-p.x).multiplyScalar(I),o[A].add(x),o[M].add(x),o[y].add(x),l[A].add(g),l[M].add(g),l[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,M=b.length;A<M;++A){let y=b[A],I=y.start,N=y.count;for(let O=I,k=I+N;O<k;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new L,_=new L,E=new L,w=new L;function S(A){E.fromBufferAttribute(i,A),w.copy(E);let M=o[A];v.copy(M),v.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(w,M);let I=_.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,I)}for(let A=0,M=b.length;A<M;++A){let y=b[A],I=y.start,N=y.count;for(let O=I,k=I+N;O<k;O+=3)S(t.getX(O+0)),S(t.getX(O+1)),S(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,d=new L,u=new L;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*d;for(let m=0;m<d;m++)h[p++]=c[f++]}return new ge(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){let h=c[d],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let f=c[u];d.push(f.toJSON(t.data))}d.length>0&&(i[l]=d,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let d=i[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],u=r[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zc=new ne,Di=new nr,Wr=new ai,Kc=new L,Xr=new L,qr=new L,Yr=new L,gl=new L,$r=new L,Jc=new L,Zr=new L,Nt=class extends nn{constructor(t=new ue,e=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){$r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],u=r[l];d!==0&&(gl.fromBufferAttribute(u,t),a?$r.addScaledVector(gl,d):$r.addScaledVector(gl.sub(e),d))}e.add($r)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Wr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Wr,Kc)===null||Di.origin.distanceToSquared(Kc)>(t.far-t.near)**2))&&(Zc.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Zc),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,E=v;_<E;_+=3){let w=o.getX(_),S=o.getX(_+1),A=o.getX(_+2);i=Kr(this,m,t,n,c,d,u,w,S,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);i=Kr(this,a,t,n,c,d,u,b,v,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,E=v;_<E;_+=3){let w=_,S=_+1,A=_+2;i=Kr(this,m,t,n,c,d,u,w,S,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=g,v=g+1,_=g+2;i=Kr(this,a,t,n,c,d,u,b,v,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function qd(s,t,e,n,i,r,a,o){let l;if(t.side===Oe?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===dn,o),l===null)return null;Zr.copy(o),Zr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Zr);return c<e.near||c>e.far?null:{distance:c,point:Zr.clone(),object:s}}function Kr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Xr),s.getVertexPosition(l,qr),s.getVertexPosition(c,Yr);let d=qd(s,t,e,n,Xr,qr,Yr,Jc);if(d){let u=new L;ni.getBarycoord(Jc,Xr,qr,Yr,u),i&&(d.uv=ni.getInterpolatedAttribute(i,o,l,c,u,new Et)),r&&(d.uv1=ni.getInterpolatedAttribute(r,o,l,c,u,new Et)),a&&(d.normal=ni.getInterpolatedAttribute(a,o,l,c,u,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new L,materialIndex:0};ni.getNormal(Xr,qr,Yr,h.normal),d.face=h,d.barycoord=u}return d}var Cn=class s extends ue{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],u=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(u,2));function p(x,g,m,b,v,_,E,w,S,A,M){let y=_/S,I=E/A,N=_/2,O=E/2,k=w/2,Y=S+1,G=A+1,et=0,W=0,st=new L;for(let dt=0;dt<G;dt++){let yt=dt*I-O;for(let Ot=0;Ot<Y;Ot++){let ie=Ot*y-N;st[x]=ie*b,st[g]=yt*v,st[m]=k,c.push(st.x,st.y,st.z),st[x]=0,st[g]=0,st[m]=w>0?1:-1,d.push(st.x,st.y,st.z),u.push(Ot/S),u.push(1-dt/A),et+=1}}for(let dt=0;dt<A;dt++)for(let yt=0;yt<S;yt++){let Ot=h+yt+Y*dt,ie=h+yt+Y*(dt+1),$=h+(yt+1)+Y*(dt+1),K=h+(yt+1)+Y*dt;l.push(Ot,ie,K),l.push(ie,$,K),W+=6}o.addGroup(f,W,M),f+=W,h+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(s){let t={};for(let e=0;e<s.length;e++){let n=Qi(s[e]);for(let i in n)t[i]=n[i]}return t}function Yd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ql(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var nu={clone:Qi,merge:We},$d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ar=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new L,Qc=new Et,jc=new Et,De=class extends ar{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,Qc,jc),e.subVectors(jc,Qc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gs=-90,xs=1,ga=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new De(gs,xs,t,e);i.layers=this.layers,this.add(i);let r=new De(gs,xs,t,e);r.layers=this.layers,this.add(r);let a=new De(gs,xs,t,e);a.layers=this.layers,this.add(a);let o=new De(gs,xs,t,e);o.layers=this.layers,this.add(o);let l=new De(gs,xs,t,e);l.layers=this.layers,this.add(l);let c=new De(gs,xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},or=class extends Fe{constructor(t,e,n,i,r,a,o,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:$i,super(t,e,n,i,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xa=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new or(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ne}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Cn(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:hi});r.uniforms.tEquirect.value=e;let a=new Nt(i,r),o=e.minFilter;return e.minFilter===mn&&(e.minFilter=Ne),new ga(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}};var Vi=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=da,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$e=new L,lr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vn=class extends oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vs,Ws=new L,_s=new L,ys=new L,Ms=new Et,Xs=new Et,iu=new ne,Jr=new L,qs=new L,Qr=new L,th=new Et,xl=new Et,eh=new Et,li=class extends nn{constructor(t=new Vn){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new va(e,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new lr(n,3,0,!1)),vs.setAttribute("uv",new lr(n,2,3,!1))}this.geometry=vs,this.material=t,this.center=new Et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),iu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-ys.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;jr(Jr.set(-.5,-.5,0),ys,a,_s,i,r),jr(qs.set(.5,-.5,0),ys,a,_s,i,r),jr(Qr.set(.5,.5,0),ys,a,_s,i,r),th.set(0,0),xl.set(1,0),eh.set(1,1);let o=t.ray.intersectTriangle(Jr,qs,Qr,!1,Ws);if(o===null&&(jr(qs.set(-.5,.5,0),ys,a,_s,i,r),xl.set(0,1),o=t.ray.intersectTriangle(Jr,Qr,qs,!1,Ws),o===null))return;let l=t.ray.origin.distanceTo(Ws);l<t.near||l>t.far||e.push({distance:l,point:Ws.clone(),uv:ni.getInterpolation(Ws,Jr,qs,Qr,th,xl,eh,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function jr(s,t,e,n,i,r){Ms.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Xs.x=r*Ms.x-i*Ms.y,Xs.y=i*Ms.x+r*Ms.y):Xs.copy(Ms),s.copy(t),s.x+=Xs.x,s.y+=Xs.y,s.applyMatrix4(iu)}var Ts=class extends Fe{constructor(t=null,e=1,n=1,i,r,a,o,l,c=en,d=en,u,h){super(null,a,o,l,c,d,i,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new ne,nh=new ne,ta=[],ih=new kn,Kd=new ne,Ys=new Nt,$s=new ai,Gn=class extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),ih.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(ih)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),$s.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union($s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),t.ray.intersectsSphere($s)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ss),nh.multiplyMatrices(n,Ss),Ys.matrixWorld=nh,Ys.raycast(t,ta);for(let a=0,o=ta.length;a<o;a++){let l=ta[a];l.instanceId=r,l.object=this,e.push(l)}ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(i*this.count),i,this.count,Xa,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},vl=new L,Jd=new L,Qd=new Ft,On=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=vl.subVectors(n,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(vl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qd.getNormalMatrix(t),i=this.coplanarPoint(vl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new ai,ea=new L,cr=class{constructor(t=new On,e=new On,n=new On,i=new On,r=new On,a=new On){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],d=i[5],u=i[6],h=i[7],f=i[8],p=i[9],x=i[10],g=i[11],m=i[12],b=i[13],v=i[14],_=i[15];if(n[0].setComponents(l-r,h-c,g-f,_-m).normalize(),n[1].setComponents(l+r,h+c,g+f,_+m).normalize(),n[2].setComponents(l+a,h+d,g+p,_+b).normalize(),n[3].setComponents(l-a,h-d,g-p,_-b).normalize(),n[4].setComponents(l-o,h-u,g-x,_-v).normalize(),e===zn)n[5].setComponents(l+o,h+u,g+x,_+v).normalize();else if(e===js)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ea.x=i.normal.x>0?t.max.x:t.min.x,ea.y=i.normal.y>0?t.max.y:t.min.y,ea.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var As=class extends oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sh=new ne,bl=new nr,na=new ai,ia=new L,hr=class extends nn{constructor(t=new ue,e=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(i),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;sh.copy(i).invert(),bl.copy(t.ray).applyMatrix4(sh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,x=f;p<x;p++){let g=c.getX(p);ia.fromBufferAttribute(u,g),rh(ia,g,l,i,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=h,x=f;p<x;p++)ia.fromBufferAttribute(u,p),rh(ia,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rh(s,t,e,n,i,r,a){let o=bl.distanceSqToPoint(s);if(o<e){let l=new L;bl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sn=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var rn=class extends Fe{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yi=class extends Fe{constructor(t,e,n,i,r,a,o,l,c,d=Fi){if(d!==Fi&&d!==ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Fi&&(n=In),n===void 0&&d===ki&&(n=Ki),super(null,i,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var ur=class s extends ue{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,d=new Et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/t+1)/2,d.y=(a[h+1]/t+1)/2,l.push(d.x,d.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(o,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gi=class s extends ue{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let d=[],u=[],h=[],f=[],p=0,x=[],g=n/2,m=0;b(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(f,2));function b(){let _=new L,E=new L,w=0,S=(e-t)/n;for(let A=0;A<=r;A++){let M=[],y=A/r,I=y*(e-t)+t;for(let N=0;N<=i;N++){let O=N/i,k=O*l+o,Y=Math.sin(k),G=Math.cos(k);E.x=I*Y,E.y=-y*n+g,E.z=I*G,u.push(E.x,E.y,E.z),_.set(Y,S,G).normalize(),h.push(_.x,_.y,_.z),f.push(O,1-y),M.push(p++)}x.push(M)}for(let A=0;A<i;A++)for(let M=0;M<r;M++){let y=x[M][A],I=x[M+1][A],N=x[M+1][A+1],O=x[M][A+1];(t>0||M!==0)&&(d.push(y,I,O),w+=3),(e>0||M!==r-1)&&(d.push(I,N,O),w+=3)}c.addGroup(m,w,0),m+=w}function v(_){let E=p,w=new Et,S=new L,A=0,M=_===!0?t:e,y=_===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*y,0),h.push(0,y,0),f.push(.5,.5),p++;let I=p;for(let N=0;N<=i;N++){let k=N/i*l+o,Y=Math.cos(k),G=Math.sin(k);S.x=M*G,S.y=g*y,S.z=M*Y,u.push(S.x,S.y,S.z),h.push(0,y,0),w.x=Y*.5+.5,w.y=G*.5*y+.5,f.push(w.x,w.y),p++}for(let N=0;N<i;N++){let O=E+N,k=I+N;_===!0?d.push(k,k+1,O):d.push(k+1,k,O),A+=3}c.addGroup(m,A,_===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var jd={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=su(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,d,u,h,f;if(n&&(r=rf(s,t,r,e)),s.length>80*e){o=c=s[0],l=d=s[1];for(let p=e;p<i;p+=e)u=s[p],h=s[p+1],u<o&&(o=u),h<l&&(l=h),u>c&&(c=u),h>d&&(d=h);f=Math.max(c-o,d-l),f=f!==0?32767/f:0}return dr(r,a,e,o,l,f,0),a}};function su(s,t,e,n,i){let r,a;if(i===gf(s,t,e,n)>0)for(r=t;r<e;r+=n)a=ah(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=ah(r,s[r],s[r+1],a);return a&&So(a,a.next)&&(pr(a),a=a.next),a}function Wi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(So(e,e.next)||ve(e.prev,e,e.next)===0)){if(pr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function dr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&hf(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?ef(s,n,i,r):tf(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),pr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=nf(Wi(s),t,e),dr(s,t,e,n,i,r,2)):a===2&&sf(s,t,e,n,i,r):dr(Wi(s),t,e,n,i,r,1);break}}}function tf(s){let t=s.prev,e=s,n=s.next;if(ve(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,d=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,h=i>r?i>a?i:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=d&&p.x<=h&&p.y>=u&&p.y<=f&&bs(i,o,r,l,a,c,p.x,p.y)&&ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ef(s,t,e,n){let i=s.prev,r=s,a=s.next;if(ve(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,d=i.y,u=r.y,h=a.y,f=o<l?o<c?o:c:l<c?l:c,p=d<u?d<h?d:h:u<h?u:h,x=o>l?o>c?o:c:l>c?l:c,g=d>u?d>h?d:h:u>h?u:h,m=El(f,p,t,e,n),b=El(x,g,t,e,n),v=s.prevZ,_=s.nextZ;for(;v&&v.z>=m&&_&&_.z<=b;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==a&&bs(o,d,l,u,c,h,v.x,v.y)&&ve(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&bs(o,d,l,u,c,h,_.x,_.y)&&ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==a&&bs(o,d,l,u,c,h,v.x,v.y)&&ve(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&bs(o,d,l,u,c,h,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function nf(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!So(i,r)&&ru(i,n,n.next,r)&&fr(i,r)&&fr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),pr(n),pr(n.next),n=s=r),n=n.next}while(n!==s);return Wi(n)}function sf(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ff(a,o)){let l=au(a,o);a=Wi(a,a.next),l=Wi(l,l.next),dr(a,t,e,n,i,r,0),dr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function rf(s,t,e,n){let i=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=su(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(df(c));for(i.sort(af),r=0;r<i.length;r++)e=of(i[r],e);return e}function af(s,t){return s.x-t.x}function of(s,t){let e=lf(s,t);if(!e)return t;let n=au(e,s);return Wi(n,n.next),Wi(e,e.next)}function lf(s,t){let e=t,n=-1/0,i,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,i=e.x<e.next.x?e:e.next,h===r))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,l=i.x,c=i.y,d=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&bs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),fr(e,s)&&(u<d||u===d&&(e.x>i.x||e.x===i.x&&cf(i,e)))&&(i=e,d=u)),e=e.next;while(e!==o);return i}function cf(s,t){return ve(s.prev,s,t.prev)<0&&ve(t.next,s,s.next)<0}function hf(s,t,e,n){let i=s;do i.z===0&&(i.z=El(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,uf(i)}function uf(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function El(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function df(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function bs(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function ff(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!pf(s,t)&&(fr(s,t)&&fr(t,s)&&mf(s,t)&&(ve(s.prev,s,t.prev)||ve(s,t.prev,t))||So(s,t)&&ve(s.prev,s,s.next)>0&&ve(t.prev,t,t.next)>0)}function ve(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function So(s,t){return s.x===t.x&&s.y===t.y}function ru(s,t,e,n){let i=ra(ve(s,t,e)),r=ra(ve(s,t,n)),a=ra(ve(e,n,s)),o=ra(ve(e,n,t));return!!(i!==r&&a!==o||i===0&&sa(s,e,t)||r===0&&sa(s,n,t)||a===0&&sa(e,s,n)||o===0&&sa(e,t,n))}function sa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ra(s){return s>0?1:s<0?-1:0}function pf(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ru(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function fr(s,t){return ve(s.prev,s,s.next)<0?ve(s,t,s.next)>=0&&ve(s,s.prev,t)>=0:ve(s,t,s.prev)<0||ve(s,s.next,t)<0}function mf(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function au(s,t){let e=new wl(s.i,s.x,s.y),n=new wl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ah(s,t,e,n){let i=new wl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function pr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function wl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gf(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Xi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];oh(t),lh(n,t);let a=t.length;e.forEach(oh);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,lh(n,e[l]);let o=jd.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function oh(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function lh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var an=class s extends ue{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,u=t/o,h=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<d;m++){let b=m*h-a;for(let v=0;v<c;v++){let _=v*u-r;p.push(_,-b,0),x.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let v=b+c*m,_=b+c*(m+1),E=b+1+c*(m+1),w=b+1+c*m;f.push(v,_,w),f.push(_,E,w)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Mi=class s extends ue{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],u=new L,h=new L,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let b=[],v=m/n,_=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let w=E/e;u.x=-t*Math.cos(i+w*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+w*r)*Math.sin(a+v*o),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),g.push(w+_,1-v),b.push(c++)}d.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let v=d[m][b+1],_=d[m][b],E=d[m+1][b],w=d[m+1][b+1];(m!==0||a>0)&&f.push(v,_,w),(m!==n-1||l<Math.PI)&&f.push(_,E,w)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mr=class s extends ue{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],d=new L,u=new L,h=new L;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,b=(i+1)*f+p;a.push(x,g,b),a.push(g,m,b)}this.setIndex(a),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var _a=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ya=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function aa(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function xf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var qi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ma=class extends qi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_l,endingEnd:_l}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case yl:r=t,o=2*e-n;break;case Ml:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yl:a=t,l=2*n-e;break;case Ml:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,b=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,v=(-1-f)*g+(1.5+f)*x+.5*p,_=f*g-f*x;for(let E=0;E!==o;++E)r[E]=m*a[d+E]+b*a[c+E]+v*a[l+E]+_*a[u+E];return r}},Sa=class extends qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(i-e),u=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*d;return r}},ba=class extends qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},yn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=aa(e,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:aa(t.times,Array),values:aa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Js:e=this.InterpolantFactoryMethodDiscrete;break;case ua:e=this.InterpolantFactoryMethodLinear;break;case oa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&xf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===oa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,h=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[h+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=ua;var Si=class extends yn{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Js;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends yn{};Ea.prototype.ValueTypeName="color";var wa=class extends yn{};wa.prototype.ValueTypeName="number";var Ta=class extends qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let d=c+o;c!==d;c+=4)fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},gr=class extends yn{InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends yn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Js;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends yn{};Aa.prototype.ValueTypeName="vector";var Ra=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){o++,r===!1&&i.onStart!==void 0&&i.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return p}return null}}},ou=new Ra,Ca=class{constructor(t){this.manager=t!==void 0?t:ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi=class extends ar{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Rs=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ia=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}};var Yl="\\[\\]\\.:\\/",vf=new RegExp("["+Yl+"]","g"),$l="[^"+Yl+"]",_f="[^"+Yl.replace("\\.","")+"]",yf=/((?:WC+[\/:])*)/.source.replace("WC",$l),Mf=/(WCOD+)?/.source.replace("WCOD",_f),Sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),bf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),Ef=new RegExp("^"+yf+Mf+Sf+bf+"$"),wf=["material","materials","bones","map"],Tl=class{constructor(t,e,n){let i=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vf,"")}static parseTrackName(t){let e=Ef.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);wf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Tl;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ix=new Float32Array(1);function Zl(s,t,e,n){let i=Tf(n);switch(e){case Fl:return s*t;case Bl:return s*t;case zl:return s*t*2;case Xa:return s*t/i.components*i.byteLength;case qa:return s*t/i.components*i.byteLength;case kl:return s*t*2/i.components*i.byteLength;case Ya:return s*t*2/i.components*i.byteLength;case Ol:return s*t*3/i.components*i.byteLength;case Ke:return s*t*4/i.components*i.byteLength;case $a:return s*t*4/i.components*i.byteLength;case _r:case yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mr:case Sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ka:case Qa:return Math.max(s,16)*Math.max(t,8)/4;case Za:case Ja:return Math.max(s,8)*Math.max(t,8)/2;case ja:case to:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case so:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ro:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ao:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case oo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case lo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case co:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ho:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case uo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case fo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case po:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case mo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case go:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case br:case xo:case vo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Hl:case _o:return Math.ceil(s/4)*Math.ceil(t/4)*8;case yo:case Mo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tf(s){switch(s){case Xn:case Dl:return{byteLength:1,components:1};case Cs:case Nl:case Is:return{byteLength:2,components:1};case Ga:case Wa:return{byteLength:2,components:4};case In:case Va:case Pn:return{byteLength:4,components:1};case Ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pa);function Pu(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Af(s){let t=new WeakMap;function e(o,l){let c=o.array,d=o.usage,u=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let d=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,d);else{u.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<u.length;f++){let p=u[h],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,u[h]=x)}u.length=h+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ff=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Jf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Qf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_p=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,yp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Tp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ap=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Op=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,dm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ym=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Um=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,km=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ym=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$m=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Km=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Qm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,n0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,r0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,a0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kt={alphahash_fragment:Rf,alphahash_pars_fragment:Cf,alphamap_fragment:If,alphamap_pars_fragment:Pf,alphatest_fragment:Lf,alphatest_pars_fragment:Df,aomap_fragment:Nf,aomap_pars_fragment:Uf,batching_pars_vertex:Ff,batching_vertex:Of,begin_vertex:Bf,beginnormal_vertex:zf,bsdfs:kf,iridescence_fragment:Hf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:qf,color_fragment:Yf,color_pars_fragment:$f,color_pars_vertex:Zf,color_vertex:Kf,common:Jf,cube_uv_reflection_fragment:Qf,defaultnormal_vertex:jf,displacementmap_pars_vertex:tp,displacementmap_vertex:ep,emissivemap_fragment:np,emissivemap_pars_fragment:ip,colorspace_fragment:sp,colorspace_pars_fragment:rp,envmap_fragment:ap,envmap_common_pars_fragment:op,envmap_pars_fragment:lp,envmap_pars_vertex:cp,envmap_physical_pars_fragment:yp,envmap_vertex:hp,fog_vertex:up,fog_pars_vertex:dp,fog_fragment:fp,fog_pars_fragment:pp,gradientmap_pars_fragment:mp,lightmap_pars_fragment:gp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:vp,lights_pars_begin:_p,lights_toon_fragment:Mp,lights_toon_pars_fragment:Sp,lights_phong_fragment:bp,lights_phong_pars_fragment:Ep,lights_physical_fragment:wp,lights_physical_pars_fragment:Tp,lights_fragment_begin:Ap,lights_fragment_maps:Rp,lights_fragment_end:Cp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Pp,logdepthbuf_pars_vertex:Lp,logdepthbuf_vertex:Dp,map_fragment:Np,map_pars_fragment:Up,map_particle_fragment:Fp,map_particle_pars_fragment:Op,metalnessmap_fragment:Bp,metalnessmap_pars_fragment:zp,morphinstance_vertex:kp,morphcolor_vertex:Hp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Wp,normal_fragment_begin:Xp,normal_fragment_maps:qp,normal_pars_fragment:Yp,normal_pars_vertex:$p,normal_vertex:Zp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Jp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:tm,opaque_fragment:em,packing:nm,premultiplied_alpha_fragment:im,project_vertex:sm,dithering_fragment:rm,dithering_pars_fragment:am,roughnessmap_fragment:om,roughnessmap_pars_fragment:lm,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:hm,shadowmap_vertex:um,shadowmask_pars_fragment:dm,skinbase_vertex:fm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:gm,specularmap_fragment:xm,specularmap_pars_fragment:vm,tonemapping_fragment:_m,tonemapping_pars_fragment:ym,transmission_fragment:Mm,transmission_pars_fragment:Sm,uv_pars_fragment:bm,uv_pars_vertex:Em,uv_vertex:wm,worldpos_vertex:Tm,background_vert:Am,background_frag:Rm,backgroundCube_vert:Cm,backgroundCube_frag:Im,cube_vert:Pm,cube_frag:Lm,depth_vert:Dm,depth_frag:Nm,distanceRGBA_vert:Um,distanceRGBA_frag:Fm,equirect_vert:Om,equirect_frag:Bm,linedashed_vert:zm,linedashed_frag:km,meshbasic_vert:Hm,meshbasic_frag:Vm,meshlambert_vert:Gm,meshlambert_frag:Wm,meshmatcap_vert:Xm,meshmatcap_frag:qm,meshnormal_vert:Ym,meshnormal_frag:$m,meshphong_vert:Zm,meshphong_frag:Km,meshphysical_vert:Jm,meshphysical_frag:Qm,meshtoon_vert:jm,meshtoon_frag:t0,points_vert:e0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:r0,sprite_frag:a0},it={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},qn={basic:{uniforms:We([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:We([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Lt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:We([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:We([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:We([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Lt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:We([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:We([it.points,it.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:We([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:We([it.common,it.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:We([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:We([it.sprite,it.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:We([it.common,it.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:We([it.lights,it.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};qn.physical={uniforms:We([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var bo={r:0,b:0,g:0},ji=new pn,o0=new ne;function l0(s,t,e,n,i,r,a){let o=new Lt(0),l=r===!0?0:1,c,d,u=null,h=0,f=null;function p(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,E=p(v);E===null?m(o,l):E&&E.isColor&&(m(E,1),_=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,_){let E=p(_);E&&(E.isCubeTexture||E.mapping===xr)?(d===void 0&&(d=new Nt(new Cn(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Qi(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),ji.copy(_.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),d.material.uniforms.envMap.value=E,d.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(o0.makeRotationFromEuler(ji)),d.material.toneMapped=jt.getTransfer(E.colorSpace)!==le,(u!==E||h!==E.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,u=E,h=E.version,f=s.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Nt(new an(2,2),new Gt({name:"BackgroundMaterial",uniforms:Qi(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=jt.getTransfer(E.colorSpace)!==le,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=E,h=E.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,_){v.getRGB(bo,ql(s)),n.buffers.color.setClear(bo.r,bo.g,bo.b,_,a)}function b(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(o,l)},render:x,addToRenderList:g,dispose:b}}function c0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(y,I,N,O,k){let Y=!1,G=u(O,N,I);r!==G&&(r=G,c(r.object)),Y=f(y,O,N,k),Y&&p(y,O,N,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(y,I,N,O),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function d(y){return s.deleteVertexArray(y)}function u(y,I,N){let O=N.wireframe===!0,k=n[y.id];k===void 0&&(k={},n[y.id]=k);let Y=k[I.id];Y===void 0&&(Y={},k[I.id]=Y);let G=Y[O];return G===void 0&&(G=h(l()),Y[O]=G),G}function h(y){let I=[],N=[],O=[];for(let k=0;k<e;k++)I[k]=0,N[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:O,object:y,attributes:{},index:null}}function f(y,I,N,O){let k=r.attributes,Y=I.attributes,G=0,et=N.getAttributes();for(let W in et)if(et[W].location>=0){let dt=k[W],yt=Y[W];if(yt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),dt===void 0||dt.attribute!==yt||yt&&dt.data!==yt.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function p(y,I,N,O){let k={},Y=I.attributes,G=0,et=N.getAttributes();for(let W in et)if(et[W].location>=0){let dt=Y[W];dt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(dt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(dt=y.instanceColor));let yt={};yt.attribute=dt,dt&&dt.data&&(yt.data=dt.data),k[W]=yt,G++}r.attributes=k,r.attributesNum=G,r.index=O}function x(){let y=r.newAttributes;for(let I=0,N=y.length;I<N;I++)y[I]=0}function g(y){m(y,0)}function m(y,I){let N=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;N[y]=1,O[y]===0&&(s.enableVertexAttribArray(y),O[y]=1),k[y]!==I&&(s.vertexAttribDivisor(y,I),k[y]=I)}function b(){let y=r.newAttributes,I=r.enabledAttributes;for(let N=0,O=I.length;N<O;N++)I[N]!==y[N]&&(s.disableVertexAttribArray(N),I[N]=0)}function v(y,I,N,O,k,Y,G){G===!0?s.vertexAttribIPointer(y,I,N,k,Y):s.vertexAttribPointer(y,I,N,O,k,Y)}function _(y,I,N,O){x();let k=O.attributes,Y=N.getAttributes(),G=I.defaultAttributeValues;for(let et in Y){let W=Y[et];if(W.location>=0){let st=k[et];if(st===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){let dt=st.normalized,yt=st.itemSize,Ot=t.get(st);if(Ot===void 0)continue;let ie=Ot.buffer,$=Ot.type,K=Ot.bytesPerElement,ft=$===s.INT||$===s.UNSIGNED_INT||st.gpuType===Va;if(st.isInterleavedBufferAttribute){let lt=st.data,Rt=lt.stride,Ut=st.offset;if(lt.isInstancedInterleavedBuffer){for(let Vt=0;Vt<W.locationSize;Vt++)m(W.location+Vt,lt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Vt=0;Vt<W.locationSize;Vt++)g(W.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let Vt=0;Vt<W.locationSize;Vt++)v(W.location+Vt,yt/W.locationSize,$,dt,Rt*K,(Ut+yt/W.locationSize*Vt)*K,ft)}else{if(st.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)m(W.location+lt,st.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let lt=0;lt<W.locationSize;lt++)g(W.location+lt);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let lt=0;lt<W.locationSize;lt++)v(W.location+lt,yt/W.locationSize,$,dt,yt*K,yt/W.locationSize*lt*K,ft)}}else if(G!==void 0){let dt=G[et];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(W.location,dt);break;case 3:s.vertexAttrib3fv(W.location,dt);break;case 4:s.vertexAttrib4fv(W.location,dt);break;default:s.vertexAttrib1fv(W.location,dt)}}}}b()}function E(){A();for(let y in n){let I=n[y];for(let N in I){let O=I[N];for(let k in O)d(O[k].object),delete O[k];delete I[N]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let N in I){let O=I[N];for(let k in O)d(O[k].object),delete O[k];delete I[N]}delete n[y.id]}function S(y){for(let I in n){let N=n[I];if(N[y.id]===void 0)continue;let O=N[y.id];for(let k in O)d(O[k].object),delete O[k];delete N[y.id]}}function A(){M(),a=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function h0(s,t,e){let n;function i(c){n=c}function r(c,d){s.drawArrays(n,c,d),e.update(d,n,1)}function a(c,d,u){u!==0&&(s.drawArraysInstanced(n,c,d,u),e.update(d,n,u))}function o(c,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let f=0;for(let p=0;p<u;p++)f+=d[p];e.update(f,n,1)}function l(c,d,u,h){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],d[p],h[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=d[x]*h[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function u0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(S){return!(S!==Ke&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let A=S===Is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Xn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Pn&&!A)}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:w}}function d0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new On,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||i;return i=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?d(null):c();else{let b=r?0:n,v=b*4,_=m.clippingState||null;l.value=_,_=d(p,h,v,f);for(let E=0;E!==v;++E)_[E]=e[E];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,_=f;v!==x;++v,_+=4)a.copy(u[v]).applyMatrix4(b,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function f0(s){let t=new WeakMap;function e(a,o){return o===za?a.mapping=$i:o===ka&&(a.mapping=Zi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===za||o===ka)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new xa(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ls=4,lu=[.125,.215,.35,.446,.526,.582],ns=20,Kl=new Yi,cu=new Lt,Jl=null,Ql=0,jl=0,tc=!1,es=(1+Math.sqrt(5))/2,Ps=1/es,hu=[new L(-es,Ps,0),new L(es,Ps,0),new L(-Ps,0,es),new L(Ps,0,es),new L(0,es,-Ps),new L(0,es,Ps),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],To=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jl,Ql,jl),this._renderer.xr.enabled=tc,t.scissorTest=!1,Eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===Zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ne,minFilter:Ne,generateMipmaps:!1,type:Is,format:Ke,colorSpace:Ge,depthBuffer:!1},i=uu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p0(r)),this._blurMaterial=m0(r,t,e)}return i}_compileMaterial(t){let e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,Kl)}_sceneToCubeUV(t,e,n,i){let o=new De(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(cu),d.toneMapping=ui,d.autoClear=!1;let f=new Hn({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),p=new Nt(new Cn,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(cu),x=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):b===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let v=this._cubeSize;Eo(i,b*v,m>2?v:0,v,v),d.setRenderTarget(i),x&&d.render(p,o),d.render(t,o)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=h,d.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===$i||t.mapping===Zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=du());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Eo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Kl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=hu[(i-r-1)%hu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new Nt(this._lodPlanes[i],c),h=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ns-1),x=r/p,g=isFinite(r)?1+Math.floor(d*x):ns;g>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ns}`);let m=[],b=0;for(let S=0;S<ns;++S){let A=S/x,M=Math.exp(-A*A/2);m.push(M),S===0?b+=M:S<g&&(b+=2*M)}for(let S=0;S<m.length;S++)m[S]=m[S]/b;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=p,h.mipInt.value=v-n;let _=this._sizeLods[i],E=3*_*(i>v-Ls?i-v+Ls:0),w=4*(this._cubeSize-_);Eo(e,E,w,3*_,2*_),l.setRenderTarget(e),l.render(u,Kl)}};function p0(s){let t=[],e=[],n=[],i=s,r=s-Ls+1+lu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ls?l=lu[a-s+Ls-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,p=6,x=3,g=2,m=1,b=new Float32Array(x*p*f),v=new Float32Array(g*p*f),_=new Float32Array(m*p*f);for(let w=0;w<f;w++){let S=w%3*2/3-1,A=w>2?0:-1,M=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];b.set(M,x*p*w),v.set(h,g*p*w);let y=[w,w,w,w,w,w];_.set(y,m*p*w)}let E=new ue;E.setAttribute("position",new ge(b,x)),E.setAttribute("uv",new ge(v,g)),E.setAttribute("faceIndex",new ge(_,m)),t.push(E),i>Ls&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function uu(s,t,e){let n=new Ze(s,t,e);return n.texture.mapping=xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Eo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function m0(s,t,e){let n=new Float32Array(ns),i=new L(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function du(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function fu(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function hc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function g0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===za||l===ka,d=l===$i||l===Zi;if(c||d){let u=t.get(o),h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new To(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||d&&f&&i(f)?(e===null&&(e=new To(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function x0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ji("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function v0(s,t,e,n){let i={},r=new WeakMap;function a(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let p in h.attributes)t.remove(h.attributes[p]);h.removeEventListener("dispose",a),delete i[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(u,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,e.memory.geometries++),h}function l(u){let h=u.attributes;for(let f in h)t.update(h[f],s.ARRAY_BUFFER)}function c(u){let h=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let v=0,_=b.length;v<_;v+=3){let E=b[v+0],w=b[v+1],S=b[v+2];h.push(E,w,w,S,S,E)}}else if(p!==void 0){let b=p.array;x=p.version;for(let v=0,_=b.length/3-1;v<_;v+=3){let E=v+0,w=v+1,S=v+2;h.push(E,w,w,S,S,E)}}else return;let g=new(Xl(h)?rr:sr)(h,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function d(u){let h=r.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function _0(s,t,e){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*a),e.update(f,n,1)}function c(h,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,h*a,p),e.update(f,n,p))}function d(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(h,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)c(h[m]/a,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,x,0,p);let m=0;for(let b=0;b<p;b++)m+=f[b]*x[b];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function y0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function M0(s,t,e){let n=new WeakMap,i=new ce;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,h=n.get(o);if(h===void 0||h.count!==u){let M=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let _=o.attributes.position.count*v,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*E*4*u),S=new Hi(w,_,E,u);S.type=Pn,S.needsUpdate=!0;let A=v*4;for(let y=0;y<u;y++){let I=g[y],N=m[y],O=b[y],k=_*E*4*y;for(let Y=0;Y<I.count;Y++){let G=Y*A;f===!0&&(i.fromBufferAttribute(I,Y),w[k+G+0]=i.x,w[k+G+1]=i.y,w[k+G+2]=i.z,w[k+G+3]=0),p===!0&&(i.fromBufferAttribute(N,Y),w[k+G+4]=i.x,w[k+G+5]=i.y,w[k+G+6]=i.z,w[k+G+7]=0),x===!0&&(i.fromBufferAttribute(O,Y),w[k+G+8]=i.x,w[k+G+9]=i.y,w[k+G+10]=i.z,w[k+G+11]=O.itemSize===4?i.w:1)}}h={count:u,texture:S,size:new Et(_,E)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function S0(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,d=l.geometry,u=t.get(l,d);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Lu=new Fe,pu=new yi(1,1),Du=new Hi,Nu=new ma,Uu=new or,mu=[],gu=[],xu=new Float32Array(16),vu=new Float32Array(9),_u=new Float32Array(4);function Ns(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=mu[i];if(r===void 0&&(r=new Float32Array(i),mu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Re(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ce(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ro(s,t){let e=gu[t];e===void 0&&(e=new Int32Array(t),gu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function b0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function E0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2fv(this.addr,t),Ce(e,t)}}function w0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;s.uniform3fv(this.addr,t),Ce(e,t)}}function T0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4fv(this.addr,t),Ce(e,t)}}function A0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;_u.set(n),s.uniformMatrix2fv(this.addr,!1,_u),Ce(e,n)}}function R0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;vu.set(n),s.uniformMatrix3fv(this.addr,!1,vu),Ce(e,n)}}function C0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;xu.set(n),s.uniformMatrix4fv(this.addr,!1,xu),Ce(e,n)}}function I0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function P0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2iv(this.addr,t),Ce(e,t)}}function L0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3iv(this.addr,t),Ce(e,t)}}function D0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4iv(this.addr,t),Ce(e,t)}}function N0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function U0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2uiv(this.addr,t),Ce(e,t)}}function F0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3uiv(this.addr,t),Ce(e,t)}}function O0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4uiv(this.addr,t),Ce(e,t)}}function B0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(pu.compareFunction=Er,r=pu):r=Lu,e.setTexture2D(t||r,i)}function z0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Nu,i)}function k0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Uu,i)}function H0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Du,i)}function V0(s){switch(s){case 5126:return b0;case 35664:return E0;case 35665:return w0;case 35666:return T0;case 35674:return A0;case 35675:return R0;case 35676:return C0;case 5124:case 35670:return I0;case 35667:case 35671:return P0;case 35668:case 35672:return L0;case 35669:case 35673:return D0;case 5125:return N0;case 36294:return U0;case 36295:return F0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return H0}}function G0(s,t){s.uniform1fv(this.addr,t)}function W0(s,t){let e=Ns(t,this.size,2);s.uniform2fv(this.addr,e)}function X0(s,t){let e=Ns(t,this.size,3);s.uniform3fv(this.addr,e)}function q0(s,t){let e=Ns(t,this.size,4);s.uniform4fv(this.addr,e)}function Y0(s,t){let e=Ns(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $0(s,t){let e=Ns(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Z0(s,t){let e=Ns(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function K0(s,t){s.uniform1iv(this.addr,t)}function J0(s,t){s.uniform2iv(this.addr,t)}function Q0(s,t){s.uniform3iv(this.addr,t)}function j0(s,t){s.uniform4iv(this.addr,t)}function tg(s,t){s.uniform1uiv(this.addr,t)}function eg(s,t){s.uniform2uiv(this.addr,t)}function ng(s,t){s.uniform3uiv(this.addr,t)}function ig(s,t){s.uniform4uiv(this.addr,t)}function sg(s,t,e){let n=this.cache,i=t.length,r=Ro(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Lu,r[a])}function rg(s,t,e){let n=this.cache,i=t.length,r=Ro(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Nu,r[a])}function ag(s,t,e){let n=this.cache,i=t.length,r=Ro(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Uu,r[a])}function og(s,t,e){let n=this.cache,i=t.length,r=Ro(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Du,r[a])}function lg(s){switch(s){case 5126:return G0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return Y0;case 35675:return $0;case 35676:return Z0;case 5124:case 35670:return K0;case 35667:case 35671:return J0;case 35668:case 35672:return Q0;case 35669:case 35673:return j0;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}var nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=V0(e.type)}},ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lg(e.type)}},sc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},ec=/(\w+)(\])?(\[|\.)?/g;function yu(s,t){s.seq.push(t),s.map[t.id]=t}function cg(s,t,e){let n=s.name,i=n.length;for(ec.lastIndex=0;;){let r=ec.exec(n),a=ec.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){yu(e,c===void 0?new nc(o,s,t):new ic(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new sc(o),yu(e,u)),e=u}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);cg(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Mu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var hg=37297,ug=0;function dg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Su=new Ft;function fg(s){jt._getMatrix(Su,jt.workingColorSpace,s);let t=`mat3( ${Su.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(s)){case Qs:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function bu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+dg(s.getShaderSource(t),a)}else return i}function pg(s,t){let e=fg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mg(s,t){let e;switch(t){case Lh:e="Linear";break;case Dh:e="Reinhard";break;case Nh:e="Cineon";break;case Uh:e="ACESFilmic";break;case Oh:e="AgX";break;case Bh:e="Neutral";break;case Fh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wo=new L;function gg(){jt.getLuminanceCoefficients(wo);let s=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function vg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _g(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function wr(s){return s!==""}function Eu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(s){return s.replace(yg,Sg)}var Mg=new Map;function Sg(s,t){let e=kt[t];if(e===void 0){let n=Mg.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rc(e)}var bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(s){return s.replace(bg,Eg)}function Eg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Au(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Tg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case $i:case Zi:t="ENVMAP_TYPE_CUBE";break;case xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ag(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Zi:t="ENVMAP_MODE_REFRACTION";break}return t}function Rg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Pl:t="ENVMAP_BLENDING_MULTIPLY";break;case Ih:t="ENVMAP_BLENDING_MIX";break;case Ph:t="ENVMAP_BLENDING_ADD";break}return t}function Cg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ig(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=wg(e),c=Tg(e),d=Ag(e),u=Rg(e),h=Cg(e),f=xg(e),p=vg(r),x=i.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(wr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(wr).join(`
`),m.length>0&&(m+=`
`)):(g=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),m=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?kt.tonemapping_pars_fragment:"",e.toneMapping!==ui?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,pg("linearToOutputTexel",e.outputColorSpace),gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wr).join(`
`)),a=rc(a),a=Eu(a,e),a=wu(a,e),o=rc(o),o=Eu(o,e),o=wu(o,e),a=Tu(a),o=Tu(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=b+g+a,_=b+m+o,E=Mu(i,i.VERTEX_SHADER,v),w=Mu(i,i.FRAGMENT_SHADER,_);i.attachShader(x,E),i.attachShader(x,w),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function S(I){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(x).trim(),O=i.getShaderInfoLog(E).trim(),k=i.getShaderInfoLog(w).trim(),Y=!0,G=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,E,w);else{let et=bu(i,E,"vertex"),W=bu(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+et+`
`+W)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||k==="")&&(G=!1);G&&(I.diagnostics={runnable:Y,programLog:N,vertexShader:{log:O,prefix:g},fragmentShader:{log:k,prefix:m}})}i.deleteShader(E),i.deleteShader(w),A=new Ds(i,x),M=_g(i,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,hg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}var Pg=0,ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new oc(t),e.set(t,n)),n}},oc=class{constructor(t){this.id=Pg++,this.code=t,this.usedTimes=0}};function Lg(s,t,e,n,i,r,a){let o=new ir,l=new ac,c=new Set,d=[],u=i.logarithmicDepthBuffer,h=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,y,I,N,O){let k=N.fog,Y=O.geometry,G=M.isMeshStandardMaterial?N.environment:null,et=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),W=et&&et.mapping===xr?et.image.height:null,st=p[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=dt!==void 0?dt.length:0,Ot=0;Y.morphAttributes.position!==void 0&&(Ot=1),Y.morphAttributes.normal!==void 0&&(Ot=2),Y.morphAttributes.color!==void 0&&(Ot=3);let ie,$,K,ft;if(st){let ae=qn[st];ie=ae.vertexShader,$=ae.fragmentShader}else ie=M.vertexShader,$=M.fragmentShader,l.update(M),K=l.getVertexShaderID(M),ft=l.getFragmentShaderID(M);let lt=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),Ut=O.isInstancedMesh===!0,Vt=O.isBatchedMesh===!0,xe=!!M.map,Kt=!!M.matcap,Ee=!!et,D=!!M.aoMap,gn=!!M.lightMap,Yt=!!M.bumpMap,$t=!!M.normalMap,Mt=!!M.displacementMap,fe=!!M.emissiveMap,St=!!M.metalnessMap,P=!!M.roughnessMap,T=M.anisotropy>0,z=M.clearcoat>0,J=M.dispersion>0,j=M.iridescence>0,Z=M.sheen>0,_t=M.transmission>0,ct=T&&!!M.anisotropyMap,mt=z&&!!M.clearcoatMap,Jt=z&&!!M.clearcoatNormalMap,nt=z&&!!M.clearcoatRoughnessMap,gt=j&&!!M.iridescenceMap,At=j&&!!M.iridescenceThicknessMap,It=Z&&!!M.sheenColorMap,xt=Z&&!!M.sheenRoughnessMap,Zt=!!M.specularMap,zt=!!M.specularColorMap,he=!!M.specularIntensityMap,U=_t&&!!M.transmissionMap,at=_t&&!!M.thicknessMap,X=!!M.gradientMap,Q=!!M.alphaMap,ut=M.alphaTest>0,ht=!!M.alphaHash,Bt=!!M.extensions,Me=ui;M.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Me=s.toneMapping);let ke={shaderID:st,shaderType:M.type,shaderName:M.name,vertexShader:ie,fragmentShader:$,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:ft,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Vt,batchingColor:Vt&&O._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&O.instanceColor!==null,instancingMorph:Ut&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ge,alphaToCoverage:!!M.alphaToCoverage,map:xe,matcap:Kt,envMap:Ee,envMapMode:Ee&&et.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:gn,bumpMap:Yt,normalMap:$t,displacementMap:h&&Mt,emissiveMap:fe,normalMapObjectSpace:$t&&M.normalMapType===Gh,normalMapTangentSpace:$t&&M.normalMapType===Vh,metalnessMap:St,roughnessMap:P,anisotropy:T,anisotropyMap:ct,clearcoat:z,clearcoatMap:mt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:j,iridescenceMap:gt,iridescenceThicknessMap:At,sheen:Z,sheenColorMap:It,sheenRoughnessMap:xt,specularMap:Zt,specularColorMap:zt,specularIntensityMap:he,transmission:_t,transmissionMap:U,thicknessMap:at,gradientMap:X,opaque:M.transparent===!1&&M.blending===Oi&&M.alphaToCoverage===!1,alphaMap:Q,alphaTest:ut,alphaHash:ht,combine:M.combine,mapUv:xe&&x(M.map.channel),aoMapUv:D&&x(M.aoMap.channel),lightMapUv:gn&&x(M.lightMap.channel),bumpMapUv:Yt&&x(M.bumpMap.channel),normalMapUv:$t&&x(M.normalMap.channel),displacementMapUv:Mt&&x(M.displacementMap.channel),emissiveMapUv:fe&&x(M.emissiveMap.channel),metalnessMapUv:St&&x(M.metalnessMap.channel),roughnessMapUv:P&&x(M.roughnessMap.channel),anisotropyMapUv:ct&&x(M.anisotropyMap.channel),clearcoatMapUv:mt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:At&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:It&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:xt&&x(M.sheenRoughnessMap.channel),specularMapUv:Zt&&x(M.specularMap.channel),specularColorMapUv:zt&&x(M.specularColorMap.channel),specularIntensityMapUv:he&&x(M.specularIntensityMap.channel),transmissionMapUv:U&&x(M.transmissionMap.channel),thicknessMapUv:at&&x(M.thicknessMap.channel),alphaMapUv:Q&&x(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&($t||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(xe||Q),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ot,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Me,decodeVideoTexture:xe&&M.map.isVideoTexture===!0&&jt.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&jt.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===de,flipSided:M.side===Oe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Bt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&M.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function m(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)y.push(I),y.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(b(y,M),v(y,M),y.push(s.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function v(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){let y=p[M.type],I;if(y){let N=qn[y];I=nu.clone(N.uniforms)}else I=M.uniforms;return I}function E(M,y){let I;for(let N=0,O=d.length;N<O;N++){let k=d[N];if(k.cacheKey===y){I=k,++I.usedTimes;break}}return I===void 0&&(I=new Ig(s,y,M,r),d.push(I)),I}function w(M){if(--M.usedTimes===0){let y=d.indexOf(M);d[y]=d[d.length-1],d.pop(),M.destroy()}}function S(M){l.remove(M)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:E,releaseProgram:w,releaseShaderCache:S,programs:d,dispose:A}}function Dg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ng(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ru(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Cu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,h,f,p,x,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:h,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function o(u,h,f,p,x,g){let m=a(u,h,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,h,f,p,x,g){let m=a(u,h,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,h){e.length>1&&e.sort(u||Ng),n.length>1&&n.sort(h||Ru),i.length>1&&i.sort(h||Ru)}function d(){for(let u=t,h=s.length;u<h;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:d,sort:c}}function Ug(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Cu,s.set(n,[a])):i>=r.length?(a=new Cu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Fg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Lt};break;case"SpotLight":e={position:new L,direction:new L,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function Og(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Bg=0;function zg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function kg(s){let t=new Fg,e=Og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new ne,a=new ne;function o(c){let d=0,u=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,b=0,v=0,_=0,E=0,w=0,S=0;c.sort(zg);for(let M=0,y=c.length;M<y;M++){let I=c[M],N=I.color,O=I.intensity,k=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=N.r*O,u+=N.g*O,h+=N.b*O;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],O);S++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let et=I.shadow,W=e.get(I);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=G,f++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(N).multiplyScalar(O),G.distance=k,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[x]=G;let et=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,et.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[x]=et.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=Y,_++}x++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(N).multiplyScalar(O),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=G,g++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let et=I.shadow,W=e.get(I);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,W.shadowCameraNear=et.camera.near,W.shadowCameraFar=et.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=I.shadow.matrix,v++}n.point[p]=G,p++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(O),G.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[m]=G,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;let A=n.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==b||A.numPointShadows!==v||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,A.directionalLength=f,A.pointLength=p,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=b,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=S,n.version=Bg++)}function l(c,d){let u=0,h=0,f=0,p=0,x=0,g=d.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let v=c[m];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Iu(s){let t=new kg(s),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function a(d){n.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Hg(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Iu(s),t.set(i,[o])):r>=a.length?(o=new Iu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Wg(s,t,e){let n=new cr,i=new Et,r=new Et,a=new ce,o=new _a({depthPacking:Hh}),l=new ya,c={},d=e.maxTextureSize,u={[dn]:Oe,[Oe]:dn,[de]:de},h=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Vg,fragmentShader:Gg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new ue;p.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Nt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rl;let m=this.type;this.render=function(w,S,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let M=s.getRenderTarget(),y=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(hi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==Wn&&this.type===Wn,k=m===Wn&&this.type!==Wn;for(let Y=0,G=w.length;Y<G;Y++){let et=w[Y],W=et.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let st=W.getFrameExtents();if(i.multiply(st),r.copy(W.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/st.x),i.x=r.x*st.x,W.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/st.y),i.y=r.y*st.y,W.mapSize.y=r.y)),W.map===null||O===!0||k===!0){let yt=this.type!==Wn?{minFilter:en,magFilter:en}:{};W.map!==null&&W.map.dispose(),W.map=new Ze(i.x,i.y,yt),W.map.texture.name=et.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let dt=W.getViewportCount();for(let yt=0;yt<dt;yt++){let Ot=W.getViewport(yt);a.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),N.viewport(a),W.updateMatrices(et,yt),n=W.getFrustum(),_(S,A,W.camera,et,this.type)}W.isPointLightShadow!==!0&&this.type===Wn&&b(W,A),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(M,y,I)};function b(w,S){let A=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ze(i.x,i.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(S,null,A,h,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(S,null,A,f,x,null)}function v(w,S,A,M){let y=null,I=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)y=I;else if(y=A.isPointLight===!0?l:o,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let N=y.uuid,O=S.uuid,k=c[N];k===void 0&&(k={},c[N]=k);let Y=k[O];Y===void 0&&(Y=y.clone(),k[O]=Y,S.addEventListener("dispose",E)),y=Y}if(y.visible=S.visible,y.wireframe=S.wireframe,M===Wn?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:u[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=s.properties.get(y);N.light=A}return y}function _(w,S,A,M,y){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Wn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let O=t.update(w),k=w.material;if(Array.isArray(k)){let Y=O.groups;for(let G=0,et=Y.length;G<et;G++){let W=Y[G],st=k[W.materialIndex];if(st&&st.visible){let dt=v(w,st,M,y);w.onBeforeShadow(s,w,S,A,O,dt,W),s.renderBufferDirect(A,null,O,dt,w,W),w.onAfterShadow(s,w,S,A,O,dt,W)}}}else if(k.visible){let Y=v(w,k,M,y);w.onBeforeShadow(s,w,S,A,O,Y,null),s.renderBufferDirect(A,null,O,Y,w,null),w.onAfterShadow(s,w,S,A,O,Y,null)}}let N=w.children;for(let O=0,k=N.length;O<k;O++)_(N[O],S,A,M,y)}function E(w){w.target.removeEventListener("dispose",E);for(let A in c){let M=c[A],y=w.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var Xg={[La]:Da,[Na]:Oa,[Ua]:Ba,[Bi]:Fa,[Da]:La,[Oa]:Na,[Ba]:Ua,[Fa]:Bi};function qg(s,t){function e(){let U=!1,at=new ce,X=null,Q=new ce(0,0,0,0);return{setMask:function(ut){X!==ut&&!U&&(s.colorMask(ut,ut,ut,ut),X=ut)},setLocked:function(ut){U=ut},setClear:function(ut,ht,Bt,Me,ke){ke===!0&&(ut*=Me,ht*=Me,Bt*=Me),at.set(ut,ht,Bt,Me),Q.equals(at)===!1&&(s.clearColor(ut,ht,Bt,Me),Q.copy(at))},reset:function(){U=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let U=!1,at=!1,X=null,Q=null,ut=null;return{setReversed:function(ht){if(at!==ht){let Bt=t.get("EXT_clip_control");at?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let Me=ut;ut=null,this.setClear(Me)}at=ht},getReversed:function(){return at},setTest:function(ht){ht?lt(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(ht){X!==ht&&!U&&(s.depthMask(ht),X=ht)},setFunc:function(ht){if(at&&(ht=Xg[ht]),Q!==ht){switch(ht){case La:s.depthFunc(s.NEVER);break;case Da:s.depthFunc(s.ALWAYS);break;case Na:s.depthFunc(s.LESS);break;case Bi:s.depthFunc(s.LEQUAL);break;case Ua:s.depthFunc(s.EQUAL);break;case Fa:s.depthFunc(s.GEQUAL);break;case Oa:s.depthFunc(s.GREATER);break;case Ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=ht}},setLocked:function(ht){U=ht},setClear:function(ht){ut!==ht&&(at&&(ht=1-ht),s.clearDepth(ht),ut=ht)},reset:function(){U=!1,X=null,Q=null,ut=null,at=!1}}}function i(){let U=!1,at=null,X=null,Q=null,ut=null,ht=null,Bt=null,Me=null,ke=null;return{setTest:function(ae){U||(ae?lt(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(ae){at!==ae&&!U&&(s.stencilMask(ae),at=ae)},setFunc:function(ae,bn,Kn){(X!==ae||Q!==bn||ut!==Kn)&&(s.stencilFunc(ae,bn,Kn),X=ae,Q=bn,ut=Kn)},setOp:function(ae,bn,Kn){(ht!==ae||Bt!==bn||Me!==Kn)&&(s.stencilOp(ae,bn,Kn),ht=ae,Bt=bn,Me=Kn)},setLocked:function(ae){U=ae},setClear:function(ae){ke!==ae&&(s.clearStencil(ae),ke=ae)},reset:function(){U=!1,at=null,X=null,Q=null,ut=null,ht=null,Bt=null,Me=null,ke=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,d={},u={},h=new WeakMap,f=[],p=null,x=!1,g=null,m=null,b=null,v=null,_=null,E=null,w=null,S=new Lt(0,0,0),A=0,M=!1,y=null,I=null,N=null,O=null,k=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,et=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=et>=1):W.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=et>=2);let st=null,dt={},yt=s.getParameter(s.SCISSOR_BOX),Ot=s.getParameter(s.VIEWPORT),ie=new ce().fromArray(yt),$=new ce().fromArray(Ot);function K(U,at,X,Q){let ut=new Uint8Array(4),ht=s.createTexture();s.bindTexture(U,ht),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<X;Bt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(at+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return ht}let ft={};ft[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(s.DEPTH_TEST),a.setFunc(Bi),Yt(!1),$t(Al),lt(s.CULL_FACE),D(hi);function lt(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function Rt(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function Ut(U,at){return u[U]!==at?(s.bindFramebuffer(U,at),u[U]=at,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=at),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Vt(U,at){let X=f,Q=!1;if(U){X=h.get(at),X===void 0&&(X=[],h.set(at,X));let ut=U.textures;if(X.length!==ut.length||X[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Bt=ut.length;ht<Bt;ht++)X[ht]=s.COLOR_ATTACHMENT0+ht;X.length=ut.length,Q=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,Q=!0);Q&&s.drawBuffers(X)}function xe(U){return p!==U?(s.useProgram(U),p=U,!0):!1}let Kt={[_i]:s.FUNC_ADD,[fh]:s.FUNC_SUBTRACT,[ph]:s.FUNC_REVERSE_SUBTRACT};Kt[mh]=s.MIN,Kt[gh]=s.MAX;let Ee={[xh]:s.ZERO,[vh]:s.ONE,[_h]:s.SRC_COLOR,[la]:s.SRC_ALPHA,[wh]:s.SRC_ALPHA_SATURATE,[bh]:s.DST_COLOR,[Mh]:s.DST_ALPHA,[yh]:s.ONE_MINUS_SRC_COLOR,[ca]:s.ONE_MINUS_SRC_ALPHA,[Eh]:s.ONE_MINUS_DST_COLOR,[Sh]:s.ONE_MINUS_DST_ALPHA,[Th]:s.CONSTANT_COLOR,[Ah]:s.ONE_MINUS_CONSTANT_COLOR,[Rh]:s.CONSTANT_ALPHA,[Ch]:s.ONE_MINUS_CONSTANT_ALPHA};function D(U,at,X,Q,ut,ht,Bt,Me,ke,ae){if(U===hi){x===!0&&(Rt(s.BLEND),x=!1);return}if(x===!1&&(lt(s.BLEND),x=!0),U!==dh){if(U!==g||ae!==M){if((m!==_i||_!==_i)&&(s.blendEquation(s.FUNC_ADD),m=_i,_=_i),ae)switch(U){case Oi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ei:s.blendFunc(s.ONE,s.ONE);break;case Cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Il:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ei:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Il:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,v=null,E=null,w=null,S.set(0,0,0),A=0,g=U,M=ae}return}ut=ut||at,ht=ht||X,Bt=Bt||Q,(at!==m||ut!==_)&&(s.blendEquationSeparate(Kt[at],Kt[ut]),m=at,_=ut),(X!==b||Q!==v||ht!==E||Bt!==w)&&(s.blendFuncSeparate(Ee[X],Ee[Q],Ee[ht],Ee[Bt]),b=X,v=Q,E=ht,w=Bt),(Me.equals(S)===!1||ke!==A)&&(s.blendColor(Me.r,Me.g,Me.b,ke),S.copy(Me),A=ke),g=U,M=!1}function gn(U,at){U.side===de?Rt(s.CULL_FACE):lt(s.CULL_FACE);let X=U.side===Oe;at&&(X=!X),Yt(X),U.blending===Oi&&U.transparent===!1?D(hi):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Q=U.stencilWrite;o.setTest(Q),Q&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(U){y!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),y=U)}function $t(U){U!==ch?(lt(s.CULL_FACE),U!==I&&(U===Al?s.cullFace(s.BACK):U===hh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),I=U}function Mt(U){U!==N&&(G&&s.lineWidth(U),N=U)}function fe(U,at,X){U?(lt(s.POLYGON_OFFSET_FILL),(O!==at||k!==X)&&(s.polygonOffset(at,X),O=at,k=X)):Rt(s.POLYGON_OFFSET_FILL)}function St(U){U?lt(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function P(U){U===void 0&&(U=s.TEXTURE0+Y-1),st!==U&&(s.activeTexture(U),st=U)}function T(U,at,X){X===void 0&&(st===null?X=s.TEXTURE0+Y-1:X=st);let Q=dt[X];Q===void 0&&(Q={type:void 0,texture:void 0},dt[X]=Q),(Q.type!==U||Q.texture!==at)&&(st!==X&&(s.activeTexture(X),st=X),s.bindTexture(U,at||ft[U]),Q.type=U,Q.texture=at)}function z(){let U=dt[st];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Jt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(U){ie.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),ie.copy(U))}function xt(U){$.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function Zt(U,at){let X=c.get(at);X===void 0&&(X=new WeakMap,c.set(at,X));let Q=X.get(U);Q===void 0&&(Q=s.getUniformBlockIndex(at,U.name),X.set(U,Q))}function zt(U,at){let Q=c.get(at).get(U);l.get(at)!==Q&&(s.uniformBlockBinding(at,Q,U.__bindingPointIndex),l.set(at,Q))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},st=null,dt={},u={},h=new WeakMap,f=[],p=null,x=!1,g=null,m=null,b=null,v=null,_=null,E=null,w=null,S=new Lt(0,0,0),A=0,M=!1,y=null,I=null,N=null,O=null,k=null,ie.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Rt,bindFramebuffer:Ut,drawBuffers:Vt,useProgram:xe,setBlending:D,setMaterial:gn,setFlipSided:Yt,setCullFace:$t,setLineWidth:Mt,setPolygonOffset:fe,setScissorTest:St,activeTexture:P,bindTexture:T,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:j,texImage2D:gt,texImage3D:At,updateUBOMapping:Zt,uniformBlockBinding:zt,texStorage2D:Jt,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:_t,compressedTexSubImage2D:ct,compressedTexSubImage3D:mt,scissor:It,viewport:xt,reset:he}}function Yg(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,d=new WeakMap,u,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return f?new OffscreenCanvas(P,T):tr("canvas")}function x(P,T,z){let J=1,j=St(P);if((j.width>z||j.height>z)&&(J=z/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor(J*j.width),_t=Math.floor(J*j.height);u===void 0&&(u=p(Z,_t));let ct=T?p(Z,_t):u;return ct.width=Z,ct.height=_t,ct.getContext("2d").drawImage(P,0,0,Z,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+_t+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(P,T,z,J,j=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=T;if(T===s.RED&&(z===s.FLOAT&&(Z=s.R32F),z===s.HALF_FLOAT&&(Z=s.R16F),z===s.UNSIGNED_BYTE&&(Z=s.R8)),T===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.R8UI),z===s.UNSIGNED_SHORT&&(Z=s.R16UI),z===s.UNSIGNED_INT&&(Z=s.R32UI),z===s.BYTE&&(Z=s.R8I),z===s.SHORT&&(Z=s.R16I),z===s.INT&&(Z=s.R32I)),T===s.RG&&(z===s.FLOAT&&(Z=s.RG32F),z===s.HALF_FLOAT&&(Z=s.RG16F),z===s.UNSIGNED_BYTE&&(Z=s.RG8)),T===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RG8UI),z===s.UNSIGNED_SHORT&&(Z=s.RG16UI),z===s.UNSIGNED_INT&&(Z=s.RG32UI),z===s.BYTE&&(Z=s.RG8I),z===s.SHORT&&(Z=s.RG16I),z===s.INT&&(Z=s.RG32I)),T===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),z===s.UNSIGNED_INT&&(Z=s.RGB32UI),z===s.BYTE&&(Z=s.RGB8I),z===s.SHORT&&(Z=s.RGB16I),z===s.INT&&(Z=s.RGB32I)),T===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),z===s.UNSIGNED_INT&&(Z=s.RGBA32UI),z===s.BYTE&&(Z=s.RGBA8I),z===s.SHORT&&(Z=s.RGBA16I),z===s.INT&&(Z=s.RGBA32I)),T===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),T===s.RGBA){let _t=j?Qs:jt.getTransfer(J);z===s.FLOAT&&(Z=s.RGBA32F),z===s.HALF_FLOAT&&(Z=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Z=_t===le?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(P,T){let z;return P?T===null||T===In||T===Ki?z=s.DEPTH24_STENCIL8:T===Pn?z=s.DEPTH32F_STENCIL8:T===Cs&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===In||T===Ki?z=s.DEPTH_COMPONENT24:T===Pn?z=s.DEPTH_COMPONENT32F:T===Cs&&(z=s.DEPTH_COMPONENT16),z}function E(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==en&&P.minFilter!==Ne?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function w(P){let T=P.target;T.removeEventListener("dispose",w),A(T),T.isVideoTexture&&d.delete(T)}function S(P){let T=P.target;T.removeEventListener("dispose",S),y(T)}function A(P){let T=n.get(P);if(T.__webglInit===void 0)return;let z=P.source,J=h.get(z);if(J){let j=J[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(P),Object.keys(J).length===0&&h.delete(z)}n.remove(P)}function M(P){let T=n.get(P);s.deleteTexture(T.__webglTexture);let z=P.source,J=h.get(z);delete J[T.__cacheKey],a.memory.textures--}function y(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let j=0;j<T.__webglFramebuffer[J].length;j++)s.deleteFramebuffer(T.__webglFramebuffer[J][j]);else s.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)s.deleteFramebuffer(T.__webglFramebuffer[J]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let z=P.textures;for(let J=0,j=z.length;J<j;J++){let Z=n.get(z[J]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(z[J])}n.remove(P)}let I=0;function N(){I=0}function O(){let P=I;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),I+=1,P}function k(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Y(P,T){let z=n.get(P);if(P.isVideoTexture&&Mt(P),P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){let J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,P,T);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+T)}function G(P,T){let z=n.get(P);if(P.version>0&&z.__version!==P.version){$(z,P,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+T)}function et(P,T){let z=n.get(P);if(P.version>0&&z.__version!==P.version){$(z,P,T);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+T)}function W(P,T){let z=n.get(P);if(P.version>0&&z.__version!==P.version){K(z,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+T)}let st={[zi]:s.REPEAT,[Bn]:s.CLAMP_TO_EDGE,[ha]:s.MIRRORED_REPEAT},dt={[en]:s.NEAREST,[zh]:s.NEAREST_MIPMAP_NEAREST,[vr]:s.NEAREST_MIPMAP_LINEAR,[Ne]:s.LINEAR,[Ha]:s.LINEAR_MIPMAP_NEAREST,[mn]:s.LINEAR_MIPMAP_LINEAR},yt={[Wh]:s.NEVER,[Kh]:s.ALWAYS,[Xh]:s.LESS,[Er]:s.LEQUAL,[qh]:s.EQUAL,[Zh]:s.GEQUAL,[Yh]:s.GREATER,[$h]:s.NOTEQUAL};function Ot(P,T){if(T.type===Pn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ne||T.magFilter===Ha||T.magFilter===vr||T.magFilter===mn||T.minFilter===Ne||T.minFilter===Ha||T.minFilter===vr||T.minFilter===mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,st[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,st[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,st[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,dt[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,dt[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,yt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==vr&&T.minFilter!==mn||T.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ie(P,T){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",w));let J=T.source,j=h.get(J);j===void 0&&(j={},h.set(J,j));let Z=k(T);if(Z!==P.__cacheKey){j[Z]===void 0&&(j[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[Z].usedTimes++;let _t=j[P.__cacheKey];_t!==void 0&&(j[P.__cacheKey].usedTimes--,_t.usedTimes===0&&M(T)),P.__cacheKey=Z,P.__webglTexture=j[Z].texture}return z}function $(P,T,z){let J=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=s.TEXTURE_3D);let j=ie(P,T),Z=T.source;e.bindTexture(J,P.__webglTexture,s.TEXTURE0+z);let _t=n.get(Z);if(Z.version!==_t.__version||j===!0){e.activeTexture(s.TEXTURE0+z);let ct=jt.getPrimaries(jt.workingColorSpace),mt=T.colorSpace===Mn?null:jt.getPrimaries(T.colorSpace),Jt=T.colorSpace===Mn||ct===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let nt=x(T.image,!1,i.maxTextureSize);nt=fe(T,nt);let gt=r.convert(T.format,T.colorSpace),At=r.convert(T.type),It=v(T.internalFormat,gt,At,T.colorSpace,T.isVideoTexture);Ot(J,T);let xt,Zt=T.mipmaps,zt=T.isVideoTexture!==!0,he=_t.__version===void 0||j===!0,U=Z.dataReady,at=E(T,nt);if(T.isDepthTexture)It=_(T.format===ki,T.type),he&&(zt?e.texStorage2D(s.TEXTURE_2D,1,It,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,It,nt.width,nt.height,0,gt,At,null));else if(T.isDataTexture)if(Zt.length>0){zt&&he&&e.texStorage2D(s.TEXTURE_2D,at,It,Zt[0].width,Zt[0].height);for(let X=0,Q=Zt.length;X<Q;X++)xt=Zt[X],zt?U&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,xt.width,xt.height,gt,At,xt.data):e.texImage2D(s.TEXTURE_2D,X,It,xt.width,xt.height,0,gt,At,xt.data);T.generateMipmaps=!1}else zt?(he&&e.texStorage2D(s.TEXTURE_2D,at,It,nt.width,nt.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,gt,At,nt.data)):e.texImage2D(s.TEXTURE_2D,0,It,nt.width,nt.height,0,gt,At,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){zt&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,It,Zt[0].width,Zt[0].height,nt.depth);for(let X=0,Q=Zt.length;X<Q;X++)if(xt=Zt[X],T.format!==Ke)if(gt!==null)if(zt){if(U)if(T.layerUpdates.size>0){let ut=Zl(xt.width,xt.height,T.format,T.type);for(let ht of T.layerUpdates){let Bt=xt.data.subarray(ht*ut/xt.data.BYTES_PER_ELEMENT,(ht+1)*ut/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,ht,xt.width,xt.height,1,gt,Bt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,nt.depth,gt,xt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,It,xt.width,xt.height,nt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,nt.depth,gt,At,xt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,X,It,xt.width,xt.height,nt.depth,0,gt,At,xt.data)}else{zt&&he&&e.texStorage2D(s.TEXTURE_2D,at,It,Zt[0].width,Zt[0].height);for(let X=0,Q=Zt.length;X<Q;X++)xt=Zt[X],T.format!==Ke?gt!==null?zt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,xt.width,xt.height,gt,xt.data):e.compressedTexImage2D(s.TEXTURE_2D,X,It,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?U&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,xt.width,xt.height,gt,At,xt.data):e.texImage2D(s.TEXTURE_2D,X,It,xt.width,xt.height,0,gt,At,xt.data)}else if(T.isDataArrayTexture)if(zt){if(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,It,nt.width,nt.height,nt.depth),U)if(T.layerUpdates.size>0){let X=Zl(nt.width,nt.height,T.format,T.type);for(let Q of T.layerUpdates){let ut=nt.data.subarray(Q*X/nt.data.BYTES_PER_ELEMENT,(Q+1)*X/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,nt.width,nt.height,1,gt,At,ut)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,At,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,It,nt.width,nt.height,nt.depth,0,gt,At,nt.data);else if(T.isData3DTexture)zt?(he&&e.texStorage3D(s.TEXTURE_3D,at,It,nt.width,nt.height,nt.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,At,nt.data)):e.texImage3D(s.TEXTURE_3D,0,It,nt.width,nt.height,nt.depth,0,gt,At,nt.data);else if(T.isFramebufferTexture){if(he)if(zt)e.texStorage2D(s.TEXTURE_2D,at,It,nt.width,nt.height);else{let X=nt.width,Q=nt.height;for(let ut=0;ut<at;ut++)e.texImage2D(s.TEXTURE_2D,ut,It,X,Q,0,gt,At,null),X>>=1,Q>>=1}}else if(Zt.length>0){if(zt&&he){let X=St(Zt[0]);e.texStorage2D(s.TEXTURE_2D,at,It,X.width,X.height)}for(let X=0,Q=Zt.length;X<Q;X++)xt=Zt[X],zt?U&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,gt,At,xt):e.texImage2D(s.TEXTURE_2D,X,It,gt,At,xt);T.generateMipmaps=!1}else if(zt){if(he){let X=St(nt);e.texStorage2D(s.TEXTURE_2D,at,It,X.width,X.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,At,nt)}else e.texImage2D(s.TEXTURE_2D,0,It,gt,At,nt);g(T)&&m(J),_t.__version=Z.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function K(P,T,z){if(T.image.length!==6)return;let J=ie(P,T),j=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+z);let Z=n.get(j);if(j.version!==Z.__version||J===!0){e.activeTexture(s.TEXTURE0+z);let _t=jt.getPrimaries(jt.workingColorSpace),ct=T.colorSpace===Mn?null:jt.getPrimaries(T.colorSpace),mt=T.colorSpace===Mn||_t===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Jt=T.isCompressedTexture||T.image[0].isCompressedTexture,nt=T.image[0]&&T.image[0].isDataTexture,gt=[];for(let Q=0;Q<6;Q++)!Jt&&!nt?gt[Q]=x(T.image[Q],!0,i.maxCubemapSize):gt[Q]=nt?T.image[Q].image:T.image[Q],gt[Q]=fe(T,gt[Q]);let At=gt[0],It=r.convert(T.format,T.colorSpace),xt=r.convert(T.type),Zt=v(T.internalFormat,It,xt,T.colorSpace),zt=T.isVideoTexture!==!0,he=Z.__version===void 0||J===!0,U=j.dataReady,at=E(T,At);Ot(s.TEXTURE_CUBE_MAP,T);let X;if(Jt){zt&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Zt,At.width,At.height);for(let Q=0;Q<6;Q++){X=gt[Q].mipmaps;for(let ut=0;ut<X.length;ut++){let ht=X[ut];T.format!==Ke?It!==null?zt?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,ht.width,ht.height,It,ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,Zt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,ht.width,ht.height,It,xt,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,Zt,ht.width,ht.height,0,It,xt,ht.data)}}}else{if(X=T.mipmaps,zt&&he){X.length>0&&at++;let Q=St(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Zt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(nt){zt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,gt[Q].width,gt[Q].height,It,xt,gt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Zt,gt[Q].width,gt[Q].height,0,It,xt,gt[Q].data);for(let ut=0;ut<X.length;ut++){let Bt=X[ut].image[Q].image;zt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,Bt.width,Bt.height,It,xt,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,Zt,Bt.width,Bt.height,0,It,xt,Bt.data)}}else{zt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,It,xt,gt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Zt,It,xt,gt[Q]);for(let ut=0;ut<X.length;ut++){let ht=X[ut];zt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,It,xt,ht.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,Zt,It,xt,ht.image[Q])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),Z.__version=j.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ft(P,T,z,J,j,Z){let _t=r.convert(z.format,z.colorSpace),ct=r.convert(z.type),mt=v(z.internalFormat,_t,ct,z.colorSpace),Jt=n.get(T),nt=n.get(z);if(nt.__renderTarget=T,!Jt.__hasExternalTextures){let gt=Math.max(1,T.width>>Z),At=Math.max(1,T.height>>Z);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,Z,mt,gt,At,T.depth,0,_t,ct,null):e.texImage2D(j,Z,mt,gt,At,0,_t,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),$t(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,j,nt.__webglTexture,0,Yt(T)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,j,nt.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(P,T,z){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let J=T.depthTexture,j=J&&J.isDepthTexture?J.type:null,Z=_(T.stencilBuffer,j),_t=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=Yt(T);$t(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,Z,T.width,T.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,Z,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Z,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,P)}else{let J=T.textures;for(let j=0;j<J.length;j++){let Z=J[j],_t=r.convert(Z.format,Z.colorSpace),ct=r.convert(Z.type),mt=v(Z.internalFormat,_t,ct,Z.colorSpace),Jt=Yt(T);z&&$t(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt,mt,T.width,T.height):$t(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Jt,mt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,mt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Y(T.depthTexture,0);let j=J.__webglTexture,Z=Yt(T);if(T.depthTexture.format===Fi)$t(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(T.depthTexture.format===ki)$t(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ut(P){let T=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=J}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Rt(T.__webglFramebuffer,P)}else if(z){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=s.createRenderbuffer(),lt(T.__webglDepthbuffer[J],P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),lt(T.__webglDepthbuffer,P,!1);else{let J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,j)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vt(P,T,z){let J=n.get(P);T!==void 0&&ft(J.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Ut(P)}function xe(P){let T=P.texture,z=n.get(P),J=n.get(T);P.addEventListener("dispose",S);let j=P.textures,Z=P.isWebGLCubeRenderTarget===!0,_t=j.length>1;if(_t||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=T.version,a.memory.textures++),Z){z.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[ct]=[];for(let mt=0;mt<T.mipmaps.length;mt++)z.__webglFramebuffer[ct][mt]=s.createFramebuffer()}else z.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let ct=0;ct<T.mipmaps.length;ct++)z.__webglFramebuffer[ct]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(_t)for(let ct=0,mt=j.length;ct<mt;ct++){let Jt=n.get(j[ct]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&$t(P)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ct=0;ct<j.length;ct++){let mt=j[ct];z.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ct]);let Jt=r.convert(mt.format,mt.colorSpace),nt=r.convert(mt.type),gt=v(mt.internalFormat,Jt,nt,mt.colorSpace,P.isXRRenderTarget===!0),At=Yt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,gt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,z.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Ot(s.TEXTURE_CUBE_MAP,T);for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)ft(z.__webglFramebuffer[ct][mt],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt);else ft(z.__webglFramebuffer[ct],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(T)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let ct=0,mt=j.length;ct<mt;ct++){let Jt=j[ct],nt=n.get(Jt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),Ot(s.TEXTURE_2D,Jt),ft(z.__webglFramebuffer,P,Jt,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),g(Jt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,J.__webglTexture),Ot(ct,T),T.mipmaps&&T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)ft(z.__webglFramebuffer[mt],P,T,s.COLOR_ATTACHMENT0,ct,mt);else ft(z.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,ct,0);g(T)&&m(ct),e.unbindTexture()}P.depthBuffer&&Ut(P)}function Kt(P){let T=P.textures;for(let z=0,J=T.length;z<J;z++){let j=T[z];if(g(j)){let Z=b(P),_t=n.get(j).__webglTexture;e.bindTexture(Z,_t),m(Z),e.unbindTexture()}}}let Ee=[],D=[];function gn(P){if(P.samples>0){if($t(P)===!1){let T=P.textures,z=P.width,J=P.height,j=s.COLOR_BUFFER_BIT,Z=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=n.get(P),ct=T.length>1;if(ct)for(let mt=0;mt<T.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let mt=0;mt<T.length;mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[mt]);let Jt=n.get(T[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Jt,0)}s.blitFramebuffer(0,0,z,J,0,0,z,J,j,s.NEAREST),l===!0&&(Ee.length=0,D.length=0,Ee.push(s.COLOR_ATTACHMENT0+mt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ee.push(Z),D.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let mt=0;mt<T.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,_t.__webglColorRenderbuffer[mt]);let Jt=n.get(T[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,Jt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Yt(P){return Math.min(i.maxSamples,P.samples)}function $t(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Mt(P){let T=a.render.frame;d.get(P)!==T&&(d.set(P,T),P.update())}function fe(P,T){let z=P.colorSpace,J=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Ge&&z!==Mn&&(jt.getTransfer(z)===le?(J!==Ke||j!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function St(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=et,this.setTextureCube=W,this.rebindTextures=Vt,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=gn,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=$t}function $g(s,t){function e(n,i=Mn){let r,a=jt.getTransfer(i);if(n===Xn)return s.UNSIGNED_BYTE;if(n===Ga)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ul)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return s.BYTE;if(n===Nl)return s.SHORT;if(n===Cs)return s.UNSIGNED_SHORT;if(n===Va)return s.INT;if(n===In)return s.UNSIGNED_INT;if(n===Pn)return s.FLOAT;if(n===Is)return s.HALF_FLOAT;if(n===Fl)return s.ALPHA;if(n===Ol)return s.RGB;if(n===Ke)return s.RGBA;if(n===Bl)return s.LUMINANCE;if(n===zl)return s.LUMINANCE_ALPHA;if(n===Fi)return s.DEPTH_COMPONENT;if(n===ki)return s.DEPTH_STENCIL;if(n===Xa)return s.RED;if(n===qa)return s.RED_INTEGER;if(n===kl)return s.RG;if(n===Ya)return s.RG_INTEGER;if(n===$a)return s.RGBA_INTEGER;if(n===_r||n===yr||n===Mr||n===Sr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ka||n===Ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===to||n===eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ja||n===to)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===no)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ao)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ho)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===br||n===xo||n===vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===br)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===_o||n===yo||n===Mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Zg={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Fe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Gt({vertexShader:Kg,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cc=class extends ri{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,p=null,x=new lc,g=e.getContextAttributes(),m=null,b=null,v=[],_=[],E=new Et,w=null,S=new De;S.viewport=new ce;let A=new De;A.viewport=new ce;let M=[S,A],y=new Ia,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=v[$];return K===void 0&&(K=new Tr,v[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=v[$];return K===void 0&&(K=new Tr,v[$]=K),K.getGripSpace()},this.getHand=function($){let K=v[$];return K===void 0&&(K=new Tr,v[$]=K),K.getHandSpace()};function O($){let K=_.indexOf($.inputSource);if(K===-1)return;let ft=v[K];ft!==void 0&&(ft.update($.inputSource,$.frame,c||a),ft.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",Y);for(let $=0;$<v.length;$++){let K=_[$];K!==null&&(_[$]=null,v[$].disconnect(K))}I=null,N=null,x.reset(),t.setRenderTarget(m),f=null,h=null,u=null,i=null,b=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",k),i.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){let K={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,K),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ze(f.framebufferWidth,f.framebufferHeight,{format:Ke,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,ft=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=g.stencil?ki:Fi,ft=g.stencil?Ki:In);let Rt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(i,e),h=u.createProjectionLayer(Rt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new Ze(h.textureWidth,h.textureHeight,{format:Ke,type:Xn,depthTexture:new yi(h.textureWidth,h.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y($){for(let K=0;K<$.removed.length;K++){let ft=$.removed[K],lt=_.indexOf(ft);lt>=0&&(_[lt]=null,v[lt].disconnect(ft))}for(let K=0;K<$.added.length;K++){let ft=$.added[K],lt=_.indexOf(ft);if(lt===-1){for(let Ut=0;Ut<v.length;Ut++)if(Ut>=_.length){_.push(ft),lt=Ut;break}else if(_[Ut]===null){_[Ut]=ft,lt=Ut;break}if(lt===-1)break}let Rt=v[lt];Rt&&Rt.connect(ft)}}let G=new L,et=new L;function W($,K,ft){G.setFromMatrixPosition(K.matrixWorld),et.setFromMatrixPosition(ft.matrixWorld);let lt=G.distanceTo(et),Rt=K.projectionMatrix.elements,Ut=ft.projectionMatrix.elements,Vt=Rt[14]/(Rt[10]-1),xe=Rt[14]/(Rt[10]+1),Kt=(Rt[9]+1)/Rt[5],Ee=(Rt[9]-1)/Rt[5],D=(Rt[8]-1)/Rt[0],gn=(Ut[8]+1)/Ut[0],Yt=Vt*D,$t=Vt*gn,Mt=lt/(-D+gn),fe=Mt*-D;if(K.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(fe),$.translateZ(Mt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Rt[10]===-1)$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let St=Vt+Mt,P=xe+Mt,T=Yt-fe,z=$t+(lt-fe),J=Kt*xe/P*St,j=Ee*xe/P*St;$.projectionMatrix.makePerspective(T,z,J,j,St,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function st($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let K=$.near,ft=$.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(ft=x.depthFar)),y.near=A.near=S.near=K,y.far=A.far=S.far=ft,(I!==y.near||N!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,N=y.far),S.layers.mask=$.layers.mask|2,A.layers.mask=$.layers.mask|4,y.layers.mask=S.layers.mask|A.layers.mask;let lt=$.parent,Rt=y.cameras;st(y,lt);for(let Ut=0;Ut<Rt.length;Ut++)st(Rt[Ut],lt);Rt.length===2?W(y,S,A):y.projectionMatrix.copy(S.projectionMatrix),dt($,y,lt)};function dt($,K,ft){ft===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(ft.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ws*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let yt=null;function Ot($,K){if(d=K.getViewerPose(c||a),p=K,d!==null){let ft=d.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let lt=!1;ft.length!==y.cameras.length&&(y.cameras.length=0,lt=!0);for(let Ut=0;Ut<ft.length;Ut++){let Vt=ft[Ut],xe=null;if(f!==null)xe=f.getViewport(Vt);else{let Ee=u.getViewSubImage(h,Vt);xe=Ee.viewport,Ut===0&&(t.setRenderTargetTextures(b,Ee.colorTexture,h.ignoreDepthValues?void 0:Ee.depthStencilTexture),t.setRenderTarget(b))}let Kt=M[Ut];Kt===void 0&&(Kt=new De,Kt.layers.enable(Ut),Kt.viewport=new ce,M[Ut]=Kt),Kt.matrix.fromArray(Vt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Vt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(xe.x,xe.y,xe.width,xe.height),Ut===0&&(y.matrix.copy(Kt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),lt===!0&&y.cameras.push(Kt)}let Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Ut=u.getDepthInformation(ft[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(t,Ut,i.renderState)}}for(let ft=0;ft<v.length;ft++){let lt=_[ft],Rt=v[ft];lt!==null&&Rt!==void 0&&Rt.update(lt,K,c||a)}yt&&yt($,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}let ie=new Pu;ie.setAnimationLoop(Ot),this.setAnimationLoop=function($){yt=$},this.dispose=function(){}}},ts=new pn,Qg=new ne;function jg(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ql(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,b,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Oe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Oe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),v=b.envMap,_=b.envMapRotation;v&&(g.envMap.value=v,ts.copy(_),ts.x*=-1,ts.y*=-1,ts.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),g.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(ts)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Oe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function tx(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let _=v.program;n.uniformBlockBinding(b,_)}function c(b,v){let _=i[b.id];_===void 0&&(p(b),_=d(b),i[b.id]=_,b.addEventListener("dispose",g));let E=v.program;n.updateUBOMapping(b,E);let w=t.render.frame;r[b.id]!==w&&(h(b),r[b.id]=w)}function d(b){let v=u();b.__bindingPointIndex=v;let _=s.createBuffer(),E=b.__size,w=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let v=i[b.id],_=b.uniforms,E=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let w=0,S=_.length;w<S;w++){let A=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,y=A.length;M<y;M++){let I=A[M];if(f(I,w,M,E)===!0){let N=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],k=0;for(let Y=0;Y<O.length;Y++){let G=O[Y],et=x(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,N+k,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,k),k+=et.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,v,_,E){let w=b.value,S=v+"_"+_;if(E[S]===void 0)return typeof w=="number"||typeof w=="boolean"?E[S]=w:E[S]=w.clone(),!0;{let A=E[S];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return E[S]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function p(b){let v=b.uniforms,_=0,E=16;for(let S=0,A=v.length;S<A;S++){let M=Array.isArray(v[S])?v[S]:[v[S]];for(let y=0,I=M.length;y<I;y++){let N=M[y],O=Array.isArray(N.value)?N.value:[N.value];for(let k=0,Y=O.length;k<Y;k++){let G=O[k],et=x(G),W=_%E,st=W%et.boundary,dt=W+st;_+=st,dt!==0&&E-dt<et.storage&&(_+=E-dt),N.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=et.storage}}}let w=_%E;return w>0&&(_+=E-w),b.__size=_,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function g(b){let v=b.target;v.removeEventListener("dispose",g);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(let b in i)s.deleteBuffer(i[b]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}var Ao=class{constructor(t={}){let{canvas:e=Jh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=ui,this.toneMappingExposure=1;let _=this,E=!1,w=0,S=0,A=null,M=-1,y=null,I=new ce,N=new ce,O=null,k=new Lt(0),Y=0,G=e.width,et=e.height,W=1,st=null,dt=null,yt=new ce(0,0,G,et),Ot=new ce(0,0,G,et),ie=!1,$=new cr,K=!1,ft=!1,lt=new ne,Rt=new ne,Ut=new L,Vt=new ce,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Ee(){return A===null?W:1}let D=n;function gn(R,F){return e.getContext(R,F)}try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pa}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ht,!1),D===null){let F="webgl2";if(D=gn(F,R),D===null)throw gn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Yt,$t,Mt,fe,St,P,T,z,J,j,Z,_t,ct,mt,Jt,nt,gt,At,It,xt,Zt,zt,he,U;function at(){Yt=new x0(D),Yt.init(),zt=new $g(D,Yt),$t=new u0(D,Yt,t,zt),Mt=new qg(D,Yt),$t.reverseDepthBuffer&&h&&Mt.buffers.depth.setReversed(!0),fe=new y0(D),St=new Dg,P=new Yg(D,Yt,Mt,St,$t,zt,fe),T=new f0(_),z=new g0(_),J=new Af(D),he=new c0(D,J),j=new v0(D,J,fe,he),Z=new S0(D,j,J,fe),It=new M0(D,$t,P),nt=new d0(St),_t=new Lg(_,T,z,Yt,$t,he,nt),ct=new jg(_,St),mt=new Ug,Jt=new Hg(Yt),At=new l0(_,T,z,Mt,Z,f,l),gt=new Wg(_,Z,$t),U=new tx(D,fe,$t,Mt),xt=new h0(D,Yt,fe),Zt=new _0(D,Yt,fe),fe.programs=_t.programs,_.capabilities=$t,_.extensions=Yt,_.properties=St,_.renderLists=mt,_.shadowMap=gt,_.state=Mt,_.info=fe}at();let X=new cc(_,D);this.xr=X,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=Yt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Yt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(G,et,!1))},this.getSize=function(R){return R.set(G,et)},this.setSize=function(R,F,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,et=F,e.width=Math.floor(R*W),e.height=Math.floor(F*W),H===!0&&(e.style.width=R+"px",e.style.height=F+"px"),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(G*W,et*W).floor()},this.setDrawingBufferSize=function(R,F,H){G=R,et=F,W=H,e.width=Math.floor(R*H),e.height=Math.floor(F*H),this.setViewport(0,0,R,F)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(yt)},this.setViewport=function(R,F,H,V){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,F,H,V),Mt.viewport(I.copy(yt).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(Ot)},this.setScissor=function(R,F,H,V){R.isVector4?Ot.set(R.x,R.y,R.z,R.w):Ot.set(R,F,H,V),Mt.scissor(N.copy(Ot).multiplyScalar(W).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(R){Mt.setScissorTest(ie=R)},this.setOpaqueSort=function(R){st=R},this.setTransparentSort=function(R){dt=R},this.getClearColor=function(R){return R.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(R=!0,F=!0,H=!0){let V=0;if(R){let B=!1;if(A!==null){let tt=A.texture.format;B=tt===$a||tt===Ya||tt===qa}if(B){let tt=A.texture.type,ot=tt===Xn||tt===In||tt===Cs||tt===Ki||tt===Ga||tt===Wa,pt=At.getClearColor(),vt=At.getClearAlpha(),Pt=pt.r,Dt=pt.g,bt=pt.b;ot?(p[0]=Pt,p[1]=Dt,p[2]=bt,p[3]=vt,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=Pt,x[1]=Dt,x[2]=bt,x[3]=vt,D.clearBufferiv(D.COLOR,0,x))}else V|=D.COLOR_BUFFER_BIT}F&&(V|=D.DEPTH_BUFFER_BIT),H&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),At.dispose(),mt.dispose(),Jt.dispose(),St.dispose(),T.dispose(),z.dispose(),Z.dispose(),he.dispose(),U.dispose(),_t.dispose(),X.dispose(),X.removeEventListener("sessionstart",Cc),X.removeEventListener("sessionend",Ic),Ci.stop()};function Q(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=fe.autoReset,F=gt.enabled,H=gt.autoUpdate,V=gt.needsUpdate,B=gt.type;at(),fe.autoReset=R,gt.enabled=F,gt.autoUpdate=H,gt.needsUpdate=V,gt.type=B}function ht(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Bt(R){let F=R.target;F.removeEventListener("dispose",Bt),Me(F)}function Me(R){ke(R),St.remove(R)}function ke(R){let F=St.get(R).programs;F!==void 0&&(F.forEach(function(H){_t.releaseProgram(H)}),R.isShaderMaterial&&_t.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,H,V,B,tt){F===null&&(F=xe);let ot=B.isMesh&&B.matrixWorld.determinant()<0,pt=fd(R,F,H,V,B);Mt.setMaterial(V,ot);let vt=H.index,Pt=1;if(V.wireframe===!0){if(vt=j.getWireframeAttribute(H),vt===void 0)return;Pt=2}let Dt=H.drawRange,bt=H.attributes.position,Qt=Dt.start*Pt,se=(Dt.start+Dt.count)*Pt;tt!==null&&(Qt=Math.max(Qt,tt.start*Pt),se=Math.min(se,(tt.start+tt.count)*Pt)),vt!==null?(Qt=Math.max(Qt,0),se=Math.min(se,vt.count)):bt!=null&&(Qt=Math.max(Qt,0),se=Math.min(se,bt.count));let Te=se-Qt;if(Te<0||Te===1/0)return;he.setup(B,V,pt,H,vt);let Se,ee=xt;if(vt!==null&&(Se=J.get(vt),ee=Zt,ee.setIndex(Se)),B.isMesh)V.wireframe===!0?(Mt.setLineWidth(V.wireframeLinewidth*Ee()),ee.setMode(D.LINES)):ee.setMode(D.TRIANGLES);else if(B.isLine){let wt=V.linewidth;wt===void 0&&(wt=1),Mt.setLineWidth(wt*Ee()),B.isLineSegments?ee.setMode(D.LINES):B.isLineLoop?ee.setMode(D.LINE_LOOP):ee.setMode(D.LINE_STRIP)}else B.isPoints?ee.setMode(D.POINTS):B.isSprite&&ee.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ee.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))ee.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let wt=B._multiDrawStarts,Ue=B._multiDrawCounts,re=B._multiDrawCount,En=vt?J.get(vt).bytesPerElement:1,rs=St.get(V).currentProgram.getUniforms();for(let ln=0;ln<re;ln++)rs.setValue(D,"_gl_DrawID",ln),ee.render(wt[ln]/En,Ue[ln])}else if(B.isInstancedMesh)ee.renderInstances(Qt,Te,B.count);else if(H.isInstancedBufferGeometry){let wt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ue=Math.min(H.instanceCount,wt);ee.renderInstances(Qt,Te,Ue)}else ee.render(Qt,Te)};function ae(R,F,H){R.transparent===!0&&R.side===de&&R.forceSinglePass===!1?(R.side=Oe,R.needsUpdate=!0,Nr(R,F,H),R.side=dn,R.needsUpdate=!0,Nr(R,F,H),R.side=de):Nr(R,F,H)}this.compile=function(R,F,H=null){H===null&&(H=R),m=Jt.get(H),m.init(F),v.push(m),H.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),R!==H&&R.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let V=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let tt=B.material;if(tt)if(Array.isArray(tt))for(let ot=0;ot<tt.length;ot++){let pt=tt[ot];ae(pt,H,B),V.add(pt)}else ae(tt,H,B),V.add(tt)}),v.pop(),m=null,V},this.compileAsync=function(R,F,H=null){let V=this.compile(R,F,H);return new Promise(B=>{function tt(){if(V.forEach(function(ot){St.get(ot).currentProgram.isReady()&&V.delete(ot)}),V.size===0){B(R);return}setTimeout(tt,10)}Yt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let bn=null;function Kn(R){bn&&bn(R)}function Cc(){Ci.stop()}function Ic(){Ci.start()}let Ci=new Pu;Ci.setAnimationLoop(Kn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(R){bn=R,X.setAnimationLoop(R),R===null?Ci.stop():Ci.start()},X.addEventListener("sessionstart",Cc),X.addEventListener("sessionend",Ic),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(F),F=X.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,F,A),m=Jt.get(R,v.length),m.init(F),v.push(m),Rt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$.setFromProjectionMatrix(Rt),ft=this.localClippingEnabled,K=nt.init(this.clippingPlanes,ft),g=mt.get(R,b.length),g.init(),b.push(g),X.enabled===!0&&X.isPresenting===!0){let tt=_.xr.getDepthSensingMesh();tt!==null&&Ko(tt,F,-1/0,_.sortObjects)}Ko(R,F,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(st,dt),Kt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Kt&&At.addToRenderList(g,R),this.info.render.frame++,K===!0&&nt.beginShadows();let H=m.state.shadowsArray;gt.render(H,R,F),K===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,B=g.transmissive;if(m.setupLights(),F.isArrayCamera){let tt=F.cameras;if(B.length>0)for(let ot=0,pt=tt.length;ot<pt;ot++){let vt=tt[ot];Lc(V,B,R,vt)}Kt&&At.render(R);for(let ot=0,pt=tt.length;ot<pt;ot++){let vt=tt[ot];Pc(g,R,vt,vt.viewport)}}else B.length>0&&Lc(V,B,R,F),Kt&&At.render(R),Pc(g,R,F);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,F),he.resetDefaultState(),M=-1,y=null,v.pop(),v.length>0?(m=v[v.length-1],K===!0&&nt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Ko(R,F,H,V){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)H=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||$.intersectsSprite(R)){V&&Vt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Rt);let ot=Z.update(R),pt=R.material;pt.visible&&g.push(R,ot,pt,H,Vt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||$.intersectsObject(R))){let ot=Z.update(R),pt=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Vt.copy(R.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Vt.copy(ot.boundingSphere.center)),Vt.applyMatrix4(R.matrixWorld).applyMatrix4(Rt)),Array.isArray(pt)){let vt=ot.groups;for(let Pt=0,Dt=vt.length;Pt<Dt;Pt++){let bt=vt[Pt],Qt=pt[bt.materialIndex];Qt&&Qt.visible&&g.push(R,ot,Qt,H,Vt.z,bt)}}else pt.visible&&g.push(R,ot,pt,H,Vt.z,null)}}let tt=R.children;for(let ot=0,pt=tt.length;ot<pt;ot++)Ko(tt[ot],F,H,V)}function Pc(R,F,H,V){let B=R.opaque,tt=R.transmissive,ot=R.transparent;m.setupLightsView(H),K===!0&&nt.setGlobalState(_.clippingPlanes,H),V&&Mt.viewport(I.copy(V)),B.length>0&&Dr(B,F,H),tt.length>0&&Dr(tt,F,H),ot.length>0&&Dr(ot,F,H),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Lc(R,F,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new Ze(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Is:Xn,minFilter:mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let tt=m.state.transmissionRenderTarget[V.id],ot=V.viewport||I;tt.setSize(ot.z,ot.w);let pt=_.getRenderTarget();_.setRenderTarget(tt),_.getClearColor(k),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),Kt&&At.render(H);let vt=_.toneMapping;_.toneMapping=ui;let Pt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),K===!0&&nt.setGlobalState(_.clippingPlanes,V),Dr(R,H,V),P.updateMultisampleRenderTarget(tt),P.updateRenderTargetMipmap(tt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let bt=0,Qt=F.length;bt<Qt;bt++){let se=F[bt],Te=se.object,Se=se.geometry,ee=se.material,wt=se.group;if(ee.side===de&&Te.layers.test(V.layers)){let Ue=ee.side;ee.side=Oe,ee.needsUpdate=!0,Dc(Te,H,V,Se,ee,wt),ee.side=Ue,ee.needsUpdate=!0,Dt=!0}}Dt===!0&&(P.updateMultisampleRenderTarget(tt),P.updateRenderTargetMipmap(tt))}_.setRenderTarget(pt),_.setClearColor(k,Y),Pt!==void 0&&(V.viewport=Pt),_.toneMapping=vt}function Dr(R,F,H){let V=F.isScene===!0?F.overrideMaterial:null;for(let B=0,tt=R.length;B<tt;B++){let ot=R[B],pt=ot.object,vt=ot.geometry,Pt=V===null?ot.material:V,Dt=ot.group;pt.layers.test(H.layers)&&Dc(pt,F,H,vt,Pt,Dt)}}function Dc(R,F,H,V,B,tt){R.onBeforeRender(_,F,H,V,B,tt),R.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(_,F,H,V,R,tt),B.transparent===!0&&B.side===de&&B.forceSinglePass===!1?(B.side=Oe,B.needsUpdate=!0,_.renderBufferDirect(H,F,V,B,R,tt),B.side=dn,B.needsUpdate=!0,_.renderBufferDirect(H,F,V,B,R,tt),B.side=de):_.renderBufferDirect(H,F,V,B,R,tt),R.onAfterRender(_,F,H,V,B,tt)}function Nr(R,F,H){F.isScene!==!0&&(F=xe);let V=St.get(R),B=m.state.lights,tt=m.state.shadowsArray,ot=B.state.version,pt=_t.getParameters(R,B.state,tt,F,H),vt=_t.getProgramCacheKey(pt),Pt=V.programs;V.environment=R.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(R.isMeshStandardMaterial?z:T).get(R.envMap||V.environment),V.envMapRotation=V.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,Pt===void 0&&(R.addEventListener("dispose",Bt),Pt=new Map,V.programs=Pt);let Dt=Pt.get(vt);if(Dt!==void 0){if(V.currentProgram===Dt&&V.lightsStateVersion===ot)return Uc(R,pt),Dt}else pt.uniforms=_t.getUniforms(R),R.onBeforeCompile(pt,_),Dt=_t.acquireProgram(pt,vt),Pt.set(vt,Dt),V.uniforms=pt.uniforms;let bt=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(bt.clippingPlanes=nt.uniform),Uc(R,pt),V.needsLights=md(R),V.lightsStateVersion=ot,V.needsLights&&(bt.ambientLightColor.value=B.state.ambient,bt.lightProbe.value=B.state.probe,bt.directionalLights.value=B.state.directional,bt.directionalLightShadows.value=B.state.directionalShadow,bt.spotLights.value=B.state.spot,bt.spotLightShadows.value=B.state.spotShadow,bt.rectAreaLights.value=B.state.rectArea,bt.ltc_1.value=B.state.rectAreaLTC1,bt.ltc_2.value=B.state.rectAreaLTC2,bt.pointLights.value=B.state.point,bt.pointLightShadows.value=B.state.pointShadow,bt.hemisphereLights.value=B.state.hemi,bt.directionalShadowMap.value=B.state.directionalShadowMap,bt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,bt.spotShadowMap.value=B.state.spotShadowMap,bt.spotLightMatrix.value=B.state.spotLightMatrix,bt.spotLightMap.value=B.state.spotLightMap,bt.pointShadowMap.value=B.state.pointShadowMap,bt.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=Dt,V.uniformsList=null,Dt}function Nc(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=Ds.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function Uc(R,F){let H=St.get(R);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function fd(R,F,H,V,B){F.isScene!==!0&&(F=xe),P.resetTextureUnits();let tt=F.fog,ot=V.isMeshStandardMaterial?F.environment:null,pt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ge,vt=(V.isMeshStandardMaterial?z:T).get(V.envMap||ot),Pt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Dt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),bt=!!H.morphAttributes.position,Qt=!!H.morphAttributes.normal,se=!!H.morphAttributes.color,Te=ui;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Te=_.toneMapping);let Se=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ee=Se!==void 0?Se.length:0,wt=St.get(V),Ue=m.state.lights;if(K===!0&&(ft===!0||R!==y)){let Ye=R===y&&V.id===M;nt.setState(V,R,Ye)}let re=!1;V.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Ue.state.version||wt.outputColorSpace!==pt||B.isBatchedMesh&&wt.batching===!1||!B.isBatchedMesh&&wt.batching===!0||B.isBatchedMesh&&wt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&wt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&wt.instancing===!1||!B.isInstancedMesh&&wt.instancing===!0||B.isSkinnedMesh&&wt.skinning===!1||!B.isSkinnedMesh&&wt.skinning===!0||B.isInstancedMesh&&wt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&wt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&wt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&wt.instancingMorph===!1&&B.morphTexture!==null||wt.envMap!==vt||V.fog===!0&&wt.fog!==tt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==nt.numPlanes||wt.numIntersection!==nt.numIntersection)||wt.vertexAlphas!==Pt||wt.vertexTangents!==Dt||wt.morphTargets!==bt||wt.morphNormals!==Qt||wt.morphColors!==se||wt.toneMapping!==Te||wt.morphTargetsCount!==ee)&&(re=!0):(re=!0,wt.__version=V.version);let En=wt.currentProgram;re===!0&&(En=Nr(V,F,B));let rs=!1,ln=!1,zs=!1,me=En.getUniforms(),xn=wt.uniforms;if(Mt.useProgram(En.program)&&(rs=!0,ln=!0,zs=!0),V.id!==M&&(M=V.id,ln=!0),rs||y!==R){Mt.buffers.depth.getReversed()?(lt.copy(R.projectionMatrix),jh(lt),tu(lt),me.setValue(D,"projectionMatrix",lt)):me.setValue(D,"projectionMatrix",R.projectionMatrix),me.setValue(D,"viewMatrix",R.matrixWorldInverse);let tn=me.map.cameraPosition;tn!==void 0&&tn.setValue(D,Ut.setFromMatrixPosition(R.matrixWorld)),$t.logarithmicDepthBuffer&&me.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&me.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,ln=!0,zs=!0)}if(B.isSkinnedMesh){me.setOptional(D,B,"bindMatrix"),me.setOptional(D,B,"bindMatrixInverse");let Ye=B.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),me.setValue(D,"boneTexture",Ye.boneTexture,P))}B.isBatchedMesh&&(me.setOptional(D,B,"batchingTexture"),me.setValue(D,"batchingTexture",B._matricesTexture,P),me.setOptional(D,B,"batchingIdTexture"),me.setValue(D,"batchingIdTexture",B._indirectTexture,P),me.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&me.setValue(D,"batchingColorTexture",B._colorsTexture,P));let vn=H.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&It.update(B,H,En),(ln||wt.receiveShadow!==B.receiveShadow)&&(wt.receiveShadow=B.receiveShadow,me.setValue(D,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(xn.envMap.value=vt,xn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(xn.envMapIntensity.value=F.environmentIntensity),ln&&(me.setValue(D,"toneMappingExposure",_.toneMappingExposure),wt.needsLights&&pd(xn,zs),tt&&V.fog===!0&&ct.refreshFogUniforms(xn,tt),ct.refreshMaterialUniforms(xn,V,W,et,m.state.transmissionRenderTarget[R.id]),Ds.upload(D,Nc(wt),xn,P)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ds.upload(D,Nc(wt),xn,P),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&me.setValue(D,"center",B.center),me.setValue(D,"modelViewMatrix",B.modelViewMatrix),me.setValue(D,"normalMatrix",B.normalMatrix),me.setValue(D,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Ye=V.uniformsGroups;for(let tn=0,Jo=Ye.length;tn<Jo;tn++){let Ii=Ye[tn];U.update(Ii,En),U.bind(Ii,En)}}return En}function pd(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function md(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,F,H){St.get(R.texture).__webglTexture=F,St.get(R.depthTexture).__webglTexture=H;let V=St.get(R);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,F){let H=St.get(R);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,H=0){A=R,w=F,S=H;let V=!0,B=null,tt=!1,ot=!1;if(R){let vt=St.get(R);if(vt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(vt.__hasExternalTextures)P.rebindTextures(R,St.get(R.texture).__webglTexture,St.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let bt=R.depthTexture;if(vt.__boundDepthTexture!==bt){if(bt!==null&&St.has(bt)&&(R.width!==bt.image.width||R.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}let Pt=R.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ot=!0);let Dt=St.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Dt[F])?B=Dt[F][H]:B=Dt[F],tt=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?B=St.get(R).__webglMultisampledFramebuffer:Array.isArray(Dt)?B=Dt[H]:B=Dt,I.copy(R.viewport),N.copy(R.scissor),O=R.scissorTest}else I.copy(yt).multiplyScalar(W).floor(),N.copy(Ot).multiplyScalar(W).floor(),O=ie;if(Mt.bindFramebuffer(D.FRAMEBUFFER,B)&&V&&Mt.drawBuffers(R,B),Mt.viewport(I),Mt.scissor(N),Mt.setScissorTest(O),tt){let vt=St.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,vt.__webglTexture,H)}else if(ot){let vt=St.get(R.texture),Pt=F||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.__webglTexture,H||0,Pt)}M=-1},this.readRenderTargetPixels=function(R,F,H,V,B,tt,ot){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ot!==void 0&&(pt=pt[ot]),pt){Mt.bindFramebuffer(D.FRAMEBUFFER,pt);try{let vt=R.texture,Pt=vt.format,Dt=vt.type;if(!$t.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-V&&H>=0&&H<=R.height-B&&D.readPixels(F,H,V,B,zt.convert(Pt),zt.convert(Dt),tt)}finally{let vt=A!==null?St.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(D.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(R,F,H,V,B,tt,ot){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ot!==void 0&&(pt=pt[ot]),pt){let vt=R.texture,Pt=vt.format,Dt=vt.type;if(!$t.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=R.width-V&&H>=0&&H<=R.height-B){Mt.bindFramebuffer(D.FRAMEBUFFER,pt);let bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.bufferData(D.PIXEL_PACK_BUFFER,tt.byteLength,D.STREAM_READ),D.readPixels(F,H,V,B,zt.convert(Pt),zt.convert(Dt),0);let Qt=A!==null?St.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(D.FRAMEBUFFER,Qt);let se=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Qh(D,se,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,tt),D.deleteBuffer(bt),D.deleteSync(se),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,F=null,H=0){R.isTexture!==!0&&(Ji("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,R=arguments[1]);let V=Math.pow(2,-H),B=Math.floor(R.image.width*V),tt=Math.floor(R.image.height*V),ot=F!==null?F.x:0,pt=F!==null?F.y:0;P.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,ot,pt,B,tt),Mt.unbindTexture()};let gd=D.createFramebuffer(),xd=D.createFramebuffer();this.copyTextureToTexture=function(R,F,H=null,V=null,B=0,tt=null){R.isTexture!==!0&&(Ji("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1],F=arguments[2],tt=arguments[3]||0,H=null),tt===null&&(B!==0?(Ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=B,B=0):tt=0);let ot,pt,vt,Pt,Dt,bt,Qt,se,Te,Se=R.isCompressedTexture?R.mipmaps[tt]:R.image;if(H!==null)ot=H.max.x-H.min.x,pt=H.max.y-H.min.y,vt=H.isBox3?H.max.z-H.min.z:1,Pt=H.min.x,Dt=H.min.y,bt=H.isBox3?H.min.z:0;else{let vn=Math.pow(2,-B);ot=Math.floor(Se.width*vn),pt=Math.floor(Se.height*vn),R.isDataArrayTexture?vt=Se.depth:R.isData3DTexture?vt=Math.floor(Se.depth*vn):vt=1,Pt=0,Dt=0,bt=0}V!==null?(Qt=V.x,se=V.y,Te=V.z):(Qt=0,se=0,Te=0);let ee=zt.convert(F.format),wt=zt.convert(F.type),Ue;F.isData3DTexture?(P.setTexture3D(F,0),Ue=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Ue=D.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Ue=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let re=D.getParameter(D.UNPACK_ROW_LENGTH),En=D.getParameter(D.UNPACK_IMAGE_HEIGHT),rs=D.getParameter(D.UNPACK_SKIP_PIXELS),ln=D.getParameter(D.UNPACK_SKIP_ROWS),zs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Se.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Se.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Pt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Dt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,bt);let me=R.isDataArrayTexture||R.isData3DTexture,xn=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){let vn=St.get(R),Ye=St.get(F),tn=St.get(vn.__renderTarget),Jo=St.get(Ye.__renderTarget);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,tn.__webglFramebuffer),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Jo.__webglFramebuffer);for(let Ii=0;Ii<vt;Ii++)me&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(R).__webglTexture,B,bt+Ii),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(F).__webglTexture,tt,Te+Ii)),D.blitFramebuffer(Pt,Dt,ot,pt,Qt,se,ot,pt,D.DEPTH_BUFFER_BIT,D.NEAREST);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||R.isRenderTargetTexture||St.has(R)){let vn=St.get(R),Ye=St.get(F);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,gd),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,xd);for(let tn=0;tn<vt;tn++)me?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vn.__webglTexture,B,bt+tn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vn.__webglTexture,B),xn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.__webglTexture,tt,Te+tn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ye.__webglTexture,tt),B!==0?D.blitFramebuffer(Pt,Dt,ot,pt,Qt,se,ot,pt,D.COLOR_BUFFER_BIT,D.NEAREST):xn?D.copyTexSubImage3D(Ue,tt,Qt,se,Te+tn,Pt,Dt,ot,pt):D.copyTexSubImage2D(Ue,tt,Qt,se,Pt,Dt,ot,pt);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else xn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Ue,tt,Qt,se,Te,ot,pt,vt,ee,wt,Se.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Ue,tt,Qt,se,Te,ot,pt,vt,ee,Se.data):D.texSubImage3D(Ue,tt,Qt,se,Te,ot,pt,vt,ee,wt,Se):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,tt,Qt,se,ot,pt,ee,wt,Se.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,tt,Qt,se,Se.width,Se.height,ee,Se.data):D.texSubImage2D(D.TEXTURE_2D,tt,Qt,se,ot,pt,ee,wt,Se);D.pixelStorei(D.UNPACK_ROW_LENGTH,re),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,En),D.pixelStorei(D.UNPACK_SKIP_PIXELS,rs),D.pixelStorei(D.UNPACK_SKIP_ROWS,ln),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zs),tt===0&&F.generateMipmaps&&D.generateMipmap(Ue),Mt.unbindTexture()},this.copyTextureToTexture3D=function(R,F,H=null,V=null,B=0){return R.isTexture!==!0&&(Ji("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,R=arguments[2],F=arguments[3],B=arguments[4]||0),Ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,F,H,V,B)},this.initRenderTarget=function(R){St.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){w=0,S=0,A=null,Mt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var Ct={uTex:{value:null},uNoise:{value:null},uSun:{value:new L(-.38,.5,.78).normalize()},uSunCol:{value:new Lt},uSkyAmb:{value:new Lt},uGndAmb:{value:new Lt},uHorizon:{value:new Lt},uZenith:{value:new Lt},uGlow:{value:new Lt},uFogK:{value:1/3e3},uNight:{value:0},uTime:{value:0},uSnowAmt:{value:1},uShadow:{value:null},uShM:{value:new ne},uShC:{value:new ce(0,0,0,0)},uRefl:{value:null},uReM:{value:new ne},uReflK:{value:0},uBounds:{value:new ce(-2688,6016,-4992,2560)}},Ie=`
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
  c=max(c,0.); c=c*(1.+c*.12)/(1.+c*.42);           // yumu\u015Fak parlakl\u0131k s\u0131n\u0131r\u0131
  return pow(c,vec3(1./2.2));
}
vec3 fogged(vec3 c,vec3 wp){
  vec3 v=wp-cameraPosition; float d=length(v); v/=max(d,.001);
  float f=1.-exp(-pow(d*uFogK,1.3));
  float e=min(min(wp.x-uBounds.x,uBounds.y-wp.x),min(wp.z-uBounds.z,uBounds.w-wp.z));
  f=max(f,1.-smoothstep(40.,950.,e));               // d\xFCnyan\u0131n kenar\u0131 kar sisine kar\u0131\u015F\u0131r
  return mix(c,skyColor(vec3(v.x,max(v.y,.0)*.6,v.z)),f);
}
precision highp sampler2DShadow;
uniform sampler2DShadow uShadow; uniform mat4 uShM; uniform vec4 uShC;
float shadowAt(vec3 wp,vec3 n){                      // 1 = g\xFCne\u015F, 0 = g\xF6lge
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
`,ex=`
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
}`,nx=`
precision highp sampler2DArray;
uniform sampler2DArray uTex; uniform float uFlood,uBase,uNoSnow; uniform vec3 uEmis;
varying vec3 vN,vW,vC; varying vec2 vUv; varying float vL;
#ifdef USE_INSTANCING_COLOR
varying vec3 vTint;
#endif
${Ie}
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
  // kar: yukar\u0131 bakan y\xFCzeylerde birikir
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
  // cam yans\u0131mas\u0131 ve gece \u0131\u015F\u0131klar\u0131
  if(win>0.){
    float fr=pow(1.-max(dot(n,V),0.),3.);
    c+=win*skyColor(reflect(-V,n))*(.10+.5*fr)*(1.-uNight*.8);
    c+=win*uSunCol*pow(max(dot(reflect(-V,n),uSun),0.),90.)*2.2*shadowAt(vW,n);
    vec2 cell=floor(vUv*vec2(2.,2.))+floor(vC.xy*97.)+floor(vec2(vW.x,vW.z)*.02);
    float lit=step(L==6.?.25:.58,hash(cell));
    vec3 wc=mix(vec3(1.,.62,.26),vec3(1.,.80,.52),hash(cell+7.3));
    c+=win*lit*wc*uNight*(L==6.?1.25:.85)*(1.-snow);
  }
  // tarihi yap\u0131lar\u0131n gece projekt\xF6r ayd\u0131nlatmas\u0131
  if(uFlood>0.){
    float h=max(vW.y-uBase,0.);
    float g=(.16+.95*exp(-h/17.))*(1.-.55*abs(n.y))*(.72+.28*dot(n.xz,vec2(.6,.8)));
    c+=alb*vec3(1.,.64,.32)*uFlood*uNight*g*.95;
  }
  c+=uEmis*tint;
  gl_FragColor=vec4(toScreen(fogged(c,vW)),1.);
}`;function Dn(s={}){return new Gt({vertexShader:ex,fragmentShader:nx,side:s.side??dn,defines:s.defines??{},uniforms:{...Ct,uFlood:{value:s.flood??0},uBase:{value:s.base??0},uNoSnow:{value:s.noSnow??0},uEmis:{value:new L(...s.emis??[0,0,0])}}})}function Fu(s,t,e,n,i){return new Gt({uniforms:{...Ct,uCore:{value:s},uFar:{value:t},uCoast:{value:e},uCR:{value:n},uWR:{value:i},uDrone:{value:new ce(0,0,0,0)}},vertexShader:"varying vec3 vN,vW; void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`
precision highp sampler2DArray;
uniform sampler2DArray uTex; uniform sampler2D uCore,uFar,uCoast; uniform vec4 uCR,uWR,uDrone; varying vec3 vN,vW;
${Ie}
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
  vec3 slush=mix(snow,vec3(.47,.49,.515)*(.8+.4*n3),smoothstep(.16,.62,clr)*.72);   // \xE7i\u011Fnenmi\u015F kar
  vec3 a=mix(base,slush,clamp(cov,0.,1.)*uSnowAmt);
  vec3 n=normalize(vN+vec3((n3-.5)*.42+(n4-.5)*.30,0.,(n2-.5)*.30+(n4-n3)*.36)*near);
  float sh=g.b; float ds=length(vW.xz-uDrone.xy); sh*=1.-uDrone.w*.5*(1.-smoothstep(uDrone.z*.35,uDrone.z,ds));
  vec3 c=a*lightAt(n,vW)*mix(.62,1.,sh);
  float gl=pow(max(dot(reflect(normalize(vW-cameraPosition),n),uSun),0.),24.); c+=uSunCol*gl*.22*cov*near*step(.62,n4);   // kar p\u0131r\u0131lt\u0131s\u0131
  c*=mix(vec3(.86,.92,1.06),vec3(1.),sh);
  // gece sokak lambalar\u0131: yollar\u0131n s\u0131cak \u0131\u015F\u0131lt\u0131s\u0131
  float lamp=smoothstep(.35,.8,g.r)*(.45+.55*smoothstep(.45,.75,n1*.6+n2*.4));
  c+=a*vec3(1.,.60,.27)*uNight*lamp*.9+a*vec3(1.,.62,.32)*uNight*.10*urb;
  gl_FragColor=vec4(toScreen(fogged(c,vW)),1.);
}`})}function Ou(s,t){return new Gt({uniforms:{...Ct,uCoast:{value:s},uWR:{value:t}},vertexShader:"varying vec3 vW; void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`
uniform sampler2D uCoast,uRefl; uniform mat4 uReM; uniform float uReflK; uniform vec4 uWR; varying vec3 vW;
${Ie}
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
}`})}function Bu(){return new Gt({side:Oe,depthWrite:!1,depthTest:!1,uniforms:{...Ct},vertexShader:"varying vec3 vD; void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`
varying vec3 vD; ${Ie}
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
}`})}var C={PLAIN:0,APT1:1,APT2:2,AHSAP:3,KAGIR:4,MODERN:5,SHOP:6,STONE:7,LEAD:8,TILE:9,MOSQ:10,BRICK:11,DRUM:12,OLD:13,STEEL:14,PAVE:15},Be=[[8,8],[6,6.2],[6,6.2],[5.4,6.2],[6,8.4],[6,6.6],[6,6.2],[4,4],[4,4],[3,3],[5.6,8.4],[4,4],[3,4],[6,6],[4,4],[6,6]];function Yn(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function zu(){let t=new Uint8Array(262144),e=Yn(7),n=[[4,8,16,32],[8,16,32,64],[16,32,64,128],[32,64,128,256]];for(let r=0;r<4;r++){let a=new Float32Array(65536),o=1,l=0;for(let u of n[r]){let h=new Float32Array(u*u).map(e),f=256/u;for(let p=0;p<256;p++)for(let x=0;x<256;x++){let g=x/f,m=p/f,b=g|0,v=m|0,_=g-b,E=m-v;_=_*_*(3-2*_),E=E*E*(3-2*E);let w=h[v%u*u+b%u],S=h[v%u*u+(b+1)%u],A=h[(v+1)%u*u+b%u],M=h[(v+1)%u*u+(b+1)%u];a[p*256+x]+=o*((w*(1-_)+S*_)*(1-E)+(A*(1-_)+M*_)*E)}l+=o,o*=.55}let c=9,d=-9;for(let u of a)u<c&&(c=u),u>d&&(d=u);for(let u=0;u<256*256;u++)t[u*4+r]=255*(a[u]-c)/(d-c)}let i=new Ts(t,256,256,Ke);return i.wrapS=i.wrapT=zi,i.minFilter=mn,i.magFilter=Ne,i.generateMipmaps=!0,i.needsUpdate=!0,i}function ku(s,t){let e=document.createElement("canvas"),n=document.createElement("canvas");e.width=e.height=n.width=n.height=s;let i=e.getContext("2d",{willReadFrequently:!0}),r=n.getContext("2d",{willReadFrequently:!0}),a=Yn(11),o=new Uint8Array(s*s*4*16),l=v=>v*s,c=(v,_,E,w,S)=>{i.fillStyle=S,i.fillRect(l(v),l(_),l(E),l(w))},d=(v,_,E,w)=>{r.fillStyle="#fff",r.fillRect(l(v),l(_),l(E),l(w))},u=(v,_)=>{for(let E=0;E<v;E++){let w=a()<.5?0:255;i.fillStyle=`rgba(${w},${w},${w},${_*a()})`;let S=l(.004+a()*.03);i.fillRect(a()*s,a()*s,S,S*(.4+a()))}},h=(v,_,E,w)=>{let S=i.createLinearGradient(0,l(_),0,l(_+w));S.addColorStop(0,"#59656f"),S.addColorStop(.5,"#3a444d"),S.addColorStop(1,"#262d34"),i.fillStyle=S,i.fillRect(l(v),l(_),l(E),l(w)),d(v,_,E,w)},f=(v,_,E)=>{c(v-.012,_,E+.024,.016,"#fff"),c(v-.012,_+.016,E+.024,.01,"#7d7a76")},p=(v,_,E,w,S,A)=>{v.fillStyle=A,v.beginPath(),v.moveTo(l(_),l(E+S)),v.lineTo(l(_),l(E+w*.5)),v.arc(l(_+w/2),l(E+w*.5),l(w/2),Math.PI,0),v.lineTo(l(_+w),l(E+S)),v.closePath(),v.fill()},x=(v,_,E,w,S,A)=>{v.fillStyle=A,v.beginPath(),v.moveTo(l(_),l(E+S)),v.lineTo(l(_),l(E+w*.62)),v.quadraticCurveTo(l(_+w*.06),l(E+w*.18),l(_+w/2),l(E)),v.quadraticCurveTo(l(_+w*.94),l(E+w*.18),l(_+w),l(E+w*.62)),v.lineTo(l(_+w),l(E+S)),v.closePath(),v.fill()},g=(v,_,E,w,S,A=0,M=1)=>{let y=(M-A)/v;for(let I=0;I<v;I++)for(let N=-1;N<=_;N++){let O=E+(a()-.5)*w,k=I%2*.5,Y=(N+k)/_;i.fillStyle=`rgb(${O},${O*.985},${O*.955})`,i.fillRect(l(Y),l(A+I*y),l(1/_),l(y)),!(N===-1&&!(I%2))&&(i.fillStyle=`rgba(60,55,50,${S})`,i.fillRect(l(Y),l(A+I*y),Math.max(1,l(.006)),l(y)),i.fillRect(l(Y),l(A+I*y),l(1/_),Math.max(1,l(.006))))}};[()=>{c(0,0,1,1,"#ececec"),u(500,.05)},()=>{c(0,0,1,1,"#f0f0f0"),u(350,.05);for(let v of[0,.5]){c(0,v+.478,1,.022,"#c9c7c3"),c(0,v+.472,1,.007,"#fff");for(let _ of[.13,.63])c(_-.02,v+.09,.28,.3,"#fbfbfb"),h(_,v+.11,.24,.26),c(_+.113,v+.11,.014,.26,"#f4f4f2"),c(_,v+.19,.24,.01,"#f4f4f2"),f(_-.01,v+.375,.26)}},()=>{c(0,0,1,1,"#eeeeee"),u(350,.05);for(let v of[0,.5]){c(0,v+.485,1,.015,"#bdb9b3"),h(.08,v+.09,.17,.36),c(.158,v+.09,.012,.36,"#f4f4f2"),c(.05,v+.29,.23,.012,"#33363a");for(let _=0;_<9;_++)c(.055+_*.027,v+.3,.006,.16,"#33363a");c(.04,v+.455,.25,.02,"#fff");for(let _ of[.4,.7])c(_-.015,v+.11,.21,.27,"#dcd9d4"),h(_,v+.125,.18,.24),c(_+.084,v+.125,.012,.24,"#f0efec"),f(_-.01,v+.365,.2)}},()=>{c(0,0,1,1,"#ededed");for(let v=0;v<48;v++)c(0,v/48,1,.004,"rgba(40,30,20,.34)");u(300,.06);for(let v of[0,.5]){c(0,v+.465,1,.035,"#ffffff"),c(0,v+.497,1,.006,"#555");for(let _ of[.07,.4,.73])c(_-.025,v+.055,.25,.37,"#fff"),c(_-.035,v+.04,.27,.022,"#fff"),h(_,v+.075,.2,.33),c(_+.094,v+.075,.012,.33,"#fff"),c(_,v+.22,.2,.012,"#fff"),f(_-.02,v+.41,.24)}},()=>{g(16,5,236,20,.16);for(let v of[0,.5]){c(0,v+.47,1,.03,"#f8f6f0"),c(0,v+.497,1,.006,"#6b665f");for(let _ of[.13,.63])p(i,_-.035,v+.06,.31,.365,"#fbf9f3"),p(i,_,v+.09,.24,.335,"#36404a"),p(r,_,v+.09,.24,.335,"#fff"),c(_+.113,v+.1,.014,.32,"#e9e5dc"),c(_,v+.215,.24,.012,"#e9e5dc"),f(_-.03,v+.42,.3);c(-.03,v,.06,.47,"#faf8f2"),c(.47,v,.06,.47,"#faf8f2"),c(.97,v,.06,.47,"#faf8f2")}},()=>{c(0,0,1,1,"#d5d8da");for(let v of[0,.5]){h(0,v+.1,1,.3);for(let _=0;_<6;_++)c(_/6,v+.1,.012,.3,"#dfe3e6");c(0,v+.4,1,.018,"#fff")}u(120,.04)},()=>{c(0,0,1,1,"#b9b4ad"),u(200,.06),c(0,.5,1,.5,"#a39d95");let v=["#8e3b32","#2f5a63","#8a6a34","#4b5a43"];for(let _=0;_<2;_++){let E=_*.5;h(E+.04,.64,.26,.3),h(E+.33,.62,.12,.36),c(E+.17,.64,.01,.3,"#d8d3ca"),c(E+.02,.555,.45,.055,v[_*2]),c(E+.02,.54,.45,.018,"#fff"),c(E+.02,.94,.3,.06,"#77716a")}c(0,.5,1,.025,"#e8e6e2")},()=>{g(10,5,226,26,.2),u(500,.06)},()=>{c(0,0,1,1,"#e6e9ee"),u(700,.09);for(let v=0;v<6;v++)c(v/6,0,.014,1,"rgba(255,255,255,.75)"),c(v/6+.014,0,.014,1,"rgba(30,38,48,.42)");for(let v=0;v<3;v++)for(let _=0;_<6;_++)c(_/6,(v+_%2*.5)/3,1/6,.008,"rgba(30,38,48,.30)")},()=>{for(let v=0;v<10;v++)for(let _=0;_<12;_++){let E=205+a()*50;i.fillStyle=`rgb(${E},${E*.97},${E*.94})`,i.fillRect(l(_/12),l(v/10),l(1/12)+1,l(.1)+1)}for(let v=0;v<12;v++)c(v/12,0,.026,1,"rgba(30,8,0,.48)"),c(v/12+.04,0,.02,1,"rgba(255,240,225,.30)");for(let v=0;v<10;v++)c(0,v/10,1,.012,"rgba(30,8,0,.42)")},()=>{g(18,6,232,20,.15),c(0,0,1,.03,"#fbfaf6"),c(0,.03,1,.008,"#66625b");for(let v of[.13,.63]){x(i,v-.03,.09,.3,.33,"#fbfaf5"),x(i,v,.125,.24,.285,"#3d474f"),x(r,v,.125,.24,.285,"#fff");for(let _=1;_<4;_++)c(v+_*.06-.003,.14,.006,.26,"#d9d5cb");for(let _=1;_<5;_++)c(v,.16+_*.05,.24,.006,"#d9d5cb");c(v-.025,.55,.29,.36,"#f8f6f0"),x(i,v+.01,.5,.22,.1,"#efece3"),c(v+.01,.59,.22,.3,"#3a4249"),d(v+.01,.59,.22,.3);for(let _=1;_<4;_++)c(v+.01+_*.055-.003,.59,.007,.3,"#8a8f92");for(let _=1;_<4;_++)c(v+.01,.59+_*.075,.22,.007,"#8a8f92")}},()=>{for(let v=0;v<4;v++){g(2,5,230,24,.2,v/4,v/4+.15);for(let _=0;_<4;_++){c(0,v/4+.15+_*.025,1,.025,_%2?"#c97f5e":"#d8b196");for(let E=0;E<14;E++)c((E+_*.5)/14,v/4+.15+_*.025,.005,.025,"rgba(80,45,30,.4)")}}u(300,.07)},()=>{g(8,4,232,16,.12),c(0,0,1,.06,"#fbfaf6"),c(0,.06,1,.012,"#6a665f"),c(0,.94,1,.06,"#f4f2ec"),p(i,.24,.17,.52,.72,"#fdfcf8"),p(i,.3,.22,.4,.65,"#3b454d"),p(r,.3,.22,.4,.65,"#fff");for(let v=1;v<4;v++)c(.3+v*.1-.006,.26,.012,.6,"#d5d0c5");for(let v=1;v<6;v++)c(.3,.28+v*.095,.4,.012,"#d5d0c5")},()=>{for(let v=0;v<16;v++){let _=v%6>3;for(let E=0;E<12;E++){let w=(_?178:208)+a()*46-23,S=1/12;i.fillStyle=_?`rgb(${w*1.04},${w*.78},${w*.62})`:`rgb(${w},${w*.95},${w*.86})`,i.fillRect(l(E*S+v%2*S/2),l(v/16),l(S)+1,l(1/16)+1),i.fillStyle="rgba(40,30,20,.4)",i.fillRect(l(E*S+v%2*S/2),l(v/16),2,l(1/16))}c(0,v/16,1,.006,"rgba(40,30,20,.45)")}u(600,.1)},()=>{c(0,0,1,1,"#e2e5e8");for(let v=0;v<4;v++)c(v/4,0,.012,1,"#8b9299"),c(0,v/4,1,.012,"#8b9299");u(200,.06)},()=>{c(0,0,1,1,"#6e6a64");for(let v=0;v<14;v++)for(let _=0;_<10;_++){let E=138+a()*54;i.fillStyle=`rgb(${E},${E*.985},${E*.96})`,i.fillRect(l((_+v%2*.5)/10)+1,l(v/14)+1,l(.1)-2,l(1/14)-2),v%2&&_===9&&i.fillRect(0,l(v/14)+1,l(.05)-1,l(1/14)-2)}}].forEach((v,_)=>{r.fillStyle="#000",r.globalAlpha=1,r.fillRect(0,0,s,s),v();let E=i.getImageData(0,0,s,s).data,w=r.getImageData(0,0,s,s).data,S=_*s*s*4;for(let A=0;A<s;A++)for(let M=0;M<s;M++){let y=((s-1-A)*s+M)*4,I=S+(A*s+M)*4;o[I]=E[y],o[I+1]=E[y+1],o[I+2]=E[y+2],o[I+3]=w[y]}});let b=new Hi(o,s,s,16);return b.format=Ke,b.wrapS=b.wrapT=zi,b.minFilter=mn,b.magFilter=Ne,b.anisotropy=t,b.generateMipmaps=!0,b.needsUpdate=!0,b}var Co=s=>[s>>16&255,s>>8&255,s&255],Hu=(s,t)=>[Math.min(255,s[0]*t),Math.min(255,s[1]*t),Math.min(255,s[2]*t)],_e=class{constructor(t=4096){this.n=0,this.m=0,this.P=new Float32Array(t*3),this.N=new Int8Array(t*4),this.T=new Float32Array(t*2),this.C=new Uint8Array(t*4),this.I=new Uint32Array(t*2),this.frame(0,0,0,1),this.y=0}frame(t,e,n,i,r=0){let a=Math.hypot(n,i);return this.ox=t,this.on=e,this.fx=n/a,this.fn=i/a,this.y=r,this}_grow(){let t=(e,n)=>{let i=new e.constructor(e.length*2);return i.set(e),i};this.P=t(this.P),this.N=t(this.N),this.T=t(this.T),this.C=t(this.C)}v(t,e,n,i,r,a,o,l,c,d){(this.n+1)*3>this.P.length&&this._grow();let u=this.n++,{fx:h,fn:f}=this;return this.P[u*3]=this.ox+t*f+n*h,this.P[u*3+1]=this.y+e,this.P[u*3+2]=-(this.on-t*h+n*f),this.N[u*4]=(i*f+a*h)*127,this.N[u*4+1]=r*127,this.N[u*4+2]=-(-i*h+a*f)*127,this.T[u*2]=o,this.T[u*2+1]=l,this.C[u*4]=c[0],this.C[u*4+1]=c[1],this.C[u*4+2]=c[2],this.C[u*4+3]=d,u}t(t,e,n){if(this.m+3>this.I.length){let i=new Uint32Array(this.I.length*2);i.set(this.I),this.I=i}this.I[this.m++]=t,this.I[this.m++]=e,this.I[this.m++]=n}quad(t,e,n,i,r,a,o={}){let l=e[0]-t[0],c=e[1]-t[1],d=e[2]-t[2],u=i[0]-t[0],h=i[1]-t[1],f=i[2]-t[2];Math.abs(u)+Math.abs(h)+Math.abs(f)<1e-5&&(u=n[0]-t[0],h=n[1]-t[1],f=n[2]-t[2]);let p=-(c*f-d*h),x=-(d*u-l*f),g=-(l*h-c*u),m=Math.hypot(p,x,g)||1;p/=m,x/=m,g/=m;let b=Be[r]??Be[0],v=Math.hypot(l,c,d),_=Math.hypot(u,h,f),E=o.u??v/b[0],w=o.w??_/b[1],S=o.v0??0,A=o.ao?Hu(a,o.ao):a,M=k=>((k[0]-t[0])*l+(k[1]-t[1])*c+(k[2]-t[2])*d)/(v*v||1),y=this.v(t[0],t[1],t[2],p,x,g,0,S,A,r),I=this.v(e[0],e[1],e[2],p,x,g,E,S,A,r),N=this.v(n[0],n[1],n[2],p,x,g,E*M(n),S+w,a,r),O=this.v(i[0],i[1],i[2],p,x,g,E*M(i),S+w,a,r);this.t(y,I,N),this.t(y,N,O)}tri(t,e,n,i,r){this.quad(t,e,n,n,i,r)}wall(t,e,n,i,r,a,o,l,c={}){let d=Be[o]??Be[0],u=Math.hypot(n-t,i-e),f=o>=1&&o<=5||o===C.MOSQ||o===C.DRUM?Math.max(1,Math.round(u/(d[0]/(o===C.DRUM?1:2))))/(o===C.DRUM?1:2):u/d[0];this.quad([t,r,e],[n,r,i],[n,a,i],[t,a,e],o,l,{ao:.62,...c,u:c.u??f})}box(t,e,n,i,r,a,o,l,c={}){let d=t-n/2,u=t+n/2,h=e-i/2,f=e+i/2;this.wall(d,h,u,h,r,a,o,l,c),this.wall(u,h,u,f,r,a,o,l,c),this.wall(u,f,d,f,r,a,o,l,c),this.wall(d,f,d,h,r,a,o,l,c),c.open||this.quad([d,a,h],[u,a,h],[u,a,f],[d,a,f],c.top??C.LEAD,c.topc??l),c.bottom&&this.quad([d,r,f],[u,r,f],[u,r,h],[d,r,h],C.PLAIN,l)}frus(t,e,n,i,r,a,o,l,c,d={}){let u=Be[l]??Be[0],h=d.ph??0,f=d.smooth??o>8,p=(r-a)/Math.max(.01,i-n),x=Math.hypot(1,p),g=d.ao?Hu(c,d.ao):c,m=Math.PI*2*Math.max(r,a),b=d.u??Math.max(1,Math.round(m/u[0])),v=d.w??Math.hypot(i-n,r-a)/u[1],_=d.a0??0,E=d.a1??1,w=S=>h+(_+(E-_)*S/o)*Math.PI*2;if(f){let S=this.n;for(let A=0;A<=o;A++){let M=w(A),y=Math.cos(M),I=Math.sin(M);this.v(t+y*r,n,e+I*r,y/x,p/x,I/x,b*A/o,0,g,l),this.v(t+y*a,i,e+I*a,y/x,p/x,I/x,b*A/o,v,c,l)}for(let A=0;A<o;A++){let M=S+A*2;this.t(M,M+2,M+3),this.t(M,M+3,M+1)}}else for(let S=0;S<o;S++){let A=w(S),M=w(S+1);this.quad([t+Math.cos(A)*r,n,e+Math.sin(A)*r],[t+Math.cos(M)*r,n,e+Math.sin(M)*r],[t+Math.cos(M)*a,i,e+Math.sin(M)*a],[t+Math.cos(A)*a,i,e+Math.sin(A)*a],l,c,{ao:d.ao,u:b/o,w:v})}if(d.cap&&a>.01){let S=this.n;this.v(t,i,e,0,1,0,0,0,c,d.capl??C.PLAIN);for(let A=0;A<=o;A++){let M=w(A);this.v(t+Math.cos(M)*a,i,e+Math.sin(M)*a,0,1,0,0,0,c,d.capl??C.PLAIN)}for(let A=0;A<o;A++)this.t(S,S+A+1,S+A+2)}}dome(t,e,n,i,r,a=24,o=7,l=qt,c={}){let d=c.lay??C.LEAD,u=this.n,h=c.a0??0,f=c.a1??1,p=Math.max(2,Math.round(2*Math.PI*i/(Be[d]??Be[0])[0]));for(let x=0;x<=o;x++){let g=x/o*Math.PI/2,m=Math.cos(g),b=Math.sin(g),v=m/i,_=b/r,E=Math.hypot(v,_);v/=E,_/=E;for(let w=0;w<=a;w++){let S=(h+(f-h)*w/a)*Math.PI*2,A=Math.cos(S),M=Math.sin(S);this.v(t+A*i*m,n+r*b,e+M*i*m,A*v,_,M*v,p*w/a,g*i/(Be[d]??Be[0])[1],l,d)}}for(let x=0;x<o;x++)for(let g=0;g<a;g++){let m=u+x*(a+1)+g,b=m+a+1;this.t(m,m+1,b+1),x<o-1&&this.t(m,b+1,b)}c.alem&&this.alem(t,e,n+r-.1,c.alem)}alem(t,e,n,i){let r=Io;this.frus(t,e,n,n+i*.55,i*.045,i*.03,5,C.PLAIN,r),this.dome(t,e,n+i*.16,i*.12,i*.12,6,2,r,{lay:C.PLAIN}),this.dome(t,e,n+i*.38,i*.085,i*.085,6,2,r,{lay:C.PLAIN}),this.frus(t,e,n+i*.55,n+i,i*.07,.01,5,C.PLAIN,r)}poly(t,e,n,i,r){let a=Be[i]??Be[0],o,l=e.length?t.concat(...e):t;!e.length&&t.length===4&&ix(t)?o=[[0,1,2],[0,2,3]]:o=Xi.triangulateShape(t.map(d=>new Et(d[0],d[1])),e.map(d=>d.map(u=>new Et(u[0],u[1]))));let c=this.n;for(let d of l)this.v(d[0],n,d[1],0,1,0,d[0]/a[0],d[1]/a[1],r,i);for(let d of o)this.t(c+d[0],c+d[1],c+d[2])}hip(t,e,n,i,r,a=.45){let o=t,l=(v,_)=>Math.hypot(o[v][0]-o[_][0],o[v][1]-o[_][1]);l(0,1)+l(2,3)<l(1,2)+l(3,0)&&(o=[o[1],o[2],o[3],o[0]]);let c=(o[0][0]+o[1][0]+o[2][0]+o[3][0])/4,d=(o[0][1]+o[1][1]+o[2][1]+o[3][1])/4;o=o.map(v=>{let _=Math.hypot(v[0]-c,v[1]-d)||1,E=1+a*1.3/_;return[c+(v[0]-c)*E,d+(v[1]-d)*E]});let u=(l(0,1)+l(2,3))/2,h=(l(1,2)+l(3,0))/2,f=Math.min(.5,.5*h/u*.95),p=[(o[3][0]+o[0][0])/2,(o[3][1]+o[0][1])/2],x=[(o[1][0]+o[2][0])/2,(o[1][1]+o[2][1])/2],g=[p[0]+(x[0]-p[0])*f,e+n,p[1]+(x[1]-p[1])*f],m=[x[0]+(p[0]-x[0])*f,e+n,x[1]+(p[1]-x[1])*f],b=o.map(v=>[v[0],e,v[1]]);this.quad(b[0],b[1],m,g,i,r),this.quad(b[2],b[3],g,m,i,r),this.tri(b[1],b[2],m,i,r),this.tri(b[3],b[0],g,i,r)}gable(t,e,n,i,r,a,o,l,c,d){let u=t-n/2,h=t+n/2,f=e-i/2,p=e+i/2;this.quad([h,r,f],[h,r,p],[t,r+a,p],[t,r+a,f],o,l),this.quad([u,r,p],[u,r,f],[t,r+a,f],[t,r+a,p],o,l),this.tri([u,r,f],[h,r,f],[t,r+a,f],c??C.PLAIN,d??l),this.tri([h,r,p],[u,r,p],[t,r+a,p],c??C.PLAIN,d??l)}arch(t,e,n,i,r,a,o,l,c,d,u=8,h=1.12){let f=Math.hypot(n-t,i-e),p=(n-t)/f,x=(i-e)/f,g=Be[c]??Be[0],m=x,b=-p,v=(A,M)=>this.v(t+p*A,M,e+x*A,m,0,b,A/g[0],M/g[1],d,c),_=(A,M,y,I)=>{let N=v(A,y),O=v(M,y),k=v(M,I),Y=v(A,I);this.t(N,O,k),this.t(N,k,Y)};l>0&&(_(0,l,r,o),_(f-l,f,r,o));let E=(f-2*l)/2,w=l,S=a;for(let A=1;A<=u;A++){let M=Math.PI*(1-A/u),y=l+E+Math.cos(M)*E,I=Math.min(o-.05,a+Math.pow(Math.sin(M),.92)*E*h),N=v(w,S),O=v(y,I),k=v(y,o),Y=v(w,o);this.t(N,O,k),this.t(N,k,Y),w=y,S=I}}mesh(t){let e=new ue,n=this.n;e.setAttribute("position",new ge(this.P.slice(0,n*3),3)),e.setAttribute("normal",new ge(this.N.slice(0,n*4),4,!0)),e.setAttribute("uv",new ge(this.T.slice(0,n*2),2)),e.setAttribute("aCol",new ge(this.C.slice(0,n*4),4,!0)),e.setIndex(new ge(n<65536?new Uint16Array(this.I.subarray(0,this.m)):this.I.slice(0,this.m),1)),e.computeBoundingSphere(),e.computeBoundingBox();let i=new Nt(e,t);return i.matrixAutoUpdate=!1,i}},qt=[142,147,154],Io=[226,178,74],$n=[214,205,188],Wt=[238,234,226],Nn=[186,98,66];function ix(s){for(let t=0;t<4;t++){let e=s[t],n=s[(t+1)%4],i=s[(t+2)%4];if((n[0]-e[0])*(i[1]-n[1])-(n[1]-e[1])*(i[0]-n[0])<0)return!1}return!0}var q={meta:null,dem:null},is=512,uc=s=>fetch(s).then(t=>{if(!t.ok)throw new Error(s+" "+t.status);return t.arrayBuffer()});async function dc(s,t,e={}){let n=await fetch(s).then(a=>{if(!a.ok)throw new Error(s+" "+a.status);return a.blob()}),i=await createImageBitmap(n,{colorSpaceConversion:"none",premultiplyAlpha:"none"});if(t&&i.width>t){let a=document.createElement("canvas");a.width=t,a.height=Math.round(i.height*t/i.width);let o=a.getContext("2d");o.imageSmoothingQuality="high",o.drawImage(i,0,0,a.width,a.height),i.close(),i=a}let r=new Fe(i);return r.flipY=!1,r.colorSpace=Mn,r.wrapS=r.wrapT=Bn,r.minFilter=e.nomip?Ne:mn,r.generateMipmaps=!e.nomip,r.anisotropy=e.aniso??1,r.needsUpdate=!0,r}async function Yu(s,t){let e="data/",n=q.meta=await fetch(e+"world.json").then(_=>_.json());t(.08);let[i,r,a,o,l,c]=await Promise.all([uc(e+"dem.bin"),uc(e+"buildings.bin"),uc(e+"trees.bin"),dc(e+"ground_core.webp",s.core,{aniso:s.aniso}),dc(e+"ground_far.webp",0,{aniso:2}),dc(e+"coast.png",0,{nomip:!0})]);t(.2),q.dem=new Float32Array(new Uint16Array(i)).map(_=>_/100),q.bld=new DataView(r),q.trees=a,q.core=o,q.far=l,q.coast=c;let[d,u,h,f]=n.world,[p,x,g]=n.core;q.X0=d,q.X1=u,q.N0=h,q.N1=f,q.wr=new ce(d,f,u-d,-(f-h)),q.cr=new ce(p,x,g,0);let m=document.createElement("canvas");m.width=c.image.width,m.height=c.image.height;let b=m.getContext("2d",{willReadFrequently:!0});b.drawImage(c.image,0,0);let v=b.getImageData(0,0,m.width,m.height).data;q.cw=m.width,q.chh=m.height,q.sd=new Uint8Array(m.width*m.height);for(let _=0;_<q.sd.length;_++)q.sd[_]=v[_*4]}function Un(s,t){let e=Math.round((s-q.X0)/4),n=Math.round((q.N1-t)/4);return e<0||n<0||e>=q.cw||n>=q.chh?-20:(q.sd[n*q.cw+e]-128)/6}function ye(s,t){let e=q.meta.demStep,[n,i]=q.meta.demSize,r=(s-q.X0)/e,a=(t-q.N0)/e;r=Math.min(Math.max(r,0),n-1.001),a=Math.min(Math.max(a,0),i-1.001);let o=r|0,l=a|0,c=r-o,d=a-l,u=q.dem,h=l*n+o;return(u[h]*(1-c)+u[h+1]*c)*(1-d)+(u[h+n]*(1-c)+u[h+n+1]*c)*d}var Fn=(s,t)=>Un(s,t)>0?ye(s,t):0,we={c:null,f:null};function $u(){we.cn=1536,we.c=new Float32Array(we.cn*we.cn),we.fw=Math.ceil((q.X1-q.X0)/4),we.fh=Math.ceil((q.N1-q.N0)/4),we.f=new Float32Array(we.fw*we.fh)}function Pe(s,t){let[e,n,i]=q.meta.core,r=0;if(s>e&&s<e+i&&t>n&&t<n+i)r=we.c[((t-n)/2|0)*we.cn+((s-e)/2|0)];else{let a=(s-q.X0)/4|0,o=(t-q.N0)/4|0;a>=0&&o>=0&&a<we.fw&&o<we.fh&&(r=we.f[o*we.fw+a])}return Math.max(r,Fn(s,t))}function Vu(s,t,e,n,i,r,a,o){let l=a.map(p=>[(p[0]-n)/r-.5,(p[1]-i)/r-.5,p[2]]),c=Math.max(0,Math.floor(Math.min(l[0][1],l[1][1],l[2][1]))),d=Math.min(e-1,Math.ceil(Math.max(l[0][1],l[1][1],l[2][1]))),u=Math.max(0,Math.floor(Math.min(l[0][0],l[1][0],l[2][0]))),h=Math.min(t-1,Math.ceil(Math.max(l[0][0],l[1][0],l[2][0]))),f=(l[1][0]-l[0][0])*(l[2][1]-l[0][1])-(l[2][0]-l[0][0])*(l[1][1]-l[0][1]);if(Math.abs(f)<1e-6||h-u<2&&d-c<2){let p=o??Math.max(l[0][2],l[1][2],l[2][2]);for(let x=c;x<=d;x++)for(let g=u;g<=h;g++)s[x*t+g]<p&&(s[x*t+g]=p);return}for(let p=c;p<=d;p++)for(let x=u;x<=h;x++){let g=((x-l[0][0])*(l[2][1]-l[0][1])-(l[2][0]-l[0][0])*(p-l[0][1]))/f,m=((l[1][0]-l[0][0])*(p-l[0][1])-(x-l[0][0])*(l[1][1]-l[0][1]))/f;if(g<-.25||m<-.25||g+m>1.25)continue;let b=o??Math.max(0,Math.min(Math.max(l[0][2],l[1][2],l[2][2]),l[0][2]+(l[1][2]-l[0][2])*g+(l[2][2]-l[0][2])*m));s[p*t+x]<b&&(s[p*t+x]=b)}}function pc(s,t,e,n){let[i,r,a]=q.meta.core,o=[s,t,e];o.some(l=>l[0]>i&&l[0]<i+a&&l[1]>r&&l[1]<r+a)&&Vu(we.c,we.cn,we.cn,i,r,2,o,n),Vu(we.f,we.fw,we.fh,q.X0,q.N0,4,o,n)}function Zu(s){let t=s.P,e=s.I;for(let n=0;n<s.m;n+=3){let i=[0,1,2].map(r=>{let a=e[n+r]*3;return[t[a],-t[a+2],t[a+1]]});pc(i[0],i[1],i[2])}}function Ku(s,t){let e=q.gmat=Fu(q.core,q.far,q.coast,q.cr,q.wr),n=q.tiles=[];for(let l=q.N0;l<q.N1;l+=is)for(let c=q.X0;c<q.X1;c+=is){let d=!1;for(let f=0;f<=32&&!d;f++)for(let p=0;p<=32;p++)if(Un(c+p*16,l+f*16)>-1){d=!0;break}if(!d)continue;let u=[i(c,l,32),i(c,l,8)],h=new Nt(u[0],e);h.matrixAutoUpdate=!1,h.userData={lod:u,cx:c+is/2,cz:-(l+is/2)},h.renderOrder=2,s.add(h),n.push(h)}function i(l,c,d){let u=is/d,h=d+3,f=new Float32Array(h*h*3),p=new Float32Array(h*h*3),x=[];for(let m=0;m<h;m++)for(let b=0;b<h;b++){let v=Math.min(Math.max(b-1,0),d),_=Math.min(Math.max(m-1,0),d),E=l+v*u,w=c+_*u,S=b!==v+1||m!==_+1,A=(m*h+b)*3,M=16;f[A]=E,f[A+1]=ye(E,w)-(S?9:0),f[A+2]=-w;let y=(ye(E-M,w)-ye(E+M,w))/(2*M),I=(ye(E,w-M)-ye(E,w+M))/(2*M),N=Math.hypot(y,1,I);if(p[A]=y/N,p[A+1]=1/N,p[A+2]=-I/N,b<h-1&&m<h-1){let O=m*h+b;x.push(O,O+1,O+h+1,O,O+h+1,O+h)}}let g=new ue;return g.setAttribute("position",new ge(f,3)),g.setAttribute("normal",new ge(p,3)),g.setIndex(x),g.computeBoundingSphere(),g}let r=new Nt(new an(26e3,26e3,1,1).rotateX(-Math.PI/2),Ou(q.coast,q.wr));r.position.set(1600,0,-1200),r.frustumCulled=!1,r.renderOrder=3,s.add(r);let a=new _e(8192);for(let l of q.meta.coast)for(let c=1;c<l.length;c++){let[d,u]=[l[c-1],l[c]],h=Math.max(ye(d[0],d[1]),1.7),f=Math.max(ye(u[0],u[1]),1.7);for(let[p,x,g,m]of[[d,u,h,f],[u,d,f,h]])a.quad([p[0],-1.5,p[1]],[x[0],-1.5,x[1]],[x[0],m+.25,x[1]],[p[0],g+.25,p[1]],C.STONE,[128,124,118],{ao:.4})}let o=a.mesh(Dn());o.frustumCulled=!1,o.layers.enable(1),o.layers.enable(3),s.add(o)}var sx=["e9dcc0","dcc19a","d3a184","c4c4bf","efeae0","b9c3b1","afc0ca","d1b48c","b98570","e4d2a4","d9d3c8","cbb6a4","e8e4da","bfa98f"].map(s=>Co(parseInt(s,16))),rx=["f0ebe0","ab7460","cfb07c","8fa9a5","c98f79","e7dcc3","8d9fb5","a7b48f"].map(s=>Co(parseInt(s,16))),ax=["ded3bf","d3c6ae","e6dfd1","c9bca6","d8c3a5","cfc9bf"].map(s=>Co(parseInt(s,16))),Gu=[226,214,190];async function Ju(s,t,e,n){let i=q.bld,r=i.getUint32(0,!0),a=q.bmat=Dn(),o=4,l=Yn(5),c=new Map;q.chunks=[];let[d,u,h]=q.meta.core,f=(x,g)=>{let m=((g-q.N0)/is|0)*64+((x-q.X0)/is|0),b=c.get(m);return b||(b={g:new _e(8192),marks:[],core:!1},c.set(m,b)),b},p=performance.now();for(let x=0;x<r;x++){let g=i.getUint16(o,!0)/5+q.X0,m=i.getUint16(o+2,!0)/5+q.N0,b=i.getUint16(o+4,!0)/10,v=i.getUint8(o+6),_=i.getUint8(o+7);o+=8;let E=[];for(let A=0;A<_;A++){let M=i.getUint8(o);o+=2;let y=[];for(let I=0;I<M;I++,o+=4)y.push([i.getInt16(o,!0)/20+g,i.getInt16(o+2,!0)/20+m]);E.push(y)}let w=f(g,m),S=g>d&&g<d+h&&m>u&&m<u+h;w.core||(w.core=S),ox(w.g.frame(0,0,0,1),E,g,m,b,v,S,l),w.marks.push(w.g.m),!(x&511)&&performance.now()-p>60&&(e(.25+.4*x/r),await n(),p=performance.now())}for(let[x,g]of c){let m=g.g.mesh(a),b=g.marks,v=_=>b[Math.min(b.length-1,Math.floor(b.length*_))];m.userData={full:g.g.m,mid:v(.62),low:v(.28)},m.renderOrder=1,m.layers.enable(1),m.layers.enable(3),s.add(m),q.chunks.push(m),g.g=null}q.bld=null}function Qu(s){let t=0,e=[1,0];for(let c=0;c<s.length;c++){let d=s[c],u=s[(c+1)%s.length],h=Math.hypot(u[0]-d[0],u[1]-d[1]);h>t&&(t=h,e=[(u[0]-d[0])/h,(u[1]-d[1])/h])}let n=1e9,i=-1e9,r=1e9,a=-1e9;for(let c of s){let d=c[0]*e[0]+c[1]*e[1],u=-c[0]*e[1]+c[1]*e[0];n=Math.min(n,d),i=Math.max(i,d),r=Math.min(r,u),a=Math.max(a,u)}let o=(n+i)/2,l=(r+a)/2;return{x:o*e[0]-l*e[1],n:o*e[1]+l*e[0],w:i-n,d:a-r,dx:e[0],dn:e[1]}}var Ar=(s,t)=>{let e=!1;for(let n=0,i=t.length-1;n<t.length;i=n++)t[n][1]>s[1]!=t[i][1]>s[1]&&s[0]<(t[i][0]-t[n][0])*(s[1]-t[n][1])/(t[i][1]-t[n][1])+t[n][0]&&(e=!e);return e},fc=(s,t)=>{let e=1e9;for(let n of t)for(let i=0;i<n.length;i++){let r=n[i],a=n[(i+1)%n.length],o=a[0]-r[0],l=a[1]-r[1],c=Math.max(0,Math.min(1,((s[0]-r[0])*o+(s[1]-r[1])*l)/(o*o+l*l||1)));e=Math.min(e,Math.hypot(s[0]-r[0]-o*c,s[1]-r[1]-l*c))}return e},Rr=(s,t)=>s[Math.floor(t()*s.length)];function ox(s,t,e,n,i,r,a,o){let l=t[0],c=1e9,d=0;for(let S of l){let A=ye(S[0],S[1]);c=Math.min(c,A),d=Math.max(d,A)}let u=Math.max(c+i,d+2.6),h=Math.abs(l.reduce((S,A,M)=>{let y=l[(M+1)%l.length];return S+A[0]*y[1]-y[0]*A[1]},0))/2,f=r===6||r===7||r===5||r===8||r===10||r===9?Qu(l):null,p,x,g,m=0,b=Nn;switch(r){case 1:p=C.AHSAP,x=Rr(rx,o),m=1;break;case 2:p=C.KAGIR,x=Rr(ax,o),m=h<500?1:0;break;case 3:p=C.MODERN,x=Rr([[190,200,208],[208,205,198],[168,178,186]],o);break;case 4:p=C.PLAIN,x=Rr([[186,180,170],[160,166,170],[172,150,132]],o),m=h<900?1:0,b=[126,132,138];break;case 5:p=i>8?C.BRICK:C.BRICK,x=[222,206,184];break;case 7:p=C.STONE,x=$n;break;case 8:p=C.KAGIR,x=[206,190,170];break;case 9:p=C.MOSQ,x=Gu,m=1,b=[128,134,142];break;case 10:p=C.KAGIR,x=[216,200,172];break;default:p=o()<.58?C.APT1:C.APT2,x=Rr(sx,o),m=o()<.8?1:0}if(r===6){cx(s,f,c,i,a,o),Wu(l,c+i+Math.min(f.w,f.d)*.32);return}{let S=.86+o()*.2;x=[x[0]*S,x[1]*S,x[2]*S]}g=Be[p];let v=c-1.5,_=-1.5/g[1];for(let S of t)for(let A=0;A<S.length;A++){let M=S[A],y=S[(A+1)%S.length];s.wall(M[0],M[1],y[0],y[1],v,u,p,x,{v0:_,w:(u-v)/g[1]})}let E=t.slice(1),w=l.length===4&&!E.length;if(r===5){s.poly(l,E,u,C.LEAD,qt);let S=h>9e3,A=S?9:5.6,M=A*.4,y=Math.ceil(f.w/A/2),I=Math.ceil(f.d/A/2);for(let N=-y;N<=y;N++)for(let O=-I;O<=I;O++){let k=N*A,Y=O*A,G=[f.x+k*f.dx-Y*f.dn,f.n+k*f.dn+Y*f.dx];if(!(!Ar(G,l)||E.some(et=>Ar(G,et))||fc(G,t)<M*.95)){if(S&&(N+O*2)%5){if(O%2)continue;s.frame(G[0],G[1],f.dx,f.dn),s.gable(0,0,A*1.55,A,u,2.2,C.TILE,Nn,C.BRICK,x),s.frame(0,0,0,1)}else s.frus(G[0],G[1],u-.2,u+.7,M*1.03,M,8,C.STONE,$n),s.dome(G[0],G[1],u+.7,M,M*.8,a?10:6,3);!S&&!((N*7+O*3)%4)&&s.box(G[0]+M,G[1]+M,.8,.8,u,u+2.6,C.STONE,$n)}}}else if(r===7){s.poly(l,E,u,C.LEAD,qt);let S=Math.min(f.w,f.d)*.44;s.frus(f.x,f.n,u,u+S*.35,S,S*.97,12,C.STONE,$n,{smooth:!0}),s.dome(f.x,f.n,u+S*.35,S*.97,S*.85,16,5,qt,{alem:1.8})}else if(r===8)s.poly(l,E,u,C.PLAIN,qt),s.frame(f.x,f.n,f.dx,f.dn),s.gable(0,0,f.d*.9,f.w*.94,u,f.d*.28,C.TILE,Nn,C.STONE,$n),s.box(0,-f.w*.42,4.5,4.5,u-1,u+9,C.DRUM,$n),s.frus(0,-f.w*.42,u+9,u+15,3.2,.05,4,C.LEAD,qt,{ph:Math.PI/4}),s.frame(0,0,0,1);else if(r===9&&h>900){s.poly(l,E,u,C.LEAD,qt);let S=9.5,A=Math.ceil(f.w/S/2),M=Math.ceil(f.d/S/2);for(let y=-A;y<=A;y++)for(let I=-M;I<=M;I++){let N=[f.x+y*S*f.dx-I*S*f.dn,f.n+y*S*f.dn+I*S*f.dx],O=o();if(!(!Ar(N,l)||fc(N,t)<4.2)){if(O<.5){let k=3+o()*1.4;s.frus(N[0],N[1],u,u+1.6,k,k,12,C.STONE,$n),s.dome(N[0],N[1],u+1.6,k,k*.75,14,4,qt,{alem:1.6})}else O<.85&&(s.frame(N[0],N[1],f.dx,f.dn),s.hip([[-4.4,-4.4],[4.4,-4.4],[4.4,4.4],[-4.4,4.4]],u+1.2,2.4,C.LEAD,qt,.5),s.box(0,0,8.4,8.4,u,u+1.2,C.PLAIN,Gu,{open:1}),s.frame(0,0,0,1));o()<.4&&(s.box(N[0]+4,N[1]+3,1.1,1.1,u,u+4.4,C.STONE,$n),s.dome(N[0]+4,N[1]+3,u+4.4,.7,.7,6,2))}}}else if(m&&w&&h<(r===9?900:720)){let S=Math.min(Math.hypot(l[0][0]-l[1][0],l[0][1]-l[1][1]),Math.hypot(l[1][0]-l[2][0],l[1][1]-l[2][1])),A=Math.min(3.6,S*.25),M=.82+o()*.3;if(s.hip(l,u,A,b===Nn?C.TILE:C.LEAD,[b[0]*M,b[1]*M,b[2]*M],r===1||r===9?.9:.4),a&&o()<.55){let y=l[0],I=l[2],N=.34;s.box(y[0]+(I[0]-y[0])*N,y[1]+(I[1]-y[1])*N,.8,.8,u+A*.2,u+A+1.1,C.BRICK,[205,170,150])}S>3&&a&&r===0&&o()<.16&&q.smoke&&q.smoke.push([l[0][0]+(l[2][0]-l[0][0])*.34,u+A+1.2,l[0][1]+(l[2][1]-l[0][1])*.34])}else if(s.poly(l,E,u,C.PLAIN,[150,148,146]),a&&h>90&&o()<.7){let S=l[0],A=l[l.length>>1],M=[(S[0]+A[0])/2,(S[1]+A[1])/2];Ar(M,l)&&!E.some(y=>Ar(M,y))&&fc(M,t)>2.4&&s.box(M[0],M[1],3,3.6,u,u+2.4,C.PLAIN,x)}r===10&&lx(s,l,u,x),Wu(l,u+(m?1.5:.3))}function Wu(s,t){for(let e=1;e<s.length-1;e++)s.length===4&&pc(s[0],s[e],s[e+1],t);if(s.length!==4)for(let e of Xi.triangulateShape(s.map(n=>new Et(n[0],n[1])),[]))pc(s[e[0]],s[e[1]],s[e[2]],t)}function lx(s,t,e,n){let i=Qu(t);s.frame(i.x,i.n,i.dx,i.dn);let r=i.d,a=i.w;s.box(0,0,r*.9,a*.9,e,e+1.2,C.STONE,n),s.hip([[-r*.45,-a*.45],[r*.45,-a*.45],[r*.45,a*.45],[-r*.45,a*.45]],e+1.2,11,C.LEAD,[104,112,124]);for(let o of[-1,1])for(let l of[-1,1])s.frus(o*r*.46,l*a*.46,e-24,e+7,5,5,12,C.KAGIR,n,{smooth:!0}),s.frus(o*r*.46,l*a*.46,e+7,e+20,5.6,.1,12,C.LEAD,[104,112,124]);s.frame(0,0,0,1)}function cx(s,t,e,n,i,r){let a=t.dx,o=t.dn,l=[.67,-.742];for(let[v,_]of[[t.dx,t.dn],[-t.dx,-t.dn],[t.dn,-t.dx],[-t.dn,t.dx]])v*l[0]+_*l[1]>a*l[0]+o*l[1]&&(a=v,o=_);let c=Math.abs(a*t.dx+o*t.dn)>.7,d=c?t.w:t.d,u=c?t.d:t.w,h=Math.min(u,d),f=r()<.6?$n:Wt,p=i?16:10;s.frame(t.x,t.n,a,o,e);let x=Math.max(0,(d-h)/2),g=h*.4,m=n*.3+1;if(s.box(0,x*.5,u*.98,Math.max(h,d-x*.5)*.98,-1.5,n,C.MOSQ,f),s.frus(0,x,n,n+m,g*1.04,g,p,C.DRUM,f,{smooth:!0,w:1}),s.dome(0,x,n+m,g,g*.82,p,5,qt,{alem:2}),h>13)for(let v of[-1,1])for(let _ of[-1,1])s.dome(v*h*.4,x+_*h*.4,n,h*.1,h*.1,7,2);if(x>2.5){let v=Math.max(3,Math.round(u/5));for(let _=0;_<v;_++)s.dome((_+.5-v/2)*u/v,-d/2+2.4,n-.1,Math.min(2.3,u/v*.45),1.6,7,2)}let b=n+9+h*.72;ze(s,u*.49,-d/2+Math.min(d*.35,x*2+1),b,Math.max(.95,h*.045),h>24?2:1,f,i?10:6),h>32&&ze(s,-u*.49,-d/2+Math.min(d*.35,x*2+1),b,Math.max(.95,h*.045),2,f,i?10:6),s.frame(0,0,0,1)}function ze(s,t,e,n,i,r,a=Wt,o=14,l={}){let c=n*.15,d=n-c-n*.035,u=l.base??n*.2,h=l.lay??C.STONE;s.box(t,e,i*3,i*3,-1.5,u*.78,h,a,{open:1}),s.frus(t,e,u*.78,u,i*1.75,i*1.05,8,h,a,{ph:Math.PI/8}),s.frus(t,e,u,d,i*1.03,i*.86,o,h,a,{smooth:!0});let f=d-u;for(let p=0;p<r;p++){let x=r===1?u+f*.8:r===2?u+f*(.52+p*.3):u+f*(.4+p*.235);s.frus(t,e,x-i*1.5,x,i*.95,i*1.75,o,C.STONE,a),s.frus(t,e,x,x+.95,i*1.75,i*1.75,o,C.DRUM,a,{u:o,w:.5,cap:1}),s.dome(t,e,x,i*1.66,.1,o,1,a,{lay:C.PLAIN})}s.frus(t,e,d,d+.4,i*1.12,i*1.12,o,C.STONE,a),s.frus(t,e,d+.4,n-n*.03,i*1.12,.05,o,C.LEAD,[112,119,129]),s.alem(t,e,n-n*.045,Math.max(1.6,n*.05))}function ju(s,t){let e=new DataView(q.trees),n=e.byteLength/6,i=new Map;for(let u=0;u<n;u++){let h=e.getUint16(u*6,!0)/5+q.X0,f=e.getUint16(u*6+2,!0)/5+q.N0,p=e.getUint8(u*6+4),x=e.getUint8(u*6+5)/100,g=((f-q.N0)/256|0)*128+((h-q.X0)/256|0),m=i.get(g);m||i.set(g,m=[[],[],[],[]]),m[p].push([h,f,x])}let r=[Xu(3,1.25),Xu(8,.95),qu(1),qu(0)],a=ux(),o=new ne,l=new fn,c=new L(0,1,0),d=Yn(77);q.treeChunks=[];for(let u of i.values())u.forEach((h,f)=>{if(!h.length)return;let p=new Gn(r[f],a,h.length);h.sort(()=>d()-.5),h.forEach(([x,g,m],b)=>{l.setFromAxisAngle(c,d()*6.28);let v=m*(.92+d()*.16);o.compose(new L(x,ye(x,g)-.15,-g),l,new L(v,m,v)),p.setMatrixAt(b,o)}),p.computeBoundingSphere(),p.matrixAutoUpdate=!1,p.userData.n=h.length,p.layers.enable(2),s.add(p),q.treeChunks.push(p)})}function td(s,t,e,n,i){let r=new ue;return r.setAttribute("position",new Ht(s,3)),r.setAttribute("normal",new Ht(t,3)),r.setAttribute("uv",new Ht(e,2)),r.setAttribute("aC",new Ht(n,3)),r.setIndex(i),r}function Xu(s,t){let e=Yn(s),n=[],i=[],r=[],a=[],o=[],l=11*t,c=(h,f,p,x)=>{let g=new L().subVectors(f,h).normalize(),m=new L(0,0,1).cross(g).normalize();m.lengthSq()<.1&&m.set(1,0,0);let b=new L().crossVectors(g,m),v=n.length/3,_=5;for(let E=0;E<=_;E++){let w=E/_*6.283,S=Math.cos(w),A=Math.sin(w);for(let[M,y]of[[h,p],[f,x]])n.push(M.x+(m.x*S+b.x*A)*y,M.y+(m.y*S+b.y*A)*y,M.z+(m.z*S+b.z*A)*y),i.push(m.x*S+b.x*A,m.y*S+b.y*A,m.z*S+b.z*A),r.push(-1,-1),a.push(.2,.165,.135)}for(let E=0;E<_;E++){let w=v+E*2;o.push(w,w+2,w+3,w,w+3,w+1)}},d=new L,u=new L(.2,l*.36,.1);c(d,u,.36*t,.26*t);for(let h=0;h<5;h++){let f=h/5*6.28+e(),p=new L(Math.cos(f)*l*(.2+e()*.1),l*(.62+e()*.16),Math.sin(f)*l*(.2+e()*.1));c(u,p,.17*t,.05*t)}for(let h=0;h<7;h++){let f=h/7*6.28+e()*.5,p=l*(.36+e()*.1),x=h<5?.25+e()*.35:1.1,g=h<5?l*.13:0,m=Math.cos(f)*g,b=Math.sin(f)*g,v=h<5?l*.3:l*.55,_=-Math.sin(f),E=Math.cos(f),w=Math.cos(f)*Math.sin(x),S=Math.cos(x),A=Math.sin(f)*Math.sin(x),M=l*.72,y=n.length/3;for(let[I,N]of[[-1,0],[1,0],[1,1],[-1,1]]){n.push(m+_*p*I+w*M*(N-(h<5?0:.5)),v+S*M*N,b+E*p*I+A*M*(N-(h<5?0:.5)));let O=Math.hypot(_*I*.6+w,.75,E*I*.6+A);i.push((_*I*.6+w)/O,.75/O,(E*I*.6+A)/O),r.push((I+1)/2,N),a.push(1,1,1)}o.push(y,y+1,y+2,y,y+2,y+3)}return td(n,i,r,a,o)}function qu(s){let t=Yn(9),e=[],n=[],i=[],r=[],a=[],o=[];if(s)for(let c=0;c<7;c++){let d=c/6;o.push([1.25*Math.sin(.5+d*2.35)+.18,1+c*2,3.4])}else for(let c=0;c<7;c++)o.push([3.5*(1-c/7.6),1.5+c*1.45,2.5]);o.forEach(([c,d,u],h)=>{let f=e.length/3,p=11,x=t()*6;for(let g=0;g<=p;g++){let m=g%p,b=m/p*6.283+x,v=(m%2?1.12:.74)*(.9+(Math.sin(m*7.3+h*3)+1)*.1),_=Math.cos(b),E=Math.sin(b),w=m%2?.55:0;e.push(_*c*v,d-w*(s?.4:1),E*c*v),n.push(_*.85,.35,E*.85),i.push(s?-3:-2,0),r.push(.038,.062,.042),e.push(_*c*.12,d+u,E*c*.12),n.push(_*.7,.75,E*.7),i.push(s?-3:-2,0),r.push(.075,.11,.07)}for(let g=0;g<p;g++){let m=f+g*2;a.push(m,m+1,m+3,m,m+3,m+2)}});let l=e.length/3;for(let c=0;c<=5;c++){let d=c/5*6.283;for(let u of[-.3,2.4])e.push(Math.cos(d)*.22,u,Math.sin(d)*.22),n.push(Math.cos(d),0,Math.sin(d)),i.push(-1,-1),r.push(.15,.12,.1)}for(let c=0;c<5;c++){let d=l+c*2;a.push(d,d+1,d+3,d,d+3,d+2)}return td(e,n,i,r,a)}function hx(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=Yn(21);e.lineCap="round";let i=[],r=(o,l,c,d,u,h)=>{let f=o+Math.cos(c)*d,p=l-Math.sin(c)*d;if(i.push([o,l,f,p,u]),h>0){let x=h>3?3:2+(n()<.55?1:0);for(let g=0;g<x;g++)r(f,p,c+(n()-.5)*1.35,d*(.62+n()*.24),u*.66,h-1);n()<.6&&r(o+(f-o)*.55,l+(p-l)*.55,c+(n()<.5?-1:1)*(.5+n()*.5),d*.6,u*.55,h-1)}};for(let o of[1.57,1.05,2.1])r(512/2,508,o,512*.2,8,5);e.strokeStyle="#4a3f36";for(let o of i)e.lineWidth=Math.max(1.5,o[4]),e.beginPath(),e.moveTo(o[0],o[1]),e.lineTo(o[2],o[3]),e.stroke();e.strokeStyle="#eef3f8";for(let o of i){e.lineWidth=Math.max(1.3,o[4]*.62);let l=Math.max(.8,o[4]*.34);e.globalAlpha=Math.abs(o[2]-o[0])>Math.abs(o[3]-o[1])*.45?1:.35,e.beginPath(),e.moveTo(o[0],o[1]-l),e.lineTo(o[2],o[3]-l),e.stroke()}let a=new rn(t);return a.colorSpace=Mn,a.anisotropy=4,a}function ux(){return new Gt({side:de,uniforms:{...Ct,uTwig:{value:q.twig=hx()}},vertexShader:"attribute vec3 aC; varying vec3 vN,vW,vC; varying vec2 vT; uniform float uTime; void main(){vec4 w=instanceMatrix*vec4(position,1.); float s=sin(uTime*1.3+w.x*.21+w.z*.17)*.012*position.y; w.x+=s; w.z+=s*.6; vW=w.xyz; vN=normalize(mat3(instanceMatrix)*normal); vT=uv; vC=aC; gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D uTwig; varying vec3 vN,vW,vC; varying vec2 vT; ${Ie}
void main(){ vec3 a=vC; vec3 n=normalize(vN);
  if(vT.x>-.5){ vec4 t=texture2D(uTwig,vT); float d=length(vW-cameraPosition); if(t.a<mix(.42,.16,smoothstep(40.,500.,d))) discard; a=lin(t.rgb/max(t.a,.3)); a=mix(a,vec3(.62,.655,.70),.18*uSnowAmt); }
  else { float k=texture2D(uNoise,vW.xz*.55+vW.y*.37).g; if(!gl_FrontFacing) a*=.45; float s=vT.x<-1.5?smoothstep(.50,.66,k*.8+n.y*(vT.x<-2.5?.14:.30)):smoothstep(.5,.8,n.y+k*.4)*.6; a=mix(a,vec3(.78,.83,.885),s*uSnowAmt); }
  vec3 c=a*lightAt(n,vW)*(.72+.28*smoothstep(0.,6.,vW.y)); gl_FragColor=vec4(toScreen(fogged(c,vW)),1.); }`})}function mc(s,t){let e=s.position;for(let n of q.tiles){let i=Math.hypot(n.userData.cx-e.x,n.userData.cz-e.z),r=n.userData.lod[i<1300?0:1];n.geometry!==r&&(n.geometry=r)}for(let n of q.chunks){let i=n.geometry.boundingSphere,r=Math.max(0,i.center.distanceTo(e)-i.radius);n.visible=r<t.far,n.geometry.setDrawRange(0,r<t.lod1?n.userData.full:r<t.lod2?n.userData.mid:n.userData.low)}for(let n of q.treeChunks){let i=n.boundingSphere,r=Math.max(0,i.center.distanceTo(e)-i.radius);n.visible=r<t.tree;let a=r<t.tree*.3?1:r<t.tree*.6?.6:.35;n.count=Math.max(1,Math.ceil(n.userData.n*a))}}var dx=[214,158,130],Xe=[226,216,196],on=[176,172,164],gc=[70,66,62];var wi=[112,119,129];var Ti=[[1,1],[1,-1],[-1,-1],[-1,1]];function te(s,t,e,n={}){var r;let i=t.mesh(Dn({flood:n.flood??1,base:e,...n}));return i.layers.enable(1),i.layers.enable(3),s.add(i),n.ghost||Zu(t),((r=q).heroes||(r.heroes=[])).push(i),i}function Us(s,t,e,n,i,r,a,o,l,c,d={}){let u=(n-t)/r,h=(i-e)/r,f=Math.hypot(u,h),p=h/f,x=-u/f;for(let E=0;E<r;E++){let w=t+u*E,S=e+h*E;d.closed||(s.arch(w,S,w+u,S+h,0,o*.55,o,f*.07,C.STONE,c,8),s.arch(w+u,S+h,w,S,0,o*.55,o,f*.07,C.STONE,c,6),s.frus(w,S,0,o*.55,.38,.32,7,C.STONE,Wt,{smooth:!0}));let A=w+u/2-p*a/2,M=S+h/2-x*a/2;s.frus(A,M,o-.1,o+.7,l*1.02,l,12,C.STONE,c),s.dome(A,M,o+.7,l,l*.72,14,4,qt,{alem:l*.55})}let g=(E,w)=>[E,o,w],m=g(t,e),b=g(n,i),v=g(n-p*a,i-x*a),_=g(t-p*a,e-x*a);s.quad(m,b,v,_,C.LEAD,qt)}function Cr(s,t){let{r:e,top:n,hw:i,hb:r,hf:a,c:o}=t,l=t.wall??n*.3,c=e*.82,d=n*.085,u=n-c-d,h=t.sr??e*.92,f=u-h*.74;s.box(0,(a-r)/2,i*2,a+r,-2,l,C.MOSQ,o);let p=(i+Math.min(a,r))/2,x=Math.min(p*.84,e*1.95);s.box(0,0,x*2,x*2,l,l+(f-l)*.55,C.MOSQ,o,{w:.5});let g=e*1.09;s.box(0,0,g*2,g*2,l,u-.6,C.STONE,o),s.frus(0,0,u-.8,u+d,e*1.07,e*1.03,28,C.DRUM,o,{u:28,w:1,smooth:!0}),s.frus(0,0,u+d,u+d+.45,e*1.09,e*1.05,28,C.STONE,Wt),s.dome(0,0,u+d+.4,e*1.03,c,40,10,qt,{alem:e*.34});for(let b=0;b<28;b++){let v=(b+.5)/28*6.2832;s.box(Math.cos(v)*e*1.09,Math.sin(v)*e*1.09,.7,.7,u,u+d*.92,C.STONE,o)}let m=t.semi==="x2"?[[0,1],[0,-1]]:[[0,1],[0,-1],[1,0],[-1,0]];for(let[b,v]of m){let _=b*g*.93,E=v*g*.93;s.frus(_,E,f-n*.055,f,h*1.03,h,26,C.DRUM,o,{u:20,w:.7,smooth:!0}),s.dome(_,E,f,h,h*.74,30,7);let w=h*.46,S=h*.86;for(let A of[-1,1]){let M=_+(b*.78+v*A*.74)*S,y=E+(v*.78+b*A*.74)*S,I=f-w*1.15;s.frus(M,y,l-.5,I,w*1.05,w,14,C.DRUM,o,{u:9,w:.7,smooth:!0}),s.dome(M,y,I,w,w*.78,16,4,qt,{alem:w*.4})}}for(let[b,v]of Ti){s.frus(b*g*1.02,v*g*1.02,l,u+d*.75,e*.2,e*.19,8,C.STONE,o),s.dome(b*g*1.02,v*g*1.02,u+d*.75,e*.205,e*.26,12,4,qt,{alem:e*.16});let _=x*.83,E=t.cr??e*.3;if(s.frus(b*_,v*_,l,l+(f-l)*.72,E*1.04,E,12,C.DRUM,o,{u:8,w:.6,smooth:!0}),s.dome(b*_,v*_,l+(f-l)*.72,E,E*.8,14,4,qt,{alem:E*.45}),t.outer){let w=b*i*.86,S=v>0?a*.86:-r*.86;s.frus(w,S,l,l+1.4,E*.9,E*.88,12,C.STONE,o),s.dome(w,S,l+1.4,E*.88,E*.7,12,4,qt,{alem:E*.4})}}if(t.semi==="x2")for(let b of[-1,1]){s.box(b*g*1,0,1.2,g*1.7,l,u-.4,C.DRUM,o,{w:3});let v=5;for(let _=0;_<v;_++){let E=e*(_%2?.23:.36),w=(_-2)*i*.4;s.frus(b*(i+g)*.5,w,l,l+1.8,E*1.03,E,14,C.STONE,o),s.dome(b*(i+g)*.5,w,l+1.8,E,E*.8,16,4,qt,{alem:E*.4})}for(let _ of[-1,1])s.box(b*g*1.02,_*g*.96,3,3,l,u+d,C.STONE,o)}if(t.court){let[b,v,_]=t.court,E=-r,w=-r-v,S=t.ch??l*.62,A=Math.round(b*2/(_*2.35)),M=Math.round(v/(_*2.35)),y=_*2.3;s.wall(-b,w,b,w,-2,S,C.MOSQ,o,{w:1}),s.wall(b,w,b,E,-2,S,C.MOSQ,o,{w:1}),s.wall(-b,E,-b,w,-2,S,C.MOSQ,o,{w:1}),Us(s,b-y,w+y,-b+y,w+y,A-2,y,S,_,o),Us(s,-b+y,w,-b+y,E,M,y,S,_,o),Us(s,b-y,E,b-y,w,M,y,S,_,o),Us(s,-b,E-y,b,E-y,A,y,S+1.6,_,o);for(let[N,O]of[[-1,0],[1,0]])s.dome(N*(b-y/2),w+y/2,S,_,_*.8,12,4);s.box(0,w,8.5,3.4,-2,S*1.75,C.STONE,Wt),s.arch(-3,w-1.75,3,w-1.75,0,S*.7,S*1.35,.8,C.STONE,[120,112,102],10),s.dome(0,w,S*1.75,2.4,2,12,4,qt,{alem:1.6});let I=(w+E)/2;s.frus(0,I,-1,3.6,2.9,2.9,6,C.DRUM,Wt,{u:6,w:1}),s.dome(0,I,3.6,3.5,2,12,4,qt,{alem:1.4})}}var _c=[],ed=_c;function nd(s){let t,e,n=(i,r,a,o,l=ye(i,r))=>(t=new _e(2e4),e=l,t.frame(i,r,a,o,l));n(158.4,-750,.7,-.714),Cr(t,{r:12.6,top:43,hw:26.5,hb:26,hf:26,wall:15,c:[224,220,210],court:[30,54,2.9],ch:9.5,outer:1,cr:3.6});for(let[i,r]of[[-28.6,-28.4],[28.6,-28.4],[-28.6,28.4],[28.6,28.4]])ze(t,i,r,64,1.55,3,[228,224,214],16);for(let i of[-31,31])ze(t,i,-83,54,1.45,2,[228,224,214],16);for(let i of[-1,1])for(let r=0;r<6;r++)t.dome(i*28.5,-20+r*8,9,1.9,1.3,10,3);for(let i of[-1,1])t.box(i*28.5,0,4.2,48,-2,9,C.DRUM,[224,220,210],{w:2});te(s,t,e),n(424.1,-385.7,.843,-.538);{let i=dx,r=[198,146,120];t.box(0,1,70,74,-2,13,C.MOSQ,i,{w:1.5}),t.box(0,1,66,70,13,21.5,C.DRUM,i,{w:2}),t.box(0,-42,62,12,-2,14,C.MOSQ,i),t.box(0,-50,60,6,-2,8.5,C.KAGIR,r),t.box(0,0,36,37,20,40,C.STONE,i),t.box(0,0,40,40,39.6,41.4,C.STONE,i);for(let a of[-1,1]){t.box(a*18.4,0,1,31,22,39,C.DRUM,r,{w:4});for(let o of[-1,1]){t.box(a*27.5,o*15.4,20,7.4,-2,33,C.STONE,i),t.quad([a*37.5,33,o*15.4-a*3.7],[a*37.5,33,o*15.4+a*3.7],[a*17.5,39.5,o*15.4+a*3.7],[a*17.5,39.5,o*15.4-a*3.7],C.LEAD,qt);for(let l of[-3.7,3.7])t.tri(...l*a<0?[[a*37.5,33,o*15.4+l],[a*17.5,39.5,o*15.4+l],[a*17.5,33,o*15.4+l]]:[[a*17.5,33,o*15.4+l],[a*17.5,39.5,o*15.4+l],[a*37.5,33,o*15.4+l]],C.STONE,i);t.box(a*21,o*15.4,4.4,4.4,38,41.5,C.STONE,i),t.dome(a*21,o*15.4,41.5,2.3,1.8,10,3)}}t.frus(0,0,41,45.4,17.6,17,40,C.DRUM,i,{u:40,w:1.1,smooth:!0});for(let a=0;a<40;a++){let o=(a+.5)/40*6.2832;t.box(Math.cos(o)*17.5,Math.sin(o)*17.5,1,1,41,45.2,C.STONE,i)}t.dome(0,0,45.2,16.8,10.6,48,11,qt,{alem:4.6});for(let a of[-1,1]){t.frus(0,a*18,22,27.5,16.6,16.2,28,C.DRUM,i,{u:22,w:1.3,smooth:!0}),t.dome(0,a*18,27.5,16.2,12.6,32,8);for(let o of[-1,1])t.frus(o*14,a*29.5,14,21.5,7.6,7.4,18,C.DRUM,i,{u:10,w:1.6,smooth:!0}),t.dome(o*14,a*29.5,21.5,7.4,6.2,18,5)}t.frus(0,40,-2,20,7.6,7.4,3,C.DRUM,i,{u:6,w:5,a0:-.02,a1:.52,smooth:!1}),t.dome(0,38,20,7.6,6,20,5),t.frus(0,36,13,20.2,8.4,8.4,14,C.STONE,i);for(let a=0;a<6;a++)t.box(-25+a*10,-55,2.6,6,-2,12+a%2*3,C.STONE,r);for(let a of[-1,1])for(let o of[-1,0,1])t.box(a*38,o*22+4,7,5,-2,15,C.STONE,r);for(let[a,o]of[[-26,28],[26,28],[-26,-26],[26,-26]])t.frus(a,o,21,23,4.6,4.5,12,C.STONE,i),t.dome(a,o,23,4.5,3.4,14,4);ze(t,39.8,-53,60,2.9,1,Xe,14,{base:24}),ze(t,-32.6,-53.5,60,2.9,1,Xe,14,{base:24}),ze(t,-33.4,43.3,60,2.5,1,[188,104,78],8,{lay:C.BRICK,base:20}),ze(t,39,53.3,60,1.9,1,Wt,14,{base:18})}te(s,t,e),n(-921,449,.67,-.742);{let i=[226,218,200];Cr(t,{r:13.6,top:53,hw:31.5,hb:31,hf:33,wall:17,semi:"x2",c:i,court:[29,46,3],ch:10.5,sr:12.6,cr:4});for(let r of[-34.6,34.6])ze(t,r,-33.5,76,1.95,3,i,16),ze(t,r*.96,-79.5,56,1.65,2,i,16);for(let r of[-1,1]){t.box(r*33.5,0,5,52,-2,11,C.DRUM,i,{w:2});for(let a=0;a<9;a++)t.dome(r*33.5,-22+a*5.5,11,1.7,1.1,8,3)}}te(s,t,e),n(-236,540,.688,-.727),Cr(t,{r:9.2,top:38,hw:21,hb:21,hf:21,wall:13,c:[212,206,194],court:[19.5,37,2.4],ch:8.5,outer:1});for(let i of[-22.5,22.5])ze(t,i,-23,54,1.45,3,[216,210,198],14);te(s,t,e),n(-804,-205.5,.633,-.774),Cr(t,{r:9,top:40,hw:20.5,hb:20.5,hf:20.5,wall:14,semi:"x2",c:[218,208,190],court:[20.5,40,2.8],ch:8.5,cr:3.2});for(let i of[-1,1]){t.box(i*29,-20,18,12,-2,8,C.MOSQ,[218,208,190]);for(let r=0;r<3;r++)t.dome(i*(23.5+r*5.6),-20,8,2.5,1.9,12,4);ze(t,i*40.3,-20.8,52,1.6,1,i>0?[206,178,156]:Xe,14,{lay:i>0?C.BRICK:C.STONE})}te(s,t,e),n(-1492,196,.676,-.737),Cr(t,{r:9.8,top:38,hw:21,hb:21,hf:21,wall:13,c:Xe,court:[21,42,2.8],ch:8.5,outer:1});for(let i of[-23,23])ze(t,i,-22,55,1.6,2,Xe,14);te(s,t,e),n(-380,-192,.7,-.714);{let i=Xe;t.box(0,0,34,34,-2,15,C.MOSQ,i),t.box(0,0,30,30,15,27,C.DRUM,i,{w:2});for(let[r,a]of Ti)t.frus(r*14.5,a*14.5,15,31,2.2,2.1,8,C.STONE,i),t.dome(r*14.5,a*14.5,31,2.2,2.6,10,4,qt,{alem:1.8});t.frus(0,0,27,32,14.4,14,32,C.DRUM,i,{u:26,w:1,smooth:!0}),t.dome(0,0,32,14,12,40,10,qt,{alem:4}),t.box(0,20,12,7,-2,14,C.MOSQ,i),t.dome(0,20,14,5.4,4,16,5);for(let r=0;r<11;r++){let a=Math.PI*(1+r/10);t.frus(Math.cos(a)*17,-17+Math.sin(a)*22,-2,8,3,3,10,C.STONE,i),t.dome(Math.cos(a)*17,-17+Math.sin(a)*22,8,3,2.3,12,4)}for(let r of[-19.7,19.7])ze(t,r,-19,58,1.35,2,Wt,14)}te(s,t,e),n(-524,632,.7,-.71);{let i=[214,200,178];t.box(0,0,40,33,-2,6,C.KAGIR,i),t.box(0,3,27,21,6,17,C.MOSQ,i),t.box(0,3,18,18,17,20,C.STONE,i),t.frus(0,3,20,23,8.2,8,24,C.DRUM,i,{u:18,w:1,smooth:!0}),t.dome(0,3,23,8,6.8,28,8,qt,{alem:2.6});for(let[r,a]of Ti)t.dome(r*8.6,3+a*8.6,17.4,3.6,3,14,4),t.frus(r*9,3+a*9,17,22,1,.9,8,C.STONE,i);Us(t,-14,-12,14,-12,5,5,6,2.3,i,{closed:1}),ze(t,-15,-8,44,1.2,1,i,12)}te(s,t,e),n(507,-248,.76,-.65);{let i=[200,152,124];t.box(0,-12,30,52,-2,15,C.BRICK,i,{open:1}),t.gable(0,-14,30,48,15,5.5,C.TILE,Nn,C.BRICK,i),t.box(0,14,34,26,-2,17,C.BRICK,i),t.frus(0,14,17,27,9.6,9.4,20,C.DRUM,i,{u:20,w:2,smooth:!0}),t.dome(0,14,27,9.6,5,28,6,Nn,{lay:C.TILE,alem:2}),t.frus(0,-4,17,21.5,8.4,8.2,20,C.BRICK,i),t.dome(0,-4,21.5,8.4,4,24,5,Nn,{lay:C.TILE}),t.frus(0,28,-2,15,6.6,6.5,8,C.BRICK,i,{cap:1}),t.dome(0,28,15,6.6,4,16,4,Nn,{lay:C.TILE})}te(s,t,e),n(32,-671,.6,.8),t.box(0,0,9,9,-1,.5,C.STONE,on),t.box(0,0,4.4,4.4,.5,2.6,C.STONE,on),t.box(0,0,3.4,3.4,2.6,5.4,C.STONE,Wt);{let i=[206,150,128],r=Math.SQRT1_2;t.frus(0,0,5.8,23.2,2.2*r*1.35,1.55*r*1.35,4,C.PLAIN,i,{ph:Math.PI/4,smooth:!1}),t.frus(0,0,23.2,25.6,1.55*r*1.35,.02,4,C.PLAIN,i,{ph:Math.PI/4});for(let[a,o]of Ti)t.box(a*.9,o*.9,.4,.4,5.4,5.9,C.PLAIN,Io)}te(s,t,e),n(9,-700,.6,.8),t.frus(0,0,-1,.4,3.4,3.4,20,C.STONE,on,{cap:1});for(let i=0;i<26;i++)for(let r=0;r<3;r++){let a=i*.5+r*2.094;t.frus(Math.cos(a)*.32,Math.sin(a)*.32,.4+i*.19,.66+i*.19,.3,.3,6,C.PLAIN,[74,104,88])}te(s,t,e),n(-16,-728,.6,.8),t.box(0,0,8,8,-1,.5,C.STONE,on),t.box(0,0,4.6,4.6,.5,3.6,C.STONE,on),t.frus(0,0,3.6,31,2.6,1.3,4,C.OLD,[206,192,170],{ph:Math.PI/4,smooth:!1}),t.frus(0,0,31,32.4,1.3,.1,4,C.OLD,[206,192,170],{ph:Math.PI/4}),te(s,t,e),n(141,-543,0,1),t.frus(0,0,-1,1,5.4,5.4,8,C.STONE,Wt,{cap:1}),t.frus(0,0,1,2.4,2.4,2.4,8,C.STONE,Wt,{cap:1});for(let i=0;i<8;i++){let r=i/8*6.283,a=(i+1)/8*6.283;t.frus(Math.cos(r)*4,Math.sin(r)*4,1,4.6,.3,.26,8,C.PLAIN,[70,88,74]),t.arch(Math.cos(r)*4.2,Math.sin(r)*4.2,Math.cos(a)*4.2,Math.sin(a)*4.2,4.2,4.8,7,.15,C.PLAIN,Wt,8)}t.frus(0,0,7,7.4,4.7,4.7,16,C.PLAIN,Io,{cap:1}),t.dome(0,0,7.4,4.3,3.4,24,7,[78,128,108],{alem:1.8}),te(s,t,e),n(526,-417,.68,.73),t.box(0,0,9,9,-1,6,C.MOSQ,[216,208,190],{w:1});for(let[i,r]of Ti)t.frus(i*4.6,r*4.6,-1,6,1.7,1.7,10,C.DRUM,Wt,{w:1}),t.dome(i*3.4,r*3.4,8,1.1,1.3,10,3,qt,{alem:.9});t.hip([[-7,-7],[7,-7],[7,7],[-7,7]],6,2.6,C.LEAD,qt,0),t.frus(0,0,7,9,1.6,1.6,10,C.STONE,Wt),t.dome(0,0,9,1.6,1.9,12,4,qt,{alem:1.2}),te(s,t,e),n(545,-378,-.68,-.73),t.box(0,0,38,13,-2,12,C.STONE,Xe),t.arch(-4.4,6.6,4.4,6.6,0,4.6,10.4,1,C.STONE,Wt,12),t.box(0,6.55,5.8,.3,0,7.6,C.PLAIN,gc),t.box(0,6.7,7,.3,8.8,10.2,C.PLAIN,[44,70,62]);for(let i of[-1,1])t.arch(i*11-3,6.6,i*11+3,6.6,0,4,8,.6,C.STONE,on,8),t.frus(i*19,0,-2,14,3.2,3.1,10,C.STONE,Xe,{cap:1});for(let i=0;i<19;i++)for(let r of[-6,6])t.box(-18+i*2,r,1,1,12,13.2,C.STONE,Xe);te(s,t,e),n(694,-66,-.42,-.907),t.box(0,0,46,15,-2,11,C.STONE,Xe),t.arch(-4,7.6,4,7.6,0,4.4,9.5,1,C.STONE,Wt,12),t.box(0,7.55,5.6,.3,0,7.2,C.PLAIN,gc);for(let i=0;i<23;i++)t.box(-22+i*2,7,1,1,11,12.2,C.STONE,Xe);for(let i of[-1,1])t.frus(i*8.6,8,-2,15.5,3.5,3.3,8,C.STONE,[220,208,188]),t.frus(i*8.6,8,15.5,16.3,3.9,3.9,8,C.STONE,Wt),t.frus(i*8.6,8,16.3,27,3.9,.05,8,C.LEAD,wi),t.alem(i*8.6,8,26.5,2.4);Us(t,18,-8,-18,-8,7,6,7,2.2,Xe),te(s,t,e),n(700.5,51,.47,.88),t.box(0,0,9,9,-2,25,C.STONE,[222,212,192]),t.box(0,0,10,10,25,26,C.STONE,Wt),t.box(0,0,7.6,7.6,26,33.5,C.DRUM,Wt,{w:1}),t.box(0,0,9,9,33.5,34.4,C.STONE,Wt),t.frus(0,0,34.4,38,5.8,3,4,C.LEAD,wi,{ph:Math.PI/4}),t.frus(0,0,38,50,3,.05,4,C.LEAD,wi,{ph:Math.PI/4}),t.alem(0,0,49.5,3),te(s,t,e),n(806,-22,.49,.87);for(let i=0;i<10;i++){let r=-70+i*14.4;t.frus(6,r,8,10.4,4.6,4.4,12,C.STONE,Xe),t.dome(6,r,10.4,4.4,3.4,16,5);for(let a of[2.4,9.8])t.frus(a,r+7,7,15,1.5,.85,8,C.STONE,Xe),t.dome(a,r+7,15,1,.9,8,3)}t.box(6,-5,13,150,-2,8.4,C.KAGIR,Xe),te(s,t,e),n(-904,-112,-.12,-.9927);{let i=[224,214,196];for(let r of[-1,1]){t.box(r*11.4,0,7.4,11,-2,17,C.KAGIR,i);for(let[a,o]of Ti)t.box(r*11.4+a*3.2,o*5,1.5,1.5,17,19.6,C.STONE,Wt);for(let a=0;a<4;a++)for(let o of[-5,5])t.box(r*11.4-2+a*1.3,o,.7,.7,17,18.3,C.STONE,Wt)}for(let r of[5.4,-5.4]){let a=r>0?1:-1;for(let[o,l,c]of[[-7.7,-3.2,5.5],[-3.2,3.2,7],[3.2,7.7,5.5]])t.arch(a>0?l:o,r,a>0?o:l,r,0,c,13.4,.8,C.STONE,i,12,1.2)}t.box(0,0,15.4,10.9,13.4,16,C.STONE,Wt,{bottom:1}),t.box(0,5.5,9,.4,13.8,15.5,C.PLAIN,[40,78,66]),t.box(0,0,7,9,16,18.4,C.STONE,i);for(let r=0;r<12;r++)for(let a of[-5,5])t.box(-7+r*1.27,a,.7,.8,16,17.2,C.STONE,Wt);for(let r of[-1,1])t.box(r*4.4,0,2,8,-2,13.4,C.STONE,i);_c.push([0,e+18.4,0,t.ox,t.on])}te(s,t,e),n(-939,139,-.12,-.9927);{let i=[218,206,184];t.box(0,0,122,34,-2,18,C.KAGIR,i);for(let r of[-1,0,1])t.box(r*48,0,26,44,-2,20,C.KAGIR,i),t.hip([[r*48-13,-22],[r*48+13,-22],[r*48+13,22],[r*48-13,22]],20,5,C.LEAD,wi,.6);t.hip([[-60,-17],[60,-17],[60,17],[-60,17]],18,5.5,C.LEAD,wi,.6);for(let r=0;r<6;r++)t.frus(-8+r*3.2,25,0,12,.7,.6,10,C.STONE,Wt);t.box(0,24,19,5,12,13.6,C.STONE,Wt,{bottom:1}),t.gable(0,24,5,19,13.6,0,C.LEAD,qt)}te(s,t,e),n(-849,87,0,1);{let i=[232,226,212];t.frus(0,0,-2,8,6.6,5.4,8,C.STONE,i),t.frus(0,0,8,10,5.6,5,16,C.STONE,i),t.frus(0,0,10,50,4.4,3.5,20,C.STONE,i,{smooth:!0}),t.frus(0,0,50,53,3.5,6,16,C.STONE,i);let r=53;for(let[a,o]of[[6,7.5],[4.6,6],[3.7,5],[2.8,4.2]])t.frus(0,0,r,r+o,a,a*.98,16,C.DRUM,i,{u:12,w:1,smooth:!0}),t.frus(0,0,r+o,r+o+.6,a*1.1,a*1.1,16,C.STONE,Wt,{cap:1}),r+=o+.6;t.dome(0,0,r,2.6,2,16,4),t.frus(0,0,r+1.8,88,.22,.08,6,C.PLAIN,[230,230,230]),q.beyazit=[-849,e+62,-87]}te(s,t,e),n(-312.3,-383,0,1),t.box(0,0,9,9,-1,6,C.STONE,on);for(let i=0;i<7;i++)t.frus(0,0,6+i*3.9,9.7+i*3.9,1.75,1.72,16,C.PLAIN,[104,62,58],{smooth:!0}),t.frus(0,0,9.6+i*3.9,10+i*3.9,1.95,1.95,16,C.PLAIN,[60,56,56]);t.frus(0,0,33.4,35,1.9,1.9,12,C.STONE,on,{cap:1}),te(s,t,e),n(893,293,0,1),t.box(0,0,4,4,-1,2.4,C.STONE,on),t.frus(0,0,2.4,16,.85,.75,14,C.PLAIN,Xe,{smooth:!0}),t.box(0,0,2.4,2.4,16,17.8,C.STONE,Wt),te(s,t,e),n(-66,1514.5,0,1,ye(-66,1514)-2);{let i=[204,190,166];t.frus(0,0,-2,40,8.6,8.2,28,C.OLD,i,{smooth:!0});for(let r of[14,22,30,36])for(let a=0;a<8;a++){let o=a/8*6.283;t.box(Math.cos(o)*8.05,Math.sin(o)*8.05,1.1,1.1,r,r+2.4,C.PLAIN,gc)}t.frus(0,0,40,41,8.9,8.9,28,C.STONE,i,{cap:1}),t.frus(0,0,41,46.5,7.7,7.7,28,C.DRUM,i,{u:14,w:1,smooth:!0}),t.frus(0,0,46.5,47.2,9.2,9.2,28,C.STONE,Wt,{cap:1}),t.frus(0,0,47.2,48.2,9.1,9.1,28,C.STEEL,[90,92,94]),t.frus(0,0,47.2,51.5,7,7,28,C.DRUM,i,{u:14,w:1,smooth:!0}),t.frus(0,0,51.5,65,8,.3,28,C.LEAD,[96,110,128],{smooth:!0}),t.alem(0,0,64.5,4)}te(s,t,e),n(2445,1010,.2,.98,1.4);{let i=Wt;t.frus(0,0,-3,1.2,21,20,14,C.STONE,on,{cap:1,capl:C.PAVE}),t.box(2,0,20,17,1,7.5,C.DRUM,i,{w:1.4}),t.hip([[-8,-8.5],[12,-8.5],[12,8.5],[-8,8.5]],7.5,2.4,C.TILE,Nn,.5),t.box(-6,0,8,8,1,15.5,C.STONE,i),t.box(-6,0,9.6,9.6,15.5,16.3,C.STONE,Wt),t.frus(-6,0,16.3,20.8,3.4,3.3,8,C.DRUM,i,{u:8,w:1}),t.frus(-6,0,20.8,21.3,4.1,4.1,8,C.STONE,Wt,{cap:1}),t.dome(-6,0,21.3,3.3,3.4,16,6,wi),t.frus(-6,0,24.5,33,.14,.07,6,C.PLAIN,Wt),_c.push([-6,e+32.4,0,t.ox,t.on,t.fx,t.fn])}te(s,t,e),n(4353,3921,-.62,-.78);{let i=[240,234,224];t.box(0,4,17,17,-2,17,C.DRUM,i,{w:2.4}),t.box(0,-12,26,15,-2,9,C.KAGIR,i),t.hip([[-13,-19.5],[13,-19.5],[13,-4.5],[-13,-4.5]],9,2,C.LEAD,qt,.3);for(let[r,a]of Ti)t.frus(r*8.2,4+a*8.2,0,20,1.2,1.1,8,C.STONE,Wt),t.dome(r*8.2,4+a*8.2,20,1.3,1.8,10,4,qt,{alem:1});t.frus(0,4,17,20.5,8,7.6,24,C.DRUM,i,{u:16,w:.8,smooth:!0}),t.dome(0,4,20.5,7.6,6.6,28,8,qt,{alem:2.6});for(let r of[-9.4,9.4])ze(t,r,-5.5,39,.95,1,Wt,12)}te(s,t,e),n(1794,2849,.4,.9);{let i=[236,230,218];t.box(0,0,8.5,8.5,-1,6,C.KAGIR,i),t.box(0,0,6.6,6.6,6,12,C.DRUM,i,{w:1}),t.box(0,0,5.2,5.2,12,18,C.STONE,i),t.box(0,0,4,4,18,23,C.DRUM,i,{w:1}),t.dome(0,0,23,1.8,2.4,12,4,qt,{alem:2})}te(s,t,e);for(let[i,r]of[[-1,-1],[1,-1],[1,1],[-1,1]]){n(3640+(i*.7+r*.71)*118,-410+(r*.7-i*.71)*118,.71,.7);let a=[214,196,160];t.box(0,0,17,17,-2,24,C.KAGIR,a),t.box(0,0,10,10,24,32,C.DRUM,a,{w:1}),t.frus(0,0,32,40,7,.05,4,C.LEAD,wi,{ph:Math.PI/4}),te(s,t,e)}fx(s),px(s)}function Po(s,t,e,n,i,r,a=C.STEEL,o=[120,126,132]){for(let l=1;l<t.length;l++){let[c,d,u]=t[l-1],[h,f,p]=t[l],x=Math.hypot(h-c,f-d),g=(f-d)/x*e/2,m=-(h-c)/x*e/2;s.quad([c+g,u,d+m],[h+g,p,f+m],[h-g,p,f-m],[c-g,u,d-m],100,r,{u:x/6,w:1}),s.quad([c-g,u-n,d-m],[h-g,p-n,f-m],[h+g,p-n,f+m],[c+g,u-n,d+m],C.PLAIN,[96,98,100]);for(let b of[1,-1]){let v=b>0?[c,d,u,h,f,p]:[h,f,p,c,d,u],_=g*b,E=m*b;s.quad([v[0]+_,v[2]-n,v[1]+E],[v[3]+_,v[5]-n,v[4]+E],[v[3]+_,v[5]+1.05,v[4]+E],[v[0]+_,v[2]+1.05,v[1]+E],a,o),s.quad([v[3]+_,v[5],v[4]+E],[v[0]+_,v[2],v[1]+E],[v[0]+_,v[2]+1.05,v[1]+E],[v[3]+_,v[5]+1.05,v[4]+E],a,o)}}}function xc(s,t,e,n,i,r,a,o,l){let c=new L(i-t,r-e,a-n),d=new L(0,1,0).cross(c);d.lengthSq()<.01&&d.set(1,0,0),d.normalize().multiplyScalar(o);let u=c.clone().cross(d).normalize().multiplyScalar(o),h=(p,x,g)=>g?[i+d.x*p+u.x*x,r+d.y*p+u.y*x,a+d.z*p+u.z*x]:[t+d.x*p+u.x*x,e+d.y*p+u.y*x,n+d.z*p+u.z*x],f=[[1,0],[-.5,.87],[-.5,-.87]];for(let p=0;p<3;p++){let x=f[p],g=f[(p+1)%3];s.quad(h(g[0],g[1],0),h(x[0],x[1],0),h(x[0],x[1],1),h(g[0],g[1],1),C.PLAIN,l)}}var vc=[104,106,110];function fx(s){let t;t=new _e(2e4).frame(4989,3715,.6187,-.7856,0);{let e=[190,198,206],n=[];for(let r=-39;r<=39;r++){let a=r*20;n.push([0,a,64+3.5*(1-(a/780)**2)])}Po(t,n,33,3,C.PLAIN,vc);let i=r=>{let a=Math.abs(r)/537;return a<=1?72+90*a*a:162-(Math.abs(r)-537)*.395};for(let r of[-1,1]){for(let a of[-14.5,14.5])t.frus(a,r*537,ye(4989+.6187*r*537,3715-.7856*r*537)-4,165,3.7,3,4,C.STEEL,e,{ph:Math.PI/4});for(let a of[60,108,160])t.box(0,r*537,26,4.4,a-3,a+2.5,C.STEEL,e,{bottom:1});for(let a of[600,655,710,765])for(let o of[-11,11])t.box(o,r*a,3,3,-4,62,C.STEEL,e)}for(let r of[-14.5,14.5])for(let a=-39;a<39;a++)xc(t,r,i(a*20),a*20,r,i(a*20+20),a*20+20,.55,[150,158,166]),Math.abs(a)<27&&xc(t,r,64,a*20,r,i(a*20),a*20,.11,[150,158,166])}q.bosphorus=te(s,t,0,{flood:0,ghost:1}),q.bosphorus.material.uniforms.uEmis.value.set(0,0,0),t=new _e(12e3).frame(-153,894,.4797,.8774,0);{let e=[186,190,194],n=[];for(let i=-13;i<=13;i++){let r=i*19.5;n.push([0,r,Math.max(2.2,4.6+4.4*(1-(r/234)**2))])}Po(t,n,42,1.5,C.PLAIN,vc);for(let i of[-1,1])for(let r of[-1,1]){t.box(i*14.5,r*128,12,172,1.2,1.8,C.PAVE,on),t.box(i*13.4,r*128,8,168,1.8,5.4,C.SHOP,[196,170,140],{w:.5,u:24});for(let a=0;a<9;a++)t.box(i*12,r*(48+a*20),3.4,3.4,-4,1.4,C.STONE,on)}for(let i of[-1,1])for(let r of[-1,1])t.box(i*21.5,r*40,5,5,-4,14.6,C.STONE,e),t.box(i*21.5,r*40,5.6,5.6,14.6,18,C.MODERN,e,{w:.5}),t.hip([[i*21.5-3,r*40-3],[i*21.5+3,r*40-3],[i*21.5+3,r*40+3],[i*21.5-3,r*40+3]],18,1.8,C.LEAD,wi,.3)}te(s,t,0,{flood:.5,ghost:1}),q.galataDeck=(e,n)=>{let i=(e+153)*.4797+(n-894)*.8774,r=(e+153)*.8774-(n-894)*.4797;return Math.abs(i)<253&&Math.abs(r)<21?Math.max(2.2,4.6+4.4*(1-(i/234)**2)):null},t=new _e(4e3).frame(-829,1355,.851,.525,0);{let e=[];for(let n=-9;n<=9;n++)e.push([0,n*29.5,5+1.6*(1-(n/8)**2)]);Po(t,e,25,1.4,C.PLAIN,vc);for(let n=-11;n<=11;n++)t.box(0,n*21,22,5,-3,4,C.STONE,on)}te(s,t,0,{flood:.2,ghost:1}),t=new _e(8e3).frame(-701,1187,.589,.808,0);{let e=[],n=[232,234,234];for(let i=-23;i<=23;i++)e.push([0,i*20,13]);Po(t,e,14,3,C.PLAIN,[140,142,146]);for(let i of[-1,1]){t.frus(0,i*90,-4,65,2.6,1.2,10,C.STEEL,n,{smooth:!0});for(let r=1;r<10;r++)for(let a of[-1,1])xc(t,0,60-(9-r)*2.4,i*90,0,13,i*90+a*r*9.4,.14,n)}for(let i=-11;i<=11;i++)Math.abs(i*40)>105&&t.frus(0,i*40,-4,11,1.8,1.8,10,C.STONE,on);t.box(0,0,11,150,13,19,C.MODERN,n,{w:1})}te(s,t,0,{flood:.3,ghost:1})}function px(s){let t=new _e(2e4),e=(n,i,r,a)=>{for(let o=1;o<n.length;o++){let[l,c]=[n[o-1],n[o]],d=Math.hypot(c[0]-l[0],c[1]-l[1]);if(d<1)continue;let u=Math.ceil(d/14),h=(c[0]-l[0])/d,f=(c[1]-l[1])/d;for(let p=0;p<u;p++){let x=(p+.5)*d/u,g=l[0]+h*x,m=l[1]+f*x,b=Math.min(ye(l[0]+h*p*d/u,l[1]+f*p*d/u),ye(l[0]+h*(p+1)*d/u,l[1]+f*(p+1)*d/u));if(t.frame(g,m,h,f,b),t.box(0,0,r,d/u+.3,-1.5,i,C.OLD,[206,192,170]),i>6)for(let v=0;v<5;v++)t.box(0,(v-2)*2.8,r,1.3,i,i+1.3,C.OLD,[206,192,170])}if(a&&d>25)for(let p=0;p<=d/a;p++){let x=l[0]+h*p*a,g=l[1]+f*p*a;t.frame(x,g,h,f,ye(x,g)),t.box(0,0,7,7,-2,i+4,C.OLD,[200,184,162]);for(let[m,b]of Ti)t.box(m*2.9,b*2.9,1.2,1.2,i+4,i+5.4,C.OLD,[200,184,162])}}};e([[525,-368],[500,-346],[470,-318],[434,-286],[412,-262],[385,-232],[362,-190],[346,-158]],8,2,75),e([[322,-142],[304,-124],[290,-112]],8,2),e([[283,-92],[288,-40],[298,10],[309,60],[322,110],[331,165],[343,215],[372,262],[420,300],[500,345],[600,395],[690,430]],8,2,70),e([[558,-396],[600,-430],[650,-470],[720,-520],[800,-575],[868,-622]],8,2,80),e([[878,-640],[820,-700],[760,-752],[690,-812],[620,-875]],7,2,60),e([[1020,60],[1018,-40],[1005,-140],[980,-260],[950,-380],[915,-500]],6,2,70);for(let n of q.meta.walls){let i=n[n.length>>1];i[0]<1100&&i[1]<900&&e(n,3.2,.7,0)}te(s,t,40,{flood:.45})}var mx={day:{sun:[-.4,.52,.76],sunCol:[1.3,1.1,.84],sky:[.5,.61,.82],gnd:[.27,.3,.36],hor:[.7,.78,.87],zen:[.17,.32,.56],glow:[.5,.38,.22],night:0,fog:1/4700},dusk:{sun:[-.86,.2,.3],sunCol:[1.45,.66,.28],sky:[.33,.37,.56],gnd:[.17,.16,.21],hor:[.86,.52,.4],zen:[.17,.22,.38],glow:[.95,.42,.16],night:.55,fog:1/4700},night:{sun:[.35,.6,.45],sunCol:[.055,.07,.11],sky:[.06,.082,.135],gnd:[.03,.036,.055],hor:[.12,.112,.14],zen:[.014,.024,.058],glow:[.03,.035,.05],night:1,fog:1/4500}},Qe={},di=null,id=1;function yc(s){id=s}function Lo(s,t=!1){if(di=mx[s],t||!Qe.sun)for(let e in di)Qe[e]=Array.isArray(di[e])?[...di[e]]:di[e]}function Mc(s){let t=1-Math.exp(-s*1.4);for(let e in di)if(Array.isArray(di[e]))for(let n=0;n<3;n++)Qe[e][n]+=(di[e][n]-Qe[e][n])*t;else Qe[e]+=(di[e]-Qe[e])*t;Ct.uSun.value.set(...Qe.sun).normalize(),Ct.uSunCol.value.setRGB(...Qe.sunCol,Ge),Ct.uSkyAmb.value.setRGB(...Qe.sky,Ge),Ct.uGndAmb.value.setRGB(...Qe.gnd,Ge),Ct.uHorizon.value.setRGB(...Qe.hor,Ge),Ct.uZenith.value.setRGB(...Qe.zen,Ge),Ct.uGlow.value.setRGB(...Qe.glow,Ge),Ct.uNight.value=Qe.night,Ct.uFogK.value=Qe.fog*(.72+.5*id)}var ss=(s,t,e)=>new L(s,t,e),gx=ss(0,1,0),Ir=class{constructor(){this.P=[],this.C=[],this.M=[],this.I=[]}sweep(t,e,n,i=2.6,r=20){let a=this.P.length/3,o=l=>Math.sign(l)*Math.abs(l)**(2/i);t.forEach((l,c)=>{let d=t[Math.max(0,c-1)],u=t[Math.min(t.length-1,c+1)],h=ss(u[0]-d[0],u[1]-d[1],u[2]-d[2]).normalize(),f=ss().crossVectors(h,Math.abs(h.y)>.95?ss(0,0,1):gx).normalize(),p=ss().crossVectors(f,h);for(let x=0;x<=r;x++){let g=x/r*Math.PI*2,m=o(Math.cos(g))*l[3],b=o(Math.sin(g))*l[4];this.P.push(l[0]+f.x*m+p.x*b,l[1]+f.y*m+p.y*b,l[2]+f.z*m+p.z*b),this.C.push(...e),this.M.push(...n)}});for(let l=0;l<t.length-1;l++)for(let c=0;c<r;c++){let d=a+l*(r+1)+c,u=d+r+1;this.I.push(d,d+1,u,u,d+1,u+1)}for(let[l,c]of[[0,1],[t.length-1,0]]){let d=this.P.length/3,u=t[l];this.P.push(u[0],u[1],u[2]),this.C.push(...e),this.M.push(...n);let h=a+l*(r+1);for(let f=0;f<=r;f++)this.P.push(...this.P.slice((h+f)*3,(h+f)*3+3)),this.C.push(...e),this.M.push(...n);for(let f=0;f<r;f++)c?this.I.push(d,d+2+f,d+1+f):this.I.push(d,d+1+f,d+2+f)}}cyl(t,e,n,i,r,a,o,l,c=20){this.sweep([[t,n,e,r,r],[t,i,e,a,a]],o,l,2,c)}box(t,e,n,i,r,a,o,l){this.sweep([[t,e,n+a/2,i/2,r/2],[t,e,n-a/2,i/2,r/2]],o,l,9,24)}geo(){let t=new ue;t.setAttribute("position",new Ht(this.P,3)),t.setAttribute("aC",new Ht(this.C,3)),t.setAttribute("aM",new Ht(this.M,3)),t.setIndex(this.I),t.computeVertexNormals();let e=t.attributes.position,n=t.attributes.normal,i=new Map;for(let r=0;r<e.count;r++){let a=[e.getX(r),e.getY(r),e.getZ(r)].map(d=>Math.round(d*5e3)).join(),o=i.get(a);if(o===void 0){i.set(a,r);continue}let l=ss().fromBufferAttribute(n,r),c=ss().fromBufferAttribute(n,o);l.dot(c)>.8&&(l.add(c).normalize(),n.setXYZ(r,l.x,l.y,l.z),n.setXYZ(o,l.x,l.y,l.z))}return t}};function Sc(s){return new Gt({side:s?de:dn,uniforms:{...Ct,uIce:{value:0}},vertexShader:"attribute vec3 aC,aM; varying vec3 vN,vW,vC,vM,vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vP=position; vN=mat3(modelMatrix)*normal; vC=aC; vM=aM; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vN,vW,vC,vM,vP; uniform float uIce; ${Ie}
void main(){ vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 v=normalize(cameraPosition-vW), a=vC; float ro=vM.x, me=vM.y;
  float fr=smoothstep(.55,.95,n.y)*smoothstep(.42,.62,texture2D(uNoise,vP.xz*.9).g+.15*texture2D(uNoise,vP.xz*3.1).b)*uIce; a=mix(a,vec3(.82,.86,.92),fr*(1.-me)); ro=mix(ro,.85,fr);
  float nv=max(dot(n,v),.001), sh=shadowAt(vW+n*.4,n); vec3 h=normalize(v+uSun); float nh=max(dot(n,h),0.), al=ro*ro, D=al*al/(3.14*pow(nh*nh*(al*al-1.)+1.,2.));
  vec3 F0=mix(vec3(.045),a,me), F=F0+(1.-F0)*pow(1.-nv,5.)*(1.-ro*.7);
  vec3 R=reflect(-v,n); vec3 env=R.y>0.?skyColor(R):mix(uHorizon,uGndAmb*1.3,smoothstep(0.,-.35,R.y)); env=mix(env,mix(uGndAmb,uSkyAmb,R.y*.5+.5),ro);
  float nl=max(dot(n,uSun),0.);
  vec3 c=a*(1.-me)*(mix(uGndAmb*1.25,uSkyAmb,n.y*.5+.5)+uSunCol*nl*sh)+env*F+uSunCol*sh*nl*min(D,14.)*F*.6;
  c+=a*vM.z*2.2; c+=a*uNight*.05; gl_FragColor=vec4(toScreen(c),1.); }`})}function sd(){let s=new Ir,t=[.085,.1,.12],e=[.028,.032,.038],n=[.95,.22,.03],i=[.55,.57,.6],r=[.3,.25,0],a=[.55,0,0],o=[.28,1,0];s.sweep([[0,.02,-.8,.05,.03],[0,.035,-.77,.15,.075],[0,.05,-.66,.225,.115],[0,.07,-.44,.29,.15],[0,.085,-.1,.315,.165],[0,.08,.26,.285,.155],[0,.06,.55,.215,.12],[0,.045,.68,.14,.08],[0,.04,.71,.05,.03]],t,r,2.9,32),s.sweep([[0,-.05,-.62,.17,.05],[0,-.065,-.4,.235,.085],[0,-.07,.2,.235,.095],[0,-.05,.56,.16,.06]],e,a,3.4,26),s.sweep([[0,.205,.56,.1,.02],[0,.222,.45,.155,.042],[0,.232,.05,.175,.05],[0,.225,-.1,.15,.03]],e,[.38,0,0],4,24),s.sweep([[0,.236,-.2,.012,.006],[0,.228,-.52,.012,.006]],n,[.3,0,0],4,8);for(let u=0;u<4;u++)s.box(-.06+u*.04,.276,.3,.022,.012,.022,[.1,.95,.45],[.4,0,1]);for(let u of[-1,1])s.cyl(u*.12,-.752,.02,.05,.03,.03,[.02,.02,.03],[.08,.3,0],12),s.box(u*.285,.05,.12,.05,.05,.2,e,a);s.box(0,.145,.715,.16,.018,.012,[1,.16,.06],[.4,0,1]);for(let u of[-1,1])for(let h of[-1,1]){let f=u*1.02,p=h*.98,x=.1;s.sweep([[u*.16,.03,h*.3,.105,.07],[u*.42,.055,h*.5,.078,.05],[u*.74,.075,h*.755,.058,.038],[f,.085,p,.062,.036]],t,r,2.6,16),s.sweep([[u*.4,.092,h*.485,.012,.016],[u*.76,.102,h*.77,.012,.014]],n,r,4,8),s.cyl(f,p,x-.09,x+.02,.085,.1,e,a),s.cyl(f,p,x+.02,x+.125,.092,.088,i,o,24),s.cyl(f,p,x+.06,x+.072,.096,.096,e,a,24),s.cyl(f,p,x+.125,x+.185,.03,.018,e,[.3,.6,0],12),s.sweep([[f,.03,p,.038,.038],[f*.985,-.2,p*.99,.026,.022],[f*.975,-.4,p*.985,.034,.034]],e,a,2,12),s.sweep([[f*.975,-.405,p*.985-.07,.02,.018],[f*.975,-.42,p*.985,.032,.022],[f*.975,-.405,p*.985+.07,.02,.018]],e,[.8,0,0],2.4,10),s.box(f,.015,p+h*.085,.05,.03,.02,h<0?[1,.1,.05]:[.05,1,.3],[.4,0,.8])}let l=s.geo(),c=new Ir;c.sweep([[0,.1,.02,.05,.05],[0,.02,.02,.045,.045]],e,a,2,14),c.sweep([[0,0,.14,.075,.07],[0,0,.11,.1,.09],[0,0,-.06,.105,.095],[0,0,-.1,.08,.075]],[.1,.11,.12],[.3,.6,0],3.4,22),c.sweep([[0,0,-.09,.066,.066],[0,0,-.135,.066,.066]],e,[.25,.5,0],2,22),c.sweep([[0,0,-.13,.052,.052],[0,0,-.142,.034,.034],[0,0,-.146,.006,.006]],[.015,.02,.05],[.05,.5,0],2,20);for(let u of[-1,1])c.box(u*.125,.01,.02,.018,.05,.07,i,o);let d=new Ir;for(let u of[0,Math.PI]){let h=[];for(let p=0;p<=8;p++){let x=p/8,g=.03+x*.58,m=.012+.052*Math.sin(Math.min(1,x*1.25+.12)*2.3)*(1-x*.25),b=(1-x)*.05;h.push([g,m,b])}let f=d.P.length/3;for(let[p,x,g]of h)for(let m of[-1,1]){let b=p,v=m*x,_=m*g*.5;d.P.push(b*Math.cos(u)-v*Math.sin(u),_,b*Math.sin(u)+v*Math.cos(u)),d.C.push(...p>.54?[.85,.3,.05]:e),d.M.push(.4,0,0)}for(let p=0;p<8;p++)d.I.push(f+p*2,f+p*2+1,f+p*2+2,f+p*2+2,f+p*2+1,f+p*2+3)}return{body:l,gimbal:c.geo(),prop:d.geo()}}var Do=class{constructor(t){this.p=new L(60,70,760),this.v=new L,this.yaw=.5,this.yawV=0,this.tilt=new Et,this.auto=null,this.bump=0,this.thr=0;let e=this.g=new sn;e.rotation.order="YXZ",t.add(e);let n=this.mat=Sc(),i=sd();this.landed=!1,this.spool=1,this.wind=null,this.body=new Nt(i.body,n),e.add(this.body),this.gim=new Nt(i.gimbal,n),this.gim.position.set(0,-.13,-.66),e.add(this.gim),this.rotors=[],this.props=[];let r=Sc(!0),a=new Gt({transparent:!0,depthWrite:!1,side:de,uniforms:{uS:{value:0},uA:{value:1}},vertexShader:"varying vec2 u; void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform float uS,uA; void main(){float r=length(u); if(r>1.) discard; float a=atan(u.y,u.x)+uS; float b=pow(abs(cos(a)),14.)*.34+pow(abs(cos(a+.6)),5.)*.12+.07; vec3 c=mix(vec3(.07,.08,.10),vec3(.95,.45,.15),smoothstep(.90,.94,r)*.8); gl_FragColor=vec4(c,uA*(b+smoothstep(.90,.94,r)*.12)*(1.-smoothstep(.95,1.,r))*smoothstep(.05,.14,r));}"});for(let[d,u]of[[1,1],[1,-1],[-1,-1],[-1,1]]){let h=new Nt(new an(1.26,1.26).rotateX(-Math.PI/2),a.clone());h.position.set(d*1.02,.262,-u*.98),e.add(h),this.rotors.push(h),h.userData.d=d*u;let f=new Nt(i.prop,r);f.position.copy(h.position),e.add(f),this.props.push(f)}let o=document.createElement("canvas");o.width=o.height=64;let l=o.getContext("2d"),c=l.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.25,"rgba(255,255,255,.55)"),c.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=c,l.fillRect(0,0,64,64),this.glowTex=new rn(o),this.leds=[[1,1,16729139],[-1,1,16729139],[1,-1,4521864],[-1,-1,4521864]].map(([d,u,h])=>{let f=new li(new Vn({map:this.glowTex,color:h,blending:Ei,depthWrite:!1,transparent:!0}));return f.scale.setScalar(.26),f.position.set(d*1.02,-.08,-u*.98),e.add(f),f}),e.scale.setScalar(1.15)}spin(t,e){this.ph=(this.ph||0)+t*e*e*(34+this.thr*24),this.rotors.forEach((n,i)=>{let r=n.userData.d,a=n.material.uniforms;a.uS.value=this.ph*r,a.uA.value=Math.max(0,e-.25)*1.33,n.visible=e>.25,this.props[i].rotation.y=this.ph*r*1.7,this.props[i].visible=e<.8})}park(t){this.auto=null,this.v.set(0,0,0),this.p.set(t.x,t.y+1,-t.n),this.landed=!0,this.spool=0,this.yawV=0,this.tilt.set(0,0)}step(t,e,n,i){var b,v,_,E,w;let r=Math.abs(e.fwd)+Math.abs(e.side)+Math.abs(e.up)+Math.abs(e.yaw)>.06;if(this.auto&&r&&(this.auto=null,(b=this.onCancel)==null||b.call(this)),this.landed){let S=e.up>.25||this.auto;this.spool=Math.min(1,Math.max(0,this.spool+(S?t/1.3:-t/.9))),this.v.set(0,0,0),this.thr=this.spool*.3,this.g.position.set(this.p.x,this.p.y-.5,this.p.z),this.g.rotation.set(0,this.yaw,0),this.gim.rotation.x=-.05,this.spin(t,this.spool),this.leds.forEach(A=>{A.material.opacity=.25+.3*(Math.sin(i*3)>0)}),this.spool>=1&&(this.landed=!1,this.lift=.9,this.v.y=2.5,(v=this.onTake)==null||v.call(this));return}this.lift=Math.max(0,(this.lift||0)-t),this.spool=1;let a=17*n,o=9*Math.min(n,1.8),l=new L,c=-e.yaw*1.55;if((_=this.auto)!=null&&_.land&&Math.hypot(this.auto.x-this.p.x,this.auto.z-this.p.z)<1.6){let S=this.auto;l.set((S.x-this.p.x)*1.2,-Math.min(5,Math.max(1.1,(this.p.y-S.land.y)*.35)),(S.z-this.p.z)*1.2),c=0}else if(this.auto){let S=this.auto,A=S.x-this.p.x,M=S.z-this.p.z,y=Math.hypot(A,M),N=Math.atan2(-A,-M)-this.yaw;N=Math.atan2(Math.sin(N),Math.cos(N));let O=Math.min(y*.55+.6,y>500?68:40),k=0,Y=A/(y||1),G=M/(y||1),et=Math.min(y,60+O*4.2),W=Math.hypot(this.v.x,this.v.z),st=this.v.x/(W||1),dt=this.v.z/(W||1);for(let K=0;K<=et;K+=4)for(let ft of[-6,0,6])k=Math.max(k,this.top(this.p.x+Y*K-G*ft,this.p.z+G*K+Y*ft,this.p.y)+12-Math.max(0,K-60)*.1);if(W>8&&y>20)for(let K=0;K<=W*2;K+=4)k=Math.max(k,this.top(this.p.x+st*K,this.p.z+dt*K,this.p.y)+9);let yt=y<120?S.y:Math.max(S.y,58),Ot=Math.max(yt,y>8?k:S.y,this.top(S.x,S.z,S.y)+3>S.y&&y<40?this.top(S.x,S.z,S.y)+4:0);l.y=Ln.clamp((Ot-this.p.y)*.9,-16,20);let ie=!1;if(y>26)for(let K=10;K<=Math.min(y-10,26+W*.9);K+=4)for(let ft of[-4,0,4])this.top(this.p.x+Y*K-G*ft,this.p.z+G*K+Y*ft,this.p.y)>this.p.y-2&&(ie=!0);let $=ie?.12:Math.max(.15,1-Math.abs(N)*.55);if(l.x=Y*O*$,l.z=G*O*$,y>14)c=Ln.clamp(N*2,-1.7,1.7);else if(S.look!=null){let K=S.look-this.yaw;if(K=Math.atan2(Math.sin(K),Math.cos(K)),c=Ln.clamp(K*1.7,-1.2,1.2),y<4&&Math.abs(K)<.05&&Math.abs(Ot-this.p.y)<2){let ft=this.auto;this.auto=null,(E=this.onArrive)==null||E.call(this,ft)}}if(y<5&&!S.land&&S.look==null&&Math.abs(Ot-this.p.y)<2.5){let K=this.auto;this.auto=null,(w=this.onArrive)==null||w.call(this,K)}}else{let S=Math.sin(this.yaw),A=Math.cos(this.yaw);l.set((-S*e.fwd+A*e.side)*a,e.up*o,(-A*e.fwd-S*e.side)*a)}if(this.wind&&!this.auto){let S=this.wind;l.x+=S.x*.1,l.z+=S.z*.1,this.v.x+=S.x*t*.3*Math.sin(i*1.3),this.v.z+=S.z*t*.3*Math.sin(i*1.1+1)}this.lift>0&&(l.y=Math.max(l.y,5));let d=1-Math.exp(-t*(this.auto?1.7:r?2.1:1.6));this.v.x+=(l.x-this.v.x)*d,this.v.z+=(l.z-this.v.z)*d,this.v.y+=(l.y-this.v.y)*(1-Math.exp(-t*3)),this.yawV+=(c-this.yawV)*(1-Math.exp(-t*5)),this.yaw+=this.yawV*t,this.move(t);let u=Math.sin(this.yaw),h=Math.cos(this.yaw),f=-u*this.v.x-h*this.v.z,p=h*this.v.x-u*this.v.z,x=Ln.clamp(-f/60-(l.x*-u+l.z*-h-f)/70,-.5,.5),g=Ln.clamp(-p/45-(l.x*h-l.z*u-p)/70+this.yawV*.06,-.5,.5);this.tilt.x+=(x-this.tilt.x)*(1-Math.exp(-t*5)),this.tilt.y+=(g-this.tilt.y)*(1-Math.exp(-t*5)),this.g.position.copy(this.p),this.g.position.y+=Math.sin(i*1.9)*.06+Math.sin(i*3.1)*.03;{let S=0,A=0;if(this.wind){let M=this.wind;S=(-u*M.x-h*M.z)*.01,A=(h*M.x-u*M.z)*.01}this.g.rotation.set(this.tilt.x+S+Math.sin(i*2.7)*.006,this.yaw,this.tilt.y+A+Math.sin(i*2.3)*.01)}this.gim.rotation.x=-this.tilt.x-.12,this.thr=Math.min(1,this.v.length()/45+Math.max(0,this.v.y)/20),this.spin(t,1);let m=Math.sin(i*6)>.2?1:.35;this.leds.forEach((S,A)=>{S.material.opacity=A>1?m:.9}),this.bump=Math.max(0,this.bump-t*2)}top(t,e,n){var o,l;let i=-e,r=Pe(t,i);this.pad&&(r=Math.max(r,this.pad(t,i)));let a=(l=(o=q).galataDeck)==null?void 0:l.call(o,t,i);return a!=null&&n>a&&(r=Math.max(r,a)),r}move(t){var u,h,f;let n=this.p,i=q.meta.world,r=n.x+this.v.x*t,a=n.z+this.v.z*t,o=0,l=(p,x)=>{let g=-1;for(let[m,b]of[[0,0],[1.7,0],[-1.7,0],[0,1.7],[0,-1.7]])g=Math.max(g,this.top(p+m,x+b,n.y));return g},c=2.2;l(r,n.z)<n.y-.9+(Math.abs(this.v.x)<3?.3:0)?n.x=r:(o=Math.abs(this.v.x),this.v.x*=-.32),l(n.x,a)<n.y-.9?n.z=a:(o=Math.max(o,Math.abs(this.v.z)),this.v.z*=-.32),o>.5&&(this.v.y+=c*t*20),n.y+=this.v.y*t;let d=l(n.x,n.z)+1;if(n.y<d&&(n.y+=Math.min(d-n.y,t*30+.02),this.v.y<0)){if(this.v.y>-5&&Math.hypot(this.v.x,this.v.z)<3.5&&!(this.lift>0)&&((u=this.canLand)!=null&&u.call(this,n.x,-n.z))){this.landed=!0,this.auto=null,this.spool=1,this.v.set(0,0,0),this.yawV=0,this.tilt.set(0,0),(h=this.onLand)==null||h.call(this);return}this.v.y<-5&&(o=Math.max(o,6)),this.v.y=0}n.y=Math.min(n.y,420),o>5&&this.bump<=0&&(this.bump=1,(f=this.onBump)==null||f.call(this,o)),n.x=Ln.clamp(n.x,i[0]+420,i[1]-380),n.z=Ln.clamp(n.z,-i[3]+380,-i[2]-420)}goTo(t,e,n,i=null,r,a=null){this.auto={x:t,z:e,y:n,look:i,meta:r,land:a}}};var Ai=[240,240,236],qe=new ne,Sn=new fn,Fs=new L,No=new L,Uo=new L(0,1,0),rd=new L(1,1,1),Os=class{constructor(t){this.p=t,this.s=[0];for(let e=1;e<t.length;e++)this.s.push(this.s[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.len=this.s.at(-1)}at(t,e){t=Math.min(Math.max(t,0),this.len-.01);let n=0,i=this.s.length-1;for(;i-n>1;){let c=n+i>>1;this.s[c]<=t?n=c:i=c}let r=(t-this.s[n])/(this.s[i]-this.s[n]||1),a=this.p[n],o=this.p[i],l=Math.hypot(o[0]-a[0],o[1]-a[1])||1;return e.x=a[0]+(o[0]-a[0])*r,e.n=a[1]+(o[1]-a[1])*r,e.dx=(o[0]-a[0])/l,e.dn=(o[1]-a[1])/l,e}},Tt={},je={},Pr=(s,t)=>{let e=q.galataDeck(s,t);if(e!=null)return e+.05;let n=(s+829)*.851+(t-1355)*.525,i=(s+829)*.525-(t-1355)*.851;return Math.abs(n)<266&&Math.abs(i)<14?5.1+1.6*(1-(n/256)**2):ye(s,t)+.06};function xx(s=1){let t=new _e(3e3).frame(0,0,0,1),e=58,n=11,i=(r,a,o,l,c,d=C.PLAIN)=>{let u=p=>[[-n/2*p,-e/2*.94],[n/2*p,-e/2*.94],[n/2*p,e*.26],[n*.3*p,e*.42],[0,e/2*(p>.97?1.02:.96)],[-n*.3*p,e*.42],[-n/2*p,e*.26]],h=u(o),f=u(l);for(let p=0;p<7;p++){let x=(p+1)%7;t.quad([h[p][0],r,h[p][1]],[h[x][0],r,h[x][1]],[f[x][0],a,f[x][1]],[f[p][0],a,f[p][1]],d,c)}t.poly(f,[],a,C.PLAIN,[190,186,178])};i(-1.2,.5,.86,.95,[120,44,40]),i(.5,2.8,.95,1,Ai),i(2.8,3.1,1.02,1.02,[212,168,60]),t.box(0,-2,n*.9,e*.74,3.1,5.9,C.MODERN,Ai,{u:12,w:.5}),t.box(0,-2,n*.98,e*.78,5.9,6.2,C.PLAIN,Ai,{bottom:1}),t.box(0,-3,n*.8,e*.6,6.2,8.7,C.MODERN,Ai,{u:9,w:.5}),t.box(0,-3,n*.94,e*.66,8.7,9,C.PLAIN,Ai,{bottom:1}),t.box(0,e*.2,n*.55,5,9,11.6,C.MODERN,Ai,{u:2,w:.5}),t.frus(0,-4,9,15,1.7,1.5,14,C.PLAIN,[226,178,48],{smooth:!0,cap:1}),t.frus(0,-4,13.6,15.4,1.62,1.55,14,C.PLAIN,[34,34,38],{smooth:!0,cap:1}),t.frus(0,e*.2,11.6,18,.14,.06,5,C.PLAIN,Ai),t.frus(0,-e*.42,3,8,.1,.06,5,C.PLAIN,Ai);for(let r of[-1,1])for(let a=0;a<4;a++)t.box(r*n*.42,-12+a*7,1.1,3.4,9,10,C.PLAIN,[214,108,48]);return t}function vx(){let s=new _e(400).frame(0,0,0,1);return s.frus(-.1,0,0,.8,.08,.1,4,C.PLAIN,[46,46,54]),s.frus(.1,0,0,.8,.08,.1,4,C.PLAIN,[46,46,54]),s.frus(0,0,.55,1.45,.27,.19,7,200,[255,255,255],{smooth:!0}),s.dome(0,0,1.44,.2,.1,7,1,[255,255,255],{lay:200}),s.frus(0,0,1.46,1.62,.11,.13,6,C.PLAIN,[222,180,150]),s.dome(0,0,1.62,.15,.17,7,2,[90,50,50],{lay:C.PLAIN}),s}function _x(){let s=new _e(200).frame(0,0,0,1);return s.frus(.2,.1,1.1,2.1,.015,.015,3,C.PLAIN,[60,60,60]),s.dome(.2,.1,1.95,.62,.28,8,2,[255,255,255],{lay:200}),s}function yx(){let s=new _e(400).frame(0,0,0,1);s.box(0,0,1.8,4.3,.35,.95,200,[255,255,255]),s.box(0,-.25,1.55,2.2,.95,1.5,C.PLAIN,[54,62,72],{ao:1}),s.box(0,-.25,1.5,1.9,1.5,1.53,200,[255,255,255]);for(let t of[-1,1])for(let e of[-1,1])s.box(t*.8,e*1.35,.24,.66,0,.62,C.PLAIN,[26,26,28]);for(let t of[-.6,.6])s.box(t,2.13,.34,.08,.6,.78,C.PLAIN,[255,250,220]),s.box(t,-2.13,.34,.08,.6,.78,C.PLAIN,[230,40,30]);return s}function ad(s){let t=new _e(600).frame(0,0,0,1);if(t.box(0,0,2.6,9.4,.5,1.3,C.PLAIN,[38,72,120]),t.box(0,0,2.6,9.4,1.3,3.1,C.MODERN,[226,230,234],{u:4,w:.5}),t.box(0,0,2.5,9.2,3.1,3.5,C.PLAIN,[226,230,234]),s){t.box(0,4.9,2.3,.7,.5,2.9,C.PLAIN,[38,72,120]),t.box(0,5.28,2,.06,1.5,2.7,C.PLAIN,[30,36,44]);for(let e of[-.8,.8])t.box(e,5.3,.3,.08,.8,1,C.PLAIN,[255,250,220])}return t}function Mx(){let s=new _e(200).frame(0,0,0,1),t=[238,240,242],e=[150,156,164];s.tri([-.09,0,-.35],[.09,0,-.35],[0,.03,.42],C.PLAIN,t),s.tri([.09,0,-.35],[-.09,0,-.35],[0,-.09,.1],C.PLAIN,t);for(let n of[-1,1]){let i=[0,.02,.14],r=[0,.02,-.14],a=[n*.5,.06,.1],o=[n*.5,.06,-.1],l=[n*1.05,.02,-.16];n>0?(s.quad(r,o,a,i,C.PLAIN,e),s.tri(o,l,a,C.PLAIN,e)):(s.quad(i,a,o,r,C.PLAIN,e),s.tri(a,l,o,C.PLAIN,e))}return s}var Fo=class{constructor(t,e){this.q=e;let n=this.R=Yn(99),i=this.m=q.meta,r=this.mat=Dn({noSnow:.55}),a=(S,A,M={})=>{let y=S.mesh(M.mat??r),I=new Gn(y.geometry,y.material,A);if(I.frustumCulled=!1,M.col)for(let N=0;N<A;N++)I.setColorAt(N,M.col[N%M.col.length]);return I.instanceMatrix.setUsage(Vl),t.add(I),I},o=S=>S.map(A=>new Lt(A));this.snow(t,e.snow);let l=i.ferries.map(S=>new Os(S)).filter(S=>S.len>1200).sort((S,A)=>this.near(A)-this.near(S)).slice(0,e.low?9:14),c=xx().mesh(r);this.boats=l.map((S,A)=>({p:S,d:n()*S.len,dir:n()<.5?1:-1,v:6.5+n()*2.5,s:.8+n()*.3})),this.boatI=new Gn(c.geometry,r,this.boats.length),this.boatI.frustumCulled=!1,this.boatI.layers.enable(3),t.add(this.boatI);let d=new an(1,1,6,24).rotateX(-Math.PI/2).translate(0,0,.5);this.wake=new Gn(d,new Gt({transparent:!0,depthWrite:!1,uniforms:{...Ct},vertexShader:"varying vec2 u; varying vec3 vW; void main(){u=vec2(position.x*2.,position.z); vec3 p=position; p.x*=.22+position.z*1.0; vec4 w=instanceMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; gl_Position.z-=.0004*gl_Position.w;}",fragmentShader:`varying vec2 u; varying vec3 vW; ${Ie} void main(){ float n=texture2D(uNoise,vW.xz*.09+uTime*.02).b, k=texture2D(uNoise,vW.xz*.27).a; float e=smoothstep(.55,.92,abs(u.x))*(1.-smoothstep(.95,1.,abs(u.x))); float c=(1.-smoothstep(.0,.5,abs(u.x)))*exp(-u.y*3.2); float a=(e*.8*exp(-u.y*2.2)+c*.9)*smoothstep(.34,.62,n*.6+k*.4+c*.25)*(1.-u.y); vec3 q=vec3(.80,.86,.90)*(uSkyAmb+.03); float d=length(vW-cameraPosition); gl_FragColor=vec4(toScreen(q),a*exp(-pow(d*uFogK,1.3))); }`}),this.boats.length),this.wake.frustumCulled=!1,this.wake.renderOrder=4,t.add(this.wake),this.tp=new Os(i.tram),this.trams=[0,.27,.52,.78].map((S,A)=>({d:S*this.tp.len,dir:A%2?1:-1,wait:0})),this.tramI=a(ad(1),this.trams.length*2),this.tramM=a(ad(0),this.trams.length*2),this.stops=[[-790,-300],[-300,-400],[215,-458],[300,-110],[95,370],[-150,610],[5,1190]].map(([S,A])=>{let M=0,y=1e9;for(let I=0;I<this.tp.len;I+=8){this.tp.at(I,Tt);let N=Math.hypot(Tt.x-S,Tt.n-A);N<y&&(y=N,M=I)}return M}),this.rails(t);let u=i.roads.map(S=>new Os(S.p)).filter(S=>S.len>110),h=u.reduce((S,A)=>S+A.len,0);this.cars=[];for(let S=0;S<e.cars;S++){let A=n()*h,M=0;for(;A>u[M].len&&M<u.length-1;)A-=u[M++].len;this.cars.push({p:u[M],d:A,v:8+n()*6})}this.carI=a(yx(),e.cars,{col:o([15263976,15777824,3159098,11545126,5925500,15777824,14344162,2508910,9080208])});let f=i.walks.map(S=>new Os(S));this.ppl=[];for(let S=0;S<e.people;S++){let A=f[Math.floor(n()*f.length)];this.ppl.push({p:A,d:n()*A.len,dir:n()<.5?1:-1,v:.8+n()*.7,o:(n()-.5)*4.5,h:.92+n()*.16,u:S%3===0})}let p=26;for(let S=0;S<p;S++){let A=S%2?1:-1,M=-200+(S>>1)*30+n()*12;Math.abs(Math.abs(M)-40)<8||this.ppl.push({fix:[-153+.4797*M+.8774*A*19.8,894+.8774*M-.4797*A*19.8],a:Math.atan2(.8774*A,-.4797*A),h:1})}let x=o([9187114,2507358,3816e3,7031348,3103306,12092986,5526634,8007502,13157048,1908516]);this.pplI=a(vx(),this.ppl.length,{col:x}),this.um=this.ppl.filter(S=>S.u),this.umI=a(_x(),Math.max(1,this.um.length),{col:o([2106410,11022894,2379898,2106410,13672504,3828312])});let g=Mx().mesh(Dn({noSnow:1,side:de,defines:{BIRD:1}})),m=e.gulls;g.geometry.setAttribute("aPhase",new ci(new Float32Array(m).map(n),1)),this.gI=new Gn(g.geometry,g.material,m),this.gI.frustumCulled=!1,t.add(this.gI);let b=[[-150,800],[-60,690],[120,610],[2445,1010],[760,640],[4400,3840],[1080,100],[-420,830]];this.gulls=Array.from({length:m},(S,A)=>({h:b[Math.floor(A/9)%b.length],r:18+n()*70,y:9+n()*34,w:(.16+n()*.16)*(n()<.5?-1:1),a:n()*6.28,e:.5+n()*.5,f:A%9<2})),this.smoke(t,e.smoke),this.flag(t);let v=this.glowTex=this.glow();this.bz=new li(new Vn({map:v,color:16722460,blending:Ei,depthWrite:!1,transparent:!0,fog:!1})),this.bz.position.set(...q.beyazit),this.bz.scale.setScalar(26),t.add(this.bz);let _=[],E=[];for(let S of[-14.5,14.5])for(let A=-100;A<=100;A++){let M=A*7.7,y=Math.abs(M)/537,I=y<=1?72+90*y*y:162-(Math.abs(M)-537)*.395;_.push(4989+S*-.7856+M*.6187,I,-(3715-S*.6187+M*-.7856));let N=(A+100)/200;E.push(1,.12+.1*N,.1+.5*N),_.push(4989+S*-.7856+M*.6187,63+3.5*(1-(M/780)**2),-(3715-S*.6187+M*-.7856)),E.push(.45,.35,1)}let w=new ue;w.setAttribute("position",new Ht(_,3)),w.setAttribute("color",new Ht(E,3)),this.bl=new hr(w,new As({size:9,map:v,vertexColors:!0,transparent:!0,blending:Ei,depthWrite:!1,sizeAttenuation:!0})),this.bl.frustumCulled=!1,t.add(this.bl)}near(t){let e=0;for(let n=0;n<=10;n++)t.at(t.len*n/10,Tt),Tt.x>-400&&Tt.x<5200&&Tt.n>-900&&Tt.n<4300&&(e+=1),Math.hypot(Tt.x-100,Tt.n-700)<700&&(e+=1.2);return e}glow(){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,255,255,.6)"),n.addColorStop(.5,"rgba(255,255,255,.14)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new rn(t)}rails(t){let e=new _e(8e3).frame(0,0,0,1);for(let i=0;i<this.tp.len-7;i+=7){this.tp.at(i,Tt),this.tp.at(i+7,je);for(let r of[-2.6,-1.16,1.16,2.6]){let a=[Tt.x+Tt.dn*r,Tt.n-Tt.dx*r],o=[je.x+je.dn*r,je.n-je.dx*r],l=.11,c=Pr(...a)+.1,d=Pr(...o)+.1;e.quad([a[0]+Tt.dn*l,c,a[1]-Tt.dx*l],[o[0]+je.dn*l,d,o[1]-je.dx*l],[o[0]-je.dn*l,d,o[1]+je.dx*l],[a[0]-Tt.dn*l,c,a[1]+Tt.dx*l],C.PLAIN,[62,62,66])}}let n=e.mesh(Dn({noSnow:1}));n.material.polygonOffset=!0,n.material.polygonOffsetFactor=-3,n.material.polygonOffsetUnits=-6,n.renderOrder=3,t.add(n)}snow(t,e){let n=new Rs;n.setAttribute("position",new Ht([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let i=new Float32Array(e*4).map(this.R);n.setAttribute("aS",new ci(i,4)),n.instanceCount=e,this.snN=e,this.sn=new Nt(n,new Gt({transparent:!0,depthWrite:!1,uniforms:{...Ct,uVel:{value:new L},uOff:{value:new L}},vertexShader:"attribute vec4 aS; uniform vec3 uVel,uOff; uniform float uTime; varying vec2 u; varying float vA; void main(){ float B=mix(26.,74.,step(.45,aS.w)); vec3 q=aS.xyz*B; q.x+=sin(uTime*(.6+aS.w)+aS.y*40.)*.8; q.z+=cos(uTime*(.5+aS.w)+aS.x*40.)*.8; q+=uOff*(1.+aS.w*.35); q=mod(q-cameraPosition,B)-B*.5; vec3 w=cameraPosition+q; vec4 p=viewMatrix*vec4(w,1.); vec4 v=viewMatrix*vec4(uVel,0.); vec2 st=v.xy*.012; float l=length(st); vec2 d=l>.0001?st/l:vec2(0.,1.); float sz=max((.030+.040*fract(aS.w*7.))*(B>50.?1.5:1.),-p.z*.0025); vec2 o=vec2(d.y,-d.x)*position.x*sz+d*position.y*(sz+min(l*.8,.55)); p.xy+=o; u=position.xy; float r=length(q); vA=(1.-smoothstep(B*.30,B*.5,r))*smoothstep(.8,2.6,r)*.86; gl_Position=projectionMatrix*p; }",fragmentShader:`varying vec2 u; varying float vA; ${Ie} void main(){ float a=(1.-smoothstep(.25,1.,length(u)))*vA; gl_FragColor=vec4(toScreen(vec3(.95,.97,1.)*(uSkyAmb*1.15+uSunCol*.3+.05)),a); }`})),this.sn.frustumCulled=!1,this.sn.renderOrder=20,t.add(this.sn)}setSnow(t){this.sn.geometry.instanceCount=Math.floor(this.snN*t),this.sn.visible=t>.01}smoke(t,e){let n=(q.smoke||[]).filter(c=>c[0]>-1300&&c[0]<1e3),i=Math.min(e,n.length),r=new Rs;r.setAttribute("position",new Ht([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);let a=7,o=new Float32Array(i*a*4);for(let c=0;c<i;c++){let d=n[Math.floor(c*n.length/i)];for(let u=0;u<a;u++)o.set([d[0],d[1],-d[2],u/a+c*.37%1/a],(c*a+u)*4)}r.setAttribute("aS",new ci(o,4)),r.instanceCount=i*a;let l=new Nt(r,new Gt({transparent:!0,depthWrite:!1,uniforms:{...Ct},vertexShader:"attribute vec4 aS; uniform float uTime; varying vec2 u; varying float vA; varying vec3 vW; void main(){ float t=fract(aS.w+uTime*.055); vec3 w=aS.xyz+vec3(t*t*13.+sin(aS.x+t*5.)*.8,t*13.,-t*t*7.); vW=w; vec4 p=viewMatrix*vec4(w,1.); float s=.5+t*3.4; p.xy+=position.xy*s; u=position.xy; vA=smoothstep(0.,.10,t)*(1.-t)*.42*(1.-smoothstep(250.,900.,length(p.xyz))); gl_Position=projectionMatrix*p; }",fragmentShader:`varying vec2 u; varying float vA; varying vec3 vW; ${Ie} void main(){ float r=length(u); float n=texture2D(uNoise,u*.12+vW.xy*.02).b; float a=(1.-smoothstep(.1,1.,r+(n-.5)*.5))*vA; if(a<.004) discard; gl_FragColor=vec4(toScreen(vec3(.62,.65,.70)*(uSkyAmb+.04)),a); }`}));l.frustumCulled=!1,l.renderOrder=15,t.add(l)}flag(t){let e=document.createElement("canvas");e.width=192,e.height=128;let n=e.getContext("2d");n.fillStyle="#e30a17",n.fillRect(0,0,192,128),n.fillStyle="#fff",n.beginPath(),n.arc(64,64,32,0,7),n.fill(),n.fillStyle="#e30a17",n.beginPath(),n.arc(72,64,25.6,0,7),n.fill(),n.fillStyle="#fff",n.beginPath();for(let c=0;c<5;c++){let d=Math.PI+c*Math.PI*4/5;n.lineTo(108+Math.cos(d)*16,64+Math.sin(d)*16)}n.fill();let i=new rn(e),r=new Gt({side:de,uniforms:{...Ct,uF:{value:i}},vertexShader:"varying vec2 vT; varying vec3 vW; varying float vS; uniform float uTime; void main(){ vT=uv; vec3 p=position; float k=uv.x; float a=uv.x*7.-uTime*6.; p.z+=sin(a)*k*.45; p.y-=k*k*.35; vS=cos(a)*k; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec2 vT; varying vec3 vW; varying float vS; uniform sampler2D uF; ${Ie} void main(){ vec3 a=lin(texture2D(uF,vT).rgb); gl_FragColor=vec4(toScreen(fogged(a*(uSkyAmb*.8+uSunCol*.5+uNight*.25)*(1.+vS*.28),vW)),1.); }`}),a=new an(4.5,3,18,6).translate(2.25,0,0),o=new _e(200).frame(0,0,0,1);for(let c of ed){let d=c[3],u=c[4];if(c[0]){let f=new Nt(a,r);f.position.set(d+c[0]*c[6],c[1]-1.4+1.4,-(u-c[0]*c[5])),t.add(f);continue}o.frus(d,u,c[1],c[1]+11,.12,.07,6,C.PLAIN,[236,236,236]);let h=new Nt(a,r);h.position.set(d,c[1]+9.4,-u),t.add(h)}let l=o.mesh(this.mat);t.add(l)}update(t,e,n,i,r){let a=this.sn.material.uniforms;a.uOff.value.x+=t*1.5,a.uOff.value.y-=t*2.1,a.uOff.value.z-=t*.7;for(let h of"xyz")a.uOff.value[h]%=1e4;a.uVel.value.set(1.5-i.x,-2.1-i.y,-.7-i.z),this.boats.forEach((h,f)=>{h.d+=h.dir*h.v*t,(h.d>h.p.len||h.d<0)&&(h.dir*=-1,h.d=Math.min(Math.max(h.d,0),h.p.len)),h.p.at(h.d,Tt),h.p.at(h.d+h.dir*40,je);let p=Math.atan2(-(je.x-Tt.x),je.n-Tt.n);h.a=h.a??p;let x=Math.atan2(Math.sin(p-h.a),Math.cos(p-h.a));h.a+=x*Math.min(1,t*.5),Sn.setFromEuler(new pn(Math.sin(e*.8+f)*.008,h.a,Math.sin(e*.6+f*2)*.018,"YXZ")),qe.compose(Fs.set(Tt.x,Math.sin(e*.7+f)*.12,-Tt.n),Sn,No.setScalar(h.s)),this.boatI.setMatrixAt(f,qe),Sn.setFromAxisAngle(Uo,h.a),qe.compose(Fs.set(Tt.x+Math.sin(h.a)*-18,.12,-Tt.n+Math.cos(h.a)*-18),Sn,No.set(62,1,230)),this.wake.setMatrixAt(f,qe),h.x=Tt.x,h.n=Tt.n}),this.boatI.instanceMatrix.needsUpdate=this.wake.instanceMatrix.needsUpdate=!0;let o=0,l=0;for(let h of this.trams){if(h.wait>0)h.wait-=t;else{let f=h.d;h.d+=h.dir*8.5*t;for(let p of this.stops)(f-p)*(h.d-p)<0&&(h.wait=6);(h.d>this.tp.len-45||h.d<45)&&(h.dir*=-1,h.d=Math.min(Math.max(h.d,46),this.tp.len-46))}for(let f=0;f<4;f++){let p=h.d+(f-1.5)*9.8;this.tp.at(p,Tt),this.tp.at(p+3,je);let x=h.dir*1.88,g=Tt.x+Tt.dn*x,m=Tt.n-Tt.dx*x,b=f===0||f===3,v=Math.atan2(-(Tt.dx+je.dx),Tt.dn+je.dn);f===0&&(v+=Math.PI),Sn.setFromAxisAngle(Uo,v),qe.compose(Fs.set(g,Pr(g,m)+.1,-m),Sn,rd),b?this.tramI.setMatrixAt(o++,qe):this.tramM.setMatrixAt(l++,qe)}}this.tramI.instanceMatrix.needsUpdate=this.tramM.instanceMatrix.needsUpdate=!0;let c=n.position,d=(h,f)=>{qe.makeScale(0,0,0),h.setMatrixAt(f,qe)};this.cars.forEach((h,f)=>{if(h.d+=h.v*t,h.d>h.p.len&&(h.d=0),h.p.at(h.d,Tt),Math.hypot(Tt.x-c.x,Tt.n+c.z)>1300)return d(this.carI,f);let p=Tt.x+Tt.dn*1.9,x=Tt.n-Tt.dx*1.9;Sn.setFromAxisAngle(Uo,Math.atan2(-Tt.dx,Tt.dn)),qe.compose(Fs.set(p,Pr(p,x),-x),Sn,rd),this.carI.setMatrixAt(f,qe)}),this.carI.instanceMatrix.needsUpdate=!0;let u=0;this.ppl.forEach((h,f)=>{let p,x,g,m;if(h.fix){if([p,x]=h.fix,g=h.a,m=q.galataDeck(p,x)??6,Math.hypot(p-c.x,x+c.z)>500)return d(this.pplI,f)}else{if(h.d+=h.dir*h.v*t,(h.d>h.p.len||h.d<0)&&(h.dir*=-1),h.p.at(h.d,Tt),p=Tt.x+Tt.dn*h.o,x=Tt.n-Tt.dx*h.o,Math.hypot(p-c.x,x+c.z)>480){d(this.pplI,f),h.u&&d(this.umI,u++);return}g=Math.atan2(-Tt.dx*h.dir,Tt.dn*h.dir),m=Pr(p,x)+Math.abs(Math.sin(e*5*h.v+f))*.05}Sn.setFromAxisAngle(Uo,g),qe.compose(Fs.set(p,m,-x),Sn,No.setScalar(h.h)),this.pplI.setMatrixAt(f,qe),h.u&&this.umI.setMatrixAt(u++,qe)}),this.pplI.instanceMatrix.needsUpdate=this.umI.instanceMatrix.needsUpdate=!0,this.gulls.forEach((h,f)=>{let p=h.h[0],x=h.h[1];if(h.f){let E=this.boats[f%this.boats.length];p=E.x,x=E.n}let g=h.a+e*h.w,m=h.r*(1+.25*Math.sin(e*.13+f)),b=p+Math.cos(g)*m,v=-x+Math.sin(g)*m*h.e,_=Math.sign(h.w);Sn.setFromEuler(new pn(0,Math.atan2(Math.sin(g)*_,-Math.cos(g)*h.e*_),-_*.35,"YXZ")),qe.compose(Fs.set(b,h.y+Math.sin(e*.3+f*1.7)*5,v),Sn,No.setScalar(1.25)),this.gI.setMatrixAt(f,qe)}),this.gI.instanceMatrix.needsUpdate=!0,this.bz.material.opacity=.25+r*.75,this.bl.visible=r>.3,this.bl.material.opacity=r}};var Oo=class{constructor(t,e){this.L={x:0,y:0},this.R={x:0,y:0},this.keys=new Set,this.cb=e,this.dyaw=0,this.dpitch=0,this.pt=new Map,this.stick(document.getElementById("sL"),this.L),this.stick(document.getElementById("sR"),this.R),t.addEventListener("pointerdown",i=>{var r,a;if((r=t.setPointerCapture)==null||r.call(t,i.pointerId),this.pt.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,t:performance.now(),mv:0}),this.pt.size===2){this.pd=this.dist();for(let o of this.pt.values())o.mv=99}(a=e.touch)==null||a.call(e)}),t.addEventListener("pointermove",i=>{var l;let r=this.pt.get(i.pointerId);if(!r)return;let a=i.clientX-r.x,o=i.clientY-r.y;if(r.x=i.clientX,r.y=i.clientY,r.mv=Math.max(r.mv,Math.hypot(r.x-r.x0,r.y-r.y0)),this.pt.size===2){let c=this.dist();this.pd>0&&((l=e.zoom)==null||l.call(e,this.pd/c)),this.pd=c;return}if(r.mv>9){let c=2.6/Math.min(innerWidth,innerHeight);this.dyaw+=a*c,this.dpitch+=o*c*.8}});let n=(i,r)=>{var o;let a=this.pt.get(i.pointerId);this.pt.delete(i.pointerId),r&&a&&a.mv<10&&performance.now()-a.t<420&&((o=e.tap)==null||o.call(e,a.x,a.y))};t.addEventListener("pointerup",i=>n(i,!0)),t.addEventListener("pointercancel",i=>n(i,!1)),t.addEventListener("wheel",i=>{var r;i.preventDefault(),(r=e.zoom)==null||r.call(e,Math.exp(i.deltaY*.0012))},{passive:!1}),t.addEventListener("contextmenu",i=>i.preventDefault()),addEventListener("keydown",i=>{var r;i.repeat||(this.keys.add(i.code),(r=e.key)==null||r.call(e,i.code),/Arrow|Space/.test(i.code)&&i.preventDefault())}),addEventListener("keyup",i=>this.keys.delete(i.code)),addEventListener("blur",()=>this.keys.clear())}dist(){let[t,e]=[...this.pt.values()];return Math.hypot(t.x-e.x,t.y-e.y)}stick(t,e){let n=t.querySelector("u"),i=null,r=o=>{let l=t.getBoundingClientRect(),c=l.width*.36,d=(o.clientX-l.left-l.width/2)/c,u=(o.clientY-l.top-l.height/2)/c,h=Math.hypot(d,u);h>1&&(d/=h,u/=h),n.style.transform=`translate(${d*c}px,${u*c}px)`;let f=Math.min(1,h),p=f<.1?0:((f-.1)/.9)**1.5/(f||1),x=h>1?1:h||1;e.x=d*p*(h>1?1:f/x),e.y=-u*p*(h>1?1:f/x)},a=o=>{o.pointerId===i&&(i=null,e.x=e.y=0,n.style.transform="",t.classList.remove("on"))};t.addEventListener("pointerdown",o=>{var l,c,d;i===null&&(i=o.pointerId,(l=t.setPointerCapture)==null||l.call(t,i),t.classList.add("on"),r(o),(d=(c=this.cb).touch)==null||d.call(c),o.preventDefault())}),t.addEventListener("pointermove",o=>{o.pointerId===i&&r(o)}),t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("lostpointercapture",a)}read(t,e){var c,d;let n=u=>this.keys.has(u)?1:0,{L:i,R:r}=this,a=t?{side:r.x,fwd:r.y,yaw:i.x,up:i.y}:{side:i.x,fwd:i.y,yaw:r.x,up:r.y};a.fwd+=n("KeyW")-n("KeyS"),a.side+=n("KeyD")-n("KeyA"),a.yaw+=n("ArrowRight")-n("ArrowLeft")+n("KeyE")-n("KeyQ"),a.up+=n("ArrowUp")-n("ArrowDown")+n("Space")-n("KeyC");let o=(d=(c=navigator.getGamepads)==null?void 0:c.call(navigator))==null?void 0:d[0];if(o){let u=h=>Math.abs(h)<.14?0:h;a.side+=u(o.axes[0]||0),a.fwd-=u(o.axes[1]||0),a.yaw+=u(o.axes[2]||0),a.up-=u(o.axes[3]||0)}for(let u in a)a[u]=Math.max(-1,Math.min(1,a[u]));e&&(a.up=-a.up);let l=[this.dyaw,this.dpitch];return this.dyaw=this.dpitch=0,a.look=l,a}};var Bo=class{constructor(){this.on=!0,this.nextG=4,this.nextH=14}start(){var d,u;if(this.c){(u=(d=this.c).resume)==null||u.call(d);return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=this.m=e.createGain();n.gain.value=this.on?.8:0;let i=e.createDynamicsCompressor();n.connect(i),i.connect(e.destination);let r=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=r.getChannelData(0),o=0;for(let h=0;h<a.length;h++)o=o*.97+(Math.random()*2-1)*.1,a[h]=o*2.2;this.nb=r;let l=(h,f,p="bandpass")=>{let x=e.createBufferSource();x.buffer=r,x.loop=!0;let g=e.createBiquadFilter();g.type=p,g.frequency.value=h,g.Q.value=f;let m=e.createGain();return m.gain.value=0,x.connect(g),g.connect(m),m.connect(n),x.start(),{F:g,g:m}};this.wind=l(420,.5,"lowpass"),this.air=l(1500,.9),this.mg=e.createGain(),this.mg.gain.value=0;let c=this.mf=e.createBiquadFilter();c.type="lowpass",c.frequency.value=900,c.connect(this.mg),this.mg.connect(n),this.os=[1,1.013,2.01,3.02].map((h,f)=>{let p=e.createOscillator(),x=e.createGain();return p.type=f<2?"sawtooth":"triangle",x.gain.value=[.3,.28,.2,.1][f],p.connect(x),x.connect(c),p.start(),[p,h]})}set(t){this.on=t,this.c&&this.m.gain.setTargetAtTime(t?.8:0,this.c.currentTime,.1)}pause(t){var e,n,i,r;this.c&&(t?(n=(e=this.c).suspend)==null||n.call(e):(r=(i=this.c).resume)==null||r.call(i))}update(t,e,n,i,r,a){if(!this.c||!this.on)return;let o=this.c.currentTime,l=92+e*74;for(let[c,d]of this.os)c.frequency.setTargetAtTime(l*d,o,.12);this.mf.frequency.setTargetAtTime(520+e*900,o,.15),this.mg.gain.setTargetAtTime(i?.055+e*.045:0,o,.3),this.wind.g.gain.setTargetAtTime(.16+Math.min(.34,n/110),o,.4),this.wind.F.frequency.setTargetAtTime(300+n*13,o,.4),this.air.g.gain.setTargetAtTime(i?.035+e*.05:0,o,.2),this.nextG-=t,this.nextG<0&&(this.nextG=3+Math.random()*7,r<160&&this.gull(.05*(1-r/160))),this.nextH-=t,this.nextH<0&&(this.nextH=22+Math.random()*25,a<520&&this.horn(.13*(1-a/520)))}env(t,e,n,i){let r=this.c.currentTime;t.gain.setValueAtTime(1e-4,r),t.gain.exponentialRampToValueAtTime(i,r+e),t.gain.exponentialRampToValueAtTime(1e-4,r+e+n)}gull(t){let e=this.c,n=2+Math.floor(Math.random()*3);for(let i=0;i<n;i++){let r=e.currentTime+i*.34,a=e.createOscillator(),o=e.createGain(),l=e.createBiquadFilter();a.type="sawtooth",l.type="bandpass",l.frequency.value=1900,l.Q.value=3,a.frequency.setValueAtTime(900,r),a.frequency.linearRampToValueAtTime(1500,r+.07),a.frequency.linearRampToValueAtTime(820,r+.28),o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(t,r+.05),o.gain.exponentialRampToValueAtTime(1e-4,r+.3),a.connect(l),l.connect(o),o.connect(this.m),a.start(r),a.stop(r+.32)}}horn(t){let e=this.c,n=e.currentTime;for(let i of[146,185,220]){let r=e.createOscillator(),a=e.createGain(),o=e.createBiquadFilter();r.type="sawtooth",r.frequency.value=i,o.type="lowpass",o.frequency.value=620,a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(t,n+.25),a.gain.setValueAtTime(t,n+1.5),a.gain.exponentialRampToValueAtTime(1e-4,n+2.4),r.connect(o),o.connect(a),a.connect(this.m),r.start(n),r.stop(n+2.5)}}chime(t){if(!this.c||!this.on)return;let e=this.c,n=[587.3,659.3,740,880,987.8,1174.7,1318.5];(t>=6?[0,2,4,5]:[t%6,t%6+1]).forEach((r,a)=>{let o=e.currentTime+a*.09,l=e.createOscillator(),c=e.createGain();l.type="sine",l.frequency.value=n[r],c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(.16,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+.9),l.connect(c),c.connect(this.m),l.start(o),l.stop(o+1)})}burst(t,e,n){if(!this.c||!this.on)return;let i=this.c,r=i.createBufferSource(),a=i.createBiquadFilter(),o=i.createGain();r.buffer=this.nb,a.type="bandpass",a.frequency.value=t,o.gain.setValueAtTime(n,i.currentTime),o.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+e),r.connect(a),a.connect(o),o.connect(this.m),r.start(),r.stop(i.currentTime+e)}shutter(){this.burst(3200,.05,1.4),setTimeout(()=>this.burst(2100,.07,1.2),90)}beep(t=1,e=.09){if(!(!this.c||!this.on))for(let n=0;n<t;n++){let i=this.c,r=i.currentTime+n*.16,a=i.createOscillator(),o=i.createGain();a.type="square",a.frequency.value=1760,o.gain.setValueAtTime(e*.5,r),o.gain.setValueAtTime(1e-4,r+.07),a.connect(o),o.connect(this.m),a.start(r),a.stop(r+.08)}}bump(){this.burst(180,.22,2.2)}};var be=[{id:"meydan",ad:"Sultanahmet Meydan\u0131",x:60,n:-640,h:50,from:[-62,-815],y:72,r:95,bilgi:"Bizans\u2019\u0131n at yar\u0131\u015F\u0131 pisti Hipodrom\u2019un yeri. Dikilita\u015F\u2019\u0131 M\u0131s\u0131r firavunu III. Thutmose yapt\u0131rm\u0131\u015Ft\u0131; ta\u015F 390 y\u0131l\u0131nda bu meydana dikildi."},{id:"ayasofya",ad:"Ayasofya",x:424,n:-386,h:75,from:[262,-520],y:84,r:85,bilgi:"\u0130mparator Justinianus d\xF6neminde, 532\u2013537 aras\u0131nda yaln\u0131zca be\u015F y\u0131lda yap\u0131ld\u0131. Ana kubbe yerden yakla\u015F\u0131k 55 metre y\xFCkseklikte."},{id:"sultanahmet",ad:"Sultanahmet Camii",x:158,n:-750,h:65,from:[285,-575],y:86,r:80,bilgi:"Sedefk\xE2r Mehmed A\u011Fa\u2019n\u0131n eseri, 1609\u20131616. Alt\u0131 minaresiyle tan\u0131n\u0131r; i\xE7ini yirmi binden fazla \u0130znik \xE7inisi s\xFCsler."},{id:"topkapi",ad:"Topkap\u0131 Saray\u0131",x:730,n:20,h:72,from:[610,-205],y:92,r:130,bilgi:"Osmanl\u0131 padi\u015Fahlar\u0131n\u0131n yakla\u015F\u0131k d\xF6rt y\xFCz y\u0131l ya\u015Fad\u0131\u011F\u0131 saray. Sivri k\xFClahl\u0131 Adalet Kulesi, Divan\u2019\u0131n hemen \xFCst\xFCnde y\xFCkselir."},{id:"gulhane",ad:"G\xFClhane Park\u0131",x:470,n:130,h:30,from:[330,-30],y:52,r:120,bilgi:"Bir zamanlar Topkap\u0131 Saray\u0131\u2019n\u0131n d\u0131\u015F bah\xE7esiydi. 1839\u2019da Tanzimat Ferman\u0131 burada okundu; park 1912\u2019de halka a\xE7\u0131ld\u0131."},{id:"eminonu",ad:"Emin\xF6n\xFC",x:-236,n:545,h:30,from:[-95,790],y:46,r:110,bilgi:"Yeni Cami, M\u0131s\u0131r \xC7ar\u015F\u0131s\u0131 ve vapur iskeleleri yan yana. Galata K\xF6pr\xFCs\xFC\u2019n\xFCn \xFCst\xFCnde bal\u0131k\xE7\u0131lar kar demeden olta sallar."},{id:"suleymaniye",ad:"S\xFCleymaniye Camii",x:-921,n:449,h:90,from:[-760,610],y:112,r:95,bilgi:"Mimar Sinan\u2019\u0131n eseri, 1550\u20131557. Kubbesi yakla\u015F\u0131k 53 metre y\xFCkseklikte; on \u015Ferefesi S\xFCleyman\u2019\u0131n onuncu padi\u015Fah olu\u015Funu anlat\u0131r."},{id:"universite",ad:"\u0130stanbul \xDCniversitesi",x:-904,n:-40,h:80,from:[-872,-262],y:84,r:105,bilgi:"An\u0131tsal kap\u0131, eski Harbiye Nezareti\u2019nin giri\u015Fiydi. Arkadaki Beyaz\u0131t Kulesi hava durumunu \u0131\u015F\u0131kla bildirir: k\u0131rm\u0131z\u0131 \u0131\u015F\u0131k, kar demektir."},{id:"beyazit",ad:"Beyaz\u0131t Camii",x:-804,n:-205,h:85,from:[-960,-120],y:92,r:70,bilgi:"Sultan II. Bayezid yapt\u0131rd\u0131, 1501\u20131506. \u0130ki minaresinin aras\u0131 79 metredir; bu y\xFCzden uzaktan iki ayr\u0131 camiye aitmi\u015F gibi durur."},{id:"kapalicarsi",ad:"Kapal\u0131\xE7ar\u015F\u0131",x:-565,n:-155,h:60,from:[-470,-330],y:92,r:85,bilgi:"Temeli 1461\u2019de Fatih Sultan Mehmet d\xF6neminde at\u0131ld\u0131. Altm\u0131\u015Ftan fazla soka\u011F\u0131 ve binlerce d\xFCkk\xE2n\u0131 tek \xE7at\u0131 alt\u0131nda toplar."},{id:"galata",ad:"Galata Kulesi",x:-66,n:1514,h:85,from:[30,1370],y:100,r:65,bilgi:"Cenevizliler 1348\u2019de yapt\u0131. Evliya \xC7elebi\u2019ye g\xF6re Hez\xE2rfen Ahmed \xC7elebi buradan kanat tak\u0131p \xDCsk\xFCdar\u2019a u\xE7tu."},{id:"kizkulesi",ad:"K\u0131z Kulesi",x:2445,n:1010,h:14,from:[2350,940],y:20,r:60,bilgi:"Salacak a\xE7\u0131\u011F\u0131ndaki k\xFC\xE7\xFCk adada durur. Tarih boyunca g\xF6zetleme kulesi, deniz feneri ve karantina yeri olarak kullan\u0131ld\u0131."},{id:"kopru",ad:"15 Temmuz K\xF6pr\xFCs\xFC",x:4800,n:3955,h:90,from:[4420,3640],y:70,r:220,bilgi:"Bo\u011Faz\u2019\u0131n ilk k\xF6pr\xFCs\xFC, 30 Ekim 1973\u2019te a\xE7\u0131ld\u0131. \u0130ki kulesinin aras\u0131 1.074 metre. Alt\u0131ndan ge\xE7meyi dene!"},{id:"ortakoy",ad:"Ortak\xF6y Camii",x:4353,n:3921,h:22,from:[4390,3805],y:24,r:55,bilgi:"As\u0131l ad\u0131 B\xFCy\xFCk Mecidiye Camii; Balyan ailesinin 1850\u2019lerde yapt\u0131\u011F\u0131 eser. Bo\u011Faz\u2019\u0131n tam k\u0131y\u0131s\u0131nda, k\xF6pr\xFCn\xFCn aya\u011F\u0131nda durur."}],zo=[{id:"yarimada",ad:"Tarihi Yar\u0131mada",alt:"Sultanahmet\u2019ten Galata\u2019ya",p:[[20,-700,68],[250,-590,66],[290,-440,76],[345,-285,78],[500,-215,78],[650,-128,80],[800,70,78],[905,300,52],[760,480,42],[420,560,26],[90,690,22],[-90,800,20],[-330,720,26],[-560,640,62],[-760,560,92],[-930,320,112],[-930,40,104],[-905,-185,90],[-845,-305,94],[-560,-330,100],[-300,-120,100],[-190,240,72],[-195,470,56],[-215,700,26],[-130,940,24],[0,1240,74],[25,1440,94],[-40,1610,108]]},{id:"bogaz",ad:"Bo\u011Faz Ge\xE7i\u015Fi",alt:"Emin\xF6n\xFC\u2019nden k\xF6pr\xFCn\xFCn alt\u0131na",p:[[-60,760,20],[260,860,16],[700,900,14],[1150,900,16],[1650,940,14],[2150,960,14],[2400,1080,26],[2560,1380,18],[2720,1800,14],[2700,2300,16],[2500,2700,22],[2750,3080,20],[3150,3300,14],[3600,3460,14],[4050,3620,16],[4330,3800,22],[4650,3850,34],[4960,3990,30],[5200,4150,46]]}];var od="istanbul-kar-1",ld={get(){try{return JSON.parse(localStorage.getItem(od))||{}}catch{return{}}},set(s){try{localStorage.setItem(od,JSON.stringify(s))}catch{}}},Ri=5,ko=class{constructor(t,e,n){var l,c,d,u;this.ui=e,this.audio=n,this.s=ld.get(),(l=this.s).gez||(l.gez={}),(c=this.s).foto||(c.foto={}),(d=this.s).kr||(d.kr={}),(u=this.s).sure||(u.sure={}),this.near=null,this.race=null;let i=this.mat=new Gt({transparent:!0,side:de,uniforms:{...Ct,uC:{value:new Lt(.1,.62,.74)}},vertexShader:"varying vec3 vN,vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vN,vW; uniform vec3 uC; ${Ie} void main(){ vec3 V=normalize(cameraPosition-vW); float f=1.-abs(dot(normalize(vN),V)); vec3 c=uC*(.75+.6*f)+vec3(.55,.75,.8)*pow(f,3.); float d=length(cameraPosition-vW); gl_FragColor=vec4(toScreen(mix(c,fogged(c,vW),.55)),.96); }`}),r=this.flake(),a=26,o=(()=>{let h=document.createElement("canvas");h.width=h.height=64;let f=h.getContext("2d"),p=f.createRadialGradient(32,32,0,32,32,32);return p.addColorStop(0,"rgba(120,235,255,.85)"),p.addColorStop(.3,"rgba(40,190,225,.35)"),p.addColorStop(1,"rgba(0,150,200,0)"),f.fillStyle=p,f.fillRect(0,0,64,64),new rn(h)})();this.cr=[];for(let h of be){let f=this.s.kr[h.id]||0;for(let p=0;p<Ri;p++){let x=p/Ri*6.283+h.x*.01,g=h.r*(.62+.3*(p%2)),m=h.x+Math.cos(x)*g,b=h.n+Math.sin(x)*g,v=0;for(let S=-8;S<=8;S+=4)for(let A=-8;A<=8;A+=4)v=Math.max(v,Pe(m+S,b+A));let _=Math.max(h.h-14+p%3*9,v+6);if(h.id==="kopru"&&(_=[30,85,32,88,40][p]),f&1<<p)continue;let E=new Nt(r,i);E.position.set(m,_,-b);let w=new li(new Vn({map:o,transparent:!0,depthWrite:!1}));w.scale.setScalar(9),E.add(w),E.userData={p:h,i:p},t.add(E),this.cr.push(E)}}this.rings=new sn,t.add(this.rings),this.ringG=new mr(9,.55,10,48),this.ringM=[this.mk([.95,.3,.18]),this.mk([.1,.62,.74])]}mk(t){let e=this.mat.uniforms;this.mat.uniforms={};let n=this.mat.clone();return this.mat.uniforms=e,n.uniforms={...Ct,uC:{value:new Lt(...t)}},n}flake(){let t=[],e=[],n=(r,a,o,l,c)=>{let d=t.length/3,u=Math.cos(c),h=Math.sin(c);for(let f of[-.16,.16])for(let[p,x]of[[0,-l],[o,-l*.7],[o,l*.7],[0,l]])t.push(r+p*u-x*h,a+p*h+x*u,f);e.push(d,d+2,d+1,d,d+3,d+2,d+4,d+5,d+6,d+4,d+6,d+7);for(let f=0;f<4;f++){let p=(f+1)%4;e.push(d+f,d+p,d+p+4,d+f,d+p+4,d+f+4)}};for(let r=0;r<6;r++){let a=r/6*6.283;n(0,0,2,.16,a);for(let o of[.85,1.35])for(let l of[-1,1])n(Math.cos(a)*o,Math.sin(a)*o,.62-o*.16,.11,a+l*1.05)}let i=new ue;return i.setAttribute("position",new Ht(t,3)),i.setIndex(e),i=i.toNonIndexed(),i.computeVertexNormals(),i}save(){ld.set(this.s)}count(t){let e=0,n=this.s.kr[t]||0;for(;n;)e+=n&1,n>>=1;return e}totals(){return{gez:be.filter(t=>this.s.gez[t.id]).length,foto:be.filter(t=>this.s.foto[t.id]).length,kr:be.reduce((t,e)=>t+this.count(e.id),0),yer:be.length,krTop:be.length*Ri}}nearest(t,e){let n=null,i=1e9;for(let r of be){let a=Math.hypot(r.x-t,r.n-e)-r.r;a<i&&(i=a,n=r)}return[n,i]}update(t,e,n){var l;let i=n.p;for(let c=this.cr.length-1;c>=0;c--){let d=this.cr[c],u=d.position.distanceTo(i);if(d.visible=u<750&&!this.race,!d.visible)continue;d.rotation.y=e*1.3+c;let h=1+Math.max(0,u-60)/200;if(d.scale.setScalar(h),u<7.5){let{p:f,i:p}=d.userData;this.s.kr[f.id]=(this.s.kr[f.id]||0)|1<<p,this.save(),d.removeFromParent(),this.cr.splice(c,1);let x=this.count(f.id);this.audio.chime(x),this.ui.toast(x===Ri?`${f.ad}: b\xFCt\xFCn kristaller tamam`:`Kar kristali ${x}/${Ri}`,"kristal"),this.ui.progress()}}let[r,a]=this.nearest(i.x,-i.z),o=((l=n.auto)==null?void 0:l.meta)&&n.auto.meta!==r.ad;if(a<40&&r!==this.near&&!o){this.near=r;let c=!this.s.gez[r.id];c&&(this.s.gez[r.id]=1,this.save(),this.audio.chime(6),this.ui.progress()),this.race||this.ui.card(r,c)}a>160&&(this.near=null),this.race&&this.raceStep(t,e,n)}arrive(t){let e=be.find(i=>i.ad===t);if(!e)return;this.near=e;let n=!this.s.gez[e.id];n&&(this.s.gez[e.id]=1,this.save(),this.audio.chime(6)),this.ui.card(e,n)}startRace(t,e){var d;(d=this.onRace)==null||d.call(this),this.stopRace(),e.landed=!1,e.spool=1;let n=zo.find(u=>u.id===t);this.race={c:n,i:0,t:0,on:!1},n.p.forEach(([u,h,f],p)=>{let x=new Nt(this.ringG,this.ringM[1]);x.position.set(u,Math.max(f,Pe(u,h)+12),-h);let g=n.p[Math.min(p+1,n.p.length-1)],m=n.p[Math.max(p-1,0)];x.rotation.y=Math.atan2(g[0]-m[0],-(g[1]-m[1])),this.rings.add(x)});let[i,r]=n.p,a=Math.atan2(-(r[0]-i[0]),r[1]-i[1]),o=Math.hypot(r[0]-i[0],r[1]-i[1]),l=i[0]-(r[0]-i[0])/o*45,c=i[1]-(r[1]-i[1])/o*45;e.auto=null,e.v.set(0,0,0),e.p.set(l,Math.max(this.rings.children[0].position.y,Pe(l,c)+6),-c),e.yaw=a,this.ui.race(this.race)}stopRace(){this.race=null,this.rings.clear(),this.ui.race(null)}raceStep(t,e,n){let i=this.race,r=this.rings.children;!i.on&&n.v.length()>2&&(i.on=!0),i.on&&(i.t+=t),r.forEach((l,c)=>{l.visible=c>=i.i&&c<i.i+4,l.material=this.ringM[c===i.i?0:1],l.scale.setScalar(c===i.i?1.05+Math.sin(e*5)*.05:.9)});let a=r[i.i],o=a.position.distanceTo(n.p);if(i.target=a.position,o<10.5&&(i.i++,this.audio.chime(i.i%5),i.i>=r.length)){let l=i.c.id,c=this.s.sure[l],d=!c||i.t<c;d&&(this.s.sure[l]=i.t,this.save());let u=i.t;this.stopRace(),this.audio.chime(6),this.ui.raceEnd(i.c,u,d,c);return}this.ui.raceTick(i,o)}photo(t){let e=new L,n=null;for(let a of be){e.set(a.x,a.h,-a.n);let o=e.distanceTo(t.position);if(o>1100||(e.project(t),e.z>1||Math.abs(e.x)>.85||Math.abs(e.y)>.9))continue;let l=1-Math.hypot(e.x*.8,e.y*.6)*.75,c=Math.min(1,a.r*3.2/o),d=Math.max(0,l*(.35+.65*c));(!n||d>n.k)&&(n={p:a,k:d})}if(!n||n.k<.28)return null;let i=Math.round(Math.min(1,n.k*1.08)*100),r=!this.s.foto[n.p.id];return this.s.foto[n.p.id]=Math.max(this.s.foto[n.p.id]||0,i),this.save(),this.ui.progress(),{ad:n.p.ad,pct:i,first:r,id:n.p.id}}};var bc=s=>be.find(t=>t.id===s),Sx=s=>{let t=bc(s),e=0;for(let n=-14;n<=14;n+=4)for(let i=-14;i<=14;i+=4)e=Math.max(e,Pe(t.x+n,t.n+i));return[t.x,t.n,e+14]},Ec=[{id:"ilk",ad:"\u0130lk u\xE7u\u015F",alt:"Kalk, Ayasofya\u2019y\u0131 foto\u011Frafla, piste in",sure:150,adim:()=>[{t:"yuksel",y:45,m:"Sa\u011F kolu yukar\u0131 it, 45 metreye \xE7\u0131k"},{t:"git",p:[262,-520,84],r:30,m:"Ayasofya\u2019n\u0131n \xF6n\xFCne u\xE7"},{t:"foto",id:"ayasofya",m:"Ayasofya\u2019y\u0131 kadraja al, foto\u011Fraf \xE7ek"},{t:"in",pad:"meydan",m:"Sultanahmet pistine in"}]},{id:"salep",ad:"S\u0131cak salep",alt:"Emin\xF6n\xFC\u2019nden K\u0131z Kulesi\u2019ne so\u011Fumadan yeti\u015Ftir",sure:170,adim:()=>[{t:"in",pad:"eminonu",m:"Emin\xF6n\xFC pistine in, paketi al"},{t:"in",pad:"kizkulesi",yuk:1,m:"Salebi K\u0131z Kulesi\u2019ne g\xF6t\xFCr"}]},{id:"kubbe",ad:"Kubbe denetimi",alt:"D\xF6rt yap\u0131n\u0131n \xFCst\xFCnde kar y\xFCk\xFCn\xFC \xF6l\xE7",sure:210,adim:()=>["ayasofya","sultanahmet","beyazit","suleymaniye"].map(s=>({t:"git",p:Sx(s),r:20,sn:4,m:`${bc(s).ad} \xFCst\xFCnde bekle`}))},{id:"vapur",ad:"Vapur \xE7ekimi",alt:"Seyir h\xE2lindeki vapura 25 saniye e\u015Flik et",sure:150,adim:s=>{let t=s.drone.p;return[{t:"izle",b:[...s.life.boats].sort((n,i)=>Math.hypot(n.x-t.x,n.n+t.z)-Math.hypot(i.x-t.x,i.n+t.z))[0],r:60,sn:25,m:"Vapura 60 metreden yak\u0131n kal"}]}},{id:"kayip",ad:"Kay\u0131p \xE7ocuk",alt:"G\xFClhane\u2019de sinyali izleyerek k\u0131rm\u0131z\u0131 montluyu bul",sure:180,adim:()=>{let s=[[430,60],[520,190],[395,170],[560,60],[470,260]],t=s[Math.floor(Math.random()*s.length)];return[{t:"git",p:[410,-20,52],r:45,m:"G\xFClhane Park\u0131\u2019na u\xE7"},{t:"ara",p:t,r:22,sn:3,m:"Sinyal"}]}},{id:"gece",ad:"Gece Bo\u011Faz\u0131",alt:"Gece \u0131\u015F\u0131klar\u0131nda k\xF6pr\xFCn\xFCn alt\u0131ndan ge\xE7",sure:200,gece:1,adim:()=>[{t:"git",p:[2360,940,30],r:45,m:"K\u0131z Kulesi\u2019ne u\xE7"},{t:"git",p:[4330,3560,24],r:45,m:"K\xF6pr\xFCye yakla\u015F, al\xE7al"},{t:"git",p:[4989,3715,30],r:30,m:"K\xF6pr\xFCn\xFCn alt\u0131ndan ge\xE7"},{t:"in",pad:"ortakoy",m:"Ortak\xF6y pistine in"}]}],Vo=class{constructor(t){this.app=t;let e=t.game.s;e.gorev||(e.gorev={}),this.cur=null;let n=new sn,i=new Hn({color:9067060}),r=new Nt(new Cn(.42,.3,.42),i),a=new Nt(new Cn(.44,.05,.1),new Hn({color:12728874}));a.position.y=.15;let o=new Nt(new Cn(.012,.75,.012),new Hn({color:3159612}));o.position.y=-.42,r.position.y=-.92,a.position.y=-.76,n.add(o,r,a),n.position.y=-.05,n.visible=!1,t.drone.g.add(n),this.box=n,this.sw=[0,0,0,0];let l=this.kid=new sn,c=(d,u,h)=>{let f=new Nt(d,new Hn({color:u}));return f.position.y=h,l.add(f),f};c(new Gi(.16,.34,.8,10),13115420,.75),c(new Mi(.17,12,8),14266515,1.28),c(new Mi(.19,12,8,0,7,0,1.5),13115420,1.33),this.arm=c(new Cn(.09,.6,.09),13115420,1.35),this.arm.position.x=.28,l.scale.setScalar(1.25),l.visible=!1,t.scene.add(l)}start(t){let{app:e}=this,n=Ec.find(i=>i.id===t);e.game.race&&e.game.stopRace(),this.stop(),n.gece&&e.set.time!=="night"&&e.setOpt("time","night"),this.cur={M:n,i:-1,t:0,st:n.adim(e),h0:e.sim.hull},this.next()}stop(){this.cur=null,this.box.visible=this.kid.visible=!1,this.target=null,this.app.ui.mission(null)}next(){let t=this.cur;t.i++,t.hold=0;let e=t.st[t.i];if(!e)return this.done();if(this.box.visible=!!e.yuk,this.target=null,t.i&&this.app.audio.chime(t.i),e.t==="git"&&(this.target=new L(e.p[0],Math.max(e.p[2],Pe(e.p[0],e.p[1])+10),-e.p[1])),e.t==="in"){let n=e.p=this.app.sim.pads.find(i=>i.id===e.pad)||this.app.sim.home;this.target=new L(n.x,n.y+1,-n.n)}if(e.t==="foto"){let n=bc(e.id);this.target=new L(n.x,n.h,-n.n)}e.t==="ara"&&(this.kid.position.set(e.p[0],Fn(...e.p),-e.p[1]),this.kid.visible=!0),this.app.ui.toast(e.t==="ara"?"Sinyal g\xFC\xE7lenen y\xF6ne u\xE7":e.m,"gorev")}photo(t){var n;let e=(n=this.cur)==null?void 0:n.st[this.cur.i];(e==null?void 0:e.t)==="foto"&&(t==null?void 0:t.id)===e.id&&this.next()}update(t,e,n){if(this.box.visible){let c=this.sw;for(let[d,u]of[[0,n.tilt.x],[1,n.tilt.y]])c[d+2]+=(-(c[d]+u*1.5)*9-c[d+2]*1.1)*t,c[d]+=c[d+2]*t;this.box.rotation.set(c[0],0,c[1])}let i=this.cur;if(!i)return;i.t+=t;let r=i.st[i.i],a=-n.p.z,o="",l=!1;if(r.t==="yuksel"){let c=n.p.y-Math.max(0,Fn(n.p.x,a));if(o=`${Math.round(c)} m`,c>r.y)return this.next()}if(r.t==="git"){let c=this.target.distanceTo(n.p);if(l=c<r.r,o=Ho(c),l&&!r.sn)return this.next()}if(r.t==="in"){let c=Math.hypot(r.p.x-n.p.x,r.p.n-a);if(o=Ho(c),n.landed&&c<4.5)return this.next()}if(r.t==="foto"&&(o=Ho(this.target.distanceTo(n.p))),r.t==="izle"){this.target=new L(r.b.x,14,-r.b.n);let c=this.target.distanceTo(n.p);l=c<r.r,o=Ho(c)}if(r.t==="ara"){this.arm.rotation.z=Math.sin(e*7)*.6;let c=Math.hypot(r.p[0]-n.p.x,r.p[1]-a);l=c<r.r;let d=Math.max(3,Math.round(100*Math.exp(-c/95)));o=`%${l?100:d}`,this.bt=(this.bt||0)-t,this.bt<=0&&(this.bt=.16+(1-d/100)*1.5,this.app.audio.beep(1,.04))}if(r.sn&&(i.hold=l?i.hold+t:Math.max(0,i.hold-t*.5),l&&(o=`${Math.max(0,r.sn-i.hold).toFixed(0)} sn`),i.hold>=r.sn))return this.next();this.app.ui.mission(i,r.m,o,i.i,i.st.length)}done(){let t=this.cur,e=this.app.game,n=this.app.sim.hull,i=1+(t.t<=t.M.sure?1:0)+(n>=Math.min(95,t.h0-1)?1:0);e.s.gorev[t.M.id]=Math.max(e.s.gorev[t.M.id]||0,i),e.save(),this.stop(),this.app.audio.chime(6),this.app.ui.result(t.M.ad,i,t.t,t.M.sure)}},Ho=s=>s<950?`${Math.round(s)} m`:`${(s/1e3).toFixed(1).replace(".",",")} km`;var rt=s=>document.getElementById(s),Zn=(s,t=0)=>s.toLocaleString("tr-TR",{minimumFractionDigits:t,maximumFractionDigits:t}),wc=s=>s<950?`${Math.round(s/10)*10} m`:`${Zn(s/1e3,1)} km`,bx=["K","KD","D","GD","G","GB","B","KB"],Go=class{constructor(t){this.app=t,this.mapV={x:700,n:300,s:0};let e=(n,i)=>rt(n).addEventListener("click",i);e("go",()=>t.begin()),e("goMap",()=>{t.begin(),this.open("map")}),e("mini",()=>this.open("map")),e("bMenu",()=>this.open("menu")),e("bCam",()=>t.nextCam()),e("bTime",()=>t.nextTime()),e("bHome",()=>t.goHome()),e("goFilm",()=>t.cine.start()),e("mX",()=>t.mis.stop()),e("resX",()=>{rt("result").hidden=!0}),e("bShot",()=>t.photo()),e("bFast",()=>t.toggleFast()),e("autoX",()=>t.cancelAuto()),e("rX",()=>t.game.stopRace()),document.querySelectorAll("[data-close]").forEach(n=>n.addEventListener("click",()=>this.close())),rt("tabs").addEventListener("click",n=>{let i=n.target.dataset.t;i&&this.tab(i)}),rt("menuB").addEventListener("click",n=>this.menuClick(n)),e("polX",()=>this.pol(null)),e("polSave",()=>t.savePhoto()),this.mapInput(),addEventListener("resize",()=>{rt("map").hidden||this.drawMap()})}load(t,e){rt("loadB").style.transform=`scaleX(${Math.max(.02,t)})`,e&&(rt("loadT").textContent=e),t>=1&&(rt("load").hidden=!0,rt("start").hidden=!1)}fail(t){rt("load").hidden=!1,rt("loadB").style.transform="scaleX(0)",rt("loadT").textContent=t}open(t){if(this.close(!0),rt(t).hidden=!1,document.body.classList.add("sheeted"),this.app.paused=!0,t==="map"){let e=this.app.drone.p;this.mapV={x:e.x,n:-e.z,s:0},this.list(),requestAnimationFrame(()=>this.drawMap())}else this.tab(this.cur||"gorev")}close(t){rt("map").hidden=rt("menu").hidden=!0,document.body.classList.remove("sheeted"),t||(this.app.paused=!1)}get sheet(){return!rt("map").hidden||!rt("menu").hidden}tele(t,e,n,i){rt("pName").textContent=i;let r=Math.round((-n*180/Math.PI%360+360)%360);rt("pTele").textContent=`${Math.round(t.y)} m \xB7 ${Math.round(e*3.6)} km/sa \xB7 ${bx[Math.round(r/45)%8]}`}auto(t,e){rt("auto").hidden=!t,t&&(rt("autoT").textContent=`${t.meta||"\u0130\u015Faretli nokta"} \xB7 ${wc(e)}`)}toast(t,e=""){let n=rt("toast");n.textContent=t,n.className="on "+e,clearTimeout(this.tt),this.tt=setTimeout(()=>{n.className=e},2200)}card(t,e){rt("cT").textContent=t.ad,rt("cP").textContent=t.bilgi,rt("card").hidden=!1,clearTimeout(this.ct),this.ct=setTimeout(()=>{rt("card").hidden=!0},e?10500:6500)}progress(){!rt("menu").hidden&&this.cur==="defter"&&this.tab("defter")}race(t){rt("raceBar").hidden=!t,rt("arrow").hidden=!t,rt("card").hidden=!0}raceTick(t,e){rt("rT").textContent=Zn(t.t,1),rt("rN").textContent=`Halka ${t.i+1}/${t.c.p.length} \xB7 ${wc(e)}`}raceEnd(t,e,n,i){this.toast(n?`${t.ad}: ${Zn(e,1)} sn, yeni rekor`:`${t.ad}: ${Zn(e,1)} sn (rekor ${Zn(i,1)})`)}arrow(t){let e=rt("arrow");if(t==null){e.style.opacity=0;return}e.style.opacity=1,e.style.transform=`rotate(${t}rad)`}flash(){let t=rt("flash");t.style.transition="none",t.style.opacity=.9,requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.transition="opacity .5s",t.style.opacity=0}))}pol(t){rt("polaroid").hidden=!t,t?(rt("polI").src=t.src,rt("polT").textContent=t.t,rt("polS").textContent=t.s,rt("polSave").hidden=!window.Android&&self!==top):this.app.photoClosed()}sim(t,e,n){let i=Math.round(t.bat),r=rt("pSim");r.hidden=!t.on,rt("batB").style.width=i+"%",rt("batB").className=i<25?"az":"",rt("batT").textContent=`%${i}`;let a=t.w.length();rt("windA").style.transform=`rotate(${Math.atan2(t.w.x,-t.w.z)+e.yaw}rad)`,rt("windT").textContent=`${Zn(a,0)} m/s`,rt("hullT").textContent=t.hull<99?`G\xF6vde %${Math.round(t.hull)}`:"",rt("osd").hidden=!n,n&&(rt("hz").style.transform=`rotate(${e.tilt.y*.55}rad)`,rt("osdL").textContent=`${Zn(Math.hypot(e.v.x,e.v.z)*3.6,0)} km/sa`,rt("osdR").textContent=`${Zn(Math.max(0,e.p.y-Math.max(0,this.gnd(e))),0)} m`)}gnd(t){return Fn(t.p.x,-t.p.z)}caption(t){let e=rt("cap");e.textContent=t,e.classList.remove("in"),e.offsetWidth,e.classList.add("in")}mission(t,e,n,i,r){rt("misBar").hidden=!t,rt("arrow").hidden=!t&&!this.app.game.race,t&&(rt("card").hidden=!0,rt("mT").textContent=e,rt("mE").textContent=n,rt("mN").textContent=`${i+1}/${r}`)}result(t,e,n,i){rt("card").hidden=!0,rt("resT").textContent=t,rt("resY").innerHTML=[1,2,3].map(r=>`<i class="${r<=e?"on":""}"></i>`).join(""),rt("resS").textContent=`${Zn(n,0)} saniye. ${n<=i?"S\xFCre y\u0131ld\u0131z\u0131 al\u0131nd\u0131":`S\xFCre y\u0131ld\u0131z\u0131 i\xE7in ${i} saniyenin alt\u0131nda bitir`}.`,rt("result").hidden=!1}labels(t,e,n,i){rt("bFast").textContent=n,n=i===2,rt("camL").textContent=t,rt("timeL").textContent=e,rt("bFast").setAttribute("aria-pressed",n)}tab(t){this.cur=t,document.querySelectorAll("#tabs button").forEach(r=>r.classList.toggle("on",r.dataset.t===t)),rt("menuH").textContent={gorev:"G\xF6revler",defter:"Gezi defteri",parkur:"Halka parkuru",ayar:"Ayarlar",nasil:"Nas\u0131l oynan\u0131r"}[t];let e=this.app.game,n=this.app.set,i=rt("menuB");if(t==="gorev"&&(i.innerHTML=Ec.map(r=>{var o;let a=((o=e.s.gorev)==null?void 0:o[r.id])||0;return`<div class="crs"><div><b>${r.ad}</b><span>${r.alt}. Hedef s\xFCre ${r.sure} sn</span></div><em class="yld" aria-label="${a} y\u0131ld\u0131z">${[1,2,3].map(l=>`<i class="${l<=a?"on":""}"></i>`).join("")}</em><button class="pri" data-mis="${r.id}">Ba\u015Fla</button></div>`}).join("")+'<div class="crs"><div><b>Sinema turu</b><span>Kamera \u015Fehri kendisi gezer. \xC7\u0131kmak i\xE7in ekrana dokun</span></div><button data-film="1" class="pri">\u0130zle</button></div>'),t==="defter"){let r=e.totals();i.innerHTML=`<p class="sum">${r.gez}/${r.yer} yer g\xF6r\xFCld\xFC, ${r.kr}/${r.krTop} kar kristali topland\u0131, ${r.foto}/${r.yer} yerin foto\u011Fraf\u0131 \xE7ekildi.</p>`+be.map(a=>{let o=e.count(a.id),l=e.s.foto[a.id];return`<div class="row"><b>${a.ad}</b><span class="${o===Ri?"ok":""}">Kristal ${o}/${Ri}</span><span class="${l?"ok":""}">${l?"Foto %"+l:"Foto yok"}</span><button class="go" data-go="${a.id}">U\xE7</button></div>`}).join("")}if(t==="parkur"&&(i.innerHTML='<p class="sum">K\u0131rm\u0131z\u0131 halkadan ge\xE7, s\u0131radaki halka yanar. S\xFCre ilk hareketinle ba\u015Flar.</p>'+zo.map(r=>`<div class="crs"><div><b>${r.ad}</b><span>${r.alt}, ${r.p.length} halka. ${e.s.sure[r.id]?"Rekorun "+Zn(e.s.sure[r.id],1)+" sn":"Hen\xFCz rekor yok"}</span></div><button class="pri" data-race="${r.id}">Ba\u015Fla</button></div>`).join("")),t==="ayar"){let r=(a,o,l)=>`<div class="set"><span>${o}</span><div class="seg">${l.map(([c,d])=>`<button data-k="${a}" data-v="${c}" class="${String(n[a])===String(c)?"on":""}">${d}</button>`).join("")}</div></div>`;i.innerHTML=r("time","G\xFCn\xFCn saati",[["day","G\xFCnd\xFCz"],["dusk","Ak\u015Fam"],["night","Gece"]])+r("sim","U\xE7u\u015F",[[!0,"Sim\xFClasyon"],[!1,"Serbest"]])+r("snow","Kar ya\u011F\u0131\u015F\u0131",[[.25,"Seyrek"],[.6,"Normal"],[1,"Lapa lapa"]])+r("sound","Ses",[[!0,"A\xE7\u0131k"],[!1,"Kapal\u0131"]])+r("swap","Kollar",[[!1,"Sol: hareket"],[!0,"Sa\u011F: hareket"]])+r("q","G\xF6r\xFCnt\xFC kalitesi",[["low","D\xFC\u015F\xFCk"],["mid","Orta"],["high","Y\xFCksek"]])+'<p class="cred">Sim\xFClasyonda pil, r\xFCzg\xE2r ve hasar vard\u0131r; Serbest u\xE7u\u015Fta yoktur. Kalite de\u011Fi\u015Fikli\u011Fi \u015Fehir yeniden kurulunca, birka\xE7 saniyede ge\xE7erli olur.</p>'}t==="nasil"&&(i.innerHTML='<dl class="how"><dt>Bir yere dokun</dt><dd>Drone engellerin \xFCzerinden a\u015Farak dokundu\u011Fun yere kendisi u\xE7ar. G\xF6ky\xFCz\xFCne dokunursan o y\xF6ne gider.</dd><dt>Sol kol</dt><dd>\u0130leri, geri ve yana u\xE7u\u015F.</dd><dt>Sa\u011F kol</dt><dd>Yukar\u0131 ve a\u015Fa\u011F\u0131 itince y\xFCksekli\u011Fi, yana itince y\xF6n\xFC de\u011Fi\u015Ftirir.</dd><dt>Ekran\u0131 s\xFCr\xFCkle</dt><dd>Drone o yana d\xF6ner, kamera yukar\u0131 ya da a\u015Fa\u011F\u0131 bakar. \u0130ki parmakla yak\u0131nla\u015F\u0131p uzakla\u015F\u0131rs\u0131n.</dd><dt>Kalk\u0131\u015F ve ini\u015F</dt><dd>Sa\u011F kolu yukar\u0131 itince kalkar, a\u015Fa\u011F\u0131 itip yava\u015F\xE7a al\xE7al\u0131nca iner. Ev d\xFC\u011Fmesi en yak\u0131n piste kendisi indirir. Pistte pil dolar, hasar onar\u0131l\u0131r.</dd><dt>U\xE7u\u015F modu</dt><dd>Sinema yava\u015F ve yumu\u015Fak, Normal dengeli, Spor h\u0131zl\u0131d\u0131r. H\u0131z ve r\xFCzg\xE2r pili daha \xE7abuk bitirir.</dd><dt>Harita</dt><dd>Listeden bir yer se\xE7 ya da haritada istedi\u011Fin noktaya dokun.</dd><dt>Kar kristalleri</dt><dd>Her tarihi yerin \xE7evresinde be\u015F tane var. \u0130\xE7inden ge\xE7ince toplan\u0131r.</dd></dl><p class="cred">Harita verisi \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131 ve Microsoft (ODbL), Overture Maps Foundation arac\u0131l\u0131\u011F\u0131yla. Y\xFCkseklik verisi: Mapzen/AWS Terrain Tiles. Bina y\xFCksekliklerinin \xE7o\u011Fu ve cepheler tahminidir.</p>'),i.scrollTop=0}menuClick(t){let e=t.target.dataset;if(e.go&&(this.close(),this.app.flyTo(e.go)),e.mis&&(this.close(),this.app.mis.start(e.mis)),e.film&&(this.close(),this.app.cine.start()),e.race&&(this.close(),this.app.game.startRace(e.race,this.app.drone)),e.k){let n=e.v;n=n==="true"?!0:n==="false"?!1:isNaN(+n)?n:+n,this.app.setOpt(e.k,n),this.tab("ayar")}}list(){let t=this.app.drone.p;rt("mapL").innerHTML=be.map(e=>`<button data-go="${e.id}">${e.ad}<small>${wc(Math.hypot(e.x-t.x,e.n+t.z))}</small></button>`).join(""),rt("mapL").onclick=e=>{let n=e.target.closest("button");n&&(this.close(),this.app.flyTo(n.dataset.go))}}buildMap(){let t=q.far.image,e=t.width,n=t.height,i=this.mapI=document.createElement("canvas");i.width=e,i.height=n;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0);let a=r.getImageData(0,0,e,n),o=a.data;for(let l=0;l<n;l++)for(let c=0;c<e;c++){let d=(l*e+c)*4,u=(q.sd[Math.min(q.chh-1,l)*q.cw+Math.min(q.cw-1,c)]-128)/6,h,f,p;if(u<=0){let x=Math.min(1,-u/20);h=62-26*x,f=122-42*x,p=146-40*x}else{let x=o[d],g=o[d+1],m=.74+.26*o[d+2]/255;if(h=228,f=235,p=240,g<110&&(h=190,f=214,p=200),x>85){let b=Math.min(1,(x-85)/110);h+=(150-h)*b,f+=(163-f)*b,p+=(174-p)*b}h*=m,f*=m,p*=m}o[d]=h,o[d+1]=f,o[d+2]=p,o[d+3]=255}r.putImageData(a,0,0)}img(t,e){return[(t-q.X0)/4,(q.N1-e)/4]}mini(t,e,n){if(!this.mapI)return;let i=rt("miniC"),r=i.getContext("2d"),a=264,o=.62;r.save(),r.fillStyle="#24506a",r.fillRect(0,0,a,a),r.translate(a/2,a/2),r.rotate(e),r.scale(o,o);let[l,c]=this.img(t.x,-t.z);r.drawImage(this.mapI,-l,-c);let d=(u,h)=>{let f=this.img(u,h);return[f[0]-l,f[1]-c]};if(n){let u=d(n.x,-n.z);r.strokeStyle="#e0523f",r.lineWidth=5,r.beginPath(),r.moveTo(0,0),r.lineTo(...u),r.stroke()}for(let u of be){let[h,f]=d(u.x,u.n);Math.hypot(h,f)>260||(r.fillStyle=this.app.game.s.gez[u.id]?"#1c7f8f":"#c23a2a",r.beginPath(),r.arc(h,f,9,0,7),r.fill(),r.lineWidth=3,r.strokeStyle="#fff",r.stroke())}r.restore(),r.fillStyle="#0e2030",r.strokeStyle="#fff",r.lineWidth=4,r.beginPath(),r.moveTo(a/2,a/2-19),r.lineTo(a/2+13,a/2+14),r.lineTo(a/2,a/2+6),r.lineTo(a/2-13,a/2+14),r.closePath(),r.stroke(),r.fill()}mapInput(){let t=rt("mapC"),e=new Map,n=0,i=0,r=()=>this.mapV;t.addEventListener("pointerdown",o=>{if(t.setPointerCapture(o.pointerId),e.set(o.pointerId,[o.clientX,o.clientY]),e.size===1)n=0;else{n=99;let[l,c]=[...e.values()];i=Math.hypot(l[0]-c[0],l[1]-c[1])}}),t.addEventListener("pointermove",o=>{let l=e.get(o.pointerId);if(!l)return;let c=o.clientX-l[0],d=o.clientY-l[1];if(l[0]=o.clientX,l[1]=o.clientY,e.size===1)n+=Math.abs(c)+Math.abs(d),n>8&&(r().x-=c/r().s,r().n+=d/r().s);else{let[u,h]=[...e.values()],f=Math.hypot(u[0]-h[0],u[1]-h[1]);this.zoomMap(f/i),i=f}this.drawMap()});let a=o=>{if(e.delete(o.pointerId)&&n<9&&o.type==="pointerup"){let l=t.getBoundingClientRect(),c=r().x+(o.clientX-l.left-l.width/2)/r().s,d=r().n-(o.clientY-l.top-l.height/2)/r().s,u=null,h=24/r().s;for(let f of be){let p=Math.hypot(f.x-c,f.n-d);p<h&&(h=p,u=f)}this.close(),u?this.app.flyTo(u.id):this.app.flyPoint(c,d)}};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("wheel",o=>{o.preventDefault(),this.zoomMap(Math.exp(-o.deltaY*.0015)),this.drawMap()},{passive:!1})}zoomMap(t){this.mapV.s=Math.min(1.6,Math.max(this.minS,this.mapV.s*t))}drawMap(){let t=rt("mapC"),e=t.getBoundingClientRect(),n=Math.min(devicePixelRatio||1,2),i=this.mapV;if(!e.width)return;t.width=e.width*n,t.height=e.height*n,this.minS=Math.max(e.width/8e3,e.height/6900),i.s||(i.s=Math.max(this.minS,Math.min(e.width,e.height)/2600)),i.x=Math.min(Math.max(i.x,q.X0+350+e.width/2/i.s),q.X1-350-e.width/2/i.s),i.n=Math.min(Math.max(i.n,q.N0+300+e.height/2/i.s),q.N1-300-e.height/2/i.s);let r=t.getContext("2d");r.scale(n,n),r.imageSmoothingQuality="high";let a=(p,x)=>[e.width/2+(p-i.x)*i.s,e.height/2-(x-i.n)*i.s],[o,l]=a(q.X0,q.N1);r.drawImage(this.mapI,o,l,(q.X1-q.X0)*i.s,(q.N1-q.N0)*i.s);let c=this.app.drone,d=c.auto;d&&(r.strokeStyle="#e0523f",r.lineWidth=3,r.setLineDash([8,6]),r.beginPath(),r.moveTo(...a(c.p.x,-c.p.z)),r.lineTo(...a(d.x,-d.z)),r.stroke(),r.setLineDash([])),r.font="700 14px Saira,sans-serif",r.textBaseline="middle";let u=[];for(let p of[...be].sort((x,g)=>g.r-x.r)){let[x,g]=a(p.x,p.n);if(x<-90||g<-20||x>e.width+90||g>e.height+20)continue;r.fillStyle=this.app.game.s.gez[p.id]?"#1c7f8f":"#c23a2a",r.strokeStyle="#fff",r.lineWidth=2.5,r.beginPath(),r.arc(x,g,7.5,0,7),r.fill(),r.stroke();let m=r.measureText(p.ad).width,b=null;for(let[v,_]of[[12,0],[-m-12,0],[-m/2,-18],[-m/2,18]]){let E=[x+v-2,g+_-9,m+4,18];if(E[0]>2&&E[0]+E[2]<e.width-2&&!u.some(w=>E[0]<w[0]+w[2]&&E[0]+E[2]>w[0]&&E[1]<w[1]+w[3]&&E[1]+E[3]>w[1])){b=E;break}}u.push([x-9,g-9,18,18]),b&&(u.push(b),r.lineWidth=4,r.strokeStyle="rgba(243,248,251,.92)",r.lineJoin="round",r.strokeText(p.ad,b[0]+2,b[1]+9),r.fillStyle="#0e2030",r.fillText(p.ad,b[0]+2,b[1]+9))}let[h,f]=a(c.p.x,-c.p.z);r.save(),r.translate(h,f),r.rotate(-c.yaw),r.fillStyle="#0e2030",r.strokeStyle="#fff",r.lineWidth=3,r.beginPath(),r.moveTo(0,-14),r.lineTo(10,11),r.lineTo(0,5),r.lineTo(-10,11),r.closePath(),r.stroke(),r.fill(),r.restore()}};var Ex="varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,0.,1.);}",Lr=(s,t)=>new Gt({vertexShader:Ex,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1}),Bs=430,Wo=class{constructor(t,e,n){if(this.r=t,this.q=e,this.on=!!e.post,this.ao=!!e.ao,this.v2=new Et,this.cam2=new Yi(-1,1,1,-1,0,1),this.quad=new Nt(new an(2,2)),this.quad.frustumCulled=!1,this.qs=new Vi,this.qs.add(this.quad),e.shadow){let o=e.shadow,l=new yi(o,o,In);l.compareFunction=Er,l.minFilter=l.magFilter=Ne,this.sh=new Ze(o,o,{depthTexture:l,generateMipmaps:!1}),this.sc=new Yi(-Bs,Bs,Bs,-Bs,10,2400),this.sn=o,this.sf=new L(1e9,0,0),this.ss=new L,this.dm=new Gt({side:de,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:4,vertexShader:`void main(){ vec4 w=vec4(position,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
gl_Position=projectionMatrix*viewMatrix*modelMatrix*w; }`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),this.tm=new Gt({side:de,colorWrite:!1,uniforms:{uTwig:{value:n}},vertexShader:`varying vec2 vT; void main(){vT=uv; vec4 w=vec4(position,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:"uniform sampler2D uTwig; varying vec2 vT; void main(){ if(vT.x>-.5&&texture2D(uTwig,vT).a<.35) discard; gl_FragColor=vec4(1.); }"}),Ct.uShadow.value=l}if(e.refl&&(this.rc=new De,this.rt=new Ze(4,4,{generateMipmaps:!1}),Ct.uRefl.value=this.rt.texture),!this.on)return;let i=o=>new Ze(4,4,{depthBuffer:!1,generateMipmaps:!1,...o});this.main=i({depthBuffer:!0,samples:e.msaa,depthTexture:new yi(4,4,In)}),this.b=[i(),i(),i(),i()],this.aoT=[i(),i()];let r="uniform sampler2D t; uniform vec2 px; varying vec2 u; ";this.mB=Lr(r+"uniform float night; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.)*px; c+=texture2D(t,u+o).rgb; } c*=.25; float l=max(c.r,max(c.g,c.b)); float s=l-min(c.r,min(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.93-s*.45-night*.24,1.06-s*.35-night*.20,l),1.); }",{night:Ct.uNight,t:{value:null},px:{value:new Et}}),this.mG=Lr(r+"void main(){ vec3 c=texture2D(t,u).rgb*.227; c+=(texture2D(t,u+px*1.385).rgb+texture2D(t,u-px*1.385).rgb)*.316; c+=(texture2D(t,u+px*3.231).rgb+texture2D(t,u-px*3.231).rgb)*.0703; gl_FragColor=vec4(c,1.); }",{t:{value:null},px:{value:new Et}});let a="uniform sampler2D dT; uniform vec2 nf; float zv(vec2 p){ float z=texture2D(dT,p).r; return nf.x*nf.y/(nf.y-z*(nf.y-nf.x)); }";this.mA=Lr(`precision highp float; ${a} uniform vec2 tn,px; varying vec2 u;
vec3 P(vec2 p){ float z=zv(p); return vec3((p*2.-1.)*tn*z,-z); }
void main(){ vec3 p=P(u); float z=-p.z; if(z>900.){ gl_FragColor=vec4(1.); return; }
  vec3 a=P(u+vec2(px.x,0.))-p, a2=p-P(u-vec2(px.x,0.)), b=P(u+vec2(0.,px.y))-p, b2=p-P(u-vec2(0.,px.y));
  vec3 n=normalize(cross(abs(a.z)<abs(a2.z)?a:a2,abs(b.z)<abs(b2.z)?b:b2));
  float R=clamp(z*.05,.5,5.), rs=R/(z*tn.y)*.5; float ph=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283, o=0.;
  for(int i=0;i<10;i++){ float k=(float(i)+.5)/10., g=ph+float(i)*2.4; vec3 v=P(u+vec2(cos(g)*tn.y/tn.x,sin(g))*rs*sqrt(k))-p; float l=length(v); o+=max(dot(v,n)/max(l,.001)-.12,0.)*(1.-smoothstep(R*.6,R*1.6,l)); }
  float ao=1.-o/10.*1.9; gl_FragColor=vec4(mix(clamp(ao,.25,1.),1.,smoothstep(350.,900.,z))); }`,{dT:{value:this.main.depthTexture},nf:{value:new Et},tn:{value:new Et},px:{value:new Et}}),this.mAb=Lr(r+"void main(){ float c=0.; for(int x=0;x<4;x++) for(int y=0;y<4;y++) c+=texture2D(t,u+(vec2(float(x),float(y))-1.5)*px).r; gl_FragColor=vec4(c/16.); }",{t:{value:null},px:{value:new Et}}),this.mC=Lr(`uniform sampler2D t,b0,b1,aT; uniform float ao,night,asp,lens,tm; varying vec2 u;
float h(vec2 p){ p=fract(p*vec2(.1031,.1130)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
void main(){ vec2 p=u; float wet=0.;
  if(lens>0.){ for(int k=0;k<2;k++){ float s=k==0?5.:9.; vec2 g=vec2(u.x*asp,u.y)*s, c=floor(g); float r=h(c+float(k)*17.), l=fract(tm*.05+r); if(r>.62){ vec2 o=fract(g)-.5-(vec2(h(c+3.),h(c+5.))-.5)*.5; float R=.05+.13*h(c+9.), d=length(o); float m=smoothstep(R,R*.55,d)*smoothstep(0.,.06,l)*(1.-smoothstep(.55,1.,l))*lens; p-=o*m*.22; wet+=m; } } }
  vec3 c=texture2D(t,p).rgb; if(ao>0.) c*=mix(1.,texture2D(aT,p).r,ao);
  vec3 bl=texture2D(b0,p).rgb*.55+texture2D(b1,p).rgb*.75; c+=bl*mix(.24,1.05,night)*(1.-c*.6);
  c=pow(c*1.04,vec3(.94)); c=mix(c,c*c*(3.-2.*c),.36); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.20); c*=mix(vec3(.965,.99,1.05),vec3(1.035,1.,.955),smoothstep(.15,.85,l));
  vec2 v=(u-.5)*vec2(1.,.9); c*=1.-dot(v,v)*.55; c+=wet*.03; c+=(h(gl_FragCoord.xy+fract(tm)*61.)-.5)*.014; gl_FragColor=vec4(c,1.); }`,{t:{value:this.main.texture},b0:{value:this.b[1].texture},b1:{value:this.b[3].texture},aT:{value:this.aoT[1].texture},ao:{value:0},night:Ct.uNight,asp:{value:1},lens:{value:0},tm:Ct.uTime})}size(){this.r.getDrawingBufferSize(this.v2);let t=this.v2.x,e=this.v2.y;if(t===this.w&&e===this.h)return;this.w=t,this.h=e;let n=i=>[Math.max(2,t/i|0),Math.max(2,e/i|0)];if(this.rt&&this.rt.setSize(...n(this.q.refl)),!!this.main){this.main.setSize(t,e),this.b[0].setSize(...n(4)),this.b[1].setSize(...n(4)),this.b[2].setSize(...n(12)),this.b[3].setSize(...n(12));for(let i of this.aoT)i.setSize(...n(2));this.mC.uniforms.asp.value=t/e}}blit(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.cam2)}shadow(t,e,n){if(!this.sh)return;let i=Ct.uSun.value;if(Math.hypot(e.x-this.sf.x,e.z-this.sf.z)<45&&i.distanceToSquared(this.ss)<2e-5&&!this.dirty)return;this.dirty=!1;let r=this.sc;this.sf.copy(e),this.ss.copy(i);let a=2*Bs/this.sn;r.position.copy(i).multiplyScalar(1100).add(e),r.up.set(0,1,0),r.lookAt(e),r.updateMatrixWorld();let o=new L(0,0,0).applyMatrix4(r.matrixWorldInverse.copy(r.matrixWorld).invert()),l=o.x-Math.round(o.x/a)*a,c=o.y-Math.round(o.y/a)*a;r.position.add(new L(l,c,0).applyQuaternion(r.quaternion)),r.updateMatrixWorld();let d=this.r,u=d.autoClear;d.setRenderTarget(this.sh),d.autoClear=!1,d.clear(),r.layers.set(1),t.overrideMaterial=this.dm,d.render(t,r),r.layers.set(2),t.overrideMaterial=this.tm,d.render(t,r),t.overrideMaterial=null,d.autoClear=u,d.setRenderTarget(null),Ct.uShM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse),Ct.uShC.value.set(e.x,e.z,Bs*.72,1/this.sn)}reflect(t,e){if(!this.rt)return;let n=e.position,i=n.y<320;if(i){let u=1e9;for(let h=0;h<8;h++)for(let f of[0,250,600])u=Math.min(u,Un(n.x+Math.cos(h*.785)*f,-n.z+Math.sin(h*.785)*f));i=u<2}if(Ct.uReflK.value=i?1:0,!i)return;let r=this.rc,a=new L(0,0,-1).applyQuaternion(e.quaternion),o=new L(0,1,0).applyQuaternion(e.quaternion);r.position.set(n.x,-n.y,n.z),r.up.set(o.x,-o.y,o.z),r.lookAt(n.x+a.x,-n.y-a.y,n.z+a.z),r.updateMatrixWorld(),r.projectionMatrix.copy(e.projectionMatrix),r.projectionMatrixInverse.copy(e.projectionMatrixInverse),r.layers.set(3),Ct.uReM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse.copy(r.matrixWorld).invert());let l=q.chunks.map(u=>{let h=u.geometry.boundingSphere,f=[u.visible,u.geometry.drawRange.count];return u.visible=u.visible&&h.center.distanceTo(n)-h.radius<2600,u.geometry.setDrawRange(0,Math.min(f[1],u.userData.mid)),f}),c=this.r,d=c.getClearAlpha();c.setRenderTarget(this.rt),c.setClearAlpha(0),c.clear(),c.render(t,r),c.setClearAlpha(d),c.setRenderTarget(null),q.chunks.forEach((u,h)=>{u.visible=l[h][0],u.geometry.setDrawRange(0,l[h][1])})}render(t,e,n,i=0){this.size(),this.shadow(t,n),this.reflect(t,e);let r=this.r;if(!this.on){r.setRenderTarget(null),r.render(t,e);return}r.setRenderTarget(this.main),r.render(t,e);let{w:a,h:o}=this,l=this.mC.uniforms;if(this.ao){let h=this.mA.uniforms,f=Math.tan(e.fov*Math.PI/360);h.nf.value.set(e.near,e.far),h.tn.value.set(f*e.aspect,f),h.px.value.set(1/a,1/o),this.blit(this.mA,this.aoT[0]),this.mAb.uniforms.t.value=this.aoT[0].texture,this.mAb.uniforms.px.value.set(2/a,2/o),this.blit(this.mAb,this.aoT[1])}l.ao.value=this.ao?.9:0,this.mB.uniforms.t.value=this.main.texture,this.mB.uniforms.px.value.set(1/a,1/o),this.blit(this.mB,this.b[0]);let c=(h,f,p,x)=>{this.mG.uniforms.t.value=h.texture,this.mG.uniforms.px.value.set(p,x),this.blit(this.mG,f)},d=this.b;c(d[0],d[2],12/a,0),c(d[2],d[3],0,12/o),c(d[3],d[2],18/a,0),c(d[2],d[3],0,18/o);let u=this.b0x||(this.b0x=new Ze(4,4,{depthBuffer:!1}));(u.width!==d[0].width||u.height!==d[0].height)&&u.setSize(d[0].width,d[0].height),c(d[0],u,4/a,0),c(u,d[1],0,4/o),l.lens.value=i,this.blit(this.mC,null)}};var Tc=[{ad:"Sinema",k:.42},{ad:"Normal",k:1},{ad:"Spor",k:2.6}],wx=[["meydan","Sultanahmet Meydan\u0131",20,-690,130],["eminonu","Emin\xF6n\xFC",-170,640,180],["universite","Beyaz\u0131t Meydan\u0131",-872,-150,130],["topkapi","Topkap\u0131 Saray\u0131",700,-80,170],["suleymaniye","S\xFCleymaniye",-860,560,200],["galata","Galata",-20,1450,200],["kizkulesi","K\u0131z Kulesi",2445,1010,60],["ortakoy","Ortak\xF6y",4353,3921,160]];function Tx(s,t,e){let n=ye(s,t);if(Un(s,t)<e*.6)return!1;for(let i=0;i<12;i++)for(let r of[.5,1]){let a=i*.5236,o=s+Math.cos(a)*e*r,l=t+Math.sin(a)*e*r;if(Math.abs(Pe(o,l)-n)>1.1)return!1}return!0}var Xo=class{constructor(t,e){this.app=e,this.bat=100,this.hull=100,this.w=new L,this.on=e.set.sim!==!1,this.warn=0,this.pads=[];for(let[c,d,u,h,f]of wx){let p=null;for(let x of[11,7,4]){for(let g=0;g<=f&&!p;g+=6)for(let m=0;m<16&&!p;m++){let b=m*.3927+g,v=u+Math.cos(b)*g,_=h+Math.sin(b)*g;Tx(v,_,x)&&(p=[v,_])}if(p)break}if(c==="kizkulesi"){let x=8;for(;x<90&&[-5,0,5].some(g=>Pe(u-x,h+g)>.6||Un(u-x,h+g)>-1);)x+=2;this.pads.push({id:c,ad:d,x:u-x-4,n:h,y:2.1,deniz:1})}else p&&this.pads.push({id:c,ad:d,x:p[0],n:p[1],y:ye(...p)+.3})}let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d");i.fillStyle="#26313b",i.fillRect(0,0,256,256),i.strokeStyle="#f2b134",i.lineWidth=12,i.beginPath(),i.arc(128,128,108,0,7),i.stroke(),i.setLineDash([16,12]),i.lineWidth=5,i.beginPath(),i.arc(128,128,84,0,7),i.stroke(),i.fillStyle="#f5f7f9";for(let c of[[84,74,22,108],[150,74,22,108],[84,117,88,22]])i.fillRect(...c);let r=new rn(n);r.anisotropy=4;let a=new Gt({uniforms:{...Ct,t:{value:r}},vertexShader:"varying vec2 u; varying vec3 vW; void main(){u=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 u; varying vec3 vW; uniform sampler2D t; ${Ie} void main(){ vec3 a=lin(texture2D(t,u).rgb); float s=smoothstep(.60,.74,texture2D(uNoise,vW.xz*.21).g*.7+texture2D(uNoise,vW.xz*.9).b*.35)*uSnowAmt*.8; vec3 c=mix(a,vec3(.8,.85,.9),s)*lightAt(vec3(0.,1.,0.),vW)+a*uNight*.5; gl_FragColor=vec4(toScreen(fogged(c,vW)),1.); }`}),o=new _e(900).frame(0,0,0,1);for(let c of this.pads){o.frus(c.x,c.n,c.y-(c.deniz?3.4:1.6),c.y-.02,3.5,3.4,28,C.PLAIN,[92,98,104]);for(let u=0;u<6;u++){let h=u*1.047;o.frus(c.x+Math.cos(h)*3.25,c.n+Math.sin(h)*3.25,c.y-.02,c.y+.14,.1,.08,6,C.PLAIN,[255,196,70],{cap:1})}let d=new Nt(new ur(3.05,32).rotateX(-Math.PI/2),a);d.position.set(c.x,c.y,-c.n),t.add(d)}let l=o.mesh(Dn({noSnow:.9,emis:[.05,.05,.05]}));t.add(l),this.home=this.pads[0]}padAt(t,e){return this.pads.find(n=>Math.hypot(n.x-t,n.n-e)<3.6)}nearestPad(t,e){return this.pads.reduce((n,i)=>Math.hypot(n.x-t,n.n-e)<Math.hypot(i.x-t,i.n-e)?n:i)}update(t,e,n){let i=this.app.ui;if(!this.on)this.bat=this.hull=100,this.w.set(0,0,0),n.wind=null;else{let o=Math.sin(e*.21)*.5+Math.sin(e*.57+1)*.3+Math.sin(e*1.7+2)*.2,l=Math.max(0,n.p.y-Math.max(0,ye(n.p.x,-n.p.z))),c=(3.4+1.9*o)*(.55+Math.min(1.1,l/140)),d=.5+Math.sin(e*.031)*.5;this.w.set(Math.cos(d)*c,0,Math.sin(d)*-c),n.wind=this.w}let r=this.padAt(n.p.x,-n.p.z);if(n.landed){r&&(this.bat<100||this.hull<100?(this.bat=Math.min(100,this.bat+t*14),this.hull=Math.min(100,this.hull+t*14),this.chg=!0):this.chg&&(this.chg=!1,i.toast("Pil doldu, drone haz\u0131r"),this.app.audio.chime(6))),this.warn=this.bat<25?this.warn:0;return}if(!this.on)return;let a=Math.hypot(n.v.x-this.w.x,n.v.z-this.w.z);this.bat=Math.max(0,this.bat-t*(.085+a*a*26e-6+Math.max(0,n.v.y)*.006)),this.bat<25&&this.warn<1&&(this.warn=1,i.toast("Pil %25: inecek bir pist d\xFC\u015F\xFCn","uyari"),this.app.audio.beep(2)),this.bat<10&&this.warn<2&&(this.warn=2,!this.app.game.race&&!this.app.mis.cur?(this.app.landAt(this.nearestPad(n.p.x,-n.p.z)),i.toast("Pil %10: en yak\u0131n piste d\xF6n\xFCl\xFCyor","uyari")):i.toast("Pil %10: hemen in","uyari"),this.app.audio.beep(4)),this.bat<=0&&this.lost("Pil bitti"),this.hull<=0&&this.lost("Drone d\xFC\u015Ft\xFC")}hit(t){this.on&&(this.hull=Math.max(0,this.hull-Math.min(40,Math.max(0,t-4)*1.9)),this.hull>0&&this.hull<40&&this.app.ui.toast(`Pervaneler hasarl\u0131: %${Math.round(this.hull)}`,"uyari"))}lost(t){let{app:e}=this,n=this.nearestPad(e.drone.p.x,-e.drone.p.z);e.game.race&&e.game.stopRace(),e.mis.stop(),e.fade(()=>{this.bat=this.hull=100,this.warn=0,e.drone.park(n),e.sp=null,e.ui.toast(`${t}. Yedek drone ${n.ad} pistinde`,"uyari")}),this.bat=Math.max(this.bat,.5),this.hull=Math.max(this.hull,.5)}};var qo=[["sultanahmet",-2.3,.75,260,150,46,84,.8,"day",1],["ayasofya",-2.6,.8,210,150,100,62,.8,"day",0],["topkapi",-2.2,.7,330,190,60,70,.8,"day",1],["gulhane",-2.9,.5,210,120,70,48,.9,"day",0],["eminonu",.9,.8,330,220,30,60,.8,"dusk",1],["suleymaniye",.5,.8,270,180,120,60,.8,"dusk",0],["universite",-1.9,.7,230,140,40,76,.9,"dusk",1],["galata",-1.7,1.1,170,110,60,110,.8,"dusk",0],["kizkulesi",2.6,1,190,90,12,30,.9,"dusk",1],["ortakoy",-1,.7,170,110,12,26,1,"night",0],["kopru",-2.3,.5,900,620,40,95,.7,"night",1],["ayasofya",2.4,.7,260,170,90,60,.8,"night",0]],Yo=9,$o=class{constructor(t){this.app=t,this.on=!1}start(){let t=this.app;t.game.race&&t.game.stopRace(),t.mis.stop(),this.on=!0,this.i=-1,this.t=Yo,this.keep=t.set.time,this.pos=t.drone.p.clone(),this.kyaw=t.drone.yaw,this.first=1,document.body.classList.remove("title"),document.body.classList.add("cine"),t.audio.start()}stop(){if(!this.on)return;let t=this.app;this.on=!1,t.cEnd=performance.now(),document.body.classList.remove("cine"),t.time(this.keep),t.playing?(t.drone.p.copy(this.pos),t.drone.yaw=this.kyaw,t.drone.v.set(0,0,0),t.sp=null):t.begin()}update(t,e,n){if(this.t+=t,this.t>=Yo-.45&&!this.f&&(this.f=1,document.body.classList.add("kara")),this.t>=Yo){if(this.f=0,this.t=0,this.i++,this.i>=qo.length)return document.body.classList.remove("kara"),this.stop();let h=qo[this.i],f=this.p=be.find(p=>p.id===h[0]);this.app.time(h[8],!0),this.app.ui.caption(f.ad),this.lo=0;for(let p=0;p<=24;p++){let x=this.cam(p/24);this.lo=Math.max(this.lo,Pe(x.x,-x.z)+7-x.y)}this.app.dirty=!0,setTimeout(()=>document.body.classList.remove("kara"),60)}let i=qo[this.i],r=this.p,a=this.t/Yo,o=a+Math.sin(a*6.283)*-.03,l=this.app.drone;n.position.copy(this.cam(o)),this.lo>0&&(n.position.y+=this.lo);let c=(q.dem,0),d=new L(r.x,c+r.h*i[7]*.8,-r.n);n.up.set(0,1,0),n.lookAt(d),n.rotation.z=Math.sin(e*.5)*.008;let u=this.app.baseFov-10;if(Math.abs(n.fov-u)>.1&&(n.fov=u,n.updateProjectionMatrix()),i[9]){let h=d.clone().sub(n.position).normalize(),f=new L(-h.z,0,h.x).normalize(),p=n.position.clone().addScaledVector(h,9+a*9).addScaledVector(f,-4+a*7);p.y+=-1.2+Math.sin(e*.9)*.35+a*1.2,l.g.visible=!0,l.g.position.copy(p),l.g.rotation.set(-.16,Math.atan2(-h.x,-h.z)-.25+a*.3,-.1)}else l.g.visible=!1;l.p.copy(n.position),l.spin(t,1),l.g.scale.setScalar(1.15)}cam(t){let e=qo[this.i],n=this.p,i=e[1]+e[2]*t,r=e[3]+(e[4]-e[3])*t;return new L(n.x+Math.cos(i)*r,e[5]+(e[6]-e[5])*t,-(n.n+Math.sin(i)*r))}};var cd={low:{core:2048,aniso:1,tex:256,far:3400,lod1:650,lod2:1500,tree:750,snow:3600,cars:60,people:130,gulls:45,smoke:24,pr:1,low:1,shadow:1024},mid:{core:4096,aniso:4,tex:512,far:5200,lod1:1100,lod2:2300,tree:1300,snow:8e3,cars:130,people:300,gulls:72,smoke:50,pr:1.5,shadow:2048,post:1,ao:1,msaa:2,refl:3},high:{core:4096,aniso:8,tex:512,far:8e3,lod1:1900,lod2:3400,tree:2300,snow:12500,cars:200,people:480,gulls:90,smoke:80,pr:2,shadow:4096,post:1,ao:1,msaa:4,refl:2}},ud="istanbul-kar-ayar",Ax={time:"day",snow:.6,sound:!0,sim:!0,swap:!1,q:Rx()};function Rx(){let s=navigator.deviceMemory||4,t=navigator.hardwareConcurrency||4;return s<=3||t<=4&&s<4?"low":"mid"}var dd={};try{dd=JSON.parse(localStorage.getItem(ud))||{}}catch{}var Cx=["Takip","Pilot","Sinema"],Ac=[["day","G\xFCnd\xFCz"],["dusk","Ak\u015Fam"],["night","Gece"]],Zo=document.getElementById("gl"),Rc=class{constructor(){this.set={...Ax,...dd},cd[this.set.q]||(this.set.q="mid"),this.q=cd[this.set.q],this.playing=!1,this.paused=!1,this.cam=0,this.mode=1,this.dist=9.5,this.pitch=-.2,this.orb=0,this.t=0,this.ui=new Go(this),this.audio=new Bo,this.audio.set(this.set.sound)}async boot(){let t=this.ui,e=this.q,n;try{if(n=this.r=new Ao({canvas:Zo,antialias:!1,powerPreference:"high-performance",stencil:!1}),!n.capabilities.isWebGL2)throw 0}catch{t.fail("Bu cihazda 3B g\xF6r\xFCnt\xFC (WebGL 2) a\xE7\u0131lamad\u0131. Android System WebView g\xFCncellemesi gerekebilir.");return}n.outputColorSpace=Ge,n.info.autoReset=!0,this.capPR=Math.min(devicePixelRatio||1,e.pr),this.pr=this.capPR;let i=this.scene=new Vi,r=this.camera=new De(60,1,.35,15e3);r.rotation.order="YXZ",this.resize(),addEventListener("resize",()=>this.resize()),Zo.addEventListener("webglcontextlost",o=>{o.preventDefault(),location.reload()});let a=()=>new Promise(o=>setTimeout(o));t.load(.03,"\u015Eehir kuruluyor"),await a(),Ct.uNoise.value=zu(),Ct.uTex.value=ku(e.tex,Math.min(e.aniso,n.capabilities.getMaxAnisotropy())),Lo(this.set.time,!0),yc(this.set.snow),Mc(1),await Yu(e,o=>t.load(o,"Harita a\xE7\u0131l\u0131yor")),$u(),q.smoke=[],Ku(i,e),t.load(.25,"Binalar y\xFCkseliyor"),await a(),await Ju(i,e,o=>t.load(o),a),t.load(.68,"Kubbeler \xF6r\xFCl\xFCyor"),await a(),nd(i),t.load(.8,"A\u011Fa\xE7lara kar ya\u011F\u0131yor"),await a(),ju(i,e),t.load(.88),await a(),this.fx=new Wo(n,e,q.twig),this.sky=new Nt(new Mi(1,32,20),Bu()),this.sky.material.depthTest=!0,this.sky.frustumCulled=!1,this.sky.renderOrder=5,i.add(this.sky),this.life=new Fo(i,e),this.life.setSnow(this.set.snow),this.drone=new Do(i),this.drone.onArrive=o=>{(o==null?void 0:o.look)!=null&&this.game.arrive(o.meta)},this.drone.onBump=o=>{var l,c;this.sim.hit(o),this.audio.bump(),(c=(l=window.Android)==null?void 0:l.tick)==null||c.call(l)},this.game=new ko(i,t,this.audio),this.marker(),this.sim=new Xo(i,this),this.mis=new Vo(this),this.cine=new $o(this),this.game.onRace=()=>this.mis.stop(),this.drone.canLand=(o,l)=>Un(o,l)>2||!!this.sim.padAt(o,l),this.drone.pad=(o,l)=>{var c;return((c=this.sim.padAt(o,l))==null?void 0:c.y)??-1},this.drone.onLand=()=>{this.audio.burst(240,.12,.8);let o=this.sim.padAt(this.drone.p.x,-this.drone.p.z);this.ui.toast(o?this.sim.on&&this.sim.bat<99?`${o.ad} pisti: pil doluyor`:`${o.ad} pistine indin`:"\u0130ndin. Kalkmak i\xE7in sa\u011F kolu yukar\u0131 it")},t.buildMap(),t.load(.95),await a(),this.input=new Oo(Zo,{tap:(o,l)=>this.tap(o,l),zoom:o=>{this.dist=Math.min(60,Math.max(5,this.dist*o))},touch:()=>{document.getElementById("card").hidden=!0},key:o=>this.key(o)}),addEventListener("pointerdown",()=>{this.cine.on&&this.cine.t>.6&&this.cine.stop()}),document.addEventListener("visibilitychange",()=>{this.audio.pause(document.hidden),this.last=0}),this.last=0,this.labels(),this.titleP=new L,this.frame(performance.now(),!0),t.load(1),this.loop=o=>{requestAnimationFrame(this.loop),this.frame(o)},requestAnimationFrame(this.loop),this.ready=!0}resize(){let t=innerWidth,e=innerHeight;this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.camera.aspect=t/e,this.baseFov=t>e?58:72,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()}labels(){this.ui.labels(Cx[this.cam],Ac.find(t=>t[0]===this.set.time)[1],Tc[this.mode].ad,this.mode)}begin(){document.body.classList.remove("title"),this.playing=!0,this.audio.start(),this.blend=1,this.from={p:this.camera.position.clone(),q:this.camera.quaternion.clone()};let t=this.drone,e=this.sim.home;t.park(e),t.yaw=Math.atan2(-(424-e.x),-386-e.n),this.orb=0,this.pitch=-.1,this.sp=null,setTimeout(()=>{t.landed&&!t.auto&&t.goTo(e.x-Math.sin(t.yaw)*14,-e.n-Math.cos(t.yaw)*14,e.y+30,t.yaw,null)},900),setTimeout(()=>{this.game.s.ip||(this.ui.toast("U\xE7mak istedi\u011Fin yere dokun"),this.game.s.ip=1,this.game.save())},7e3)}nextCam(){this.cam=(this.cam+1)%3,this.labels()}toggleFast(){this.mode=(this.mode+1)%3,this.labels()}time(t,e){Lo(t,e)}fade(t){let e=document.body.classList;this.fading||(this.fading=1,e.add("kara"),setTimeout(()=>{t(),this.fading=0,e.remove("kara")},480))}landAt(t){this.game.race&&this.game.stopRace(),this.drone.goTo(t.x,-t.n,t.y+7,null,`${t.ad} pisti`,t),this.mk.position.set(t.x,t.y,-t.n)}goHome(){let t=this.drone;if(t.landed&&this.sim.padAt(t.p.x,-t.p.z))return this.ui.toast("Zaten pisttesin");this.landAt(this.sim.nearestPad(t.p.x,-t.p.z))}nextTime(){let t=Ac.findIndex(e=>e[0]===this.set.time);this.setOpt("time",Ac[(t+1)%3][0])}setOpt(t,e){let n=this.set[t];this.set[t]=e;try{localStorage.setItem(ud,JSON.stringify(this.set))}catch{}t==="time"&&Lo(e),t==="snow"&&(this.life.setSnow(e),yc(e)),t==="sound"&&this.audio.set(e),t==="sim"&&(this.sim.on=e),t==="q"&&n!==e&&location.reload(),this.labels()}key(t){if(!this.playing){t==="Enter"&&this.ready&&this.begin();return}t==="KeyV"&&this.nextCam(),t==="KeyM"&&(this.ui.sheet?this.ui.close():this.ui.open("map")),t==="KeyT"&&this.nextTime(),t==="KeyF"&&this.photo(),t==="ShiftLeft"&&this.toggleFast(),t==="KeyH"&&this.goHome(),t==="Escape"&&this.ui.sheet&&this.ui.close()}back(){var t;return(t=this.cine)!=null&&t.on?(this.cine.stop(),!0):this.ui.sheet?(this.ui.close(),!0):this.shot?(this.ui.pol(null),!0):performance.now()-(this.bk||-9e9)<2200?!1:(this.bk=performance.now(),this.ui.toast("\xC7\u0131kmak i\xE7in bir kez daha geri bas"),!0)}marker(){let t=new Gi(1,1,1,28,1,!0).translate(0,.5,0);this.mk=new Nt(t,new Gt({transparent:!0,depthWrite:!1,side:de,uniforms:{...Ct},vertexShader:"varying vec2 u; varying vec3 vW; void main(){u=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 u; varying vec3 vW; ${Ie} void main(){ float a=pow(1.-u.y,1.7)*.62; a+=(1.-smoothstep(.0,.02,abs(fract(u.y*4.-uTime*.7)-.5)-.02))*.25*(1.-u.y); gl_FragColor=vec4(toScreen(vec3(.80,.10,.05)*1.2),a); }`})),this.mk.visible=!1,this.mk.renderOrder=18,this.scene.add(this.mk)}tap(t,e){var c,d;if(this.cine.on||performance.now()-(this.cEnd||0)<300||!this.playing||this.game.race||this.shot)return;let n=this.camera,i=new L(t/innerWidth*2-1,1-e/innerHeight*2,.5).unproject(n).sub(n.position).normalize(),r=n.position.clone(),a=6,o=null;for(;a<4500;){let u=n.position.x+i.x*a,h=n.position.y+i.y*a,f=n.position.z+i.z*a,p=Pe(u,-f);if(h<=p){o=[u,p,f];break}if(h>500||i.y>0&&h>260)break;a+=Math.min(26,Math.max(1.6,(h-p)*.45))}let l=this.drone;if(o){let u=this.game.nearest(o[0],-o[2]);l.goTo(o[0],o[2],o[1]+(o[1]-Fn(o[0],-o[2])>3?11:9),null,u[1]<-10?u[0].ad:null),this.mk.position.set(o[0],o[1]-1,o[2])}else l.goTo(l.p.x+i.x*420,l.p.z+i.z*420,Math.min(260,Math.max(20,l.p.y+i.y*420)),null,"Bu y\xF6ne"),this.mk.position.set(l.auto.x,Fn(l.auto.x,-l.auto.z),l.auto.z);this.audio.burst(1400,.05,.5),(d=(c=window.Android)==null?void 0:c.tick)==null||d.call(c)}flyTo(t){let e=be.find(r=>r.id===t),[n,i]=e.from;this.game.race&&this.game.stopRace(),this.drone.goTo(n,-i,e.y,Math.atan2(-(e.x-n),e.n-i),e.ad),this.mk.position.set(n,Pe(n,i),-i)}flyPoint(t,e){this.game.race&&this.game.stopRace();let n=Pe(t,e);this.drone.goTo(t,-e,n+28,null,null),this.mk.position.set(t,n,-e)}cancelAuto(){this.drone.auto=null}photo(){if(this.shot||!this.playing)return;this.fx.render(this.scene,this.camera,this.focus());let t;try{t=Zo.toDataURL("image/jpeg",.92)}catch{return}this.audio.shutter(),this.ui.flash();let e=this.game.photo(this.camera),n=new Date().toLocaleDateString("tr-TR",{day:"numeric",month:"long",year:"numeric"});this.mis.photo(e),this.shot={src:t,t:e?e.ad:this.placeName(),s:e?`Kadraj %${e.pct}${e.first?", defterine eklendi":""} \xB7 ${n}`:n},this.drone.auto=null,this.ui.pol(this.shot)}photoClosed(){this.shot=null}savePhoto(){var n;let t=this.shot;if(!t)return;let e=`istanbul-kar-${Date.now()}.jpg`;if((n=window.Android)!=null&&n.savePhoto){let i=window.Android.savePhoto(t.src,e);if(this.ui.toast(i?"Galeriye kaydedildi":"Kaydedilemedi, izni verip tekrar dene"),!i)return}else{let i=document.createElement("a");i.href=t.src,i.download=e,document.body.appendChild(i),i.click(),i.remove(),this.ui.toast("Foto\u011Fraf indiriliyor")}this.ui.pol(null)}placeName(){let t=this.drone.p,e=t.x,n=-t.z,[i,r]=this.game.nearest(e,n);return r<150?i.ad:Un(e,n)<0?n>560&&e<330?"Hali\xE7":n<-900||e<1100&&n<200?"Marmara Denizi":"\u0130stanbul Bo\u011Faz\u0131":e<1200&&n<1e3?e>250&&n<-500?"Cankurtaran":e>100&&n>180?"Sirkeci":e<-1250?"\u015Eehzadeba\u015F\u0131":e<-700&&n<-330?"Kumkap\u0131":n<-620?e>-350?"K\xFC\xE7\xFCk Ayasofya":"Kad\u0131rga":n<-330?"\xC7emberlita\u015F":n>480?"Tahtakale":"Fatih":e>2500&&n<2700&&e>n*.7+1300?n<-900?"Haydarpa\u015Fa":"\xDCsk\xFCdar":e>4600&&n<3700?"Beylerbeyi":e<700?n<1800?"Karak\xF6y":"Beyo\u011Flu":e>3700?"Ortak\xF6y":"Be\u015Fikta\u015F"}focus(){let t=this.camera,e=new L(0,0,-1).applyQuaternion(t.quaternion),n=Math.hypot(e.x,e.z)||1;return new L(t.position.x+e.x/n*190,20,t.position.z+e.z/n*190)}frame(t,e){if(!e&&document.hidden)return;let n=this.last?Math.max(0,t-this.last)/1e3:.016;if(this.last=t,this.adapt(n),n=Math.min(n,.05),this.paused&&!e)return;this.t+=n;let i=this.t,r=this.drone,a=this.camera;if(Ct.uTime.value=i,Mc(n),this.drone.mat.uniforms.uIce.value=.75,this.cine.on)this.cine.update(n,i,a);else if(this.playing){let h=this.shot?{fwd:0,side:0,up:0,yaw:0,look:[0,0]}:this.input.read(this.set.swap),[f,p]=h.look;r.auto||this.cam===2?this.orb-=f:(r.yaw-=f,this.orb*=Math.exp(-n*3)),this.pitch=Ln.clamp(this.pitch-p,-1.25,.55),!r.auto&&this.cam!==2&&Math.abs(h.fwd)+Math.abs(h.side)>.3&&!p&&(this.pitch+=((this.cam===1?-.12:-.2)-this.pitch)*(1-Math.exp(-n*.5))),this.sim.update(n,i,r),r.step(n,h,Tc[this.mode].k,i),this.mis.update(n,i,r),this.game.update(n,i,r),this.view(n,i),this.hud(t,n)}else{let h=i*.045+.6,f=270,p=-560,x=330;a.position.set(f+Math.cos(h)*x,122+Math.sin(i*.1)*14,-p+Math.sin(h)*x);let g=Math.atan2(a.position.x-f,a.position.z+p);a.rotation.set(-.2,g,0),r.p.set(f+Math.cos(h)*x-Math.sin(g-.32)*13,a.position.y-3.4+Math.sin(i)*.3,-p+Math.sin(h)*x-Math.cos(g-.32)*13),r.yaw=g+1.1+Math.sin(i*.2)*.2,r.g.position.copy(r.p),r.g.rotation.set(-.1,r.yaw,-.06),r.g.visible=!0,r.spin(n,1),this.cam&&(this.cam=0)}a.updateMatrixWorld();let o=q.gmat.uniforms.uDrone.value,l=r.p.y-Fn(r.p.x,-r.p.z);o.set(r.p.x,r.p.z,1.6+l*.06,Math.max(0,1-l/70)),this.life.update(n,i,a,this.playing?r.v:new L,Ct.uNight.value),this.lodT=(this.lodT||0)-n,(this.lodT<=0||e)&&(mc(a,this.q),this.lodT=.2);let c=Math.max(0,-Un(r.p.x,-r.p.z)),d=Math.min(...this.life.boats.map(h=>Math.hypot(h.x-r.p.x,h.n+r.p.z)));this.audio.update(n,r.thr,r.v.length(),this.playing&&!this.cine.on&&r.spool>.05,c>0?0:60,d),this.dirty&&(this.fx.dirty=!0,mc(a,this.q),this.dirty=!1);let u=Math.floor(i*2);u!==this.st&&(this.st=u,u<6&&(this.fx.dirty=!0)),this.fx.render(this.scene,a,this.focus(),this.playing&&this.cam===1&&!this.cine.on?.8*this.set.snow+.2:0)}view(t,e){var d;let n=this.drone,i=this.camera,r=n.v.length();n.g.visible=this.cam!==1;let a=n.yaw+this.orb,o=new L;if(this.cam===1)o.copy(n.g.position),o.x-=Math.sin(n.yaw)*.9,o.z-=Math.cos(n.yaw)*.9,o.y-=.2,i.position.copy(o),i.rotation.set(this.pitch+n.tilt.x*.25,a,n.tilt.y*.55);else{let u=this.cam===2?this.dist*1.9:this.dist;this.cam===2&&(this.orb+=t*.1);let h=this.pitch,f=Math.cos(h),p=n.g.position;o.set(p.x+Math.sin(a)*f*u,p.y-Math.sin(h)*u+u*.1,p.z+Math.cos(a)*f*u);let x=Math.max(Pe(o.x,-o.z),q.galataDeck(o.x,-o.z)??0)+1.3,g=q.galataDeck(o.x,-o.z);o.y<x&&!(g!=null&&p.y<g)&&(o.y=x),this.sp||(this.sp=o.clone());let m=this.sp.sub(p),b=o.clone().sub(p),v=1-Math.exp(-t*9);m.lerp(b,v),this.sp=m.add(p),this.sp.x-=n.v.x*t*.35,this.sp.z-=n.v.z*t*.35,i.position.copy(this.sp);let _=p.x-i.position.x,E=p.y+u*.22-i.position.y,w=p.z-i.position.z;i.rotation.set(Math.atan2(E,Math.hypot(_,w)),Math.atan2(-_,-w),n.tilt.y*.1)}if(n.bump>.6&&(i.position.x+=(Math.random()-.5)*.25,i.position.y+=(Math.random()-.5)*.25),this.blend>0){this.blend=Math.max(0,this.blend-t/2.2);let u=this.blend**2*(3-2*this.blend);i.position.lerp(this.from.p,u),i.quaternion.slerp(this.from.q,u),this.blend===0&&(i.rotation.order="YXZ")}let l=this.baseFov+Math.min(13,r*.22);Math.abs(l-i.fov)>.05&&(i.fov+=(l-i.fov)*(1-Math.exp(-t*3)),i.updateProjectionMatrix());let c=n.auto||this.mis.target;if(this.mk.visible=!!c,c){if(!n.auto){let h=this.mis.target;this.mk.position.set(h.x,Fn(h.x,-h.z),h.z),((d=this.mis.cur)==null?void 0:d.st[this.mis.cur.i].t)==="ara"&&(this.mk.visible=!1)}let u=i.position.distanceTo(this.mk.position);this.mk.scale.set(1.1+u*.006,14+u*.1,1.1+u*.006)}}hud(t){var i;let e=this.drone;t-(this.hT||0)>90&&(this.hT=t,this.ui.tele(e.p,e.v.length(),e.yaw,this.placeName()),this.ui.mini(e.p,e.yaw,e.auto),this.ui.sim(this.sim,e,this.cam===1),this.ui.auto(e.auto,e.auto?Math.hypot(e.auto.x-e.p.x,e.auto.z-e.p.z):0));let n=((i=this.game.race)==null?void 0:i.target)||this.mis.target;if(n||this.ui.arrow(null),n){let r=n.clone().project(this.camera),a=r.z>1;if(!a&&Math.abs(r.x)<.8&&Math.abs(r.y)<.8)this.ui.arrow(null);else{let o=r.x*this.camera.aspect,l=r.y;a&&(o=-o,l=-Math.abs(l)),this.ui.arrow(Math.atan2(o,l))}}}adapt(t){if(t>.4||this.noAdapt||(this.fa=(this.fa??t)*.96+t*.04,this.ft=(this.ft||0)+t,this.ft<1.6))return;this.ft=0;let e=Math.max(.6,this.capPR*.5),n=this.pr;this.fa>1/30&&n<=e+.01&&(this.fx.ao?this.fx.ao=!1:this.fx.rt?(this.fx.rt=null,Ct.uReflK.value=0):this.fx.on=!1,this.fa=1/40),this.fa>1/33?n=Math.max(e,n*.87):this.fa<1/54&&n<this.capPR&&(n=Math.min(this.capPR,n*1.07)),Math.abs(n-this.pr)>.01&&(this.pr=n,this.resize())}},hd=window.app=new Rc;hd.boot().catch(s=>{console.error(s),hd.ui.fail("\u015Eehir y\xFCklenemedi. Uygulamay\u0131 kapat\u0131p yeniden a\xE7may\u0131 dene.")});})();
