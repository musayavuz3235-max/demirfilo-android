(()=>{var wa="171";var qc=0,fl=1,Yc=2;var pl=1,$c=2,Bn=3,En=0,De=1,Se=2,si=0,Ii=1,gi=2,ml=3,gl=4,Zc=5,fi=100,Kc=101,Jc=102,Qc=103,jc=104,th=200,eh=201,nh=202,ih=203,ea=204,na=205,sh=206,rh=207,ah=208,oh=209,lh=210,ch=211,hh=212,uh=213,dh=214,Ta=0,Aa=1,Ra=2,Pi=3,Ca=4,Ia=5,Pa=6,La=7,xl=0,fh=1,ph=2,ri=0,mh=1,gh=2,xh=3,_h=4,vh=5,yh=6,Mh=7;var _l=300,Bi=301,zi=302,Da=303,Na=304,ur=306,Li=1e3,Ln=1001,ia=1002,Qe=1003,Sh=1004;var dr=1005;var ke=1006,Ua=1007;var ln=1008;var zn=1009,vl=1010,yl=1011,vs=1012,Fa=1013,xi=1014,Tn=1015,ys=1016,Oa=1017,Ba=1018,ki=1020,Ml=35902,Sl=1021,bl=1022,Ye=1023,El=1024,wl=1025,Ci=1026,Di=1027,za=1028,ka=1029,Tl=1030,Ha=1031;var Va=1033,fr=33776,pr=33777,mr=33778,gr=33779,Ga=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,$a=37492,Za=37496,Ka=37808,Ja=37809,Qa=37810,ja=37811,to=37812,eo=37813,no=37814,io=37815,so=37816,ro=37817,ao=37818,oo=37819,lo=37820,co=37821,xr=36492,ho=36494,uo=36495,Al=36283,fo=36284,po=36285,mo=36286;var Hs=2300,sa=2301,ta=2302,rl=2400,al=2401,ol=2402;var bh=3200,Eh=3201;var wh=0,Th=1,gn="",rn="srgb",He="srgb-linear",Vs="linear",re="srgb";var Ri=7680;var ll=519,Ah=512,Rh=513,Ch=514,Rl=515,Ih=516,Ph=517,Lh=518,Dh=519,ra=35044,Cl=35048;var Il="300 es",Dn=2e3,Gs=2001,jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vc=1234567,zs=Math.PI/180,ps=180/Math.PI;function Jn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Ht(s,t,e){return Math.max(t,Math.min(e,s))}function Pl(s,t){return(s%t+t)%t}function ed(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function nd(s,t,e){return s!==t?(e-s)/(t-s):0}function ks(s,t,e){return(1-e)*s+e*t}function id(s,t,e,n){return ks(s,t,1-Math.exp(-e*n))}function sd(s,t=1){return t-Math.abs(Pl(s,t*2)-t)}function rd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function ad(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function od(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ld(s,t){return s+Math.random()*(t-s)}function cd(s){return s*(.5-Math.random())}function hd(s){s!==void 0&&(vc=s);let t=vc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ud(s){return s*zs}function dd(s){return s*ps}function fd(s){return(s&s-1)===0&&s!==0}function pd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function md(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gd(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),h=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*u,l*d,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*d,o*c);break;case"ZXZ":s.set(l*d,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function bn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function se(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var An={DEG2RAD:zs,RAD2DEG:ps,generateUUID:Jn,clamp:Ht,euclideanModulo:Pl,mapLinear:ed,inverseLerp:nd,lerp:ks,damp:id,pingpong:sd,smoothstep:rd,smootherstep:ad,randInt:od,randFloat:ld,randFloatSpread:cd,seededRandom:hd,degToRad:ud,radToDeg:dd,isPowerOfTwo:fd,ceilPowerOfTwo:pd,floorPowerOfTwo:md,setQuaternionFromProperEuler:gd,normalize:se,denormalize:bn},Lt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],b=i[1],x=i[4],v=i[7],S=i[2],w=i[5],E=i[8];return r[0]=a*_+o*b+l*S,r[3]=a*g+o*x+l*w,r[6]=a*p+o*v+l*E,r[1]=c*_+u*b+d*S,r[4]=c*g+u*x+d*w,r[7]=c*p+u*v+d*E,r[2]=h*_+f*b+m*S,r[5]=h*g+f*x+m*w,r[8]=h*p+f*v+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,m=e*d+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(i*c-u*n)*_,t[2]=(o*n-i*a)*_,t[3]=h*_,t[4]=(u*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Bo.makeScale(t,e)),this}rotate(t){return this.premultiply(Bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bo=new Nt;function Ll(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nh(){let s=Ws("canvas");return s.style.display="block",s}var yc={};function Hi(s){s in yc||(yc[s]=!0,console.warn(s))}function Uh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Fh(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Oh(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Mc=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xd(){let s={enabled:!0,workingColorSpace:He,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gn?Vs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[He]:{primaries:t,whitePoint:n,transfer:Vs,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:re,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),s}var Zt=xd();function Qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Zi,aa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zi===void 0&&(Zi=Ws("canvas")),Zi.width=t.width,Zi.height=t.height;let n=Zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_d=0,Xs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(zo(i[a].image)):r.push(zo(i[a]))}else r=zo(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function zo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?aa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vd=0,Le=class s extends jn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ln,i=Ln,r=ke,a=ln,o=Ye,l=zn,c=s.DEFAULT_ANISOTROPY,u=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Jn(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Li:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Li:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=_l;Le.DEFAULT_ANISOTROPY=1;var le=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,v=(f+1)/2,S=(p+1)/2,w=(u+h)/4,E=(d+_)/4,A=(m+g)/4;return x>v&&x>S?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=E/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=A/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=E/r,i=A/r),this.set(n,i,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-_)/b,this.z=(h-u)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends jn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Le(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ni=class extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var la=class extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(d!==_||l!==h||c!==f||u!==m){let g=1-o,p=l*h+c*f+u*m+d*_,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let S=Math.sqrt(x),w=Math.atan2(S,p*b);g=Math.sin(g*w)/S,o=Math.sin(o*w)/S}let v=o*b;if(l=l*g+h*v,c=c*g+f*v,u=u*g+m*v,d=d*g+_*v,g===1-o){let S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+u*d+l*f-c*h,t[e+1]=l*m+u*h+c*d-o*f,t[e+2]=c*m+u*f+o*h-l*d,t[e+3]=u*m-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),h=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ko=new N,bc=new an,Un=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Is),Cr.subVectors(this.max,Is),Ki.subVectors(t.a,Is),Ji.subVectors(t.b,Is),Qi.subVectors(t.c,Is),oi.subVectors(Ji,Ki),li.subVectors(Qi,Ji),Ei.subVectors(Ki,Qi);let e=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ei.z,Ei.y,oi.z,0,-oi.x,li.z,0,-li.x,Ei.z,0,-Ei.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ei.y,Ei.x,0];return!Ho(e,Ki,Ji,Qi,Cr)||(e=[1,0,0,0,1,0,0,0,1],!Ho(e,Ki,Ji,Qi,Cr))?!1:(Ir.crossVectors(oi,li),e=[Ir.x,Ir.y,Ir.z],Ho(e,Ki,Ji,Qi,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xn=[new N,new N,new N,new N,new N,new N,new N,new N],yn=new N,Rr=new Un,Ki=new N,Ji=new N,Qi=new N,oi=new N,li=new N,Ei=new N,Is=new N,Cr=new N,Ir=new N,wi=new N;function Ho(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){wi.fromArray(s,r);let o=i.x*Math.abs(wi.x)+i.y*Math.abs(wi.y)+i.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),u=n.dot(wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var yd=new Un,Ps=new N,Vo=new N,ti=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);let e=Ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(Vo)),this.expandByPoint(Ps.copy(t.center).sub(Vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new N,Go=new N,Pr=new N,ci=new N,Wo=new N,Lr=new N,Xo=new N,qs=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Go.copy(t).add(e).multiplyScalar(.5),Pr.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(Go);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Pr),o=ci.dot(this.direction),l=-ci.dot(Pr),c=ci.lengthSq(),u=Math.abs(1-a*a),d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Go).addScaledVector(Pr,h),f}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),i=qn.dot(qn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,i,r){Wo.subVectors(e,t),Lr.subVectors(n,t),Xo.crossVectors(Wo,Lr);let a=this.direction.dot(Xo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ci.subVectors(this.origin,t);let l=o*this.direction.dot(Lr.crossVectors(ci,Lr));if(l<0)return null;let c=o*this.direction.dot(Wo.cross(ci));if(c<0||l+c>a)return null;let u=-o*ci.dot(Xo);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class s{constructor(t,e,n,i,r,a,o,l,c,u,d,h,f,m,_,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,d,h,f,m,_,g)}set(t,e,n,i,r,a,o,l,c,u,d,h,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),a=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,m=o*u,_=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,m=c*u,_=c*d;e[0]=h+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=_+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,m=c*u,_=c*d;e[0]=h-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,m=o*u,_=o*d;e[0]=l*u,e[4]=m*c-f,e[8]=h*c+_,e[1]=l*d,e[5]=_*c+h,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*u,e[4]=_-h*d,e[8]=m*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+m,e[10]=h-_*d}else if(t.order==="XZY"){let h=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+_,e[5]=a*u,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*u,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Md,t,Sd)}lookAt(t,e,n){let i=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),hi.crossVectors(n,nn),hi.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),hi.crossVectors(n,nn)),hi.normalize(),Dr.crossVectors(nn,hi),i[0]=hi.x,i[4]=Dr.x,i[8]=nn.x,i[1]=hi.y,i[5]=Dr.y,i[9]=nn.y,i[2]=hi.z,i[6]=Dr.z,i[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],b=n[3],x=n[7],v=n[11],S=n[15],w=i[0],E=i[4],A=i[8],M=i[12],y=i[1],I=i[5],D=i[9],O=i[13],k=i[2],Y=i[6],G=i[10],tt=i[14],X=i[3],rt=i[7],it=i[11],vt=i[15];return r[0]=a*w+o*y+l*k+c*X,r[4]=a*E+o*I+l*Y+c*rt,r[8]=a*A+o*D+l*G+c*it,r[12]=a*M+o*O+l*tt+c*vt,r[1]=u*w+d*y+h*k+f*X,r[5]=u*E+d*I+h*Y+f*rt,r[9]=u*A+d*D+h*G+f*it,r[13]=u*M+d*O+h*tt+f*vt,r[2]=m*w+_*y+g*k+p*X,r[6]=m*E+_*I+g*Y+p*rt,r[10]=m*A+_*D+g*G+p*it,r[14]=m*M+_*O+g*tt+p*vt,r[3]=b*w+x*y+v*k+S*X,r[7]=b*E+x*I+v*Y+S*rt,r[11]=b*A+x*D+v*G+S*it,r[15]=b*M+x*O+v*tt+S*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*d-i*c*d-r*o*h+n*c*h+i*o*f-n*l*f)+_*(+e*l*f-e*c*h+r*a*h-i*a*f+i*c*u-r*l*u)+g*(+e*c*d-e*o*f-r*a*d+n*a*f+r*o*u-n*c*u)+p*(-i*o*u-e*l*d+e*o*h+i*a*d-n*a*h+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],b=d*g*c-_*h*c+_*l*f-o*g*f-d*l*p+o*h*p,x=m*h*c-u*g*c-m*l*f+a*g*f+u*l*p-a*h*p,v=u*_*c-m*d*c+m*o*f-a*_*f-u*o*p+a*d*p,S=m*d*l-u*_*l-m*o*h+a*_*h+u*o*g-a*d*g,w=e*b+n*x+i*v+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=b*E,t[1]=(_*h*r-d*g*r-_*i*f+n*g*f+d*i*p-n*h*p)*E,t[2]=(o*g*r-_*l*r+_*i*c-n*g*c-o*i*p+n*l*p)*E,t[3]=(d*l*r-o*h*r-d*i*c+n*h*c+o*i*f-n*l*f)*E,t[4]=x*E,t[5]=(u*g*r-m*h*r+m*i*f-e*g*f-u*i*p+e*h*p)*E,t[6]=(m*l*r-a*g*r-m*i*c+e*g*c+a*i*p-e*l*p)*E,t[7]=(a*h*r-u*l*r+u*i*c-e*h*c-a*i*f+e*l*f)*E,t[8]=v*E,t[9]=(m*d*r-u*_*r-m*n*f+e*_*f+u*n*p-e*d*p)*E,t[10]=(a*_*r-m*o*r+m*n*c-e*_*c-a*n*p+e*o*p)*E,t[11]=(u*o*r-a*d*r-u*n*c+e*d*c+a*n*f-e*o*f)*E,t[12]=S*E,t[13]=(u*_*i-m*d*i+m*n*h-e*_*h-u*n*g+e*d*g)*E,t[14]=(m*o*i-a*_*i-m*n*l+e*_*l+a*n*g-e*o*g)*E,t[15]=(a*d*i-u*o*i+u*n*l-e*d*l-a*n*h+e*o*h)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,m=r*d,_=a*u,g=a*d,p=o*d,b=l*c,x=l*u,v=l*d,S=n.x,w=n.y,E=n.z;return i[0]=(1-(_+p))*S,i[1]=(f+v)*S,i[2]=(m-x)*S,i[3]=0,i[4]=(f-v)*w,i[5]=(1-(h+p))*w,i[6]=(g+b)*w,i[7]=0,i[8]=(m+x)*E,i[9]=(g-b)*E,i[10]=(1-(h+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ji.set(i[0],i[1],i[2]).length(),a=ji.set(i[4],i[5],i[6]).length(),o=ji.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Mn.copy(this);let c=1/r,u=1/a,d=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=u,Mn.elements[5]*=u,Mn.elements[6]*=u,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,e.setFromRotationMatrix(Mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Dn){let l=this.elements,c=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),h=(n+i)/(n-i),f,m;if(o===Dn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Gs)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Dn){let l=this.elements,c=1/(e-t),u=1/(n-i),d=1/(a-r),h=(e+t)*c,f=(n+i)*u,m,_;if(o===Dn)m=(a+r)*d,_=-2*d;else if(o===Gs)m=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ji=new N,Mn=new ae,Md=new N(0,0,0),Sd=new N(1,1,1),hi=new N,Dr=new N,nn=new N,Ec=new ae,wc=new an,on=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ec,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wc.setFromEuler(this),this.setFromQuaternion(wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bd=0,Tc=new N,ts=new an,Yn=new ae,Nr=new N,Ls=new N,Ed=new N,wd=new an,Ac=new N(1,0,0),Rc=new N(0,1,0),Cc=new N(0,0,1),Ic={type:"added"},Td={type:"removed"},es={type:"childadded",child:null},qo={type:"childremoved",child:null},je=class s extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new on,n=new an,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ae},normalMatrix:{value:new Nt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(Ac,t)}rotateY(t){return this.rotateOnAxis(Rc,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,e){return Tc.copy(t).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ac,t)}translateY(t){return this.translateOnAxis(Rc,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ls,Nr,this.up):Yn.lookAt(Nr,Ls,this.up),this.quaternion.setFromRotationMatrix(Yn),i&&(Yn.extractRotation(i.matrixWorld),ts.setFromRotationMatrix(Yn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Td),qo.child=t,this.dispatchEvent(qo),qo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,Ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};je.DEFAULT_UP=new N(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new N,$n=new N,Yo=new N,Zn=new N,ns=new N,is=new N,Pc=new N,$o=new N,Zo=new N,Ko=new N,Jo=new le,Qo=new le,jo=new le,Kn=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Sn.subVectors(t,e),i.cross(Sn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Sn.subVectors(i,e),$n.subVectors(n,e),Yo.subVectors(t,e);let a=Sn.dot(Sn),o=Sn.dot($n),l=Sn.dot(Yo),c=$n.dot($n),u=$n.dot(Yo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Jo.setScalar(0),Qo.setScalar(0),jo.setScalar(0),Jo.fromBufferAttribute(t,e),Qo.fromBufferAttribute(t,n),jo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Jo,r.x),a.addScaledVector(Qo,r.y),a.addScaledVector(jo,r.z),a}static isFrontFacing(t,e,n,i){return Sn.subVectors(n,e),$n.subVectors(t,e),Sn.cross($n).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Sn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ns.subVectors(i,n),is.subVectors(r,n),$o.subVectors(t,n);let l=ns.dot($o),c=is.dot($o);if(l<=0&&c<=0)return e.copy(n);Zo.subVectors(t,i);let u=ns.dot(Zo),d=is.dot(Zo);if(u>=0&&d<=u)return e.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(ns,a);Ko.subVectors(t,r);let f=ns.dot(Ko),m=is.dot(Ko);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(is,o);let g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return Pc.subVectors(r,i),o=(d-u)/(d-u+(f-m)),e.copy(i).addScaledVector(Pc,o);let p=1/(g+_+h);return a=_*p,o=h*p,e.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function tl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=Pl(t,1),e=Ht(e,0,1),n=Ht(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=tl(a,r,t+1/3),this.g=tl(a,r,t),this.b=tl(a,r,t-1/3)}return Zt.toWorkingColorSpace(this,i),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Bh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Zt.fromWorkingColorSpace(Be.copy(this),t),Math.round(Ht(Be.r*255,0,255))*65536+Math.round(Ht(Be.g*255,0,255))*256+Math.round(Ht(Be.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Be.copy(this),e);let n=Be.r,i=Be.g,r=Be.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=rn){Zt.fromWorkingColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,i=Be.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Ur);let n=ks(ui.h,Ur.h,e),i=ks(ui.s,Ur.s,e),r=ks(ui.l,Ur.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new It;It.NAMES=Bh;var Ad=0,ei=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Ii,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=na,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==En&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$s=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new N,Fr=new Lt,pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ra,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ra&&(t.usage=this.usage),t}};var Zs=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ks=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rd=0,dn=new ae,el=new je,ss=new N,sn=new Un,Ds=new Un,Ce=new N,_e=class s extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ll(t)?Ks:Zs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return el.lookAt(t),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(sn.min,Ds.min),sn.expandByPoint(Ce),Ce.addVectors(sn.max,Ds.max),sn.expandByPoint(Ce)):(sn.expandByPoint(Ds.min),sn.expandByPoint(Ds.max))}sn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ce.fromBufferAttribute(o,c),l&&(ss.fromBufferAttribute(t,c),Ce.add(ss)),i=Math.max(i,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new N,l[A]=new N;let c=new N,u=new N,d=new N,h=new Lt,f=new Lt,m=new Lt,_=new N,g=new N;function p(A,M,y){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,y),h.fromBufferAttribute(r,A),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,y),u.sub(c),d.sub(c),f.sub(h),m.sub(h);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(I),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(I),o[A].add(_),o[M].add(_),o[y].add(_),l[A].add(g),l[M].add(g),l[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,M=b.length;A<M;++A){let y=b[A],I=y.start,D=y.count;for(let O=I,k=I+D;O<k;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let x=new N,v=new N,S=new N,w=new N;function E(A){S.fromBufferAttribute(i,A),w.copy(S);let M=o[A];x.copy(M),x.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(w,M);let I=v.dot(l[A])<0?-1:1;a.setXYZW(A,x.x,x.y,x.z,I)}for(let A=0,M=b.length;A<M;++A){let y=b[A],I=y.start,D=y.count;for(let O=I,k=I+D;O<k;O+=3)E(t.getX(O+0)),E(t.getX(O+1)),E(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,d=new N;if(t)for(let h=0,f=t.count;h<f;h+=3){let m=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new pe(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lc=new ae,Ti=new qs,Or=new ti,Dc=new N,Br=new N,zr=new N,kr=new N,nl=new N,Hr=new N,Nc=new N,Vr=new N,Qt=class extends je{constructor(t=new _e,e=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(nl.fromBufferAttribute(d,t),a?Hr.addScaledVector(nl,u):Hr.addScaledVector(nl.sub(e),u))}e.add(Hr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(Or.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Or,Dc)===null||Ti.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){let g=h[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,S=x;v<S;v+=3){let w=o.getX(v),E=o.getX(v+1),A=o.getX(v+2);i=Gr(this,p,t,n,c,u,d,w,E,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=o.getX(g),x=o.getX(g+1),v=o.getX(g+2);i=Gr(this,a,t,n,c,u,d,b,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){let g=h[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,S=x;v<S;v+=3){let w=v,E=v+1,A=v+2;i=Gr(this,p,t,n,c,u,d,w,E,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=g,x=g+1,v=g+2;i=Gr(this,a,t,n,c,u,d,b,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Cd(s,t,e,n,i,r,a,o){let l;if(t.side===De?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===En,o),l===null)return null;Vr.copy(o),Vr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Vr);return c<e.near||c>e.far?null:{distance:c,point:Vr.clone(),object:s}}function Gr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Br),s.getVertexPosition(l,zr),s.getVertexPosition(c,kr);let u=Cd(s,t,e,n,Br,zr,kr,Nc);if(u){let d=new N;Kn.getBarycoord(Nc,Br,zr,kr,d),i&&(u.uv=Kn.getInterpolatedAttribute(i,o,l,c,d,new Lt)),r&&(u.uv1=Kn.getInterpolatedAttribute(r,o,l,c,d,new Lt)),a&&(u.normal=Kn.getInterpolatedAttribute(a,o,l,c,d,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new N,materialIndex:0};Kn.getNormal(Br,zr,kr,h.normal),u.face=h,u.barycoord=d}return u}var ms=class s extends _e{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2));function m(_,g,p,b,x,v,S,w,E,A,M){let y=v/E,I=S/A,D=v/2,O=S/2,k=w/2,Y=E+1,G=A+1,tt=0,X=0,rt=new N;for(let it=0;it<G;it++){let vt=it*I-O;for(let Bt=0;Bt<Y;Bt++){let ce=Bt*y-D;rt[_]=ce*b,rt[g]=vt*x,rt[p]=k,c.push(rt.x,rt.y,rt.z),rt[_]=0,rt[g]=0,rt[p]=w>0?1:-1,u.push(rt.x,rt.y,rt.z),d.push(Bt/E),d.push(1-it/A),tt+=1}}for(let it=0;it<A;it++)for(let vt=0;vt<E;vt++){let Bt=h+vt+Y*it,ce=h+vt+Y*(it+1),Z=h+(vt+1)+Y*(it+1),nt=h+(vt+1)+Y*it;l.push(Bt,ce,nt),l.push(ce,Z,nt),X+=6}o.addGroup(f,X,M),f+=X,h+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ve(s){let t={};for(let e=0;e<s.length;e++){let n=Vi(s[e]);for(let i in n)t[i]=n[i]}return t}function Id(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Dl(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var zh={clone:Vi,merge:Ve},Pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oe=class extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pd,this.fragmentShader=Ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=Id(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Js=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new N,Uc=new Lt,Fc=new Lt,ze=class extends Js{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,Uc,Fc),e.subVectors(Fc,Uc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rs=-90,as=1,ca=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ze(rs,as,t,e);i.layers=this.layers,this.add(i);let r=new ze(rs,as,t,e);r.layers=this.layers,this.add(r);let a=new ze(rs,as,t,e);a.layers=this.layers,this.add(a);let o=new ze(rs,as,t,e);o.layers=this.layers,this.add(o);let l=new ze(rs,as,t,e);l.layers=this.layers,this.add(l);let c=new ze(rs,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Qs=class extends Le{constructor(t,e,n,i,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Bi,super(t,e,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ha=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Qs(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ms(5,5,5),r=new oe({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:si});r.uniforms.tEquirect.value=e;let a=new Qt(i,r),o=e.minFilter;return e.minFilter===ln&&(e.minFilter=ke),new ca(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}};var js=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ua=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ra,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qe=new N,tr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fn=class extends ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},os,Ns=new N,ls=new N,cs=new N,hs=new Lt,Us=new Lt,kh=new ae,Wr=new N,Fs=new N,Xr=new N,Oc=new Lt,il=new Lt,Bc=new Lt,ni=class extends je{constructor(t=new Fn){if(super(),this.isSprite=!0,this.type="Sprite",os===void 0){os=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ua(e,5);os.setIndex([0,1,2,0,2,3]),os.setAttribute("position",new tr(n,3,0,!1)),os.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=os,this.material=t,this.center=new Lt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),kh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-cs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;qr(Wr.set(-.5,-.5,0),cs,a,ls,i,r),qr(Fs.set(.5,-.5,0),cs,a,ls,i,r),qr(Xr.set(.5,.5,0),cs,a,ls,i,r),Oc.set(0,0),il.set(1,0),Bc.set(1,1);let o=t.ray.intersectTriangle(Wr,Fs,Xr,!1,Ns);if(o===null&&(qr(Fs.set(-.5,.5,0),cs,a,ls,i,r),il.set(0,1),o=t.ray.intersectTriangle(Wr,Xr,Fs,!1,Ns),o===null))return;let l=t.ray.origin.distanceTo(Ns);l<t.near||l>t.far||e.push({distance:l,point:Ns.clone(),uv:Kn.getInterpolation(Ns,Wr,Fs,Xr,Oc,il,Bc,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function qr(s,t,e,n,i,r){hs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Us.x=r*hs.x-i*hs.y,Us.y=i*hs.x+r*hs.y):Us.copy(hs),s.copy(t),s.x+=Us.x,s.y+=Us.y,s.applyMatrix4(kh)}var gs=class extends Le{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Qe,u=Qe,d,h){super(null,a,o,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class extends pe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},us=new ae,zc=new ae,Yr=[],kc=new Un,Dd=new ae,Os=new Qt,Bs=new ti,On=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Dd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),kc.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(kc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Bs.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),t.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,us),zc.multiplyMatrices(n,us),Os.matrixWorld=zc,Os.raycast(t,Yr);for(let a=0,o=Yr.length;a<o;a++){let l=Yr[a];l.instanceId=r,l.object=this,e.push(l)}Yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new gs(new Float32Array(i*this.count),i,this.count,za,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},sl=new N,Nd=new N,Ud=new Nt,Pn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=sl.subVectors(n,e).cross(Nd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(sl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ud.getNormalMatrix(t),i=this.coplanarPoint(sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new ti,$r=new N,er=class{constructor(t=new Pn,e=new Pn,n=new Pn,i=new Pn,r=new Pn,a=new Pn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],u=i[5],d=i[6],h=i[7],f=i[8],m=i[9],_=i[10],g=i[11],p=i[12],b=i[13],x=i[14],v=i[15];if(n[0].setComponents(l-r,h-c,g-f,v-p).normalize(),n[1].setComponents(l+r,h+c,g+f,v+p).normalize(),n[2].setComponents(l+a,h+u,g+m,v+b).normalize(),n[3].setComponents(l-a,h-u,g-m,v-b).normalize(),n[4].setComponents(l-o,h-d,g-_,v-x).normalize(),e===Dn)n[5].setComponents(l+o,h+d,g+_,v+x).normalize();else if(e===Gs)n[5].setComponents(o,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if($r.x=i.normal.x>0?t.max.x:t.min.x,$r.y=i.normal.y>0?t.max.y:t.min.y,$r.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xs=class extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hc=new ae,cl=new qs,Zr=new ti,Kr=new N,nr=class extends je{constructor(t=new _e,e=new xs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;Hc.copy(i).invert(),cl.copy(t.ray).applyMatrix4(Hc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=h,_=f;m<_;m++){let g=c.getX(m);Kr.fromBufferAttribute(d,g),Vc(Kr,g,l,i,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,_=f;m<_;m++)Kr.fromBufferAttribute(d,m),Vc(Kr,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vc(s,t,e,n,i,r,a){let o=cl.distanceSqToPoint(s);if(o<e){let l=new N;cl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var wn=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}};var fn=class extends Le{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ir=class extends Le{constructor(t,e,n,i,r,a,o,l,c,u=Ci){if(u!==Ci&&u!==Di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ci&&(n=xi),n===void 0&&u===Di&&(n=ki),super(null,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Qe,this.minFilter=l!==void 0?l:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var sr=class s extends _e{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],m=0,_=[],g=n/2,p=0;b(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function b(){let v=new N,S=new N,w=0,E=(e-t)/n;for(let A=0;A<=r;A++){let M=[],y=A/r,I=y*(e-t)+t;for(let D=0;D<=i;D++){let O=D/i,k=O*l+o,Y=Math.sin(k),G=Math.cos(k);S.x=I*Y,S.y=-y*n+g,S.z=I*G,d.push(S.x,S.y,S.z),v.set(Y,E,G).normalize(),h.push(v.x,v.y,v.z),f.push(O,1-y),M.push(m++)}_.push(M)}for(let A=0;A<i;A++)for(let M=0;M<r;M++){let y=_[M][A],I=_[M+1][A],D=_[M+1][A+1],O=_[M][A+1];(t>0||M!==0)&&(u.push(y,I,O),w+=3),(e>0||M!==r-1)&&(u.push(I,D,O),w+=3)}c.addGroup(p,w,0),p+=w}function x(v){let S=m,w=new Lt,E=new N,A=0,M=v===!0?t:e,y=v===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,g*y,0),h.push(0,y,0),f.push(.5,.5),m++;let I=m;for(let D=0;D<=i;D++){let k=D/i*l+o,Y=Math.cos(k),G=Math.sin(k);E.x=M*G,E.y=g*y,E.z=M*Y,d.push(E.x,E.y,E.z),h.push(0,y,0),w.x=Y*.5+.5,w.y=G*.5*y+.5,f.push(w.x,w.y),m++}for(let D=0;D<i;D++){let O=S+D,k=I+D;v===!0?u.push(k,k+1,O):u.push(k+1,k,O),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fd={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Hh(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,d,h,f;if(n&&(r=Hd(s,t,r,e)),s.length>80*e){o=c=s[0],l=u=s[1];for(let m=e;m<i;m+=e)d=s[m],h=s[m+1],d<o&&(o=d),h<l&&(l=h),d>c&&(c=d),h>u&&(u=h);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return rr(r,a,e,o,l,f,0),a}};function Hh(s,t,e,n,i){let r,a;if(i===Qd(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Gc(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Gc(r,s[r],s[r+1],a);return a&&go(a,a.next)&&(or(a),a=a.next),a}function Ui(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(go(e,e.next)||xe(e.prev,e,e.next)===0)){if(or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function rr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&qd(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Bd(s,n,i,r):Od(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),or(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=zd(Ui(s),t,e),rr(s,t,e,n,i,r,2)):a===2&&kd(s,t,e,n,i,r):rr(Ui(s),t,e,n,i,r,1);break}}}function Od(s){let t=s.prev,e=s,n=s.next;if(xe(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=i<r?i<a?i:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,h=i>r?i>a?i:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=f&&ds(i,o,r,l,a,c,m.x,m.y)&&xe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bd(s,t,e,n){let i=s.prev,r=s,a=s.next;if(xe(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,d=r.y,h=a.y,f=o<l?o<c?o:c:l<c?l:c,m=u<d?u<h?u:h:d<h?d:h,_=o>l?o>c?o:c:l>c?l:c,g=u>d?u>h?u:h:d>h?d:h,p=hl(f,m,t,e,n),b=hl(_,g,t,e,n),x=s.prevZ,v=s.nextZ;for(;x&&x.z>=p&&v&&v.z<=b;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&ds(o,u,l,d,c,h,x.x,x.y)&&xe(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&ds(o,u,l,d,c,h,v.x,v.y)&&xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&ds(o,u,l,d,c,h,x.x,x.y)&&xe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&ds(o,u,l,d,c,h,v.x,v.y)&&xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function zd(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!go(i,r)&&Vh(i,n,n.next,r)&&ar(i,r)&&ar(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),or(n),or(n.next),n=s=r),n=n.next}while(n!==s);return Ui(n)}function kd(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zd(a,o)){let l=Gh(a,o);a=Ui(a,a.next),l=Ui(l,l.next),rr(a,t,e,n,i,r,0),rr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Hd(s,t,e,n){let i=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Hh(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push($d(c));for(i.sort(Vd),r=0;r<i.length;r++)e=Gd(i[r],e);return e}function Vd(s,t){return s.x-t.x}function Gd(s,t){let e=Wd(s,t);if(!e)return t;let n=Gh(e,s);return Ui(n,n.next),Ui(e,e.next)}function Wd(s,t){let e=t,n=-1/0,i,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,i=e.x<e.next.x?e:e.next,h===r))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,l=i.x,c=i.y,u=1/0,d;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&ds(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),ar(e,s)&&(d<u||d===u&&(e.x>i.x||e.x===i.x&&Xd(i,e)))&&(i=e,u=d)),e=e.next;while(e!==o);return i}function Xd(s,t){return xe(s.prev,s,t.prev)<0&&xe(t.next,s,s.next)<0}function qd(s,t,e,n){let i=s;do i.z===0&&(i.z=hl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Yd(i)}function Yd(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function hl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function $d(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ds(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Zd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Kd(s,t)&&(ar(s,t)&&ar(t,s)&&Jd(s,t)&&(xe(s.prev,s,t.prev)||xe(s,t.prev,t))||go(s,t)&&xe(s.prev,s,s.next)>0&&xe(t.prev,t,t.next)>0)}function xe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function go(s,t){return s.x===t.x&&s.y===t.y}function Vh(s,t,e,n){let i=Qr(xe(s,t,e)),r=Qr(xe(s,t,n)),a=Qr(xe(e,n,s)),o=Qr(xe(e,n,t));return!!(i!==r&&a!==o||i===0&&Jr(s,e,t)||r===0&&Jr(s,n,t)||a===0&&Jr(e,s,n)||o===0&&Jr(e,t,n))}function Jr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Qr(s){return s>0?1:s<0?-1:0}function Kd(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Vh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ar(s,t){return xe(s.prev,s,s.next)<0?xe(s,t,s.next)>=0&&xe(s,s.prev,t)>=0:xe(s,t,s.prev)<0||xe(s,s.next,t)<0}function Jd(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Gh(s,t){let e=new ul(s.i,s.x,s.y),n=new ul(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gc(s,t,e,n){let i=new ul(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function or(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ul(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qd(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Fi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Wc(t),Xc(n,t);let a=t.length;e.forEach(Wc);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Xc(n,e[l]);let o=Fd.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wc(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Xc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var pn=class s extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=t/o,h=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){let b=p*h-a;for(let x=0;x<c;x++){let v=x*d-r;m.push(v,-b,0),_.push(0,0,1),g.push(x/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let x=b+c*p,v=b+c*(p+1),S=b+1+c*(p+1),w=b+1+c*p;f.push(x,v,w),f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var lr=class s extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new N,h=new N,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let b=[],x=p/n,v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let w=S/e;d.x=-t*Math.cos(i+w*r)*Math.sin(a+x*o),d.y=t*Math.cos(a+x*o),d.z=t*Math.sin(i+w*r)*Math.sin(a+x*o),m.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),g.push(w+v,1-x),b.push(c++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let x=u[p][b+1],v=u[p][b],S=u[p+1][b],w=u[p+1][b+1];(p!==0||a>0)&&f.push(x,v,w),(p!==n-1||l<Math.PI)&&f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cr=class s extends _e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],u=new N,d=new N,h=new N;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let _=m/i*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let _=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,b=(i+1)*f+m;a.push(_,g,b),a.push(g,p,b)}this.setIndex(a),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var da=class extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fa=class extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function jr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function jd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Oi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pa=class extends Oi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case al:r=t,o=2*e-n;break;case ol:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case al:a=t,l=2*n-e;break;case ol:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),_=m*m,g=_*m,p=-h*g+2*h*_-h*m,b=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*m+1,x=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let S=0;S!==o;++S)r[S]=p*a[u+S]+b*a[c+S]+x*a[l+S]+v*a[d+S];return r}},ma=class extends Oi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},ga=class extends Oi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},mn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case sa:e=this.InterpolantFactoryMethodLinear;break;case ta:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return ta}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&jd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ta,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let _=e[d+m];if(_!==e[h+m]||_!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=sa;var pi=class extends mn{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Hs;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends mn{};xa.prototype.ValueTypeName="color";var _a=class extends mn{};_a.prototype.ValueTypeName="number";var va=class extends Oi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},hr=class extends mn{InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends mn{constructor(t,e,n){super(t,e,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Hs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends mn{};ya.prototype.ValueTypeName="vector";var Ma=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}},Wh=new Ma,Sa=class{constructor(t){this.manager=t!==void 0?t:Wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ba=class extends Js{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var _s=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ea=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}};var Nl="\\[\\]\\.:\\/",tf=new RegExp("["+Nl+"]","g"),Ul="[^"+Nl+"]",ef="[^"+Nl.replace("\\.","")+"]",nf=/((?:WC+[\/:])*)/.source.replace("WC",Ul),sf=/(WCOD+)?/.source.replace("WCOD",ef),rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),of=new RegExp("^"+nf+sf+rf+af+"$"),lf=["material","materials","bones","map"],dl=class{constructor(t,e,n){let i=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tf,"")}static parseTrackName(t){let e=of.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);lf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=dl;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lx=new Float32Array(1);function Fl(s,t,e,n){let i=cf(n);switch(e){case Sl:return s*t;case El:return s*t;case wl:return s*t*2;case za:return s*t/i.components*i.byteLength;case ka:return s*t/i.components*i.byteLength;case Tl:return s*t*2/i.components*i.byteLength;case Ha:return s*t*2/i.components*i.byteLength;case bl:return s*t*3/i.components*i.byteLength;case Ye:return s*t*4/i.components*i.byteLength;case Va:return s*t*4/i.components*i.byteLength;case fr:case pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wa:case qa:return Math.max(s,16)*Math.max(t,8)/4;case Ga:case Xa:return Math.max(s,8)*Math.max(t,8)/2;case Ya:case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case to:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case eo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case no:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case io:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case so:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ro:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ao:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case oo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case lo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case co:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case xr:case ho:case uo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Al:case fo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case po:case mo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cf(s){switch(s){case zn:case vl:return{byteLength:1,components:1};case vs:case yl:case ys:return{byteLength:2,components:1};case Oa:case Ba:return{byteLength:2,components:4};case xi:case Fa:case Tn:return{byteLength:4,components:1};case Ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wa);function pu(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function hf(s){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vf=`#ifdef USE_BATCHING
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
#endif`,yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,wf=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nf=`#define PI 3.141592653589793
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
} // validated`,Uf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`struct PhysicalMaterial {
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
}`,hp=`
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yp=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,xm=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,vm=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,wm=`uniform vec3 diffuse;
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
}`,Tm=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Pm=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Om=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Vm=`uniform float rotation;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:xf,aomap_pars_fragment:_f,batching_pars_vertex:vf,batching_vertex:yf,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:bf,iridescence_fragment:Ef,bumpmap_pars_fragment:wf,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:Cf,color_fragment:If,color_pars_fragment:Pf,color_pars_vertex:Lf,color_vertex:Df,common:Nf,cube_uv_reflection_fragment:Uf,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Of,displacementmap_vertex:Bf,emissivemap_fragment:zf,emissivemap_pars_fragment:kf,colorspace_fragment:Hf,colorspace_pars_fragment:Vf,envmap_fragment:Gf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:qf,envmap_physical_pars_fragment:ip,envmap_vertex:Yf,fog_vertex:$f,fog_pars_vertex:Zf,fog_fragment:Kf,fog_pars_fragment:Jf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:jf,lights_lambert_fragment:tp,lights_lambert_pars_fragment:ep,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:hp,lights_fragment_maps:up,lights_fragment_end:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:xp,map_pars_fragment:_p,map_particle_fragment:vp,map_particle_pars_fragment:yp,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:bp,morphcolor_vertex:Ep,morphnormal_vertex:wp,morphtarget_pars_vertex:Tp,morphtarget_vertex:Ap,normal_fragment_begin:Rp,normal_fragment_maps:Cp,normal_pars_fragment:Ip,normal_pars_vertex:Pp,normal_vertex:Lp,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Op,opaque_fragment:Bp,packing:zp,premultiplied_alpha_fragment:kp,project_vertex:Hp,dithering_fragment:Vp,dithering_pars_fragment:Gp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:Yp,shadowmap_vertex:$p,shadowmask_pars_fragment:Zp,skinbase_vertex:Kp,skinning_pars_vertex:Jp,skinning_vertex:Qp,skinnormal_vertex:jp,specularmap_fragment:tm,specularmap_pars_fragment:em,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:am,uv_pars_vertex:om,uv_vertex:lm,worldpos_vertex:cm,background_vert:hm,background_frag:um,backgroundCube_vert:dm,backgroundCube_frag:fm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:xm,distanceRGBA_vert:_m,distanceRGBA_frag:vm,equirect_vert:ym,equirect_frag:Mm,linedashed_vert:Sm,linedashed_frag:bm,meshbasic_vert:Em,meshbasic_frag:wm,meshlambert_vert:Tm,meshlambert_frag:Am,meshmatcap_vert:Rm,meshmatcap_frag:Cm,meshnormal_vert:Im,meshnormal_frag:Pm,meshphong_vert:Lm,meshphong_frag:Dm,meshphysical_vert:Nm,meshphysical_frag:Um,meshtoon_vert:Fm,meshtoon_frag:Om,points_vert:Bm,points_frag:zm,shadow_vert:km,shadow_frag:Hm,sprite_vert:Vm,sprite_frag:Gm},st={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},kn={basic:{uniforms:Ve([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Ve([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new It(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Ve([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Ve([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Ve([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new It(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Ve([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Ve([st.points,st.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Ve([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Ve([st.common,st.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Ve([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Ve([st.sprite,st.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Ve([st.common,st.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Ve([st.lights,st.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};kn.physical={uniforms:Ve([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var xo={r:0,b:0,g:0},Gi=new on,Wm=new ae;function Xm(s,t,e,n,i,r,a){let o=new It(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1,S=m(x);S===null?p(o,l):S&&S.isColor&&(p(S,1),v=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,v){let S=m(v);S&&(S.isCubeTexture||S.mapping===ur)?(u===void 0&&(u=new Qt(new ms(1,1,1),new oe({name:"BackgroundCubeMaterial",uniforms:Vi(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Gi.copy(v.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(Gi)),u.material.toneMapped=Zt.getTransfer(S.colorSpace)!==re,(d!==S||h!==S.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,d=S,h=S.version,f=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Qt(new pn(2,2),new oe({name:"BackgroundMaterial",uniforms:Vi(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(S.colorSpace)!==re,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||h!==S.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=S,h=S.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(xo,Dl(s)),n.buffers.color.setClear(xo.r,xo.g,xo.b,v,a)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:g,dispose:b}}function qm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(y,I,D,O,k){let Y=!1,G=d(O,D,I);r!==G&&(r=G,c(r.object)),Y=f(y,O,D,k),Y&&m(y,O,D,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(y,I,D,O),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function d(y,I,D){let O=D.wireframe===!0,k=n[y.id];k===void 0&&(k={},n[y.id]=k);let Y=k[I.id];Y===void 0&&(Y={},k[I.id]=Y);let G=Y[O];return G===void 0&&(G=h(l()),Y[O]=G),G}function h(y){let I=[],D=[],O=[];for(let k=0;k<e;k++)I[k]=0,D[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:O,object:y,attributes:{},index:null}}function f(y,I,D,O){let k=r.attributes,Y=I.attributes,G=0,tt=D.getAttributes();for(let X in tt)if(tt[X].location>=0){let it=k[X],vt=Y[X];if(vt===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor)),it===void 0||it.attribute!==vt||vt&&it.data!==vt.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function m(y,I,D,O){let k={},Y=I.attributes,G=0,tt=D.getAttributes();for(let X in tt)if(tt[X].location>=0){let it=Y[X];it===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(it=y.instanceColor));let vt={};vt.attribute=it,it&&it.data&&(vt.data=it.data),k[X]=vt,G++}r.attributes=k,r.attributesNum=G,r.index=O}function _(){let y=r.newAttributes;for(let I=0,D=y.length;I<D;I++)y[I]=0}function g(y){p(y,0)}function p(y,I){let D=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;D[y]=1,O[y]===0&&(s.enableVertexAttribArray(y),O[y]=1),k[y]!==I&&(s.vertexAttribDivisor(y,I),k[y]=I)}function b(){let y=r.newAttributes,I=r.enabledAttributes;for(let D=0,O=I.length;D<O;D++)I[D]!==y[D]&&(s.disableVertexAttribArray(D),I[D]=0)}function x(y,I,D,O,k,Y,G){G===!0?s.vertexAttribIPointer(y,I,D,k,Y):s.vertexAttribPointer(y,I,D,O,k,Y)}function v(y,I,D,O){_();let k=O.attributes,Y=D.getAttributes(),G=I.defaultAttributeValues;for(let tt in Y){let X=Y[tt];if(X.location>=0){let rt=k[tt];if(rt===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){let it=rt.normalized,vt=rt.itemSize,Bt=t.get(rt);if(Bt===void 0)continue;let ce=Bt.buffer,Z=Bt.type,nt=Bt.bytesPerElement,xt=Z===s.INT||Z===s.UNSIGNED_INT||rt.gpuType===Fa;if(rt.isInterleavedBufferAttribute){let lt=rt.data,At=lt.stride,Dt=rt.offset;if(lt.isInstancedInterleavedBuffer){for(let zt=0;zt<X.locationSize;zt++)p(X.location+zt,lt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let zt=0;zt<X.locationSize;zt++)g(X.location+zt);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let zt=0;zt<X.locationSize;zt++)x(X.location+zt,vt/X.locationSize,Z,it,At*nt,(Dt+vt/X.locationSize*zt)*nt,xt)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)p(X.location+lt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<X.locationSize;lt++)g(X.location+lt);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let lt=0;lt<X.locationSize;lt++)x(X.location+lt,vt/X.locationSize,Z,it,vt*nt,vt/X.locationSize*lt*nt,xt)}}else if(G!==void 0){let it=G[tt];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(X.location,it);break;case 3:s.vertexAttrib3fv(X.location,it);break;case 4:s.vertexAttrib4fv(X.location,it);break;default:s.vertexAttrib1fv(X.location,it)}}}}b()}function S(){A();for(let y in n){let I=n[y];for(let D in I){let O=I[D];for(let k in O)u(O[k].object),delete O[k];delete I[D]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let D in I){let O=I[D];for(let k in O)u(O[k].object),delete O[k];delete I[D]}delete n[y.id]}function E(y){for(let I in n){let D=n[I];if(D[y.id]===void 0)continue;let O=D[y.id];for(let k in O)u(O[k].object),delete O[k];delete D[y.id]}}function A(){M(),a=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function Ym(s,t,e){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,d){d!==0&&(s.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function o(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];e.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],u[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_]*h[_];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $m(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==Ye&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let A=E===ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==zn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Tn&&!A)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:S,maxSamples:w}}function Zm(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Pn,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?u(null):c();else{let b=r?0:n,x=b*4,v=p.clippingState||null;l.value=v,v=u(m,h,x,f);for(let S=0;S!==x;++S)v[S]=e[S];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)a.copy(d[x]).applyMatrix4(b,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Km(s){let t=new WeakMap;function e(a,o){return o===Da?a.mapping=Bi:o===Na&&(a.mapping=zi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Da||o===Na)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ha(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ss=4,Xh=[.125,.215,.35,.446,.526,.582],qi=20,Ol=new ba,qh=new It,Bl=null,zl=0,kl=0,Hl=!1,Xi=(1+Math.sqrt(5))/2,Ms=1/Xi,Yh=[new N(-Xi,Ms,0),new N(Xi,Ms,0),new N(-Ms,0,Xi),new N(Ms,0,Xi),new N(0,Xi,-Ms),new N(0,Xi,Ms),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],yo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Bl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bl,zl,kl),this._renderer.xr.enabled=Hl,t.scissorTest=!1,_o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bi||t.mapping===zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:ys,format:Ye,colorSpace:He,depthBuffer:!1},i=$h(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$h(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jm(r)),this._blurMaterial=Qm(r,t,e)}return i}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Ol)}_sceneToCubeUV(t,e,n,i){let o=new ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(qh),u.toneMapping=ri,u.autoClear=!1;let f=new $s({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),m=new Qt(new ms,f),_=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(qh),_=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):b===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let x=this._cubeSize;_o(i,b*x,p>2?x:0,x,x),u.setRenderTarget(i),_&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Bi||t.mapping===zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zh());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;_o(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ol)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yh[(i-r-1)%Yh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Qt(this._lodPlanes[i],c),h=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*qi-1),_=r/m,g=isFinite(r)?1+Math.floor(u*_):qi;g>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qi}`);let p=[],b=0;for(let E=0;E<qi;++E){let A=E/_,M=Math.exp(-A*A/2);p.push(M),E===0?b+=M:E<g&&(b+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:x}=this;h.dTheta.value=m,h.mipInt.value=x-n;let v=this._sizeLods[i],S=3*v*(i>x-Ss?i-x+Ss:0),w=4*(this._cubeSize-v);_o(e,S,w,3*v,2*v),l.setRenderTarget(e),l.render(d,Ol)}};function Jm(s){let t=[],e=[],n=[],i=s,r=s-Ss+1+Xh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ss?l=Xh[a-s+Ss-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,_=3,g=2,p=1,b=new Float32Array(_*m*f),x=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,A=w>2?0:-1,M=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];b.set(M,_*m*w),x.set(h,g*m*w);let y=[w,w,w,w,w,w];v.set(y,p*m*w)}let S=new _e;S.setAttribute("position",new pe(b,_)),S.setAttribute("uv",new pe(x,g)),S.setAttribute("faceIndex",new pe(v,p)),t.push(S),i>Ss&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $h(s,t,e){let n=new Nn(s,t,e);return n.texture.mapping=ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _o(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Qm(s,t,e){let n=new Float32Array(qi),i=new N(0,1,0);return new oe({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Zh(){return new oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Kh(){return new oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function jm(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Da||l===Na,u=l===Bi||l===zi;if(c||u){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new yo(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new yo(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function t0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Hi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function e0(s,t,e,n){let i={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete i[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,e.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)t.update(h[f],s.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,m=d.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let x=0,v=b.length;x<v;x+=3){let S=b[x+0],w=b[x+1],E=b[x+2];h.push(S,w,w,E,E,S)}}else if(m!==void 0){let b=m.array;_=m.version;for(let x=0,v=b.length/3-1;x<v;x+=3){let S=x+0,w=x+1,E=x+2;h.push(S,w,w,E,E,S)}}else return;let g=new(Ll(h)?Ks:Zs)(h,1);g.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function n0(s,t,e){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*a),e.update(f,n,1)}function c(h,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,h*a,m),e.update(f,n,m))}function u(h,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(h,f,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,_,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*_[b];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function i0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function s0(s,t,e){let n=new WeakMap,i=new le;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let M=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],x=0;f===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let v=o.attributes.position.count*x,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*S*4*d),E=new Ni(w,v,S,d);E.type=Tn,E.needsUpdate=!0;let A=x*4;for(let y=0;y<d;y++){let I=g[y],D=p[y],O=b[y],k=v*S*4*y;for(let Y=0;Y<I.count;Y++){let G=Y*A;f===!0&&(i.fromBufferAttribute(I,Y),w[k+G+0]=i.x,w[k+G+1]=i.y,w[k+G+2]=i.z,w[k+G+3]=0),m===!0&&(i.fromBufferAttribute(D,Y),w[k+G+4]=i.x,w[k+G+5]=i.y,w[k+G+6]=i.z,w[k+G+7]=0),_===!0&&(i.fromBufferAttribute(O,Y),w[k+G+8]=i.x,w[k+G+9]=i.y,w[k+G+10]=i.z,w[k+G+11]=O.itemSize===4?i.w:1)}}h={count:d,texture:E,size:new Lt(v,S)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function r0(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=t.get(l,u);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return d}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var mu=new Le,Jh=new ir(1,1),gu=new Ni,xu=new la,_u=new Qs,Qh=[],jh=[],tu=new Float32Array(16),eu=new Float32Array(9),nu=new Float32Array(4);function Es(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Qh[i];if(r===void 0&&(r=new Float32Array(i),Qh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Te(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ae(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function So(s,t){let e=jh[t];e===void 0&&(e=new Int32Array(t),jh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function a0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function o0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2fv(this.addr,t),Ae(e,t)}}function l0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;s.uniform3fv(this.addr,t),Ae(e,t)}}function c0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4fv(this.addr,t),Ae(e,t)}}function h0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;nu.set(n),s.uniformMatrix2fv(this.addr,!1,nu),Ae(e,n)}}function u0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;eu.set(n),s.uniformMatrix3fv(this.addr,!1,eu),Ae(e,n)}}function d0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;tu.set(n),s.uniformMatrix4fv(this.addr,!1,tu),Ae(e,n)}}function f0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function p0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2iv(this.addr,t),Ae(e,t)}}function m0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3iv(this.addr,t),Ae(e,t)}}function g0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4iv(this.addr,t),Ae(e,t)}}function x0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function _0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2uiv(this.addr,t),Ae(e,t)}}function v0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3uiv(this.addr,t),Ae(e,t)}}function y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4uiv(this.addr,t),Ae(e,t)}}function M0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Jh.compareFunction=Rl,r=Jh):r=mu,e.setTexture2D(t||r,i)}function S0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||xu,i)}function b0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||_u,i)}function E0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||gu,i)}function w0(s){switch(s){case 5126:return a0;case 35664:return o0;case 35665:return l0;case 35666:return c0;case 35674:return h0;case 35675:return u0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return x0;case 36294:return _0;case 36295:return v0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return E0}}function T0(s,t){s.uniform1fv(this.addr,t)}function A0(s,t){let e=Es(t,this.size,2);s.uniform2fv(this.addr,e)}function R0(s,t){let e=Es(t,this.size,3);s.uniform3fv(this.addr,e)}function C0(s,t){let e=Es(t,this.size,4);s.uniform4fv(this.addr,e)}function I0(s,t){let e=Es(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function P0(s,t){let e=Es(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function L0(s,t){let e=Es(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function D0(s,t){s.uniform1iv(this.addr,t)}function N0(s,t){s.uniform2iv(this.addr,t)}function U0(s,t){s.uniform3iv(this.addr,t)}function F0(s,t){s.uniform4iv(this.addr,t)}function O0(s,t){s.uniform1uiv(this.addr,t)}function B0(s,t){s.uniform2uiv(this.addr,t)}function z0(s,t){s.uniform3uiv(this.addr,t)}function k0(s,t){s.uniform4uiv(this.addr,t)}function H0(s,t,e){let n=this.cache,i=t.length,r=So(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||mu,r[a])}function V0(s,t,e){let n=this.cache,i=t.length,r=So(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||xu,r[a])}function G0(s,t,e){let n=this.cache,i=t.length,r=So(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||_u,r[a])}function W0(s,t,e){let n=this.cache,i=t.length,r=So(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||gu,r[a])}function X0(s){switch(s){case 5126:return T0;case 35664:return A0;case 35665:return R0;case 35666:return C0;case 35674:return I0;case 35675:return P0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return N0;case 35668:case 35672:return U0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return z0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return W0}}var Gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w0(e.type)}},Wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X0(e.type)}},Xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function iu(s,t){s.seq.push(t),s.map[t.id]=t}function q0(s,t,e){let n=s.name,i=n.length;for(Vl.lastIndex=0;;){let r=Vl.exec(n),a=Vl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){iu(e,c===void 0?new Gl(o,s,t):new Wl(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Xl(o),iu(e,d)),e=d}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);q0(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function su(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Y0=37297,$0=0;function Z0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ru=new Nt;function K0(s){Zt._getMatrix(ru,Zt.workingColorSpace,s);let t=`mat3( ${ru.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(s)){case Vs:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function au(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Z0(s.getShaderSource(t),a)}else return i}function J0(s,t){let e=K0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Q0(s,t){let e;switch(t){case mh:e="Linear";break;case gh:e="Reinhard";break;case xh:e="Cineon";break;case _h:e="ACESFilmic";break;case yh:e="AgX";break;case Mh:e="Neutral";break;case vh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vo=new N;function j0(){Zt.getLuminanceCoefficients(vo);let s=vo.x.toFixed(4),t=vo.y.toFixed(4),e=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function eg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ng(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function _r(s){return s!==""}function ou(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(s){return s.replace(ig,rg)}var sg=new Map;function rg(s,t){let e=Ot[t];if(e===void 0){let n=sg.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ql(e)}var ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cu(s){return s.replace(ag,og)}function og(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function hu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function lg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===pl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function cg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Bi:case zi:t="ENVMAP_TYPE_CUBE";break;case ur:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case zi:t="ENVMAP_MODE_REFRACTION";break}return t}function ug(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case xl:t="ENVMAP_BLENDING_MULTIPLY";break;case fh:t="ENVMAP_BLENDING_MIX";break;case ph:t="ENVMAP_BLENDING_ADD";break}return t}function dg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function fg(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=lg(e),c=cg(e),u=hg(e),d=ug(e),h=dg(e),f=tg(e),m=eg(r),_=i.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_r).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(g=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Ot.tonemapping_pars_fragment:"",e.toneMapping!==ri?Q0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,J0("linearToOutputTexel",e.outputColorSpace),j0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),a=ql(a),a=ou(a,e),a=lu(a,e),o=ql(o),o=ou(o,e),o=lu(o,e),a=cu(a),o=cu(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+g+a,v=b+p+o,S=su(i,i.VERTEX_SHADER,x),w=su(i,i.FRAGMENT_SHADER,v);i.attachShader(_,S),i.attachShader(_,w),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(I){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(S).trim(),k=i.getShaderInfoLog(w).trim(),Y=!0,G=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,S,w);else{let tt=au(i,S,"vertex"),X=au(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+tt+`
`+X)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||k==="")&&(G=!1);G&&(I.diagnostics={runnable:Y,programLog:D,vertexShader:{log:O,prefix:g},fragmentShader:{log:k,prefix:p}})}i.deleteShader(S),i.deleteShader(w),A=new bs(i,_),M=ng(i,_)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,Y0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}var pg=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $l(t),e.set(t,n)),n}},$l=class{constructor(t){this.id=pg++,this.code=t,this.usedTimes=0}};function mg(s,t,e,n,i,r,a){let o=new Ys,l=new Yl,c=new Set,u=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,y,I,D,O){let k=D.fog,Y=O.geometry,G=M.isMeshStandardMaterial?D.environment:null,tt=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),X=tt&&tt.mapping===ur?tt.image.height:null,rt=m[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let it=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vt=it!==void 0?it.length:0,Bt=0;Y.morphAttributes.position!==void 0&&(Bt=1),Y.morphAttributes.normal!==void 0&&(Bt=2),Y.morphAttributes.color!==void 0&&(Bt=3);let ce,Z,nt,xt;if(rt){let ie=kn[rt];ce=ie.vertexShader,Z=ie.fragmentShader}else ce=M.vertexShader,Z=M.fragmentShader,l.update(M),nt=l.getVertexShaderID(M),xt=l.getFragmentShaderID(M);let lt=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),Dt=O.isInstancedMesh===!0,zt=O.isBatchedMesh===!0,ge=!!M.map,qt=!!M.matcap,Me=!!tt,L=!!M.aoMap,cn=!!M.lightMap,Gt=!!M.bumpMap,Wt=!!M.normalMap,yt=!!M.displacementMap,ue=!!M.emissiveMap,Mt=!!M.metalnessMap,P=!!M.roughnessMap,T=M.anisotropy>0,z=M.clearcoat>0,K=M.dispersion>0,Q=M.iridescence>0,$=M.sheen>0,_t=M.transmission>0,ct=T&&!!M.anisotropyMap,ft=z&&!!M.clearcoatMap,Yt=z&&!!M.clearcoatNormalMap,et=z&&!!M.clearcoatRoughnessMap,pt=Q&&!!M.iridescenceMap,wt=Q&&!!M.iridescenceThicknessMap,Rt=$&&!!M.sheenColorMap,mt=$&&!!M.sheenRoughnessMap,Xt=!!M.specularMap,Ft=!!M.specularColorMap,he=!!M.specularIntensityMap,U=_t&&!!M.transmissionMap,at=_t&&!!M.thicknessMap,W=!!M.gradientMap,J=!!M.alphaMap,ut=M.alphaTest>0,ht=!!M.alphaHash,Ut=!!M.extensions,ve=ri;M.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ve=s.toneMapping);let Fe={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:ce,fragmentShader:Z,defines:M.defines,customVertexShaderID:nt,customFragmentShaderID:xt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:zt,batchingColor:zt&&O._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&O.instanceColor!==null,instancingMorph:Dt&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:He,alphaToCoverage:!!M.alphaToCoverage,map:ge,matcap:qt,envMap:Me,envMapMode:Me&&tt.mapping,envMapCubeUVHeight:X,aoMap:L,lightMap:cn,bumpMap:Gt,normalMap:Wt,displacementMap:h&&yt,emissiveMap:ue,normalMapObjectSpace:Wt&&M.normalMapType===Th,normalMapTangentSpace:Wt&&M.normalMapType===wh,metalnessMap:Mt,roughnessMap:P,anisotropy:T,anisotropyMap:ct,clearcoat:z,clearcoatMap:ft,clearcoatNormalMap:Yt,clearcoatRoughnessMap:et,dispersion:K,iridescence:Q,iridescenceMap:pt,iridescenceThicknessMap:wt,sheen:$,sheenColorMap:Rt,sheenRoughnessMap:mt,specularMap:Xt,specularColorMap:Ft,specularIntensityMap:he,transmission:_t,transmissionMap:U,thicknessMap:at,gradientMap:W,opaque:M.transparent===!1&&M.blending===Ii&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:ut,alphaHash:ht,combine:M.combine,mapUv:ge&&_(M.map.channel),aoMapUv:L&&_(M.aoMap.channel),lightMapUv:cn&&_(M.lightMap.channel),bumpMapUv:Gt&&_(M.bumpMap.channel),normalMapUv:Wt&&_(M.normalMap.channel),displacementMapUv:yt&&_(M.displacementMap.channel),emissiveMapUv:ue&&_(M.emissiveMap.channel),metalnessMapUv:Mt&&_(M.metalnessMap.channel),roughnessMapUv:P&&_(M.roughnessMap.channel),anisotropyMapUv:ct&&_(M.anisotropyMap.channel),clearcoatMapUv:ft&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:mt&&_(M.sheenRoughnessMap.channel),specularMapUv:Xt&&_(M.specularMap.channel),specularColorMapUv:Ft&&_(M.specularColorMap.channel),specularIntensityMapUv:he&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:at&&_(M.thicknessMap.channel),alphaMapUv:J&&_(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Wt||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(ge||J),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:At,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Bt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ve,decodeVideoTexture:ge&&M.map.isVideoTexture===!0&&Zt.getTransfer(M.map.colorSpace)===re,decodeVideoTextureEmissive:ue&&M.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(M.emissiveMap.colorSpace)===re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Se,flipSided:M.side===De,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ut&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&M.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)y.push(I),y.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(b(y,M),x(y,M),y.push(s.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let y=m[M.type],I;if(y){let D=kn[y];I=zh.clone(D.uniforms)}else I=M.uniforms;return I}function S(M,y){let I;for(let D=0,O=u.length;D<O;D++){let k=u[D];if(k.cacheKey===y){I=k,++I.usedTimes;break}}return I===void 0&&(I=new fg(s,y,M,r),u.push(I)),I}function w(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function E(M){l.remove(M)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:A}}function gg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function xg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function uu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function du(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,h,f,m,_,g){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},s[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function o(d,h,f,m,_,g){let p=a(d,h,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(d,h,f,m,_,g){let p=a(d,h,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,h){e.length>1&&e.sort(d||xg),n.length>1&&n.sort(h||uu),i.length>1&&i.sort(h||uu)}function u(){for(let d=t,h=s.length;d<h;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:u,sort:c}}function _g(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new du,s.set(n,[a])):i>=r.length?(a=new du,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function vg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new It};break;case"SpotLight":e={position:new N,direction:new N,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function yg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Mg=0;function Sg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function bg(s){let t=new vg,e=yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,r=new ae,a=new ae;function o(c){let u=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,b=0,x=0,v=0,S=0,w=0,E=0;c.sort(Sg);for(let M=0,y=c.length;M<y;M++){let I=c[M],D=I.color,O=I.intensity,k=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=D.r*O,d+=D.g*O,h+=D.b*O;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],O);E++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let tt=I.shadow,X=e.get(I);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=G,f++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(D).multiplyScalar(O),G.distance=k,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;let tt=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,tt.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=tt.matrix,I.castShadow){let X=e.get(I);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=Y,v++}_++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(D).multiplyScalar(O),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=G,g++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let tt=I.shadow,X=e.get(I);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,X.shadowCameraNear=tt.camera.near,X.shadowCameraFar=tt.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=I.shadow.matrix,x++}n.point[m]=G,m++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(O),G.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=G,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let A=n.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==x||A.numSpotShadows!==v||A.numSpotMaps!==S||A.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,A.directionalLength=f,A.pointLength=m,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=x,A.numSpotShadows=v,A.numSpotMaps=S,A.numLightProbes=E,n.version=Mg++)}function l(c,u){let d=0,h=0,f=0,m=0,_=0,g=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let x=c[p];if(x.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(x.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function fu(s){let t=new bg(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Eg(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new fu(s),t.set(i,[o])):r>=a.length?(o=new fu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`;function Ag(s,t,e){let n=new er,i=new Lt,r=new Lt,a=new le,o=new da({depthPacking:Eh}),l=new fa,c={},u=e.maxTextureSize,d={[En]:De,[De]:En,[Se]:Se},h=new oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:wg,fragmentShader:Tg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new _e;m.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pl;let p=this.type;this.render=function(w,E,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let M=s.getRenderTarget(),y=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(si),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==Bn&&this.type===Bn,k=p===Bn&&this.type!==Bn;for(let Y=0,G=w.length;Y<G;Y++){let tt=w[Y],X=tt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let rt=X.getFrameExtents();if(i.multiply(rt),r.copy(X.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/rt.x),i.x=r.x*rt.x,X.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/rt.y),i.y=r.y*rt.y,X.mapSize.y=r.y)),X.map===null||O===!0||k===!0){let vt=this.type!==Bn?{minFilter:Qe,magFilter:Qe}:{};X.map!==null&&X.map.dispose(),X.map=new Nn(i.x,i.y,vt),X.map.texture.name=tt.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let it=X.getViewportCount();for(let vt=0;vt<it;vt++){let Bt=X.getViewport(vt);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),D.viewport(a),X.updateMatrices(tt,vt),n=X.getFrustum(),v(E,A,X.camera,tt,this.type)}X.isPointLightShadow!==!0&&this.type===Bn&&b(X,A),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(M,y,I)};function b(w,E){let A=t.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Nn(i.x,i.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,A,h,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,A,f,_,null)}function x(w,E,A,M){let y=null,I=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)y=I;else if(y=A.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let D=y.uuid,O=E.uuid,k=c[D];k===void 0&&(k={},c[D]=k);let Y=k[O];Y===void 0&&(Y=y.clone(),k[O]=Y,E.addEventListener("dispose",S)),y=Y}if(y.visible=E.visible,y.wireframe=E.wireframe,M===Bn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:d[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=s.properties.get(y);D.light=A}return y}function v(w,E,A,M,y){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Bn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let O=t.update(w),k=w.material;if(Array.isArray(k)){let Y=O.groups;for(let G=0,tt=Y.length;G<tt;G++){let X=Y[G],rt=k[X.materialIndex];if(rt&&rt.visible){let it=x(w,rt,M,y);w.onBeforeShadow(s,w,E,A,O,it,X),s.renderBufferDirect(A,null,O,it,w,X),w.onAfterShadow(s,w,E,A,O,it,X)}}}else if(k.visible){let Y=x(w,k,M,y);w.onBeforeShadow(s,w,E,A,O,Y,null),s.renderBufferDirect(A,null,O,Y,w,null),w.onAfterShadow(s,w,E,A,O,Y,null)}}let D=w.children;for(let O=0,k=D.length;O<k;O++)v(D[O],E,A,M,y)}function S(w){w.target.removeEventListener("dispose",S);for(let A in c){let M=c[A],y=w.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var Rg={[Ta]:Aa,[Ra]:Pa,[Ca]:La,[Pi]:Ia,[Aa]:Ta,[Pa]:Ra,[La]:Ca,[Ia]:Pi};function Cg(s,t){function e(){let U=!1,at=new le,W=null,J=new le(0,0,0,0);return{setMask:function(ut){W!==ut&&!U&&(s.colorMask(ut,ut,ut,ut),W=ut)},setLocked:function(ut){U=ut},setClear:function(ut,ht,Ut,ve,Fe){Fe===!0&&(ut*=ve,ht*=ve,Ut*=ve),at.set(ut,ht,Ut,ve),J.equals(at)===!1&&(s.clearColor(ut,ht,Ut,ve),J.copy(at))},reset:function(){U=!1,W=null,J.set(-1,0,0,0)}}}function n(){let U=!1,at=!1,W=null,J=null,ut=null;return{setReversed:function(ht){if(at!==ht){let Ut=t.get("EXT_clip_control");at?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);let ve=ut;ut=null,this.setClear(ve)}at=ht},getReversed:function(){return at},setTest:function(ht){ht?lt(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(ht){W!==ht&&!U&&(s.depthMask(ht),W=ht)},setFunc:function(ht){if(at&&(ht=Rg[ht]),J!==ht){switch(ht){case Ta:s.depthFunc(s.NEVER);break;case Aa:s.depthFunc(s.ALWAYS);break;case Ra:s.depthFunc(s.LESS);break;case Pi:s.depthFunc(s.LEQUAL);break;case Ca:s.depthFunc(s.EQUAL);break;case Ia:s.depthFunc(s.GEQUAL);break;case Pa:s.depthFunc(s.GREATER);break;case La:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=ht}},setLocked:function(ht){U=ht},setClear:function(ht){ut!==ht&&(at&&(ht=1-ht),s.clearDepth(ht),ut=ht)},reset:function(){U=!1,W=null,J=null,ut=null,at=!1}}}function i(){let U=!1,at=null,W=null,J=null,ut=null,ht=null,Ut=null,ve=null,Fe=null;return{setTest:function(ie){U||(ie?lt(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(ie){at!==ie&&!U&&(s.stencilMask(ie),at=ie)},setFunc:function(ie,_n,Wn){(W!==ie||J!==_n||ut!==Wn)&&(s.stencilFunc(ie,_n,Wn),W=ie,J=_n,ut=Wn)},setOp:function(ie,_n,Wn){(ht!==ie||Ut!==_n||ve!==Wn)&&(s.stencilOp(ie,_n,Wn),ht=ie,Ut=_n,ve=Wn)},setLocked:function(ie){U=ie},setClear:function(ie){Fe!==ie&&(s.clearStencil(ie),Fe=ie)},reset:function(){U=!1,at=null,W=null,J=null,ut=null,ht=null,Ut=null,ve=null,Fe=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,x=null,v=null,S=null,w=null,E=new It(0,0,0),A=0,M=!1,y=null,I=null,D=null,O=null,k=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=tt>=2);let rt=null,it={},vt=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),ce=new le().fromArray(vt),Z=new le().fromArray(Bt);function nt(U,at,W,J){let ut=new Uint8Array(4),ht=s.createTexture();s.bindTexture(U,ht),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<W;Ut++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(at+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return ht}let xt={};xt[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(s.DEPTH_TEST),a.setFunc(Pi),Gt(!1),Wt(fl),lt(s.CULL_FACE),L(si);function lt(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function At(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function Dt(U,at){return d[U]!==at?(s.bindFramebuffer(U,at),d[U]=at,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=at),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=at),!0):!1}function zt(U,at){let W=f,J=!1;if(U){W=h.get(at),W===void 0&&(W=[],h.set(at,W));let ut=U.textures;if(W.length!==ut.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Ut=ut.length;ht<Ut;ht++)W[ht]=s.COLOR_ATTACHMENT0+ht;W.length=ut.length,J=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,J=!0);J&&s.drawBuffers(W)}function ge(U){return m!==U?(s.useProgram(U),m=U,!0):!1}let qt={[fi]:s.FUNC_ADD,[Kc]:s.FUNC_SUBTRACT,[Jc]:s.FUNC_REVERSE_SUBTRACT};qt[Qc]=s.MIN,qt[jc]=s.MAX;let Me={[th]:s.ZERO,[eh]:s.ONE,[nh]:s.SRC_COLOR,[ea]:s.SRC_ALPHA,[lh]:s.SRC_ALPHA_SATURATE,[ah]:s.DST_COLOR,[sh]:s.DST_ALPHA,[ih]:s.ONE_MINUS_SRC_COLOR,[na]:s.ONE_MINUS_SRC_ALPHA,[oh]:s.ONE_MINUS_DST_COLOR,[rh]:s.ONE_MINUS_DST_ALPHA,[ch]:s.CONSTANT_COLOR,[hh]:s.ONE_MINUS_CONSTANT_COLOR,[uh]:s.CONSTANT_ALPHA,[dh]:s.ONE_MINUS_CONSTANT_ALPHA};function L(U,at,W,J,ut,ht,Ut,ve,Fe,ie){if(U===si){_===!0&&(At(s.BLEND),_=!1);return}if(_===!1&&(lt(s.BLEND),_=!0),U!==Zc){if(U!==g||ie!==M){if((p!==fi||v!==fi)&&(s.blendEquation(s.FUNC_ADD),p=fi,v=fi),ie)switch(U){case Ii:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gi:s.blendFunc(s.ONE,s.ONE);break;case ml:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ml:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,x=null,S=null,w=null,E.set(0,0,0),A=0,g=U,M=ie}return}ut=ut||at,ht=ht||W,Ut=Ut||J,(at!==p||ut!==v)&&(s.blendEquationSeparate(qt[at],qt[ut]),p=at,v=ut),(W!==b||J!==x||ht!==S||Ut!==w)&&(s.blendFuncSeparate(Me[W],Me[J],Me[ht],Me[Ut]),b=W,x=J,S=ht,w=Ut),(ve.equals(E)===!1||Fe!==A)&&(s.blendColor(ve.r,ve.g,ve.b,Fe),E.copy(ve),A=Fe),g=U,M=!1}function cn(U,at){U.side===Se?At(s.CULL_FACE):lt(s.CULL_FACE);let W=U.side===De;at&&(W=!W),Gt(W),U.blending===Ii&&U.transparent===!1?L(si):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let J=U.stencilWrite;o.setTest(J),J&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ue(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(U){y!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),y=U)}function Wt(U){U!==qc?(lt(s.CULL_FACE),U!==I&&(U===fl?s.cullFace(s.BACK):U===Yc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),I=U}function yt(U){U!==D&&(G&&s.lineWidth(U),D=U)}function ue(U,at,W){U?(lt(s.POLYGON_OFFSET_FILL),(O!==at||k!==W)&&(s.polygonOffset(at,W),O=at,k=W)):At(s.POLYGON_OFFSET_FILL)}function Mt(U){U?lt(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function P(U){U===void 0&&(U=s.TEXTURE0+Y-1),rt!==U&&(s.activeTexture(U),rt=U)}function T(U,at,W){W===void 0&&(rt===null?W=s.TEXTURE0+Y-1:W=rt);let J=it[W];J===void 0&&(J={type:void 0,texture:void 0},it[W]=J),(J.type!==U||J.texture!==at)&&(rt!==W&&(s.activeTexture(W),rt=W),s.bindTexture(U,at||xt[U]),J.type=U,J.texture=at)}function z(){let U=it[rt];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(U){ce.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),ce.copy(U))}function mt(U){Z.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function Xt(U,at){let W=c.get(at);W===void 0&&(W=new WeakMap,c.set(at,W));let J=W.get(U);J===void 0&&(J=s.getUniformBlockIndex(at,U.name),W.set(U,J))}function Ft(U,at){let J=c.get(at).get(U);l.get(at)!==J&&(s.uniformBlockBinding(at,J,U.__bindingPointIndex),l.set(at,J))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},rt=null,it={},d={},h=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,x=null,v=null,S=null,w=null,E=new It(0,0,0),A=0,M=!1,y=null,I=null,D=null,O=null,k=null,ce.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:At,bindFramebuffer:Dt,drawBuffers:zt,useProgram:ge,setBlending:L,setMaterial:cn,setFlipSided:Gt,setCullFace:Wt,setLineWidth:yt,setPolygonOffset:ue,setScissorTest:Mt,activeTexture:P,bindTexture:T,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:pt,texImage3D:wt,updateUBOMapping:Xt,uniformBlockBinding:Ft,texStorage2D:Yt,texStorage3D:et,texSubImage2D:$,texSubImage3D:_t,compressedTexSubImage2D:ct,compressedTexSubImage3D:ft,scissor:Rt,viewport:mt,reset:he}}function Ig(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return f?new OffscreenCanvas(P,T):Ws("canvas")}function _(P,T,z){let K=1,Q=Mt(P);if((Q.width>z||Q.height>z)&&(K=z/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let $=Math.floor(K*Q.width),_t=Math.floor(K*Q.height);d===void 0&&(d=m($,_t));let ct=T?m($,_t):d;return ct.width=$,ct.height=_t,ct.getContext("2d").drawImage(P,0,0,$,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+_t+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(P,T,z,K,Q=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=T;if(T===s.RED&&(z===s.FLOAT&&($=s.R32F),z===s.HALF_FLOAT&&($=s.R16F),z===s.UNSIGNED_BYTE&&($=s.R8)),T===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.R8UI),z===s.UNSIGNED_SHORT&&($=s.R16UI),z===s.UNSIGNED_INT&&($=s.R32UI),z===s.BYTE&&($=s.R8I),z===s.SHORT&&($=s.R16I),z===s.INT&&($=s.R32I)),T===s.RG&&(z===s.FLOAT&&($=s.RG32F),z===s.HALF_FLOAT&&($=s.RG16F),z===s.UNSIGNED_BYTE&&($=s.RG8)),T===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RG8UI),z===s.UNSIGNED_SHORT&&($=s.RG16UI),z===s.UNSIGNED_INT&&($=s.RG32UI),z===s.BYTE&&($=s.RG8I),z===s.SHORT&&($=s.RG16I),z===s.INT&&($=s.RG32I)),T===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGB8UI),z===s.UNSIGNED_SHORT&&($=s.RGB16UI),z===s.UNSIGNED_INT&&($=s.RGB32UI),z===s.BYTE&&($=s.RGB8I),z===s.SHORT&&($=s.RGB16I),z===s.INT&&($=s.RGB32I)),T===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGBA8UI),z===s.UNSIGNED_SHORT&&($=s.RGBA16UI),z===s.UNSIGNED_INT&&($=s.RGBA32UI),z===s.BYTE&&($=s.RGBA8I),z===s.SHORT&&($=s.RGBA16I),z===s.INT&&($=s.RGBA32I)),T===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),T===s.RGBA){let _t=Q?Vs:Zt.getTransfer(K);z===s.FLOAT&&($=s.RGBA32F),z===s.HALF_FLOAT&&($=s.RGBA16F),z===s.UNSIGNED_BYTE&&($=_t===re?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(P,T){let z;return P?T===null||T===xi||T===ki?z=s.DEPTH24_STENCIL8:T===Tn?z=s.DEPTH32F_STENCIL8:T===vs&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===xi||T===ki?z=s.DEPTH_COMPONENT24:T===Tn?z=s.DEPTH_COMPONENT32F:T===vs&&(z=s.DEPTH_COMPONENT16),z}function S(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qe&&P.minFilter!==ke?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function w(P){let T=P.target;T.removeEventListener("dispose",w),A(T),T.isVideoTexture&&u.delete(T)}function E(P){let T=P.target;T.removeEventListener("dispose",E),y(T)}function A(P){let T=n.get(P);if(T.__webglInit===void 0)return;let z=P.source,K=h.get(z);if(K){let Q=K[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(P),Object.keys(K).length===0&&h.delete(z)}n.remove(P)}function M(P){let T=n.get(P);s.deleteTexture(T.__webglTexture);let z=P.source,K=h.get(z);delete K[T.__cacheKey],a.memory.textures--}function y(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let Q=0;Q<T.__webglFramebuffer[K].length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[K][Q]);else s.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)s.deleteFramebuffer(T.__webglFramebuffer[K]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let z=P.textures;for(let K=0,Q=z.length;K<Q;K++){let $=n.get(z[K]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(z[K])}n.remove(P)}let I=0;function D(){I=0}function O(){let P=I;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),I+=1,P}function k(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Y(P,T){let z=n.get(P);if(P.isVideoTexture&&yt(P),P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,P,T);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+T)}function G(P,T){let z=n.get(P);if(P.version>0&&z.__version!==P.version){Z(z,P,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+T)}function tt(P,T){let z=n.get(P);if(P.version>0&&z.__version!==P.version){Z(z,P,T);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+T)}function X(P,T){let z=n.get(P);if(P.version>0&&z.__version!==P.version){nt(z,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+T)}let rt={[Li]:s.REPEAT,[Ln]:s.CLAMP_TO_EDGE,[ia]:s.MIRRORED_REPEAT},it={[Qe]:s.NEAREST,[Sh]:s.NEAREST_MIPMAP_NEAREST,[dr]:s.NEAREST_MIPMAP_LINEAR,[ke]:s.LINEAR,[Ua]:s.LINEAR_MIPMAP_NEAREST,[ln]:s.LINEAR_MIPMAP_LINEAR},vt={[Ah]:s.NEVER,[Dh]:s.ALWAYS,[Rh]:s.LESS,[Rl]:s.LEQUAL,[Ch]:s.EQUAL,[Lh]:s.GEQUAL,[Ih]:s.GREATER,[Ph]:s.NOTEQUAL};function Bt(P,T){if(T.type===Tn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ke||T.magFilter===Ua||T.magFilter===dr||T.magFilter===ln||T.minFilter===ke||T.minFilter===Ua||T.minFilter===dr||T.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,rt[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,rt[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,rt[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,it[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,it[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,vt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qe||T.minFilter!==dr&&T.minFilter!==ln||T.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ce(P,T){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",w));let K=T.source,Q=h.get(K);Q===void 0&&(Q={},h.set(K,Q));let $=k(T);if($!==P.__cacheKey){Q[$]===void 0&&(Q[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[$].usedTimes++;let _t=Q[P.__cacheKey];_t!==void 0&&(Q[P.__cacheKey].usedTimes--,_t.usedTimes===0&&M(T)),P.__cacheKey=$,P.__webglTexture=Q[$].texture}return z}function Z(P,T,z){let K=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=s.TEXTURE_3D);let Q=ce(P,T),$=T.source;e.bindTexture(K,P.__webglTexture,s.TEXTURE0+z);let _t=n.get($);if($.version!==_t.__version||Q===!0){e.activeTexture(s.TEXTURE0+z);let ct=Zt.getPrimaries(Zt.workingColorSpace),ft=T.colorSpace===gn?null:Zt.getPrimaries(T.colorSpace),Yt=T.colorSpace===gn||ct===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let et=_(T.image,!1,i.maxTextureSize);et=ue(T,et);let pt=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),Rt=x(T.internalFormat,pt,wt,T.colorSpace,T.isVideoTexture);Bt(K,T);let mt,Xt=T.mipmaps,Ft=T.isVideoTexture!==!0,he=_t.__version===void 0||Q===!0,U=$.dataReady,at=S(T,et);if(T.isDepthTexture)Rt=v(T.format===Di,T.type),he&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,Rt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,Rt,et.width,et.height,0,pt,wt,null));else if(T.isDataTexture)if(Xt.length>0){Ft&&he&&e.texStorage2D(s.TEXTURE_2D,at,Rt,Xt[0].width,Xt[0].height);for(let W=0,J=Xt.length;W<J;W++)mt=Xt[W],Ft?U&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,mt.width,mt.height,pt,wt,mt.data):e.texImage2D(s.TEXTURE_2D,W,Rt,mt.width,mt.height,0,pt,wt,mt.data);T.generateMipmaps=!1}else Ft?(he&&e.texStorage2D(s.TEXTURE_2D,at,Rt,et.width,et.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,pt,wt,et.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,et.width,et.height,0,pt,wt,et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ft&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Rt,Xt[0].width,Xt[0].height,et.depth);for(let W=0,J=Xt.length;W<J;W++)if(mt=Xt[W],T.format!==Ye)if(pt!==null)if(Ft){if(U)if(T.layerUpdates.size>0){let ut=Fl(mt.width,mt.height,T.format,T.type);for(let ht of T.layerUpdates){let Ut=mt.data.subarray(ht*ut/mt.data.BYTES_PER_ELEMENT,(ht+1)*ut/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ht,mt.width,mt.height,1,pt,Ut)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,mt.width,mt.height,et.depth,pt,mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Rt,mt.width,mt.height,et.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,mt.width,mt.height,et.depth,pt,wt,mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,Rt,mt.width,mt.height,et.depth,0,pt,wt,mt.data)}else{Ft&&he&&e.texStorage2D(s.TEXTURE_2D,at,Rt,Xt[0].width,Xt[0].height);for(let W=0,J=Xt.length;W<J;W++)mt=Xt[W],T.format!==Ye?pt!==null?Ft?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(s.TEXTURE_2D,W,Rt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?U&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,mt.width,mt.height,pt,wt,mt.data):e.texImage2D(s.TEXTURE_2D,W,Rt,mt.width,mt.height,0,pt,wt,mt.data)}else if(T.isDataArrayTexture)if(Ft){if(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Rt,et.width,et.height,et.depth),U)if(T.layerUpdates.size>0){let W=Fl(et.width,et.height,T.format,T.type);for(let J of T.layerUpdates){let ut=et.data.subarray(J*W/et.data.BYTES_PER_ELEMENT,(J+1)*W/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,pt,wt,ut)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,pt,wt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,et.width,et.height,et.depth,0,pt,wt,et.data);else if(T.isData3DTexture)Ft?(he&&e.texStorage3D(s.TEXTURE_3D,at,Rt,et.width,et.height,et.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,pt,wt,et.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,et.width,et.height,et.depth,0,pt,wt,et.data);else if(T.isFramebufferTexture){if(he)if(Ft)e.texStorage2D(s.TEXTURE_2D,at,Rt,et.width,et.height);else{let W=et.width,J=et.height;for(let ut=0;ut<at;ut++)e.texImage2D(s.TEXTURE_2D,ut,Rt,W,J,0,pt,wt,null),W>>=1,J>>=1}}else if(Xt.length>0){if(Ft&&he){let W=Mt(Xt[0]);e.texStorage2D(s.TEXTURE_2D,at,Rt,W.width,W.height)}for(let W=0,J=Xt.length;W<J;W++)mt=Xt[W],Ft?U&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,pt,wt,mt):e.texImage2D(s.TEXTURE_2D,W,Rt,pt,wt,mt);T.generateMipmaps=!1}else if(Ft){if(he){let W=Mt(et);e.texStorage2D(s.TEXTURE_2D,at,Rt,W.width,W.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,wt,et)}else e.texImage2D(s.TEXTURE_2D,0,Rt,pt,wt,et);g(T)&&p(K),_t.__version=$.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function nt(P,T,z){if(T.image.length!==6)return;let K=ce(P,T),Q=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+z);let $=n.get(Q);if(Q.version!==$.__version||K===!0){e.activeTexture(s.TEXTURE0+z);let _t=Zt.getPrimaries(Zt.workingColorSpace),ct=T.colorSpace===gn?null:Zt.getPrimaries(T.colorSpace),ft=T.colorSpace===gn||_t===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Yt=T.isCompressedTexture||T.image[0].isCompressedTexture,et=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let J=0;J<6;J++)!Yt&&!et?pt[J]=_(T.image[J],!0,i.maxCubemapSize):pt[J]=et?T.image[J].image:T.image[J],pt[J]=ue(T,pt[J]);let wt=pt[0],Rt=r.convert(T.format,T.colorSpace),mt=r.convert(T.type),Xt=x(T.internalFormat,Rt,mt,T.colorSpace),Ft=T.isVideoTexture!==!0,he=$.__version===void 0||K===!0,U=Q.dataReady,at=S(T,wt);Bt(s.TEXTURE_CUBE_MAP,T);let W;if(Yt){Ft&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Xt,wt.width,wt.height);for(let J=0;J<6;J++){W=pt[J].mipmaps;for(let ut=0;ut<W.length;ut++){let ht=W[ut];T.format!==Ye?Rt!==null?Ft?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,ht.width,ht.height,Rt,ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Xt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,ht.width,ht.height,Rt,mt,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Xt,ht.width,ht.height,0,Rt,mt,ht.data)}}}else{if(W=T.mipmaps,Ft&&he){W.length>0&&at++;let J=Mt(pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Xt,J.width,J.height)}for(let J=0;J<6;J++)if(et){Ft?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pt[J].width,pt[J].height,Rt,mt,pt[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xt,pt[J].width,pt[J].height,0,Rt,mt,pt[J].data);for(let ut=0;ut<W.length;ut++){let Ut=W[ut].image[J].image;Ft?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Ut.width,Ut.height,Rt,mt,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Xt,Ut.width,Ut.height,0,Rt,mt,Ut.data)}}else{Ft?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Rt,mt,pt[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xt,Rt,mt,pt[J]);for(let ut=0;ut<W.length;ut++){let ht=W[ut];Ft?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Rt,mt,ht.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Xt,Rt,mt,ht.image[J])}}}g(T)&&p(s.TEXTURE_CUBE_MAP),$.__version=Q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function xt(P,T,z,K,Q,$){let _t=r.convert(z.format,z.colorSpace),ct=r.convert(z.type),ft=x(z.internalFormat,_t,ct,z.colorSpace),Yt=n.get(T),et=n.get(z);if(et.__renderTarget=T,!Yt.__hasExternalTextures){let pt=Math.max(1,T.width>>$),wt=Math.max(1,T.height>>$);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,$,ft,pt,wt,T.depth,0,_t,ct,null):e.texImage2D(Q,$,ft,pt,wt,0,_t,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Wt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,Q,et.__webglTexture,0,Gt(T)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,Q,et.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(P,T,z){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let K=T.depthTexture,Q=K&&K.isDepthTexture?K.type:null,$=v(T.stencilBuffer,Q),_t=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=Gt(T);Wt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,$,T.width,T.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,$,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,$,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,P)}else{let K=T.textures;for(let Q=0;Q<K.length;Q++){let $=K[Q],_t=r.convert($.format,$.colorSpace),ct=r.convert($.type),ft=x($.internalFormat,_t,ct,$.colorSpace),Yt=Gt(T);z&&Wt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,ft,T.width,T.height):Wt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt,ft,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ft,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Y(T.depthTexture,0);let Q=K.__webglTexture,$=Gt(T);if(T.depthTexture.format===Ci)Wt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Di)Wt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Dt(P){let T=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=K}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");At(T.__webglFramebuffer,P)}else if(z){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=s.createRenderbuffer(),lt(T.__webglDepthbuffer[K],P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),lt(T.__webglDepthbuffer,P,!1);else{let K=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function zt(P,T,z){let K=n.get(P);T!==void 0&&xt(K.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Dt(P)}function ge(P){let T=P.texture,z=n.get(P),K=n.get(T);P.addEventListener("dispose",E);let Q=P.textures,$=P.isWebGLCubeRenderTarget===!0,_t=Q.length>1;if(_t||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=T.version,a.memory.textures++),$){z.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[ct]=[];for(let ft=0;ft<T.mipmaps.length;ft++)z.__webglFramebuffer[ct][ft]=s.createFramebuffer()}else z.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let ct=0;ct<T.mipmaps.length;ct++)z.__webglFramebuffer[ct]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(_t)for(let ct=0,ft=Q.length;ct<ft;ct++){let Yt=n.get(Q[ct]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Wt(P)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ct=0;ct<Q.length;ct++){let ft=Q[ct];z.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ct]);let Yt=r.convert(ft.format,ft.colorSpace),et=r.convert(ft.type),pt=x(ft.internalFormat,Yt,et,ft.colorSpace,P.isXRRenderTarget===!0),wt=Gt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,pt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,z.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Bt(s.TEXTURE_CUBE_MAP,T);for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)xt(z.__webglFramebuffer[ct][ft],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ft);else xt(z.__webglFramebuffer[ct],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(T)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let ct=0,ft=Q.length;ct<ft;ct++){let Yt=Q[ct],et=n.get(Yt);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),Bt(s.TEXTURE_2D,Yt),xt(z.__webglFramebuffer,P,Yt,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),g(Yt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),Bt(ct,T),T.mipmaps&&T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)xt(z.__webglFramebuffer[ft],P,T,s.COLOR_ATTACHMENT0,ct,ft);else xt(z.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,ct,0);g(T)&&p(ct),e.unbindTexture()}P.depthBuffer&&Dt(P)}function qt(P){let T=P.textures;for(let z=0,K=T.length;z<K;z++){let Q=T[z];if(g(Q)){let $=b(P),_t=n.get(Q).__webglTexture;e.bindTexture($,_t),p($),e.unbindTexture()}}}let Me=[],L=[];function cn(P){if(P.samples>0){if(Wt(P)===!1){let T=P.textures,z=P.width,K=P.height,Q=s.COLOR_BUFFER_BIT,$=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=n.get(P),ct=T.length>1;if(ct)for(let ft=0;ft<T.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let ft=0;ft<T.length;ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[ft]);let Yt=n.get(T[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Yt,0)}s.blitFramebuffer(0,0,z,K,0,0,z,K,Q,s.NEAREST),l===!0&&(Me.length=0,L.length=0,Me.push(s.COLOR_ATTACHMENT0+ft),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Me.push($),L.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let ft=0;ft<T.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,_t.__webglColorRenderbuffer[ft]);let Yt=n.get(T[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,Yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Gt(P){return Math.min(i.maxSamples,P.samples)}function Wt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function yt(P){let T=a.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function ue(P,T){let z=P.colorSpace,K=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==He&&z!==gn&&(Zt.getTransfer(z)===re?(K!==Ye||Q!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function Mt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=tt,this.setTextureCube=X,this.rebindTextures=zt,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=cn,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Wt}function Pg(s,t){function e(n,i=gn){let r,a=Zt.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===Oa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ba)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ml)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===vl)return s.BYTE;if(n===yl)return s.SHORT;if(n===vs)return s.UNSIGNED_SHORT;if(n===Fa)return s.INT;if(n===xi)return s.UNSIGNED_INT;if(n===Tn)return s.FLOAT;if(n===ys)return s.HALF_FLOAT;if(n===Sl)return s.ALPHA;if(n===bl)return s.RGB;if(n===Ye)return s.RGBA;if(n===El)return s.LUMINANCE;if(n===wl)return s.LUMINANCE_ALPHA;if(n===Ci)return s.DEPTH_COMPONENT;if(n===Di)return s.DEPTH_STENCIL;if(n===za)return s.RED;if(n===ka)return s.RED_INTEGER;if(n===Tl)return s.RG;if(n===Ha)return s.RG_INTEGER;if(n===Va)return s.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===$a||n===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===$a)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ka||n===Ja||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===to)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===no)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===io)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===so)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ro)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ao)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===co)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xr||n===ho||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xr)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===fo||n===po||n===mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ki?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Lg={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ng=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Le,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new oe({vertexShader:Dg,fragmentShader:Ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kl=class extends jn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,_=new Zl,g=e.getContextAttributes(),p=null,b=null,x=[],v=[],S=new Lt,w=null,E=new ze;E.viewport=new le;let A=new ze;A.viewport=new le;let M=[E,A],y=new Ea,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=x[Z];return nt===void 0&&(nt=new vr,x[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=x[Z];return nt===void 0&&(nt=new vr,x[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=x[Z];return nt===void 0&&(nt=new vr,x[Z]=nt),nt.getHandSpace()};function O(Z){let nt=v.indexOf(Z.inputSource);if(nt===-1)return;let xt=x[nt];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,c||a),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<x.length;Z++){let nt=v[Z];nt!==null&&(v[Z]=null,x[Z].disconnect(nt))}I=null,D=null,_.reset(),t.setRenderTarget(p),f=null,h=null,d=null,i=null,b=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",k),i.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(S),i.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Nn(f.framebufferWidth,f.framebufferHeight,{format:Ye,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,xt=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?Di:Ci,xt=g.stencil?ki:xi);let At={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=new XRWebGLBinding(i,e),h=d.createProjectionLayer(At),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new Nn(h.textureWidth,h.textureHeight,{format:Ye,type:zn,depthTexture:new ir(h.textureWidth,h.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(Z){for(let nt=0;nt<Z.removed.length;nt++){let xt=Z.removed[nt],lt=v.indexOf(xt);lt>=0&&(v[lt]=null,x[lt].disconnect(xt))}for(let nt=0;nt<Z.added.length;nt++){let xt=Z.added[nt],lt=v.indexOf(xt);if(lt===-1){for(let Dt=0;Dt<x.length;Dt++)if(Dt>=v.length){v.push(xt),lt=Dt;break}else if(v[Dt]===null){v[Dt]=xt,lt=Dt;break}if(lt===-1)break}let At=x[lt];At&&At.connect(xt)}}let G=new N,tt=new N;function X(Z,nt,xt){G.setFromMatrixPosition(nt.matrixWorld),tt.setFromMatrixPosition(xt.matrixWorld);let lt=G.distanceTo(tt),At=nt.projectionMatrix.elements,Dt=xt.projectionMatrix.elements,zt=At[14]/(At[10]-1),ge=At[14]/(At[10]+1),qt=(At[9]+1)/At[5],Me=(At[9]-1)/At[5],L=(At[8]-1)/At[0],cn=(Dt[8]+1)/Dt[0],Gt=zt*L,Wt=zt*cn,yt=lt/(-L+cn),ue=yt*-L;if(nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ue),Z.translateZ(yt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),At[10]===-1)Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Mt=zt+yt,P=ge+yt,T=Gt-ue,z=Wt+(lt-ue),K=qt*ge/P*Mt,Q=Me*ge/P*Mt;Z.projectionMatrix.makePerspective(T,z,K,Q,Mt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function rt(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let nt=Z.near,xt=Z.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(xt=_.depthFar)),y.near=A.near=E.near=nt,y.far=A.far=E.far=xt,(I!==y.near||D!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,D=y.far),E.layers.mask=Z.layers.mask|2,A.layers.mask=Z.layers.mask|4,y.layers.mask=E.layers.mask|A.layers.mask;let lt=Z.parent,At=y.cameras;rt(y,lt);for(let Dt=0;Dt<At.length;Dt++)rt(At[Dt],lt);At.length===2?X(y,E,A):y.projectionMatrix.copy(E.projectionMatrix),it(Z,y,lt)};function it(Z,nt,xt){xt===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ps*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let vt=null;function Bt(Z,nt){if(u=nt.getViewerPose(c||a),m=nt,u!==null){let xt=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let lt=!1;xt.length!==y.cameras.length&&(y.cameras.length=0,lt=!0);for(let Dt=0;Dt<xt.length;Dt++){let zt=xt[Dt],ge=null;if(f!==null)ge=f.getViewport(zt);else{let Me=d.getViewSubImage(h,zt);ge=Me.viewport,Dt===0&&(t.setRenderTargetTextures(b,Me.colorTexture,h.ignoreDepthValues?void 0:Me.depthStencilTexture),t.setRenderTarget(b))}let qt=M[Dt];qt===void 0&&(qt=new ze,qt.layers.enable(Dt),qt.viewport=new le,M[Dt]=qt),qt.matrix.fromArray(zt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(zt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(ge.x,ge.y,ge.width,ge.height),Dt===0&&(y.matrix.copy(qt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),lt===!0&&y.cameras.push(qt)}let At=i.enabledFeatures;if(At&&At.includes("depth-sensing")){let Dt=d.getDepthInformation(xt[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,i.renderState)}}for(let xt=0;xt<x.length;xt++){let lt=v[xt],At=x[xt];lt!==null&&At!==void 0&&At.update(lt,nt,c||a)}vt&&vt(Z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}let ce=new pu;ce.setAnimationLoop(Bt),this.setAnimationLoop=function(Z){vt=Z},this.dispose=function(){}}},Wi=new on,Ug=new ae;function Fg(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Dl(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,b,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,b,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===De&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===De&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),x=b.envMap,v=b.envMapRotation;x&&(g.envMap.value=x,Wi.copy(v),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),g.envMapRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(Wi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===De&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Og(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let v=x.program;n.uniformBlockBinding(b,v)}function c(b,x){let v=i[b.id];v===void 0&&(m(b),v=u(b),i[b.id]=v,b.addEventListener("dispose",g));let S=x.program;n.updateUBOMapping(b,S);let w=t.render.frame;r[b.id]!==w&&(h(b),r[b.id]=w)}function u(b){let x=d();b.__bindingPointIndex=x;let v=s.createBuffer(),S=b.__size,w=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,S,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let x=i[b.id],v=b.uniforms,S=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,E=v.length;w<E;w++){let A=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,y=A.length;M<y;M++){let I=A[M];if(f(I,w,M,S)===!0){let D=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],k=0;for(let Y=0;Y<O.length;Y++){let G=O[Y],tt=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,D+k,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,k),k+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,x,v,S){let w=b.value,E=x+"_"+v;if(S[E]===void 0)return typeof w=="number"||typeof w=="boolean"?S[E]=w:S[E]=w.clone(),!0;{let A=S[E];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return S[E]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function m(b){let x=b.uniforms,v=0,S=16;for(let E=0,A=x.length;E<A;E++){let M=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,I=M.length;y<I;y++){let D=M[y],O=Array.isArray(D.value)?D.value:[D.value];for(let k=0,Y=O.length;k<Y;k++){let G=O[k],tt=_(G),X=v%S,rt=X%tt.boundary,it=X+rt;v+=rt,it!==0&&S-it<tt.storage&&(v+=S-it),D.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=tt.storage}}}let w=v%S;return w>0&&(v+=S-w),b.__size=v,b.__cache={},this}function _(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function g(b){let x=b.target;x.removeEventListener("dispose",g);let v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let b in i)s.deleteBuffer(i[b]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Mo=class{constructor(t={}){let{canvas:e=Nh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,b=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=ri,this.toneMappingExposure=1;let v=this,S=!1,w=0,E=0,A=null,M=-1,y=null,I=new le,D=new le,O=null,k=new It(0),Y=0,G=e.width,tt=e.height,X=1,rt=null,it=null,vt=new le(0,0,G,tt),Bt=new le(0,0,G,tt),ce=!1,Z=new er,nt=!1,xt=!1,lt=new ae,At=new ae,Dt=new N,zt=new le,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Me(){return A===null?X:1}let L=n;function cn(R,F){return e.getContext(R,F)}try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wa}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ht,!1),L===null){let F="webgl2";if(L=cn(F,R),L===null)throw cn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Gt,Wt,yt,ue,Mt,P,T,z,K,Q,$,_t,ct,ft,Yt,et,pt,wt,Rt,mt,Xt,Ft,he,U;function at(){Gt=new t0(L),Gt.init(),Ft=new Pg(L,Gt),Wt=new $m(L,Gt,t,Ft),yt=new Cg(L,Gt),Wt.reverseDepthBuffer&&h&&yt.buffers.depth.setReversed(!0),ue=new i0(L),Mt=new gg,P=new Ig(L,Gt,yt,Mt,Wt,Ft,ue),T=new Km(v),z=new jm(v),K=new hf(L),he=new qm(L,K),Q=new e0(L,K,ue,he),$=new r0(L,Q,K,ue),Rt=new s0(L,Wt,P),et=new Zm(Mt),_t=new mg(v,T,z,Gt,Wt,he,et),ct=new Fg(v,Mt),ft=new _g,Yt=new Eg(Gt),wt=new Xm(v,T,z,yt,$,f,l),pt=new Ag(v,$,Wt),U=new Og(L,ue,Wt,yt),mt=new Ym(L,Gt,ue),Xt=new n0(L,Gt,ue),ue.programs=_t.programs,v.capabilities=Wt,v.extensions=Gt,v.properties=Mt,v.renderLists=ft,v.shadowMap=pt,v.state=yt,v.info=ue}at();let W=new Kl(v,L);this.xr=W,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=Gt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Gt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(G,tt,!1))},this.getSize=function(R){return R.set(G,tt)},this.setSize=function(R,F,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,tt=F,e.width=Math.floor(R*X),e.height=Math.floor(F*X),H===!0&&(e.style.width=R+"px",e.style.height=F+"px"),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(G*X,tt*X).floor()},this.setDrawingBufferSize=function(R,F,H){G=R,tt=F,X=H,e.width=Math.floor(R*H),e.height=Math.floor(F*H),this.setViewport(0,0,R,F)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(vt)},this.setViewport=function(R,F,H,V){R.isVector4?vt.set(R.x,R.y,R.z,R.w):vt.set(R,F,H,V),yt.viewport(I.copy(vt).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(Bt)},this.setScissor=function(R,F,H,V){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,F,H,V),yt.scissor(D.copy(Bt).multiplyScalar(X).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(R){yt.setScissorTest(ce=R)},this.setOpaqueSort=function(R){rt=R},this.setTransparentSort=function(R){it=R},this.getClearColor=function(R){return R.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor.apply(wt,arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha.apply(wt,arguments)},this.clear=function(R=!0,F=!0,H=!0){let V=0;if(R){let B=!1;if(A!==null){let j=A.texture.format;B=j===Va||j===Ha||j===ka}if(B){let j=A.texture.type,ot=j===zn||j===xi||j===vs||j===ki||j===Oa||j===Ba,dt=wt.getClearColor(),gt=wt.getClearAlpha(),Ct=dt.r,Pt=dt.g,St=dt.b;ot?(m[0]=Ct,m[1]=Pt,m[2]=St,m[3]=gt,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=Ct,_[1]=Pt,_[2]=St,_[3]=gt,L.clearBufferiv(L.COLOR,0,_))}else V|=L.COLOR_BUFFER_BIT}F&&(V|=L.DEPTH_BUFFER_BIT),H&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),wt.dispose(),ft.dispose(),Yt.dispose(),Mt.dispose(),T.dispose(),z.dispose(),$.dispose(),he.dispose(),U.dispose(),_t.dispose(),W.dispose(),W.removeEventListener("sessionstart",dc),W.removeEventListener("sessionend",fc),Si.stop()};function J(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=ue.autoReset,F=pt.enabled,H=pt.autoUpdate,V=pt.needsUpdate,B=pt.type;at(),ue.autoReset=R,pt.enabled=F,pt.autoUpdate=H,pt.needsUpdate=V,pt.type=B}function ht(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ut(R){let F=R.target;F.removeEventListener("dispose",Ut),ve(F)}function ve(R){Fe(R),Mt.remove(R)}function Fe(R){let F=Mt.get(R).programs;F!==void 0&&(F.forEach(function(H){_t.releaseProgram(H)}),R.isShaderMaterial&&_t.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,H,V,B,j){F===null&&(F=ge);let ot=B.isMesh&&B.matrixWorld.determinant()<0,dt=Ku(R,F,H,V,B);yt.setMaterial(V,ot);let gt=H.index,Ct=1;if(V.wireframe===!0){if(gt=Q.getWireframeAttribute(H),gt===void 0)return;Ct=2}let Pt=H.drawRange,St=H.attributes.position,$t=Pt.start*Ct,te=(Pt.start+Pt.count)*Ct;j!==null&&($t=Math.max($t,j.start*Ct),te=Math.min(te,(j.start+j.count)*Ct)),gt!==null?($t=Math.max($t,0),te=Math.min(te,gt.count)):St!=null&&($t=Math.max($t,0),te=Math.min(te,St.count));let Ee=te-$t;if(Ee<0||Ee===1/0)return;he.setup(B,V,dt,H,gt);let ye,Jt=mt;if(gt!==null&&(ye=K.get(gt),Jt=Xt,Jt.setIndex(ye)),B.isMesh)V.wireframe===!0?(yt.setLineWidth(V.wireframeLinewidth*Me()),Jt.setMode(L.LINES)):Jt.setMode(L.TRIANGLES);else if(B.isLine){let bt=V.linewidth;bt===void 0&&(bt=1),yt.setLineWidth(bt*Me()),B.isLineSegments?Jt.setMode(L.LINES):B.isLineLoop?Jt.setMode(L.LINE_LOOP):Jt.setMode(L.LINE_STRIP)}else B.isPoints?Jt.setMode(L.POINTS):B.isSprite&&Jt.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Jt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let bt=B._multiDrawStarts,Pe=B._multiDrawCounts,ee=B._multiDrawCount,vn=gt?K.get(gt).bytesPerElement:1,$i=Mt.get(V).currentProgram.getUniforms();for(let en=0;en<ee;en++)$i.setValue(L,"_gl_DrawID",en),Jt.render(bt[en]/vn,Pe[en])}else if(B.isInstancedMesh)Jt.renderInstances($t,Ee,B.count);else if(H.isInstancedBufferGeometry){let bt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Pe=Math.min(H.instanceCount,bt);Jt.renderInstances($t,Ee,Pe)}else Jt.render($t,Ee)};function ie(R,F,H){R.transparent===!0&&R.side===Se&&R.forceSinglePass===!1?(R.side=De,R.needsUpdate=!0,Ar(R,F,H),R.side=En,R.needsUpdate=!0,Ar(R,F,H),R.side=Se):Ar(R,F,H)}this.compile=function(R,F,H=null){H===null&&(H=R),p=Yt.get(H),p.init(F),x.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),R!==H&&R.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let V=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let j=B.material;if(j)if(Array.isArray(j))for(let ot=0;ot<j.length;ot++){let dt=j[ot];ie(dt,H,B),V.add(dt)}else ie(j,H,B),V.add(j)}),x.pop(),p=null,V},this.compileAsync=function(R,F,H=null){let V=this.compile(R,F,H);return new Promise(B=>{function j(){if(V.forEach(function(ot){Mt.get(ot).currentProgram.isReady()&&V.delete(ot)}),V.size===0){B(R);return}setTimeout(j,10)}Gt.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let _n=null;function Wn(R){_n&&_n(R)}function dc(){Si.stop()}function fc(){Si.start()}let Si=new pu;Si.setAnimationLoop(Wn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(R){_n=R,W.setAnimationLoop(R),R===null?Si.stop():Si.start()},W.addEventListener("sessionstart",dc),W.addEventListener("sessionend",fc),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(F),F=W.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,F,A),p=Yt.get(R,x.length),p.init(F),x.push(p),At.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(At),xt=this.localClippingEnabled,nt=et.init(this.clippingPlanes,xt),g=ft.get(R,b.length),g.init(),b.push(g),W.enabled===!0&&W.isPresenting===!0){let j=v.xr.getDepthSensingMesh();j!==null&&Fo(j,F,-1/0,v.sortObjects)}Fo(R,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(rt,it),qt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,qt&&wt.addToRenderList(g,R),this.info.render.frame++,nt===!0&&et.beginShadows();let H=p.state.shadowsArray;pt.render(H,R,F),nt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,B=g.transmissive;if(p.setupLights(),F.isArrayCamera){let j=F.cameras;if(B.length>0)for(let ot=0,dt=j.length;ot<dt;ot++){let gt=j[ot];mc(V,B,R,gt)}qt&&wt.render(R);for(let ot=0,dt=j.length;ot<dt;ot++){let gt=j[ot];pc(g,R,gt,gt.viewport)}}else B.length>0&&mc(V,B,R,F),qt&&wt.render(R),pc(g,R,F);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(v,R,F),he.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],nt===!0&&et.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Fo(R,F,H,V){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)H=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){V&&zt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(At);let ot=$.update(R),dt=R.material;dt.visible&&g.push(R,ot,dt,H,zt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){let ot=$.update(R),dt=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),zt.copy(R.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),zt.copy(ot.boundingSphere.center)),zt.applyMatrix4(R.matrixWorld).applyMatrix4(At)),Array.isArray(dt)){let gt=ot.groups;for(let Ct=0,Pt=gt.length;Ct<Pt;Ct++){let St=gt[Ct],$t=dt[St.materialIndex];$t&&$t.visible&&g.push(R,ot,$t,H,zt.z,St)}}else dt.visible&&g.push(R,ot,dt,H,zt.z,null)}}let j=R.children;for(let ot=0,dt=j.length;ot<dt;ot++)Fo(j[ot],F,H,V)}function pc(R,F,H,V){let B=R.opaque,j=R.transmissive,ot=R.transparent;p.setupLightsView(H),nt===!0&&et.setGlobalState(v.clippingPlanes,H),V&&yt.viewport(I.copy(V)),B.length>0&&Tr(B,F,H),j.length>0&&Tr(j,F,H),ot.length>0&&Tr(ot,F,H),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function mc(R,F,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Nn(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?ys:zn,minFilter:ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let j=p.state.transmissionRenderTarget[V.id],ot=V.viewport||I;j.setSize(ot.z,ot.w);let dt=v.getRenderTarget();v.setRenderTarget(j),v.getClearColor(k),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),qt&&wt.render(H);let gt=v.toneMapping;v.toneMapping=ri;let Ct=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),nt===!0&&et.setGlobalState(v.clippingPlanes,V),Tr(R,H,V),P.updateMultisampleRenderTarget(j),P.updateRenderTargetMipmap(j),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let St=0,$t=F.length;St<$t;St++){let te=F[St],Ee=te.object,ye=te.geometry,Jt=te.material,bt=te.group;if(Jt.side===Se&&Ee.layers.test(V.layers)){let Pe=Jt.side;Jt.side=De,Jt.needsUpdate=!0,gc(Ee,H,V,ye,Jt,bt),Jt.side=Pe,Jt.needsUpdate=!0,Pt=!0}}Pt===!0&&(P.updateMultisampleRenderTarget(j),P.updateRenderTargetMipmap(j))}v.setRenderTarget(dt),v.setClearColor(k,Y),Ct!==void 0&&(V.viewport=Ct),v.toneMapping=gt}function Tr(R,F,H){let V=F.isScene===!0?F.overrideMaterial:null;for(let B=0,j=R.length;B<j;B++){let ot=R[B],dt=ot.object,gt=ot.geometry,Ct=V===null?ot.material:V,Pt=ot.group;dt.layers.test(H.layers)&&gc(dt,F,H,gt,Ct,Pt)}}function gc(R,F,H,V,B,j){R.onBeforeRender(v,F,H,V,B,j),R.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(v,F,H,V,R,j),B.transparent===!0&&B.side===Se&&B.forceSinglePass===!1?(B.side=De,B.needsUpdate=!0,v.renderBufferDirect(H,F,V,B,R,j),B.side=En,B.needsUpdate=!0,v.renderBufferDirect(H,F,V,B,R,j),B.side=Se):v.renderBufferDirect(H,F,V,B,R,j),R.onAfterRender(v,F,H,V,B,j)}function Ar(R,F,H){F.isScene!==!0&&(F=ge);let V=Mt.get(R),B=p.state.lights,j=p.state.shadowsArray,ot=B.state.version,dt=_t.getParameters(R,B.state,j,F,H),gt=_t.getProgramCacheKey(dt),Ct=V.programs;V.environment=R.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(R.isMeshStandardMaterial?z:T).get(R.envMap||V.environment),V.envMapRotation=V.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,Ct===void 0&&(R.addEventListener("dispose",Ut),Ct=new Map,V.programs=Ct);let Pt=Ct.get(gt);if(Pt!==void 0){if(V.currentProgram===Pt&&V.lightsStateVersion===ot)return _c(R,dt),Pt}else dt.uniforms=_t.getUniforms(R),R.onBeforeCompile(dt,v),Pt=_t.acquireProgram(dt,gt),Ct.set(gt,Pt),V.uniforms=dt.uniforms;let St=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(St.clippingPlanes=et.uniform),_c(R,dt),V.needsLights=Qu(R),V.lightsStateVersion=ot,V.needsLights&&(St.ambientLightColor.value=B.state.ambient,St.lightProbe.value=B.state.probe,St.directionalLights.value=B.state.directional,St.directionalLightShadows.value=B.state.directionalShadow,St.spotLights.value=B.state.spot,St.spotLightShadows.value=B.state.spotShadow,St.rectAreaLights.value=B.state.rectArea,St.ltc_1.value=B.state.rectAreaLTC1,St.ltc_2.value=B.state.rectAreaLTC2,St.pointLights.value=B.state.point,St.pointLightShadows.value=B.state.pointShadow,St.hemisphereLights.value=B.state.hemi,St.directionalShadowMap.value=B.state.directionalShadowMap,St.directionalShadowMatrix.value=B.state.directionalShadowMatrix,St.spotShadowMap.value=B.state.spotShadowMap,St.spotLightMatrix.value=B.state.spotLightMatrix,St.spotLightMap.value=B.state.spotLightMap,St.pointShadowMap.value=B.state.pointShadowMap,St.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=Pt,V.uniformsList=null,Pt}function xc(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=bs.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function _c(R,F){let H=Mt.get(R);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function Ku(R,F,H,V,B){F.isScene!==!0&&(F=ge),P.resetTextureUnits();let j=F.fog,ot=V.isMeshStandardMaterial?F.environment:null,dt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:He,gt=(V.isMeshStandardMaterial?z:T).get(V.envMap||ot),Ct=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Pt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),St=!!H.morphAttributes.position,$t=!!H.morphAttributes.normal,te=!!H.morphAttributes.color,Ee=ri;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=v.toneMapping);let ye=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Jt=ye!==void 0?ye.length:0,bt=Mt.get(V),Pe=p.state.lights;if(nt===!0&&(xt===!0||R!==y)){let Xe=R===y&&V.id===M;et.setState(V,R,Xe)}let ee=!1;V.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Pe.state.version||bt.outputColorSpace!==dt||B.isBatchedMesh&&bt.batching===!1||!B.isBatchedMesh&&bt.batching===!0||B.isBatchedMesh&&bt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&bt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&bt.instancing===!1||!B.isInstancedMesh&&bt.instancing===!0||B.isSkinnedMesh&&bt.skinning===!1||!B.isSkinnedMesh&&bt.skinning===!0||B.isInstancedMesh&&bt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&bt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&bt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&bt.instancingMorph===!1&&B.morphTexture!==null||bt.envMap!==gt||V.fog===!0&&bt.fog!==j||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==et.numPlanes||bt.numIntersection!==et.numIntersection)||bt.vertexAlphas!==Ct||bt.vertexTangents!==Pt||bt.morphTargets!==St||bt.morphNormals!==$t||bt.morphColors!==te||bt.toneMapping!==Ee||bt.morphTargetsCount!==Jt)&&(ee=!0):(ee=!0,bt.__version=V.version);let vn=bt.currentProgram;ee===!0&&(vn=Ar(V,F,B));let $i=!1,en=!1,Cs=!1,fe=vn.getUniforms(),hn=bt.uniforms;if(yt.useProgram(vn.program)&&($i=!0,en=!0,Cs=!0),V.id!==M&&(M=V.id,en=!0),$i||y!==R){yt.buffers.depth.getReversed()?(lt.copy(R.projectionMatrix),Fh(lt),Oh(lt),fe.setValue(L,"projectionMatrix",lt)):fe.setValue(L,"projectionMatrix",R.projectionMatrix),fe.setValue(L,"viewMatrix",R.matrixWorldInverse);let Je=fe.map.cameraPosition;Je!==void 0&&Je.setValue(L,Dt.setFromMatrixPosition(R.matrixWorld)),Wt.logarithmicDepthBuffer&&fe.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&fe.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,en=!0,Cs=!0)}if(B.isSkinnedMesh){fe.setOptional(L,B,"bindMatrix"),fe.setOptional(L,B,"bindMatrixInverse");let Xe=B.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),fe.setValue(L,"boneTexture",Xe.boneTexture,P))}B.isBatchedMesh&&(fe.setOptional(L,B,"batchingTexture"),fe.setValue(L,"batchingTexture",B._matricesTexture,P),fe.setOptional(L,B,"batchingIdTexture"),fe.setValue(L,"batchingIdTexture",B._indirectTexture,P),fe.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&fe.setValue(L,"batchingColorTexture",B._colorsTexture,P));let un=H.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Rt.update(B,H,vn),(en||bt.receiveShadow!==B.receiveShadow)&&(bt.receiveShadow=B.receiveShadow,fe.setValue(L,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(hn.envMap.value=gt,hn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(hn.envMapIntensity.value=F.environmentIntensity),en&&(fe.setValue(L,"toneMappingExposure",v.toneMappingExposure),bt.needsLights&&Ju(hn,Cs),j&&V.fog===!0&&ct.refreshFogUniforms(hn,j),ct.refreshMaterialUniforms(hn,V,X,tt,p.state.transmissionRenderTarget[R.id]),bs.upload(L,xc(bt),hn,P)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(bs.upload(L,xc(bt),hn,P),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&fe.setValue(L,"center",B.center),fe.setValue(L,"modelViewMatrix",B.modelViewMatrix),fe.setValue(L,"normalMatrix",B.normalMatrix),fe.setValue(L,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Xe=V.uniformsGroups;for(let Je=0,Oo=Xe.length;Je<Oo;Je++){let bi=Xe[Je];U.update(bi,vn),U.bind(bi,vn)}}return vn}function Ju(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function Qu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,F,H){Mt.get(R.texture).__webglTexture=F,Mt.get(R.depthTexture).__webglTexture=H;let V=Mt.get(R);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,F){let H=Mt.get(R);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,H=0){A=R,w=F,E=H;let V=!0,B=null,j=!1,ot=!1;if(R){let gt=Mt.get(R);if(gt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(gt.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(gt.__hasExternalTextures)P.rebindTextures(R,Mt.get(R.texture).__webglTexture,Mt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let St=R.depthTexture;if(gt.__boundDepthTexture!==St){if(St!==null&&Mt.has(St)&&(R.width!==St.image.width||R.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}let Ct=R.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ot=!0);let Pt=Mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Pt[F])?B=Pt[F][H]:B=Pt[F],j=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?B=Mt.get(R).__webglMultisampledFramebuffer:Array.isArray(Pt)?B=Pt[H]:B=Pt,I.copy(R.viewport),D.copy(R.scissor),O=R.scissorTest}else I.copy(vt).multiplyScalar(X).floor(),D.copy(Bt).multiplyScalar(X).floor(),O=ce;if(yt.bindFramebuffer(L.FRAMEBUFFER,B)&&V&&yt.drawBuffers(R,B),yt.viewport(I),yt.scissor(D),yt.setScissorTest(O),j){let gt=Mt.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,gt.__webglTexture,H)}else if(ot){let gt=Mt.get(R.texture),Ct=F||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,gt.__webglTexture,H||0,Ct)}M=-1},this.readRenderTargetPixels=function(R,F,H,V,B,j,ot){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ot!==void 0&&(dt=dt[ot]),dt){yt.bindFramebuffer(L.FRAMEBUFFER,dt);try{let gt=R.texture,Ct=gt.format,Pt=gt.type;if(!Wt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-V&&H>=0&&H<=R.height-B&&L.readPixels(F,H,V,B,Ft.convert(Ct),Ft.convert(Pt),j)}finally{let gt=A!==null?Mt.get(A).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(R,F,H,V,B,j,ot){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ot!==void 0&&(dt=dt[ot]),dt){let gt=R.texture,Ct=gt.format,Pt=gt.type;if(!Wt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=R.width-V&&H>=0&&H<=R.height-B){yt.bindFramebuffer(L.FRAMEBUFFER,dt);let St=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,St),L.bufferData(L.PIXEL_PACK_BUFFER,j.byteLength,L.STREAM_READ),L.readPixels(F,H,V,B,Ft.convert(Ct),Ft.convert(Pt),0);let $t=A!==null?Mt.get(A).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,$t);let te=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Uh(L,te,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,St),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,j),L.deleteBuffer(St),L.deleteSync(te),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,F=null,H=0){R.isTexture!==!0&&(Hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,R=arguments[1]);let V=Math.pow(2,-H),B=Math.floor(R.image.width*V),j=Math.floor(R.image.height*V),ot=F!==null?F.x:0,dt=F!==null?F.y:0;P.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,ot,dt,B,j),yt.unbindTexture()};let ju=L.createFramebuffer(),td=L.createFramebuffer();this.copyTextureToTexture=function(R,F,H=null,V=null,B=0,j=null){R.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1],F=arguments[2],j=arguments[3]||0,H=null),j===null&&(B!==0?(Hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=B,B=0):j=0);let ot,dt,gt,Ct,Pt,St,$t,te,Ee,ye=R.isCompressedTexture?R.mipmaps[j]:R.image;if(H!==null)ot=H.max.x-H.min.x,dt=H.max.y-H.min.y,gt=H.isBox3?H.max.z-H.min.z:1,Ct=H.min.x,Pt=H.min.y,St=H.isBox3?H.min.z:0;else{let un=Math.pow(2,-B);ot=Math.floor(ye.width*un),dt=Math.floor(ye.height*un),R.isDataArrayTexture?gt=ye.depth:R.isData3DTexture?gt=Math.floor(ye.depth*un):gt=1,Ct=0,Pt=0,St=0}V!==null?($t=V.x,te=V.y,Ee=V.z):($t=0,te=0,Ee=0);let Jt=Ft.convert(F.format),bt=Ft.convert(F.type),Pe;F.isData3DTexture?(P.setTexture3D(F,0),Pe=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Pe=L.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Pe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let ee=L.getParameter(L.UNPACK_ROW_LENGTH),vn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),$i=L.getParameter(L.UNPACK_SKIP_PIXELS),en=L.getParameter(L.UNPACK_SKIP_ROWS),Cs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ye.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ye.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ct),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,St);let fe=R.isDataArrayTexture||R.isData3DTexture,hn=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){let un=Mt.get(R),Xe=Mt.get(F),Je=Mt.get(un.__renderTarget),Oo=Mt.get(Xe.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Je.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Oo.__webglFramebuffer);for(let bi=0;bi<gt;bi++)fe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(R).__webglTexture,B,St+bi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,j,Ee+bi)),L.blitFramebuffer(Ct,Pt,ot,dt,$t,te,ot,dt,L.DEPTH_BUFFER_BIT,L.NEAREST);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||R.isRenderTargetTexture||Mt.has(R)){let un=Mt.get(R),Xe=Mt.get(F);yt.bindFramebuffer(L.READ_FRAMEBUFFER,ju),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,td);for(let Je=0;Je<gt;Je++)fe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,un.__webglTexture,B,St+Je):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,un.__webglTexture,B),hn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xe.__webglTexture,j,Ee+Je):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xe.__webglTexture,j),B!==0?L.blitFramebuffer(Ct,Pt,ot,dt,$t,te,ot,dt,L.COLOR_BUFFER_BIT,L.NEAREST):hn?L.copyTexSubImage3D(Pe,j,$t,te,Ee+Je,Ct,Pt,ot,dt):L.copyTexSubImage2D(Pe,j,$t,te,Ct,Pt,ot,dt);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else hn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Pe,j,$t,te,Ee,ot,dt,gt,Jt,bt,ye.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Pe,j,$t,te,Ee,ot,dt,gt,Jt,ye.data):L.texSubImage3D(Pe,j,$t,te,Ee,ot,dt,gt,Jt,bt,ye):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,j,$t,te,ot,dt,Jt,bt,ye.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,j,$t,te,ye.width,ye.height,Jt,ye.data):L.texSubImage2D(L.TEXTURE_2D,j,$t,te,ot,dt,Jt,bt,ye);L.pixelStorei(L.UNPACK_ROW_LENGTH,ee),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,$i),L.pixelStorei(L.UNPACK_SKIP_ROWS,en),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Cs),j===0&&F.generateMipmaps&&L.generateMipmap(Pe),yt.unbindTexture()},this.copyTextureToTexture3D=function(R,F,H=null,V=null,B=0){return R.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,R=arguments[2],F=arguments[3],B=arguments[4]||0),Hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,F,H,V,B)},this.initRenderTarget=function(R){Mt.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),yt.unbindTexture()},this.resetState=function(){w=0,E=0,A=null,yt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var ne={uTex:{value:null},uNoise:{value:null},uSun:{value:new N(-.38,.5,.78).normalize()},uSunCol:{value:new It},uSkyAmb:{value:new It},uGndAmb:{value:new It},uHorizon:{value:new It},uZenith:{value:new It},uGlow:{value:new It},uFogK:{value:1/3e3},uNight:{value:0},uTime:{value:0},uSnowAmt:{value:1},uBounds:{value:new le(-2688,6016,-4992,2560)}},$e=`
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
vec3 lightAt(vec3 n){
  float d=dot(n,uSun);
  return mix(uGndAmb,uSkyAmb,n.y*.5+.5)+uSunCol*max(d*.85+.15,0.);
}
`,Bg=`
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
}`,zg=`
precision highp sampler2DArray;
uniform sampler2DArray uTex; uniform float uFlood,uBase,uNoSnow; uniform vec3 uEmis;
varying vec3 vN,vW,vC; varying vec2 vUv; varying float vL;
#ifdef USE_INSTANCING_COLOR
varying vec3 vTint;
#endif
${$e}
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
  vec3 li=lightAt(n);
  vec3 c=alb*li;
  // cam yans\u0131mas\u0131 ve gece \u0131\u015F\u0131klar\u0131
  if(win>0.){
    float fr=pow(1.-max(dot(n,V),0.),3.);
    c+=win*skyColor(reflect(-V,n))*(.10+.5*fr)*(1.-uNight*.8);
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
}`;function Rn(s={}){return new oe({vertexShader:Bg,fragmentShader:zg,side:s.side??En,defines:s.defines??{},uniforms:{...ne,uFlood:{value:s.flood??0},uBase:{value:s.base??0},uNoSnow:{value:s.noSnow??0},uEmis:{value:new N(...s.emis??[0,0,0])}}})}function vu(s,t,e,n,i){return new oe({uniforms:{...ne,uCore:{value:s},uFar:{value:t},uCoast:{value:e},uCR:{value:n},uWR:{value:i},uDrone:{value:new le(0,0,0,0)}},vertexShader:"varying vec3 vN,vW; void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`
precision highp sampler2DArray;
uniform sampler2DArray uTex; uniform sampler2D uCore,uFar,uCoast; uniform vec4 uCR,uWR,uDrone; varying vec3 vN,vW;
${$e}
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
  vec3 c=a*(lightAt(n))*mix(.55,1.,sh);
  c*=mix(vec3(.86,.92,1.06),vec3(1.),sh);
  // gece sokak lambalar\u0131: yollar\u0131n s\u0131cak \u0131\u015F\u0131lt\u0131s\u0131
  float lamp=smoothstep(.35,.8,g.r)*(.45+.55*smoothstep(.45,.75,n1*.6+n2*.4));
  c+=a*vec3(1.,.60,.27)*uNight*lamp*.9+a*vec3(1.,.62,.32)*uNight*.10*urb;
  gl_FragColor=vec4(toScreen(fogged(c,vW)),1.);
}`})}function yu(s,t){return new oe({uniforms:{...ne,uCoast:{value:s},uWR:{value:t}},vertexShader:"varying vec3 vW; void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`
uniform sampler2D uCoast; uniform vec4 uWR; varying vec3 vW;
${$e}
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
  c=mix(c,skyColor(R)*.90,fr*.92);
  float s=pow(max(dot(R,uSun),0.),70.); c+=uSunCol*s*.7;
  float sd=texture2D(uCoast,vec2((vW.x-uWR.x)/uWR.z,(-vW.z-uWR.y)/uWR.w)).r;
  float sh=smoothstep(.36,.50,sd);
  float foam=smoothstep(.62,.82,e.x*.6+b.y*.4+sh*.20)*sh*.5+smoothstep(.70,.80,e.x*.55+b.z*.45)*smoothstep(.52,.7,a.x)*.42*k2;
  c=mix(c,vec3(.72,.78,.82)*(uSkyAmb*1.1+.02),foam);
  c+=vec3(1.,.58,.25)*uNight*sh*.10*(.4+e.x);
  gl_FragColor=vec4(toScreen(fogged(c,vW)),1.);
}`})}function Mu(){return new oe({side:De,depthWrite:!1,depthTest:!1,uniforms:{...ne},vertexShader:"varying vec3 vD; void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`
varying vec3 vD; ${$e}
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
}`})}var C={PLAIN:0,APT1:1,APT2:2,AHSAP:3,KAGIR:4,MODERN:5,SHOP:6,STONE:7,LEAD:8,TILE:9,MOSQ:10,BRICK:11,DRUM:12,OLD:13,STEEL:14,PAVE:15},Ne=[[8,8],[6,6.2],[6,6.2],[5.4,6.2],[6,8.4],[6,6.6],[6,6.2],[4,4],[4,4],[3,3],[5.6,8.4],[4,4],[3,4],[6,6],[4,4],[6,6]];function Vn(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Su(){let t=new Uint8Array(262144),e=Vn(7),n=[[4,8,16,32],[8,16,32,64],[16,32,64,128],[32,64,128,256]];for(let r=0;r<4;r++){let a=new Float32Array(65536),o=1,l=0;for(let d of n[r]){let h=new Float32Array(d*d).map(e),f=256/d;for(let m=0;m<256;m++)for(let _=0;_<256;_++){let g=_/f,p=m/f,b=g|0,x=p|0,v=g-b,S=p-x;v=v*v*(3-2*v),S=S*S*(3-2*S);let w=h[x%d*d+b%d],E=h[x%d*d+(b+1)%d],A=h[(x+1)%d*d+b%d],M=h[(x+1)%d*d+(b+1)%d];a[m*256+_]+=o*((w*(1-v)+E*v)*(1-S)+(A*(1-v)+M*v)*S)}l+=o,o*=.55}let c=9,u=-9;for(let d of a)d<c&&(c=d),d>u&&(u=d);for(let d=0;d<256*256;d++)t[d*4+r]=255*(a[d]-c)/(u-c)}let i=new gs(t,256,256,Ye);return i.wrapS=i.wrapT=Li,i.minFilter=ln,i.magFilter=ke,i.generateMipmaps=!0,i.needsUpdate=!0,i}function bu(s,t){let e=document.createElement("canvas"),n=document.createElement("canvas");e.width=e.height=n.width=n.height=s;let i=e.getContext("2d",{willReadFrequently:!0}),r=n.getContext("2d",{willReadFrequently:!0}),a=Vn(11),o=new Uint8Array(s*s*4*16),l=x=>x*s,c=(x,v,S,w,E)=>{i.fillStyle=E,i.fillRect(l(x),l(v),l(S),l(w))},u=(x,v,S,w)=>{r.fillStyle="#fff",r.fillRect(l(x),l(v),l(S),l(w))},d=(x,v)=>{for(let S=0;S<x;S++){let w=a()<.5?0:255;i.fillStyle=`rgba(${w},${w},${w},${v*a()})`;let E=l(.004+a()*.03);i.fillRect(a()*s,a()*s,E,E*(.4+a()))}},h=(x,v,S,w)=>{let E=i.createLinearGradient(0,l(v),0,l(v+w));E.addColorStop(0,"#59656f"),E.addColorStop(.5,"#3a444d"),E.addColorStop(1,"#262d34"),i.fillStyle=E,i.fillRect(l(x),l(v),l(S),l(w)),u(x,v,S,w)},f=(x,v,S)=>{c(x-.012,v,S+.024,.016,"#fff"),c(x-.012,v+.016,S+.024,.01,"#7d7a76")},m=(x,v,S,w,E,A)=>{x.fillStyle=A,x.beginPath(),x.moveTo(l(v),l(S+E)),x.lineTo(l(v),l(S+w*.5)),x.arc(l(v+w/2),l(S+w*.5),l(w/2),Math.PI,0),x.lineTo(l(v+w),l(S+E)),x.closePath(),x.fill()},_=(x,v,S,w,E,A)=>{x.fillStyle=A,x.beginPath(),x.moveTo(l(v),l(S+E)),x.lineTo(l(v),l(S+w*.62)),x.quadraticCurveTo(l(v+w*.06),l(S+w*.18),l(v+w/2),l(S)),x.quadraticCurveTo(l(v+w*.94),l(S+w*.18),l(v+w),l(S+w*.62)),x.lineTo(l(v+w),l(S+E)),x.closePath(),x.fill()},g=(x,v,S,w,E,A=0,M=1)=>{let y=(M-A)/x;for(let I=0;I<x;I++)for(let D=-1;D<=v;D++){let O=S+(a()-.5)*w,k=I%2*.5,Y=(D+k)/v;i.fillStyle=`rgb(${O},${O*.985},${O*.955})`,i.fillRect(l(Y),l(A+I*y),l(1/v),l(y)),!(D===-1&&!(I%2))&&(i.fillStyle=`rgba(60,55,50,${E})`,i.fillRect(l(Y),l(A+I*y),Math.max(1,l(.006)),l(y)),i.fillRect(l(Y),l(A+I*y),l(1/v),Math.max(1,l(.006))))}};[()=>{c(0,0,1,1,"#ececec"),d(500,.05)},()=>{c(0,0,1,1,"#f0f0f0"),d(350,.05);for(let x of[0,.5]){c(0,x+.478,1,.022,"#c9c7c3"),c(0,x+.472,1,.007,"#fff");for(let v of[.13,.63])c(v-.02,x+.09,.28,.3,"#fbfbfb"),h(v,x+.11,.24,.26),c(v+.113,x+.11,.014,.26,"#f4f4f2"),c(v,x+.19,.24,.01,"#f4f4f2"),f(v-.01,x+.375,.26)}},()=>{c(0,0,1,1,"#eeeeee"),d(350,.05);for(let x of[0,.5]){c(0,x+.485,1,.015,"#bdb9b3"),h(.08,x+.09,.17,.36),c(.158,x+.09,.012,.36,"#f4f4f2"),c(.05,x+.29,.23,.012,"#33363a");for(let v=0;v<9;v++)c(.055+v*.027,x+.3,.006,.16,"#33363a");c(.04,x+.455,.25,.02,"#fff");for(let v of[.4,.7])c(v-.015,x+.11,.21,.27,"#dcd9d4"),h(v,x+.125,.18,.24),c(v+.084,x+.125,.012,.24,"#f0efec"),f(v-.01,x+.365,.2)}},()=>{c(0,0,1,1,"#ededed");for(let x=0;x<48;x++)c(0,x/48,1,.004,"rgba(40,30,20,.34)");d(300,.06);for(let x of[0,.5]){c(0,x+.465,1,.035,"#ffffff"),c(0,x+.497,1,.006,"#555");for(let v of[.07,.4,.73])c(v-.025,x+.055,.25,.37,"#fff"),c(v-.035,x+.04,.27,.022,"#fff"),h(v,x+.075,.2,.33),c(v+.094,x+.075,.012,.33,"#fff"),c(v,x+.22,.2,.012,"#fff"),f(v-.02,x+.41,.24)}},()=>{g(16,5,236,20,.16);for(let x of[0,.5]){c(0,x+.47,1,.03,"#f8f6f0"),c(0,x+.497,1,.006,"#6b665f");for(let v of[.13,.63])m(i,v-.035,x+.06,.31,.365,"#fbf9f3"),m(i,v,x+.09,.24,.335,"#36404a"),m(r,v,x+.09,.24,.335,"#fff"),c(v+.113,x+.1,.014,.32,"#e9e5dc"),c(v,x+.215,.24,.012,"#e9e5dc"),f(v-.03,x+.42,.3);c(-.03,x,.06,.47,"#faf8f2"),c(.47,x,.06,.47,"#faf8f2"),c(.97,x,.06,.47,"#faf8f2")}},()=>{c(0,0,1,1,"#d5d8da");for(let x of[0,.5]){h(0,x+.1,1,.3);for(let v=0;v<6;v++)c(v/6,x+.1,.012,.3,"#dfe3e6");c(0,x+.4,1,.018,"#fff")}d(120,.04)},()=>{c(0,0,1,1,"#b9b4ad"),d(200,.06),c(0,.5,1,.5,"#a39d95");let x=["#8e3b32","#2f5a63","#8a6a34","#4b5a43"];for(let v=0;v<2;v++){let S=v*.5;h(S+.04,.64,.26,.3),h(S+.33,.62,.12,.36),c(S+.17,.64,.01,.3,"#d8d3ca"),c(S+.02,.555,.45,.055,x[v*2]),c(S+.02,.54,.45,.018,"#fff"),c(S+.02,.94,.3,.06,"#77716a")}c(0,.5,1,.025,"#e8e6e2")},()=>{g(10,5,226,26,.2),d(500,.06)},()=>{c(0,0,1,1,"#e6e9ee"),d(700,.09);for(let x=0;x<6;x++)c(x/6,0,.014,1,"rgba(255,255,255,.75)"),c(x/6+.014,0,.014,1,"rgba(30,38,48,.42)");for(let x=0;x<3;x++)for(let v=0;v<6;v++)c(v/6,(x+v%2*.5)/3,1/6,.008,"rgba(30,38,48,.30)")},()=>{for(let x=0;x<10;x++)for(let v=0;v<12;v++){let S=205+a()*50;i.fillStyle=`rgb(${S},${S*.97},${S*.94})`,i.fillRect(l(v/12),l(x/10),l(1/12)+1,l(.1)+1)}for(let x=0;x<12;x++)c(x/12,0,.026,1,"rgba(30,8,0,.48)"),c(x/12+.04,0,.02,1,"rgba(255,240,225,.30)");for(let x=0;x<10;x++)c(0,x/10,1,.012,"rgba(30,8,0,.42)")},()=>{g(18,6,232,20,.15),c(0,0,1,.03,"#fbfaf6"),c(0,.03,1,.008,"#66625b");for(let x of[.13,.63]){_(i,x-.03,.09,.3,.33,"#fbfaf5"),_(i,x,.125,.24,.285,"#3d474f"),_(r,x,.125,.24,.285,"#fff");for(let v=1;v<4;v++)c(x+v*.06-.003,.14,.006,.26,"#d9d5cb");for(let v=1;v<5;v++)c(x,.16+v*.05,.24,.006,"#d9d5cb");c(x-.025,.55,.29,.36,"#f8f6f0"),_(i,x+.01,.5,.22,.1,"#efece3"),c(x+.01,.59,.22,.3,"#3a4249"),u(x+.01,.59,.22,.3);for(let v=1;v<4;v++)c(x+.01+v*.055-.003,.59,.007,.3,"#8a8f92");for(let v=1;v<4;v++)c(x+.01,.59+v*.075,.22,.007,"#8a8f92")}},()=>{for(let x=0;x<4;x++){g(2,5,230,24,.2,x/4,x/4+.15);for(let v=0;v<4;v++){c(0,x/4+.15+v*.025,1,.025,v%2?"#c97f5e":"#d8b196");for(let S=0;S<14;S++)c((S+v*.5)/14,x/4+.15+v*.025,.005,.025,"rgba(80,45,30,.4)")}}d(300,.07)},()=>{g(8,4,232,16,.12),c(0,0,1,.06,"#fbfaf6"),c(0,.06,1,.012,"#6a665f"),c(0,.94,1,.06,"#f4f2ec"),m(i,.24,.17,.52,.72,"#fdfcf8"),m(i,.3,.22,.4,.65,"#3b454d"),m(r,.3,.22,.4,.65,"#fff");for(let x=1;x<4;x++)c(.3+x*.1-.006,.26,.012,.6,"#d5d0c5");for(let x=1;x<6;x++)c(.3,.28+x*.095,.4,.012,"#d5d0c5")},()=>{for(let x=0;x<16;x++){let v=x%6>3;for(let S=0;S<12;S++){let w=(v?178:208)+a()*46-23,E=1/12;i.fillStyle=v?`rgb(${w*1.04},${w*.78},${w*.62})`:`rgb(${w},${w*.95},${w*.86})`,i.fillRect(l(S*E+x%2*E/2),l(x/16),l(E)+1,l(1/16)+1),i.fillStyle="rgba(40,30,20,.4)",i.fillRect(l(S*E+x%2*E/2),l(x/16),2,l(1/16))}c(0,x/16,1,.006,"rgba(40,30,20,.45)")}d(600,.1)},()=>{c(0,0,1,1,"#e2e5e8");for(let x=0;x<4;x++)c(x/4,0,.012,1,"#8b9299"),c(0,x/4,1,.012,"#8b9299");d(200,.06)},()=>{c(0,0,1,1,"#6e6a64");for(let x=0;x<14;x++)for(let v=0;v<10;v++){let S=138+a()*54;i.fillStyle=`rgb(${S},${S*.985},${S*.96})`,i.fillRect(l((v+x%2*.5)/10)+1,l(x/14)+1,l(.1)-2,l(1/14)-2),x%2&&v===9&&i.fillRect(0,l(x/14)+1,l(.05)-1,l(1/14)-2)}}].forEach((x,v)=>{r.fillStyle="#000",r.globalAlpha=1,r.fillRect(0,0,s,s),x();let S=i.getImageData(0,0,s,s).data,w=r.getImageData(0,0,s,s).data,E=v*s*s*4;for(let A=0;A<s;A++)for(let M=0;M<s;M++){let y=((s-1-A)*s+M)*4,I=E+(A*s+M)*4;o[I]=S[y],o[I+1]=S[y+1],o[I+2]=S[y+2],o[I+3]=w[y]}});let b=new Ni(o,s,s,16);return b.format=Ye,b.wrapS=b.wrapT=Li,b.minFilter=ln,b.magFilter=ke,b.anisotropy=t,b.generateMipmaps=!0,b.needsUpdate=!0,b}var bo=s=>[s>>16&255,s>>8&255,s&255],Eu=(s,t)=>[Math.min(255,s[0]*t),Math.min(255,s[1]*t),Math.min(255,s[2]*t)],me=class{constructor(t=4096){this.n=0,this.m=0,this.P=new Float32Array(t*3),this.N=new Int8Array(t*4),this.T=new Float32Array(t*2),this.C=new Uint8Array(t*4),this.I=new Uint32Array(t*2),this.frame(0,0,0,1),this.y=0}frame(t,e,n,i,r=0){let a=Math.hypot(n,i);return this.ox=t,this.on=e,this.fx=n/a,this.fn=i/a,this.y=r,this}_grow(){let t=(e,n)=>{let i=new e.constructor(e.length*2);return i.set(e),i};this.P=t(this.P),this.N=t(this.N),this.T=t(this.T),this.C=t(this.C)}v(t,e,n,i,r,a,o,l,c,u){(this.n+1)*3>this.P.length&&this._grow();let d=this.n++,{fx:h,fn:f}=this;return this.P[d*3]=this.ox+t*f+n*h,this.P[d*3+1]=this.y+e,this.P[d*3+2]=-(this.on-t*h+n*f),this.N[d*4]=(i*f+a*h)*127,this.N[d*4+1]=r*127,this.N[d*4+2]=-(-i*h+a*f)*127,this.T[d*2]=o,this.T[d*2+1]=l,this.C[d*4]=c[0],this.C[d*4+1]=c[1],this.C[d*4+2]=c[2],this.C[d*4+3]=u,d}t(t,e,n){if(this.m+3>this.I.length){let i=new Uint32Array(this.I.length*2);i.set(this.I),this.I=i}this.I[this.m++]=t,this.I[this.m++]=e,this.I[this.m++]=n}quad(t,e,n,i,r,a,o={}){let l=e[0]-t[0],c=e[1]-t[1],u=e[2]-t[2],d=i[0]-t[0],h=i[1]-t[1],f=i[2]-t[2];Math.abs(d)+Math.abs(h)+Math.abs(f)<1e-5&&(d=n[0]-t[0],h=n[1]-t[1],f=n[2]-t[2]);let m=-(c*f-u*h),_=-(u*d-l*f),g=-(l*h-c*d),p=Math.hypot(m,_,g)||1;m/=p,_/=p,g/=p;let b=Ne[r]??Ne[0],x=Math.hypot(l,c,u),v=Math.hypot(d,h,f),S=o.u??x/b[0],w=o.w??v/b[1],E=o.v0??0,A=o.ao?Eu(a,o.ao):a,M=k=>((k[0]-t[0])*l+(k[1]-t[1])*c+(k[2]-t[2])*u)/(x*x||1),y=this.v(t[0],t[1],t[2],m,_,g,0,E,A,r),I=this.v(e[0],e[1],e[2],m,_,g,S,E,A,r),D=this.v(n[0],n[1],n[2],m,_,g,S*M(n),E+w,a,r),O=this.v(i[0],i[1],i[2],m,_,g,S*M(i),E+w,a,r);this.t(y,I,D),this.t(y,D,O)}tri(t,e,n,i,r){this.quad(t,e,n,n,i,r)}wall(t,e,n,i,r,a,o,l,c={}){let u=Ne[o]??Ne[0],d=Math.hypot(n-t,i-e),f=o>=1&&o<=5||o===C.MOSQ||o===C.DRUM?Math.max(1,Math.round(d/(u[0]/(o===C.DRUM?1:2))))/(o===C.DRUM?1:2):d/u[0];this.quad([t,r,e],[n,r,i],[n,a,i],[t,a,e],o,l,{ao:.62,...c,u:c.u??f})}box(t,e,n,i,r,a,o,l,c={}){let u=t-n/2,d=t+n/2,h=e-i/2,f=e+i/2;this.wall(u,h,d,h,r,a,o,l,c),this.wall(d,h,d,f,r,a,o,l,c),this.wall(d,f,u,f,r,a,o,l,c),this.wall(u,f,u,h,r,a,o,l,c),c.open||this.quad([u,a,h],[d,a,h],[d,a,f],[u,a,f],c.top??C.LEAD,c.topc??l),c.bottom&&this.quad([u,r,f],[d,r,f],[d,r,h],[u,r,h],C.PLAIN,l)}frus(t,e,n,i,r,a,o,l,c,u={}){let d=Ne[l]??Ne[0],h=u.ph??0,f=u.smooth??o>8,m=(r-a)/Math.max(.01,i-n),_=Math.hypot(1,m),g=u.ao?Eu(c,u.ao):c,p=Math.PI*2*Math.max(r,a),b=u.u??Math.max(1,Math.round(p/d[0])),x=u.w??Math.hypot(i-n,r-a)/d[1],v=u.a0??0,S=u.a1??1,w=E=>h+(v+(S-v)*E/o)*Math.PI*2;if(f){let E=this.n;for(let A=0;A<=o;A++){let M=w(A),y=Math.cos(M),I=Math.sin(M);this.v(t+y*r,n,e+I*r,y/_,m/_,I/_,b*A/o,0,g,l),this.v(t+y*a,i,e+I*a,y/_,m/_,I/_,b*A/o,x,c,l)}for(let A=0;A<o;A++){let M=E+A*2;this.t(M,M+2,M+3),this.t(M,M+3,M+1)}}else for(let E=0;E<o;E++){let A=w(E),M=w(E+1);this.quad([t+Math.cos(A)*r,n,e+Math.sin(A)*r],[t+Math.cos(M)*r,n,e+Math.sin(M)*r],[t+Math.cos(M)*a,i,e+Math.sin(M)*a],[t+Math.cos(A)*a,i,e+Math.sin(A)*a],l,c,{ao:u.ao,u:b/o,w:x})}if(u.cap&&a>.01){let E=this.n;this.v(t,i,e,0,1,0,0,0,c,u.capl??C.PLAIN);for(let A=0;A<=o;A++){let M=w(A);this.v(t+Math.cos(M)*a,i,e+Math.sin(M)*a,0,1,0,0,0,c,u.capl??C.PLAIN)}for(let A=0;A<o;A++)this.t(E,E+A+1,E+A+2)}}dome(t,e,n,i,r,a=24,o=7,l=Vt,c={}){let u=c.lay??C.LEAD,d=this.n,h=c.a0??0,f=c.a1??1,m=Math.max(2,Math.round(2*Math.PI*i/(Ne[u]??Ne[0])[0]));for(let _=0;_<=o;_++){let g=_/o*Math.PI/2,p=Math.cos(g),b=Math.sin(g),x=p/i,v=b/r,S=Math.hypot(x,v);x/=S,v/=S;for(let w=0;w<=a;w++){let E=(h+(f-h)*w/a)*Math.PI*2,A=Math.cos(E),M=Math.sin(E);this.v(t+A*i*p,n+r*b,e+M*i*p,A*x,v,M*x,m*w/a,g*i/(Ne[u]??Ne[0])[1],l,u)}}for(let _=0;_<o;_++)for(let g=0;g<a;g++){let p=d+_*(a+1)+g,b=p+a+1;this.t(p,p+1,b+1),_<o-1&&this.t(p,b+1,b)}c.alem&&this.alem(t,e,n+r-.1,c.alem)}alem(t,e,n,i){let r=Eo;this.frus(t,e,n,n+i*.55,i*.045,i*.03,5,C.PLAIN,r),this.dome(t,e,n+i*.16,i*.12,i*.12,6,2,r,{lay:C.PLAIN}),this.dome(t,e,n+i*.38,i*.085,i*.085,6,2,r,{lay:C.PLAIN}),this.frus(t,e,n+i*.55,n+i,i*.07,.01,5,C.PLAIN,r)}poly(t,e,n,i,r){let a=Ne[i]??Ne[0],o,l=e.length?t.concat(...e):t;!e.length&&t.length===4&&kg(t)?o=[[0,1,2],[0,2,3]]:o=Fi.triangulateShape(t.map(u=>new Lt(u[0],u[1])),e.map(u=>u.map(d=>new Lt(d[0],d[1]))));let c=this.n;for(let u of l)this.v(u[0],n,u[1],0,1,0,u[0]/a[0],u[1]/a[1],r,i);for(let u of o)this.t(c+u[0],c+u[1],c+u[2])}hip(t,e,n,i,r,a=.45){let o=t,l=(x,v)=>Math.hypot(o[x][0]-o[v][0],o[x][1]-o[v][1]);l(0,1)+l(2,3)<l(1,2)+l(3,0)&&(o=[o[1],o[2],o[3],o[0]]);let c=(o[0][0]+o[1][0]+o[2][0]+o[3][0])/4,u=(o[0][1]+o[1][1]+o[2][1]+o[3][1])/4;o=o.map(x=>{let v=Math.hypot(x[0]-c,x[1]-u)||1,S=1+a*1.3/v;return[c+(x[0]-c)*S,u+(x[1]-u)*S]});let d=(l(0,1)+l(2,3))/2,h=(l(1,2)+l(3,0))/2,f=Math.min(.5,.5*h/d*.95),m=[(o[3][0]+o[0][0])/2,(o[3][1]+o[0][1])/2],_=[(o[1][0]+o[2][0])/2,(o[1][1]+o[2][1])/2],g=[m[0]+(_[0]-m[0])*f,e+n,m[1]+(_[1]-m[1])*f],p=[_[0]+(m[0]-_[0])*f,e+n,_[1]+(m[1]-_[1])*f],b=o.map(x=>[x[0],e,x[1]]);this.quad(b[0],b[1],p,g,i,r),this.quad(b[2],b[3],g,p,i,r),this.tri(b[1],b[2],p,i,r),this.tri(b[3],b[0],g,i,r)}gable(t,e,n,i,r,a,o,l,c,u){let d=t-n/2,h=t+n/2,f=e-i/2,m=e+i/2;this.quad([h,r,f],[h,r,m],[t,r+a,m],[t,r+a,f],o,l),this.quad([d,r,m],[d,r,f],[t,r+a,f],[t,r+a,m],o,l),this.tri([d,r,f],[h,r,f],[t,r+a,f],c??C.PLAIN,u??l),this.tri([h,r,m],[d,r,m],[t,r+a,m],c??C.PLAIN,u??l)}arch(t,e,n,i,r,a,o,l,c,u,d=8,h=1.12){let f=Math.hypot(n-t,i-e),m=(n-t)/f,_=(i-e)/f,g=Ne[c]??Ne[0],p=_,b=-m,x=(A,M)=>this.v(t+m*A,M,e+_*A,p,0,b,A/g[0],M/g[1],u,c),v=(A,M,y,I)=>{let D=x(A,y),O=x(M,y),k=x(M,I),Y=x(A,I);this.t(D,O,k),this.t(D,k,Y)};l>0&&(v(0,l,r,o),v(f-l,f,r,o));let S=(f-2*l)/2,w=l,E=a;for(let A=1;A<=d;A++){let M=Math.PI*(1-A/d),y=l+S+Math.cos(M)*S,I=Math.min(o-.05,a+Math.pow(Math.sin(M),.92)*S*h),D=x(w,E),O=x(y,I),k=x(y,o),Y=x(w,o);this.t(D,O,k),this.t(D,k,Y),w=y,E=I}}mesh(t){let e=new _e,n=this.n;e.setAttribute("position",new pe(this.P.slice(0,n*3),3)),e.setAttribute("normal",new pe(this.N.slice(0,n*4),4,!0)),e.setAttribute("uv",new pe(this.T.slice(0,n*2),2)),e.setAttribute("aCol",new pe(this.C.slice(0,n*4),4,!0)),e.setIndex(new pe(n<65536?new Uint16Array(this.I.subarray(0,this.m)):this.I.slice(0,this.m),1)),e.computeBoundingSphere(),e.computeBoundingBox();let i=new Qt(e,t);return i.matrixAutoUpdate=!1,i}},Vt=[142,147,154],Eo=[226,178,74],Gn=[214,205,188],kt=[238,234,226],Cn=[186,98,66];function kg(s){for(let t=0;t<4;t++){let e=s[t],n=s[(t+1)%4],i=s[(t+2)%4];if((n[0]-e[0])*(i[1]-n[1])-(n[1]-e[1])*(i[0]-n[0])<0)return!1}return!0}var q={meta:null,dem:null},Yi=512,Ql=s=>fetch(s).then(t=>{if(!t.ok)throw new Error(s+" "+t.status);return t.arrayBuffer()});async function jl(s,t,e={}){let n=await fetch(s).then(a=>{if(!a.ok)throw new Error(s+" "+a.status);return a.blob()}),i=await createImageBitmap(n,{colorSpaceConversion:"none",premultiplyAlpha:"none"});if(t&&i.width>t){let a=document.createElement("canvas");a.width=t,a.height=Math.round(i.height*t/i.width);let o=a.getContext("2d");o.imageSmoothingQuality="high",o.drawImage(i,0,0,a.width,a.height),i.close(),i=a}let r=new Le(i);return r.flipY=!1,r.colorSpace=gn,r.wrapS=r.wrapT=Ln,r.minFilter=e.nomip?ke:ln,r.generateMipmaps=!e.nomip,r.anisotropy=e.aniso??1,r.needsUpdate=!0,r}async function Iu(s,t){let e="data/",n=q.meta=await fetch(e+"world.json").then(v=>v.json());t(.08);let[i,r,a,o,l,c]=await Promise.all([Ql(e+"dem.bin"),Ql(e+"buildings.bin"),Ql(e+"trees.bin"),jl(e+"ground_core.webp",s.core,{aniso:s.aniso}),jl(e+"ground_far.webp",0,{aniso:2}),jl(e+"coast.png",0,{nomip:!0})]);t(.2),q.dem=new Float32Array(new Uint16Array(i)).map(v=>v/100),q.bld=new DataView(r),q.trees=a,q.core=o,q.far=l,q.coast=c;let[u,d,h,f]=n.world,[m,_,g]=n.core;q.X0=u,q.X1=d,q.N0=h,q.N1=f,q.wr=new le(u,f,d-u,-(f-h)),q.cr=new le(m,_,g,0);let p=document.createElement("canvas");p.width=c.image.width,p.height=c.image.height;let b=p.getContext("2d",{willReadFrequently:!0});b.drawImage(c.image,0,0);let x=b.getImageData(0,0,p.width,p.height).data;q.cw=p.width,q.chh=p.height,q.sd=new Uint8Array(p.width*p.height);for(let v=0;v<q.sd.length;v++)q.sd[v]=x[v*4]}function Sr(s,t){let e=Math.round((s-q.X0)/4),n=Math.round((q.N1-t)/4);return e<0||n<0||e>=q.cw||n>=q.chh?-20:(q.sd[n*q.cw+e]-128)/6}function Re(s,t){let e=q.meta.demStep,[n,i]=q.meta.demSize,r=(s-q.X0)/e,a=(t-q.N0)/e;r=Math.min(Math.max(r,0),n-1.001),a=Math.min(Math.max(a,0),i-1.001);let o=r|0,l=a|0,c=r-o,u=a-l,d=q.dem,h=l*n+o;return(d[h]*(1-c)+d[h+1]*c)*(1-u)+(d[h+n]*(1-c)+d[h+n+1]*c)*u}var br=(s,t)=>Sr(s,t)>0?Re(s,t):0,be={c:null,f:null};function Pu(){be.cn=1536,be.c=new Float32Array(be.cn*be.cn),be.fw=Math.ceil((q.X1-q.X0)/4),be.fh=Math.ceil((q.N1-q.N0)/4),be.f=new Float32Array(be.fw*be.fh)}function In(s,t){let[e,n,i]=q.meta.core,r=0;if(s>e&&s<e+i&&t>n&&t<n+i)r=be.c[((t-n)/2|0)*be.cn+((s-e)/2|0)];else{let a=(s-q.X0)/4|0,o=(t-q.N0)/4|0;a>=0&&o>=0&&a<be.fw&&o<be.fh&&(r=be.f[o*be.fw+a])}return Math.max(r,br(s,t))}function wu(s,t,e,n,i,r,a,o){let l=a.map(m=>[(m[0]-n)/r-.5,(m[1]-i)/r-.5,m[2]]),c=Math.max(0,Math.floor(Math.min(l[0][1],l[1][1],l[2][1]))),u=Math.min(e-1,Math.ceil(Math.max(l[0][1],l[1][1],l[2][1]))),d=Math.max(0,Math.floor(Math.min(l[0][0],l[1][0],l[2][0]))),h=Math.min(t-1,Math.ceil(Math.max(l[0][0],l[1][0],l[2][0]))),f=(l[1][0]-l[0][0])*(l[2][1]-l[0][1])-(l[2][0]-l[0][0])*(l[1][1]-l[0][1]);if(Math.abs(f)<1e-6||h-d<2&&u-c<2){let m=o??Math.max(l[0][2],l[1][2],l[2][2]);for(let _=c;_<=u;_++)for(let g=d;g<=h;g++)s[_*t+g]<m&&(s[_*t+g]=m);return}for(let m=c;m<=u;m++)for(let _=d;_<=h;_++){let g=((_-l[0][0])*(l[2][1]-l[0][1])-(l[2][0]-l[0][0])*(m-l[0][1]))/f,p=((l[1][0]-l[0][0])*(m-l[0][1])-(_-l[0][0])*(l[1][1]-l[0][1]))/f;if(g<-.25||p<-.25||g+p>1.25)continue;let b=o??Math.max(0,Math.min(Math.max(l[0][2],l[1][2],l[2][2]),l[0][2]+(l[1][2]-l[0][2])*g+(l[2][2]-l[0][2])*p));s[m*t+_]<b&&(s[m*t+_]=b)}}function ec(s,t,e,n){let[i,r,a]=q.meta.core,o=[s,t,e];o.some(l=>l[0]>i&&l[0]<i+a&&l[1]>r&&l[1]<r+a)&&wu(be.c,be.cn,be.cn,i,r,2,o,n),wu(be.f,be.fw,be.fh,q.X0,q.N0,4,o,n)}function Lu(s){let t=s.P,e=s.I;for(let n=0;n<s.m;n+=3){let i=[0,1,2].map(r=>{let a=e[n+r]*3;return[t[a],-t[a+2],t[a+1]]});ec(i[0],i[1],i[2])}}function Du(s,t){let e=q.gmat=vu(q.core,q.far,q.coast,q.cr,q.wr),n=q.tiles=[];for(let l=q.N0;l<q.N1;l+=Yi)for(let c=q.X0;c<q.X1;c+=Yi){let u=!1;for(let f=0;f<=32&&!u;f++)for(let m=0;m<=32;m++)if(Sr(c+m*16,l+f*16)>-1){u=!0;break}if(!u)continue;let d=[i(c,l,32),i(c,l,8)],h=new Qt(d[0],e);h.matrixAutoUpdate=!1,h.userData={lod:d,cx:c+Yi/2,cz:-(l+Yi/2)},h.renderOrder=2,s.add(h),n.push(h)}function i(l,c,u){let d=Yi/u,h=u+3,f=new Float32Array(h*h*3),m=new Float32Array(h*h*3),_=[];for(let p=0;p<h;p++)for(let b=0;b<h;b++){let x=Math.min(Math.max(b-1,0),u),v=Math.min(Math.max(p-1,0),u),S=l+x*d,w=c+v*d,E=b!==x+1||p!==v+1,A=(p*h+b)*3,M=16;f[A]=S,f[A+1]=Re(S,w)-(E?9:0),f[A+2]=-w;let y=(Re(S-M,w)-Re(S+M,w))/(2*M),I=(Re(S,w-M)-Re(S,w+M))/(2*M),D=Math.hypot(y,1,I);if(m[A]=y/D,m[A+1]=1/D,m[A+2]=-I/D,b<h-1&&p<h-1){let O=p*h+b;_.push(O,O+1,O+h+1,O,O+h+1,O+h)}}let g=new _e;return g.setAttribute("position",new pe(f,3)),g.setAttribute("normal",new pe(m,3)),g.setIndex(_),g.computeBoundingSphere(),g}let r=new Qt(new pn(26e3,26e3,1,1).rotateX(-Math.PI/2),yu(q.coast,q.wr));r.position.set(1600,0,-1200),r.frustumCulled=!1,r.renderOrder=3,s.add(r);let a=new me(8192);for(let l of q.meta.coast)for(let c=1;c<l.length;c++){let[u,d]=[l[c-1],l[c]],h=Math.max(Re(u[0],u[1]),1.7),f=Math.max(Re(d[0],d[1]),1.7);for(let[m,_,g,p]of[[u,d,h,f],[d,u,f,h]])a.quad([m[0],-1.5,m[1]],[_[0],-1.5,_[1]],[_[0],p+.25,_[1]],[m[0],g+.25,m[1]],C.STONE,[128,124,118],{ao:.4})}let o=a.mesh(Rn());o.frustumCulled=!1,s.add(o)}var Hg=["e9dcc0","dcc19a","d3a184","c4c4bf","efeae0","b9c3b1","afc0ca","d1b48c","b98570","e4d2a4","d9d3c8","cbb6a4","e8e4da","bfa98f"].map(s=>bo(parseInt(s,16))),Vg=["f0ebe0","ab7460","cfb07c","8fa9a5","c98f79","e7dcc3","8d9fb5","a7b48f"].map(s=>bo(parseInt(s,16))),Gg=["ded3bf","d3c6ae","e6dfd1","c9bca6","d8c3a5","cfc9bf"].map(s=>bo(parseInt(s,16))),Tu=[226,214,190];async function Nu(s,t,e,n){let i=q.bld,r=i.getUint32(0,!0),a=q.bmat=Rn(),o=4,l=Vn(5),c=new Map;q.chunks=[];let[u,d,h]=q.meta.core,f=(_,g)=>{let p=((g-q.N0)/Yi|0)*64+((_-q.X0)/Yi|0),b=c.get(p);return b||(b={g:new me(8192),marks:[],core:!1},c.set(p,b)),b},m=performance.now();for(let _=0;_<r;_++){let g=i.getUint16(o,!0)/5+q.X0,p=i.getUint16(o+2,!0)/5+q.N0,b=i.getUint16(o+4,!0)/10,x=i.getUint8(o+6),v=i.getUint8(o+7);o+=8;let S=[];for(let A=0;A<v;A++){let M=i.getUint8(o);o+=2;let y=[];for(let I=0;I<M;I++,o+=4)y.push([i.getInt16(o,!0)/20+g,i.getInt16(o+2,!0)/20+p]);S.push(y)}let w=f(g,p),E=g>u&&g<u+h&&p>d&&p<d+h;w.core||(w.core=E),Wg(w.g.frame(0,0,0,1),S,g,p,b,x,E,l),w.marks.push(w.g.m),!(_&511)&&performance.now()-m>60&&(e(.25+.4*_/r),await n(),m=performance.now())}for(let[_,g]of c){let p=g.g.mesh(a),b=g.marks,x=v=>b[Math.min(b.length-1,Math.floor(b.length*v))];p.userData={full:g.g.m,mid:x(.62),low:x(.28)},p.renderOrder=1,s.add(p),q.chunks.push(p),g.g=null}q.bld=null}function Uu(s){let t=0,e=[1,0];for(let c=0;c<s.length;c++){let u=s[c],d=s[(c+1)%s.length],h=Math.hypot(d[0]-u[0],d[1]-u[1]);h>t&&(t=h,e=[(d[0]-u[0])/h,(d[1]-u[1])/h])}let n=1e9,i=-1e9,r=1e9,a=-1e9;for(let c of s){let u=c[0]*e[0]+c[1]*e[1],d=-c[0]*e[1]+c[1]*e[0];n=Math.min(n,u),i=Math.max(i,u),r=Math.min(r,d),a=Math.max(a,d)}let o=(n+i)/2,l=(r+a)/2;return{x:o*e[0]-l*e[1],n:o*e[1]+l*e[0],w:i-n,d:a-r,dx:e[0],dn:e[1]}}var yr=(s,t)=>{let e=!1;for(let n=0,i=t.length-1;n<t.length;i=n++)t[n][1]>s[1]!=t[i][1]>s[1]&&s[0]<(t[i][0]-t[n][0])*(s[1]-t[n][1])/(t[i][1]-t[n][1])+t[n][0]&&(e=!e);return e},tc=(s,t)=>{let e=1e9;for(let n of t)for(let i=0;i<n.length;i++){let r=n[i],a=n[(i+1)%n.length],o=a[0]-r[0],l=a[1]-r[1],c=Math.max(0,Math.min(1,((s[0]-r[0])*o+(s[1]-r[1])*l)/(o*o+l*l||1)));e=Math.min(e,Math.hypot(s[0]-r[0]-o*c,s[1]-r[1]-l*c))}return e},Mr=(s,t)=>s[Math.floor(t()*s.length)];function Wg(s,t,e,n,i,r,a,o){let l=t[0],c=1e9,u=0;for(let E of l){let A=Re(E[0],E[1]);c=Math.min(c,A),u=Math.max(u,A)}let d=Math.max(c+i,u+2.6),h=Math.abs(l.reduce((E,A,M)=>{let y=l[(M+1)%l.length];return E+A[0]*y[1]-y[0]*A[1]},0))/2,f=r===6||r===7||r===5||r===8||r===10||r===9?Uu(l):null,m,_,g,p=0,b=Cn;switch(r){case 1:m=C.AHSAP,_=Mr(Vg,o),p=1;break;case 2:m=C.KAGIR,_=Mr(Gg,o),p=h<500?1:0;break;case 3:m=C.MODERN,_=Mr([[190,200,208],[208,205,198],[168,178,186]],o);break;case 4:m=C.PLAIN,_=Mr([[186,180,170],[160,166,170],[172,150,132]],o),p=h<900?1:0,b=[126,132,138];break;case 5:m=i>8?C.BRICK:C.BRICK,_=[222,206,184];break;case 7:m=C.STONE,_=Gn;break;case 8:m=C.KAGIR,_=[206,190,170];break;case 9:m=C.MOSQ,_=Tu,p=1,b=[128,134,142];break;case 10:m=C.KAGIR,_=[216,200,172];break;default:m=o()<.58?C.APT1:C.APT2,_=Mr(Hg,o),p=o()<.8?1:0}if(r===6){qg(s,f,c,i,a,o),Au(l,c+i+Math.min(f.w,f.d)*.32);return}{let E=.86+o()*.2;_=[_[0]*E,_[1]*E,_[2]*E]}g=Ne[m];let x=c-1.5,v=-1.5/g[1];for(let E of t)for(let A=0;A<E.length;A++){let M=E[A],y=E[(A+1)%E.length];s.wall(M[0],M[1],y[0],y[1],x,d,m,_,{v0:v,w:(d-x)/g[1]})}let S=t.slice(1),w=l.length===4&&!S.length;if(r===5){s.poly(l,S,d,C.LEAD,Vt);let E=h>9e3,A=E?9:5.6,M=A*.4,y=Math.ceil(f.w/A/2),I=Math.ceil(f.d/A/2);for(let D=-y;D<=y;D++)for(let O=-I;O<=I;O++){let k=D*A,Y=O*A,G=[f.x+k*f.dx-Y*f.dn,f.n+k*f.dn+Y*f.dx];if(!(!yr(G,l)||S.some(tt=>yr(G,tt))||tc(G,t)<M*.95)){if(E&&(D+O*2)%5){if(O%2)continue;s.frame(G[0],G[1],f.dx,f.dn),s.gable(0,0,A*1.55,A,d,2.2,C.TILE,Cn,C.BRICK,_),s.frame(0,0,0,1)}else s.frus(G[0],G[1],d-.2,d+.7,M*1.03,M,8,C.STONE,Gn),s.dome(G[0],G[1],d+.7,M,M*.8,a?10:6,3);!E&&!((D*7+O*3)%4)&&s.box(G[0]+M,G[1]+M,.8,.8,d,d+2.6,C.STONE,Gn)}}}else if(r===7){s.poly(l,S,d,C.LEAD,Vt);let E=Math.min(f.w,f.d)*.44;s.frus(f.x,f.n,d,d+E*.35,E,E*.97,12,C.STONE,Gn,{smooth:!0}),s.dome(f.x,f.n,d+E*.35,E*.97,E*.85,16,5,Vt,{alem:1.8})}else if(r===8)s.poly(l,S,d,C.PLAIN,Vt),s.frame(f.x,f.n,f.dx,f.dn),s.gable(0,0,f.d*.9,f.w*.94,d,f.d*.28,C.TILE,Cn,C.STONE,Gn),s.box(0,-f.w*.42,4.5,4.5,d-1,d+9,C.DRUM,Gn),s.frus(0,-f.w*.42,d+9,d+15,3.2,.05,4,C.LEAD,Vt,{ph:Math.PI/4}),s.frame(0,0,0,1);else if(r===9&&h>900){s.poly(l,S,d,C.LEAD,Vt);let E=9.5,A=Math.ceil(f.w/E/2),M=Math.ceil(f.d/E/2);for(let y=-A;y<=A;y++)for(let I=-M;I<=M;I++){let D=[f.x+y*E*f.dx-I*E*f.dn,f.n+y*E*f.dn+I*E*f.dx],O=o();if(!(!yr(D,l)||tc(D,t)<4.2)){if(O<.5){let k=3+o()*1.4;s.frus(D[0],D[1],d,d+1.6,k,k,12,C.STONE,Gn),s.dome(D[0],D[1],d+1.6,k,k*.75,14,4,Vt,{alem:1.6})}else O<.85&&(s.frame(D[0],D[1],f.dx,f.dn),s.hip([[-4.4,-4.4],[4.4,-4.4],[4.4,4.4],[-4.4,4.4]],d+1.2,2.4,C.LEAD,Vt,.5),s.box(0,0,8.4,8.4,d,d+1.2,C.PLAIN,Tu,{open:1}),s.frame(0,0,0,1));o()<.4&&(s.box(D[0]+4,D[1]+3,1.1,1.1,d,d+4.4,C.STONE,Gn),s.dome(D[0]+4,D[1]+3,d+4.4,.7,.7,6,2))}}}else if(p&&w&&h<(r===9?900:720)){let E=Math.min(Math.hypot(l[0][0]-l[1][0],l[0][1]-l[1][1]),Math.hypot(l[1][0]-l[2][0],l[1][1]-l[2][1])),A=Math.min(3.6,E*.25),M=.82+o()*.3;if(s.hip(l,d,A,b===Cn?C.TILE:C.LEAD,[b[0]*M,b[1]*M,b[2]*M],r===1||r===9?.9:.4),a&&o()<.55){let y=l[0],I=l[2],D=.34;s.box(y[0]+(I[0]-y[0])*D,y[1]+(I[1]-y[1])*D,.8,.8,d+A*.2,d+A+1.1,C.BRICK,[205,170,150])}E>3&&a&&r===0&&o()<.16&&q.smoke&&q.smoke.push([l[0][0]+(l[2][0]-l[0][0])*.34,d+A+1.2,l[0][1]+(l[2][1]-l[0][1])*.34])}else if(s.poly(l,S,d,C.PLAIN,[150,148,146]),a&&h>90&&o()<.7){let E=l[0],A=l[l.length>>1],M=[(E[0]+A[0])/2,(E[1]+A[1])/2];yr(M,l)&&!S.some(y=>yr(M,y))&&tc(M,t)>2.4&&s.box(M[0],M[1],3,3.6,d,d+2.4,C.PLAIN,_)}r===10&&Xg(s,l,d,_),Au(l,d+(p?1.5:.3))}function Au(s,t){for(let e=1;e<s.length-1;e++)s.length===4&&ec(s[0],s[e],s[e+1],t);if(s.length!==4)for(let e of Fi.triangulateShape(s.map(n=>new Lt(n[0],n[1])),[]))ec(s[e[0]],s[e[1]],s[e[2]],t)}function Xg(s,t,e,n){let i=Uu(t);s.frame(i.x,i.n,i.dx,i.dn);let r=i.d,a=i.w;s.box(0,0,r*.9,a*.9,e,e+1.2,C.STONE,n),s.hip([[-r*.45,-a*.45],[r*.45,-a*.45],[r*.45,a*.45],[-r*.45,a*.45]],e+1.2,11,C.LEAD,[104,112,124]);for(let o of[-1,1])for(let l of[-1,1])s.frus(o*r*.46,l*a*.46,e-24,e+7,5,5,12,C.KAGIR,n,{smooth:!0}),s.frus(o*r*.46,l*a*.46,e+7,e+20,5.6,.1,12,C.LEAD,[104,112,124]);s.frame(0,0,0,1)}function qg(s,t,e,n,i,r){let a=t.dx,o=t.dn,l=[.67,-.742];for(let[x,v]of[[t.dx,t.dn],[-t.dx,-t.dn],[t.dn,-t.dx],[-t.dn,t.dx]])x*l[0]+v*l[1]>a*l[0]+o*l[1]&&(a=x,o=v);let c=Math.abs(a*t.dx+o*t.dn)>.7,u=c?t.w:t.d,d=c?t.d:t.w,h=Math.min(d,u),f=r()<.6?Gn:kt,m=i?16:10;s.frame(t.x,t.n,a,o,e);let _=Math.max(0,(u-h)/2),g=h*.4,p=n*.3+1;if(s.box(0,_*.5,d*.98,Math.max(h,u-_*.5)*.98,-1.5,n,C.MOSQ,f),s.frus(0,_,n,n+p,g*1.04,g,m,C.DRUM,f,{smooth:!0,w:1}),s.dome(0,_,n+p,g,g*.82,m,5,Vt,{alem:2}),h>13)for(let x of[-1,1])for(let v of[-1,1])s.dome(x*h*.4,_+v*h*.4,n,h*.1,h*.1,7,2);if(_>2.5){let x=Math.max(3,Math.round(d/5));for(let v=0;v<x;v++)s.dome((v+.5-x/2)*d/x,-u/2+2.4,n-.1,Math.min(2.3,d/x*.45),1.6,7,2)}let b=n+9+h*.72;Ue(s,d*.49,-u/2+Math.min(u*.35,_*2+1),b,Math.max(.95,h*.045),h>24?2:1,f,i?10:6),h>32&&Ue(s,-d*.49,-u/2+Math.min(u*.35,_*2+1),b,Math.max(.95,h*.045),2,f,i?10:6),s.frame(0,0,0,1)}function Ue(s,t,e,n,i,r,a=kt,o=14,l={}){let c=n*.15,u=n-c-n*.035,d=l.base??n*.2,h=l.lay??C.STONE;s.box(t,e,i*3,i*3,-1.5,d*.78,h,a,{open:1}),s.frus(t,e,d*.78,d,i*1.75,i*1.05,8,h,a,{ph:Math.PI/8}),s.frus(t,e,d,u,i*1.03,i*.86,o,h,a,{smooth:!0});let f=u-d;for(let m=0;m<r;m++){let _=r===1?d+f*.8:r===2?d+f*(.52+m*.3):d+f*(.4+m*.235);s.frus(t,e,_-i*1.5,_,i*.95,i*1.75,o,C.STONE,a),s.frus(t,e,_,_+.95,i*1.75,i*1.75,o,C.DRUM,a,{u:o,w:.5,cap:1}),s.dome(t,e,_,i*1.66,.1,o,1,a,{lay:C.PLAIN})}s.frus(t,e,u,u+.4,i*1.12,i*1.12,o,C.STONE,a),s.frus(t,e,u+.4,n-n*.03,i*1.12,.05,o,C.LEAD,[112,119,129]),s.alem(t,e,n-n*.045,Math.max(1.6,n*.05))}function Fu(s,t){let e=new DataView(q.trees),n=e.byteLength/6,i=new Map;for(let d=0;d<n;d++){let h=e.getUint16(d*6,!0)/5+q.X0,f=e.getUint16(d*6+2,!0)/5+q.N0,m=e.getUint8(d*6+4),_=e.getUint8(d*6+5)/100,g=((f-q.N0)/256|0)*128+((h-q.X0)/256|0),p=i.get(g);p||i.set(g,p=[[],[],[],[]]),p[m].push([h,f,_])}let r=[Ru(3,1.25),Ru(8,.95),Cu(1),Cu(0)],a=$g(),o=new ae,l=new an,c=new N(0,1,0),u=Vn(77);q.treeChunks=[];for(let d of i.values())d.forEach((h,f)=>{if(!h.length)return;let m=new On(r[f],a,h.length);h.sort(()=>u()-.5),h.forEach(([_,g,p],b)=>{l.setFromAxisAngle(c,u()*6.28);let x=p*(.92+u()*.16);o.compose(new N(_,Re(_,g)-.15,-g),l,new N(x,p,x)),m.setMatrixAt(b,o)}),m.computeBoundingSphere(),m.matrixAutoUpdate=!1,m.userData.n=h.length,s.add(m),q.treeChunks.push(m)})}function Ou(s,t,e,n,i){let r=new _e;return r.setAttribute("position",new jt(s,3)),r.setAttribute("normal",new jt(t,3)),r.setAttribute("uv",new jt(e,2)),r.setAttribute("aC",new jt(n,3)),r.setIndex(i),r}function Ru(s,t){let e=Vn(s),n=[],i=[],r=[],a=[],o=[],l=11*t,c=(h,f,m,_)=>{let g=new N().subVectors(f,h).normalize(),p=new N(0,0,1).cross(g).normalize();p.lengthSq()<.1&&p.set(1,0,0);let b=new N().crossVectors(g,p),x=n.length/3,v=5;for(let S=0;S<=v;S++){let w=S/v*6.283,E=Math.cos(w),A=Math.sin(w);for(let[M,y]of[[h,m],[f,_]])n.push(M.x+(p.x*E+b.x*A)*y,M.y+(p.y*E+b.y*A)*y,M.z+(p.z*E+b.z*A)*y),i.push(p.x*E+b.x*A,p.y*E+b.y*A,p.z*E+b.z*A),r.push(-1,-1),a.push(.2,.165,.135)}for(let S=0;S<v;S++){let w=x+S*2;o.push(w,w+2,w+3,w,w+3,w+1)}},u=new N,d=new N(.2,l*.36,.1);c(u,d,.36*t,.26*t);for(let h=0;h<5;h++){let f=h/5*6.28+e(),m=new N(Math.cos(f)*l*(.2+e()*.1),l*(.62+e()*.16),Math.sin(f)*l*(.2+e()*.1));c(d,m,.17*t,.05*t)}for(let h=0;h<7;h++){let f=h/7*6.28+e()*.5,m=l*(.36+e()*.1),_=h<5?.25+e()*.35:1.1,g=h<5?l*.13:0,p=Math.cos(f)*g,b=Math.sin(f)*g,x=h<5?l*.3:l*.55,v=-Math.sin(f),S=Math.cos(f),w=Math.cos(f)*Math.sin(_),E=Math.cos(_),A=Math.sin(f)*Math.sin(_),M=l*.72,y=n.length/3;for(let[I,D]of[[-1,0],[1,0],[1,1],[-1,1]]){n.push(p+v*m*I+w*M*(D-(h<5?0:.5)),x+E*M*D,b+S*m*I+A*M*(D-(h<5?0:.5)));let O=Math.hypot(v*I*.6+w,.75,S*I*.6+A);i.push((v*I*.6+w)/O,.75/O,(S*I*.6+A)/O),r.push((I+1)/2,D),a.push(1,1,1)}o.push(y,y+1,y+2,y,y+2,y+3)}return Ou(n,i,r,a,o)}function Cu(s){let t=Vn(9),e=[],n=[],i=[],r=[],a=[],o=[];if(s)for(let c=0;c<7;c++){let u=c/6;o.push([1.25*Math.sin(.5+u*2.35)+.18,1+c*2,3.4])}else for(let c=0;c<7;c++)o.push([3.5*(1-c/7.6),1.5+c*1.45,2.5]);o.forEach(([c,u,d],h)=>{let f=e.length/3,m=11,_=t()*6;for(let g=0;g<=m;g++){let p=g%m,b=p/m*6.283+_,x=(p%2?1.12:.74)*(.9+(Math.sin(p*7.3+h*3)+1)*.1),v=Math.cos(b),S=Math.sin(b),w=p%2?.55:0;e.push(v*c*x,u-w*(s?.4:1),S*c*x),n.push(v*.85,.35,S*.85),i.push(s?-3:-2,0),r.push(.038,.062,.042),e.push(v*c*.12,u+d,S*c*.12),n.push(v*.7,.75,S*.7),i.push(s?-3:-2,0),r.push(.075,.11,.07)}for(let g=0;g<m;g++){let p=f+g*2;a.push(p,p+1,p+3,p,p+3,p+2)}});let l=e.length/3;for(let c=0;c<=5;c++){let u=c/5*6.283;for(let d of[-.3,2.4])e.push(Math.cos(u)*.22,d,Math.sin(u)*.22),n.push(Math.cos(u),0,Math.sin(u)),i.push(-1,-1),r.push(.15,.12,.1)}for(let c=0;c<5;c++){let u=l+c*2;a.push(u,u+1,u+3,u,u+3,u+2)}return Ou(e,n,i,r,a)}function Yg(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=Vn(21);e.lineCap="round";let i=[],r=(o,l,c,u,d,h)=>{let f=o+Math.cos(c)*u,m=l-Math.sin(c)*u;if(i.push([o,l,f,m,d]),h>0){let _=h>3?3:2+(n()<.55?1:0);for(let g=0;g<_;g++)r(f,m,c+(n()-.5)*1.35,u*(.62+n()*.24),d*.66,h-1);n()<.6&&r(o+(f-o)*.55,l+(m-l)*.55,c+(n()<.5?-1:1)*(.5+n()*.5),u*.6,d*.55,h-1)}};for(let o of[1.57,1.05,2.1])r(512/2,508,o,512*.2,8,5);e.strokeStyle="#4a3f36";for(let o of i)e.lineWidth=Math.max(1.5,o[4]),e.beginPath(),e.moveTo(o[0],o[1]),e.lineTo(o[2],o[3]),e.stroke();e.strokeStyle="#eef3f8";for(let o of i){e.lineWidth=Math.max(1.3,o[4]*.62);let l=Math.max(.8,o[4]*.34);e.globalAlpha=Math.abs(o[2]-o[0])>Math.abs(o[3]-o[1])*.45?1:.35,e.beginPath(),e.moveTo(o[0],o[1]-l),e.lineTo(o[2],o[3]-l),e.stroke()}let a=new fn(t);return a.colorSpace=gn,a.anisotropy=4,a}function $g(){return new oe({side:Se,uniforms:{...ne,uTwig:{value:Yg()}},vertexShader:"attribute vec3 aC; varying vec3 vN,vW,vC; varying vec2 vT; uniform float uTime; void main(){vec4 w=instanceMatrix*vec4(position,1.); float s=sin(uTime*1.3+w.x*.21+w.z*.17)*.012*position.y; w.x+=s; w.z+=s*.6; vW=w.xyz; vN=normalize(mat3(instanceMatrix)*normal); vT=uv; vC=aC; gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D uTwig; varying vec3 vN,vW,vC; varying vec2 vT; ${$e}
void main(){ vec3 a=vC; vec3 n=normalize(vN);
  if(vT.x>-.5){ vec4 t=texture2D(uTwig,vT); float d=length(vW-cameraPosition); if(t.a<mix(.42,.16,smoothstep(40.,500.,d))) discard; a=lin(t.rgb/max(t.a,.3)); a=mix(a,vec3(.62,.655,.70),.18*uSnowAmt); }
  else { float k=texture2D(uNoise,vW.xz*.55+vW.y*.37).g; if(!gl_FrontFacing) a*=.45; float s=vT.x<-1.5?smoothstep(.50,.66,k*.8+n.y*(vT.x<-2.5?.14:.30)):smoothstep(.5,.8,n.y+k*.4)*.6; a=mix(a,vec3(.78,.83,.885),s*uSnowAmt); }
  vec3 c=a*lightAt(n)*(.72+.28*smoothstep(0.,6.,vW.y)); gl_FragColor=vec4(toScreen(fogged(c,vW)),1.); }`})}function Bu(s,t){let e=s.position;for(let n of q.tiles){let i=Math.hypot(n.userData.cx-e.x,n.userData.cz-e.z),r=n.userData.lod[i<1300?0:1];n.geometry!==r&&(n.geometry=r)}for(let n of q.chunks){let i=n.geometry.boundingSphere,r=Math.max(0,i.center.distanceTo(e)-i.radius);n.visible=r<t.far,n.geometry.setDrawRange(0,r<t.lod1?n.userData.full:r<t.lod2?n.userData.mid:n.userData.low)}for(let n of q.treeChunks){let i=n.boundingSphere,r=Math.max(0,i.center.distanceTo(e)-i.radius);n.visible=r<t.tree;let a=r<t.tree*.3?1:r<t.tree*.6?.6:.35;n.count=Math.max(1,Math.ceil(n.userData.n*a))}}var Zg=[214,158,130],Ge=[226,216,196],tn=[176,172,164],nc=[70,66,62];var _i=[112,119,129];var vi=[[1,1],[1,-1],[-1,-1],[-1,1]];function Kt(s,t,e,n={}){var r;let i=t.mesh(Rn({flood:n.flood??1,base:e,...n}));return s.add(i),n.ghost||Lu(t),((r=q).heroes||(r.heroes=[])).push(i),i}function ws(s,t,e,n,i,r,a,o,l,c,u={}){let d=(n-t)/r,h=(i-e)/r,f=Math.hypot(d,h),m=h/f,_=-d/f;for(let S=0;S<r;S++){let w=t+d*S,E=e+h*S;u.closed||(s.arch(w,E,w+d,E+h,0,o*.55,o,f*.07,C.STONE,c,8),s.arch(w+d,E+h,w,E,0,o*.55,o,f*.07,C.STONE,c,6),s.frus(w,E,0,o*.55,.38,.32,7,C.STONE,kt,{smooth:!0}));let A=w+d/2-m*a/2,M=E+h/2-_*a/2;s.frus(A,M,o-.1,o+.7,l*1.02,l,12,C.STONE,c),s.dome(A,M,o+.7,l,l*.72,14,4,Vt,{alem:l*.55})}let g=(S,w)=>[S,o,w],p=g(t,e),b=g(n,i),x=g(n-m*a,i-_*a),v=g(t-m*a,e-_*a);s.quad(p,b,x,v,C.LEAD,Vt)}function Er(s,t){let{r:e,top:n,hw:i,hb:r,hf:a,c:o}=t,l=t.wall??n*.3,c=e*.82,u=n*.085,d=n-c-u,h=t.sr??e*.92,f=d-h*.74;s.box(0,(a-r)/2,i*2,a+r,-2,l,C.MOSQ,o);let m=(i+Math.min(a,r))/2,_=Math.min(m*.84,e*1.95);s.box(0,0,_*2,_*2,l,l+(f-l)*.55,C.MOSQ,o,{w:.5});let g=e*1.09;s.box(0,0,g*2,g*2,l,d-.6,C.STONE,o),s.frus(0,0,d-.8,d+u,e*1.07,e*1.03,28,C.DRUM,o,{u:28,w:1,smooth:!0}),s.frus(0,0,d+u,d+u+.45,e*1.09,e*1.05,28,C.STONE,kt),s.dome(0,0,d+u+.4,e*1.03,c,40,10,Vt,{alem:e*.34});for(let b=0;b<28;b++){let x=(b+.5)/28*6.2832;s.box(Math.cos(x)*e*1.09,Math.sin(x)*e*1.09,.7,.7,d,d+u*.92,C.STONE,o)}let p=t.semi==="x2"?[[0,1],[0,-1]]:[[0,1],[0,-1],[1,0],[-1,0]];for(let[b,x]of p){let v=b*g*.93,S=x*g*.93;s.frus(v,S,f-n*.055,f,h*1.03,h,26,C.DRUM,o,{u:20,w:.7,smooth:!0}),s.dome(v,S,f,h,h*.74,30,7);let w=h*.46,E=h*.86;for(let A of[-1,1]){let M=v+(b*.78+x*A*.74)*E,y=S+(x*.78+b*A*.74)*E,I=f-w*1.15;s.frus(M,y,l-.5,I,w*1.05,w,14,C.DRUM,o,{u:9,w:.7,smooth:!0}),s.dome(M,y,I,w,w*.78,16,4,Vt,{alem:w*.4})}}for(let[b,x]of vi){s.frus(b*g*1.02,x*g*1.02,l,d+u*.75,e*.2,e*.19,8,C.STONE,o),s.dome(b*g*1.02,x*g*1.02,d+u*.75,e*.205,e*.26,12,4,Vt,{alem:e*.16});let v=_*.83,S=t.cr??e*.3;if(s.frus(b*v,x*v,l,l+(f-l)*.72,S*1.04,S,12,C.DRUM,o,{u:8,w:.6,smooth:!0}),s.dome(b*v,x*v,l+(f-l)*.72,S,S*.8,14,4,Vt,{alem:S*.45}),t.outer){let w=b*i*.86,E=x>0?a*.86:-r*.86;s.frus(w,E,l,l+1.4,S*.9,S*.88,12,C.STONE,o),s.dome(w,E,l+1.4,S*.88,S*.7,12,4,Vt,{alem:S*.4})}}if(t.semi==="x2")for(let b of[-1,1]){s.box(b*g*1,0,1.2,g*1.7,l,d-.4,C.DRUM,o,{w:3});let x=5;for(let v=0;v<x;v++){let S=e*(v%2?.23:.36),w=(v-2)*i*.4;s.frus(b*(i+g)*.5,w,l,l+1.8,S*1.03,S,14,C.STONE,o),s.dome(b*(i+g)*.5,w,l+1.8,S,S*.8,16,4,Vt,{alem:S*.4})}for(let v of[-1,1])s.box(b*g*1.02,v*g*.96,3,3,l,d+u,C.STONE,o)}if(t.court){let[b,x,v]=t.court,S=-r,w=-r-x,E=t.ch??l*.62,A=Math.round(b*2/(v*2.35)),M=Math.round(x/(v*2.35)),y=v*2.3;s.wall(-b,w,b,w,-2,E,C.MOSQ,o,{w:1}),s.wall(b,w,b,S,-2,E,C.MOSQ,o,{w:1}),s.wall(-b,S,-b,w,-2,E,C.MOSQ,o,{w:1}),ws(s,b-y,w+y,-b+y,w+y,A-2,y,E,v,o),ws(s,-b+y,w,-b+y,S,M,y,E,v,o),ws(s,b-y,S,b-y,w,M,y,E,v,o),ws(s,-b,S-y,b,S-y,A,y,E+1.6,v,o);for(let[D,O]of[[-1,0],[1,0]])s.dome(D*(b-y/2),w+y/2,E,v,v*.8,12,4);s.box(0,w,8.5,3.4,-2,E*1.75,C.STONE,kt),s.arch(-3,w-1.75,3,w-1.75,0,E*.7,E*1.35,.8,C.STONE,[120,112,102],10),s.dome(0,w,E*1.75,2.4,2,12,4,Vt,{alem:1.6});let I=(w+S)/2;s.frus(0,I,-1,3.6,2.9,2.9,6,C.DRUM,kt,{u:6,w:1}),s.dome(0,I,3.6,3.5,2,12,4,Vt,{alem:1.4})}}var rc=[],zu=rc;function ku(s){let t,e,n=(i,r,a,o,l=Re(i,r))=>(t=new me(2e4),e=l,t.frame(i,r,a,o,l));n(158.4,-750,.7,-.714),Er(t,{r:12.6,top:43,hw:26.5,hb:26,hf:26,wall:15,c:[224,220,210],court:[30,54,2.9],ch:9.5,outer:1,cr:3.6});for(let[i,r]of[[-28.6,-28.4],[28.6,-28.4],[-28.6,28.4],[28.6,28.4]])Ue(t,i,r,64,1.55,3,[228,224,214],16);for(let i of[-31,31])Ue(t,i,-83,54,1.45,2,[228,224,214],16);for(let i of[-1,1])for(let r=0;r<6;r++)t.dome(i*28.5,-20+r*8,9,1.9,1.3,10,3);for(let i of[-1,1])t.box(i*28.5,0,4.2,48,-2,9,C.DRUM,[224,220,210],{w:2});Kt(s,t,e),n(424.1,-385.7,.843,-.538);{let i=Zg,r=[198,146,120];t.box(0,1,70,74,-2,13,C.MOSQ,i,{w:1.5}),t.box(0,1,66,70,13,21.5,C.DRUM,i,{w:2}),t.box(0,-42,62,12,-2,14,C.MOSQ,i),t.box(0,-50,60,6,-2,8.5,C.KAGIR,r),t.box(0,0,36,37,20,40,C.STONE,i),t.box(0,0,40,40,39.6,41.4,C.STONE,i);for(let a of[-1,1]){t.box(a*18.4,0,1,31,22,39,C.DRUM,r,{w:4});for(let o of[-1,1]){t.box(a*27.5,o*15.4,20,7.4,-2,33,C.STONE,i),t.quad([a*37.5,33,o*15.4-a*3.7],[a*37.5,33,o*15.4+a*3.7],[a*17.5,39.5,o*15.4+a*3.7],[a*17.5,39.5,o*15.4-a*3.7],C.LEAD,Vt);for(let l of[-3.7,3.7])t.tri(...l*a<0?[[a*37.5,33,o*15.4+l],[a*17.5,39.5,o*15.4+l],[a*17.5,33,o*15.4+l]]:[[a*17.5,33,o*15.4+l],[a*17.5,39.5,o*15.4+l],[a*37.5,33,o*15.4+l]],C.STONE,i);t.box(a*21,o*15.4,4.4,4.4,38,41.5,C.STONE,i),t.dome(a*21,o*15.4,41.5,2.3,1.8,10,3)}}t.frus(0,0,41,45.4,17.6,17,40,C.DRUM,i,{u:40,w:1.1,smooth:!0});for(let a=0;a<40;a++){let o=(a+.5)/40*6.2832;t.box(Math.cos(o)*17.5,Math.sin(o)*17.5,1,1,41,45.2,C.STONE,i)}t.dome(0,0,45.2,16.8,10.6,48,11,Vt,{alem:4.6});for(let a of[-1,1]){t.frus(0,a*18,22,27.5,16.6,16.2,28,C.DRUM,i,{u:22,w:1.3,smooth:!0}),t.dome(0,a*18,27.5,16.2,12.6,32,8);for(let o of[-1,1])t.frus(o*14,a*29.5,14,21.5,7.6,7.4,18,C.DRUM,i,{u:10,w:1.6,smooth:!0}),t.dome(o*14,a*29.5,21.5,7.4,6.2,18,5)}t.frus(0,40,-2,20,7.6,7.4,3,C.DRUM,i,{u:6,w:5,a0:-.02,a1:.52,smooth:!1}),t.dome(0,38,20,7.6,6,20,5),t.frus(0,36,13,20.2,8.4,8.4,14,C.STONE,i);for(let a=0;a<6;a++)t.box(-25+a*10,-55,2.6,6,-2,12+a%2*3,C.STONE,r);for(let a of[-1,1])for(let o of[-1,0,1])t.box(a*38,o*22+4,7,5,-2,15,C.STONE,r);for(let[a,o]of[[-26,28],[26,28],[-26,-26],[26,-26]])t.frus(a,o,21,23,4.6,4.5,12,C.STONE,i),t.dome(a,o,23,4.5,3.4,14,4);Ue(t,39.8,-53,60,2.9,1,Ge,14,{base:24}),Ue(t,-32.6,-53.5,60,2.9,1,Ge,14,{base:24}),Ue(t,-33.4,43.3,60,2.5,1,[188,104,78],8,{lay:C.BRICK,base:20}),Ue(t,39,53.3,60,1.9,1,kt,14,{base:18})}Kt(s,t,e),n(-921,449,.67,-.742);{let i=[226,218,200];Er(t,{r:13.6,top:53,hw:31.5,hb:31,hf:33,wall:17,semi:"x2",c:i,court:[29,46,3],ch:10.5,sr:12.6,cr:4});for(let r of[-34.6,34.6])Ue(t,r,-33.5,76,1.95,3,i,16),Ue(t,r*.96,-79.5,56,1.65,2,i,16);for(let r of[-1,1]){t.box(r*33.5,0,5,52,-2,11,C.DRUM,i,{w:2});for(let a=0;a<9;a++)t.dome(r*33.5,-22+a*5.5,11,1.7,1.1,8,3)}}Kt(s,t,e),n(-236,540,.688,-.727),Er(t,{r:9.2,top:38,hw:21,hb:21,hf:21,wall:13,c:[212,206,194],court:[19.5,37,2.4],ch:8.5,outer:1});for(let i of[-22.5,22.5])Ue(t,i,-23,54,1.45,3,[216,210,198],14);Kt(s,t,e),n(-804,-205.5,.633,-.774),Er(t,{r:9,top:40,hw:20.5,hb:20.5,hf:20.5,wall:14,semi:"x2",c:[218,208,190],court:[20.5,40,2.8],ch:8.5,cr:3.2});for(let i of[-1,1]){t.box(i*29,-20,18,12,-2,8,C.MOSQ,[218,208,190]);for(let r=0;r<3;r++)t.dome(i*(23.5+r*5.6),-20,8,2.5,1.9,12,4);Ue(t,i*40.3,-20.8,52,1.6,1,i>0?[206,178,156]:Ge,14,{lay:i>0?C.BRICK:C.STONE})}Kt(s,t,e),n(-1492,196,.676,-.737),Er(t,{r:9.8,top:38,hw:21,hb:21,hf:21,wall:13,c:Ge,court:[21,42,2.8],ch:8.5,outer:1});for(let i of[-23,23])Ue(t,i,-22,55,1.6,2,Ge,14);Kt(s,t,e),n(-380,-192,.7,-.714);{let i=Ge;t.box(0,0,34,34,-2,15,C.MOSQ,i),t.box(0,0,30,30,15,27,C.DRUM,i,{w:2});for(let[r,a]of vi)t.frus(r*14.5,a*14.5,15,31,2.2,2.1,8,C.STONE,i),t.dome(r*14.5,a*14.5,31,2.2,2.6,10,4,Vt,{alem:1.8});t.frus(0,0,27,32,14.4,14,32,C.DRUM,i,{u:26,w:1,smooth:!0}),t.dome(0,0,32,14,12,40,10,Vt,{alem:4}),t.box(0,20,12,7,-2,14,C.MOSQ,i),t.dome(0,20,14,5.4,4,16,5);for(let r=0;r<11;r++){let a=Math.PI*(1+r/10);t.frus(Math.cos(a)*17,-17+Math.sin(a)*22,-2,8,3,3,10,C.STONE,i),t.dome(Math.cos(a)*17,-17+Math.sin(a)*22,8,3,2.3,12,4)}for(let r of[-19.7,19.7])Ue(t,r,-19,58,1.35,2,kt,14)}Kt(s,t,e),n(-524,632,.7,-.71);{let i=[214,200,178];t.box(0,0,40,33,-2,6,C.KAGIR,i),t.box(0,3,27,21,6,17,C.MOSQ,i),t.box(0,3,18,18,17,20,C.STONE,i),t.frus(0,3,20,23,8.2,8,24,C.DRUM,i,{u:18,w:1,smooth:!0}),t.dome(0,3,23,8,6.8,28,8,Vt,{alem:2.6});for(let[r,a]of vi)t.dome(r*8.6,3+a*8.6,17.4,3.6,3,14,4),t.frus(r*9,3+a*9,17,22,1,.9,8,C.STONE,i);ws(t,-14,-12,14,-12,5,5,6,2.3,i,{closed:1}),Ue(t,-15,-8,44,1.2,1,i,12)}Kt(s,t,e),n(507,-248,.76,-.65);{let i=[200,152,124];t.box(0,-12,30,52,-2,15,C.BRICK,i,{open:1}),t.gable(0,-14,30,48,15,5.5,C.TILE,Cn,C.BRICK,i),t.box(0,14,34,26,-2,17,C.BRICK,i),t.frus(0,14,17,27,9.6,9.4,20,C.DRUM,i,{u:20,w:2,smooth:!0}),t.dome(0,14,27,9.6,5,28,6,Cn,{lay:C.TILE,alem:2}),t.frus(0,-4,17,21.5,8.4,8.2,20,C.BRICK,i),t.dome(0,-4,21.5,8.4,4,24,5,Cn,{lay:C.TILE}),t.frus(0,28,-2,15,6.6,6.5,8,C.BRICK,i,{cap:1}),t.dome(0,28,15,6.6,4,16,4,Cn,{lay:C.TILE})}Kt(s,t,e),n(32,-671,.6,.8),t.box(0,0,9,9,-1,.5,C.STONE,tn),t.box(0,0,4.4,4.4,.5,2.6,C.STONE,tn),t.box(0,0,3.4,3.4,2.6,5.4,C.STONE,kt);{let i=[206,150,128],r=Math.SQRT1_2;t.frus(0,0,5.8,23.2,2.2*r*1.35,1.55*r*1.35,4,C.PLAIN,i,{ph:Math.PI/4,smooth:!1}),t.frus(0,0,23.2,25.6,1.55*r*1.35,.02,4,C.PLAIN,i,{ph:Math.PI/4});for(let[a,o]of vi)t.box(a*.9,o*.9,.4,.4,5.4,5.9,C.PLAIN,Eo)}Kt(s,t,e),n(9,-700,.6,.8),t.frus(0,0,-1,.4,3.4,3.4,20,C.STONE,tn,{cap:1});for(let i=0;i<26;i++)for(let r=0;r<3;r++){let a=i*.5+r*2.094;t.frus(Math.cos(a)*.32,Math.sin(a)*.32,.4+i*.19,.66+i*.19,.3,.3,6,C.PLAIN,[74,104,88])}Kt(s,t,e),n(-16,-728,.6,.8),t.box(0,0,8,8,-1,.5,C.STONE,tn),t.box(0,0,4.6,4.6,.5,3.6,C.STONE,tn),t.frus(0,0,3.6,31,2.6,1.3,4,C.OLD,[206,192,170],{ph:Math.PI/4,smooth:!1}),t.frus(0,0,31,32.4,1.3,.1,4,C.OLD,[206,192,170],{ph:Math.PI/4}),Kt(s,t,e),n(141,-543,0,1),t.frus(0,0,-1,1,5.4,5.4,8,C.STONE,kt,{cap:1}),t.frus(0,0,1,2.4,2.4,2.4,8,C.STONE,kt,{cap:1});for(let i=0;i<8;i++){let r=i/8*6.283,a=(i+1)/8*6.283;t.frus(Math.cos(r)*4,Math.sin(r)*4,1,4.6,.3,.26,8,C.PLAIN,[70,88,74]),t.arch(Math.cos(r)*4.2,Math.sin(r)*4.2,Math.cos(a)*4.2,Math.sin(a)*4.2,4.2,4.8,7,.15,C.PLAIN,kt,8)}t.frus(0,0,7,7.4,4.7,4.7,16,C.PLAIN,Eo,{cap:1}),t.dome(0,0,7.4,4.3,3.4,24,7,[78,128,108],{alem:1.8}),Kt(s,t,e),n(526,-417,.68,.73),t.box(0,0,9,9,-1,6,C.MOSQ,[216,208,190],{w:1});for(let[i,r]of vi)t.frus(i*4.6,r*4.6,-1,6,1.7,1.7,10,C.DRUM,kt,{w:1}),t.dome(i*3.4,r*3.4,8,1.1,1.3,10,3,Vt,{alem:.9});t.hip([[-7,-7],[7,-7],[7,7],[-7,7]],6,2.6,C.LEAD,Vt,0),t.frus(0,0,7,9,1.6,1.6,10,C.STONE,kt),t.dome(0,0,9,1.6,1.9,12,4,Vt,{alem:1.2}),Kt(s,t,e),n(545,-378,-.68,-.73),t.box(0,0,38,13,-2,12,C.STONE,Ge),t.arch(-4.4,6.6,4.4,6.6,0,4.6,10.4,1,C.STONE,kt,12),t.box(0,6.55,5.8,.3,0,7.6,C.PLAIN,nc),t.box(0,6.7,7,.3,8.8,10.2,C.PLAIN,[44,70,62]);for(let i of[-1,1])t.arch(i*11-3,6.6,i*11+3,6.6,0,4,8,.6,C.STONE,tn,8),t.frus(i*19,0,-2,14,3.2,3.1,10,C.STONE,Ge,{cap:1});for(let i=0;i<19;i++)for(let r of[-6,6])t.box(-18+i*2,r,1,1,12,13.2,C.STONE,Ge);Kt(s,t,e),n(694,-66,-.42,-.907),t.box(0,0,46,15,-2,11,C.STONE,Ge),t.arch(-4,7.6,4,7.6,0,4.4,9.5,1,C.STONE,kt,12),t.box(0,7.55,5.6,.3,0,7.2,C.PLAIN,nc);for(let i=0;i<23;i++)t.box(-22+i*2,7,1,1,11,12.2,C.STONE,Ge);for(let i of[-1,1])t.frus(i*8.6,8,-2,15.5,3.5,3.3,8,C.STONE,[220,208,188]),t.frus(i*8.6,8,15.5,16.3,3.9,3.9,8,C.STONE,kt),t.frus(i*8.6,8,16.3,27,3.9,.05,8,C.LEAD,_i),t.alem(i*8.6,8,26.5,2.4);ws(t,18,-8,-18,-8,7,6,7,2.2,Ge),Kt(s,t,e),n(700.5,51,.47,.88),t.box(0,0,9,9,-2,25,C.STONE,[222,212,192]),t.box(0,0,10,10,25,26,C.STONE,kt),t.box(0,0,7.6,7.6,26,33.5,C.DRUM,kt,{w:1}),t.box(0,0,9,9,33.5,34.4,C.STONE,kt),t.frus(0,0,34.4,38,5.8,3,4,C.LEAD,_i,{ph:Math.PI/4}),t.frus(0,0,38,50,3,.05,4,C.LEAD,_i,{ph:Math.PI/4}),t.alem(0,0,49.5,3),Kt(s,t,e),n(806,-22,.49,.87);for(let i=0;i<10;i++){let r=-70+i*14.4;t.frus(6,r,8,10.4,4.6,4.4,12,C.STONE,Ge),t.dome(6,r,10.4,4.4,3.4,16,5);for(let a of[2.4,9.8])t.frus(a,r+7,7,15,1.5,.85,8,C.STONE,Ge),t.dome(a,r+7,15,1,.9,8,3)}t.box(6,-5,13,150,-2,8.4,C.KAGIR,Ge),Kt(s,t,e),n(-904,-112,-.12,-.9927);{let i=[224,214,196];for(let r of[-1,1]){t.box(r*11.4,0,7.4,11,-2,17,C.KAGIR,i);for(let[a,o]of vi)t.box(r*11.4+a*3.2,o*5,1.5,1.5,17,19.6,C.STONE,kt);for(let a=0;a<4;a++)for(let o of[-5,5])t.box(r*11.4-2+a*1.3,o,.7,.7,17,18.3,C.STONE,kt)}for(let r of[5.4,-5.4]){let a=r>0?1:-1;for(let[o,l,c]of[[-7.7,-3.2,5.5],[-3.2,3.2,7],[3.2,7.7,5.5]])t.arch(a>0?l:o,r,a>0?o:l,r,0,c,13.4,.8,C.STONE,i,12,1.2)}t.box(0,0,15.4,10.9,13.4,16,C.STONE,kt,{bottom:1}),t.box(0,5.5,9,.4,13.8,15.5,C.PLAIN,[40,78,66]),t.box(0,0,7,9,16,18.4,C.STONE,i);for(let r=0;r<12;r++)for(let a of[-5,5])t.box(-7+r*1.27,a,.7,.8,16,17.2,C.STONE,kt);for(let r of[-1,1])t.box(r*4.4,0,2,8,-2,13.4,C.STONE,i);rc.push([0,e+18.4,0,t.ox,t.on])}Kt(s,t,e),n(-939,139,-.12,-.9927);{let i=[218,206,184];t.box(0,0,122,34,-2,18,C.KAGIR,i);for(let r of[-1,0,1])t.box(r*48,0,26,44,-2,20,C.KAGIR,i),t.hip([[r*48-13,-22],[r*48+13,-22],[r*48+13,22],[r*48-13,22]],20,5,C.LEAD,_i,.6);t.hip([[-60,-17],[60,-17],[60,17],[-60,17]],18,5.5,C.LEAD,_i,.6);for(let r=0;r<6;r++)t.frus(-8+r*3.2,25,0,12,.7,.6,10,C.STONE,kt);t.box(0,24,19,5,12,13.6,C.STONE,kt,{bottom:1}),t.gable(0,24,5,19,13.6,0,C.LEAD,Vt)}Kt(s,t,e),n(-849,87,0,1);{let i=[232,226,212];t.frus(0,0,-2,8,6.6,5.4,8,C.STONE,i),t.frus(0,0,8,10,5.6,5,16,C.STONE,i),t.frus(0,0,10,50,4.4,3.5,20,C.STONE,i,{smooth:!0}),t.frus(0,0,50,53,3.5,6,16,C.STONE,i);let r=53;for(let[a,o]of[[6,7.5],[4.6,6],[3.7,5],[2.8,4.2]])t.frus(0,0,r,r+o,a,a*.98,16,C.DRUM,i,{u:12,w:1,smooth:!0}),t.frus(0,0,r+o,r+o+.6,a*1.1,a*1.1,16,C.STONE,kt,{cap:1}),r+=o+.6;t.dome(0,0,r,2.6,2,16,4),t.frus(0,0,r+1.8,88,.22,.08,6,C.PLAIN,[230,230,230]),q.beyazit=[-849,e+62,-87]}Kt(s,t,e),n(-312.3,-383,0,1),t.box(0,0,9,9,-1,6,C.STONE,tn);for(let i=0;i<7;i++)t.frus(0,0,6+i*3.9,9.7+i*3.9,1.75,1.72,16,C.PLAIN,[104,62,58],{smooth:!0}),t.frus(0,0,9.6+i*3.9,10+i*3.9,1.95,1.95,16,C.PLAIN,[60,56,56]);t.frus(0,0,33.4,35,1.9,1.9,12,C.STONE,tn,{cap:1}),Kt(s,t,e),n(893,293,0,1),t.box(0,0,4,4,-1,2.4,C.STONE,tn),t.frus(0,0,2.4,16,.85,.75,14,C.PLAIN,Ge,{smooth:!0}),t.box(0,0,2.4,2.4,16,17.8,C.STONE,kt),Kt(s,t,e),n(-66,1514.5,0,1,Re(-66,1514)-2);{let i=[204,190,166];t.frus(0,0,-2,40,8.6,8.2,28,C.OLD,i,{smooth:!0});for(let r of[14,22,30,36])for(let a=0;a<8;a++){let o=a/8*6.283;t.box(Math.cos(o)*8.05,Math.sin(o)*8.05,1.1,1.1,r,r+2.4,C.PLAIN,nc)}t.frus(0,0,40,41,8.9,8.9,28,C.STONE,i,{cap:1}),t.frus(0,0,41,46.5,7.7,7.7,28,C.DRUM,i,{u:14,w:1,smooth:!0}),t.frus(0,0,46.5,47.2,9.2,9.2,28,C.STONE,kt,{cap:1}),t.frus(0,0,47.2,48.2,9.1,9.1,28,C.STEEL,[90,92,94]),t.frus(0,0,47.2,51.5,7,7,28,C.DRUM,i,{u:14,w:1,smooth:!0}),t.frus(0,0,51.5,65,8,.3,28,C.LEAD,[96,110,128],{smooth:!0}),t.alem(0,0,64.5,4)}Kt(s,t,e),n(2445,1010,.2,.98,1.4);{let i=kt;t.frus(0,0,-3,1.2,21,20,14,C.STONE,tn,{cap:1,capl:C.PAVE}),t.box(2,0,20,17,1,7.5,C.DRUM,i,{w:1.4}),t.hip([[-8,-8.5],[12,-8.5],[12,8.5],[-8,8.5]],7.5,2.4,C.TILE,Cn,.5),t.box(-6,0,8,8,1,15.5,C.STONE,i),t.box(-6,0,9.6,9.6,15.5,16.3,C.STONE,kt),t.frus(-6,0,16.3,20.8,3.4,3.3,8,C.DRUM,i,{u:8,w:1}),t.frus(-6,0,20.8,21.3,4.1,4.1,8,C.STONE,kt,{cap:1}),t.dome(-6,0,21.3,3.3,3.4,16,6,_i),t.frus(-6,0,24.5,33,.14,.07,6,C.PLAIN,kt),rc.push([-6,e+32.4,0,t.ox,t.on,t.fx,t.fn])}Kt(s,t,e),n(4353,3921,-.62,-.78);{let i=[240,234,224];t.box(0,4,17,17,-2,17,C.DRUM,i,{w:2.4}),t.box(0,-12,26,15,-2,9,C.KAGIR,i),t.hip([[-13,-19.5],[13,-19.5],[13,-4.5],[-13,-4.5]],9,2,C.LEAD,Vt,.3);for(let[r,a]of vi)t.frus(r*8.2,4+a*8.2,0,20,1.2,1.1,8,C.STONE,kt),t.dome(r*8.2,4+a*8.2,20,1.3,1.8,10,4,Vt,{alem:1});t.frus(0,4,17,20.5,8,7.6,24,C.DRUM,i,{u:16,w:.8,smooth:!0}),t.dome(0,4,20.5,7.6,6.6,28,8,Vt,{alem:2.6});for(let r of[-9.4,9.4])Ue(t,r,-5.5,39,.95,1,kt,12)}Kt(s,t,e),n(1794,2849,.4,.9);{let i=[236,230,218];t.box(0,0,8.5,8.5,-1,6,C.KAGIR,i),t.box(0,0,6.6,6.6,6,12,C.DRUM,i,{w:1}),t.box(0,0,5.2,5.2,12,18,C.STONE,i),t.box(0,0,4,4,18,23,C.DRUM,i,{w:1}),t.dome(0,0,23,1.8,2.4,12,4,Vt,{alem:2})}Kt(s,t,e);for(let[i,r]of[[-1,-1],[1,-1],[1,1],[-1,1]]){n(3640+(i*.7+r*.71)*118,-410+(r*.7-i*.71)*118,.71,.7);let a=[214,196,160];t.box(0,0,17,17,-2,24,C.KAGIR,a),t.box(0,0,10,10,24,32,C.DRUM,a,{w:1}),t.frus(0,0,32,40,7,.05,4,C.LEAD,_i,{ph:Math.PI/4}),Kt(s,t,e)}Kg(s),Jg(s)}function wo(s,t,e,n,i,r,a=C.STEEL,o=[120,126,132]){for(let l=1;l<t.length;l++){let[c,u,d]=t[l-1],[h,f,m]=t[l],_=Math.hypot(h-c,f-u),g=(f-u)/_*e/2,p=-(h-c)/_*e/2;s.quad([c+g,d,u+p],[h+g,m,f+p],[h-g,m,f-p],[c-g,d,u-p],100,r,{u:_/6,w:1}),s.quad([c-g,d-n,u-p],[h-g,m-n,f-p],[h+g,m-n,f+p],[c+g,d-n,u+p],C.PLAIN,[96,98,100]);for(let b of[1,-1]){let x=b>0?[c,u,d,h,f,m]:[h,f,m,c,u,d],v=g*b,S=p*b;s.quad([x[0]+v,x[2]-n,x[1]+S],[x[3]+v,x[5]-n,x[4]+S],[x[3]+v,x[5]+1.05,x[4]+S],[x[0]+v,x[2]+1.05,x[1]+S],a,o),s.quad([x[3]+v,x[5],x[4]+S],[x[0]+v,x[2],x[1]+S],[x[0]+v,x[2]+1.05,x[1]+S],[x[3]+v,x[5]+1.05,x[4]+S],a,o)}}}function ic(s,t,e,n,i,r,a,o,l){let c=new N(i-t,r-e,a-n),u=new N(0,1,0).cross(c);u.lengthSq()<.01&&u.set(1,0,0),u.normalize().multiplyScalar(o);let d=c.clone().cross(u).normalize().multiplyScalar(o),h=(m,_,g)=>g?[i+u.x*m+d.x*_,r+u.y*m+d.y*_,a+u.z*m+d.z*_]:[t+u.x*m+d.x*_,e+u.y*m+d.y*_,n+u.z*m+d.z*_],f=[[1,0],[-.5,.87],[-.5,-.87]];for(let m=0;m<3;m++){let _=f[m],g=f[(m+1)%3];s.quad(h(g[0],g[1],0),h(_[0],_[1],0),h(_[0],_[1],1),h(g[0],g[1],1),C.PLAIN,l)}}var sc=[104,106,110];function Kg(s){let t;t=new me(2e4).frame(4989,3715,.6187,-.7856,0);{let e=[190,198,206],n=[];for(let r=-39;r<=39;r++){let a=r*20;n.push([0,a,64+3.5*(1-(a/780)**2)])}wo(t,n,33,3,C.PLAIN,sc);let i=r=>{let a=Math.abs(r)/537;return a<=1?72+90*a*a:162-(Math.abs(r)-537)*.395};for(let r of[-1,1]){for(let a of[-14.5,14.5])t.frus(a,r*537,Re(4989+.6187*r*537,3715-.7856*r*537)-4,165,3.7,3,4,C.STEEL,e,{ph:Math.PI/4});for(let a of[60,108,160])t.box(0,r*537,26,4.4,a-3,a+2.5,C.STEEL,e,{bottom:1});for(let a of[600,655,710,765])for(let o of[-11,11])t.box(o,r*a,3,3,-4,62,C.STEEL,e)}for(let r of[-14.5,14.5])for(let a=-39;a<39;a++)ic(t,r,i(a*20),a*20,r,i(a*20+20),a*20+20,.55,[150,158,166]),Math.abs(a)<27&&ic(t,r,64,a*20,r,i(a*20),a*20,.11,[150,158,166])}q.bosphorus=Kt(s,t,0,{flood:0,ghost:1}),q.bosphorus.material.uniforms.uEmis.value.set(0,0,0),t=new me(12e3).frame(-153,894,.4797,.8774,0);{let e=[186,190,194],n=[];for(let i=-13;i<=13;i++){let r=i*19.5;n.push([0,r,Math.max(2.2,4.6+4.4*(1-(r/234)**2))])}wo(t,n,42,1.5,C.PLAIN,sc);for(let i of[-1,1])for(let r of[-1,1]){t.box(i*14.5,r*128,12,172,1.2,1.8,C.PAVE,tn),t.box(i*13.4,r*128,8,168,1.8,5.4,C.SHOP,[196,170,140],{w:.5,u:24});for(let a=0;a<9;a++)t.box(i*12,r*(48+a*20),3.4,3.4,-4,1.4,C.STONE,tn)}for(let i of[-1,1])for(let r of[-1,1])t.box(i*21.5,r*40,5,5,-4,14.6,C.STONE,e),t.box(i*21.5,r*40,5.6,5.6,14.6,18,C.MODERN,e,{w:.5}),t.hip([[i*21.5-3,r*40-3],[i*21.5+3,r*40-3],[i*21.5+3,r*40+3],[i*21.5-3,r*40+3]],18,1.8,C.LEAD,_i,.3)}Kt(s,t,0,{flood:.5,ghost:1}),q.galataDeck=(e,n)=>{let i=(e+153)*.4797+(n-894)*.8774,r=(e+153)*.8774-(n-894)*.4797;return Math.abs(i)<253&&Math.abs(r)<21?Math.max(2.2,4.6+4.4*(1-(i/234)**2)):null},t=new me(4e3).frame(-829,1355,.851,.525,0);{let e=[];for(let n=-9;n<=9;n++)e.push([0,n*29.5,5+1.6*(1-(n/8)**2)]);wo(t,e,25,1.4,C.PLAIN,sc);for(let n=-11;n<=11;n++)t.box(0,n*21,22,5,-3,4,C.STONE,tn)}Kt(s,t,0,{flood:.2,ghost:1}),t=new me(8e3).frame(-701,1187,.589,.808,0);{let e=[],n=[232,234,234];for(let i=-23;i<=23;i++)e.push([0,i*20,13]);wo(t,e,14,3,C.PLAIN,[140,142,146]);for(let i of[-1,1]){t.frus(0,i*90,-4,65,2.6,1.2,10,C.STEEL,n,{smooth:!0});for(let r=1;r<10;r++)for(let a of[-1,1])ic(t,0,60-(9-r)*2.4,i*90,0,13,i*90+a*r*9.4,.14,n)}for(let i=-11;i<=11;i++)Math.abs(i*40)>105&&t.frus(0,i*40,-4,11,1.8,1.8,10,C.STONE,tn);t.box(0,0,11,150,13,19,C.MODERN,n,{w:1})}Kt(s,t,0,{flood:.3,ghost:1})}function Jg(s){let t=new me(2e4),e=(n,i,r,a)=>{for(let o=1;o<n.length;o++){let[l,c]=[n[o-1],n[o]],u=Math.hypot(c[0]-l[0],c[1]-l[1]);if(u<1)continue;let d=Math.ceil(u/14),h=(c[0]-l[0])/u,f=(c[1]-l[1])/u;for(let m=0;m<d;m++){let _=(m+.5)*u/d,g=l[0]+h*_,p=l[1]+f*_,b=Math.min(Re(l[0]+h*m*u/d,l[1]+f*m*u/d),Re(l[0]+h*(m+1)*u/d,l[1]+f*(m+1)*u/d));if(t.frame(g,p,h,f,b),t.box(0,0,r,u/d+.3,-1.5,i,C.OLD,[206,192,170]),i>6)for(let x=0;x<5;x++)t.box(0,(x-2)*2.8,r,1.3,i,i+1.3,C.OLD,[206,192,170])}if(a&&u>25)for(let m=0;m<=u/a;m++){let _=l[0]+h*m*a,g=l[1]+f*m*a;t.frame(_,g,h,f,Re(_,g)),t.box(0,0,7,7,-2,i+4,C.OLD,[200,184,162]);for(let[p,b]of vi)t.box(p*2.9,b*2.9,1.2,1.2,i+4,i+5.4,C.OLD,[200,184,162])}}};e([[525,-368],[500,-346],[470,-318],[434,-286],[412,-262],[385,-232],[362,-190],[346,-158]],8,2,75),e([[322,-142],[304,-124],[290,-112]],8,2),e([[283,-92],[288,-40],[298,10],[309,60],[322,110],[331,165],[343,215],[372,262],[420,300],[500,345],[600,395],[690,430]],8,2,70),e([[558,-396],[600,-430],[650,-470],[720,-520],[800,-575],[868,-622]],8,2,80),e([[878,-640],[820,-700],[760,-752],[690,-812],[620,-875]],7,2,60),e([[1020,60],[1018,-40],[1005,-140],[980,-260],[950,-380],[915,-500]],6,2,70);for(let n of q.meta.walls){let i=n[n.length>>1];i[0]<1100&&i[1]<900&&e(n,3.2,.7,0)}Kt(s,t,40,{flood:.45})}var Qg={day:{sun:[-.4,.52,.76],sunCol:[.8,.72,.6],sky:[.72,.79,.92],gnd:[.33,.35,.39],hor:[.7,.765,.83],zen:[.27,.37,.5],glow:[.42,.33,.22],night:0,fog:1/4700},dusk:{sun:[-.86,.2,.3],sunCol:[.95,.46,.22],sky:[.4,.42,.58],gnd:[.2,.18,.22],hor:[.86,.52,.4],zen:[.17,.22,.38],glow:[.95,.42,.16],night:.55,fog:1/4700},night:{sun:[.35,.6,.45],sunCol:[.055,.07,.11],sky:[.06,.082,.135],gnd:[.03,.036,.055],hor:[.12,.112,.14],zen:[.014,.024,.058],glow:[.03,.035,.05],night:1,fog:1/4500}},Ze={},ai=null,Hu=1;function ac(s){Hu=s}function oc(s,t=!1){if(ai=Qg[s],t||!Ze.sun)for(let e in ai)Ze[e]=Array.isArray(ai[e])?[...ai[e]]:ai[e]}function lc(s){let t=1-Math.exp(-s*1.4);for(let e in ai)if(Array.isArray(ai[e]))for(let n=0;n<3;n++)Ze[e][n]+=(ai[e][n]-Ze[e][n])*t;else Ze[e]+=(ai[e]-Ze[e])*t;ne.uSun.value.set(...Ze.sun).normalize(),ne.uSunCol.value.setRGB(...Ze.sunCol,He),ne.uSkyAmb.value.setRGB(...Ze.sky,He),ne.uGndAmb.value.setRGB(...Ze.gnd,He),ne.uHorizon.value.setRGB(...Ze.hor,He),ne.uZenith.value.setRGB(...Ze.zen,He),ne.uGlow.value.setRGB(...Ze.glow,He),ne.uNight.value=Ze.night,ne.uFogK.value=Ze.fog*(.72+.5*Hu)}var To=class{constructor(t){this.p=new N(60,70,760),this.v=new N,this.yaw=.5,this.yawV=0,this.tilt=new Lt,this.auto=null,this.bump=0,this.thr=0;let e=this.g=new wn;e.rotation.order="YXZ",t.add(e);let n=Rn({noSnow:.82}),i=[226,230,234],r=[44,48,54],a=[30,122,140],o=new me(6e3).frame(0,0,0,1);for(let[f,m,_]of[[0,1,.3]])o.dome(0,0,f,.62,_,22,6,i,{lay:C.PLAIN}),o.frus(0,0,f-.16,f,.46,.62,22,C.PLAIN,r,{smooth:!0});o.box(0,.36,.52,.62,-.13,.13,C.PLAIN,i),o.box(0,.1,.3,1,.1,.33,C.PLAIN,a),o.box(0,-.52,.4,.3,-.1,.14,C.PLAIN,r),this.rotors=[];for(let[f,m]of[[1,1],[1,-1],[-1,-1],[-1,1]]){let _=f*1.02,g=m*.98,p=Math.hypot(_,g),b=[_/p,g/p];for(let x=0;x<6;x++){let v=.32+x/6*(p-.32),S=v+(p-.32)/6+.01,w=.105-x*.008;o.frame(0,0,b[0],b[1]),o.box(0,(v+S)/2,w*2,S-v,0+x*.012,.11+x*.012,C.PLAIN,x>3?r:i)}o.frame(0,0,0,1),o.frus(_,g,-.02,.24,.14,.12,12,C.PLAIN,r,{smooth:!0,cap:1}),o.frus(_,g,-.42,0,.035,.05,6,C.PLAIN,r),o.box(_,g,.15,.15,-.045,-.02,C.PLAIN,m>0?[255,60,50]:[60,255,120])}for(let f of[-1,1])o.frus(f*.34,.3,-.44,-.12,.025,.03,5,C.PLAIN,r),o.frus(f*.34,-.36,-.44,-.12,.025,.03,5,C.PLAIN,r),o.box(f*.34,-.03,.05,1,-.47,-.43,C.PLAIN,r);this.body=o.mesh(n),this.body.matrixAutoUpdate=!0,e.add(this.body);let l=new me(600).frame(0,0,0,1);l.box(0,.05,.24,.22,-.12,.1,C.PLAIN,r),l.frus(0,0,0,.01,.01,.01,5,C.PLAIN,r),l.dome(0,.14,-.02,.085,.09,10,3,[20,26,34],{lay:C.PLAIN}),this.gim=l.mesh(n),this.gim.matrixAutoUpdate=!0,this.gim.position.set(0,-.22,-.62),e.add(this.gim);let c=new oe({transparent:!0,depthWrite:!1,side:Se,uniforms:{uS:{value:0}},vertexShader:"varying vec2 u; void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform float uS; void main(){float r=length(u); if(r>1.) discard; float a=atan(u.y,u.x)+uS; float b=pow(abs(cos(a)),22.)*.55+pow(abs(cos(a+.5)),6.)*.14+.12; gl_FragColor=vec4(vec3(.10,.12,.14)+smoothstep(.93,.98,r)*.5,b*(1.-smoothstep(.9,1.,r))*smoothstep(.02,.12,r));}"});for(let[f,m]of[[1,1],[1,-1],[-1,-1],[-1,1]]){let _=new Qt(new pn(1.24,1.24).rotateX(-Math.PI/2),c.clone());_.position.set(f*1.02,.27,-m*.98),e.add(_),this.rotors.push(_),_.userData.d=f*m}let u=document.createElement("canvas");u.width=u.height=64;let d=u.getContext("2d"),h=d.createRadialGradient(32,32,0,32,32,32);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.25,"rgba(255,255,255,.55)"),h.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=h,d.fillRect(0,0,64,64),this.glowTex=new fn(u),this.leds=[[1,1,16729139],[-1,1,16729139],[1,-1,4521864],[-1,-1,4521864]].map(([f,m,_])=>{let g=new ni(new Fn({map:this.glowTex,color:_,blending:gi,depthWrite:!1,transparent:!0}));return g.scale.setScalar(.5),g.position.set(f*1.02,-.08,-m*.98),e.add(g),g}),e.scale.setScalar(1.15)}step(t,e,n,i){var b,x,v;let r=Math.abs(e.fwd)+Math.abs(e.side)+Math.abs(e.up)+Math.abs(e.yaw)>.06;this.auto&&r&&(this.auto=null,(b=this.onCancel)==null||b.call(this));let a=17*n,o=9*Math.min(n,1.8),l=new N,c=-e.yaw*1.55;if(this.auto){let S=this.auto,w=S.x-this.p.x,E=S.z-this.p.z,A=Math.hypot(w,E),y=Math.atan2(-w,-E)-this.yaw;y=Math.atan2(Math.sin(y),Math.cos(y));let I=Math.min(A*.55+.6,A>500?68:40),D=0,O=w/(A||1),k=E/(A||1),Y=Math.min(A,60+I*4.2);for(let it=0;it<=Y;it+=7)D=Math.max(D,this.top(this.p.x+O*it,this.p.z+k*it,this.p.y)+12-Math.max(0,it-60)*.1);let G=A<120?S.y:Math.max(S.y,58),tt=Math.max(G,A>8?D:S.y,this.top(S.x,S.z,S.y)+3>S.y&&A<40?this.top(S.x,S.z,S.y)+4:0);l.y=An.clamp((tt-this.p.y)*.9,-16,20);let rt=this.top(this.p.x+O*26,this.p.z+k*26,this.p.y)>this.p.y-2&&A>26?.12:Math.max(.15,1-Math.abs(y)*.55);if(l.x=O*I*rt,l.z=k*I*rt,A>14)c=An.clamp(y*2,-1.7,1.7);else if(S.look!=null){let it=S.look-this.yaw;if(it=Math.atan2(Math.sin(it),Math.cos(it)),c=An.clamp(it*1.7,-1.2,1.2),A<4&&Math.abs(it)<.05&&Math.abs(tt-this.p.y)<2){let vt=this.auto;this.auto=null,(x=this.onArrive)==null||x.call(this,vt)}}if(A<5&&S.look==null&&Math.abs(tt-this.p.y)<2.5){let it=this.auto;this.auto=null,(v=this.onArrive)==null||v.call(this,it)}}else{let S=Math.sin(this.yaw),w=Math.cos(this.yaw);l.set((-S*e.fwd+w*e.side)*a,e.up*o,(-w*e.fwd-S*e.side)*a)}let u=1-Math.exp(-t*(this.auto?1.7:r?2.1:1.6));this.v.x+=(l.x-this.v.x)*u,this.v.z+=(l.z-this.v.z)*u,this.v.y+=(l.y-this.v.y)*(1-Math.exp(-t*3)),this.yawV+=(c-this.yawV)*(1-Math.exp(-t*5)),this.yaw+=this.yawV*t,this.move(t);let d=Math.sin(this.yaw),h=Math.cos(this.yaw),f=-d*this.v.x-h*this.v.z,m=h*this.v.x-d*this.v.z,_=An.clamp(-f/60-(l.x*-d+l.z*-h-f)/70,-.5,.5),g=An.clamp(-m/45-(l.x*h-l.z*d-m)/70+this.yawV*.06,-.5,.5);this.tilt.x+=(_-this.tilt.x)*(1-Math.exp(-t*5)),this.tilt.y+=(g-this.tilt.y)*(1-Math.exp(-t*5)),this.g.position.copy(this.p),this.g.position.y+=Math.sin(i*1.9)*.06+Math.sin(i*3.1)*.03,this.g.rotation.set(this.tilt.x,this.yaw,this.tilt.y+Math.sin(i*2.3)*.008),this.gim.rotation.x=-this.tilt.x-.12,this.thr=Math.min(1,this.v.length()/45+Math.max(0,this.v.y)/20);for(let S of this.rotors)S.material.uniforms.uS.value+=t*(34+this.thr*24)*S.userData.d;let p=Math.sin(i*6)>.2?1:.35;this.leds.forEach((S,w)=>{S.material.opacity=w>1?p:.9}),this.bump=Math.max(0,this.bump-t*2)}top(t,e,n){var o,l;let i=-e,r=In(t,i),a=(l=(o=q).galataDeck)==null?void 0:l.call(o,t,i);return a!=null&&n>a&&(r=Math.max(r,a)),r}move(t){var d;let n=this.p,i=q.meta.world,r=n.x+this.v.x*t,a=n.z+this.v.z*t,o=0,l=(h,f)=>{let m=-1;for(let[_,g]of[[0,0],[1.7,0],[-1.7,0],[0,1.7],[0,-1.7]])m=Math.max(m,this.top(h+_,f+g,n.y));return m},c=2.2;l(r,n.z)<n.y-.9+(Math.abs(this.v.x)<3?.3:0)?n.x=r:(o=Math.abs(this.v.x),this.v.x*=-.32),l(n.x,a)<n.y-.9?n.z=a:(o=Math.max(o,Math.abs(this.v.z)),this.v.z*=-.32),o>.5&&(this.v.y+=c*t*20),n.y+=this.v.y*t;let u=l(n.x,n.z)+1;n.y<u&&(n.y+=Math.min(u-n.y,t*30+.02),this.v.y<0&&(this.v.y<-5&&(o=Math.max(o,6)),this.v.y=0)),n.y=Math.min(n.y,420),o>5&&this.bump<=0&&(this.bump=1,(d=this.onBump)==null||d.call(this,o)),n.x=An.clamp(n.x,i[0]+420,i[1]-380),n.z=An.clamp(n.z,-i[3]+380,-i[2]-420)}goTo(t,e,n,i=null,r){this.auto={x:t,z:e,y:n,look:i,meta:r}}};var yi=[240,240,236],We=new ae,xn=new an,Ts=new N,Ao=new N,Ro=new N(0,1,0),Vu=new N(1,1,1),As=class{constructor(t){this.p=t,this.s=[0];for(let e=1;e<t.length;e++)this.s.push(this.s[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.len=this.s.at(-1)}at(t,e){t=Math.min(Math.max(t,0),this.len-.01);let n=0,i=this.s.length-1;for(;i-n>1;){let c=n+i>>1;this.s[c]<=t?n=c:i=c}let r=(t-this.s[n])/(this.s[i]-this.s[n]||1),a=this.p[n],o=this.p[i],l=Math.hypot(o[0]-a[0],o[1]-a[1])||1;return e.x=a[0]+(o[0]-a[0])*r,e.n=a[1]+(o[1]-a[1])*r,e.dx=(o[0]-a[0])/l,e.dn=(o[1]-a[1])/l,e}},Et={},Ke={},wr=(s,t)=>{let e=q.galataDeck(s,t);if(e!=null)return e+.05;let n=(s+829)*.851+(t-1355)*.525,i=(s+829)*.525-(t-1355)*.851;return Math.abs(n)<266&&Math.abs(i)<14?5.1+1.6*(1-(n/256)**2):Re(s,t)+.06};function jg(s=1){let t=new me(3e3).frame(0,0,0,1),e=58,n=11,i=(r,a,o,l,c,u=C.PLAIN)=>{let d=m=>[[-n/2*m,-e/2*.94],[n/2*m,-e/2*.94],[n/2*m,e*.26],[n*.3*m,e*.42],[0,e/2*(m>.97?1.02:.96)],[-n*.3*m,e*.42],[-n/2*m,e*.26]],h=d(o),f=d(l);for(let m=0;m<7;m++){let _=(m+1)%7;t.quad([h[m][0],r,h[m][1]],[h[_][0],r,h[_][1]],[f[_][0],a,f[_][1]],[f[m][0],a,f[m][1]],u,c)}t.poly(f,[],a,C.PLAIN,[190,186,178])};i(-1.2,.5,.86,.95,[120,44,40]),i(.5,2.8,.95,1,yi),i(2.8,3.1,1.02,1.02,[212,168,60]),t.box(0,-2,n*.9,e*.74,3.1,5.9,C.MODERN,yi,{u:12,w:.5}),t.box(0,-2,n*.98,e*.78,5.9,6.2,C.PLAIN,yi,{bottom:1}),t.box(0,-3,n*.8,e*.6,6.2,8.7,C.MODERN,yi,{u:9,w:.5}),t.box(0,-3,n*.94,e*.66,8.7,9,C.PLAIN,yi,{bottom:1}),t.box(0,e*.2,n*.55,5,9,11.6,C.MODERN,yi,{u:2,w:.5}),t.frus(0,-4,9,15,1.7,1.5,14,C.PLAIN,[226,178,48],{smooth:!0,cap:1}),t.frus(0,-4,13.6,15.4,1.62,1.55,14,C.PLAIN,[34,34,38],{smooth:!0,cap:1}),t.frus(0,e*.2,11.6,18,.14,.06,5,C.PLAIN,yi),t.frus(0,-e*.42,3,8,.1,.06,5,C.PLAIN,yi);for(let r of[-1,1])for(let a=0;a<4;a++)t.box(r*n*.42,-12+a*7,1.1,3.4,9,10,C.PLAIN,[214,108,48]);return t}function tx(){let s=new me(400).frame(0,0,0,1);return s.frus(-.1,0,0,.8,.08,.1,4,C.PLAIN,[46,46,54]),s.frus(.1,0,0,.8,.08,.1,4,C.PLAIN,[46,46,54]),s.frus(0,0,.55,1.45,.27,.19,7,200,[255,255,255],{smooth:!0}),s.dome(0,0,1.44,.2,.1,7,1,[255,255,255],{lay:200}),s.frus(0,0,1.46,1.62,.11,.13,6,C.PLAIN,[222,180,150]),s.dome(0,0,1.62,.15,.17,7,2,[90,50,50],{lay:C.PLAIN}),s}function ex(){let s=new me(200).frame(0,0,0,1);return s.frus(.2,.1,1.1,2.1,.015,.015,3,C.PLAIN,[60,60,60]),s.dome(.2,.1,1.95,.62,.28,8,2,[255,255,255],{lay:200}),s}function nx(){let s=new me(400).frame(0,0,0,1);s.box(0,0,1.8,4.3,.35,.95,200,[255,255,255]),s.box(0,-.25,1.55,2.2,.95,1.5,C.PLAIN,[54,62,72],{ao:1}),s.box(0,-.25,1.5,1.9,1.5,1.53,200,[255,255,255]);for(let t of[-1,1])for(let e of[-1,1])s.box(t*.8,e*1.35,.24,.66,0,.62,C.PLAIN,[26,26,28]);for(let t of[-.6,.6])s.box(t,2.13,.34,.08,.6,.78,C.PLAIN,[255,250,220]),s.box(t,-2.13,.34,.08,.6,.78,C.PLAIN,[230,40,30]);return s}function Gu(s){let t=new me(600).frame(0,0,0,1);if(t.box(0,0,2.6,9.4,.5,1.3,C.PLAIN,[38,72,120]),t.box(0,0,2.6,9.4,1.3,3.1,C.MODERN,[226,230,234],{u:4,w:.5}),t.box(0,0,2.5,9.2,3.1,3.5,C.PLAIN,[226,230,234]),s){t.box(0,4.9,2.3,.7,.5,2.9,C.PLAIN,[38,72,120]),t.box(0,5.28,2,.06,1.5,2.7,C.PLAIN,[30,36,44]);for(let e of[-.8,.8])t.box(e,5.3,.3,.08,.8,1,C.PLAIN,[255,250,220])}return t}function ix(){let s=new me(200).frame(0,0,0,1),t=[238,240,242],e=[150,156,164];s.tri([-.09,0,-.35],[.09,0,-.35],[0,.03,.42],C.PLAIN,t),s.tri([.09,0,-.35],[-.09,0,-.35],[0,-.09,.1],C.PLAIN,t);for(let n of[-1,1]){let i=[0,.02,.14],r=[0,.02,-.14],a=[n*.5,.06,.1],o=[n*.5,.06,-.1],l=[n*1.05,.02,-.16];n>0?(s.quad(r,o,a,i,C.PLAIN,e),s.tri(o,l,a,C.PLAIN,e)):(s.quad(i,a,o,r,C.PLAIN,e),s.tri(a,l,o,C.PLAIN,e))}return s}var Co=class{constructor(t,e){this.q=e;let n=this.R=Vn(99),i=this.m=q.meta,r=this.mat=Rn({noSnow:.55}),a=(E,A,M={})=>{let y=E.mesh(M.mat??r),I=new On(y.geometry,y.material,A);if(I.frustumCulled=!1,M.col)for(let D=0;D<A;D++)I.setColorAt(D,M.col[D%M.col.length]);return I.instanceMatrix.setUsage(Cl),t.add(I),I},o=E=>E.map(A=>new It(A));this.snow(t,e.snow);let l=i.ferries.map(E=>new As(E)).filter(E=>E.len>1200).sort((E,A)=>this.near(A)-this.near(E)).slice(0,e.low?9:14),c=jg().mesh(r);this.boats=l.map((E,A)=>({p:E,d:n()*E.len,dir:n()<.5?1:-1,v:6.5+n()*2.5,s:.8+n()*.3})),this.boatI=new On(c.geometry,r,this.boats.length),this.boatI.frustumCulled=!1,t.add(this.boatI);let u=new pn(1,1,6,24).rotateX(-Math.PI/2).translate(0,0,.5);this.wake=new On(u,new oe({transparent:!0,depthWrite:!1,uniforms:{...ne},vertexShader:"varying vec2 u; varying vec3 vW; void main(){u=vec2(position.x*2.,position.z); vec3 p=position; p.x*=.22+position.z*1.0; vec4 w=instanceMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; gl_Position.z-=.0004*gl_Position.w;}",fragmentShader:`varying vec2 u; varying vec3 vW; ${$e} void main(){ float n=texture2D(uNoise,vW.xz*.09+uTime*.02).b, k=texture2D(uNoise,vW.xz*.27).a; float e=smoothstep(.55,.92,abs(u.x))*(1.-smoothstep(.95,1.,abs(u.x))); float c=(1.-smoothstep(.0,.5,abs(u.x)))*exp(-u.y*3.2); float a=(e*.8*exp(-u.y*2.2)+c*.9)*smoothstep(.34,.62,n*.6+k*.4+c*.25)*(1.-u.y); vec3 q=vec3(.80,.86,.90)*(uSkyAmb+.03); float d=length(vW-cameraPosition); gl_FragColor=vec4(toScreen(q),a*exp(-pow(d*uFogK,1.3))); }`}),this.boats.length),this.wake.frustumCulled=!1,this.wake.renderOrder=4,t.add(this.wake),this.tp=new As(i.tram),this.trams=[0,.27,.52,.78].map((E,A)=>({d:E*this.tp.len,dir:A%2?1:-1,wait:0})),this.tramI=a(Gu(1),this.trams.length*2),this.tramM=a(Gu(0),this.trams.length*2),this.stops=[[-790,-300],[-300,-400],[215,-458],[300,-110],[95,370],[-150,610],[5,1190]].map(([E,A])=>{let M=0,y=1e9;for(let I=0;I<this.tp.len;I+=8){this.tp.at(I,Et);let D=Math.hypot(Et.x-E,Et.n-A);D<y&&(y=D,M=I)}return M}),this.rails(t);let d=i.roads.map(E=>new As(E.p)).filter(E=>E.len>110),h=d.reduce((E,A)=>E+A.len,0);this.cars=[];for(let E=0;E<e.cars;E++){let A=n()*h,M=0;for(;A>d[M].len&&M<d.length-1;)A-=d[M++].len;this.cars.push({p:d[M],d:A,v:8+n()*6})}this.carI=a(nx(),e.cars,{col:o([15263976,15777824,3159098,11545126,5925500,15777824,14344162,2508910,9080208])});let f=i.walks.map(E=>new As(E));this.ppl=[];for(let E=0;E<e.people;E++){let A=f[Math.floor(n()*f.length)];this.ppl.push({p:A,d:n()*A.len,dir:n()<.5?1:-1,v:.8+n()*.7,o:(n()-.5)*4.5,h:.92+n()*.16,u:E%3===0})}let m=26;for(let E=0;E<m;E++){let A=E%2?1:-1,M=-200+(E>>1)*30+n()*12;Math.abs(Math.abs(M)-40)<8||this.ppl.push({fix:[-153+.4797*M+.8774*A*19.8,894+.8774*M-.4797*A*19.8],a:Math.atan2(.8774*A,-.4797*A),h:1})}let _=o([9187114,2507358,3816e3,7031348,3103306,12092986,5526634,8007502,13157048,1908516]);this.pplI=a(tx(),this.ppl.length,{col:_}),this.um=this.ppl.filter(E=>E.u),this.umI=a(ex(),Math.max(1,this.um.length),{col:o([2106410,11022894,2379898,2106410,13672504,3828312])});let g=ix().mesh(Rn({noSnow:1,side:Se,defines:{BIRD:1}})),p=e.gulls;g.geometry.setAttribute("aPhase",new ii(new Float32Array(p).map(n),1)),this.gI=new On(g.geometry,g.material,p),this.gI.frustumCulled=!1,t.add(this.gI);let b=[[-150,800],[-60,690],[120,610],[2445,1010],[760,640],[4400,3840],[1080,100],[-420,830]];this.gulls=Array.from({length:p},(E,A)=>({h:b[Math.floor(A/9)%b.length],r:18+n()*70,y:9+n()*34,w:(.16+n()*.16)*(n()<.5?-1:1),a:n()*6.28,e:.5+n()*.5,f:A%9<2})),this.smoke(t,e.smoke),this.flag(t);let x=this.glowTex=this.glow();this.bz=new ni(new Fn({map:x,color:16722460,blending:gi,depthWrite:!1,transparent:!0,fog:!1})),this.bz.position.set(...q.beyazit),this.bz.scale.setScalar(26),t.add(this.bz);let v=[],S=[];for(let E of[-14.5,14.5])for(let A=-100;A<=100;A++){let M=A*7.7,y=Math.abs(M)/537,I=y<=1?72+90*y*y:162-(Math.abs(M)-537)*.395;v.push(4989+E*-.7856+M*.6187,I,-(3715-E*.6187+M*-.7856));let D=(A+100)/200;S.push(1,.12+.1*D,.1+.5*D),v.push(4989+E*-.7856+M*.6187,63+3.5*(1-(M/780)**2),-(3715-E*.6187+M*-.7856)),S.push(.45,.35,1)}let w=new _e;w.setAttribute("position",new jt(v,3)),w.setAttribute("color",new jt(S,3)),this.bl=new nr(w,new xs({size:9,map:x,vertexColors:!0,transparent:!0,blending:gi,depthWrite:!1,sizeAttenuation:!0})),this.bl.frustumCulled=!1,t.add(this.bl)}near(t){let e=0;for(let n=0;n<=10;n++)t.at(t.len*n/10,Et),Et.x>-400&&Et.x<5200&&Et.n>-900&&Et.n<4300&&(e+=1),Math.hypot(Et.x-100,Et.n-700)<700&&(e+=1.2);return e}glow(){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,255,255,.6)"),n.addColorStop(.5,"rgba(255,255,255,.14)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new fn(t)}rails(t){let e=new me(8e3).frame(0,0,0,1);for(let i=0;i<this.tp.len-7;i+=7){this.tp.at(i,Et),this.tp.at(i+7,Ke);for(let r of[-2.6,-1.16,1.16,2.6]){let a=[Et.x+Et.dn*r,Et.n-Et.dx*r],o=[Ke.x+Ke.dn*r,Ke.n-Ke.dx*r],l=.11,c=wr(...a)+.1,u=wr(...o)+.1;e.quad([a[0]+Et.dn*l,c,a[1]-Et.dx*l],[o[0]+Ke.dn*l,u,o[1]-Ke.dx*l],[o[0]-Ke.dn*l,u,o[1]+Ke.dx*l],[a[0]-Et.dn*l,c,a[1]+Et.dx*l],C.PLAIN,[62,62,66])}}let n=e.mesh(Rn({noSnow:1}));n.material.polygonOffset=!0,n.material.polygonOffsetFactor=-3,n.material.polygonOffsetUnits=-6,n.renderOrder=3,t.add(n)}snow(t,e){let n=new _s;n.setAttribute("position",new jt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let i=new Float32Array(e*4).map(this.R);n.setAttribute("aS",new ii(i,4)),n.instanceCount=e,this.snN=e,this.sn=new Qt(n,new oe({transparent:!0,depthWrite:!1,uniforms:{...ne,uVel:{value:new N},uOff:{value:new N}},vertexShader:"attribute vec4 aS; uniform vec3 uVel,uOff; uniform float uTime; varying vec2 u; varying float vA; void main(){ float B=mix(26.,74.,step(.45,aS.w)); vec3 q=aS.xyz*B; q.x+=sin(uTime*(.6+aS.w)+aS.y*40.)*.8; q.z+=cos(uTime*(.5+aS.w)+aS.x*40.)*.8; q+=uOff*(1.+aS.w*.35); q=mod(q-cameraPosition,B)-B*.5; vec3 w=cameraPosition+q; vec4 p=viewMatrix*vec4(w,1.); vec4 v=viewMatrix*vec4(uVel,0.); vec2 st=v.xy*.012; float l=length(st); vec2 d=l>.0001?st/l:vec2(0.,1.); float sz=max((.030+.040*fract(aS.w*7.))*(B>50.?1.5:1.),-p.z*.0025); vec2 o=vec2(d.y,-d.x)*position.x*sz+d*position.y*(sz+min(l*.8,.55)); p.xy+=o; u=position.xy; float r=length(q); vA=(1.-smoothstep(B*.30,B*.5,r))*smoothstep(.8,2.6,r)*.86; gl_Position=projectionMatrix*p; }",fragmentShader:`varying vec2 u; varying float vA; ${$e} void main(){ float a=(1.-smoothstep(.25,1.,length(u)))*vA; gl_FragColor=vec4(toScreen(vec3(.95,.97,1.)*(uSkyAmb*1.15+uSunCol*.3+.05)),a); }`})),this.sn.frustumCulled=!1,this.sn.renderOrder=20,t.add(this.sn)}setSnow(t){this.sn.geometry.instanceCount=Math.floor(this.snN*t),this.sn.visible=t>.01}smoke(t,e){let n=(q.smoke||[]).filter(c=>c[0]>-1300&&c[0]<1e3),i=Math.min(e,n.length),r=new _s;r.setAttribute("position",new jt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);let a=7,o=new Float32Array(i*a*4);for(let c=0;c<i;c++){let u=n[Math.floor(c*n.length/i)];for(let d=0;d<a;d++)o.set([u[0],u[1],-u[2],d/a+c*.37%1/a],(c*a+d)*4)}r.setAttribute("aS",new ii(o,4)),r.instanceCount=i*a;let l=new Qt(r,new oe({transparent:!0,depthWrite:!1,uniforms:{...ne},vertexShader:"attribute vec4 aS; uniform float uTime; varying vec2 u; varying float vA; varying vec3 vW; void main(){ float t=fract(aS.w+uTime*.055); vec3 w=aS.xyz+vec3(t*t*13.+sin(aS.x+t*5.)*.8,t*13.,-t*t*7.); vW=w; vec4 p=viewMatrix*vec4(w,1.); float s=.5+t*3.4; p.xy+=position.xy*s; u=position.xy; vA=smoothstep(0.,.10,t)*(1.-t)*.42*(1.-smoothstep(250.,900.,length(p.xyz))); gl_Position=projectionMatrix*p; }",fragmentShader:`varying vec2 u; varying float vA; varying vec3 vW; ${$e} void main(){ float r=length(u); float n=texture2D(uNoise,u*.12+vW.xy*.02).b; float a=(1.-smoothstep(.1,1.,r+(n-.5)*.5))*vA; if(a<.004) discard; gl_FragColor=vec4(toScreen(vec3(.62,.65,.70)*(uSkyAmb+.04)),a); }`}));l.frustumCulled=!1,l.renderOrder=15,t.add(l)}flag(t){let e=document.createElement("canvas");e.width=192,e.height=128;let n=e.getContext("2d");n.fillStyle="#e30a17",n.fillRect(0,0,192,128),n.fillStyle="#fff",n.beginPath(),n.arc(64,64,32,0,7),n.fill(),n.fillStyle="#e30a17",n.beginPath(),n.arc(72,64,25.6,0,7),n.fill(),n.fillStyle="#fff",n.beginPath();for(let c=0;c<5;c++){let u=Math.PI+c*Math.PI*4/5;n.lineTo(108+Math.cos(u)*16,64+Math.sin(u)*16)}n.fill();let i=new fn(e),r=new oe({side:Se,uniforms:{...ne,uF:{value:i}},vertexShader:"varying vec2 vT; varying vec3 vW; varying float vS; uniform float uTime; void main(){ vT=uv; vec3 p=position; float k=uv.x; float a=uv.x*7.-uTime*6.; p.z+=sin(a)*k*.45; p.y-=k*k*.35; vS=cos(a)*k; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec2 vT; varying vec3 vW; varying float vS; uniform sampler2D uF; ${$e} void main(){ vec3 a=lin(texture2D(uF,vT).rgb); gl_FragColor=vec4(toScreen(fogged(a*(uSkyAmb*.8+uSunCol*.5+uNight*.25)*(1.+vS*.28),vW)),1.); }`}),a=new pn(4.5,3,18,6).translate(2.25,0,0),o=new me(200).frame(0,0,0,1);for(let c of zu){let u=c[3],d=c[4];if(c[0]){let f=new Qt(a,r);f.position.set(u+c[0]*c[6],c[1]-1.4+1.4,-(d-c[0]*c[5])),t.add(f);continue}o.frus(u,d,c[1],c[1]+11,.12,.07,6,C.PLAIN,[236,236,236]);let h=new Qt(a,r);h.position.set(u,c[1]+9.4,-d),t.add(h)}let l=o.mesh(this.mat);t.add(l)}update(t,e,n,i,r){let a=this.sn.material.uniforms;a.uOff.value.x+=t*1.5,a.uOff.value.y-=t*2.1,a.uOff.value.z-=t*.7;for(let h of"xyz")a.uOff.value[h]%=1e4;a.uVel.value.set(1.5-i.x,-2.1-i.y,-.7-i.z),this.boats.forEach((h,f)=>{h.d+=h.dir*h.v*t,(h.d>h.p.len||h.d<0)&&(h.dir*=-1,h.d=Math.min(Math.max(h.d,0),h.p.len)),h.p.at(h.d,Et),h.p.at(h.d+h.dir*40,Ke);let m=Math.atan2(-(Ke.x-Et.x),Ke.n-Et.n);h.a=h.a??m;let _=Math.atan2(Math.sin(m-h.a),Math.cos(m-h.a));h.a+=_*Math.min(1,t*.5),xn.setFromEuler(new on(Math.sin(e*.8+f)*.008,h.a,Math.sin(e*.6+f*2)*.018,"YXZ")),We.compose(Ts.set(Et.x,Math.sin(e*.7+f)*.12,-Et.n),xn,Ao.setScalar(h.s)),this.boatI.setMatrixAt(f,We),xn.setFromAxisAngle(Ro,h.a),We.compose(Ts.set(Et.x+Math.sin(h.a)*-18,.12,-Et.n+Math.cos(h.a)*-18),xn,Ao.set(62,1,230)),this.wake.setMatrixAt(f,We),h.x=Et.x,h.n=Et.n}),this.boatI.instanceMatrix.needsUpdate=this.wake.instanceMatrix.needsUpdate=!0;let o=0,l=0;for(let h of this.trams){if(h.wait>0)h.wait-=t;else{let f=h.d;h.d+=h.dir*8.5*t;for(let m of this.stops)(f-m)*(h.d-m)<0&&(h.wait=6);(h.d>this.tp.len-45||h.d<45)&&(h.dir*=-1,h.d=Math.min(Math.max(h.d,46),this.tp.len-46))}for(let f=0;f<4;f++){let m=h.d+(f-1.5)*9.8;this.tp.at(m,Et),this.tp.at(m+3,Ke);let _=h.dir*1.88,g=Et.x+Et.dn*_,p=Et.n-Et.dx*_,b=f===0||f===3,x=Math.atan2(-(Et.dx+Ke.dx),Et.dn+Ke.dn);f===0&&(x+=Math.PI),xn.setFromAxisAngle(Ro,x),We.compose(Ts.set(g,wr(g,p)+.1,-p),xn,Vu),b?this.tramI.setMatrixAt(o++,We):this.tramM.setMatrixAt(l++,We)}}this.tramI.instanceMatrix.needsUpdate=this.tramM.instanceMatrix.needsUpdate=!0;let c=n.position,u=(h,f)=>{We.makeScale(0,0,0),h.setMatrixAt(f,We)};this.cars.forEach((h,f)=>{if(h.d+=h.v*t,h.d>h.p.len&&(h.d=0),h.p.at(h.d,Et),Math.hypot(Et.x-c.x,Et.n+c.z)>1300)return u(this.carI,f);let m=Et.x+Et.dn*1.9,_=Et.n-Et.dx*1.9;xn.setFromAxisAngle(Ro,Math.atan2(-Et.dx,Et.dn)),We.compose(Ts.set(m,wr(m,_),-_),xn,Vu),this.carI.setMatrixAt(f,We)}),this.carI.instanceMatrix.needsUpdate=!0;let d=0;this.ppl.forEach((h,f)=>{let m,_,g,p;if(h.fix){if([m,_]=h.fix,g=h.a,p=q.galataDeck(m,_)??6,Math.hypot(m-c.x,_+c.z)>500)return u(this.pplI,f)}else{if(h.d+=h.dir*h.v*t,(h.d>h.p.len||h.d<0)&&(h.dir*=-1),h.p.at(h.d,Et),m=Et.x+Et.dn*h.o,_=Et.n-Et.dx*h.o,Math.hypot(m-c.x,_+c.z)>480){u(this.pplI,f),h.u&&u(this.umI,d++);return}g=Math.atan2(-Et.dx*h.dir,Et.dn*h.dir),p=wr(m,_)+Math.abs(Math.sin(e*5*h.v+f))*.05}xn.setFromAxisAngle(Ro,g),We.compose(Ts.set(m,p,-_),xn,Ao.setScalar(h.h)),this.pplI.setMatrixAt(f,We),h.u&&this.umI.setMatrixAt(d++,We)}),this.pplI.instanceMatrix.needsUpdate=this.umI.instanceMatrix.needsUpdate=!0,this.gulls.forEach((h,f)=>{let m=h.h[0],_=h.h[1];if(h.f){let S=this.boats[f%this.boats.length];m=S.x,_=S.n}let g=h.a+e*h.w,p=h.r*(1+.25*Math.sin(e*.13+f)),b=m+Math.cos(g)*p,x=-_+Math.sin(g)*p*h.e,v=Math.sign(h.w);xn.setFromEuler(new on(0,Math.atan2(Math.sin(g)*v,-Math.cos(g)*h.e*v),-v*.35,"YXZ")),We.compose(Ts.set(b,h.y+Math.sin(e*.3+f*1.7)*5,x),xn,Ao.setScalar(1.25)),this.gI.setMatrixAt(f,We)}),this.gI.instanceMatrix.needsUpdate=!0,this.bz.material.opacity=.25+r*.75,this.bl.visible=r>.3,this.bl.material.opacity=r}};var Io=class{constructor(t,e){this.L={x:0,y:0},this.R={x:0,y:0},this.keys=new Set,this.cb=e,this.dyaw=0,this.dpitch=0,this.pt=new Map,this.stick(document.getElementById("sL"),this.L),this.stick(document.getElementById("sR"),this.R),t.addEventListener("pointerdown",i=>{var r,a;if((r=t.setPointerCapture)==null||r.call(t,i.pointerId),this.pt.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,t:performance.now(),mv:0}),this.pt.size===2){this.pd=this.dist();for(let o of this.pt.values())o.mv=99}(a=e.touch)==null||a.call(e)}),t.addEventListener("pointermove",i=>{var l;let r=this.pt.get(i.pointerId);if(!r)return;let a=i.clientX-r.x,o=i.clientY-r.y;if(r.x=i.clientX,r.y=i.clientY,r.mv=Math.max(r.mv,Math.hypot(r.x-r.x0,r.y-r.y0)),this.pt.size===2){let c=this.dist();this.pd>0&&((l=e.zoom)==null||l.call(e,this.pd/c)),this.pd=c;return}if(r.mv>9){let c=2.6/Math.min(innerWidth,innerHeight);this.dyaw+=a*c,this.dpitch+=o*c*.8}});let n=(i,r)=>{var o;let a=this.pt.get(i.pointerId);this.pt.delete(i.pointerId),r&&a&&a.mv<10&&performance.now()-a.t<420&&((o=e.tap)==null||o.call(e,a.x,a.y))};t.addEventListener("pointerup",i=>n(i,!0)),t.addEventListener("pointercancel",i=>n(i,!1)),t.addEventListener("wheel",i=>{var r;i.preventDefault(),(r=e.zoom)==null||r.call(e,Math.exp(i.deltaY*.0012))},{passive:!1}),t.addEventListener("contextmenu",i=>i.preventDefault()),addEventListener("keydown",i=>{var r;i.repeat||(this.keys.add(i.code),(r=e.key)==null||r.call(e,i.code),/Arrow|Space/.test(i.code)&&i.preventDefault())}),addEventListener("keyup",i=>this.keys.delete(i.code)),addEventListener("blur",()=>this.keys.clear())}dist(){let[t,e]=[...this.pt.values()];return Math.hypot(t.x-e.x,t.y-e.y)}stick(t,e){let n=t.querySelector("u"),i=null,r=o=>{let l=t.getBoundingClientRect(),c=l.width*.36,u=(o.clientX-l.left-l.width/2)/c,d=(o.clientY-l.top-l.height/2)/c,h=Math.hypot(u,d);h>1&&(u/=h,d/=h),n.style.transform=`translate(${u*c}px,${d*c}px)`;let f=Math.min(1,h),m=f<.1?0:((f-.1)/.9)**1.5/(f||1),_=h>1?1:h||1;e.x=u*m*(h>1?1:f/_),e.y=-d*m*(h>1?1:f/_)},a=o=>{o.pointerId===i&&(i=null,e.x=e.y=0,n.style.transform="",t.classList.remove("on"))};t.addEventListener("pointerdown",o=>{var l,c,u;i===null&&(i=o.pointerId,(l=t.setPointerCapture)==null||l.call(t,i),t.classList.add("on"),r(o),(u=(c=this.cb).touch)==null||u.call(c),o.preventDefault())}),t.addEventListener("pointermove",o=>{o.pointerId===i&&r(o)}),t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("lostpointercapture",a)}read(t,e){var c,u;let n=d=>this.keys.has(d)?1:0,{L:i,R:r}=this,a=t?{side:r.x,fwd:r.y,yaw:i.x,up:i.y}:{side:i.x,fwd:i.y,yaw:r.x,up:r.y};a.fwd+=n("KeyW")-n("KeyS"),a.side+=n("KeyD")-n("KeyA"),a.yaw+=n("ArrowRight")-n("ArrowLeft")+n("KeyE")-n("KeyQ"),a.up+=n("ArrowUp")-n("ArrowDown")+n("Space")-n("KeyC");let o=(u=(c=navigator.getGamepads)==null?void 0:c.call(navigator))==null?void 0:u[0];if(o){let d=h=>Math.abs(h)<.14?0:h;a.side+=d(o.axes[0]||0),a.fwd-=d(o.axes[1]||0),a.yaw+=d(o.axes[2]||0),a.up-=d(o.axes[3]||0)}for(let d in a)a[d]=Math.max(-1,Math.min(1,a[d]));e&&(a.up=-a.up);let l=[this.dyaw,this.dpitch];return this.dyaw=this.dpitch=0,a.look=l,a}};var Po=class{constructor(){this.on=!0,this.nextG=4,this.nextH=14}start(){var u,d;if(this.c){(d=(u=this.c).resume)==null||d.call(u);return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=this.m=e.createGain();n.gain.value=this.on?.8:0;let i=e.createDynamicsCompressor();n.connect(i),i.connect(e.destination);let r=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=r.getChannelData(0),o=0;for(let h=0;h<a.length;h++)o=o*.97+(Math.random()*2-1)*.1,a[h]=o*2.2;this.nb=r;let l=(h,f,m="bandpass")=>{let _=e.createBufferSource();_.buffer=r,_.loop=!0;let g=e.createBiquadFilter();g.type=m,g.frequency.value=h,g.Q.value=f;let p=e.createGain();return p.gain.value=0,_.connect(g),g.connect(p),p.connect(n),_.start(),{F:g,g:p}};this.wind=l(420,.5,"lowpass"),this.air=l(1500,.9),this.mg=e.createGain(),this.mg.gain.value=0;let c=this.mf=e.createBiquadFilter();c.type="lowpass",c.frequency.value=900,c.connect(this.mg),this.mg.connect(n),this.os=[1,1.013,2.01,3.02].map((h,f)=>{let m=e.createOscillator(),_=e.createGain();return m.type=f<2?"sawtooth":"triangle",_.gain.value=[.3,.28,.2,.1][f],m.connect(_),_.connect(c),m.start(),[m,h]})}set(t){this.on=t,this.c&&this.m.gain.setTargetAtTime(t?.8:0,this.c.currentTime,.1)}pause(t){var e,n,i,r;this.c&&(t?(n=(e=this.c).suspend)==null||n.call(e):(r=(i=this.c).resume)==null||r.call(i))}update(t,e,n,i,r,a){if(!this.c||!this.on)return;let o=this.c.currentTime,l=92+e*74;for(let[c,u]of this.os)c.frequency.setTargetAtTime(l*u,o,.12);this.mf.frequency.setTargetAtTime(520+e*900,o,.15),this.mg.gain.setTargetAtTime(i?.055+e*.045:0,o,.3),this.wind.g.gain.setTargetAtTime(.16+Math.min(.34,n/110),o,.4),this.wind.F.frequency.setTargetAtTime(300+n*13,o,.4),this.air.g.gain.setTargetAtTime(i?.035+e*.05:0,o,.2),this.nextG-=t,this.nextG<0&&(this.nextG=3+Math.random()*7,r<160&&this.gull(.05*(1-r/160))),this.nextH-=t,this.nextH<0&&(this.nextH=22+Math.random()*25,a<520&&this.horn(.13*(1-a/520)))}env(t,e,n,i){let r=this.c.currentTime;t.gain.setValueAtTime(1e-4,r),t.gain.exponentialRampToValueAtTime(i,r+e),t.gain.exponentialRampToValueAtTime(1e-4,r+e+n)}gull(t){let e=this.c,n=2+Math.floor(Math.random()*3);for(let i=0;i<n;i++){let r=e.currentTime+i*.34,a=e.createOscillator(),o=e.createGain(),l=e.createBiquadFilter();a.type="sawtooth",l.type="bandpass",l.frequency.value=1900,l.Q.value=3,a.frequency.setValueAtTime(900,r),a.frequency.linearRampToValueAtTime(1500,r+.07),a.frequency.linearRampToValueAtTime(820,r+.28),o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(t,r+.05),o.gain.exponentialRampToValueAtTime(1e-4,r+.3),a.connect(l),l.connect(o),o.connect(this.m),a.start(r),a.stop(r+.32)}}horn(t){let e=this.c,n=e.currentTime;for(let i of[146,185,220]){let r=e.createOscillator(),a=e.createGain(),o=e.createBiquadFilter();r.type="sawtooth",r.frequency.value=i,o.type="lowpass",o.frequency.value=620,a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(t,n+.25),a.gain.setValueAtTime(t,n+1.5),a.gain.exponentialRampToValueAtTime(1e-4,n+2.4),r.connect(o),o.connect(a),a.connect(this.m),r.start(n),r.stop(n+2.5)}}chime(t){if(!this.c||!this.on)return;let e=this.c,n=[587.3,659.3,740,880,987.8,1174.7,1318.5];(t>=6?[0,2,4,5]:[t%6,t%6+1]).forEach((r,a)=>{let o=e.currentTime+a*.09,l=e.createOscillator(),c=e.createGain();l.type="sine",l.frequency.value=n[r],c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(.16,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+.9),l.connect(c),c.connect(this.m),l.start(o),l.stop(o+1)})}burst(t,e,n){if(!this.c||!this.on)return;let i=this.c,r=i.createBufferSource(),a=i.createBiquadFilter(),o=i.createGain();r.buffer=this.nb,a.type="bandpass",a.frequency.value=t,o.gain.setValueAtTime(n,i.currentTime),o.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+e),r.connect(a),a.connect(o),o.connect(this.m),r.start(),r.stop(i.currentTime+e)}shutter(){this.burst(3200,.05,1.4),setTimeout(()=>this.burst(2100,.07,1.2),90)}bump(){this.burst(180,.22,2.2)}};var Ie=[{id:"meydan",ad:"Sultanahmet Meydan\u0131",x:60,n:-640,h:50,from:[-62,-815],y:72,r:95,bilgi:"Bizans\u2019\u0131n at yar\u0131\u015F\u0131 pisti Hipodrom\u2019un yeri. Dikilita\u015F\u2019\u0131 M\u0131s\u0131r firavunu III. Thutmose yapt\u0131rm\u0131\u015Ft\u0131; ta\u015F 390 y\u0131l\u0131nda bu meydana dikildi."},{id:"ayasofya",ad:"Ayasofya",x:424,n:-386,h:75,from:[262,-520],y:84,r:85,bilgi:"\u0130mparator Justinianus d\xF6neminde, 532\u2013537 aras\u0131nda yaln\u0131zca be\u015F y\u0131lda yap\u0131ld\u0131. Ana kubbe yerden yakla\u015F\u0131k 55 metre y\xFCkseklikte."},{id:"sultanahmet",ad:"Sultanahmet Camii",x:158,n:-750,h:65,from:[285,-575],y:86,r:80,bilgi:"Sedefk\xE2r Mehmed A\u011Fa\u2019n\u0131n eseri, 1609\u20131616. Alt\u0131 minaresiyle tan\u0131n\u0131r; i\xE7ini yirmi binden fazla \u0130znik \xE7inisi s\xFCsler."},{id:"topkapi",ad:"Topkap\u0131 Saray\u0131",x:730,n:20,h:72,from:[610,-205],y:92,r:130,bilgi:"Osmanl\u0131 padi\u015Fahlar\u0131n\u0131n yakla\u015F\u0131k d\xF6rt y\xFCz y\u0131l ya\u015Fad\u0131\u011F\u0131 saray. Sivri k\xFClahl\u0131 Adalet Kulesi, Divan\u2019\u0131n hemen \xFCst\xFCnde y\xFCkselir."},{id:"gulhane",ad:"G\xFClhane Park\u0131",x:470,n:130,h:30,from:[330,-30],y:52,r:120,bilgi:"Bir zamanlar Topkap\u0131 Saray\u0131\u2019n\u0131n d\u0131\u015F bah\xE7esiydi. 1839\u2019da Tanzimat Ferman\u0131 burada okundu; park 1912\u2019de halka a\xE7\u0131ld\u0131."},{id:"eminonu",ad:"Emin\xF6n\xFC",x:-236,n:545,h:30,from:[-95,790],y:46,r:110,bilgi:"Yeni Cami, M\u0131s\u0131r \xC7ar\u015F\u0131s\u0131 ve vapur iskeleleri yan yana. Galata K\xF6pr\xFCs\xFC\u2019n\xFCn \xFCst\xFCnde bal\u0131k\xE7\u0131lar kar demeden olta sallar."},{id:"suleymaniye",ad:"S\xFCleymaniye Camii",x:-921,n:449,h:90,from:[-760,610],y:112,r:95,bilgi:"Mimar Sinan\u2019\u0131n eseri, 1550\u20131557. Kubbesi yakla\u015F\u0131k 53 metre y\xFCkseklikte; on \u015Ferefesi S\xFCleyman\u2019\u0131n onuncu padi\u015Fah olu\u015Funu anlat\u0131r."},{id:"universite",ad:"\u0130stanbul \xDCniversitesi",x:-904,n:-40,h:80,from:[-872,-262],y:84,r:105,bilgi:"An\u0131tsal kap\u0131, eski Harbiye Nezareti\u2019nin giri\u015Fiydi. Arkadaki Beyaz\u0131t Kulesi hava durumunu \u0131\u015F\u0131kla bildirir: k\u0131rm\u0131z\u0131 \u0131\u015F\u0131k, kar demektir."},{id:"beyazit",ad:"Beyaz\u0131t Camii",x:-804,n:-205,h:85,from:[-960,-120],y:92,r:70,bilgi:"Sultan II. Bayezid yapt\u0131rd\u0131, 1501\u20131506. \u0130ki minaresinin aras\u0131 79 metredir; bu y\xFCzden uzaktan iki ayr\u0131 camiye aitmi\u015F gibi durur."},{id:"kapalicarsi",ad:"Kapal\u0131\xE7ar\u015F\u0131",x:-565,n:-155,h:60,from:[-470,-330],y:92,r:85,bilgi:"Temeli 1461\u2019de Fatih Sultan Mehmet d\xF6neminde at\u0131ld\u0131. Altm\u0131\u015Ftan fazla soka\u011F\u0131 ve binlerce d\xFCkk\xE2n\u0131 tek \xE7at\u0131 alt\u0131nda toplar."},{id:"galata",ad:"Galata Kulesi",x:-66,n:1514,h:85,from:[30,1370],y:100,r:65,bilgi:"Cenevizliler 1348\u2019de yapt\u0131. Evliya \xC7elebi\u2019ye g\xF6re Hez\xE2rfen Ahmed \xC7elebi buradan kanat tak\u0131p \xDCsk\xFCdar\u2019a u\xE7tu."},{id:"kizkulesi",ad:"K\u0131z Kulesi",x:2445,n:1010,h:14,from:[2350,940],y:20,r:60,bilgi:"Salacak a\xE7\u0131\u011F\u0131ndaki k\xFC\xE7\xFCk adada durur. Tarih boyunca g\xF6zetleme kulesi, deniz feneri ve karantina yeri olarak kullan\u0131ld\u0131."},{id:"kopru",ad:"15 Temmuz K\xF6pr\xFCs\xFC",x:4800,n:3955,h:90,from:[4420,3640],y:70,r:220,bilgi:"Bo\u011Faz\u2019\u0131n ilk k\xF6pr\xFCs\xFC, 30 Ekim 1973\u2019te a\xE7\u0131ld\u0131. \u0130ki kulesinin aras\u0131 1.074 metre. Alt\u0131ndan ge\xE7meyi dene!"},{id:"ortakoy",ad:"Ortak\xF6y Camii",x:4353,n:3921,h:22,from:[4390,3805],y:24,r:55,bilgi:"As\u0131l ad\u0131 B\xFCy\xFCk Mecidiye Camii; Balyan ailesinin 1850\u2019lerde yapt\u0131\u011F\u0131 eser. Bo\u011Faz\u2019\u0131n tam k\u0131y\u0131s\u0131nda, k\xF6pr\xFCn\xFCn aya\u011F\u0131nda durur."}],Lo=[{id:"yarimada",ad:"Tarihi Yar\u0131mada",alt:"Sultanahmet\u2019ten Galata\u2019ya",p:[[20,-700,68],[250,-590,66],[290,-440,76],[345,-285,78],[500,-215,78],[650,-128,80],[800,70,78],[905,300,52],[760,480,42],[420,560,26],[90,690,22],[-90,800,20],[-330,720,26],[-560,640,62],[-760,560,92],[-930,320,112],[-930,40,104],[-905,-185,90],[-845,-305,94],[-560,-330,100],[-300,-120,100],[-190,240,72],[-195,470,56],[-215,700,26],[-130,940,24],[0,1240,74],[25,1440,94],[-40,1610,108]]},{id:"bogaz",ad:"Bo\u011Faz Ge\xE7i\u015Fi",alt:"Emin\xF6n\xFC\u2019nden k\xF6pr\xFCn\xFCn alt\u0131na",p:[[-60,760,20],[260,860,16],[700,900,14],[1150,900,16],[1650,940,14],[2150,960,14],[2400,1080,26],[2560,1380,18],[2720,1800,14],[2700,2300,16],[2500,2700,22],[2750,3080,20],[3150,3300,14],[3600,3460,14],[4050,3620,16],[4330,3800,22],[4650,3850,34],[4960,3990,30],[5200,4150,46]]}];var Wu="istanbul-kar-1",Xu={get(){try{return JSON.parse(localStorage.getItem(Wu))||{}}catch{return{}}},set(s){try{localStorage.setItem(Wu,JSON.stringify(s))}catch{}}},Mi=5,Do=class{constructor(t,e,n){var l,c,u,d;this.ui=e,this.audio=n,this.s=Xu.get(),(l=this.s).gez||(l.gez={}),(c=this.s).foto||(c.foto={}),(u=this.s).kr||(u.kr={}),(d=this.s).sure||(d.sure={}),this.near=null,this.race=null;let i=this.mat=new oe({transparent:!0,side:Se,uniforms:{...ne,uC:{value:new It(.1,.62,.74)}},vertexShader:"varying vec3 vN,vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vN,vW; uniform vec3 uC; ${$e} void main(){ vec3 V=normalize(cameraPosition-vW); float f=1.-abs(dot(normalize(vN),V)); vec3 c=uC*(.75+.6*f)+vec3(.55,.75,.8)*pow(f,3.); float d=length(cameraPosition-vW); gl_FragColor=vec4(toScreen(mix(c,fogged(c,vW),.55)),.96); }`}),r=this.flake(),a=26,o=(()=>{let h=document.createElement("canvas");h.width=h.height=64;let f=h.getContext("2d"),m=f.createRadialGradient(32,32,0,32,32,32);return m.addColorStop(0,"rgba(120,235,255,.85)"),m.addColorStop(.3,"rgba(40,190,225,.35)"),m.addColorStop(1,"rgba(0,150,200,0)"),f.fillStyle=m,f.fillRect(0,0,64,64),new fn(h)})();this.cr=[];for(let h of Ie){let f=this.s.kr[h.id]||0;for(let m=0;m<Mi;m++){let _=m/Mi*6.283+h.x*.01,g=h.r*(.62+.3*(m%2)),p=h.x+Math.cos(_)*g,b=h.n+Math.sin(_)*g,x=0;for(let E=-8;E<=8;E+=4)for(let A=-8;A<=8;A+=4)x=Math.max(x,In(p+E,b+A));let v=Math.max(h.h-14+m%3*9,x+6);if(h.id==="kopru"&&(v=[30,85,32,88,40][m]),f&1<<m)continue;let S=new Qt(r,i);S.position.set(p,v,-b);let w=new ni(new Fn({map:o,transparent:!0,depthWrite:!1}));w.scale.setScalar(9),S.add(w),S.userData={p:h,i:m},t.add(S),this.cr.push(S)}}this.rings=new wn,t.add(this.rings),this.ringG=new cr(9,.55,10,48),this.ringM=[this.mk([.95,.3,.18]),this.mk([.1,.62,.74])]}mk(t){let e=this.mat.clone();return e.uniforms={...ne,uC:{value:new It(...t)}},e}flake(){let t=[],e=[],n=(r,a,o,l,c)=>{let u=t.length/3,d=Math.cos(c),h=Math.sin(c);for(let f of[-.16,.16])for(let[m,_]of[[0,-l],[o,-l*.7],[o,l*.7],[0,l]])t.push(r+m*d-_*h,a+m*h+_*d,f);e.push(u,u+2,u+1,u,u+3,u+2,u+4,u+5,u+6,u+4,u+6,u+7);for(let f=0;f<4;f++){let m=(f+1)%4;e.push(u+f,u+m,u+m+4,u+f,u+m+4,u+f+4)}};for(let r=0;r<6;r++){let a=r/6*6.283;n(0,0,2,.16,a);for(let o of[.85,1.35])for(let l of[-1,1])n(Math.cos(a)*o,Math.sin(a)*o,.62-o*.16,.11,a+l*1.05)}let i=new _e;return i.setAttribute("position",new jt(t,3)),i.setIndex(e),i=i.toNonIndexed(),i.computeVertexNormals(),i}save(){Xu.set(this.s)}count(t){let e=0,n=this.s.kr[t]||0;for(;n;)e+=n&1,n>>=1;return e}totals(){return{gez:Ie.filter(t=>this.s.gez[t.id]).length,foto:Ie.filter(t=>this.s.foto[t.id]).length,kr:Ie.reduce((t,e)=>t+this.count(e.id),0),yer:Ie.length,krTop:Ie.length*Mi}}nearest(t,e){let n=null,i=1e9;for(let r of Ie){let a=Math.hypot(r.x-t,r.n-e)-r.r;a<i&&(i=a,n=r)}return[n,i]}update(t,e,n){var l;let i=n.p;for(let c=this.cr.length-1;c>=0;c--){let u=this.cr[c],d=u.position.distanceTo(i);if(u.visible=d<750&&!this.race,!u.visible)continue;u.rotation.y=e*1.3+c;let h=1+Math.max(0,d-60)/200;if(u.scale.setScalar(h),d<7.5){let{p:f,i:m}=u.userData;this.s.kr[f.id]=(this.s.kr[f.id]||0)|1<<m,this.save(),u.removeFromParent(),this.cr.splice(c,1);let _=this.count(f.id);this.audio.chime(_),this.ui.toast(_===Mi?`${f.ad}: b\xFCt\xFCn kristaller tamam`:`Kar kristali ${_}/${Mi}`,"kristal"),this.ui.progress()}}let[r,a]=this.nearest(i.x,-i.z),o=((l=n.auto)==null?void 0:l.meta)&&n.auto.meta!==r.ad;if(a<40&&r!==this.near&&!o){this.near=r;let c=!this.s.gez[r.id];c&&(this.s.gez[r.id]=1,this.save(),this.audio.chime(6),this.ui.progress()),this.race||this.ui.card(r,c)}a>160&&(this.near=null),this.race&&this.raceStep(t,e,n)}arrive(t){let e=Ie.find(i=>i.ad===t);if(!e)return;this.near=e;let n=!this.s.gez[e.id];n&&(this.s.gez[e.id]=1,this.save(),this.audio.chime(6)),this.ui.card(e,n)}startRace(t,e){this.stopRace();let n=Lo.find(u=>u.id===t);this.race={c:n,i:0,t:0,on:!1},n.p.forEach(([u,d,h],f)=>{let m=new Qt(this.ringG,this.ringM[1]);m.position.set(u,Math.max(h,In(u,d)+12),-d);let _=n.p[Math.min(f+1,n.p.length-1)],g=n.p[Math.max(f-1,0)];m.rotation.y=Math.atan2(_[0]-g[0],-(_[1]-g[1])),this.rings.add(m)});let[i,r]=n.p,a=Math.atan2(-(r[0]-i[0]),r[1]-i[1]),o=Math.hypot(r[0]-i[0],r[1]-i[1]),l=i[0]-(r[0]-i[0])/o*45,c=i[1]-(r[1]-i[1])/o*45;e.auto=null,e.v.set(0,0,0),e.p.set(l,Math.max(this.rings.children[0].position.y,In(l,c)+6),-c),e.yaw=a,this.ui.race(this.race)}stopRace(){this.race=null,this.rings.clear(),this.ui.race(null)}raceStep(t,e,n){let i=this.race,r=this.rings.children;!i.on&&n.v.length()>2&&(i.on=!0),i.on&&(i.t+=t),r.forEach((l,c)=>{l.visible=c>=i.i&&c<i.i+4,l.material=this.ringM[c===i.i?0:1],l.scale.setScalar(c===i.i?1.05+Math.sin(e*5)*.05:.9)});let a=r[i.i],o=a.position.distanceTo(n.p);if(i.target=a.position,o<10.5&&(i.i++,this.audio.chime(i.i%5),i.i>=r.length)){let l=i.c.id,c=this.s.sure[l],u=!c||i.t<c;u&&(this.s.sure[l]=i.t,this.save());let d=i.t;this.stopRace(),this.audio.chime(6),this.ui.raceEnd(i.c,d,u,c);return}this.ui.raceTick(i,o)}photo(t){let e=new N,n=null;for(let a of Ie){e.set(a.x,a.h,-a.n);let o=e.distanceTo(t.position);if(o>1100||(e.project(t),e.z>1||Math.abs(e.x)>.85||Math.abs(e.y)>.9))continue;let l=1-Math.hypot(e.x*.8,e.y*.6)*.75,c=Math.min(1,a.r*3.2/o),u=Math.max(0,l*(.35+.65*c));(!n||u>n.k)&&(n={p:a,k:u})}if(!n||n.k<.28)return null;let i=Math.round(Math.min(1,n.k*1.08)*100),r=!this.s.foto[n.p.id];return this.s.foto[n.p.id]=Math.max(this.s.foto[n.p.id]||0,i),this.save(),this.ui.progress(),{ad:n.p.ad,pct:i,first:r}}};var Tt=s=>document.getElementById(s),Rs=(s,t=0)=>s.toLocaleString("tr-TR",{minimumFractionDigits:t,maximumFractionDigits:t}),cc=s=>s<950?`${Math.round(s/10)*10} m`:`${Rs(s/1e3,1)} km`,sx=["K","KD","D","GD","G","GB","B","KB"],No=class{constructor(t){this.app=t,this.mapV={x:700,n:300,s:0};let e=(n,i)=>Tt(n).addEventListener("click",i);e("go",()=>t.begin()),e("goMap",()=>{t.begin(),this.open("map")}),e("mini",()=>this.open("map")),e("bMenu",()=>this.open("menu")),e("bCam",()=>t.nextCam()),e("bTime",()=>t.nextTime()),e("bShot",()=>t.photo()),e("bFast",()=>t.toggleFast()),e("autoX",()=>t.cancelAuto()),e("rX",()=>t.game.stopRace()),document.querySelectorAll("[data-close]").forEach(n=>n.addEventListener("click",()=>this.close())),Tt("tabs").addEventListener("click",n=>{let i=n.target.dataset.t;i&&this.tab(i)}),Tt("menuB").addEventListener("click",n=>this.menuClick(n)),e("polX",()=>this.pol(null)),e("polSave",()=>t.savePhoto()),this.mapInput(),addEventListener("resize",()=>{Tt("map").hidden||this.drawMap()})}load(t,e){Tt("loadB").style.transform=`scaleX(${Math.max(.02,t)})`,e&&(Tt("loadT").textContent=e),t>=1&&(Tt("load").hidden=!0,Tt("start").hidden=!1)}fail(t){Tt("load").hidden=!1,Tt("loadB").style.transform="scaleX(0)",Tt("loadT").textContent=t}open(t){if(this.close(!0),Tt(t).hidden=!1,document.body.classList.add("sheeted"),this.app.paused=!0,t==="map"){let e=this.app.drone.p;this.mapV={x:e.x,n:-e.z,s:0},this.list(),requestAnimationFrame(()=>this.drawMap())}else this.tab(this.cur||"defter")}close(t){Tt("map").hidden=Tt("menu").hidden=!0,document.body.classList.remove("sheeted"),t||(this.app.paused=!1)}get sheet(){return!Tt("map").hidden||!Tt("menu").hidden}tele(t,e,n,i){Tt("pName").textContent=i;let r=Math.round((-n*180/Math.PI%360+360)%360);Tt("pTele").textContent=`${Math.round(t.y)} m \xB7 ${Math.round(e*3.6)} km/sa \xB7 ${sx[Math.round(r/45)%8]}`}auto(t,e){Tt("auto").hidden=!t,t&&(Tt("autoT").textContent=`${t.meta||"\u0130\u015Faretli nokta"} \xB7 ${cc(e)}`)}toast(t,e=""){let n=Tt("toast");n.textContent=t,n.className="on "+e,clearTimeout(this.tt),this.tt=setTimeout(()=>{n.className=e},2200)}card(t,e){Tt("cT").textContent=t.ad,Tt("cP").textContent=t.bilgi,Tt("card").hidden=!1,clearTimeout(this.ct),this.ct=setTimeout(()=>{Tt("card").hidden=!0},e?10500:6500)}progress(){!Tt("menu").hidden&&this.cur==="defter"&&this.tab("defter")}race(t){Tt("raceBar").hidden=!t,Tt("arrow").hidden=!t,Tt("card").hidden=!0}raceTick(t,e){Tt("rT").textContent=Rs(t.t,1),Tt("rN").textContent=`Halka ${t.i+1}/${t.c.p.length} \xB7 ${cc(e)}`}raceEnd(t,e,n,i){this.toast(n?`${t.ad}: ${Rs(e,1)} sn, yeni rekor`:`${t.ad}: ${Rs(e,1)} sn (rekor ${Rs(i,1)})`)}arrow(t){let e=Tt("arrow");if(t==null){e.style.opacity=0;return}e.style.opacity=1,e.style.transform=`rotate(${t}rad)`}flash(){let t=Tt("flash");t.style.transition="none",t.style.opacity=.9,requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.transition="opacity .5s",t.style.opacity=0}))}pol(t){Tt("polaroid").hidden=!t,t?(Tt("polI").src=t.src,Tt("polT").textContent=t.t,Tt("polS").textContent=t.s,Tt("polSave").hidden=!window.Android&&self!==top):this.app.photoClosed()}labels(t,e,n){Tt("camL").textContent=t,Tt("timeL").textContent=e,Tt("bFast").setAttribute("aria-pressed",n)}tab(t){this.cur=t,document.querySelectorAll("#tabs button").forEach(r=>r.classList.toggle("on",r.dataset.t===t)),Tt("menuH").textContent={defter:"Gezi defteri",parkur:"Halka parkuru",ayar:"Ayarlar",nasil:"Nas\u0131l oynan\u0131r"}[t];let e=this.app.game,n=this.app.set,i=Tt("menuB");if(t==="defter"){let r=e.totals();i.innerHTML=`<p class="sum">${r.gez}/${r.yer} yer g\xF6r\xFCld\xFC, ${r.kr}/${r.krTop} kar kristali topland\u0131, ${r.foto}/${r.yer} yerin foto\u011Fraf\u0131 \xE7ekildi.</p>`+Ie.map(a=>{let o=e.count(a.id),l=e.s.foto[a.id];return`<div class="row"><b>${a.ad}</b><span class="${o===Mi?"ok":""}">Kristal ${o}/${Mi}</span><span class="${l?"ok":""}">${l?"Foto %"+l:"Foto yok"}</span><button class="go" data-go="${a.id}">U\xE7</button></div>`}).join("")}if(t==="parkur"&&(i.innerHTML='<p class="sum">K\u0131rm\u0131z\u0131 halkadan ge\xE7, s\u0131radaki halka yanar. S\xFCre ilk hareketinle ba\u015Flar.</p>'+Lo.map(r=>`<div class="crs"><div><b>${r.ad}</b><span>${r.alt}, ${r.p.length} halka. ${e.s.sure[r.id]?"Rekorun "+Rs(e.s.sure[r.id],1)+" sn":"Hen\xFCz rekor yok"}</span></div><button class="pri" data-race="${r.id}">Ba\u015Fla</button></div>`).join("")),t==="ayar"){let r=(a,o,l)=>`<div class="set"><span>${o}</span><div class="seg">${l.map(([c,u])=>`<button data-k="${a}" data-v="${c}" class="${String(n[a])===String(c)?"on":""}">${u}</button>`).join("")}</div></div>`;i.innerHTML=r("time","G\xFCn\xFCn saati",[["day","G\xFCnd\xFCz"],["dusk","Ak\u015Fam"],["night","Gece"]])+r("snow","Kar ya\u011F\u0131\u015F\u0131",[[.25,"Seyrek"],[.6,"Normal"],[1,"Lapa lapa"]])+r("sound","Ses",[[!0,"A\xE7\u0131k"],[!1,"Kapal\u0131"]])+r("swap","Kollar",[[!1,"Sol: hareket"],[!0,"Sa\u011F: hareket"]])+r("q","G\xF6r\xFCnt\xFC kalitesi",[["low","D\xFC\u015F\xFCk"],["mid","Orta"],["high","Y\xFCksek"]])+'<p class="cred">Kalite de\u011Fi\u015Fikli\u011Fi \u015Fehir yeniden kurulunca, birka\xE7 saniyede ge\xE7erli olur.</p>'}t==="nasil"&&(i.innerHTML='<dl class="how"><dt>Bir yere dokun</dt><dd>Drone engellerin \xFCzerinden a\u015Farak dokundu\u011Fun yere kendisi u\xE7ar. G\xF6ky\xFCz\xFCne dokunursan o y\xF6ne gider.</dd><dt>Sol kol</dt><dd>\u0130leri, geri ve yana u\xE7u\u015F.</dd><dt>Sa\u011F kol</dt><dd>Yukar\u0131 ve a\u015Fa\u011F\u0131 itince y\xFCksekli\u011Fi, yana itince y\xF6n\xFC de\u011Fi\u015Ftirir.</dd><dt>Ekran\u0131 s\xFCr\xFCkle</dt><dd>Drone o yana d\xF6ner, kamera yukar\u0131 ya da a\u015Fa\u011F\u0131 bakar. \u0130ki parmakla yak\u0131nla\u015F\u0131p uzakla\u015F\u0131rs\u0131n.</dd><dt>Harita</dt><dd>Listeden bir yer se\xE7 ya da haritada istedi\u011Fin noktaya dokun.</dd><dt>Kar kristalleri</dt><dd>Her tarihi yerin \xE7evresinde be\u015F tane var. \u0130\xE7inden ge\xE7ince toplan\u0131r.</dd></dl><p class="cred">Harita verisi \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131 ve Microsoft (ODbL), Overture Maps Foundation arac\u0131l\u0131\u011F\u0131yla. Y\xFCkseklik verisi: Mapzen/AWS Terrain Tiles. Bina y\xFCksekliklerinin \xE7o\u011Fu ve cepheler tahminidir.</p>'),i.scrollTop=0}menuClick(t){let e=t.target.dataset;if(e.go&&(this.close(),this.app.flyTo(e.go)),e.race&&(this.close(),this.app.game.startRace(e.race,this.app.drone)),e.k){let n=e.v;n=n==="true"?!0:n==="false"?!1:isNaN(+n)?n:+n,this.app.setOpt(e.k,n),this.tab("ayar")}}list(){let t=this.app.drone.p;Tt("mapL").innerHTML=Ie.map(e=>`<button data-go="${e.id}">${e.ad}<small>${cc(Math.hypot(e.x-t.x,e.n+t.z))}</small></button>`).join(""),Tt("mapL").onclick=e=>{let n=e.target.closest("button");n&&(this.close(),this.app.flyTo(n.dataset.go))}}buildMap(){let t=q.far.image,e=t.width,n=t.height,i=this.mapI=document.createElement("canvas");i.width=e,i.height=n;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0);let a=r.getImageData(0,0,e,n),o=a.data;for(let l=0;l<n;l++)for(let c=0;c<e;c++){let u=(l*e+c)*4,d=(q.sd[Math.min(q.chh-1,l)*q.cw+Math.min(q.cw-1,c)]-128)/6,h,f,m;if(d<=0){let _=Math.min(1,-d/20);h=62-26*_,f=122-42*_,m=146-40*_}else{let _=o[u],g=o[u+1],p=.74+.26*o[u+2]/255;if(h=228,f=235,m=240,g<110&&(h=190,f=214,m=200),_>85){let b=Math.min(1,(_-85)/110);h+=(150-h)*b,f+=(163-f)*b,m+=(174-m)*b}h*=p,f*=p,m*=p}o[u]=h,o[u+1]=f,o[u+2]=m,o[u+3]=255}r.putImageData(a,0,0)}img(t,e){return[(t-q.X0)/4,(q.N1-e)/4]}mini(t,e,n){if(!this.mapI)return;let i=Tt("miniC"),r=i.getContext("2d"),a=264,o=.62;r.save(),r.fillStyle="#24506a",r.fillRect(0,0,a,a),r.translate(a/2,a/2),r.rotate(e),r.scale(o,o);let[l,c]=this.img(t.x,-t.z);r.drawImage(this.mapI,-l,-c);let u=(d,h)=>{let f=this.img(d,h);return[f[0]-l,f[1]-c]};if(n){let d=u(n.x,-n.z);r.strokeStyle="#e0523f",r.lineWidth=5,r.beginPath(),r.moveTo(0,0),r.lineTo(...d),r.stroke()}for(let d of Ie){let[h,f]=u(d.x,d.n);Math.hypot(h,f)>260||(r.fillStyle=this.app.game.s.gez[d.id]?"#1c7f8f":"#c23a2a",r.beginPath(),r.arc(h,f,9,0,7),r.fill(),r.lineWidth=3,r.strokeStyle="#fff",r.stroke())}r.restore(),r.fillStyle="#0e2030",r.strokeStyle="#fff",r.lineWidth=4,r.beginPath(),r.moveTo(a/2,a/2-19),r.lineTo(a/2+13,a/2+14),r.lineTo(a/2,a/2+6),r.lineTo(a/2-13,a/2+14),r.closePath(),r.stroke(),r.fill()}mapInput(){let t=Tt("mapC"),e=new Map,n=0,i=0,r=()=>this.mapV;t.addEventListener("pointerdown",o=>{if(t.setPointerCapture(o.pointerId),e.set(o.pointerId,[o.clientX,o.clientY]),e.size===1)n=0;else{n=99;let[l,c]=[...e.values()];i=Math.hypot(l[0]-c[0],l[1]-c[1])}}),t.addEventListener("pointermove",o=>{let l=e.get(o.pointerId);if(!l)return;let c=o.clientX-l[0],u=o.clientY-l[1];if(l[0]=o.clientX,l[1]=o.clientY,e.size===1)n+=Math.abs(c)+Math.abs(u),n>8&&(r().x-=c/r().s,r().n+=u/r().s);else{let[d,h]=[...e.values()],f=Math.hypot(d[0]-h[0],d[1]-h[1]);this.zoomMap(f/i),i=f}this.drawMap()});let a=o=>{if(e.delete(o.pointerId)&&n<9&&o.type==="pointerup"){let l=t.getBoundingClientRect(),c=r().x+(o.clientX-l.left-l.width/2)/r().s,u=r().n-(o.clientY-l.top-l.height/2)/r().s,d=null,h=24/r().s;for(let f of Ie){let m=Math.hypot(f.x-c,f.n-u);m<h&&(h=m,d=f)}this.close(),d?this.app.flyTo(d.id):this.app.flyPoint(c,u)}};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("wheel",o=>{o.preventDefault(),this.zoomMap(Math.exp(-o.deltaY*.0015)),this.drawMap()},{passive:!1})}zoomMap(t){this.mapV.s=Math.min(1.6,Math.max(this.minS,this.mapV.s*t))}drawMap(){let t=Tt("mapC"),e=t.getBoundingClientRect(),n=Math.min(devicePixelRatio||1,2),i=this.mapV;if(!e.width)return;t.width=e.width*n,t.height=e.height*n,this.minS=Math.max(e.width/8e3,e.height/6900),i.s||(i.s=Math.max(this.minS,Math.min(e.width,e.height)/2600)),i.x=Math.min(Math.max(i.x,q.X0+350+e.width/2/i.s),q.X1-350-e.width/2/i.s),i.n=Math.min(Math.max(i.n,q.N0+300+e.height/2/i.s),q.N1-300-e.height/2/i.s);let r=t.getContext("2d");r.scale(n,n),r.imageSmoothingQuality="high";let a=(m,_)=>[e.width/2+(m-i.x)*i.s,e.height/2-(_-i.n)*i.s],[o,l]=a(q.X0,q.N1);r.drawImage(this.mapI,o,l,(q.X1-q.X0)*i.s,(q.N1-q.N0)*i.s);let c=this.app.drone,u=c.auto;u&&(r.strokeStyle="#e0523f",r.lineWidth=3,r.setLineDash([8,6]),r.beginPath(),r.moveTo(...a(c.p.x,-c.p.z)),r.lineTo(...a(u.x,-u.z)),r.stroke(),r.setLineDash([])),r.font="700 14px Saira,sans-serif",r.textBaseline="middle";let d=[];for(let m of[...Ie].sort((_,g)=>g.r-_.r)){let[_,g]=a(m.x,m.n);if(_<-90||g<-20||_>e.width+90||g>e.height+20)continue;r.fillStyle=this.app.game.s.gez[m.id]?"#1c7f8f":"#c23a2a",r.strokeStyle="#fff",r.lineWidth=2.5,r.beginPath(),r.arc(_,g,7.5,0,7),r.fill(),r.stroke();let p=r.measureText(m.ad).width,b=null;for(let[x,v]of[[12,0],[-p-12,0],[-p/2,-18],[-p/2,18]]){let S=[_+x-2,g+v-9,p+4,18];if(S[0]>2&&S[0]+S[2]<e.width-2&&!d.some(w=>S[0]<w[0]+w[2]&&S[0]+S[2]>w[0]&&S[1]<w[1]+w[3]&&S[1]+S[3]>w[1])){b=S;break}}d.push([_-9,g-9,18,18]),b&&(d.push(b),r.lineWidth=4,r.strokeStyle="rgba(243,248,251,.92)",r.lineJoin="round",r.strokeText(m.ad,b[0]+2,b[1]+9),r.fillStyle="#0e2030",r.fillText(m.ad,b[0]+2,b[1]+9))}let[h,f]=a(c.p.x,-c.p.z);r.save(),r.translate(h,f),r.rotate(-c.yaw),r.fillStyle="#0e2030",r.strokeStyle="#fff",r.lineWidth=3,r.beginPath(),r.moveTo(0,-14),r.lineTo(10,11),r.lineTo(0,5),r.lineTo(-10,11),r.closePath(),r.stroke(),r.fill(),r.restore()}};var qu={low:{core:2048,aniso:1,tex:256,far:3400,lod1:650,lod2:1500,tree:750,snow:3600,cars:60,people:130,gulls:45,smoke:24,pr:1,low:1},mid:{core:4096,aniso:4,tex:512,far:5200,lod1:1100,lod2:2300,tree:1300,snow:8e3,cars:130,people:300,gulls:72,smoke:50,pr:1.5},high:{core:4096,aniso:8,tex:512,far:8e3,lod1:1900,lod2:3400,tree:2300,snow:12500,cars:200,people:480,gulls:90,smoke:80,pr:2}},$u="istanbul-kar-ayar",rx={time:"day",snow:.6,sound:!0,swap:!1,q:ax()};function ax(){let s=navigator.deviceMemory||4,t=navigator.hardwareConcurrency||4;return s<=3||t<=4&&s<4?"low":"mid"}var Zu={};try{Zu=JSON.parse(localStorage.getItem($u))||{}}catch{}var ox=["Takip","Pilot","Sinema"],hc=[["day","G\xFCnd\xFCz"],["dusk","Ak\u015Fam"],["night","Gece"]],Uo=document.getElementById("gl"),uc=class{constructor(){this.set={...rx,...Zu},qu[this.set.q]||(this.set.q="mid"),this.q=qu[this.set.q],this.playing=!1,this.paused=!1,this.cam=0,this.fast=!1,this.dist=11,this.pitch=-.2,this.orb=0,this.t=0,this.ui=new No(this),this.audio=new Po,this.audio.set(this.set.sound)}async boot(){let t=this.ui,e=this.q,n;try{if(n=this.r=new Mo({canvas:Uo,antialias:this.set.q!=="low",powerPreference:"high-performance",stencil:!1}),!n.capabilities.isWebGL2)throw 0}catch{t.fail("Bu cihazda 3B g\xF6r\xFCnt\xFC (WebGL 2) a\xE7\u0131lamad\u0131. Android System WebView g\xFCncellemesi gerekebilir.");return}n.outputColorSpace=He,n.info.autoReset=!0,this.capPR=Math.min(devicePixelRatio||1,e.pr),this.pr=this.capPR;let i=this.scene=new js,r=this.camera=new ze(60,1,.35,15e3);r.rotation.order="YXZ",this.resize(),addEventListener("resize",()=>this.resize()),Uo.addEventListener("webglcontextlost",o=>{o.preventDefault(),location.reload()});let a=()=>new Promise(o=>setTimeout(o));t.load(.03,"\u015Eehir kuruluyor"),await a(),ne.uNoise.value=Su(),ne.uTex.value=bu(e.tex,Math.min(e.aniso,n.capabilities.getMaxAnisotropy())),oc(this.set.time,!0),ac(this.set.snow),lc(1),await Iu(e,o=>t.load(o,"Harita a\xE7\u0131l\u0131yor")),Pu(),q.smoke=[],Du(i,e),t.load(.25,"Binalar y\xFCkseliyor"),await a(),await Nu(i,e,o=>t.load(o),a),t.load(.68,"Kubbeler \xF6r\xFCl\xFCyor"),await a(),ku(i),t.load(.8,"A\u011Fa\xE7lara kar ya\u011F\u0131yor"),await a(),Fu(i,e),t.load(.88),await a(),this.sky=new Qt(new lr(1,32,20),Mu()),this.sky.material.depthTest=!0,this.sky.frustumCulled=!1,this.sky.renderOrder=5,i.add(this.sky),this.life=new Co(i,e),this.life.setSnow(this.set.snow),this.drone=new To(i),this.drone.onArrive=o=>{(o==null?void 0:o.look)!=null&&this.game.arrive(o.meta)},this.drone.onBump=()=>{var o,l;this.audio.bump(),(l=(o=window.Android)==null?void 0:o.tick)==null||l.call(o)},this.game=new Do(i,t,this.audio),this.marker(),t.buildMap(),t.load(.95),await a(),this.input=new Io(Uo,{tap:(o,l)=>this.tap(o,l),zoom:o=>{this.dist=Math.min(60,Math.max(5,this.dist*o))},touch:()=>{document.getElementById("card").hidden=!0},key:o=>this.key(o)}),n.compile(i,r),document.addEventListener("visibilitychange",()=>{this.audio.pause(document.hidden),this.last=0}),this.last=0,this.labels(),this.titleP=new N,this.frame(performance.now(),!0),t.load(1),this.loop=o=>{requestAnimationFrame(this.loop),this.frame(o)},requestAnimationFrame(this.loop),this.ready=!0}resize(){let t=innerWidth,e=innerHeight;this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.camera.aspect=t/e,this.baseFov=t>e?58:72,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()}labels(){this.ui.labels(ox[this.cam],hc.find(t=>t[0]===this.set.time)[1],this.fast)}begin(){document.body.classList.remove("title"),this.playing=!0,this.audio.start(),this.blend=1,this.from={p:this.camera.position.clone(),q:this.camera.quaternion.clone()};let t=this.drone;t.p.set(-95,92,850),t.yaw=-.72,t.v.set(0,0,0),this.orb=0,this.pitch=-.16,setTimeout(()=>{this.game.s.ip||(this.ui.toast("U\xE7mak istedi\u011Fin yere dokun"),this.game.s.ip=1,this.game.save())},1800)}nextCam(){this.cam=(this.cam+1)%3,this.labels()}toggleFast(){this.fast=!this.fast,this.labels()}nextTime(){let t=hc.findIndex(e=>e[0]===this.set.time);this.setOpt("time",hc[(t+1)%3][0])}setOpt(t,e){let n=this.set[t];this.set[t]=e;try{localStorage.setItem($u,JSON.stringify(this.set))}catch{}t==="time"&&oc(e),t==="snow"&&(this.life.setSnow(e),ac(e)),t==="sound"&&this.audio.set(e),t==="q"&&n!==e&&location.reload(),this.labels()}key(t){if(!this.playing){t==="Enter"&&this.ready&&this.begin();return}t==="KeyV"&&this.nextCam(),t==="KeyM"&&(this.ui.sheet?this.ui.close():this.ui.open("map")),t==="KeyT"&&this.nextTime(),t==="KeyF"&&this.photo(),t==="ShiftLeft"&&this.toggleFast(),t==="Escape"&&this.ui.sheet&&this.ui.close()}back(){return this.ui.sheet?(this.ui.close(),!0):this.shot?(this.ui.pol(null),!0):performance.now()-(this.bk||-9e9)<2200?!1:(this.bk=performance.now(),this.ui.toast("\xC7\u0131kmak i\xE7in bir kez daha geri bas"),!0)}marker(){let t=new sr(1,1,1,28,1,!0).translate(0,.5,0);this.mk=new Qt(t,new oe({transparent:!0,depthWrite:!1,side:Se,uniforms:{...ne},vertexShader:"varying vec2 u; varying vec3 vW; void main(){u=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 u; varying vec3 vW; ${$e} void main(){ float a=pow(1.-u.y,1.7)*.62; a+=(1.-smoothstep(.0,.02,abs(fract(u.y*4.-uTime*.7)-.5)-.02))*.25*(1.-u.y); gl_FragColor=vec4(toScreen(vec3(.80,.10,.05)*1.2),a); }`})),this.mk.visible=!1,this.mk.renderOrder=18,this.scene.add(this.mk)}tap(t,e){var c,u;if(!this.playing||this.game.race||this.shot)return;let n=this.camera,i=new N(t/innerWidth*2-1,1-e/innerHeight*2,.5).unproject(n).sub(n.position).normalize(),r=n.position.clone(),a=6,o=null;for(;a<4500;){let d=n.position.x+i.x*a,h=n.position.y+i.y*a,f=n.position.z+i.z*a,m=In(d,-f);if(h<=m){o=[d,m,f];break}if(h>500||i.y>0&&h>260)break;a+=Math.min(26,Math.max(1.6,(h-m)*.45))}let l=this.drone;if(o){let d=this.game.nearest(o[0],-o[2]);l.goTo(o[0],o[2],o[1]+(o[1]-br(o[0],-o[2])>3?11:9),null,d[1]<-10?d[0].ad:null),this.mk.position.set(o[0],o[1]-1,o[2])}else l.goTo(l.p.x+i.x*420,l.p.z+i.z*420,Math.min(260,Math.max(20,l.p.y+i.y*420)),null,"Bu y\xF6ne"),this.mk.position.set(l.auto.x,br(l.auto.x,-l.auto.z),l.auto.z);this.audio.burst(1400,.05,.5),(u=(c=window.Android)==null?void 0:c.tick)==null||u.call(c)}flyTo(t){let e=Ie.find(r=>r.id===t),[n,i]=e.from;this.game.race&&this.game.stopRace(),this.drone.goTo(n,-i,e.y,Math.atan2(-(e.x-n),e.n-i),e.ad),this.mk.position.set(n,In(n,i),-i)}flyPoint(t,e){this.game.race&&this.game.stopRace();let n=In(t,e);this.drone.goTo(t,-e,n+28,null,null),this.mk.position.set(t,n,-e)}cancelAuto(){this.drone.auto=null}photo(){if(this.shot||!this.playing)return;this.r.render(this.scene,this.camera);let t;try{t=Uo.toDataURL("image/jpeg",.92)}catch{return}this.audio.shutter(),this.ui.flash();let e=this.game.photo(this.camera),n=new Date().toLocaleDateString("tr-TR",{day:"numeric",month:"long",year:"numeric"});this.shot={src:t,t:e?e.ad:this.placeName(),s:e?`Kadraj %${e.pct}${e.first?", defterine eklendi":""} \xB7 ${n}`:n},this.drone.auto=null,this.ui.pol(this.shot)}photoClosed(){this.shot=null}savePhoto(){var n;let t=this.shot;if(!t)return;let e=`istanbul-kar-${Date.now()}.jpg`;if((n=window.Android)!=null&&n.savePhoto){let i=window.Android.savePhoto(t.src,e);if(this.ui.toast(i?"Galeriye kaydedildi":"Kaydedilemedi, izni verip tekrar dene"),!i)return}else{let i=document.createElement("a");i.href=t.src,i.download=e,document.body.appendChild(i),i.click(),i.remove(),this.ui.toast("Foto\u011Fraf indiriliyor")}this.ui.pol(null)}placeName(){let t=this.drone.p,e=t.x,n=-t.z,[i,r]=this.game.nearest(e,n);return r<150?i.ad:Sr(e,n)<0?n>560&&e<330?"Hali\xE7":n<-900||e<1100&&n<200?"Marmara Denizi":"\u0130stanbul Bo\u011Faz\u0131":e<1200&&n<1e3?e>250&&n<-500?"Cankurtaran":e>100&&n>180?"Sirkeci":e<-1250?"\u015Eehzadeba\u015F\u0131":e<-700&&n<-330?"Kumkap\u0131":n<-620?e>-350?"K\xFC\xE7\xFCk Ayasofya":"Kad\u0131rga":n<-330?"\xC7emberlita\u015F":n>480?"Tahtakale":"Fatih":e>2500&&n<2700&&e>n*.7+1300?n<-900?"Haydarpa\u015Fa":"\xDCsk\xFCdar":e>4600&&n<3700?"Beylerbeyi":e<700?n<1800?"Karak\xF6y":"Beyo\u011Flu":e>3700?"Ortak\xF6y":"Be\u015Fikta\u015F"}frame(t,e){if(!e&&document.hidden)return;let n=this.last?(t-this.last)/1e3:.016;if(this.last=t,this.adapt(n),n=Math.min(n,.05),this.paused&&!e)return;this.t+=n;let i=this.t,r=this.drone,a=this.camera;if(ne.uTime.value=i,lc(n),this.playing){let d=this.shot?{fwd:0,side:0,up:0,yaw:0,look:[0,0]}:this.input.read(this.set.swap),[h,f]=d.look;r.auto||this.cam===2?this.orb-=h:(r.yaw-=h,this.orb*=Math.exp(-n*3)),this.pitch=An.clamp(this.pitch-f,-1.25,.55),!r.auto&&this.cam!==2&&Math.abs(d.fwd)+Math.abs(d.side)>.3&&!f&&(this.pitch+=((this.cam===1?-.12:-.2)-this.pitch)*(1-Math.exp(-n*.5))),r.step(n,d,this.fast?2.6:1,i),this.game.update(n,i,r),this.view(n,i),this.hud(t,n)}else{let d=i*.045+.6,h=270,f=-560,m=330;a.position.set(h+Math.cos(d)*m,122+Math.sin(i*.1)*14,-f+Math.sin(d)*m);let _=Math.atan2(a.position.x-h,a.position.z+f);a.rotation.set(-.2,_,0),r.p.set(h+Math.cos(d)*m-Math.sin(_-.32)*13,a.position.y-3.4+Math.sin(i)*.3,-f+Math.sin(d)*m-Math.cos(_-.32)*13),r.yaw=_+1.1+Math.sin(i*.2)*.2,r.g.position.copy(r.p),r.g.rotation.set(-.1,r.yaw,-.06),r.g.visible=!0;for(let g of r.rotors)g.material.uniforms.uS.value+=n*40;this.cam&&(this.cam=0)}a.updateMatrixWorld();let o=q.gmat.uniforms.uDrone.value,l=r.p.y-br(r.p.x,-r.p.z);o.set(r.p.x,r.p.z,1.6+l*.06,Math.max(0,1-l/70)),this.life.update(n,i,a,this.playing?r.v:new N,ne.uNight.value),this.lodT=(this.lodT||0)-n,(this.lodT<=0||e)&&(Bu(a,this.q),this.lodT=.2);let c=Math.max(0,-Sr(r.p.x,-r.p.z)),u=Math.min(...this.life.boats.map(d=>Math.hypot(d.x-r.p.x,d.n+r.p.z)));this.audio.update(n,r.thr,r.v.length(),this.playing,c>0?0:60,u),this.r.render(this.scene,a)}view(t,e){let n=this.drone,i=this.camera,r=n.v.length();n.g.visible=this.cam!==1;let a=n.yaw+this.orb,o=new N;if(this.cam===1)o.copy(n.g.position),o.x-=Math.sin(n.yaw)*.9,o.z-=Math.cos(n.yaw)*.9,o.y-=.2,i.position.copy(o),i.rotation.set(this.pitch+n.tilt.x*.25,a,n.tilt.y*.55);else{let u=this.cam===2?this.dist*1.9:this.dist;this.cam===2&&(this.orb+=t*.1);let d=this.pitch,h=Math.cos(d),f=n.g.position;o.set(f.x+Math.sin(a)*h*u,f.y-Math.sin(d)*u+u*.1,f.z+Math.cos(a)*h*u);let m=Math.max(In(o.x,-o.z),q.galataDeck(o.x,-o.z)??0)+1.3,_=q.galataDeck(o.x,-o.z);o.y<m&&!(_!=null&&f.y<_)&&(o.y=m),this.sp||(this.sp=o.clone());let g=this.sp.sub(f),p=o.clone().sub(f),b=1-Math.exp(-t*9);g.lerp(p,b),this.sp=g.add(f),this.sp.x-=n.v.x*t*.35,this.sp.z-=n.v.z*t*.35,i.position.copy(this.sp);let x=f.x-i.position.x,v=f.y+u*.22-i.position.y,S=f.z-i.position.z;i.rotation.set(Math.atan2(v,Math.hypot(x,S)),Math.atan2(-x,-S),n.tilt.y*.1)}if(n.bump>.6&&(i.position.x+=(Math.random()-.5)*.25,i.position.y+=(Math.random()-.5)*.25),this.blend>0){this.blend=Math.max(0,this.blend-t/2.2);let u=this.blend**2*(3-2*this.blend);i.position.lerp(this.from.p,u),i.quaternion.slerp(this.from.q,u),this.blend===0&&(i.rotation.order="YXZ")}let l=this.baseFov+Math.min(13,r*.22);Math.abs(l-i.fov)>.05&&(i.fov+=(l-i.fov)*(1-Math.exp(-t*3)),i.updateProjectionMatrix());let c=n.auto;if(this.mk.visible=!!c,c){let u=i.position.distanceTo(this.mk.position);this.mk.scale.set(1.1+u*.006,14+u*.1,1.1+u*.006)}}hud(t){let e=this.drone;t-(this.hT||0)>90&&(this.hT=t,this.ui.tele(e.p,e.v.length(),e.yaw,this.placeName()),this.ui.mini(e.p,e.yaw,e.auto),this.ui.auto(e.auto,e.auto?Math.hypot(e.auto.x-e.p.x,e.auto.z-e.p.z):0));let n=this.game.race;if(n!=null&&n.target){let i=n.target.clone().project(this.camera),r=i.z>1;if(!r&&Math.abs(i.x)<.8&&Math.abs(i.y)<.8)this.ui.arrow(null);else{let a=i.x*this.camera.aspect,o=i.y;r&&(a=-a,o=-Math.abs(o)),this.ui.arrow(Math.atan2(a,o))}}}adapt(t){if(t>.4||this.noAdapt||(this.fa=(this.fa??t)*.96+t*.04,this.ft=(this.ft||0)+t,this.ft<1.6))return;this.ft=0;let e=Math.max(.6,this.capPR*.5),n=this.pr;this.fa>1/33?n=Math.max(e,n*.87):this.fa<1/54&&n<this.capPR&&(n=Math.min(this.capPR,n*1.07)),Math.abs(n-this.pr)>.01&&(this.pr=n,this.resize())}},Yu=window.app=new uc;Yu.boot().catch(s=>{console.error(s),Yu.ui.fail("\u015Eehir y\xFCklenemedi. Uygulamay\u0131 kapat\u0131p yeniden a\xE7may\u0131 dene.")});})();
