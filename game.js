(()=>{var Sm=0,ed=1,Mm=2;var os=1,bm=2,oa=3,Li=0,an=1,zt=2,ls=0,la=1,td=2,nd=3,id=4,wm=5;var cs=100,Tm=101,Am=102,Em=103,Cm=104,Rm=200,Pm=201,Lm=202,Im=203,rd=204,sd=205,Dm=206,Nm=207,Um=208,Fm=209,Om=210,Bm=211,km=212,zm=213,Hm=214,ec=0,tc=1,nc=2,Ws=3,ic=4,rc=5,sc=6,ac=7,Co=0,Gm=1,Vm=2,Ii=0,ad=1,od=2,ld=3,cd=4,fd=5,ud=6,dd=7,Wu="attached",Wm="detached",hd=300,ir=301,Mr=302,Ro=303,Po=304,kn=1e3,Kn=1001,Ai=1002,Nt=1003,ca=1004;var Lo=1005;var jt=1006,Pc=1007;var jn=1008;var Ln=1009,pd=1010,md=1011,fa=1012,Lc=1013,gi=1014,yn=1015,xi=1016,Ic=1017,Dc=1018,fs=1020,gd=35902,xd=35899,_d=1021,vd=1022,Qn=1023,Ei=1026,Di=1027,ua=1028,Nc=1029,br=1030,Uc=1031;var Fc=1033,Io=33776,Do=33777,No=33778,Uo=33779,Oc=35840,Bc=35841,kc=35842,zc=35843,Hc=36196,Gc=37492,Vc=37496,Wc=37488,qc=37489,Fo=37490,Xc=37491,Yc=37808,$c=37809,Kc=37810,Zc=37811,Jc=37812,jc=37813,Qc=37814,ef=37815,tf=37816,nf=37817,rf=37818,sf=37819,af=37820,of=37821,lf=36492,cf=36494,ff=36495,uf=36283,df=36284,Oo=36285,hf=36286,qm=2200,Xm=2201,Ym=2202,qr=2300,Xr=2301,jl=2302,qu=2303,Vr=2400,Wr=2401,eo=2402,pf=2500,$m=2501,yd=0,Bo=1,da=2,Km=3200;var ha=0,Zm=1,rr="",gt="srgb",En="srgb-linear",to="linear",Mt="srgb";var Ql=7680;var Jm=519,jm=512,Qm=513,eg=514,Sd=515,tg=516,ng=517,Md=518,bd=519,wd=35044;var Td="300 es",Zn=2e3,qs=2001;function Qx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var e0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(e0.Float16Array=Float16Array);function t0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ig(){let i=Xs("canvas");return i.style.display="block",i}var Ep={},Ys=null;function no(...i){let e="THREE."+i.shift();Ys?Ys("log",e,...i):console.log(e,...i)}function rg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=rg(i);let e="THREE."+i.shift();if(Ys)Ys("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=rg(i);let e="THREE."+i.shift();if(Ys)Ys("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Jn(...i){let e=i.join(" ");e in Ep||(Ep[e]=!0,Ye(...i))}function sg(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var ag={[ec]:ec,[nc]:sc,[ic]:ic,[Ws]:rc,[tc]:tc,[sc]:nc,[ac]:ac,[rc]:Ws},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cp=1234567,Za=Math.PI/180,Yr=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Ad(i,e){return(i%e+e)%e}function n0(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function i0(i,e,t){return i!==e?(t-i)/(e-i):0}function Ja(i,e,t){return(1-t)*i+t*e}function r0(i,e,t,n){return Ja(i,e,1-Math.exp(-t*n))}function s0(i,e=1){return e-Math.abs(Ad(i,e*2)-e)}function a0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function o0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function l0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function c0(i,e){return i+Math.random()*(e-i)}function f0(i){return i*(.5-Math.random())}function u0(i){i!==void 0&&(Cp=i);let e=Cp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function d0(i){return i*Za}function h0(i){return i*Yr}function p0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function m0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ko(i){return Math.pow(2,Math.floor(Math.log2(i)))}function g0(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),f=a((e+n)/2),u=s((e-n)/2),h=a((e-n)/2),p=s((n-e)/2),d=a((n-e)/2);switch(r){case"XYX":i.set(o*f,l*u,l*h,o*c);break;case"YZY":i.set(l*h,o*f,l*u,o*c);break;case"ZXZ":i.set(l*u,l*h,o*f,o*c);break;case"XZX":i.set(o*f,l*d,l*p,o*c);break;case"YXY":i.set(l*p,o*f,l*d,o*c);break;case"ZYZ":i.set(l*d,l*p,o*f,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function mf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ed(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=mf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Cd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=mf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Xt={DEG2RAD:Za,RAD2DEG:Yr,generateUUID:Ni,clamp:at,euclideanModulo:Ad,mapLinear:n0,inverseLerp:i0,lerp:Ja,damp:r0,pingpong:s0,smoothstep:a0,smootherstep:o0,randInt:l0,randFloat:c0,randFloatSpread:f0,seededRandom:u0,degToRad:d0,radToDeg:h0,isPowerOfTwo:p0,ceilPowerOfTwo:m0,floorPowerOfTwo:ko,setQuaternionFromProperEuler:g0,normalize:Cd,denormalize:Ed},De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],f=n[r+2],u=n[r+3],h=s[a+0],p=s[a+1],d=s[a+2],v=s[a+3];if(u!==v||l!==h||c!==p||f!==d){let g=l*h+c*p+f*d+u*v;g<0&&(h=-h,p=-p,d=-d,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),T=Math.sin(_);m=Math.sin(m*_)/T,o=Math.sin(o*_)/T,l=l*m+h*o,c=c*m+p*o,f=f*m+d*o,u=u*m+v*o}else{l=l*m+h*o,c=c*m+p*o,f=f*m+d*o,u=u*m+v*o;let _=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=_,c*=_,f*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],f=n[r+3],u=s[a],h=s[a+1],p=s[a+2],d=s[a+3];return e[t]=o*d+f*u+l*p-c*h,e[t+1]=l*d+f*h+c*u-o*p,e[t+2]=c*d+f*p+o*h-l*u,e[t+3]=f*d-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(r/2),u=o(s/2),h=l(n/2),p=l(r/2),d=l(s/2);switch(a){case"XYZ":this._x=h*f*u+c*p*d,this._y=c*p*u-h*f*d,this._z=c*f*d+h*p*u,this._w=c*f*u-h*p*d;break;case"YXZ":this._x=h*f*u+c*p*d,this._y=c*p*u-h*f*d,this._z=c*f*d-h*p*u,this._w=c*f*u+h*p*d;break;case"ZXY":this._x=h*f*u-c*p*d,this._y=c*p*u+h*f*d,this._z=c*f*d+h*p*u,this._w=c*f*u-h*p*d;break;case"ZYX":this._x=h*f*u-c*p*d,this._y=c*p*u+h*f*d,this._z=c*f*d-h*p*u,this._w=c*f*u+h*p*d;break;case"YZX":this._x=h*f*u+c*p*d,this._y=c*p*u+h*f*d,this._z=c*f*d-h*p*u,this._w=c*f*u-h*p*d;break;case"XZY":this._x=h*f*u-c*p*d,this._y=c*p*u-h*f*d,this._z=c*f*d+h*p*u,this._w=c*f*u+h*p*d;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=n+o+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-n*c,this._z=s*f+a*c+n*l-r*o,this._w=a*f-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),f=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*f,this.y=n+l*f+o*c-s*u,this.z=r+l*u+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pu.copy(this).projectOnVector(e),this.sub(pu)}reflect(e){return this.sub(pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pu=new H,Rp=new qt,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],p=n[5],d=n[8],v=r[0],g=r[3],m=r[6],_=r[1],T=r[4],S=r[7],w=r[2],y=r[5],x=r[8];return s[0]=a*v+o*_+l*w,s[3]=a*g+o*T+l*y,s[6]=a*m+o*S+l*x,s[1]=c*v+f*_+u*w,s[4]=c*g+f*T+u*y,s[7]=c*m+f*S+u*x,s[2]=h*v+p*_+d*w,s[5]=h*g+p*T+d*y,s[8]=h*m+p*S+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*s*f+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,h=o*l-f*s,p=c*s-a*l,d=t*u+n*h+r*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=u*v,e[1]=(r*c-f*n)*v,e[2]=(o*n-r*a)*v,e[3]=h*v,e[4]=(f*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mu.makeScale(e,t)),this}rotate(e){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mu.makeRotation(-e)),this}translate(e,t){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mu=new nt,Pp=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lp=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x0(){let i={enabled:!0,workingColorSpace:En,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Mt&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(r.r=Vs(r.r),r.g=Vs(r.g),r.b=Vs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===rr?to:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[En]:{primaries:e,whitePoint:n,transfer:to,toXYZ:Pp,fromXYZ:Lp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Pp,fromXYZ:Lp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),i}var ct=x0();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,oc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Xs("canvas")),Ts.width=e.width,Ts.height=e.height;let r=Ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=$i(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_0=0,$s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(gu(r[a].image)):s.push(gu(r[a]))}else s=gu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function gu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var v0=0,xu=new H,Gt=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,r=Kn,s=jt,a=jn,o=Qn,l=Ln,c=i.DEFAULT_ANISOTROPY,f=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Ni(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xu).x}get height(){return this.source.getSize(xu).y}get depth(){return this.source.getSize(xu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kn:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Ai:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kn:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Ai:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=hd;Gt.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],p=l[5],d=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(d-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(p+1)/2,w=(m+1)/2,y=(f+h)/4,x=(u+v)/4,M=(d+g)/4;return T>S&&T>w?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=y/n,s=x/n):S>w?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=y/r,s=M/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=x/s,r=M/s),this.set(n,r,s,t),this}let _=Math.sqrt((g-d)*(g-d)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(u-v)/_,this.z=(h-f)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Gt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends lc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},io=class extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,l,c,f,u,h,p,d,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,f,u,h,p,d,v,g)}set(e,t,n,r,s,a,o,l,c,f,u,h,p,d,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=h,m[3]=p,m[7]=d,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/As.setFromMatrixColumn(e,0).length(),s=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=a*f,p=a*u,d=o*f,v=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=d+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,p=l*u,d=c*f,v=c*u;t[0]=h+v*o,t[4]=d*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=p*o-d,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,p=l*u,d=c*f,v=c*u;t[0]=h-v*o,t[4]=-a*u,t[8]=d+p*o,t[1]=p+d*o,t[5]=a*f,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,p=a*u,d=o*f,v=o*u;t[0]=l*f,t[4]=d*c-p,t[8]=h*c+v,t[1]=l*u,t[5]=v*c+h,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*f,t[4]=v-h*u,t[8]=d*u+p,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*u+d,t[10]=h-v*u}else if(e.order==="XZY"){let h=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+v,t[5]=a*f,t[9]=p*u-d,t[2]=d*u-p,t[6]=o*f,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y0,e,S0)}lookAt(e,t,n){let r=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),ur.crossVectors(n,On),ur.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ur.crossVectors(n,On)),ur.normalize(),vl.crossVectors(On,ur),r[0]=ur.x,r[4]=vl.x,r[8]=On.x,r[1]=ur.y,r[5]=vl.y,r[9]=On.y,r[2]=ur.z,r[6]=vl.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],p=n[13],d=n[2],v=n[6],g=n[10],m=n[14],_=n[3],T=n[7],S=n[11],w=n[15],y=r[0],x=r[4],M=r[8],F=r[12],C=r[1],I=r[5],U=r[9],b=r[13],R=r[2],E=r[6],D=r[10],O=r[14],G=r[3],B=r[7],L=r[11],q=r[15];return s[0]=a*y+o*C+l*R+c*G,s[4]=a*x+o*I+l*E+c*B,s[8]=a*M+o*U+l*D+c*L,s[12]=a*F+o*b+l*O+c*q,s[1]=f*y+u*C+h*R+p*G,s[5]=f*x+u*I+h*E+p*B,s[9]=f*M+u*U+h*D+p*L,s[13]=f*F+u*b+h*O+p*q,s[2]=d*y+v*C+g*R+m*G,s[6]=d*x+v*I+g*E+m*B,s[10]=d*M+v*U+g*D+m*L,s[14]=d*F+v*b+g*O+m*q,s[3]=_*y+T*C+S*R+w*G,s[7]=_*x+T*I+S*E+w*B,s[11]=_*M+T*U+S*D+w*L,s[15]=_*F+T*b+S*O+w*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],p=e[14],d=e[3],v=e[7],g=e[11],m=e[15],_=l*p-c*h,T=o*p-c*u,S=o*h-l*u,w=a*p-c*f,y=a*h-l*f,x=a*u-o*f;return t*(v*_-g*T+m*S)-n*(d*_-g*w+m*y)+r*(d*T-v*w+m*x)-s*(d*S-v*y+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-n*(s*f-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],p=e[11],d=e[12],v=e[13],g=e[14],m=e[15],_=t*o-n*a,T=t*l-r*a,S=t*c-s*a,w=n*l-r*o,y=n*c-s*o,x=r*c-s*l,M=f*v-u*d,F=f*g-h*d,C=f*m-p*d,I=u*g-h*v,U=u*m-p*v,b=h*m-p*g,R=_*b-T*U+S*I+w*C-y*F+x*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/R;return e[0]=(o*b-l*U+c*I)*E,e[1]=(r*U-n*b-s*I)*E,e[2]=(v*x-g*y+m*w)*E,e[3]=(h*y-u*x-p*w)*E,e[4]=(l*C-a*b-c*F)*E,e[5]=(t*b-r*C+s*F)*E,e[6]=(g*S-d*x-m*T)*E,e[7]=(f*x-h*S+p*T)*E,e[8]=(a*U-o*C+c*M)*E,e[9]=(n*C-t*U-s*M)*E,e[10]=(d*y-v*S+m*_)*E,e[11]=(u*S-f*y-p*_)*E,e[12]=(o*F-a*I-l*M)*E,e[13]=(t*I-n*F+r*M)*E,e[14]=(v*T-d*w-g*_)*E,e[15]=(f*w-u*T+h*_)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+n,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,u=o+o,h=s*c,p=s*f,d=s*u,v=a*f,g=a*u,m=o*u,_=l*c,T=l*f,S=l*u,w=n.x,y=n.y,x=n.z;return r[0]=(1-(v+m))*w,r[1]=(p+S)*w,r[2]=(d-T)*w,r[3]=0,r[4]=(p-S)*y,r[5]=(1-(h+m))*y,r[6]=(g+_)*y,r[7]=0,r[8]=(d+T)*x,r[9]=(g-_)*x,r[10]=(1-(h+v))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=As.set(r[0],r[1],r[2]).length(),o=As.set(r[4],r[5],r[6]).length(),l=As.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ci.copy(this);let c=1/a,f=1/o,u=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=f,ci.elements[5]*=f,ci.elements[6]*=f,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,t.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Zn,l=!1){let c=this.elements,f=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r),d,v;if(l)d=s/(a-s),v=a*s/(a-s);else if(o===Zn)d=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===qs)d=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Zn,l=!1){let c=this.elements,f=2/(t-e),u=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r),d,v;if(l)d=1/(a-s),v=a/(a-s);else if(o===Zn)d=-2/(a-s),v=-(a+s)/(a-s);else if(o===qs)d=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},As=new H,ci=new tt,y0=new H(0,0,0),S0=new H(1,1,1),ur=new H,vl=new H,On=new H,Ip=new tt,Dp=new qt,Hn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],u=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ip.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ip,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dp.setFromEuler(this),this.setFromQuaternion(Dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M0=0,Np=new H,Es=new qt,Gi=new tt,yl=new H,Oa=new H,b0=new H,w0=new qt,Up=new H(1,0,0),Fp=new H(0,1,0),Op=new H(0,0,1),Bp={type:"added"},T0={type:"removed"},Cs={type:"childadded",child:null},_u={type:"childremoved",child:null},vu=!0,yu=!0,wt=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Hn,n=new qt,r=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tt},normalMatrix:{value:new nt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=vu,this.matrixWorldAutoUpdate=yu,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Up,e)}rotateY(e){return this.rotateOnAxis(Fp,e)}rotateZ(e){return this.rotateOnAxis(Op,e)}translateOnAxis(e,t){return Np.copy(e).applyQuaternion(this.quaternion),this.position.add(Np.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Up,e)}translateY(e){return this.translateOnAxis(Fp,e)}translateZ(e){return this.translateOnAxis(Op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yl.copy(e):yl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Oa,yl,this.up):Gi.lookAt(yl,Oa,this.up),this.quaternion.setFromRotationMatrix(Gi),r&&(Gi.extractRotation(r.matrixWorld),Es.setFromRotationMatrix(Gi),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bp),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T0),_u.child=e,this.dispatchEvent(_u),_u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bp),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,e,b0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,w0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),d=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=r,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yu=e}};wt.DEFAULT_UP=new H(0,1,0);var fn=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},A0={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&h>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},og={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Br={h:0,s:0,l:0};function Su(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ct.workingColorSpace){if(e=Ad(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Su(a,s,e+1/3),this.g=Su(a,s,e),this.b=Su(a,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=og[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return ct.workingToColorSpace(_n.copy(this),e),Math.round(at(_n.r*255,0,255))*65536+Math.round(at(_n.g*255,0,255))*256+Math.round(at(_n.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,s=_n.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=gt){ct.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Br),fi.s===0&&(fi.h=Br.h),Br.s===0&&(Br.h=fi.h);let n=Ja(fi.h,Br.h,t),r=Ja(fi.s,Br.s,t),s=Ja(fi.l,Br.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Be;Be.NAMES=og;var so=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $r=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new H,Vi=new H,Mu=new H,Wi=new H,Rs=new H,Ps=new H,kp=new H,bu=new H,wu=new H,Tu=new H,Au=new pt,Eu=new pt,Cu=new pt,Zs=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ui.subVectors(e,t),r.cross(ui);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ui.subVectors(r,t),Vi.subVectors(n,t),Mu.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Vi),l=ui.dot(Mu),c=Vi.dot(Vi),f=Vi.dot(Mu),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,p=(c*l-o*f)*h,d=(a*f-o*l)*h;return s.set(1-p-d,d,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Au.setScalar(0),Eu.setScalar(0),Cu.setScalar(0),Au.fromBufferAttribute(e,t),Eu.fromBufferAttribute(e,n),Cu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Au,s.x),a.addScaledVector(Eu,s.y),a.addScaledVector(Cu,s.z),a}static isFrontFacing(e,t,n,r){return ui.subVectors(n,t),Vi.subVectors(e,t),ui.cross(Vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),ui.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Rs.subVectors(r,n),Ps.subVectors(s,n),bu.subVectors(e,n);let l=Rs.dot(bu),c=Ps.dot(bu);if(l<=0&&c<=0)return t.copy(n);wu.subVectors(e,r);let f=Rs.dot(wu),u=Ps.dot(wu);if(f>=0&&u<=f)return t.copy(r);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(n).addScaledVector(Rs,a);Tu.subVectors(e,s);let p=Rs.dot(Tu),d=Ps.dot(Tu);if(d>=0&&p<=d)return t.copy(s);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(Ps,o);let g=f*d-p*u;if(g<=0&&u-f>=0&&p-d>=0)return kp.subVectors(s,r),o=(u-f)/(u-f+(p-d)),t.copy(r).addScaledVector(kp,o);let m=1/(g+v+h);return a=v*m,o=h*m,t.copy(n).addScaledVector(Rs,a).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,di):di.fromBufferAttribute(s,a),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sl.copy(n.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ba),Ml.subVectors(this.max,Ba),Ls.subVectors(e.a,Ba),Is.subVectors(e.b,Ba),Ds.subVectors(e.c,Ba),!Ru(E0,Ls,Is,Ds,Ml)))return!1;dr.subVectors(Is,Ls),hr.subVectors(Ds,Is),kr.subVectors(Ls,Ds);let t=[0,-dr.z,dr.y,0,-hr.z,hr.y,0,-kr.z,kr.y,dr.z,0,-dr.x,hr.z,0,-hr.x,kr.z,0,-kr.x,-dr.y,dr.x,0,-hr.y,hr.x,0,-kr.y,kr.x,0];return Ru(t,Ls,Is,Ds,Ml)?(bl.crossVectors(dr,hr),t=[bl.x,bl.y,bl.z],Ru(t,Ls,Is,Ds,Ml)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new H,new H,new H,new H,new H,new H,new H,new H],di=new H,Sl=new Gn,Ls=new H,Is=new H,Ds=new H,dr=new H,hr=new H,kr=new H,Ba=new H,Ml=new H,bl=new H,zr=new H,E0=[1,0,0,0,1,0,0,0,1];function Ru(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){zr.fromArray(i,s);let o=r.x*Math.abs(zr.x)+r.y*Math.abs(zr.y)+r.z*Math.abs(zr.z),l=e.dot(zr),c=t.dot(zr),f=n.dot(zr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var en=new H,wl=new De,C0=0,Ot=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wd,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?mf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wl.fromBufferAttribute(this,t),wl.applyMatrix3(e),this.setXY(t,wl.x,wl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ed(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cd(e,this.array)}};var Js=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var js=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},R0=new Gn,ka=new H,Pu=new H,Rn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):R0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);let t=ka.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ka,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(Pu)),this.expandByPoint(ka.copy(e.center).sub(Pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},P0=0,$n=new tt,Lu=new wt,Ns=new H,Bn=new Gn,za=new Gn,bi=new H,Tl=new H,Al=new H,Tt=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qx(e)?js:Js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return Lu.lookAt(e),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Tl.addVectors(this.boundingBox.min,Bn.min),Al.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Tl),this.boundingBox.expandByPoint(Al)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];za.setFromBufferAttribute(o),this.morphTargetsRelative?(Tl.addVectors(Bn.min,za.min),Al.addVectors(Bn.max,za.max),Bn.expandByPoint(Tl),Bn.expandByPoint(Al)):(Bn.expandByPoint(za.min),Bn.expandByPoint(za.max))}Bn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)bi.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(bi));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)bi.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(e,c),bi.add(Ns)),r=Math.max(r,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new H,l[F]=new H;let f=new H,u=new H,h=new H,p=new De,d=new De,v=new De,g=new H,m=new H;function _(F,C,I){c[F]=c[C]=c[I]=1,f.fromBufferAttribute(n,F),u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,I),p.fromBufferAttribute(s,F),d.fromBufferAttribute(s,C),v.fromBufferAttribute(s,I),u.sub(f),h.sub(f),d.sub(p),v.sub(p);let U=1/(d.x*v.y-v.x*d.y);isFinite(U)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(U),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(U),o[F].add(g),o[C].add(g),o[I].add(g),l[F].add(m),l[C].add(m),l[I].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let F=0,C=T.length;F<C;++F){let I=T[F],U=I.start,b=I.count;for(let R=U,E=Math.min(e.count,U+b);R<E;R+=3)_(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let S=new H,w=new H,y=new H,x=new H;function M(F){y.fromBufferAttribute(r,F),x.copy(y);let C=o[F];S.copy(C),S.sub(y.multiplyScalar(y.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),w.crossVectors(x,C);let U=w.dot(l[F])<0?-1:1;a.setXYZW(F,S.x,S.y,S.z,U)}for(let F=0,C=n.count;F<C;++F)c[F]&&M(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let r=new H,s=new H,a=new H,o=new H,l=new H,c=new H,f=new H,u=new H;if(e)for(let h=0,p=e.count;h<p;h+=3){let d=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,d),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bi.fromBufferAttribute(e,t),bi.normalize(),e.setXYZ(t,bi.x,bi.y,bi.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),p=0,d=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*f;for(let m=0;m<f;m++)h[d++]=c[p++]}return new Ot(h,f,u)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let p=c[u];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],u=s[c];for(let h=0,p=u.length;h<p;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wd,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var An=new H,gr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?mf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ed(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cd(e,this.data.array)}},Iu=new H,L0=new H,I0=new nt,hi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Iu.subVectors(n,t).cross(L0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Iu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||I0.getNormalMatrix(e),r=this.coplanarPoint(Iu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},D0=0,hn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=la,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rd,this.blendDst=sd,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ql,this.stencilZFail=Ql,this.stencilZPass=Ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new hi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qs=class extends hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Us,Ha=new H,Fs=new H,Os=new H,Bs=new De,Ga=new De,lg=new tt,El=new H,Va=new H,Cl=new H,Hp=new De,Du=new De,Gp=new De,ao=class extends wt{constructor(e=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kr(t,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new gr(n,3,0,!1)),Us.setAttribute("uv",new gr(n,2,3,!1))}this.geometry=Us,this.material=e,this.center=new De(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),lg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-Os.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;Rl(El.set(-.5,-.5,0),Os,a,Fs,r,s),Rl(Va.set(.5,-.5,0),Os,a,Fs,r,s),Rl(Cl.set(.5,.5,0),Os,a,Fs,r,s),Hp.set(0,0),Du.set(1,0),Gp.set(1,1);let o=e.ray.intersectTriangle(El,Va,Cl,!1,Ha);if(o===null&&(Rl(Va.set(-.5,.5,0),Os,a,Fs,r,s),Du.set(0,1),o=e.ray.intersectTriangle(El,Cl,Va,!1,Ha),o===null))return;let l=e.ray.origin.distanceTo(Ha);l<e.near||l>e.far||t.push({distance:l,point:Ha.clone(),uv:Zs.getInterpolation(Ha,El,Va,Cl,Hp,Du,Gp,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Rl(i,e,t,n,r,s){Bs.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ga.x=s*Bs.x-r*Bs.y,Ga.y=r*Bs.x+s*Bs.y):Ga.copy(Bs),i.copy(e),i.x+=Ga.x,i.y+=Ga.y,i.applyMatrix4(lg)}var Xi=new H,Nu=new H,Pl=new H,Ll=new H,Zr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Nu.copy(e).add(t).multiplyScalar(.5),Pl.copy(t).sub(e).normalize(),Ll.copy(this.origin).sub(Nu);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Pl),o=Ll.dot(this.direction),l=-Ll.dot(Pl),c=Ll.lengthSq(),f=Math.abs(1-a*a),u,h,p,d;if(f>0)if(u=a*l-o,h=a*o-l,d=s*f,u>=0)if(h>=-d)if(h<=d){let v=1/f;u*=v,h*=v,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-d?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c):h<=d?(u=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Nu).addScaledVector(Pl,h),p}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),r=Xi.dot(Xi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),f>=0?(s=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=e.x-a.x,h=e.y-a.y,p=e.z-a.z,d=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,T=n.z-a.z,S=Math.abs(l),w=Math.abs(c),y=Math.abs(f),x,M,F,C,I,U,b,R,E,D,O,G;if(S>=w&&S>=y?(F=l,U=u,E=d,G=m,l>=0?(x=c,M=f,C=h,I=p,b=v,R=g,D=_,O=T):(x=f,M=c,C=p,I=h,b=g,R=v,D=T,O=_)):w>=y?(F=c,U=h,E=v,G=_,c>=0?(x=f,M=l,C=p,I=u,b=g,R=d,D=T,O=m):(x=l,M=f,C=u,I=p,b=d,R=g,D=m,O=T)):(F=f,U=p,E=g,G=T,f>=0?(x=l,M=c,C=u,I=h,b=d,R=v,D=m,O=_):(x=c,M=l,C=h,I=u,b=v,R=d,D=_,O=m)),F===0)return null;let B=x/F,L=M/F,q=1/F,Y=C-B*U,oe=I-L*U,Z=b-B*E,re=R-L*E,ce=D-B*G,K=O-L*G,V=ce*re-K*Z,$=Y*K-oe*ce,te=Z*oe-re*Y;if(r){if(V<0||$<0||te<0)return null}else if((V<0||$<0||te<0)&&(V>0||$>0||te>0))return null;let Q=V+$+te;if(Q===0)return null;let J=q*(V*U+$*E+te*G);return(Q>0?J<0:J>0)?null:this.at(J/Q,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vp=new tt,Hr=new Zr,Il=new Rn,Wp=new H,Dl=new H,Nl=new H,Ul=new H,qp=new H,Xp=new H,Yp=new H,Fl=new De,Ol=new De,Bl=new De,Uu=new pt,kl=new pt,$p=new H,zl=new H,dt=class extends wt{constructor(e=new Tt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){kl.setScalar(0);for(let c=0,f=a.length;c<f;c++){let u=l[c];u!==0&&(Uu.fromBufferAttribute(a[c],t),o?kl.addScaledVector(Uu,u):kl.addScaledVector(Uu.sub(n),u))}n.add(kl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(s),Hr.copy(e.ray).recast(e.near),!(Il.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(Il,Wp)===null||Hr.origin.distanceToSquared(Wp)>(e.far-e.near)**2))&&(Vp.copy(s).invert(),Hr.copy(e.ray).applyMatrix4(Vp),!(n.boundingBox!==null&&Hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,v=h.length;d<v;d++){let g=h[d],m=a[g.materialIndex],_=Math.max(g.start,p.start),T=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let S=_,w=T;S<w;S+=3){let y=o.getX(S),x=o.getX(S+1),M=o.getX(S+2);r=Hl(this,m,e,n,c,f,u,y,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let d=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=d,m=v;g<m;g+=3){let _=o.getX(g),T=o.getX(g+1),S=o.getX(g+2);r=Hl(this,a,e,n,c,f,u,_,T,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,v=h.length;d<v;d++){let g=h[d],m=a[g.materialIndex],_=Math.max(g.start,p.start),T=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=_,w=T;S<w;S+=3){let y=S,x=S+1,M=S+2;r=Hl(this,m,e,n,c,f,u,y,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=d,m=v;g<m;g+=3){let _=g,T=g+1,S=g+2;r=Hl(this,a,e,n,c,f,u,_,T,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function N0(i,e,t,n,r,s,a,o){let l;if(e.side===an?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Li,o),l===null)return null;zl.copy(o),zl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zl);return c<t.near||c>t.far?null:{distance:c,point:zl.clone(),object:i}}function Hl(i,e,t,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,Dl),i.getVertexAttribute("position",l,Nl),i.getVertexAttribute("position",c,Ul);let f=N0(i,e,t,n,Dl,Nl,Ul,$p);if(f){let u=new H;Zs.getBarycoord($p,Dl,Nl,Ul,u),r&&(i.getVertexAttribute("uv",o,Fl),i.getVertexAttribute("uv",l,Ol),i.getVertexAttribute("uv",c,Bl),f.uv=new De().addScaledVector(Fl,u.x).addScaledVector(Ol,u.y).addScaledVector(Bl,u.z)),s&&(i.getVertexAttribute("uv1",o,Fl),i.getVertexAttribute("uv1",l,Ol),i.getVertexAttribute("uv1",c,Bl),f.uv1=new De().addScaledVector(Fl,u.x).addScaledVector(Ol,u.y).addScaledVector(Bl,u.z)),a&&(i.getVertexAttribute("normal",o,qp),i.getVertexAttribute("normal",l,Xp),i.getVertexAttribute("normal",c,Yp),f.normal=new H().addScaledVector(qp,u.x).addScaledVector(Xp,u.y).addScaledVector(Yp,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new H,materialIndex:0};Zs.getNormal(Dl,Nl,Ul,h.normal),f.face=h,f.barycoord=u}return f}var Wa=new pt,Kp=new pt,Zp=new pt,Jp=new pt,qa=new pt,Gl=new H,Fu=new Rn,jp=new tt,Ou=new Zr,oo=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wu,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gl),this.boundingBox.expandByPoint(Gl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gl),this.boundingSphere.expandByPoint(Gl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fu.copy(this.boundingSphere),Fu.applyMatrix4(r),e.ray.intersectsSphere(Fu)!==!1&&(jp.copy(r).invert(),Ou.copy(e.ray).applyMatrix4(jp),!(this.boundingBox!==null&&Ou.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ou)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(qa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,qa),n.x=qa.x,n.y=qa.y,n.z=qa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ye("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Kp.fromBufferAttribute(r.attributes.skinIndex,e),Zp.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Wa.copy(t),t.set(0,0,0,0)):(Wa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Wa.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Zp.getComponent(s);if(a!==0){let o=Kp.getComponent(s);Jp.copy(Wa).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Jp,a)}}return t.isVector4&&(t.w=Wa.w),t.applyMatrix4(this.bindMatrixInverse)}},ea=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},xr=class extends Gt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Nt,f=Nt,u,h){super(null,a,o,l,c,f,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qp=new tt,U0=new tt,lo=class i{constructor(e=[],t=[]){this.uuid=Ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ye("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:U0;Qp.multiplyMatrices(o,t[s]),Qp.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new xr(t,e,e,Qn,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(Ye("Skeleton: No bone found with UUID:",s),a=new ea),this.bones.push(a),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Ki=class extends Ot{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ks=new tt,em=new tt,Vl=[],tm=new Gn,F0=new tt,Xa=new dt,Ya=new Rn,mi=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,F0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),tm.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(tm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),Ya.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Xa.geometry=this.geometry,Xa.material=this.material,Xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(n),e.ray.intersectsSphere(Ya)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ks),em.multiplyMatrices(n,ks),Xa.matrixWorld=em,Xa.raycast(e,Vl);for(let a=0,o=Vl.length;a<o;a++){let l=Vl[a];l.instanceId=s,l.object=this,t.push(l)}Vl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xr(new Float32Array(r*this.count),r,this.count,ua,yn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gr=new Rn,O0=new De(.5,.5),Wl=new H,_r=class{constructor(e=new hi,t=new hi,n=new hi,r=new hi,s=new hi,a=new hi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],u=s[5],h=s[6],p=s[7],d=s[8],v=s[9],g=s[10],m=s[11],_=s[12],T=s[13],S=s[14],w=s[15];if(r[0].setComponents(c-a,p-f,m-d,w-_).normalize(),r[1].setComponents(c+a,p+f,m+d,w+_).normalize(),r[2].setComponents(c+o,p+u,m+v,w+T).normalize(),r[3].setComponents(c-o,p-u,m-v,w-T).normalize(),n)r[4].setComponents(l,h,g,S).normalize(),r[5].setComponents(c-l,p-h,m-g,w-S).normalize();else if(r[4].setComponents(c-l,p-h,m-g,w-S).normalize(),t===Zn)r[5].setComponents(c+l,p+h,m+g,w+S).normalize();else if(t===qs)r[5].setComponents(l,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=O0.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Wl.x=r.normal.x>0?e.max.x:e.min.x,Wl.y=r.normal.y>0?e.max.y:e.min.y,Wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nm=new tt,fc=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];nm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new _r),n[r].setFromProjectionMatrix(nm,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _r),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var vr=class extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uc=new H,dc=new H,im=new tt,$a=new Zr,ql=new Rn,Bu=new H,rm=new H,Jr=class extends wt{constructor(e=new Tt,t=new vr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)uc.fromBufferAttribute(t,r-1),dc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=uc.distanceTo(dc);e.setAttribute("lineDistance",new _t(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ql.copy(n.boundingSphere),ql.applyMatrix4(r),ql.radius+=s,e.ray.intersectsSphere(ql)===!1)return;im.copy(r).invert(),$a.copy(e.ray).applyMatrix4(im);let o=s/r.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let v=p,g=d-1;v<g;v+=c){let m=f.getX(v),_=f.getX(v+1),T=Xl(this,e,$a,l,m,_,v);T&&t.push(T)}if(this.isLineLoop){let v=f.getX(d-1),g=f.getX(p),m=Xl(this,e,$a,l,v,g,d-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let v=p,g=d-1;v<g;v+=c){let m=Xl(this,e,$a,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Xl(this,e,$a,l,d-1,p,d-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Xl(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(uc.fromBufferAttribute(o,r),dc.fromBufferAttribute(o,s),t.distanceSqToSegment(uc,dc,Bu,rm)>n)return;Bu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bu);if(!(c<e.near||c>e.far))return{distance:c,point:rm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var sm=new H,am=new H,jr=class extends Jr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)sm.fromBufferAttribute(t,r),am.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+sm.distanceTo(am);e.setAttribute("lineDistance",new _t(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},co=class extends Jr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ta=class extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},om=new tt,Xu=new Zr,Yl=new Rn,$l=new H,fo=class extends wt{constructor(e=new Tt,t=new ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(r),Yl.radius+=s,e.ray.intersectsSphere(Yl)===!1)return;om.copy(r).invert(),Xu.copy(e.ray).applyMatrix4(om);let o=s/r.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=h,v=p;d<v;d++){let g=c.getX(d);$l.fromBufferAttribute(u,g),lm($l,g,l,r,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let d=h,v=p;d<v;d++)$l.fromBufferAttribute(u,d),lm($l,d,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function lm(i,e,t,n,r,s,a){let o=Xu.distanceSqToPoint(i);if(o<t){let l=new H;Xu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var uo=class extends Gt{constructor(e=[],t=ir,n,r,s,a,o,l,c,f){super(e,t,n,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rn=class extends Gt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Gt{constructor(e,t,n=gi,r,s,a,o=Nt,l=Nt,c,f=Ei,u=1){if(f!==Ei&&f!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,s,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ho=class extends Zi{constructor(e,t=gi,n=ir,r,s,a=Nt,o=Nt,l,c=Ei){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},po=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vn=class i extends Tt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,p=0;d("z","y","x",-1,-1,n,t,e,a,s,0),d("z","y","x",1,-1,n,t,-e,a,s,1),d("x","z","y",1,1,e,n,t,r,a,2),d("x","z","y",1,-1,e,n,-t,r,a,3),d("x","y","z",1,-1,e,t,n,r,s,4),d("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(u,2));function d(v,g,m,_,T,S,w,y,x,M,F){let C=S/x,I=w/M,U=S/2,b=w/2,R=y/2,E=x+1,D=M+1,O=0,G=0,B=new H;for(let L=0;L<D;L++){let q=L*I-b;for(let Y=0;Y<E;Y++){let oe=Y*C-U;B[v]=oe*_,B[g]=q*T,B[m]=R,c.push(B.x,B.y,B.z),B[v]=0,B[g]=0,B[m]=y>0?1:-1,f.push(B.x,B.y,B.z),u.push(Y/x),u.push(1-L/M),O+=1}}for(let L=0;L<M;L++)for(let q=0;q<x;q++){let Y=h+q+E*L,oe=h+q+E*(L+1),Z=h+(q+1)+E*(L+1),re=h+(q+1)+E*L;l.push(Y,oe,re),l.push(oe,Z,re),G+=6}o.addGroup(p,G,F),p+=G,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var un=class i extends Tt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let f=[],u=[],h=[],p=[],d=0,v=[],g=n/2,m=0;_(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(p,2));function _(){let S=new H,w=new H,y=0,x=(t-e)/n;for(let M=0;M<=s;M++){let F=[],C=M/s,I=C*(t-e)+e;for(let U=0;U<=r;U++){let b=U/r,R=b*l+o,E=Math.sin(R),D=Math.cos(R);w.x=I*E,w.y=-C*n+g,w.z=I*D,u.push(w.x,w.y,w.z),S.set(E,x,D).normalize(),h.push(S.x,S.y,S.z),p.push(b,1-C),F.push(d++)}v.push(F)}for(let M=0;M<r;M++)for(let F=0;F<s;F++){let C=v[F][M],I=v[F+1][M],U=v[F+1][M+1],b=v[F][M+1];(e>0||F!==0)&&(f.push(C,I,b),y+=3),(t>0||F!==s-1)&&(f.push(I,U,b),y+=3)}c.addGroup(m,y,0),m+=y}function T(S){let w=d,y=new De,x=new H,M=0,F=S===!0?e:t,C=S===!0?1:-1;for(let U=1;U<=r;U++)u.push(0,g*C,0),h.push(0,C,0),p.push(.5,.5),d++;let I=d;for(let U=0;U<=r;U++){let R=U/r*l+o,E=Math.cos(R),D=Math.sin(R);x.x=F*D,x.y=g*C,x.z=F*E,u.push(x.x,x.y,x.z),h.push(0,C,0),y.x=E*.5+.5,y.y=D*.5*C+.5,p.push(y.x,y.y),d++}for(let U=0;U<r;U++){let b=w+U,R=I+U;S===!0?f.push(R,R+1,b):f.push(R+1,R,b),M+=3}c.addGroup(m,M,S===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mo=class i extends un{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let f=n[r],h=n[r+1]-f,p=(a-f)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new De:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],s=[],a=[],o=new H,l=new tt;for(let p=0;p<=e;p++){let d=p/e;r[p]=this.getTangentAt(d,new H)}s[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(at(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(at(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let d=1;d<=e;d++)s[d].applyMatrix4(l.makeRotationAxis(r[d],p*d)),a[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},go=class extends Vn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new De){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*f-p*u+this.aX,c=h*u+p*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hc=class extends go{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rd(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,f,u){let h=(a-s)/c-(o-s)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+u)+(l-o)/u;h*=f,p*=f,r(a,o,h,p)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var cm=new H,fm=new H,ku=new Rd,zu=new Rd,Hu=new Rd,yr=class extends Vn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,f;this.closed||o>0?c=r[(o-1)%s]:(fm.subVectors(r[0],r[1]).add(r[0]),c=fm);let u=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(cm.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=cm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(f),p);v<1e-4&&(v=1),d<1e-4&&(d=v),g<1e-4&&(g=v),ku.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,d,v,g),zu.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,d,v,g),Hu.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,d,v,g)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),zu.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),Hu.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return n.set(ku.calc(l),zu.calc(l),Hu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function um(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function B0(i,e){let t=1-i;return t*t*e}function k0(i,e){return 2*(1-i)*i*e}function z0(i,e){return i*i*e}function ja(i,e,t,n){return B0(i,e)+k0(i,t)+z0(i,n)}function H0(i,e){let t=1-i;return t*t*t*e}function G0(i,e){let t=1-i;return 3*t*t*i*e}function V0(i,e){return 3*(1-i)*i*i*e}function W0(i,e){return i*i*i*e}function Qa(i,e,t,n,r){return H0(i,e)+G0(i,t)+V0(i,n)+W0(i,r)}var pc=class extends Vn{constructor(e=new De,t=new De,n=new De,r=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new De){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qa(e,r.x,s.x,a.x,o.x),Qa(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mc=class extends Vn{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qa(e,r.x,s.x,a.x,o.x),Qa(e,r.y,s.y,a.y,o.y),Qa(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gc=class extends Vn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Vn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xc=class extends Vn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ja(e,r.x,s.x,a.x),ja(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends Vn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ja(e,r.x,s.x,a.x),ja(e,r.y,s.y,a.y),ja(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],f=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(um(o,l.x,c.x,f.x,u.x),um(o,l.y,c.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new De().fromArray(r))}return this}},Yu=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:yr,CubicBezierCurve:pc,CubicBezierCurve3:mc,EllipseCurve:go,LineCurve:gc,LineCurve3:na,QuadraticBezierCurve:xc,QuadraticBezierCurve3:xo,SplineCurve:_c}),_o=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Yu[r.type]().fromJSON(r))}return this.cacheLengths=null,this}};var sn=class i extends Tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,f=l+1,u=e/o,h=t/l,p=[],d=[],v=[],g=[];for(let m=0;m<f;m++){let _=m*h-a;for(let T=0;T<c;T++){let S=T*u-s;d.push(S,-_,0),v.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let T=_+c*m,S=_+c*(m+1),w=_+1+c*(m+1),y=_+1+c*m;p.push(T,S,y),p.push(S,w,y)}this.setIndex(p),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Qr=class i extends Tt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],c=[],f=[],u=e,h=(t-e)/r,p=new H,d=new De;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){let m=s+g/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,f.push(d.x,d.y)}u+=h}for(let v=0;v<r;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,T=_,S=_+n+1,w=_+n+2,y=_+1;o.push(T,S,y),o.push(S,w,y)}}this.setIndex(o),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ji=class i extends Tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],u=new H,h=new H,p=[],d=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],T=m/n,S=a+T*o,w=e*Math.cos(S),y=Math.sqrt(e*e-w*w),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let F=M/t,C=r+F*s;u.x=-y*Math.cos(C),u.y=w,u.z=y*Math.sin(C),d.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),g.push(F+x,1-T),_.push(c++)}f.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let T=f[m][_+1],S=f[m][_],w=f[m+1][_],y=f[m+1][_+1];(m!==0||a>0)&&p.push(T,S,y),(m!==n-1||l<Math.PI)&&p.push(S,w,y)}this.setIndex(p),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vo=class i extends Tt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],f=[],u=[],h=new H,p=new H,d=new H;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=r;m++){let _=m/r*s;p.x=(e+t*Math.cos(g))*Math.cos(_),p.y=(e+t*Math.cos(g))*Math.sin(_),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(p,h).normalize(),f.push(d.x,d.y,d.z),u.push(m/r),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=r;g++){let m=(r+1)*v+g-1,_=(r+1)*(v-1)+g-1,T=(r+1)*(v-1)+g,S=(r+1)*v+g;l.push(m,_,S),l.push(_,T,S)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var es=class i extends Tt{constructor(e=new xo(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,l=new H,c=new De,f=new H,u=[],h=[],p=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(p,2));function v(){for(let T=0;T<t;T++)g(T);g(s===!1?t:0),_(),m()}function g(T){f=e.getPointAt(T/t,f);let S=a.normals[T],w=a.binormals[T];for(let y=0;y<=r;y++){let x=y/r*Math.PI*2,M=Math.sin(x),F=-Math.cos(x);l.x=F*S.x+M*w.x,l.y=F*S.y+M*w.y,l.z=F*S.z+M*w.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=t;T++)for(let S=1;S<=r;S++){let w=(r+1)*(T-1)+(S-1),y=(r+1)*T+(S-1),x=(r+1)*T+S,M=(r+1)*(T-1)+S;d.push(w,y,M),d.push(y,x,M)}}function _(){for(let T=0;T<=t;T++)for(let S=0;S<=r;S++)c.x=T/t,c.y=S/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(dm(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(dm(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let r in n)e[r]=n[r]}return e}function dm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function q0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var cg={clone:us,merge:Sn},X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(r.value);break;case"v2":this.uniforms[n].value=new De().fromArray(r.value);break;case"v3":this.uniforms[n].value=new H().fromArray(r.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vc=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bt=class extends hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},yo=class extends hn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Be(16777215),this.specular=new Be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var So=class extends hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yc=class extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Km,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function $0(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function hm(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function K0(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Ci=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mc=class extends Ci{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vr,endingEnd:Vr}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wr:s=e,o=2*t-n;break;case eo:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wr:a=e,l=2*n-t;break;case eo:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,d=(n-t)/(r-t),v=d*d,g=v*d,m=-h*g+2*h*v-h*d,_=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*d+1,T=(-1-p)*g+(1.5+p)*v+.5*d,S=p*g-p*v;for(let w=0;w!==o;++w)s[w]=m*a[f+w]+_*a[c+w]+T*a[l+w]+S*a[u+w];return s}},Mo=class extends Ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(r-t),u=1-f;for(let h=0;h!==o;++h)s[h]=a[c+h]*u+a[l+h]*f;return s}},bc=class extends Ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wc=class extends Ci{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let d=(n-t)/(r-t),v=1-d;for(let g=0;g!==o;++g)s[g]=a[c+g]*v+a[l+g]*d;return s}let h=o*2,p=e-1;for(let d=0;d!==o;++d){let v=a[c+d],g=a[l+d],m=p*h+d*2,_=u[m],T=u[m+1],S=e*h+d*2,w=f[S],y=f[S+1],x=J0(n,t,_,w,r);s[d]=fg(x,v,T,y,g)}return s}};function fg(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Z0(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function J0(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=fg(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Z0(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Pn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Ka(e.settings)&&(n.settings={inTangents:mr(e.settings.inTangents,Array),outTangents:mr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qr:t=this.InterpolantFactoryMethodDiscrete;break;case Xr:t=this.InterpolantFactoryMethodLinear;break;case jl:t=this.InterpolantFactoryMethodSmooth;break;case qu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return Xr;case this.InterpolantFactoryMethodSmooth:return jl;case this.InterpolantFactoryMethodBezier:return qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ka(this.settings)&&(pm(this.settings.inTangents,e),pm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ka(this.settings)&&(mm(this.settings.inTangents,e),mm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&t0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===jl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,h=u-n,p=u+n;for(let d=0;d!==n;++d){let v=t[u+d];if(v!==t[h+d]||v!==t[p+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ka(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function pm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Xr;var ji=class extends Pn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=qr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends Pn{constructor(e,t,n,r){super(e,t,n,r)}};bo.prototype.ValueTypeName="color";var Qi=class extends Pn{constructor(e,t,n,r){super(e,t,n,r)}};Qi.prototype.ValueTypeName="number";var Tc=class extends Ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let f=c+o;c!==f;c+=4)qt.slerpFlat(s,0,a,c-o,a,c,l);return s}},er=class extends Pn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends Pn{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=qr;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends Pn{constructor(e,t,n,r){super(e,t,n,r)}};Sr.prototype.ValueTypeName="vector";var ts=class{constructor(e="",t=-1,n=[],r=pf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Q0(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Pn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let f=$0(l);l=hm(l,1,f),c=hm(c,1,f),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Qi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],f=c.name.match(s);if(f&&f.length>1){let u=f[1],h=r[u];h||(r[u]=h=[]),h.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function j0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qi;case"vector":case"vector2":case"vector3":case"vector4":return Sr;case"color":return bo;case"quaternion":return er;case"bool":case"boolean":return ji;case"string":return tr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Q0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=j0(i.type);if(i.times===void 0){let n=[],r=[];K0(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ka(i.settings)&&(t.settings={inTangents:mr(i.settings.inTangents,Float32Array),outTangents:mr(i.settings.outTangents,Float32Array)}),t}var Ti={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(gm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!gm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ac=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ug=new Ac,Ri=class{constructor(e){this.manager=e!==void 0?e:ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi={},$u=class extends Error{constructor(e,t){super(e),this.response=t}},ia=class extends Ri{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ti.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Yi[e]!==void 0){Yi[e].push({onLoad:t,onProgress:n,onError:r});return}Yi[e]=[],Yi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ye("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let f=Yi[e],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=h?parseInt(h):0,d=p!==0,v=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:T,value:S})=>{if(T)m.close();else{v+=S.byteLength;let w=new ProgressEvent("progress",{lengthComputable:d,loaded:v,total:p});for(let y=0,x=f.length;y<x;y++){let M=f[y];M.onProgress&&M.onProgress(w)}m.enqueue(S),_()}},T=>{m.error(T)})}}});return new Response(g)}else throw new $u(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(d=>p.decode(d))}}}).then(c=>{Ti.add(`file:${e}`,c);let f=Yi[e];delete Yi[e];for(let u=0,h=f.length;u<h;u++){let p=f[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let f=Yi[e];if(f===void 0)throw this.manager.itemError(e),c;delete Yi[e];for(let u=0,h=f.length;u<h;u++){let p=f[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var zs=new WeakMap,ra=class extends Ri{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ti.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=zs.get(a);u===void 0&&(u=[],zs.set(a,u)),u.push({onLoad:t,onError:r})}return a}let o=Xs("img");function l(){f(),t&&t(this);let u=zs.get(this)||[];for(let h=0;h<u.length;h++){let p=u[h];p.onLoad&&p.onLoad(this)}zs.delete(this),s.manager.itemEnd(e)}function c(u){f(),r&&r(u),Ti.remove(`image:${e}`);let h=zs.get(this)||[];for(let p=0;p<h.length;p++){let d=h[p];d.onError&&d.onError(u)}zs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ti.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ns=class extends Ri{constructor(e){super(e)}load(e,t,n,r){let s=new Gt,a=new ra(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},is=class extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rs=class extends is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gu=new tt,xm=new H,_m=new H,sa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xm.setFromMatrixPosition(e.matrixWorld),t.position.copy(xm),_m.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_m),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Gu,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kl=new H,Zl=new qt,wi=new H,wo=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kl,Zl,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Zl,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Kl,Zl,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Zl,wi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},pr=new H,vm=new De,ym=new De,Jt=class extends wo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pr.x,pr.y).multiplyScalar(-e/pr.z),pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pr.x,pr.y).multiplyScalar(-e/pr.z)}getViewSize(e,t){return this.getViewBounds(e,vm,ym),t.subVectors(ym,vm)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Za*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ku=class extends sa{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Yr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},To=class extends is{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ku}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Zu=class extends sa{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},Ao=class extends is{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Zu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ss=class extends wo{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ju=class extends sa{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pi=class extends is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Ju}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var nr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Vu=new WeakMap,Eo=class extends Ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ye("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ye("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ti.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{Vu.has(a)===!0?(r&&r(Vu.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ti.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Vu.set(l,c),Ti.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ti.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Hs=-90,Gs=1,aa=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Jt(Hs,Gs,e,t);r.layers=this.layers,this.add(r);let s=new Jt(Hs,Gs,e,t);s.layers=this.layers,this.add(s);let a=new Jt(Hs,Gs,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Hs,Gs,e,t);o.layers=this.layers,this.add(o);let l=new Jt(Hs,Gs,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Hs,Gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ec=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,a;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==r;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,a=r;s!==a;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,r){qt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let a=this._workIndex*s;qt.multiplyQuaternionsFlat(e,a,e,t,e,n),qt.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,s){let a=1-r;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*r}}},Ld="\\[\\]\\.:\\/",e_=new RegExp("["+Ld+"]","g"),Id="[^"+Ld+"]",t_="[^"+Ld.replace("\\.","")+"]",n_=/((?:WC+[\/:])*)/.source.replace("WC",Id),i_=/(WCOD+)?/.source.replace("WCOD",t_),r_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Id),s_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Id),a_=new RegExp("^"+n_+i_+r_+s_+"$"),o_=["material","materials","bones","map"],Jl=["__proto__","constructor","prototype"],ju=class{constructor(e,t,n){let r=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e_,"")}static parseTrackName(e){let t=a_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);o_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jl.includes(n)||Jl.includes(t.objectIndex)||Jl.includes(r)||Jl.includes(s)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=ju;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rc=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:Vr,endingEnd:Vr};for(let c=0;c!==a;++c){let f=s[c].createInterpolant(null);o[c]=f,f.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Xm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let r=this._clip.duration,s=e._clip.duration,a=s/r,o=r/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case $m:for(let f=0,u=l.length;f!==u;++f)l[f].evaluate(a),c[f].accumulateAdditive(o);break;case pf:default:for(let f=0,u=l.length;f!==u;++f)l[f].evaluate(a),c[f].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,a=n===Ym;if(e===0)return s===-1?r:a&&(s&1)===1?t-r:r;if(n===qm){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let o=Math.floor(r/t);r-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=r;if(a&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,s=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=Wr,r.endingEnd=Wr):(e?r.endingStart=this.zeroSlopeAtStart?Wr:Vr:r.endingStart=eo,t?r.endingEnd=this.zeroSlopeAtEnd?Wr:Vr:r.endingEnd=eo),r.endingStart!==s||r.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},l_=new Float32Array(1),as=class extends pi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,f=c.get(l);f===void 0&&(f=new Map,c.set(l,f));for(let u=0;u!==s;++u){let h=r[u],p=h.name,d=f.get(p);if(d!==void 0)++d.referenceCount,a[u]=d;else{if(d=a[u],d!==void 0){d._cacheIndex===null&&(++d.referenceCount,this._addInactiveBinding(d,l,p));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;d=new Cc(Et.create(n,p,v),h.ValueTypeName,h.getValueSize()),++d.referenceCount,this._addInactiveBinding(d,l,p),a[u]=d}o[u].resultBuffer=d.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip.get(r);this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,a=s.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,s.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a.get(s),l=o.knownActions,c=l[l.length-1],f=e._byClipCacheIndex;c._byClipCacheIndex=f,l[f]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,h=(e._localRoot||this._root).uuid;u.delete(h),l.length===0&&a.delete(s),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a.get(r),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(s),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Mo(new Float32Array(2),new Float32Array(2),1,l_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,a=typeof e=="string"?ts.findByName(r,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=pf),l!==void 0){let u=l.actionByRoot.get(s);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let f=new Rc(this,a,t,n);return this._bindAction(f,c),this._addInactiveAction(f,o,s),f}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?ts.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r.get(n);if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let f=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=f,t[f]=u,t.pop(),this._removeInactiveBindingsForAction(c)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let r=this._bindingsByRootAndName,s=r.get(t);if(s!==void 0)for(let a of s.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Qu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function Dd(i,e,t,n){let r=c_(n);switch(t){case _d:return i*e;case ua:return i*e/r.components*r.byteLength;case Nc:return i*e/r.components*r.byteLength;case br:return i*e*2/r.components*r.byteLength;case Uc:return i*e*2/r.components*r.byteLength;case vd:return i*e*3/r.components*r.byteLength;case Qn:return i*e*4/r.components*r.byteLength;case Fc:return i*e*4/r.components*r.byteLength;case Io:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:case zc:return Math.max(i,16)*Math.max(e,8)/4;case Oc:case kc:return Math.max(i,8)*Math.max(e,8)/2;case Hc:case Gc:case Wc:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vc:case Fo:case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ef:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case af:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case of:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lf:case cf:case ff:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uf:case df:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Oo:case hf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c_(i){switch(i){case Ln:case pd:return{byteLength:1,components:1};case fa:case md:case xi:return{byteLength:2,components:1};case Ic:case Dc:return{byteLength:2,components:4};case gi:case Lc:case yn:return{byteLength:4,components:1};case gd:case xd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dg(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function u_(i){let e=new WeakMap;function t(l,c){let f=l.array,u=l.usage,h=f.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,f,u),l.onUploadCallback();let d;if(f instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)d=i.HALF_FLOAT;else if(f instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=i.SHORT;else if(f instanceof Uint32Array)d=i.UNSIGNED_INT;else if(f instanceof Int32Array)d=i.INT;else if(f instanceof Int8Array)d=i.BYTE;else if(f instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let u=c.array,h=c.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,u);else{h.sort(r);let p=0;for(let d=1;d<h.length;d++){let v=h[p],g=h[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,h[p]=g)}h.length=p+1;for(let d=0,v=h.length;d<v;d++){let g=h[d];i.bufferSubData(f,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:s,remove:a,update:o}}var d_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h_=`#ifdef USE_ALPHAHASH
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
#endif`,p_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,__=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,v_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y_=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,S_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T_=`#ifdef USE_IRIDESCENCE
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
#endif`,A_=`#ifdef USE_BUMPMAP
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
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,I_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,U_=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,F_=`vec3 transformedNormal = objectNormal;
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
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H_="gl_FragColor = linearToOutputTexel( gl_FragColor );",G_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,iv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,av=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,cv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,fv=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,uv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_v=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sv=`#if defined( USE_POINTS_UV )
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
#endif`,Mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,Cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Pv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nv=`#ifdef USE_NORMALMAP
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
#endif`,Uv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ov=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$v=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Zv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Jv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sy=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ay=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dy=`uniform sampler2D t2D;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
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
}`,_y=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vy=`#define DISTANCE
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
}`,yy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,My=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`uniform float scale;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ey=`#define LAMBERT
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
}`,Cy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ry=`#define MATCAP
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
}`,Py=`#define MATCAP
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
}`,Ly=`#define NORMAL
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
}`,Iy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dy=`#define PHONG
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
}`,Ny=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Uy=`#define STANDARD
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
}`,Fy=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Oy=`#define TOON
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
}`,By=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,ky=`uniform float size;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Gy=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Vy=`uniform float rotation;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:d_,alphahash_pars_fragment:h_,alphamap_fragment:p_,alphamap_pars_fragment:m_,alphatest_fragment:g_,alphatest_pars_fragment:x_,aomap_fragment:__,aomap_pars_fragment:v_,batching_pars_vertex:y_,batching_vertex:S_,begin_vertex:M_,beginnormal_vertex:b_,bsdfs:w_,iridescence_fragment:T_,bumpmap_pars_fragment:A_,clipping_planes_fragment:E_,clipping_planes_pars_fragment:C_,clipping_planes_pars_vertex:R_,clipping_planes_vertex:P_,color_fragment:L_,color_pars_fragment:I_,color_pars_vertex:D_,color_vertex:N_,common:U_,defaultnormal_vertex:F_,displacementmap_pars_vertex:O_,displacementmap_vertex:B_,emissivemap_fragment:k_,emissivemap_pars_fragment:z_,colorspace_fragment:H_,colorspace_pars_fragment:G_,envmap_fragment:V_,envmap_common_pars_fragment:W_,envmap_pars_fragment:q_,envmap_pars_vertex:X_,envmap_physical_pars_fragment:iv,envmap_vertex:Y_,fog_vertex:$_,fog_pars_vertex:K_,fog_fragment:Z_,fog_pars_fragment:J_,gradientmap_pars_fragment:j_,lightmap_pars_fragment:Q_,lights_lambert_fragment:ev,lights_lambert_pars_fragment:tv,lights_pars_begin:nv,lights_toon_fragment:rv,lights_toon_pars_fragment:sv,lights_phong_fragment:av,lights_phong_pars_fragment:ov,lights_physical_fragment:lv,lights_physical_pars_fragment:cv,lights_fragment_begin:fv,lights_fragment_maps:uv,lights_fragment_end:dv,lightprobes_pars_fragment:hv,logdepthbuf_fragment:pv,logdepthbuf_pars_fragment:mv,logdepthbuf_pars_vertex:gv,logdepthbuf_vertex:xv,map_fragment:_v,map_pars_fragment:vv,map_particle_fragment:yv,map_particle_pars_fragment:Sv,metalnessmap_fragment:Mv,metalnessmap_pars_fragment:bv,morphinstance_vertex:wv,morphcolor_vertex:Tv,morphnormal_vertex:Av,morphtarget_pars_vertex:Ev,morphtarget_vertex:Cv,normal_fragment_begin:Rv,normal_fragment_maps:Pv,normal_pars_fragment:Lv,normal_pars_vertex:Iv,normal_vertex:Dv,normalmap_pars_fragment:Nv,clearcoat_normal_fragment_begin:Uv,clearcoat_normal_fragment_maps:Fv,clearcoat_pars_fragment:Ov,iridescence_pars_fragment:Bv,opaque_fragment:kv,packing:zv,premultiplied_alpha_fragment:Hv,project_vertex:Gv,dithering_fragment:Vv,dithering_pars_fragment:Wv,roughnessmap_fragment:qv,roughnessmap_pars_fragment:Xv,shadowmap_pars_fragment:Yv,shadowmap_pars_vertex:$v,shadowmap_vertex:Kv,shadowmask_pars_fragment:Zv,skinbase_vertex:Jv,skinning_pars_vertex:jv,skinning_vertex:Qv,skinnormal_vertex:ey,specularmap_fragment:ty,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:ry,transmission_fragment:sy,transmission_pars_fragment:ay,uv_pars_fragment:oy,uv_pars_vertex:ly,uv_vertex:cy,worldpos_vertex:fy,background_vert:uy,background_frag:dy,backgroundCube_vert:hy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:xy,depth_frag:_y,distance_vert:vy,distance_frag:yy,equirect_vert:Sy,equirect_frag:My,linedashed_vert:by,linedashed_frag:wy,meshbasic_vert:Ty,meshbasic_frag:Ay,meshlambert_vert:Ey,meshlambert_frag:Cy,meshmatcap_vert:Ry,meshmatcap_frag:Py,meshnormal_vert:Ly,meshnormal_frag:Iy,meshphong_vert:Dy,meshphong_frag:Ny,meshphysical_vert:Uy,meshphysical_frag:Fy,meshtoon_vert:Oy,meshtoon_frag:By,points_vert:ky,points_frag:zy,shadow_vert:Hy,shadow_frag:Gy,sprite_vert:Vy,sprite_frag:Wy},Go=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vn(5,5,5),s=new pn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ls});s.uniforms.tEquirect.value=t;let a=new dt(r,s),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=jt),new aa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},_f=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new aa(1,10,null),this._boxMesh=new dt(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ir||e.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=hg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vf(i,e,t){return new Go(i,{minFilter:jn,generateMipmaps:e,type:xi,colorSpace:En,depthBuffer:t})}function ma(i,e,t){return new pn({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:an,blending:ls,depthTest:!1,depthWrite:!1})}function dg(i){return ma(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function hg(i){return ma(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qy=256,pg=256,Xy=512,Fd=class{constructor(e){this._cubeMapGenerator=new _f(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(ko(6/s),16),qy),o=Math.min(2*a,pg),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vf(a,!1,!1),n.texture.minFilter=jt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Yy());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===ir||e.mapping===Mr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(ko(r),pg),Xy);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vf(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Yy(){return ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ne={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Fi={basic:{uniforms:Sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Sn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Sn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Be(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Sn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Sn([Ne.points,Ne.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Sn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Sn([Ne.common,Ne.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Sn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Sn([Ne.sprite,Ne.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Sn([Ne.common,Ne.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Sn([Ne.lights,Ne.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Fi.physical={uniforms:Sn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var gf={r:0,b:0,g:0},$y=new tt,Ng=new nt;Ng.set(-1,0,0,0,1,0,0,0,1);function Ky(i,e,t,n,r,s){let a=new Be(0),o=r===!0?0:1,l,c,f=null,u=0,h=null,p=new WeakMap,d=null;function v(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let x=y.mapping;(x===ir||x===Mr||x===Ro||x===Po)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(w):y=e.get(y)}return y}function g(w){let y=w.background,x=p.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(w,x));let M=w.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==M){let F=y.image;if(!(F&&(y.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;d===null&&(d=new Fd(i)),x.renderTarget=d.fromTexture(y,M,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function m(w){let y=!1,x=v(w);x===null?T(a,o):x&&x.isColor&&(T(x,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,y){let x=v(y);x&&x.isCubeTexture?(c===void 0&&(c=new dt(new vn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:us(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,F,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ng),c.material.toneMapped=ct.getTransfer(x.colorSpace)!==Mt,(f!==x||u!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new dt(new sn(2,2),new pn({name:"BackgroundMaterial",uniforms:us(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ct.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,y){w.getRGB(gf,Pd(i)),t.buffers.color.setClear(gf.r,gf.g,gf.b,y,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),o=y,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:m,addToRenderList:_,dispose:S}}function Zy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(I,U,b,R,E){let D=!1,O=u(I,R,b,U);s!==O&&(s=O,c(s.object)),D=p(I,R,b,E),D&&d(I,R,b,E),E!==null&&e.update(E,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,S(I,U,b,R),E!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function f(I){return i.deleteVertexArray(I)}function u(I,U,b,R){let E=R.wireframe===!0,D=n[U.id];D===void 0&&(D={},n[U.id]=D);let O=I.isInstancedMesh===!0?I.id:0,G=D[O];G===void 0&&(G={},D[O]=G);let B=G[b.id];B===void 0&&(B={},G[b.id]=B);let L=B[E];return L===void 0&&(L=h(l()),B[E]=L),L}function h(I){let U=[],b=[],R=[];for(let E=0;E<t;E++)U[E]=0,b[E]=0,R[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:b,attributeDivisors:R,object:I,attributes:{},index:null}}function p(I,U,b,R){let E=s.attributes,D=U.attributes,O=0,G=b.getAttributes();for(let B in G)if(G[B].location>=0){let q=E[B],Y=D[B];if(Y===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),q===void 0||q.attribute!==Y||Y&&q.data!==Y.data)return!0;O++}return s.attributesNum!==O||s.index!==R}function d(I,U,b,R){let E={},D=U.attributes,O=0,G=b.getAttributes();for(let B in G)if(G[B].location>=0){let q=D[B];q===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(q=I.instanceColor));let Y={};Y.attribute=q,q&&q.data&&(Y.data=q.data),E[B]=Y,O++}s.attributes=E,s.attributesNum=O,s.index=R}function v(){let I=s.newAttributes;for(let U=0,b=I.length;U<b;U++)I[U]=0}function g(I){m(I,0)}function m(I,U){let b=s.newAttributes,R=s.enabledAttributes,E=s.attributeDivisors;b[I]=1,R[I]===0&&(i.enableVertexAttribArray(I),R[I]=1),E[I]!==U&&(i.vertexAttribDivisor(I,U),E[I]=U)}function _(){let I=s.newAttributes,U=s.enabledAttributes;for(let b=0,R=U.length;b<R;b++)U[b]!==I[b]&&(i.disableVertexAttribArray(b),U[b]=0)}function T(I,U,b,R,E,D,O){O===!0?i.vertexAttribIPointer(I,U,b,E,D):i.vertexAttribPointer(I,U,b,R,E,D)}function S(I,U,b,R){v();let E=R.attributes,D=b.getAttributes(),O=U.defaultAttributeValues;for(let G in D){let B=D[G];if(B.location>=0){let L=E[G];if(L===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(L=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(L=I.instanceColor)),L!==void 0){let q=L.normalized,Y=L.itemSize,oe=e.get(L);if(oe===void 0)continue;let Z=oe.buffer,re=oe.type,ce=oe.bytesPerElement,K=re===i.INT||re===i.UNSIGNED_INT||L.gpuType===Lc;if(L.isInterleavedBufferAttribute){let V=L.data,$=V.isInterleavedBuffer===!0?V.stride:V.itemSize,te=L.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)m(B.location+Q,V.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Q=0;Q<B.locationSize;Q++)g(B.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Q=0;Q<B.locationSize;Q++)T(B.location+Q,Y/B.locationSize,re,q,$*ce,(te+Y/B.locationSize*Q)*ce,K)}else{if(L.isInstancedBufferAttribute){for(let V=0;V<B.locationSize;V++)m(B.location+V,L.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let V=0;V<B.locationSize;V++)g(B.location+V);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let V=0;V<B.locationSize;V++)T(B.location+V,Y/B.locationSize,re,q,Y*ce,Y/B.locationSize*V*ce,K)}}else if(O!==void 0){let q=O[G];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(B.location,q);break;case 3:i.vertexAttrib3fv(B.location,q);break;case 4:i.vertexAttrib4fv(B.location,q);break;default:i.vertexAttrib1fv(B.location,q)}}}}_()}function w(){F();for(let I in n){let U=n[I];for(let b in U){let R=U[b];for(let E in R){let D=R[E];for(let O in D)f(D[O].object),delete D[O];delete R[E]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let b in U){let R=U[b];for(let E in R){let D=R[E];for(let O in D)f(D[O].object),delete D[O];delete R[E]}}delete n[I.id]}function x(I){for(let U in n){let b=n[U];for(let R in b){let E=b[R];if(E[I.id]===void 0)continue;let D=E[I.id];for(let O in D)f(D[O].object),delete D[O];delete E[I.id]}}}function M(I){for(let U in n){let b=n[U],R=I.isInstancedMesh===!0?I.id:0,E=b[R];if(E!==void 0){for(let D in E){let O=E[D];for(let G in O)f(O[G].object),delete O[G];delete E[D]}delete b[R],Object.keys(b).length===0&&delete n[U]}}}function F(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Jy(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let p=0;p<f;p++)h+=c[p];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function jy(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ln&&x!==yn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Ye("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:S,maxSamples:w,samples:y}}function Qy(i){let e=this,t=null,n=0,r=!1,s=!1,a=new hi,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||n!==0||r;return r=h,n=u.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,p){let d=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!r||d===null||d.length===0||s&&!g)s?f(null):c();else{let _=s?0:n,T=_*4,S=m.clippingState||null;l.value=S,S=f(d,h,T,p);for(let w=0;w!==T;++w)S[w]=t[w];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,p,d){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,d!==!0||g===null){let m=p+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,S=p;T!==v;++T,S+=4)a.copy(u[T]).applyMatrix4(_,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var mg=256,e1=3,t1=20,Ug=256,Fg=16,n1=3,i1=new H,r1=new Be,yf=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _f(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=i1}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(r1));let g=new aa(n,r,f);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mg,ko(e))}_fromTexture(e,t){e.mapping===ir||e.mapping===Mr?this._setSize(e.image.length===0?mg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vf(e,!1,!1),n=Math.log2(e)-e1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=s1(),this._integrationMaterial=a1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Fg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-n1)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ug*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=o1());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function s1(){return ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ug}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function a1(){return ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function o1(){return ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function l1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,p=!1){return h==null?null:p?a(h):s(h)}function s(h){if(h&&h.isTexture){let p=h.mapping;if(p===Ro||p===Po)if(e.has(h)){let d=e.get(h).texture;return o(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let v=new Go(d.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,d=p===Ro||p===Po,v=p===ir||p===Mr;if(d||v){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new yf(i)),g=d?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let _=h.image;return d&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new yf(i)),g=d?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function o(h,p){return p===Ro?h.mapping=ir:p===Po&&(h.mapping=Mr),h}function l(h){let p=0,d=6;for(let v=0;v<d;v++)h[v]!==void 0&&p++;return p===d}function c(h){let p=h.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function f(h){let p=h.target;p.removeEventListener("dispose",f);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function c1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Jn("WebGLRenderer: "+n+" extension not supported."),r}}}function f1(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(d=>delete r[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id],a.unregister(d);let v=s.get(d);v&&(e.remove(v),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function f(d){let v=d.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function u(d){let v=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,T=g.count>=65535?js:Js,S=new T(Math.ceil(_/3)*6,1),w=S.array;if(v!==null){let x=v.array;m=v.version;for(let M=0,F=0;M<_;M+=3){let C=x[M+0],I=x[M+1],U=x[M+2];w[F++]=C,w[F++]=I,w[F++]=I,w[F++]=U,w[F++]=U,w[F++]=C}}else{m=g.version;for(let x=0,M=0;x<_;x+=3){let F=x+0,C=x+1,I=x+2;w[M++]=F,w[M++]=C,w[M++]=C,w[M++]=I,w[M++]=I,w[M++]=F}}S.version=m;let y=s.get(d);y&&e.remove(y),s.set(d,S)}function h(d){let v=s.get(d);if(v){let g=d.index;g!==null&&v.version<g.version&&u(d)}else u(d);return s.get(d)}function p(){for(let d in r){let v=r[d].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:h,dispose:p}}function u1(i,e,t){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,s,u*a),t.update(h,n,1)}function c(u,h,p){p!==0&&(i.drawElementsInstanced(n,h,s,u*a,p),t.update(h,n,p))}function f(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,u,0,p);let v=0;for(let g=0;g<p;g++)v+=h[g];t.update(v,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function d1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function h1(i,e,t){let n=new WeakMap,r=new pt;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let F=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;p===!0&&(T=1),d===!0&&(T=2),v===!0&&(T=3);let S=o.attributes.position.count*T,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let y=new Float32Array(S*w*4*u),x=new io(y,S,w,u);x.type=yn,x.needsUpdate=!0;let M=T*4;for(let C=0;C<u;C++){let I=g[C],U=m[C],b=_[C],R=S*w*4*C;for(let E=0;E<I.count;E++){let D=E*M;p===!0&&(r.fromBufferAttribute(I,E),y[R+D+0]=r.x,y[R+D+1]=r.y,y[R+D+2]=r.z,y[R+D+3]=0),d===!0&&(r.fromBufferAttribute(U,E),y[R+D+4]=r.x,y[R+D+5]=r.y,y[R+D+6]=r.z,y[R+D+7]=0),v===!0&&(r.fromBufferAttribute(b,E),y[R+D+8]=r.x,y[R+D+9]=r.y,y[R+D+10]=r.z,y[R+D+11]=b.itemSize===4?r.w:1)}}h={count:u,texture:x,size:new De(S,w)},n.set(o,h),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function p1(i,e,t,n,r){let s=new WeakMap;function a(c){let f=r.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return h}function o(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var m1={[ad]:"LINEAR_TONE_MAPPING",[od]:"REINHARD_TONE_MAPPING",[ld]:"CINEON_TONE_MAPPING",[cd]:"ACES_FILMIC_TONE_MAPPING",[ud]:"AGX_TONE_MAPPING",[dd]:"NEUTRAL_TONE_MAPPING",[fd]:"CUSTOM_TONE_MAPPING"};function g1(i,e,t,n,r,s){let a=new zn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Tt;f.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new _t([0,2,0,0,2,0],2));let u=new vc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new dt(f,u),p=new ss(-1,1,1,-1,0,1),d=null,v=null,g=!1,m,_=null,T=[],S=!1,w=performance.now();this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),l!==null&&l.setSize(y,x);for(let M=0;M<T.length;M++){let F=T[M];F.setSize&&F.setSize(y,x)}},this.setEffects=function(y){T=y,S=T.length>0&&T[0].isRenderPass===!0;let x=a.width,M=a.height;T.length>0&&o===null&&(o=new zn(x,M,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new zn(x,M,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let F=r===!0&&T.some(C=>C.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new Zi(x,M),s===!0&&(c.format=Di,c.type=fs)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let C=0;C<T.length;C++){let I=T[C];I.setSize&&I.setSize(x,M),F&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(y,x){if(g||y.toneMapping===Ii&&T.length===0)return!1;if(_=x,x!==null){let M=x.width,F=x.height;(a.width!==M||a.height!==F)&&this.setSize(M,F)}return S===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Ii,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=m,g=!0;let x=performance.now(),M=(x-w)/1e3;w=x;let F=a,C=o;for(let I=0;I<T.length;I++){let U=T[I];U.enabled!==!1&&(U.render(y,C,F,M),U.needsSwap!==!1&&(F=C,C=C===o?l:o))}if(d!==y.outputColorSpace||v!==y.toneMapping){d=y.outputColorSpace,v=y.toneMapping,u.defines={},ct.getTransfer(d)===Mt&&(u.defines.SRGB_TRANSFER="");let I=m1[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,y.setRenderTarget(_),y.render(h,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}var Og=new Gt,Bg=new Zi(1,1),kg=new ho(1),zg=new io,Hg=new cc,Gg=new uo,gg=[],xg=[],_g=new Float32Array(16),vg=new Float32Array(9),yg=new Float32Array(4);function ga(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=gg[r];if(s===void 0&&(s=new Float32Array(r),gg[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mf(i,e){let t=xg[e];t===void 0&&(t=new Int32Array(e),xg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function x1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function S1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;yg.set(n),i.uniformMatrix2fv(this.addr,!1,yg),ln(t,n)}}function M1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;vg.set(n),i.uniformMatrix3fv(this.addr,!1,vg),ln(t,n)}}function b1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;_g.set(n),i.uniformMatrix4fv(this.addr,!1,_g),ln(t,n)}}function w1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function C1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function bf(i){return i.version===0&&(i.compareFunction=bd,i.needsUpdate=!0),i}function I1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=bf(Bg):s=Og,t.setTexture2D(e||s,r)}function D1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Hg,r)}function N1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=bf(kg):s=Gg,t.setTextureCube(e||s,r)}function U1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||zg,r)}function F1(i){switch(i){case 5126:return x1;case 35664:return _1;case 35665:return v1;case 35666:return y1;case 35674:return S1;case 35675:return M1;case 35676:return b1;case 5124:case 35670:return w1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return E1;case 5125:return C1;case 36294:return R1;case 36295:return P1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return U1}}function O1(i,e){i.uniform1fv(this.addr,e)}function B1(i,e){let t=ga(e,this.size,2);i.uniform2fv(this.addr,t)}function k1(i,e){let t=ga(e,this.size,3);i.uniform3fv(this.addr,t)}function z1(i,e){let t=ga(e,this.size,4);i.uniform4fv(this.addr,t)}function H1(i,e){let t=ga(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function G1(i,e){let t=ga(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function V1(i,e){let t=ga(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function W1(i,e){i.uniform1iv(this.addr,e)}function q1(i,e){i.uniform2iv(this.addr,e)}function X1(i,e){i.uniform3iv(this.addr,e)}function Y1(i,e){i.uniform4iv(this.addr,e)}function $1(i,e){i.uniform1uiv(this.addr,e)}function K1(i,e){i.uniform2uiv(this.addr,e)}function Z1(i,e){i.uniform3uiv(this.addr,e)}function J1(i,e){i.uniform4uiv(this.addr,e)}function j1(i,e,t){let n=this.cache,r=e.length,s=Mf(t,r);on(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=bf(Bg):a=Og;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Q1(i,e,t){let n=this.cache,r=e.length,s=Mf(t,r);on(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Hg,s[a])}function eS(i,e,t){let n=this.cache,r=e.length,s=Mf(t,r);on(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bf(kg):a=Gg;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function tS(i,e,t){let n=this.cache,r=e.length,s=Mf(t,r);on(n,s)||(i.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||zg,s[a])}function nS(i){switch(i){case 5126:return O1;case 35664:return B1;case 35665:return k1;case 35666:return z1;case 35674:return H1;case 35675:return G1;case 35676:return V1;case 5124:case 35670:return W1;case 35667:case 35671:return q1;case 35668:case 35672:return X1;case 35669:case 35673:return Y1;case 5125:return $1;case 36294:return K1;case 36295:return Z1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return eS;case 36289:case 36303:case 36311:case 36292:return tS}}var Od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F1(t.type)}},Bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nS(t.type)}},kd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Nd=/(\w+)(\])?(\[|\.)?/g;function Sg(i,e){i.seq.push(e),i.map[e.id]=e}function iS(i,e,t){let n=i.name,r=n.length;for(Nd.lastIndex=0;;){let s=Nd.exec(n),a=Nd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Sg(t,c===void 0?new Od(o,i,e):new Bd(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new kd(o),Sg(t,u)),t=u}}}var pa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);iS(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Mg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rS=37297,sS=0;function aS(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var bg=new nt;function oS(i){ct._getMatrix(bg,ct.workingColorSpace,i);let e=`mat3( ${bg.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case to:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+aS(i.getShaderSource(e),o)}else return s}function lS(i,e){let t=oS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cS={[ad]:"Linear",[od]:"Reinhard",[ld]:"Cineon",[cd]:"ACESFilmic",[ud]:"AgX",[dd]:"Neutral",[fd]:"Custom"};function fS(i,e){let t=cS[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xf=new H;function uS(){ct.getLuminanceCoefficients(xf);let i=xf.x.toFixed(4),e=xf.y.toFixed(4),t=xf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function hS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ho(i){return i!==""}function Tg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ag(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mS=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(i){return i.replace(mS,gS)}function gS(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zd(t)}var xS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eg(i){return i.replace(xS,_S)}function _S(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cg(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var vS={[os]:"SHADOWMAP_TYPE_PCF",[oa]:"SHADOWMAP_TYPE_VSM"};function yS(i){return vS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SS={[Mr]:"ENVMAP_MODE_REFRACTION"};function MS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":SS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bS={[Co]:"ENVMAP_BLENDING_MULTIPLY",[Gm]:"ENVMAP_BLENDING_MIX",[Vm]:"ENVMAP_BLENDING_ADD"};function wS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bS[i.combine]||"ENVMAP_BLENDING_NONE"}function TS(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=yS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=MS(t),u=wS(t),h=dS(t),p=hS(s),d=r.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ho).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ho).join(`
`),g.length>0&&(g+=`
`)):(v=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),g=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?ot.tonemapping_pars_fragment:"",t.toneMapping!==Ii?fS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,lS("linearToOutputTexel",t.outputColorSpace),uS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),a=zd(a),a=Tg(a,t),a=Ag(a,t),o=zd(o),o=Tg(o,t),o=Ag(o,t),a=Eg(a),o=Eg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,T=m+g+o,S=Mg(r,r.VERTEX_SHADER,_),w=Mg(r,r.FRAGMENT_SHADER,T);r.attachShader(d,S),r.attachShader(d,w),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function y(C){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(d)||"",U=r.getShaderInfoLog(S)||"",b=r.getShaderInfoLog(w)||"",R=I.trim(),E=U.trim(),D=b.trim(),O=!0,G=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,S,w);else{let B=wg(r,S,"vertex"),L=wg(r,w,"fragment");Je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+B+`
`+L)}else R!==""?Ye("WebGLProgram: Program Info Log:",R):(E===""||D==="")&&(G=!1);G&&(C.diagnostics={runnable:O,programLog:R,vertexShader:{log:E,prefix:v},fragmentShader:{log:D,prefix:g}})}r.deleteShader(S),r.deleteShader(w),x=new pa(r,d),M=pS(r,d)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(d,rS)),F},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sS++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=w,this}var AS=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gd(e),t.set(e,n)),n}},Gd=class{constructor(e){this.id=AS++,this.code=e,this.usedTimes=0}};function ES(i){return i===br||i===Fo||i===Oo}function CS(i,e,t,n,r,s){let a=new ro,o=new Hd,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,M,F,C,I,U){let b=C.fog,R=I.geometry,E=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||E,D),G=h[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&Ye("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let L=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,q=L!==void 0?L.length:0,Y=0;R.morphAttributes.position!==void 0&&(Y=1),R.morphAttributes.normal!==void 0&&(Y=2),R.morphAttributes.color!==void 0&&(Y=3);let oe,Z,re,ce;if(G){let Ie=Fi[G];oe=Ie.vertexShader,Z=Ie.fragmentShader}else{oe=x.vertexShader,Z=x.fragmentShader;let Ie=o.getVertexShaderStage(x),st=o.getFragmentShaderStage(x);o.update(x,Ie,st),re=Ie.id,ce=st.id}let K=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),$=I.isInstancedMesh===!0,te=I.isBatchedMesh===!0,Q=!!x.map,J=!!x.matcap,ne=!!O,pe=ne&&O.isPMREMTexture===!0,Ue=!!x.aoMap,Pe=!!x.lightMap,He=!!x.bumpMap&&x.wireframe===!1,be=!!x.normalMap,me=!!x.displacementMap,_e=!!x.emissiveMap,Te=!!x.metalnessMap,Ge=!!x.roughnessMap,je=x.anisotropy>0,W=x.clearcoat>0,yt=x.diffuseRoughness>0,We=x.dispersion>0,rt=x.retroreflectivity>0,ve=x.iridescence>0,It=x.sheen>0,ue=x.transmission>0,Ae=je&&!!x.anisotropyMap,N=W&&!!x.clearcoatMap,A=W&&!!x.clearcoatNormalMap,j=W&&!!x.clearcoatRoughnessMap,he=yt&&!!x.diffuseRoughnessMap,de=ve&&!!x.iridescenceMap,Me=ve&&!!x.iridescenceThicknessMap,Se=It&&!!x.sheenColorMap,se=It&&!!x.sheenRoughnessMap,le=!!x.specularMap,ye=!!x.specularColorMap,Oe=!!x.specularIntensityMap,z=ue&&!!x.transmissionMap,fe=ue&&!!x.thicknessMap,ge=!!x.gradientMap,we=!!x.alphaMap,Re=x.alphaTest>0,Le=!!x.alphaHash,Qe=!!x.extensions,xe=Ii;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(xe=i.toneMapping);let it=pe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Xe={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:oe,fragmentShader:Z,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:te,batchingColor:te&&I._colorsTexture!==null,instancing:$,instancingColor:$&&I.instanceColor!==null,instancingMorph:$&&I.morphTexture!==null,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Q,matcap:J,envMap:ne,envMapMode:ne&&O.mapping,envMapPMREM:pe,envMapMaxLod:pe?it.length-1:null,envMapSize:pe?it[0].width:null,aoMap:Ue,lightMap:Pe,bumpMap:He,normalMap:be,displacementMap:me,emissiveMap:_e,normalMapObjectSpace:be&&x.normalMapType===Zm,normalMapTangentSpace:be&&x.normalMapType===ha,packedNormalMap:be&&x.normalMapType===ha&&ES(x.normalMap.format),metalnessMap:Te,roughnessMap:Ge,anisotropy:je,anisotropyMap:Ae,clearcoat:W,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:j,diffuseRoughness:yt,diffuseRoughnessMap:he,dispersion:We,retroreflection:rt,iridescence:ve,iridescenceMap:de,iridescenceThicknessMap:Me,sheen:It,sheenColorMap:Se,sheenRoughnessMap:se,specularMap:le,specularColorMap:ye,specularIntensityMap:Oe,transmission:ue,transmissionMap:z,thicknessMap:fe,gradientMap:ge,opaque:x.transparent===!1&&x.blending===la&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Re,alphaHash:Le,combine:x.combine,mapUv:Q&&p(x.map.channel),aoMapUv:Ue&&p(x.aoMap.channel),lightMapUv:Pe&&p(x.lightMap.channel),bumpMapUv:He&&p(x.bumpMap.channel),normalMapUv:be&&p(x.normalMap.channel),displacementMapUv:me&&p(x.displacementMap.channel),emissiveMapUv:_e&&p(x.emissiveMap.channel),metalnessMapUv:Te&&p(x.metalnessMap.channel),roughnessMapUv:Ge&&p(x.roughnessMap.channel),anisotropyMapUv:Ae&&p(x.anisotropyMap.channel),clearcoatMapUv:N&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:de&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(x.sheenRoughnessMap.channel),specularMapUv:le&&p(x.specularMap.channel),specularColorMapUv:ye&&p(x.specularColorMap.channel),specularIntensityMapUv:Oe&&p(x.specularIntensityMap.channel),transmissionMapUv:z&&p(x.transmissionMap.channel),thicknessMapUv:fe&&p(x.thicknessMap.channel),alphaMapUv:we&&p(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(be||je),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(Q||we),fog:!!b,useFog:x.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:V,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Y,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Q&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:_e&&x.emissiveMap.isVideoTexture===!0&&ct.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===zt,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&x.extensions.multiDraw===!0||te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)M.push(F),M.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(g(M,x),m(M,x)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=h[x.type],F;if(M){let C=Fi[M];F=cg.clone(C.uniforms)}else F=x.uniforms;return F}function T(x,M){let F=f.get(M);return F!==void 0?++F.usedTimes:(F=new TS(i,M,x,r),c.push(F),f.set(M,F)),F}function S(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function y(){o.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:y}}function RS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function PS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Rg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pg(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,d,v,g,m){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:p,material:d,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},i[e]=_):(_.id=h.id,_.object=h,_.geometry=p,_.material=d,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=g,_.group=m),e++,_}function l(h,p,d,v,g,m,_){_.reversedDepth===!0&&(g=-g);let T=o(h,p,d,v,g,m);d.transmission>0?n.push(T):d.transparent===!0?r.push(T):t.push(T)}function c(h,p,d,v,g,m){let _=o(h,p,d,v,g,m);d.transmission>0?n.unshift(_):d.transparent===!0?r.unshift(_):t.unshift(_)}function f(h,p){t.length>1&&t.sort(h||PS),n.length>1&&n.sort(p||Rg),r.length>1&&r.sort(p||Rg)}function u(){for(let h=e,p=i.length;h<p;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:u,sort:f}}function LS(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Pg,i.set(n,[a])):r>=s.length?(a=new Pg,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function IS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Be};break;case"SpotLight":t={position:new H,direction:new H,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function DS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var NS=0;function US(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function FS(i){let e=new IS,t=DS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new H,s=new tt,a=new tt;function o(c){let f=0,u=0,h=0,p=0,d=0,v=0,g=0,m=0,_=0,T=0,S=0,w=0,y=0,x=0,M=0,F=0;c.sort(US);for(let I=0,U=c.length;I<U;I++){let b=c[I],R=b.color,E=b.intensity,D=b.distance,O=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===br?O=b.shadow.map.texture:O=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)f+=R.r*E,u+=R.g*E,h+=R.b*E;else if(b.isSunLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let B=b.shadow,L=t.get(b);L.shadowIntensity=B.intensity,L.shadowBias=B.bias,L.shadowNormalBias=B.normalBias,L.shadowRadius=B.radius,L.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[d]=L,n.sunShadowMap[d]=O;let q=B.getViewportCount();for(let Y=0;Y<q;Y++)n.sunShadowMatrix[v+Y]=B.getMatrix(Y),n.sunShadowCascade[v+Y]=B._cascadeData[Y];v+=q,d++}n.sun[p]=G,p++}else if(b.isDirectionalLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let B=b.shadow,L=t.get(b);L.shadowIntensity=B.intensity,L.shadowBias=B.bias,L.shadowNormalBias=B.normalBias,L.shadowRadius=B.radius,L.shadowMapSize=B.mapSize,n.directionalShadow[g]=L,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=b.shadow.matrix,w++}n.directional[g]=G,g++}else if(b.isSpotLight){let G=e.get(b);G.position.setFromMatrixPosition(b.matrixWorld),G.color.copy(R).multiplyScalar(E),G.distance=D,G.coneCos=Math.cos(b.angle),G.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),G.decay=b.decay,n.spot[_]=G;let B=b.shadow;if(b.map&&(n.spotLightMap[M]=b.map,M++,B.updateMatrices(b),b.castShadow&&F++),n.spotLightMatrix[_]=B.matrix,b.castShadow){let L=t.get(b);L.shadowIntensity=B.intensity,L.shadowBias=B.bias,L.shadowNormalBias=B.normalBias,L.shadowRadius=B.radius,L.shadowMapSize=B.mapSize,n.spotShadow[_]=L,n.spotShadowMap[_]=O,x++}_++}else if(b.isRectAreaLight){let G=e.get(b);G.color.copy(R).multiplyScalar(E),G.halfWidth.set(b.width*.5,0,0),G.halfHeight.set(0,b.height*.5,0),n.rectArea[T]=G,T++}else if(b.isPointLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),G.distance=b.distance,G.decay=b.decay,b.castShadow){let B=b.shadow,L=t.get(b);L.shadowIntensity=B.intensity,L.shadowBias=B.bias,L.shadowNormalBias=B.normalBias,L.shadowRadius=B.radius,L.shadowMapSize=B.mapSize,L.shadowCameraNear=B.camera.near,L.shadowCameraFar=B.camera.far,n.pointShadow[m]=L,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=b.shadow.matrix,y++}n.point[m]=G,m++}else if(b.isHemisphereLight){let G=e.get(b);G.skyColor.copy(b.color).multiplyScalar(E),G.groundColor.copy(b.groundColor).multiplyScalar(E),n.hemi[S]=G,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let C=n.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==T||C.hemiLength!==S||C.numSunShadows!==d||C.numDirectionalShadows!==w||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=g,n.spot.length=_,n.rectArea.length=T,n.point.length=m,n.hemi.length=S,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-F,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=F,C.sunLength=p,C.directionalLength=g,C.pointLength=m,C.spotLength=_,C.rectAreaLength=T,C.hemiLength=S,C.numSunShadows=d,C.numDirectionalShadows=w,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=M,n.version=NS++)}function l(c,f){let u=0,h=0,p=0,d=0,v=0,g=0,m=f.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let S=c[_];if(S.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),h++}else if(S.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Lg(i){let e=new FS(i),t=[],n=[],r=[];function s(u){f.camera=u,t.length=0,n.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),r.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function OS(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Lg(i),e.set(r,[o])):s>=a.length?(o=new Lg(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var BS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zS=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],HS=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Ig=new tt,zo=new H,Ud=new H;function GS(i,e,t){let n=new _r,r=new De,s=new De,a=new pt,o=new yc,l=new Sc,c={},f=t.maxTextureSize,u={[Li]:an,[an]:Li,[zt]:zt},h=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:BS,fragmentShader:kS}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let d=new Tt;d.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new dt(d,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let m=this.type;this.render=function(y,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===bm&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);let F=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ls),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let b=m!==this.type;b&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(E=>E.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,E=y.length;R<E;R++){let D=y[R],O=D.shadow;if(O===void 0){Ye("WebGLShadowMap:",D,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let G=O.getFrameExtents();r.multiply(G),s.copy(O.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/G.x),r.x=s.x*G.x,O.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/G.y),r.y=s.y*G.y,O.mapSize.y=s.y));let B=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=B,O.map===null||b===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===oa){if(D.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new zn(r.x,r.y,{format:br,type:xi,minFilter:jt,magFilter:jt,generateMipmaps:!1}),O.map.texture.name=D.name+".shadowMap",O.map.depthTexture=new Zi(r.x,r.y,yn),O.map.depthTexture.name=D.name+".shadowMapDepth",O.map.depthTexture.format=Ei,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Nt,O.map.depthTexture.magFilter=Nt}else D.isPointLight?(O.map=new Go(r.x),O.map.depthTexture=new ho(r.x,gi)):(O.map=new zn(r.x,r.y),O.map.depthTexture=new Zi(r.x,r.y,gi)),O.map.depthTexture.name=D.name+".shadowMap",O.map.depthTexture.format=Ei,this.type===os?(O.map.depthTexture.compareFunction=B?Md:Sd,O.map.depthTexture.minFilter=jt,O.map.depthTexture.magFilter=jt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Nt,O.map.depthTexture.magFilter=Nt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let L=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();D.isPointLight!==!0&&O.updateMatrices(D,M);let q=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let Y=0;Y<L;Y++){let oe=O.getCamera(Y);if(D.isPointLight){let Z=O.camera,re=O.matrix,ce=D.distance||Z.far;ce!==Z.far&&(Z.far=ce,Z.updateProjectionMatrix()),zo.setFromMatrixPosition(D.matrixWorld),Z.position.copy(zo),Ud.copy(Z.position),Ud.add(zS[Y]),Z.up.copy(HS[Y]),Z.lookAt(Ud),Z.updateMatrixWorld(),re.makeTranslation(-zo.x,-zo.y,-zo.z),Ig.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Ig,Z.coordinateSystem,Z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(O.map),i.clear());let Z=O.getViewport(Y);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),U.viewport(a)}n=O.getFrustum(Y),S(x,M,oe,D,q,this.type)}O.isPointLightShadow!==!0&&this.type===oa&&_(O,M),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(F,C,I)};function _(y,x){let M=e.update(v);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new zn(r.x,r.y,{format:br,type:xi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,M,h,v,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,M,p,v,null)}function T(y,x,M,F){let C=null,I=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)C=I;else if(C=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=C.uuid,b=x.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let E=R[b];E===void 0&&(E=C.clone(),R[b]=E,x.addEventListener("dispose",w)),C=E}if(C.visible=x.visible,C.wireframe=x.wireframe,F===oa?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=M}return C}function S(y,x,M,F,C,I){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===oa)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let R=e.update(y),E=y.material;if(Array.isArray(E)){let D=R.groups;for(let O=0,G=D.length;O<G;O++){let B=D[O],L=E[B.materialIndex];if(L&&L.visible){let q=T(y,L,F,I);y.onBeforeShadow(i,y,x,M,R,q,B),i.renderBufferDirect(M,null,R,q,y,B),y.onAfterShadow(i,y,x,M,R,q,B)}}}else if(E.visible){let D=T(y,E,F,I);y.onBeforeShadow(i,y,x,M,R,D,null),i.renderBufferDirect(M,null,R,D,y,null),y.onAfterShadow(i,y,x,M,R,D,null)}}let b=y.children;for(let R=0,E=b.length;R<E;R++)S(b[R],x,M,F,C,I)}function w(y){y.target.removeEventListener("dispose",w);for(let M in c){let F=c[M],C=y.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function VS(i,e){function t(){let z=!1,fe=new pt,ge=null,we=new pt(0,0,0,0);return{setMask:function(Re){ge!==Re&&!z&&(i.colorMask(Re,Re,Re,Re),ge=Re)},setLocked:function(Re){z=Re},setClear:function(Re,Le,Qe,xe,it){it===!0&&(Re*=xe,Le*=xe,Qe*=xe),fe.set(Re,Le,Qe,xe),we.equals(fe)===!1&&(i.clearColor(Re,Le,Qe,xe),we.copy(fe))},reset:function(){z=!1,ge=null,we.set(-1,0,0,0)}}}function n(){let z=!1,fe=!1,ge=null,we=null,Re=null;return{setReversed:function(Le){if(fe!==Le){let Qe=e.get("EXT_clip_control");Le?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),fe=Le;let xe=Re;Re=null,this.setClear(xe)}},getReversed:function(){return fe},setTest:function(Le){Le?V(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(Le){ge!==Le&&!z&&(i.depthMask(Le),ge=Le)},setFunc:function(Le){if(fe&&(Le=ag[Le]),we!==Le){switch(Le){case ec:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case nc:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case ic:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Le}},setLocked:function(Le){z=Le},setClear:function(Le){Re!==Le&&(Re=Le,fe&&(Le=1-Le),i.clearDepth(Le))},reset:function(){z=!1,ge=null,we=null,Re=null,fe=!1}}}function r(){let z=!1,fe=null,ge=null,we=null,Re=null,Le=null,Qe=null,xe=null,it=null;return{setTest:function(Xe){z||(Xe?V(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Xe){fe!==Xe&&!z&&(i.stencilMask(Xe),fe=Xe)},setFunc:function(Xe,Ie,st){(ge!==Xe||we!==Ie||Re!==st)&&(i.stencilFunc(Xe,Ie,st),ge=Xe,we=Ie,Re=st)},setOp:function(Xe,Ie,st){(Le!==Xe||Qe!==Ie||xe!==st)&&(i.stencilOp(Xe,Ie,st),Le=Xe,Qe=Ie,xe=st)},setLocked:function(Xe){z=Xe},setClear:function(Xe){it!==Xe&&(i.clearStencil(Xe),it=Xe)},reset:function(){z=!1,fe=null,ge=null,we=null,Re=null,Le=null,Qe=null,xe=null,it=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,f={},u={},h={},p=new WeakMap,d=[],v=null,g=!1,m=null,_=null,T=null,S=null,w=null,y=null,x=null,M=new Be(0,0,0),F=0,C=!1,I=null,U=null,b=null,R=null,E=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=G>=2);let L=null,q={},Y=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),Z=new pt().fromArray(Y),re=new pt().fromArray(oe);function ce(z,fe,ge,we){let Re=new Uint8Array(4),Le=i.createTexture();i.bindTexture(z,Le),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<ge;Qe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(fe+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return Le}let K={};K[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),V(i.DEPTH_TEST),a.setFunc(Ws),be(!1),me(ed),V(i.CULL_FACE),Pe(ls);function V(z){f[z]!==!0&&(i.enable(z),f[z]=!0)}function $(z){f[z]!==!1&&(i.disable(z),f[z]=!1)}function te(z,fe){return z===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===fe&&h[i.READ_FRAMEBUFFER]===fe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,fe),h[i.DRAW_FRAMEBUFFER]=fe,h[i.READ_FRAMEBUFFER]=fe,!0):h[z]===fe?!1:(i.bindFramebuffer(z,fe),h[z]=fe,!0)}function Q(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),h[z]||null}function J(z,fe){let ge=d,we=!1;if(z){ge=p.get(fe),ge===void 0&&(ge=[],p.set(fe,ge));let Re=z.textures;if(ge.length!==Re.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,Qe=Re.length;Le<Qe;Le++)ge[Le]=i.COLOR_ATTACHMENT0+Le;ge.length=Re.length,we=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,we=!0);we&&i.drawBuffers(ge)}function ne(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let pe={[cs]:i.FUNC_ADD,[Tm]:i.FUNC_SUBTRACT,[Am]:i.FUNC_REVERSE_SUBTRACT};pe[Em]=i.MIN,pe[Cm]=i.MAX;let Ue={[Rm]:i.ZERO,[Pm]:i.ONE,[Lm]:i.SRC_COLOR,[rd]:i.SRC_ALPHA,[Om]:i.SRC_ALPHA_SATURATE,[Um]:i.DST_COLOR,[Dm]:i.DST_ALPHA,[Im]:i.ONE_MINUS_SRC_COLOR,[sd]:i.ONE_MINUS_SRC_ALPHA,[Fm]:i.ONE_MINUS_DST_COLOR,[Nm]:i.ONE_MINUS_DST_ALPHA,[Bm]:i.CONSTANT_COLOR,[km]:i.ONE_MINUS_CONSTANT_COLOR,[zm]:i.CONSTANT_ALPHA,[Hm]:i.ONE_MINUS_CONSTANT_ALPHA};function Pe(z,fe,ge,we,Re,Le,Qe,xe,it,Xe){if(z===ls){g===!0&&($(i.BLEND),g=!1);return}if(g===!1&&(V(i.BLEND),g=!0),z!==wm){if(z!==m||Xe!==C){if((_!==cs||w!==cs)&&(i.blendEquation(i.FUNC_ADD),_=cs,w=cs),Xe)switch(z){case la:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case td:i.blendFunc(i.ONE,i.ONE);break;case nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case id:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",z);break}else switch(z){case la:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case td:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nd:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case id:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",z);break}T=null,S=null,y=null,x=null,M.set(0,0,0),F=0,m=z,C=Xe}return}Re=Re||fe,Le=Le||ge,Qe=Qe||we,(fe!==_||Re!==w)&&(i.blendEquationSeparate(pe[fe],pe[Re]),_=fe,w=Re),(ge!==T||we!==S||Le!==y||Qe!==x)&&(i.blendFuncSeparate(Ue[ge],Ue[we],Ue[Le],Ue[Qe]),T=ge,S=we,y=Le,x=Qe),(xe.equals(M)===!1||it!==F)&&(i.blendColor(xe.r,xe.g,xe.b,it),M.copy(xe),F=it),m=z,C=!1}function He(z,fe){z.side===zt?$(i.CULL_FACE):V(i.CULL_FACE);let ge=z.side===an;fe&&(ge=!ge),be(ge),z.blending===la&&z.transparent===!1?Pe(ls):Pe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let we=z.stencilWrite;o.setTest(we),we&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Te(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(z){I!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),I=z)}function me(z){z!==Sm?(V(i.CULL_FACE),z!==U&&(z===ed?i.cullFace(i.BACK):z===Mm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),U=z}function _e(z){z!==b&&(O&&i.lineWidth(z),b=z)}function Te(z,fe,ge){z?(V(i.POLYGON_OFFSET_FILL),(R!==fe||E!==ge)&&(R=fe,E=ge,a.getReversed()&&(fe=-fe,ge=-ge),i.polygonOffset(fe,ge))):$(i.POLYGON_OFFSET_FILL)}function Ge(z){z?V(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function je(z){z===void 0&&(z=i.TEXTURE0+D-1),L!==z&&(i.activeTexture(z),L=z)}function W(z,fe,ge){ge===void 0&&(L===null?ge=i.TEXTURE0+D-1:ge=L);let we=q[ge];we===void 0&&(we={type:void 0,texture:void 0},q[ge]=we),(we.type!==z||we.texture!==fe)&&(L!==ge&&(i.activeTexture(ge),L=ge),i.bindTexture(z,fe||K[z]),we.type=z,we.texture=fe)}function yt(){let z=q[L];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(z){Je("WebGLState:",z)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(z){Je("WebGLState:",z)}}function ve(){try{i.texSubImage2D(...arguments)}catch(z){Je("WebGLState:",z)}}function It(){try{i.texSubImage3D(...arguments)}catch(z){Je("WebGLState:",z)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Je("WebGLState:",z)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Je("WebGLState:",z)}}function N(){try{i.texStorage2D(...arguments)}catch(z){Je("WebGLState:",z)}}function A(){try{i.texStorage3D(...arguments)}catch(z){Je("WebGLState:",z)}}function j(){try{i.texImage2D(...arguments)}catch(z){Je("WebGLState:",z)}}function he(){try{i.texImage3D(...arguments)}catch(z){Je("WebGLState:",z)}}function de(z){return u[z]!==void 0?u[z]:i.getParameter(z)}function Me(z,fe){u[z]!==fe&&(i.pixelStorei(z,fe),u[z]=fe)}function Se(z){Z.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Z.copy(z))}function se(z){re.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),re.copy(z))}function le(z,fe){let ge=c.get(fe);ge===void 0&&(ge=new WeakMap,c.set(fe,ge));let we=ge.get(z);we===void 0&&(we=i.getUniformBlockIndex(fe,z.name),i.uniformBlockBinding(fe,we,we),ge.set(z,we))}function ye(z,fe,ge){let Re=c.get(fe).get(z);l[Re]!==ge&&(i.bindBufferBase(i.UNIFORM_BUFFER,Re,ge),l[Re]=ge)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},L=null,q={},h={},l={},p=new WeakMap,d=[],v=null,g=!1,m=null,_=null,T=null,S=null,w=null,y=null,x=null,M=new Be(0,0,0),F=0,C=!1,I=null,U=null,b=null,R=null,E=null,Z.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:V,disable:$,bindFramebuffer:te,getBoundFramebuffer:Q,drawBuffers:J,useProgram:ne,setBlending:Pe,setMaterial:He,setFlipSided:be,setCullFace:me,setLineWidth:_e,setPolygonOffset:Te,setScissorTest:Ge,activeTexture:je,bindTexture:W,unbindTexture:yt,compressedTexImage2D:We,compressedTexImage3D:rt,texImage2D:j,texImage3D:he,pixelStorei:Me,getParameter:de,updateUBOMapping:le,uniformBlockBinding:ye,texStorage2D:N,texStorage3D:A,texSubImage2D:ve,texSubImage3D:It,compressedTexSubImage2D:ue,compressedTexSubImage3D:Ae,scissor:Se,viewport:se,reset:Oe}}function WS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,f=new WeakMap,u=new Set,h,p=new WeakMap,d=new Set,v=new FinalizationRegistry(N=>d.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,A){return g?new OffscreenCanvas(N,A):Xs("canvas")}function _(N,A,j){let he=1,de=Ae(N);if((de.width>j||de.height>j)&&(he=j/Math.max(de.width,de.height)),he<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Me=Math.floor(he*de.width),Se=Math.floor(he*de.height);h===void 0&&(h=m(Me,Se));let se=A?m(Me,Se):h;return se.width=Me,se.height=Se,se.getContext("2d").drawImage(N,0,0,Me,Se),Ye("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Me+"x"+Se+")."),se}else return"data"in N&&Ye("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),N;return N}function T(N){return N.type===yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){i.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,A,j,he,de,Me=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Se;he&&(Se=e.get("EXT_texture_norm16"),Se||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=A;if(A===i.RED&&(j===i.FLOAT&&(se=i.R32F),j===i.HALF_FLOAT&&(se=i.R16F),j===i.UNSIGNED_BYTE&&(se=i.R8),j===i.UNSIGNED_SHORT&&Se&&(se=Se.R16_EXT),j===i.SHORT&&Se&&(se=Se.R16_SNORM_EXT)),A===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.R8UI),j===i.UNSIGNED_SHORT&&(se=i.R16UI),j===i.UNSIGNED_INT&&(se=i.R32UI),j===i.BYTE&&(se=i.R8I),j===i.SHORT&&(se=i.R16I),j===i.INT&&(se=i.R32I)),A===i.RG&&(j===i.FLOAT&&(se=i.RG32F),j===i.HALF_FLOAT&&(se=i.RG16F),j===i.UNSIGNED_BYTE&&(se=i.RG8),j===i.UNSIGNED_SHORT&&Se&&(se=Se.RG16_EXT),j===i.SHORT&&Se&&(se=Se.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.RG8UI),j===i.UNSIGNED_SHORT&&(se=i.RG16UI),j===i.UNSIGNED_INT&&(se=i.RG32UI),j===i.BYTE&&(se=i.RG8I),j===i.SHORT&&(se=i.RG16I),j===i.INT&&(se=i.RG32I)),A===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.RGB8UI),j===i.UNSIGNED_SHORT&&(se=i.RGB16UI),j===i.UNSIGNED_INT&&(se=i.RGB32UI),j===i.BYTE&&(se=i.RGB8I),j===i.SHORT&&(se=i.RGB16I),j===i.INT&&(se=i.RGB32I)),A===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),j===i.UNSIGNED_INT&&(se=i.RGBA32UI),j===i.BYTE&&(se=i.RGBA8I),j===i.SHORT&&(se=i.RGBA16I),j===i.INT&&(se=i.RGBA32I)),A===i.RGB&&(j===i.UNSIGNED_SHORT&&Se&&(se=Se.RGB16_EXT),j===i.SHORT&&Se&&(se=Se.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),A===i.RGBA){let le=Me?to:ct.getTransfer(de);j===i.FLOAT&&(se=i.RGBA32F),j===i.HALF_FLOAT&&(se=i.RGBA16F),j===i.UNSIGNED_BYTE&&(se=le===Mt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Se&&(se=Se.RGBA16_EXT),j===i.SHORT&&Se&&(se=Se.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(N,A){let j;return N?A===null||A===gi||A===fs?j=i.DEPTH24_STENCIL8:A===yn?j=i.DEPTH32F_STENCIL8:A===fa&&(j=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===gi||A===fs?j=i.DEPTH_COMPONENT24:A===yn?j=i.DEPTH_COMPONENT32F:A===fa&&(j=i.DEPTH_COMPONENT16),j}function M(N,A){return T(N)===!0||N.isFramebufferTexture&&N.minFilter!==Nt&&N.minFilter!==jt?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function F(N){let A=new WeakRef(N);n.get(N).__ref=A,d.add(A),v.register(N,A,A)}function C(N){let A=n.get(N).__ref;A!==void 0&&(d.delete(A),v.unregister(A))}function I(N){b(N.target)}function U(N){R(N.target)}function b(N){N.removeEventListener("dispose",I),C(N),D(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&u.delete(N)}function R(N){N.removeEventListener("dispose",U),C(N),G(N)}function E(){for(let N of d){let A=N.deref();A!==void 0&&(A.isRenderTarget===!0?R(A):b(A))}d.clear(),u.clear()}function D(N){let A=n.get(N);if(A.__webglInit===void 0)return;let j=N.source,he=p.get(j);if(he){let de=he[A.__cacheKey];de.usedTimes--,de.usedTimes===0&&O(N),Object.keys(he).length===0&&p.delete(j)}n.remove(N)}function O(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let j=N.source,he=p.get(j);delete he[A.__cacheKey],a.memory.textures--}function G(N){let A=n.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();let j=N.depthTexture;if(j&&j.renderTarget===N&&b(j),N.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(A.__webglFramebuffer[de]))for(let Me=0;Me<A.__webglFramebuffer[de].length;Me++)i.deleteFramebuffer(A.__webglFramebuffer[de][Me]);else i.deleteFramebuffer(A.__webglFramebuffer[de]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[de])}else{if(Array.isArray(A.__webglFramebuffer))for(let de=0;de<A.__webglFramebuffer.length;de++)i.deleteFramebuffer(A.__webglFramebuffer[de]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let de=0;de<A.__webglColorRenderbuffer.length;de++)A.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[de]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let he=N.textures;for(let de=0,Me=he.length;de<Me;de++){let Se=n.get(he[de]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(he[de])}n.remove(N)}let B=0;function L(){B=0}function q(){return B}function Y(N){B=N}function oe(){let N=B;return N>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,N}function Z(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function re(N,A){let j=n.get(N);if(N.isVideoTexture&&It(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let he=N.image;if(he===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(j,N,A);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+A)}function ce(N,A){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){Pe(j,N,A);return}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+A)}function K(N,A){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){Pe(j,N,A);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+A)}function V(N,A){let j=n.get(N);if(N.version>0&&j.__version!==N.version){He(j,N,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+A)}let $={[kn]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Ai]:i.MIRRORED_REPEAT},te={[Nt]:i.NEAREST,[ca]:i.NEAREST_MIPMAP_NEAREST,[Lo]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[Pc]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Q={[jm]:i.NEVER,[bd]:i.ALWAYS,[Qm]:i.LESS,[Sd]:i.LEQUAL,[eg]:i.EQUAL,[Md]:i.GEQUAL,[tg]:i.GREATER,[ng]:i.NOTEQUAL};function J(N,A){let j=A.magFilter,he=A.minFilter;if(A.type===yn&&A.format!==Ei&&A.format!==Di&&e.has("OES_texture_float_linear")===!1&&((j!==Nt||he!==Nt&&he!==ca)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Nt,he=he!==Nt&&he!==jt&&A.mipmaps.length>0?ca:Nt),i.texParameteri(N,i.TEXTURE_WRAP_S,$[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,$[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,$[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,te[j]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,te[he]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Q[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Nt||A.minFilter!==Lo&&A.minFilter!==jn||A.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ne(N,A){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",I),F(A));let he=A.source,de=p.get(he);de===void 0&&(de={},p.set(he,de));let Me=Z(A);if(Me!==N.__cacheKey){de[Me]===void 0&&(de[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),de[Me].usedTimes++;let Se=de[N.__cacheKey];Se!==void 0&&(de[N.__cacheKey].usedTimes--,Se.usedTimes===0&&O(A)),N.__cacheKey=Me,N.__webglTexture=de[Me].texture}return j}function pe(N,A,j){return Math.floor(Math.floor(N/j)/A)}function Ue(N,A,j,he){let Me=N.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,j,he,A.data);else{Me.sort((Oe,z)=>Oe.start-z.start);let Se=0;for(let Oe=1;Oe<Me.length;Oe++){let z=Me[Se],fe=Me[Oe],ge=z.start+z.count,we=pe(fe.start,A.width,4),Re=pe(z.start,A.width,4);fe.start<=ge+1&&we===Re&&pe(fe.start+fe.count-1,A.width,4)===we?z.count=Math.max(z.count,fe.start+fe.count-z.start):(++Se,Me[Se]=fe)}Me.length=Se+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Oe=0,z=Me.length;Oe<z;Oe++){let fe=Me[Oe],ge=Math.floor(fe.start/4),we=Math.ceil(fe.count/4),Re=ge%A.width,Le=Math.floor(ge/A.width),Qe=we,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,Re,Le,Qe,xe,j,he,A.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function Pe(N,A,j){let he=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(he=i.TEXTURE_3D);let de=ne(N,A),Me=A.source;t.bindTexture(he,N.__webglTexture,i.TEXTURE0+j);let Se=n.get(Me);if(Me.version!==Se.__version||de===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let xe=ct.getPrimaries(ct.workingColorSpace),it=A.colorSpace===rr?null:ct.getPrimaries(A.colorSpace),Xe=A.colorSpace===rr||xe===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let le=_(A.image,!1,r.maxTextureSize);le=ue(A,le);let ye=s.convert(A.format,A.colorSpace),Oe=s.convert(A.type),z=y(A.internalFormat,ye,Oe,A.normalized,A.colorSpace,A.isVideoTexture);J(he,A);let fe,ge=A.mipmaps,we=A.isVideoTexture!==!0,Re=Se.__version===void 0||de===!0,Le=Me.dataReady,Qe=M(A,le);if(A.isDepthTexture)z=x(A.format===Di,A.type),Re&&(we?t.texStorage2D(i.TEXTURE_2D,1,z,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,z,le.width,le.height,0,ye,Oe,null));else if(A.isDataTexture)if(ge.length>0){we&&Re&&t.texStorage2D(i.TEXTURE_2D,Qe,z,ge[0].width,ge[0].height);for(let xe=0,it=ge.length;xe<it;xe++)fe=ge[xe],we?Le&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,fe.width,fe.height,ye,Oe,fe.data):t.texImage2D(i.TEXTURE_2D,xe,z,fe.width,fe.height,0,ye,Oe,fe.data);A.generateMipmaps=!1}else we?(Re&&t.texStorage2D(i.TEXTURE_2D,Qe,z,le.width,le.height),Le&&Ue(A,le,ye,Oe)):t.texImage2D(i.TEXTURE_2D,0,z,le.width,le.height,0,ye,Oe,le.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){we&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,z,ge[0].width,ge[0].height,le.depth);for(let xe=0,it=ge.length;xe<it;xe++)if(fe=ge[xe],A.format!==Qn)if(ye!==null)if(we){if(Le)if(A.layerUpdates.size>0){let Xe=Dd(fe.width,fe.height,A.format,A.type);for(let Ie of A.layerUpdates){let st=fe.data.subarray(Ie*Xe/fe.data.BYTES_PER_ELEMENT,(Ie+1)*Xe/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ie,fe.width,fe.height,1,ye,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,fe.width,fe.height,le.depth,ye,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,z,fe.width,fe.height,le.depth,0,fe.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,fe.width,fe.height,le.depth,ye,Oe,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,z,fe.width,fe.height,le.depth,0,ye,Oe,fe.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{we&&Re&&t.texStorage2D(i.TEXTURE_2D,Qe,z,ge[0].width,ge[0].height);for(let xe=0,it=ge.length;xe<it;xe++)fe=ge[xe],A.format!==Qn?ye!==null?we?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,fe.width,fe.height,ye,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,z,fe.width,fe.height,0,fe.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Le&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,fe.width,fe.height,ye,Oe,fe.data):t.texImage2D(i.TEXTURE_2D,xe,z,fe.width,fe.height,0,ye,Oe,fe.data)}else if(A.isDataArrayTexture)if(we){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,z,le.width,le.height,le.depth),Le)if(A.layerUpdates.size>0){let xe=Dd(le.width,le.height,A.format,A.type);for(let it of A.layerUpdates){let Xe=le.data.subarray(it*xe/le.data.BYTES_PER_ELEMENT,(it+1)*xe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,le.width,le.height,1,ye,Oe,Xe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ye,Oe,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,le.width,le.height,le.depth,0,ye,Oe,le.data);else if(A.isData3DTexture)we?(Re&&t.texStorage3D(i.TEXTURE_3D,Qe,z,le.width,le.height,le.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ye,Oe,le.data)):t.texImage3D(i.TEXTURE_3D,0,z,le.width,le.height,le.depth,0,ye,Oe,le.data);else if(A.isFramebufferTexture){if(Re)if(we)t.texStorage2D(i.TEXTURE_2D,Qe,z,le.width,le.height);else{let xe=le.width,it=le.height;for(let Xe=0;Xe<Qe;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,z,xe,it,0,ye,Oe,null),xe>>=1,it>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==xe){xe.appendChild(le),u.add(A),xe.onpaint=st=>{let Qt=st.changedElements;for(let oi of u)Qt.includes(oi.image)&&(oi.needsUpdate=!0)},xe.requestPaint();return}let it;try{it=xe.getElementImageDefaultSize(le)}catch(st){if(st.name!=="InvalidStateError")throw st;xe.requestPaint();return}let Xe=Math.ceil(it.width),Ie=Math.ceil(it.height);if(Xe===0||Ie===0)return;(Re||N.__width!==Xe||N.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xe,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Xe,N.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:Xe,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(we&&Re){let xe=Ae(ge[0]);t.texStorage2D(i.TEXTURE_2D,Qe,z,xe.width,xe.height)}for(let xe=0,it=ge.length;xe<it;xe++)fe=ge[xe],we?Le&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ye,Oe,fe):t.texImage2D(i.TEXTURE_2D,xe,z,ye,Oe,fe);A.generateMipmaps=!1}else if(we){if(Re){let xe=Ae(le);t.texStorage2D(i.TEXTURE_2D,Qe,z,xe.width,xe.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Oe,le)}else t.texImage2D(i.TEXTURE_2D,0,z,ye,Oe,le);T(A)&&A.mipmapsAutoUpdate===!0&&S(he),Se.__version=Me.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function He(N,A,j){if(A.image.length!==6)return;let he=ne(N,A),de=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+j);let Me=n.get(de);if(de.version!==Me.__version||he===!0){t.activeTexture(i.TEXTURE0+j);let Se=ct.getPrimaries(ct.workingColorSpace),se=A.colorSpace===rr?null:ct.getPrimaries(A.colorSpace),le=A.colorSpace===rr||Se===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let ye=A.isCompressedTexture||A.image[0].isCompressedTexture,Oe=A.image[0]&&A.image[0].isDataTexture,z=[];for(let Ie=0;Ie<6;Ie++)!ye&&!Oe?z[Ie]=_(A.image[Ie],!0,r.maxCubemapSize):z[Ie]=Oe?A.image[Ie].image:A.image[Ie],z[Ie]=ue(A,z[Ie]);let fe=z[0],ge=s.convert(A.format,A.colorSpace),we=s.convert(A.type),Re=y(A.internalFormat,ge,we,A.normalized,A.colorSpace),Le=A.isVideoTexture!==!0,Qe=Me.__version===void 0||he===!0,xe=de.dataReady,it=M(A,fe);J(i.TEXTURE_CUBE_MAP,A);let Xe;if(A.isDepthTexture){if(Re=x(A.format===Di,A.type),Qe)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,fe.width,fe.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Re,fe.width,fe.height,0,ge,we,null)}else if(ye){Le&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Re,fe.width,fe.height);for(let Ie=0;Ie<6;Ie++){Xe=z[Ie].mipmaps;for(let st=0;st<Xe.length;st++){let Qt=Xe[st];A.format!==Qn?ge!==null?Le?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st,0,0,Qt.width,Qt.height,ge,Qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st,Re,Qt.width,Qt.height,0,Qt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st,0,0,Qt.width,Qt.height,ge,we,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st,Re,Qt.width,Qt.height,0,ge,we,Qt.data)}}}else{if(Xe=A.mipmaps,Le&&Qe){Xe.length>0&&it++;let Ie=Ae(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Re,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Oe){Le?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,z[Ie].width,z[Ie].height,ge,we,z[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Re,z[Ie].width,z[Ie].height,0,ge,we,z[Ie].data);for(let st=0;st<Xe.length;st++){let oi=Xe[st].image[Ie].image;Le?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st+1,0,0,oi.width,oi.height,ge,we,oi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st+1,Re,oi.width,oi.height,0,ge,we,oi.data)}}else{Le?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ge,we,z[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Re,ge,we,z[Ie]);for(let st=0;st<Xe.length;st++){let Qt=Xe[st];Le?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st+1,0,0,ge,we,Qt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st+1,Re,ge,we,Qt.image[Ie])}}}T(A)&&A.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Me.__version=de.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function be(N,A,j,he,de,Me){let Se=s.convert(j.format,j.colorSpace),se=s.convert(j.type),le=y(j.internalFormat,Se,se,j.normalized,j.colorSpace),ye=n.get(A),Oe=n.get(j);if(Oe.__renderTarget=A,!ye.__hasExternalTextures){let z=Math.max(1,A.width>>Me),fe=Math.max(1,A.height>>Me);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Me,le,z,fe,A.depth,0,Se,se,null):t.texImage2D(de,Me,le,z,fe,0,Se,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ve(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,de,Oe.__webglTexture,0,rt(A)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,de,Oe.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(N,A,j){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let he=A.depthTexture,de=he&&he.isDepthTexture?he.type:null,Me=x(A.stencilBuffer,de),Se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(A),Me,A.width,A.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(A),Me,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Me,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,N)}else{let he=A.textures;for(let de=0;de<he.length;de++){let Me=he[de],Se=s.convert(Me.format,Me.colorSpace),se=s.convert(Me.type),le=y(Me.internalFormat,Se,se,Me.normalized,Me.colorSpace);ve(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(A),le,A.width,A.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(A),le,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,le,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(N,A,j){let he=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(A.depthTexture);de.__renderTarget=A;let Me=he?A.depthTexture.image[0]:A.depthTexture.image;(!de.__webglTexture||Me.width!==A.width||Me.height!==A.height)&&(Me.width=A.width,Me.height=A.height,A.depthTexture.needsUpdate=!0),he?V(A.depthTexture,0):re(A.depthTexture,0);let Se=de.__webglTexture,se=rt(A),le=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,ye=A.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ei)ve(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,le,Se,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,le,Se,0);else if(A.depthTexture.format===Di)ve(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,le,Se,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,le,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(N){let A=n.get(N),j=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let he=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),he){let de=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,he.removeEventListener("dispose",de)};he.addEventListener("dispose",de),A.__depthDisposeCallback=de}A.__boundDepthTexture=he}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(j)for(let he=0;he<6;he++)_e(A.__webglFramebuffer[he],N,he);else N.texture.mipmaps.length>0?_e(A.__webglFramebuffer[0],N,0):_e(A.__webglFramebuffer,N,0);else if(j){A.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[he]),A.__webglDepthbuffer[he]===void 0)A.__webglDepthbuffer[he]=i.createRenderbuffer(),me(A.__webglDepthbuffer[he],N,!1);else{let de=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Me)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),me(A.__webglDepthbuffer,N,!1);else{let de=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(N,A,j){let he=n.get(N);A!==void 0&&be(he.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Te(N)}function je(N){let A=N.texture,j=n.get(N),he=n.get(A);N.addEventListener("dispose",U),F(N);let de=N.textures,Me=N.isWebGLCubeRenderTarget===!0,Se=de.length>1;if(Se||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=A.version,a.memory.textures++),Me){j.__webglFramebuffer=[];for(let se=0;se<6;se++)if(A.mipmaps.length>0){j.__webglFramebuffer[se]=[];for(let le=0;le<A.mipmaps.length;le++)j.__webglFramebuffer[se][le]=i.createFramebuffer()}else j.__webglFramebuffer[se]=i.createFramebuffer()}else{if(A.mipmaps.length>0){j.__webglFramebuffer=[];for(let se=0;se<A.mipmaps.length;se++)j.__webglFramebuffer[se]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Se)for(let se=0,le=de.length;se<le;se++){let ye=n.get(de[se]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&ve(N)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let se=0;se<de.length;se++){let le=de[se];j.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[se]);let ye=s.convert(le.format,le.colorSpace),Oe=s.convert(le.type),z=y(le.internalFormat,ye,Oe,le.normalized,le.colorSpace,N.isXRRenderTarget===!0),fe=rt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,z,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,j.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),me(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),J(i.TEXTURE_CUBE_MAP,A);for(let se=0;se<6;se++)if(A.mipmaps.length>0)for(let le=0;le<A.mipmaps.length;le++)be(j.__webglFramebuffer[se][le],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,le);else be(j.__webglFramebuffer[se],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);T(A)?S(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let se=0,le=de.length;se<le;se++){let ye=de[se],Oe=n.get(ye),z=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,Oe.__webglTexture),J(z,ye),be(j.__webglFramebuffer,N,ye,i.COLOR_ATTACHMENT0+se,z,0),T(ye)&&S(z)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(se=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,he.__webglTexture),J(se,A),A.mipmaps.length>0)for(let le=0;le<A.mipmaps.length;le++)be(j.__webglFramebuffer[le],N,A,i.COLOR_ATTACHMENT0,se,le);else be(j.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,se,0);T(A)?S(se):A.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Te(N)}function W(N){let A=N.textures;for(let j=0,he=A.length;j<he;j++){let de=A[j];if(T(de)&&de.mipmapsAutoUpdate===!0){let Me=w(N),Se=n.get(de).__webglTexture;t.bindTexture(Me,Se),S(Me),t.unbindTexture()}}}let yt=[];function We(N){if(N.samples>0){if(ve(N)===!1){let A=N.textures,j=N.width,he=N.height,de=i.COLOR_BUFFER_BIT,Me=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(N),se=A.length>1;if(se)for(let ye=0;ye<A.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ye=0;ye<A.length;ye++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);let Oe=n.get(A[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,j,he,0,0,j,he,de,i.NEAREST),l===!0&&(yt.length=0,yt.push(i.COLOR_ATTACHMENT0+ye),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&yt.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let ye=0;ye<A.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);let Oe=n.get(A[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function rt(N){return Math.min(r.maxSamples,N.samples)}function ve(N){let A=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function It(N){let A=a.render.frame;f.get(N)!==A&&(f.set(N,A),N.update())}function ue(N,A){let j=N.colorSpace,he=N.format,de=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==En&&j!==rr&&(ct.getTransfer(j)===Mt?(he!==Qn||de!==Ln)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",j)),A}function Ae(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=L,this.getTextureUnits=q,this.setTextureUnits=Y,this.setTexture2D=re,this.setTexture2DArray=ce,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=Ge,this.setupRenderTarget=je,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ve,this.dispose=E}function qS(i,e){function t(n,r=rr){let s,a=ct.getTransfer(r);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pd)return i.BYTE;if(n===md)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===_d)return i.ALPHA;if(n===vd)return i.RGB;if(n===Qn)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===ua)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===br)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Fc)return i.RGBA_INTEGER;if(n===Io||n===Do||n===No||n===Uo)if(a===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Io)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Io)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oc||n===Bc||n===kc||n===zc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Oc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc||n===qc||n===Fo||n===Xc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Hc||n===Gc)return a===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Vc)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wc)return s.COMPRESSED_R11_EAC;if(n===qc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Fo)return s.COMPRESSED_RG11_EAC;if(n===Xc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yc||n===$c||n===Kc||n===Zc||n===Jc||n===jc||n===Qc||n===ef||n===tf||n===nf||n===rf||n===sf||n===af||n===of)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Yc)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$c)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qc)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ef)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tf)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nf)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rf)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sf)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===af)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===of)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lf||n===cf||n===ff)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===lf)return a===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ff)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uf||n===df||n===Oo||n===hf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===uf)return s.COMPRESSED_RED_RGTC1_EXT;if(n===df)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var XS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YS=`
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

}`,Vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:XS,fragmentShader:YS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wd=class extends pi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,p=null,d=null,v=typeof XRWebGLBinding<"u",g=new Vd,m={},_=t.getContextAttributes(),T=null,S=null,w=[],y=[],x=new De,M=null,F=null,C=new Jt;C.viewport=new pt;let I=new Jt;I.viewport=new pt;let U=[C,I],b=new Ec,R=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=w[Z];return re===void 0&&(re=new Ks,w[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=w[Z];return re===void 0&&(re=new Ks,w[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=w[Z];return re===void 0&&(re=new Ks,w[Z]=re),re.getHandSpace()};function D(Z){let re=y.indexOf(Z.inputSource);if(re===-1)return;let ce=w[re];ce!==void 0&&(ce.update(Z.inputSource,Z.frame,c||a),ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",G);for(let Z=0;Z<w.length;Z++){let re=y[Z];re!==null&&(y[Z]=null,w[Z].disconnect(re))}R=null,E=null,g.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(T),p=null,h=null,u=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),F!==null){let Z=F.camera;Z.fov=F.fov,Z.zoom=F.zoom,Z.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",O),r.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,K=null,V=null;_.depth&&(V=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=_.stencil?Di:Ei,K=_.stencil?fs:gi);let $={colorFormat:t.RGBA8,depthFormat:V,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer($),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new zn(h.textureWidth,h.textureHeight,{format:Qn,type:Ln,depthTexture:new Zi(h.textureWidth,h.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new zn(p.framebufferWidth,p.framebufferHeight,{format:Qn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(Z){for(let re=0;re<Z.removed.length;re++){let ce=Z.removed[re],K=y.indexOf(ce);K>=0&&(y[K]=null,w[K].disconnect(ce))}for(let re=0;re<Z.added.length;re++){let ce=Z.added[re],K=y.indexOf(ce);if(K===-1){for(let $=0;$<w.length;$++)if($>=y.length){y.push(ce),K=$;break}else if(y[$]===null){y[$]=ce,K=$;break}if(K===-1)break}let V=w[K];V&&V.connect(ce)}}function B(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let re=Z.near,ce=Z.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),b.near=I.near=C.near=re,b.far=I.far=C.far=ce,(R!==b.near||E!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,E=b.far),b.layers.mask=Z.layers.mask|6,C.layers.mask=b.layers.mask&-5,I.layers.mask=b.layers.mask&-3;let K=Z.parent,V=b.cameras;B(b,K);for(let $=0;$<V.length;$++)B(V[$],K);b.projectionMatrix.copy(C.projectionMatrix),b.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&Z.isPerspectiveCamera&&(F={camera:Z,fov:Z.fov,zoom:Z.zoom}),L(Z,b,K)};function L(Z,re,ce){ce===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Yr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)},this.getCameraTexture=function(Z){return m[Z]};let q=null;function Y(Z,re){if(f=re.getViewerPose(c||a),d=re,f!==null){let ce=f.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let K=!1;ce.length!==b.cameras.length&&(b.cameras.length=0,K=!0);for(let Q=0;Q<ce.length;Q++){let J=ce[Q],ne=null;if(p!==null)ne=p.getViewport(J);else{let Ue=u.getViewSubImage(h,J);ne=Ue.viewport,Q===0&&(e.setRenderTargetTextures(S,Ue.colorTexture,Ue.depthStencilTexture),e.setRenderTarget(S))}let pe=U[Q];pe===void 0&&(pe=new Jt,pe.layers.enable(Q),pe.viewport=new pt,U[Q]=pe),pe.matrix.fromArray(J.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(J.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(ne.x,ne.y,ne.width,ne.height),Q===0&&(b.matrix.copy(pe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),K===!0&&b.cameras.push(pe)}let V=r.enabledFeatures;if(V&&V.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Q=u.getDepthInformation(ce[0]);Q&&Q.isValid&&Q.texture&&g.init(Q,r.renderState)}if(V&&V.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Q=0;Q<ce.length;Q++){let J=ce[Q].camera;if(J){let ne=m[J];ne||(ne=new po,m[J]=ne);let pe=u.getCameraImage(J);ne.sourceTexture=pe}}}}for(let ce=0;ce<w.length;ce++){let K=y[ce],V=w[ce];K!==null&&V!==void 0&&V.update(K,re,c||a)}q&&q(Z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),d=null}let oe=new Dg;oe.setAnimationLoop(Y),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}},$S=new tt,Vg=new nt;Vg.set(-1,0,0,0,1,0,0,0,1);function KS(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Pd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,_,T,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,S)):m.isMeshMatcapMaterial?(s(g,m),d(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===an&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===an&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),T=_.envMap,S=_.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4($S.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Vg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=T*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ZS(i,e,t,n){let r={},s={};function a(_,T){let S=T.program;n.uniformBlockBinding(_,S,r[_.id])}function o(_,T){let S=r[_.id];S===void 0&&(d(_),S=l(_),r[_.id]=S,_.addEventListener("dispose",g));let w=T.program;n.updateUBOMapping(_,w);let y=e.render.frame;s[_.id]!==y&&(c(_),s[_.id]=y)}function l(_){let T=i.createBuffer(),S=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(_){let T=r[_.id],S=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,x=S.length;y<x;y++){let M=S[y];if(Array.isArray(M))for(let F=0,C=M.length;F<C;F++)f(M[F],y,F,w);else f(M,y,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,T,S,w){if(h(_,T,S,w)===!0){let y=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let F=0;F<x.length;F++){let C=x[F],I=v(C,!0);u(C,_.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function u(_,T,S){typeof _=="number"||typeof _=="boolean"?T[S]=_:_.isMatrix3?(T[S]=_.elements[0],T[S+1]=_.elements[1],T[S+2]=_.elements[2],T[S+3]=0,T[S+4]=_.elements[3],T[S+5]=_.elements[4],T[S+6]=_.elements[5],T[S+7]=0,T[S+8]=_.elements[6],T[S+9]=_.elements[7],T[S+10]=_.elements[8],T[S+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-S),S):_.toArray(T,S)}function h(_,T,S,w){let y=_.value,x=T+"_"+S;if(Array.isArray(y)){w[x]===void 0&&(w[x]=[]);let M=w[x],F=!1;for(let C=0;C<y.length;C++)p(y[C],M,C)===!0&&(F=!0);return F}return p(y,w,x)}function p(_,T,S){if(T[S]===void 0)return typeof _=="number"||typeof _=="boolean"?T[S]=_:ArrayBuffer.isView(_)?T[S]=_.slice():T[S]=_.clone(),!0;{let w=T[S];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return T[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function d(_){let T=_.uniforms,S=0,w=16;for(let x=0,M=T.length;x<M;x++){let F=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,I=F.length;C<I;C++){let U=F[C],b=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(T[x])||Array.isArray(U.value),E=S;for(let O=0,G=b.length;O<G;O++){let B=b[O],L=v(B,R),q=S%w,Y=q%L.boundary,oe=q+Y;S+=Y,oe!==0&&w-oe<L.storage&&(S+=w-oe),O===0&&(E=S),S+=L.storage}let D=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new D((S-E)/Float32Array.BYTES_PER_ELEMENT),U.__offset=E}}let y=S%w;return y>0&&(S+=w-y),_.__size=S,_.__cache={},this}function v(_,T){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let T=_.target;T.removeEventListener("dispose",g),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function m(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:m}}var JS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function jS(){return Ui===null&&(Ui=new xr(JS,16,16,br,xi),Ui.name="DFG_LUT",Ui.minFilter=jt,Ui.magFilter=jt,Ui.wrapS=Kn,Ui.wrapT=Kn,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Sf=class{constructor(e={}){let{canvas:t=ig(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Ln}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let v=p,g=new Set([Fc,Uc,Nc]),m=new Set([Ln,gi,fa,fs,Ic,Dc]),_=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,x=[],M=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,U=null,b=null,R=null,E=null;this._outputColorSpace=gt;let D=0,O=0,G=null,B=-1,L=null,q=new pt,Y=new pt,oe=null,Z=new Be(0),re=0,ce=t.width,K=t.height,V=1,$=null,te=null,Q=new pt(0,0,ce,K),J=new pt(0,0,ce,K),ne=!1,pe=new _r,Ue=new fc,Pe=!1,He=!1,be=new tt,me=new H,_e=new pt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function je(){return G===null?V:1}let W=n;function yt(P,X){return t.getContext(P,X)}let We,rt,ve,It,ue,Ae,N,A,j,he,de,Me,Se,se,le,ye,Oe,z,fe,ge,we,Re,Le;try{let P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),W===null){let X="webgl2";if(W=yt(X,P),W===null)throw yt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(P){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Je("WebGLRenderer: "+P.message),P}function Qe(){We=new c1(W),We.init(),we=new qS(W,We),rt=new jy(W,We,e,we),ve=new VS(W,We),rt.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),b=W.createFramebuffer(),R=W.createFramebuffer(),E=W.createFramebuffer(),It=new d1(W),ue=new RS,Ae=new WS(W,We,ve,ue,rt,we,It),N=new l1(C),A=new u_(W),Re=new Zy(W,A),j=new f1(W,A,It,Re),he=new p1(W,j,A,Re,It),z=new h1(W,rt,Ae),le=new Qy(ue),de=new CS(C,N,We,rt,Re,le),Me=new KS(C,ue),Se=new LS,se=new OS(We),Oe=new Ky(C,N,ve,he,d,l),ye=new GS(C,he,rt),Le=new ZS(W,It,rt,ve),fe=new Jy(W,We,It),ge=new u1(W,We,It),It.programs=de.programs,C.capabilities=rt,C.extensions=We,C.properties=ue,C.renderLists=Se,C.shadowMap=ye,C.state=ve,C.info=It}v!==Ln&&(F=new g1(v,t.width,t.height,o,r,s));let xe=new Wd(C,W);this.xr=xe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let P=We.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=We.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(P){P===void 0||P===V||(V=P,this.setSize(ce,K,!1))},this.getSize=function(P){return P.set(ce,K)},this.setSize=function(P,X,ae=!0){if(xe.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=P,K=X,t.width=Math.floor(P*V),t.height=Math.floor(X*V),ae===!0&&(t.style.width=P+"px",t.style.height=X+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(ce*V,K*V).floor()},this.setDrawingBufferSize=function(P,X,ae){ce=P,K=X,V=ae,t.width=Math.floor(P*ae),t.height=Math.floor(X*ae),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,P,X)},this.setEffects=function(P){if(v===Ln){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let X=0;X<P.length;X++)if(P[X].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(q)},this.getViewport=function(P){return P.copy(Q)},this.setViewport=function(P,X,ae,ee){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,X,ae,ee),ve.viewport(q.copy(Q).multiplyScalar(je()).round())},this.getScissor=function(P){return P.copy(J)},this.setScissor=function(P,X,ae,ee){P.isVector4?J.set(P.x,P.y,P.z,P.w):J.set(P,X,ae,ee),ve.scissor(Y.copy(J).multiplyScalar(je()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(P){ve.setScissorTest(ne=P)},this.setOpaqueSort=function(P){$=P},this.setTransparentSort=function(P){te=P},this.getClearColor=function(P){return P.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,ae=!0){let ee=0;if(P){let ie=!1;if(G!==null){let Ee=G.texture.format;ie=g.has(Ee)}if(ie){let Ee=G.texture.type,ke=m.has(Ee),Ce=Oe.getClearColor(),Fe=Oe.getClearAlpha(),Ke=Ce.r,et=Ce.g,ht=Ce.b;ke?(_[0]=Ke,_[1]=et,_[2]=ht,_[3]=Fe,W.clearBufferuiv(W.COLOR,0,_)):(T[0]=Ke,T[1]=et,T[2]=ht,T[3]=Fe,W.clearBufferiv(W.COLOR,0,T))}else ee|=W.COLOR_BUFFER_BIT}X&&(ee|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ee|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&W.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),U=P},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),F!==null&&F.dispose(),Oe.dispose(),Se.dispose(),se.dispose(),Ae.dispose(),ue.dispose(),N.dispose(),he.dispose(),j.dispose(),Re.dispose(),Le.dispose(),de.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",xp),xe.removeEventListener("sessionend",_p),Ur.stop()};function it(P){P.preventDefault(),no("WebGLRenderer: Context Lost."),I=!0}function Xe(){no("WebGLRenderer: Context Restored."),I=!1;let P=It.autoReset,X=ye.enabled,ae=ye.autoUpdate,ee=ye.needsUpdate,ie=ye.type;Qe(),It.autoReset=P,ye.enabled=X,ye.autoUpdate=ae,ye.needsUpdate=ee,ye.type=ie}function Ie(P){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function st(P){let X=P.target;X.removeEventListener("dispose",st),Qt(X)}function Qt(P){oi(P),ue.remove(P)}function oi(P){let X=ue.get(P).programs;X!==void 0&&(X.forEach(function(ae){de.releaseProgram(ae)}),(P.isShaderMaterial||P.isNodeMaterial)&&de.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,ae,ee,ie,Ee){X===null&&(X=Te);let ke=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ce=Zx(P,X,ae,ee,ie);ve.setMaterial(ee,ke);let Fe=ae.index,Ke=1;if(ee.wireframe===!0){if(Fe=j.getWireframeAttribute(ae),Fe===void 0)return;Ke=2}let et=ae.drawRange,ht=ae.attributes.position,qe=et.start*Ke,ut=(et.start+et.count)*Ke;Ee!==null&&(qe=Math.max(qe,Ee.start*Ke),ut=Math.min(ut,(Ee.start+Ee.count)*Ke)),Fe!==null?(qe=Math.max(qe,0),ut=Math.min(ut,Fe.count)):ht!=null&&(qe=Math.max(qe,0),ut=Math.min(ut,ht.count));let Wt=ut-qe;if(Wt<0||Wt===1/0)return;Re.setup(ie,ee,Ce,ae,Fe);let Dt,Lt=fe;if(Fe!==null&&(Dt=A.get(Fe),Lt=ge,Lt.setIndex(Dt)),ie.isMesh)ee.wireframe===!0?(ve.setLineWidth(ee.wireframeLinewidth*je()),Lt.setMode(W.LINES)):Lt.setMode(W.TRIANGLES);else if(ie.isLine){let mn=ee.linewidth;mn===void 0&&(mn=1),ve.setLineWidth(mn*je()),ie.isLineSegments?Lt.setMode(W.LINES):ie.isLineLoop?Lt.setMode(W.LINE_LOOP):Lt.setMode(W.LINE_STRIP)}else ie.isPoints?Lt.setMode(W.POINTS):ie.isSprite&&Lt.setMode(W.TRIANGLES);if(ie.isBatchedMesh)if(We.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let mn=ie._multiDrawStarts,ze=ie._multiDrawCounts,Tn=ie._multiDrawCount,St=Fe?A.get(Fe).bytesPerElement:1,Fr=ue.get(ee).currentProgram.getUniforms();for(let gn=0;gn<Tn;gn++)Fr.setValue(W,"_gl_DrawID",gn),Lt.render(mn[gn]/St,ze[gn])}else if(ie.isInstancedMesh)Lt.renderInstances(qe,Wt,ie.count);else if(ae.isInstancedBufferGeometry){let mn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,ze=Math.min(ae.instanceCount,mn);Lt.renderInstances(qe,Wt,ze)}else Lt.render(qe,Wt)};function gp(P,X,ae,ee){U!==null&&P.isNodeMaterial&&U.setObject(ee,P),Pe===!0&&le.setState(P,ae,!1),P.transparent===!0&&P.side===zt&&P.forceSinglePass===!1?(P.side=an,P.needsUpdate=!0,Fa(P,X,ee),P.side=Li,P.needsUpdate=!0,Fa(P,X,ee),P.side=zt):Fa(P,X,ee)}this.compile=function(P,X,ae=null){ae===null&&(ae=P),U!==null&&U.renderStart(P,X,ae),y=se.get(ae),y.init(X),M.push(y),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(y.pushLight(ie),ie.castShadow&&y.pushShadow(ie))}),P!==ae&&P.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(y.pushLight(ie),ie.castShadow&&y.pushShadow(ie))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),He=this.localClippingEnabled,Pe=le.init(this.clippingPlanes,He),Pe===!0&&le.setGlobalState(this.clippingPlanes,X),U!==null&&ye.render(y.state.shadowsArray,ae,X);let ee=new Set;return P.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ee=ie.material;if(Ee)if(Array.isArray(Ee))for(let ke=0;ke<Ee.length;ke++){let Ce=Ee[ke];gp(Ce,ae,X,ie),ee.add(Ce)}else gp(Ee,ae,X,ie),ee.add(Ee)}),y=M.pop(),U!==null&&U.renderEnd(),ee},this.compileAsync=function(P,X,ae=null){let ee=this.compile(P,X,ae);return new Promise(ie=>{function Ee(){if(ee.forEach(function(ke){let Fe=ue.get(ke).currentProgram;(Fe===void 0||Fe.isReady())&&ee.delete(ke)}),ee.size===0){ie(P);return}setTimeout(Ee,10)}We.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let du=null;function $x(P){du&&du(P)}function xp(){Ur.stop()}function _p(){Ur.start()}let Ur=new Dg;Ur.setAnimationLoop($x),typeof self<"u"&&Ur.setContext(self),this.setAnimationLoop=function(P){du=P,xe.setAnimationLoop(P),P===null?Ur.stop():Ur.start()},xe.addEventListener("sessionstart",xp),xe.addEventListener("sessionend",_p),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(P,X);let ae=xe.enabled===!0&&xe.isPresenting===!0,ee=F!==null&&(G===null||ae)&&F.begin(C,G);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(X),X=xe.getCamera()),P.isScene===!0&&P.onBeforeRender(C,P,X,G),y=se.get(P,M.length),y.init(X),y.state.textureUnits=Ae.getTextureUnits(),M.push(y),be.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Ue.setFromArrayCamera(X):pe.setFromProjectionMatrix(be,Zn,X.reversedDepth),He=this.localClippingEnabled,Pe=le.init(this.clippingPlanes,He),w=Se.get(P,x.length),w.init(),x.push(w),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let ke=C.xr.getDepthSensingMesh();ke!==null&&hu(ke,X,-1/0,C.sortObjects)}hu(P,X,0,C.sortObjects),w.finish(),U!==null&&U.updateLights(y.state.lightsArray),C.sortObjects===!0&&w.sort($,te),Ge=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Ge&&Oe.addToRenderList(w,P),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&le.beginShadows();let ie=y.state.shadowsArray;if(ye.render(ie,P,X),Pe===!0&&le.endShadows(),(ee&&F.hasRenderPass())===!1){let ke=w.opaque,Ce=w.transmissive;if(y.setupLights(),X.isArrayCamera){let Fe=X.cameras;if(Ce.length>0)for(let Ke=0,et=Fe.length;Ke<et;Ke++){let ht=Fe[Ke];yp(ke,Ce,P,ht)}Ge&&Oe.render(P);for(let Ke=0,et=Fe.length;Ke<et;Ke++){let ht=Fe[Ke];vp(w,P,ht,ht.viewport)}}else Ce.length>0&&yp(ke,Ce,P,X),Ge&&Oe.render(P),vp(w,P,X)}G!==null&&O===0&&(Ae.updateMultisampleRenderTarget(G),Ae.updateRenderTargetMipmap(G)),ee&&F.end(C),P.isScene===!0&&P.onAfterRender(C,P,X),Re.resetDefaultState(),B=-1,L=null,M.pop(),M.length>0?(y=M[M.length-1],Ae.setTextureUnits(y.state.textureUnits),Pe===!0&&le.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,U!==null&&U.renderEnd()};function hu(P,X,ae,ee){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)ae=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)y.pushLight(P),P.castShadow&&y.pushShadow(P);else if(P.isSprite){let ke=X.isArrayCamera?Ue:pe;if(!P.frustumCulled||P.intersectsFrustum(ke)){ee&&_e.setFromMatrixPosition(P.matrixWorld).applyMatrix4(be);let Ce=he.update(P),Fe=P.material;Fe.visible&&w.push(P,Ce,Fe,ae,_e.z,null,X)}}else if(P.isMesh||P.isLine||P.isPoints){let ke=X.isArrayCamera?Ue:pe;if(!P.frustumCulled||P.intersectsFrustum(ke)){let Ce=he.update(P),Fe=P.material;if(ee&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),_e.copy(P.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),_e.copy(Ce.boundingSphere.center)),_e.applyMatrix4(P.matrixWorld).applyMatrix4(be)),Array.isArray(Fe)){let Ke=Ce.groups;for(let et=0,ht=Ke.length;et<ht;et++){let qe=Ke[et],ut=Fe[qe.materialIndex];ut&&ut.visible&&w.push(P,Ce,ut,ae,_e.z,qe,X)}}else Fe.visible&&w.push(P,Ce,Fe,ae,_e.z,null,X)}}}let Ee=P.children;for(let ke=0,Ce=Ee.length;ke<Ce;ke++)hu(Ee[ke],X,ae,ee)}function vp(P,X,ae,ee){let{opaque:ie,transmissive:Ee,transparent:ke}=P;y.setupLightsView(ae),Pe===!0&&le.setGlobalState(C.clippingPlanes,ae),ee&&ve.viewport(q.copy(ee)),ie.length>0&&xl(ie,X,ae),Ee.length>0&&xl(Ee,X,ae),ke.length>0&&xl(ke,X,ae),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function yp(P,X,ae,ee){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ee.id]===void 0){let qe=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ee.id]=new zn(1,1,{generateMipmaps:!0,type:qe?xi:Ln,minFilter:jn,samples:Math.max(4,rt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Ee=y.state.transmissionRenderTarget[ee.id],ke=ee.viewport||q;Ee.setSize(ke.z*C.transmissionResolutionScale,ke.w*C.transmissionResolutionScale);let Ce=C.getRenderTarget(),Fe=C.getActiveCubeFace(),Ke=C.getActiveMipmapLevel();C.setRenderTarget(Ee),C.getClearColor(Z),re=C.getClearAlpha(),re<1&&C.setClearColor(16777215,.5),C.clear(),Ge&&Oe.render(ae);let et=C.toneMapping;C.toneMapping=Ii;let ht=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),y.setupLightsView(ee),Pe===!0&&le.setGlobalState(C.clippingPlanes,ee),xl(P,ae,ee),Ae.updateMultisampleRenderTarget(Ee),Ae.updateRenderTargetMipmap(Ee),We.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let ut=0,Wt=X.length;ut<Wt;ut++){let Dt=X[ut],{object:Lt,geometry:mn,material:ze,group:Tn}=Dt;if(ze.side===zt&&Lt.layers.test(ee.layers)){let St=ze.side;ze.side=an,ze.needsUpdate=!0,Sp(Lt,ae,ee,mn,ze,Tn),ze.side=St,ze.needsUpdate=!0,qe=!0}}qe===!0&&(Ae.updateMultisampleRenderTarget(Ee),Ae.updateRenderTargetMipmap(Ee))}C.setRenderTarget(Ce,Fe,Ke),C.setClearColor(Z,re),ht!==void 0&&(ee.viewport=ht),C.toneMapping=et}function xl(P,X,ae){let ee=X.isScene===!0?X.overrideMaterial:null;for(let ie=0,Ee=P.length;ie<Ee;ie++){let ke=P[ie],{object:Ce,geometry:Fe,group:Ke}=ke,et=ke.material;et.allowOverride===!0&&ee!==null&&(et=ee),Ce.layers.test(ae.layers)&&Sp(Ce,X,ae,Fe,et,Ke)}}function Sp(P,X,ae,ee,ie,Ee){U!==null&&ie.isNodeMaterial&&U.setObject(P,ie),P.onBeforeRender(C,X,ae,ee,ie,Ee),P.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ie.onBeforeRender(C,X,ae,ee,P,Ee),ie.transparent===!0&&ie.side===zt&&ie.forceSinglePass===!1?(ie.side=an,ie.needsUpdate=!0,C.renderBufferDirect(ae,X,ee,ie,P,Ee),ie.side=Li,ie.needsUpdate=!0,C.renderBufferDirect(ae,X,ee,ie,P,Ee),ie.side=zt):C.renderBufferDirect(ae,X,ee,ie,P,Ee),P.onAfterRender(C,X,ae,ee,ie,Ee)}function Mp(P){let X=0;for(let ae of P)ae.texture!==null&&X++;return X}function Fa(P,X,ae){X.isScene!==!0&&(X=Te);let ee=ue.get(P),ie=y.state.lights,Ee=y.state.shadowsArray,ke=ie.state.version,Ce=de.getParameters(P,ie.state,Ee,X,ae,y.state.lightProbeGridArray),Fe=de.getProgramCacheKey(Ce),Ke=ee.programs;ee.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?X.environment:null,ee.fog=X.fog;let et=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ee.envMap=N.get(P.envMap||ee.environment,et),ee.envMapRotation=ee.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,Ke===void 0&&(P.addEventListener("dispose",st),Ke=new Map,ee.programs=Ke,ee.programVariants=new Map);let ht=Ke.get(Fe);if(ht!==void 0){if(ee.currentProgram===ht&&ee.lightsStateVersion===ke)return wp(P,Ce),ht}else Ce.uniforms=de.getUniforms(P),U!==null&&P.isNodeMaterial&&U.build(P,ae,Ce),P.onBeforeCompile(Ce,C),ht=de.acquireProgram(Ce,Fe),Ke.set(Fe,ht),ee.uniforms=Ce.uniforms;let qe=ee.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qe.clippingPlanes=le.uniform),wp(P,Ce),ee.needsLights=jx(P),ee.lightsStateVersion=ke,ee.needsLights&&(qe.ambientLightColor.value=ie.state.ambient,qe.sunLights.value=ie.state.sun,qe.sunLightShadows.value=ie.state.sunShadow,qe.directionalLights.value=ie.state.directional,qe.directionalLightShadows.value=ie.state.directionalShadow,qe.spotLights.value=ie.state.spot,qe.spotLightShadows.value=ie.state.spotShadow,qe.rectAreaLights.value=ie.state.rectArea,qe.ltc_1.value=ie.state.rectAreaLTC1,qe.ltc_2.value=ie.state.rectAreaLTC2,qe.pointLights.value=ie.state.point,qe.pointLightShadows.value=ie.state.pointShadow,qe.hemisphereLights.value=ie.state.hemi,qe.sunShadowMatrix.value=ie.state.sunShadowMatrix,qe.sunShadowCascade.value=ie.state.sunShadowCascade,qe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,qe.spotLightMatrix.value=ie.state.spotLightMatrix,qe.spotLightMap.value=ie.state.spotLightMap,qe.pointShadowMatrix.value=ie.state.pointShadowMatrix),ee.numLightProbeGrids=Mp(y.state.lightProbeGridArray),ee.currentProgram=ht,ee.uniformsList=null,ht}function Kx(P,X,ae,ee,ie){let Ee=ue.get(P),ke=Ee.currentProgram.id+","+ee+","+ie,Ce=Ee.programVariants.get(ke);return Ce===void 0?(Ce=Fa(P,X,ae),Ee.programVariants.set(ke,Ce)):(Ee.currentProgram=Ce,Ee.uniformsList=null,Ee.outputColorSpace=ee,Ee.toneMapping=ie),Ce}function bp(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=pa.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function wp(P,X){let ae=ue.get(P);ae.outputColorSpace=X.outputColorSpace,ae.batching=X.batching,ae.batchingColor=X.batchingColor,ae.instancing=X.instancing,ae.instancingColor=X.instancingColor,ae.instancingMorph=X.instancingMorph,ae.skinning=X.skinning,ae.morphTargets=X.morphTargets,ae.morphNormals=X.morphNormals,ae.morphColors=X.morphColors,ae.morphTargetsCount=X.morphTargetsCount,ae.numClippingPlanes=X.numClippingPlanes,ae.numIntersection=X.numClipIntersection,ae.vertexAlphas=X.vertexAlphas,ae.vertexTangents=X.vertexTangents,ae.toneMapping=X.toneMapping}function Zx(P,X,ae,ee,ie){X.isScene!==!0&&(X=Te),Ae.resetTextureUnits();let Ee=X.fog,ke=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?X.environment:null,Ce=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ct.workingColorSpace,Fe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ke=N.get(ee.envMap||ke,Fe),et=ee.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ht=!!ae.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),qe=!!ae.morphAttributes.position,ut=!!ae.morphAttributes.normal,Wt=!!ae.morphAttributes.color,Dt=Ii;ee.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Dt=C.toneMapping);let Lt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,mn=Lt!==void 0?Lt.length:0,ze=ue.get(ee),Tn=y.state.lights;if(Pe===!0&&(He===!0||P!==L)){let Ft=P===L&&ee.id===B;le.setState(ee,P,Ft)}let St=!1,Fr=!1;ee.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Tn.state.version||ie.isBatchedMesh&&ze.batching===!1||!ie.isBatchedMesh&&ze.batching===!0||ie.isBatchedMesh&&ze.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&ze.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&ze.instancing===!1||!ie.isInstancedMesh&&ze.instancing===!0||ie.isSkinnedMesh&&ze.skinning===!1||!ie.isSkinnedMesh&&ze.skinning===!0||ie.isInstancedMesh&&ze.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&ze.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&ze.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&ze.instancingMorph===!1&&ie.morphTexture!==null||ze.envMap!==Ke||ee.fog===!0&&ze.fog!==Ee||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==le.numPlanes||ze.numIntersection!==le.numIntersection)||ze.vertexAlphas!==et||ze.vertexTangents!==ht||ze.morphTargets!==qe||ze.morphNormals!==ut||ze.morphColors!==Wt||ze.morphTargetsCount!==mn||ze.numLightProbeGrids!==Mp(y.state.lightProbeGridArray)?St=!0:(ze.outputColorSpace!==Ce||ze.toneMapping!==Dt)&&(Fr=!0):(St=!0,ze.__version=ee.version);let gn=ze.currentProgram;(St===!0||Fr===!0)&&(gn=Fr===!0?Kx(ee,X,ie,Ce,Dt):Fa(ee,X,ie),U&&ee.isNodeMaterial&&U.onUpdateProgram(ee,gn,ze));let _l=!1,fr=!1,Or=!1,xt=gn.getUniforms(),cn=ze.uniforms;if(ve.useProgram(gn.program)&&(_l=!0,fr=!0,Or=!0),ee.id!==B&&(B=ee.id,fr=!0),_l||L!==P){ve.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),xt.setValue(W,"projectionMatrix",P.projectionMatrix),xt.setValue(W,"viewMatrix",P.matrixWorldInverse);let nn=xt.map.cameraPosition;nn!==void 0&&nn.setValue(W,me.setFromMatrixPosition(P.matrixWorld)),rt.logarithmicDepthBuffer&&xt.setValue(W,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&xt.setValue(W,"isOrthographic",P.isOrthographicCamera===!0),L!==P&&(L=P,fr=!0,Or=!0)}if(ze.needsLights&&(Tn.state.sunShadowMap.length>0&&xt.setValue(W,"sunShadowMap",Tn.state.sunShadowMap,Ae),Tn.state.directionalShadowMap.length>0&&xt.setValue(W,"directionalShadowMap",Tn.state.directionalShadowMap,Ae),Tn.state.spotShadowMap.length>0&&xt.setValue(W,"spotShadowMap",Tn.state.spotShadowMap,Ae),Tn.state.pointShadowMap.length>0&&xt.setValue(W,"pointShadowMap",Tn.state.pointShadowMap,Ae)),ie.isSkinnedMesh){xt.setOptional(W,ie,"bindMatrix"),xt.setOptional(W,ie,"bindMatrixInverse");let Ft=ie.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),xt.setValue(W,"boneTexture",Ft.boneTexture,Ae))}ie.isBatchedMesh&&(xt.setOptional(W,ie,"batchingTexture"),xt.setValue(W,"batchingTexture",ie._matricesTexture,Ae),xt.setOptional(W,ie,"batchingIdTexture"),xt.setValue(W,"batchingIdTexture",ie._indirectTexture,Ae),xt.setOptional(W,ie,"batchingColorTexture"),ie._colorsTexture!==null&&xt.setValue(W,"batchingColorTexture",ie._colorsTexture,Ae));let li=ae.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&z.update(ie,ae,gn),(fr||ze.receiveShadow!==ie.receiveShadow)&&(ze.receiveShadow=ie.receiveShadow,xt.setValue(W,"receiveShadow",ie.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&X.environment!==null&&(cn.envMapIntensity.value=X.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=jS()),fr){if(xt.setValue(W,"toneMappingExposure",C.toneMappingExposure),ze.needsLights&&Jx(cn,Or),Ee&&ee.fog===!0&&Me.refreshFogUniforms(cn,Ee),Me.refreshMaterialUniforms(cn,ee,V,K,y.state.transmissionRenderTarget[P.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Ft=S,nn=0;for(let Mi of y.state.lightProbeGridArray)Mi.texture!==null&&(Ft.textures[nn]=Mi.texture,Ft.min[nn]=Mi.boundingBox.min,Ft.max[nn]=Mi.boundingBox.max,Ft.resolution[nn]=Mi.resolution,Ft.intensity[nn]=Mi.intensity,nn++);for(let Mi in Ft)Ft[Mi].length=nn;cn.probesSH.value=Ft.textures,cn.probesMin.value=Ft.min,cn.probesMax.value=Ft.max,cn.probesResolution.value=Ft.resolution,cn.probesIntensity.value=Ft.intensity}pa.upload(W,bp(ze),cn,Ae)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(pa.upload(W,bp(ze),cn,Ae),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&xt.setValue(W,"center",ie.center),xt.setValue(W,"modelViewMatrix",ie.modelViewMatrix),xt.setValue(W,"normalMatrix",ie.normalMatrix),xt.setValue(W,"modelMatrix",ie.matrixWorld),ee.uniformsGroups!==void 0){let Ft=ee.uniformsGroups;for(let nn=0,Mi=Ft.length;nn<Mi;nn++){let Ap=Ft[nn];Le.update(Ap,gn),Le.bind(Ap,gn)}}return gn}function Jx(P,X){P.ambientLightColor.needsUpdate=X,P.sunLights.needsUpdate=X,P.sunLightShadows.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function jx(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(P,X,ae){let ee=ue.get(P);ee.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ue.get(P.texture).__webglTexture=X,ue.get(P.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ae,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let ae=ue.get(P);ae.__webglFramebuffer=X,ae.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,ae=0){G=P,D=X,O=ae;let ee=null,ie=!1,Ee=!1;if(P){let Ce=ue.get(P);if(Ce.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(W.FRAMEBUFFER,Ce.__webglFramebuffer),q.copy(P.viewport),Y.copy(P.scissor),oe=P.scissorTest,ve.viewport(q),ve.scissor(Y),ve.setScissorTest(oe),B=-1;return}else if(Ce.__webglFramebuffer===void 0)Ae.setupRenderTarget(P);else if(Ce.__hasExternalTextures)Ae.rebindTextures(P,ue.get(P.texture).__webglTexture,ue.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let et=P.depthTexture;if(Ce.__boundDepthTexture!==et){if(et!==null&&ue.has(et)&&(P.width!==et.image.width||P.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(P)}}let Fe=P.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ee=!0);let Ke=ue.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ke[X])?ee=Ke[X][ae]:ee=Ke[X],ie=!0):P.samples>0&&Ae.useMultisampledRTT(P)===!1?ee=ue.get(P).__webglMultisampledFramebuffer:Array.isArray(Ke)?ee=Ke[ae]:ee=Ke,q.copy(P.viewport),Y.copy(P.scissor),oe=P.scissorTest}else q.copy(Q).multiplyScalar(V).round(),Y.copy(J).multiplyScalar(V).round(),oe=ne;if(ae!==0&&(ee=b),ve.bindFramebuffer(W.FRAMEBUFFER,ee)&&ve.drawBuffers(P,ee),ve.viewport(q),ve.scissor(Y),ve.setScissorTest(oe),ie){let Ce=ue.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ce.__webglTexture,ae)}else if(Ee){let Ce=X;for(let Fe=0;Fe<P.textures.length;Fe++){let Ke=ue.get(P.textures[Fe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Fe,Ke.__webglTexture,ae,Ce)}}else if(P!==null&&ae!==0){let Ce=ue.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ce.__webglTexture,ae)}B=-1};function Tp(P){let X=ue.get(P);return(X.__readFormat!==P.format||X.__readType!==P.type)&&(X.__readFormat=P.format,X.__readType=P.type,X.__formatReadable=rt.textureFormatReadable(P.format),X.__typeReadable=rt.textureTypeReadable(P.type)),X}this.readRenderTargetPixels=function(P,X,ae,ee,ie,Ee,ke,Ce=0){if(!(P&&P.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let Ke=ve.getBoundFramebuffer(W.READ_FRAMEBUFFER);ve.bindFramebuffer(W.READ_FRAMEBUFFER,Fe);try{let et=P.textures[Ce],ht=et.format,qe=et.type;P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ce);let ut=Tp(et);if(ut.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-ee&&ae>=0&&ae<=P.height-ie&&W.readPixels(X,ae,ee,ie,we.convert(ht),we.convert(qe),Ee)}finally{ve.bindFramebuffer(W.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(P,X,ae,ee,ie,Ee,ke,Ce=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(X>=0&&X<=P.width-ee&&ae>=0&&ae<=P.height-ie){let Ke=ve.getBoundFramebuffer(W.READ_FRAMEBUFFER);ve.bindFramebuffer(W.READ_FRAMEBUFFER,Fe);let et=P.textures[Ce],ht=et.format,qe=et.type;P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ce);let ut=Tp(et);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Wt),W.bufferData(W.PIXEL_PACK_BUFFER,Ee.byteLength,W.STREAM_READ),W.readPixels(X,ae,ee,ie,we.convert(ht),we.convert(qe),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(W.READ_FRAMEBUFFER,Ke);let Dt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await sg(W,Dt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Wt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ee),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Wt),W.deleteSync(Dt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,ae=0){let ee=Math.pow(2,-ae),ie=Math.floor(P.image.width*ee),Ee=Math.floor(P.image.height*ee),ke=X!==null?X.x:0,Ce=X!==null?X.y:0;Ae.setTexture2D(P,0),ve.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ae,0,0,ke,Ce,ie,Ee),ve.unbindTexture()},this.copyTextureToTexture=function(P,X,ae=null,ee=null,ie=0,Ee=0){let ke,Ce,Fe,Ke,et,ht,qe,ut,Wt,Dt=P.isCompressedTexture?P.mipmaps[Ee]:P.image;if(ae!==null)ke=ae.max.x-ae.min.x,Ce=ae.max.y-ae.min.y,Fe=ae.isBox3?ae.max.z-ae.min.z:1,Ke=ae.min.x,et=ae.min.y,ht=ae.isBox3?ae.min.z:0;else{let xt=Math.pow(2,-ie);ke=Math.floor(P.width*xt),Ce=Math.floor(P.height*xt),P.isDataArrayTexture?Fe=Dt.depth:P.isData3DTexture?Fe=Math.floor(Dt.depth*xt):Fe=1,Ke=0,et=0,ht=0}ee!==null?(qe=ee.x,ut=ee.y,Wt=ee.z):(qe=0,ut=0,Wt=0);let Lt=we.convert(X.format),mn=we.convert(X.type),ze;X.isData3DTexture?(Ae.setTexture3D(X,0),ze=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ae.setTexture2DArray(X,0),ze=W.TEXTURE_2D_ARRAY):(Ae.setTexture2D(X,0),ze=W.TEXTURE_2D),ve.activeTexture(W.TEXTURE0),ve.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),ve.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),ve.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);let Tn=ve.getParameter(W.UNPACK_ROW_LENGTH),St=ve.getParameter(W.UNPACK_IMAGE_HEIGHT),Fr=ve.getParameter(W.UNPACK_SKIP_PIXELS),gn=ve.getParameter(W.UNPACK_SKIP_ROWS),_l=ve.getParameter(W.UNPACK_SKIP_IMAGES);ve.pixelStorei(W.UNPACK_ROW_LENGTH,Dt.width),ve.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Dt.height),ve.pixelStorei(W.UNPACK_SKIP_PIXELS,Ke),ve.pixelStorei(W.UNPACK_SKIP_ROWS,et),ve.pixelStorei(W.UNPACK_SKIP_IMAGES,ht);let fr=P.isDataArrayTexture||P.isData3DTexture,Or=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let xt=ue.get(P),cn=ue.get(X),li=ue.get(xt.__renderTarget),Ft=ue.get(cn.__renderTarget);ve.bindFramebuffer(W.READ_FRAMEBUFFER,li.__webglFramebuffer),ve.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let nn=0;nn<Fe;nn++)fr&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ue.get(P).__webglTexture,ie,ht+nn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ue.get(X).__webglTexture,Ee,Wt+nn)),W.blitFramebuffer(Ke,et,Ke+ke,et+Ce,qe,ut,qe+ke,ut+Ce,W.DEPTH_BUFFER_BIT,W.NEAREST);ve.bindFramebuffer(W.READ_FRAMEBUFFER,null),ve.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ie!==0||P.isRenderTargetTexture||ue.has(P)){let xt=ue.get(P),cn=ue.get(X);ve.bindFramebuffer(W.READ_FRAMEBUFFER,R),ve.bindFramebuffer(W.DRAW_FRAMEBUFFER,E);for(let li=0;li<Fe;li++)fr?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xt.__webglTexture,ie,ht+li):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xt.__webglTexture,ie),Or?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,cn.__webglTexture,Ee,Wt+li):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,cn.__webglTexture,Ee),ie!==0?W.blitFramebuffer(Ke,et,Ke+ke,et+Ce,qe,ut,qe+ke,ut+Ce,W.COLOR_BUFFER_BIT,W.NEAREST):Or?W.copyTexSubImage3D(ze,Ee,qe,ut,Wt+li,Ke,et,ke,Ce):W.copyTexSubImage2D(ze,Ee,qe,ut,Ke,et,ke,Ce);ve.bindFramebuffer(W.READ_FRAMEBUFFER,null),ve.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Or?P.isDataTexture||P.isData3DTexture?W.texSubImage3D(ze,Ee,qe,ut,Wt,ke,Ce,Fe,Lt,mn,Dt.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(ze,Ee,qe,ut,Wt,Dt.width,Dt.height,Fe,Lt,Dt.data):W.texSubImage3D(ze,Ee,qe,ut,Wt,ke,Ce,Fe,Lt,mn,Dt):P.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ee,qe,ut,ke,Ce,Lt,mn,Dt.data):P.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ee,qe,ut,Dt.width,Dt.height,Lt,Dt.data):W.texSubImage2D(W.TEXTURE_2D,Ee,qe,ut,ke,Ce,Lt,mn,Dt);ve.pixelStorei(W.UNPACK_ROW_LENGTH,Tn),ve.pixelStorei(W.UNPACK_IMAGE_HEIGHT,St),ve.pixelStorei(W.UNPACK_SKIP_PIXELS,Fr),ve.pixelStorei(W.UNPACK_SKIP_ROWS,gn),ve.pixelStorei(W.UNPACK_SKIP_IMAGES,_l),Ee===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&W.generateMipmap(ze),ve.unbindTexture()},this.initRenderTarget=function(P){ue.get(P).__webglFramebuffer===void 0&&Ae.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ae.setTextureCube(P,0):P.isData3DTexture?Ae.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ae.setTexture2DArray(P,0):Ae.setTexture2D(P,0),ve.unbindTexture()},this.resetState=function(){D=0,O=0,G=null,ve.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var{abs:Yt,min:Xg,max:wf,sin:xa,cos:_a,round:Wg,atan2:qg,exp:QS}=Math,Tf=(i,e)=>Xg(Yt(i-64*Wg(i/64)),Yt(e-64*Wg(e/64)));function In(i,e){let t=Tf(i,e);return t>=11.5?.161:t>=7.2?.101:t>=7?.125:0}function eM(i,e,t){let n=Tf(i,e),r=(s,a)=>{let o=wf(0,s-n);return o<t?a+Math.sqrt(t*t-o*o)-t:0};return wf(In(i,e),n<7.2?r(7,.125):wf(0,.125-(n-7.2)*.24),r(11.5,.161))}function ds(i,e,t=0,n=0){let{wheels:r,r:s,base:a,body:o,shadow:l}=i.userData,c=i.rotation.y,f=_a(c),u=xa(c),h=0,p=0,d=0;for(let m of r){let _=m.hub.position,T=i.position.x+f*_.x+u*_.z,S=i.position.z-u*_.x+f*_.z,w=eM(T,S,s);h+=w*.25,p+=w*(m.front?1:-1)*.5,d+=w*Math.sign(_.x)*.5,m.hub.position.y=s+w}let v=1-QS(-e*19),g=2*Yt(r[0].hub.position.x);o.position.y+=(h-o.position.y)*v,o.rotation.x+=(qg(p,2*a)+t-o.rotation.x)*v,o.rotation.z+=(qg(d,g)+n-o.rotation.z)*v,l.position.y=In(i.position.x,i.position.z)+.012}function Af(i,e,t,n,r,s,a=[]){let o=xa(t),l=_a(t),c=Yt(l),f=Yt(o),u=c*n+f*r,h=f*n+c*r;function p(d,v,g,m){let _=d-i,T=v-e;return Yt(_)<g+u&&Yt(T)<m+h&&Yt(l*_-o*T)<n+c*g+f*m&&Yt(o*_+l*T)<r+f*g+c*m}if(Yt(i)+u>123||Yt(e)+h>123)return[i*1.1,e*1.1,0,0];for(let d of s)if(p(d[0],d[1],d[2],d[3]))return d;for(let[d]of a){let v=Ef(i,e,t,n,r,d);if(v)return v}return!1}function Dn(i,e,t,n=.25){let r=i.rotation.y,s=e-i.position.x,a=t-i.position.z;return Yt(_a(r)*s-xa(r)*a)<i.userData.W+n&&Yt(xa(r)*s+_a(r)*a)<i.userData.L+n}function Ef(i,e,t,n,r,s){let a=s.position.x-i,o=s.position.z-e;if(Yt(a)>6||Yt(o)>6)return null;let{W:l,L:c}=s.userData,f=s.rotation.y,u=_a(t),h=xa(t),p=_a(f),d=xa(f),v=(C,I,U,b,R,E)=>Yt(C*U-I*b)*R+Yt(C*b+I*U)*E,g=1/0,m,_;for(let[C,I]of[[u,-h],[h,u],[p,-d],[d,p]]){let U=C*a+I*o,b=v(C,I,u,h,n,r)+v(C,I,p,d,l,c)-Yt(U);if(b<=0)return null;b<g&&(g=b,m=U<0?-C:C,_=U<0?-I:I)}let T=v(m,_,u,h,n,r)-g*.5;function S(C,I,U,b,R,E){let D=m*C-_*I,O=m*I+_*C,G=E+R*((Yt(D)<.025?0:-Math.sign(D)*U*O)+(Yt(O)<.025?0:Math.sign(O)*b*D)),B=(Yt(D)<.025?U:0)+(Yt(O)<.025?b:0);return[G-B,G+B]}let[w,y]=S(u,h,n,r,1,0),[x,M]=S(p,d,l,c,-1,m*o-_*a),F=(wf(w,x)+Xg(y,M))*.5;return{other:s,nx:m,nz:_,depth:g,px:i+T*m-F*_,pz:e+T*_+F*m}}var{abs:Ar,min:Cf,max:ei,sin:Mn,cos:bn,hypot:Rf,atan2:Yd,PI:wr,sign:qd}=Math,{damp:Pf,lerp:Xd,clamp:Tr,smoothstep:tM}=Xt,hs=(...i)=>new H(...i),lt=(i,e,t)=>tM(i,e,t),Yg=i=>Yd(Mn(i),bn(i)),Vo=(i,e,t,n=0)=>Ar(e-i[0])<i[2]+n&&Ar(t-i[1])<i[3]+n,$g=(i,e)=>In(i,e)+.007;function Kg(i,e,t){let{auto:n,traffic:r,camera:s,blocks:a,people:o}=i,l=e.position,{W:c,L:f,door:u,roof:h}=n.userData,p=[];e.traverse(K=>{if(!K.isSkinnedMesh||K.material.name!=="Skin"||!K.parent.name.endsWith("Arm"))return;let V=K.geometry;if(!V.morphAttributes.position){let $=V.attributes.position.clone();for(let te=0;te<$.count;te++){let Q=$.getX(te),J=$.getY(te),ne=$.getZ(te);if(J>=.936)continue;let pe=lt(.936-J,0,.098);$.setXYZ(te,Q-qd(Q)*(.04*Mn(wr*pe)+.018*pe),J+.099*pe*pe,ne-.018*pe)}V.morphAttributes.position=[$],K.updateMorphTargets()}p.push(K)});let d={};e.traverse(K=>{K.isBone&&(d[K.name]=K)});let v=Object.values(d).map(K=>[K,K.position.clone(),K.quaternion.clone()]),g=()=>{for(let[K,V,$]of v)V.copy(K.position),$.copy(K.quaternion)},m=()=>{for(let[K,V,$]of v)K.position.copy(V),K.quaternion.copy($)},_=(K,V,$=0,te=0,Q=1)=>d[K].quaternion.slerp(new qt().setFromEuler(new Hn(V,$,te,"YXZ")),Q),T=(K,V)=>{let $=$g(K,V);for(let te of a)te.climb&&Vo(te,K,V,.24)&&($=ei($,te[4]+.007));return $},S=(K,V,$,te)=>ei(Ar(K),Ar(V))<123&&!t.inside(K,V)&&!r.some(([Q])=>Dn(Q,K,V,.28))&&!a.some(Q=>Q!==te&&(!Q.climb||$+.045<Q[4])&&Vo(Q,K,V,.24)),w=null,y=0,x=0,M=0,F=0,C=0,I=0,U=0,b=0,R=!1,E=()=>Ar(l.y-T(l.x,l.z))<.055&&y===0;function D(K,V,$){e.rotation.y+=Yg(K-e.rotation.y)*(1-Math.exp(-V*$))}function O(K,V){if(w||!E())return;let $=Mn(K),te=bn(K);for(let Q=.06;Q<1.29;Q+=.055){let J=a.find(_e=>Vo(_e,l.x+$*Q,l.z+te*Q)&&_e[4]>l.y+.15);if(!J)continue;if(!J.climb||J[4]-l.y>1.68)break;let ne=Q;for(;ne<5&&Vo(J,l.x+$*ne,l.z+te*ne);)ne+=.05;let pe=ne-Q<1.12&&J[4]-l.y<1.27,Ue=pe?ne+.52:Q+Cf(.68,(ne-Q)*.6),Pe=l.x+$*Ue,He=l.z+te*Ue,be=T(Pe,He);if(!S(Pe,He,be)||!pe&&be<J[4]||pe&&be>J[4]-.14)break;let me=!0;for(let _e=.05;_e<Ue;_e+=.08)if(!S(l.x+_e*$,l.z+_e*te,l.y,J)){me=!1;break}if(!me)break;w={kind:pe?"vault":"climb",t:0,duration:pe?V?.68:.85:1.12,from:l.clone(),to:hs(Pe,be,He),yaw:K,edge:hs(l.x+$*(Q+.09),J[4],l.z+te*(Q+.09)),height:J[4],b:J};return}w={kind:"takeoff",t:0,duration:.115,fast:V}}function G(){if(w?.kind==="punch"){w.t>.12&&(R=!0);return}w||!E()||(U=b>0?(U+1)%3:0,w={kind:"punch",t:0,duration:U===2?.62:.44,side:U===1?1:-1,yaw:e.rotation.y,hit:!1},b=1.04)}function B(K,V,$){let te=n.rotation.y,Q=n.position.x+K*V*bn(te)+$*Mn(te),J=n.position.z-K*V*Mn(te)+$*bn(te);return hs(Q,$g(Q,J),J)}function L(K=!1){if(w||!K&&!E())return!1;let V=n.rotation.y,$=l.x-n.position.x,te=l.z-n.position.z,Q=K&&n.userData.lastDoor||qd($*bn(V)-te*Mn(V))||1;for(let J of[Q,-Q]){let ne=B(J,c+.62,.48);if(!S(ne.x,ne.z,ne.y)||[.4,.74,1].some(me=>{let _e=B(J,c+1.32*Mn(me*1.14),-.86+1.32*bn(me*1.14));return!S(_e.x,_e.z,_e.y)}))continue;let pe=[l.clone()];if(!K){let me=($*bn(V)-te*Mn(V))*J,_e=$*Mn(V)+te*bn(V);if(me<c+.25&&Ar(_e)>f+.23||me<0){let Ge=(qd(_e)||1)*(f+.44);me<0&&Ar(_e)<f+.34&&pe.push(B(-J,c+.5,Ge)),pe.push(B(J,c+.48,Ge))}pe.push(ne);let Te=!0;for(let Ge=1;Ge<pe.length;Ge++)for(let je=.08;je<=1;je+=.08){let W=pe[Ge-1].clone().lerp(pe[Ge],je);if(!S(W.x,W.z,W.y)){Te=!1;break}}if(!Te)continue}let Ue=K?null:new _o;if(Ue)for(let me=1;me<pe.length;me++)Ue.add(new na(pe[me-1],pe[me]));let Pe=K?0:Ue.getLength()/2.65,He=B(J,c+.08,.06);He.y+=.88;let be=B(J,4.35,2.85);for(let me=1;me<20;me++){let _e=He.clone().lerp(be,me/20);if(a.some(Te=>Vo(Te,_e.x,_e.z,.18)&&Te[4]>1.8)){be=He.clone().lerp(be,ei(.3,(me-1)/20));break}}return be.y=He.y+1.18+ei(0,3.8-be.distanceTo(He))*.68,n.userData.lastDoor=J,w={kind:"door",t:0,duration:Pe+1.66,exit:K,side:J,stand:ne,a:V,walk:Pe,path:Ue,eye:be,look:He,origin:s.position.clone(),rotation:s.quaternion.clone()},!0}return!1}function q(K,V){let{side:$,a:te,walk:Q,exit:J,stand:ne,eye:pe,look:Ue}=K,Pe=K.u=Tr((K.t-Q)/1.66,0,1),He=J?1-Pe:Pe,be=J?lt(Pe,.01,.28)*(1-lt(Pe,.71,.97)):lt(Pe,.12,.43)*(1-lt(Pe,.77,.99));u($,be);let me=0;if(K.t<Q){let Te=K.path.getPoint(K.t/Q);me=Te.distanceTo(l)/ei(.001,V),D(Yd(Te.x-l.x,Te.z-l.z),19,V),l.copy(Te)}else{let Te=lt(He,.38,.84),Ge=B($,c-.395,-.035);l.copy(ne).lerp(Ge,Te),l.x+=$*bn(te)*.11*be*(1-Te),l.z-=$*Mn(te)*.11*be*(1-Te),l.y=Xd(ne.y,n.userData.body.position.y-.035,Te);let je=te-$*wr/2-$*wr/2*lt(He,.27,.68);J?e.rotation.y=je-$*1.56*lt(Pe,.74,1):D(je,22,V),e.visible=He<.953}let _e=lt(K.t,0,J?.42:Cf(.82,Q+.34));return s.position.copy(K.origin).lerp(pe,_e),s.lookAt(Ue),s.quaternion.slerp(K.rotation,1-_e),me}function Y(K,V,$,te){b-=K,x=ei(0,x-K);let Q=w;Q&&(Q.t+=K);let J=l.x,ne=l.z;if(Q?.kind==="door")return F=0,q(Q,K);if(Q?.kind==="vault"||Q?.kind==="climb"){let be=Tr(Q.t/Q.duration,0,1),me=Q.kind==="vault";D(Q.yaw,23,K),$.set(0,0);let _e=me?lt(be,0,.98):.2*lt(be,0,.35)+.8*lt(be,.49,.95),Te=Q.from.clone().lerp(Q.to,_e),Ge=Q.height+(me?.28:.12);if(Te.y=Xd(Q.from.y,Ge,lt(be,.05,me?.42:.66)),Te.y=Xd(Te.y,Q.to.y,lt(be,me?.61:.75,.97)),S(Te.x,Te.z,Te.y,Q.b))l.copy(Te);else return w=null,y=0,0;return be>=1&&(w=null,x=.21),0}if(Q?.kind==="punch"){F=0;let be=Q.t/Q.duration;$.multiplyScalar(Math.exp(-K*17));let me=(lt(be,.13,.44)-lt(be-K/Q.duration,.13,.44))*(U===2?.28:.15),_e=l.x+Mn(Q.yaw)*me,Te=l.z+bn(Q.yaw)*me;return S(_e,Te,l.y)&&Ar(T(_e,Te)-l.y)<.2&&(l.x=_e,l.z=Te),!Q.hit&&be>=.4&&(Q.hit=!0,o.strike(l,Q.yaw,U===2)),be>=1&&(w=null,R&&(R=!1,G())),0}Q?.kind==="takeoff"&&Q.t>=Q.duration&&(y=Q.fast?4.65:4.15,w=null);let pe=y!==0||l.y>T(l.x,l.z)+.06;$.lerp(V,1-Math.exp(-K*(pe?V.lengthSq()?2.45:.42:V.lengthSq()?10.5:15)));let Ue=ei(1,Math.ceil(K*65));for(let be=0;be<Ue;be++){let me=K/Ue,_e=l.x+$.x*me,Te=l.z+$.y*me,Ge=(W,yt)=>S(W,yt,l.y)&&!o.list.some(We=>!We.fall&&l.y<.85&&Rf(We.x-W,We.z-yt)<.55&&Rf(We.x-W,We.z-yt)<Rf(We.x-l.x,We.z-l.z));Ge(_e,l.z)&&(l.x=_e),Ge(l.x,Te)&&(l.z=Te);let je=T(l.x,l.z);y||l.y>je+.17?(l.y+=y*me-5.8*me*me,y-=11.6*me,l.y<=je&&(x=.24,y=0,l.y=je)):l.y=Pf(l.y,je,30,me)}let Pe=Rf(l.x-J,l.z-ne)/ei(K,1e-5),He=0;return Pe>.05&&(He=Yg(Yd(l.x-J,l.z-ne)-e.rotation.y),D(e.rotation.y+He,pe?6:15,K)),F=Pf(F,Tr(He,-1,1)*Cf(Pe/1.35,1),12,K),Pe}function oe(K,V,$){if($<=0)return;let te=d[K+"Shoulder"],Q=d[K+"Elbow"],J=d[K+"Wrist"],ne=te.getWorldPosition(hs()),pe=V.clone().sub(ne),Ue=Q.position.length(),Pe=J.position.length(),He=Tr(pe.length(),.07,Ue+Pe-.001);pe.normalize();let be=hs(K==="L"?.62:-.62,-1,-.38).applyQuaternion(e.quaternion);be.addScaledVector(pe,-be.dot(pe)).normalize();let me=(Ue*Ue-Pe*Pe+He*He)/(2*He),_e=ne.clone().addScaledVector(pe,me).addScaledVector(be,Math.sqrt(ei(0,Ue*Ue-me*me)));function Te(Ge,je,W){let yt=Ge.parent.getWorldQuaternion(new qt).invert(),We=W.clone().sub(Ge.getWorldPosition(hs())).applyQuaternion(yt).normalize(),rt=new qt().setFromUnitVectors(je.position.clone().normalize().applyQuaternion(Ge.quaternion),We);Ge.quaternion.slerp(rt.multiply(Ge.quaternion),$)}Te(te,Q,_e),Te(Q,J,V)}function Z(K,V,$,te,Q){g();let J=d,ne=Q?null:w,pe=Mn(te*wr*2),Ue=Cf(1,V/1.35);C=Pf(C,Tr((V-I)/ei(.001,K)*.009,-.11,.16),8,K),I=V;let Pe=Q?0:F;J.Spine.rotateX(C+$*.055),J.Skull.rotateX(-C*.65-$*.05),J.Chest.rotateZ(-Pe*(.13+.16*$)-Ue*.029*pe),J.Chest.rotateY(Pe*.19+Ue*.044*bn(te*wr*2)),J.Skull.rotateY(Pe*.4),J.Skull.rotateZ(Pe*.09),J.Pelvis.rotateZ(-Pe*.078*$),J.Pelvis.position.x+=Ue*.012*pe,J.Pelvis.position.y+=Ue*.009*bn(te*wr*4-.48),J.Spine.rotateZ(-.024*Ue*pe);for(let[me,_e]of[["L",1],["R",-1]]){J[me+"Elbow"].rotateX(-Ue*(.22-.13*$)+_e*.09*pe*Ue),J[me+"Shoulder"].rotateX(.1*Ue+_e*.07*Ue*bn(te*2*wr)),J[me+"Wrist"].rotateZ(.055*_e*Ue*pe);let Te=ei(0,-_e*pe)*$;J[me+"Knee"].rotateX(.14*Te),J[me+"Hip"].rotateX(-.11*Te),J[me+"Ankle"].rotateX(-.025*Te)}for(let me of p)me.morphTargetInfluences[0]=ne?.kind==="punch"?1:Q?$*.57:ei($*.65,Tr(b*2,0,1));if(Q)return;M=Pf(M,y?1:0,y?23:19,K);let He=ne?.kind==="takeoff"?lt(ne.t,0,.115):x?Mn(wr*x/.24):0;if(He||M>.005){let me=Tr((y+4)/8,0,1);J.Pelvis.position.y-=.14*He,J.Spine.rotateX(.33*He+.13*M);for(let[_e,Te]of[["L",1],["R",-1]]){let Ge=Te>0?1:0;_(_e+"Hip",-.34-Ge*.88*me,0,Te*.05,M),_(_e+"Knee",.5+.64*me+(1-Ge)*.39,0,0,M),_(_e+"Shoulder",Te*.73*me-.13,0,Te*.56,M),_(_e+"Elbow",-.69,0,0,M),J[_e+"Hip"].rotateX(-.52*He),J[_e+"Knee"].rotateX(1.04*He),J[_e+"Ankle"].rotateX(-.52*He),J[_e+"Shoulder"].rotateX(.65*He)}}if(!ne)return;let be=Tr(ne.t/ne.duration,0,1);if(ne.kind==="punch"){let me=lt(be,0,.19)*(1-lt(be,.61,1)),_e=lt(be,.16,.43)*(1-lt(be,.45,.79)),Te=ne.side>0?"L":"R",Ge=Te==="L"?"R":"L";J.Pelvis.rotateY(ne.side*(.18*me-.52*_e)),J.Pelvis.position.y-=.06*me,J.Chest.rotateY(ne.side*(.23*me-.58*_e)),J.Spine.rotateX(.16*_e),J.Skull.rotateY(ne.side*(-.36*me+.86*_e)),_(Ge+"Shoulder",-.55,0,0,me),_(Ge+"Elbow",-1.91,0,0,me),_(Te+"Shoulder",-.17-1.31*_e,ne.side*.36*_e,ne.side*(-.19+.23*_e),me),_(Te+"Elbow",-1.86+1.79*_e,0,0,me),_(Te+"Wrist",-.08,0,-ne.side*.24,me);for(let je of["L","R"])J[je+"Knee"].rotateX(.44*me),J[je+"Hip"].rotateX((je===Te?-.07:-.42)*me)}else if(ne.kind==="vault"||ne.kind==="climb"){let me=ne.kind==="vault",_e=lt(be,.04,.32)*(1-lt(be,.67,1)),Te=lt(be,.1,.38)*(1-lt(be,.65,.95));J.Pelvis.position.y-=Te*(me?.3:.39),J.Chest.rotateX(.16*_e),J.Spine.rotateX(.73*_e),J.Skull.rotateX(-.54*_e),J.Pelvis.rotateZ(me?.37*Te:0);for(let[Ge,je]of[["L",1],["R",-1]]){let yt=(je===1?lt(be,.02,.34):lt(be,.23,.55))*(1-lt(be,je===1?.59:.75,.99));_(Ge+"Hip",je===1?-1.86:-1.25,0,me?-.61:je*.28,yt),_(Ge+"Knee",1.95,0,0,yt),_(Ge+"Ankle",-.36,0,0,yt),_(Ge+"Shoulder",-1.28,0,je*.15,_e);let We=ne.edge.clone().add(hs(je*.217*bn(ne.yaw),.08,-je*.217*Mn(ne.yaw)));oe(Ge,We,lt(be,.1,.25)*(1-lt(be,.49,.73)))}}else if(ne.kind==="door"&&ne.t>=ne.walk){let me=ne.exit?1-ne.u:ne.u,_e=lt(me,.32,.76),Te=lt(me,0,.17)*(1-lt(me,.34,.58)),Ge=lt(me,.2,.61);J.Pelvis.position.y-=_e*(h>1.6?.34:.46),J.Spine.rotateX(.76*Ge+.16*Te),J.Skull.rotateX(.36*Ge),J.Chest.rotateZ(ne.side*.14*Ge);for(let[We,rt]of[["L",1],["R",-1]]){let ve=lt(me,rt===ne.side?.44:.29,rt===ne.side?.79:.6);_(We+"Hip",-1.49-.34*_e,0,rt*.085,ve),_(We+"Knee",1.32-.28*_e,0,0,ve),_(We+"Ankle",.52,0,0,_e),_(We+"Shoulder",-.82,0,rt*.09,Ge),_(We+"Elbow",-.68,0,0,Ge)}let je=1.14*(ne.exit?lt(ne.u,.01,.28)*(1-lt(ne.u,.71,.97)):lt(me,.12,.43)*(1-lt(me,.77,.99))),W=B(ne.side,c+.04+1.16*Mn(je),-.865+1.16*bn(je));W.y+=.91,oe(ne.side>0?"L":"R",W,Te);let yt=B(ne.side,c-.08+.68*Mn(je),-.865+.68*bn(je));yt.y+=.82,oe(ne.side>0?"R":"L",yt,lt(me,.58,.76))}}function re(){if(w?.kind!=="door"||w.t<w.duration)return null;let K=w;return w=null,u(K.side,0),K.exit?(l.copy(K.stand),e.visible=!0):t.start(),K.exit?"exit":"enter"}function ce(){m();for(let K of p)K.morphTargetInfluences[0]=0;w?.kind==="door"&&(u(w.side,0),l.copy(w.stand),e.visible=!0),w=null}return{step:Y,jump:O,board:L,punch:G,pose:Z,restore:m,finish:re,cancel:ce,floor:T,get busy(){return!!w||!E()},get boarding(){return w?.kind==="door"}}}var{abs:wn,min:$d,max:Zg,hypot:Kd,sin:Zd,cos:Jd,exp:Jg,atan2:nM,sign:RT}=Math;function jg(i){let{auto:e,traffic:t,blocks:n,fx:r}=i,s=(_,T=0)=>({g:_,vx:T,vz:0,turn:0,crashed:!1,time:0}),a=s(e),o=t.map(([_,T])=>({...s(_,7*T),dir:T,lane:_.position.z})),l=[a,...o],c=new Map,f=0;function u(){Object.assign(a,s(e),{pending:!1,driving:!1})}function h(_,T,S,w,y){if(_===a&&!_.driving)return;let x=_.g.position;_.vx+=T,_.vz+=S,_.turn=Zg(-3.4,$d(3.4,_.turn+((y-x.z)*T-(w-x.x)*S)*.27)),_.crashed=!0,_.time=0,_===a&&(_.pending=!0)}function p(_,T){let{other:S,nx:w,nz:y,px:x,pz:M}=T,F=l.find(b=>b.g===S),C=(_.vx-F.vx)*w+(_.vz-F.vz)*y;if(C<=.01)return;let I=C*(F===a&&!a.driving?1.12:.59);h(_,-w*I,-y*I,x,M),h(F,w*I,y*I,x,M);let U=[_.g.id,F.g.id].sort().join("/");C<2.65||f-(c.get(U)??-1)<.38||(c.set(U,f),r.hit([x,M,0,0],C*1.14,0,_.g),r.dent(S,$d(1,C/13),x,M),i.people?.alarm(x,M,C))}function d(_){let T=-134*_.dir;if(o.some(x=>x!==_&&wn(x.g.position.x-T)<7&&wn(x.g.position.z-_.lane)<3))return;let{g:S,dir:w,lane:y}=_;_.crashed&&r.repair(S),S.userData.hazard.visible=!1,S.position.set(T,0,y),S.rotation.y=-w*Math.PI/2,Object.assign(_,s(S,7*w)),ds(S,1)}function v(_,T,S){let{g:w,dir:y}=_,x=w.position,{L:M,W:F,spin:C}=w.userData;if(_.crashed){_.time+=T,w.userData.hazard.visible=!!w.userData.damage&&_.time%.88<.43;let R=Jg(-T*(.97-.26*i.weather.wet));if(_.vx*=R,_.vz*=R,_.turn*=Jg(-T*1.72),_.time>7&&Kd(x.x-S.x,x.z-S.z)>46){d(_);return}if(Kd(_.vx,_.vz)<.12&&wn(_.turn)<.035){_.vx=_.vz=_.turn=0,C(0,0,!1);return}}else{if(wn(x.x)>135){d(_);return}let R=(D,O,G)=>wn(O-x.z)<F+G&&(D-x.x)*y>0&&(D-x.x)*y<M+G+3.45,E=!a.driving&&R(S.x,S.z,.45)||i.people?.inPath(R)||l.some(D=>D!==_&&Dn(D.g,x.x+y*(M+2.25),x.z,1.37));if(_.vx=y*(E?Zg(0,wn(_.vx)-T*11):$d(7,wn(_.vx)+T*3.4)),E&&wn(_.vx)<.02){C(0,0,!0);return}}let I=x.x+_.vx*T,U=x.z+_.vz*T,b=w.rotation.y+_.turn*T;if(_.crashed&&wn(I)<120){let R=Af(I,U,b,F,M,n);if(R){let E=Kd(_.vx,_.vz),O=r.hit(R,E,nM(-_.vx,-_.vz),w)?.52:-.18;_.vx*=O,_.vz*=O,_.turn*=O;return}}if(!a.driving&&wn(S.x-I)<F*wn(Jd(b))+M*wn(Zd(b))+.28&&wn(S.z-U)<M*wn(Jd(b))+F*wn(Zd(b))+.28){_.vx=_.vz=_.turn=0,C(0,0,!0);return}for(let R of l)if(R!==_){let E=Ef(I,U,b,F+.01,M+.02,R.g);if(!E)continue;(_.vx-R.vx)*E.nx+(_.vz-R.vz)*E.nz>.04?p(_,E):_.crashed&&(_.turn*=.65);return}x.set(I,0,U),w.rotation.y=b,C((-Zd(b)*_.vx-Jd(b)*_.vz)*T,0,!_.crashed&&wn(_.vx)<6.8),_.crashed&&ds(w,T,0,_.turn*.022)}function g(_,T,S){f+=_,a.driving=S,!S&&a.crashed&&u();let w=Math.ceil(_*60);for(let y=0;y<w;y++)for(let x of o)v(x,_/w,T);i.people.tick(_,l,T)}function m(){u();for(let _ of o)Ef(e.position.x,e.position.z,e.rotation.y,e.userData.W+.25,e.userData.L+.25,_.g)&&d(_)}return{tick:g,player:a,contact:p,reset:u,cars:o,clearSlot:m}}function Lf(i){let e=new Map,t=new Map,n=i.clone();return Qg(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Qg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Qg(i.children[n],e.children[n],t)}var{abs:Er,sin:ps,cos:If,hypot:_i,max:Df,min:Nf,exp:Uf,atan2:Wo,sign:Ff}=Math,Of=i=>Xt.smoothstep(i,0,1),ex=[14316604,2320233,12627342,8606332,5467802,9318961,3487305],iM=[[8.14,10,8.14,43,.27],[8.6,8,-8.6,8,.055],[-8.26,9,-8.26,45,.64],[-8.15,-8.3,8.15,-8.3,.51],[8.22,-9,8.22,-49,.22],[-8.17,-46,-8.17,-9,.45],[-49,8.2,-10,8.2,.73],[10,-8.3,50,-8.3,.32],[55.78,44,55.78,10,.4],[-55.86,10,-55.86,49,.55],[-55.83,-9,-55.83,-48,.66],[55.83,-10,55.83,-49,.4],[9,55.82,51,55.82,.54],[-49,-55.82,-10,-55.82,.88],[-8.4,56.1,8.4,56.1,.4],[8.4,-55.8,-8.4,-55.8,.85],[56.1,8.45,56.1,-8.45,.22],[-56.14,-8.4,-56.14,8.4,.61]];function tx(i,{hero:e,clips:t}){let{scene:n,blocks:r}=i;function s(d){let v=Lf(e),g=new fn;v.visible=!0,v.rotation.set(0,0,0),v.position.set(0,-.93,0),g.add(v),n.add(g);let m=new bt({color:ex[d.id%ex.length],roughness:.86}),_=new bt({color:[2634565,3158070,5851453][d.id%3]}),T=[];v.traverse(M=>{if(!M.isMesh)return;let F=M.material.name;(["Hair","Hair umber","Steel","Watch dial","Laces","Ear interior","Stitching"].includes(F)||d.id%3!==1&&["Webbing","Bag"].includes(F))&&T.push(M),F==="Cotton denim"&&M.parent.name!=="Head"&&(M.material=M.name.includes("Leg")?_:m)}),T.forEach(M=>M.removeFromParent());let S=new as(v),w=t.map((M,F)=>S.clipAction(M).setEffectiveWeight(F===1?1:0).play()),y={};for(let M of["Chest","Skull","LShoulder","RShoulder","LElbow","RElbow","LHip","RHip","LKnee","RKnee"])y[M]=v.getObjectByName(M);let x=[1,.94,1.02,.975][d.id%4];return g.scale.set(x*(d.id%2?1.09:.94),x,x),{pivot:g,mixer:S,actions:w,joints:y,scale:x}}let a=iM.map(([d,v,g,m,_],T)=>({id:T,x:d+(g-d)*_,z:v+(m-v)*_,ends:[[d,v],[g,m]],to:1,angle:Wo(g-d,m-v),panic:0,wait:0,phase:_,fall:null,safe:0,motion:0}));function o(d,v,g){for(let m of a){let _=m.x-d,T=m.z-v;if(m.fall||_i(_,T)>Nf(17,5+g*.82))continue;let[[S,w],[y,x]]=m.ends;m.to=+(_*(y-S)+T*(x-w)>=0),m.wait=0,m.panic=2.3+m.id%3*.45,_i(m.x-m.ends[m.to][0],m.z-m.ends[m.to][1])<.7&&(m.wait=m.panic+.6)}}let l=(d,v)=>r.some(([g,m,_,T])=>Er(g-d)<_+.19&&Er(m-v)<T+.19);function c(d,v,g){let m=ps(v),_=If(v),T=g?1.26:1.13,S=null,w=T;for(let x of a){let M=x.x-d.x,F=x.z-d.z,C=_i(M,F);if(x.safe||x.fall||C>w||M*m+F*_<C*.65||Er(d.y-In(x.x,x.z))>.56)continue;let I=!0;for(let U=.12;U<1;U+=.12){let b=d.x+U*M,R=d.z+U*F;if(l(b,R)||[i.auto,...i.traffic.map(([E])=>E)].some(E=>Dn(E,b,R,.01))){I=!1;break}}I&&(w=C,S=x)}if(!S)return;let y=S;o(d.x,d.z,3),y.angle=Wo(-m,-_),g||y.stun>.06?(y.fall={t:0,power:.23,vx:m*2.7,vz:_*2.7},y.stun=0):(y.stun=.73,y.push=[m,_],y.safe=.16)}function f(d,v){for(let g of v){let m=_i(g.vx,g.vz),_=g.g,T=d.x-_.position.x,S=d.z-_.position.z;if(Er(T)>24||Er(S)>24)continue;if(m<=2.2&&Dn(_,d.x,d.z,.24)){let x=If(_.rotation.y),M=ps(_.rotation.y),F=Ff(T*x-S*M)||1,C=Ff(T*M+S*x)||1,I=_.userData.W+.26-Er(T*x-S*M),U=_.userData.L+.26-Er(T*M+S*x),b=d.x+(I<U?F*I*x:C*U*M),R=d.z+(I<U?-F*I*M:C*U*x);l(b,R)||(d.x=b,d.z=R)}if(m<.5)continue;let w=(T*g.vx+S*g.vz)/m,y=(T*g.vz-S*g.vx)/m;if(!d.safe&&m>2.2&&Dn(_,d.x,d.z,.18)&&w>-.72){let x=(Ff(y)||1)*(1.55+Nf(1.7,m*.12)),M=Nf(1,m/15);d.fall={t:0,power:M,vx:g.vx/m*(2+5*M)+g.vz/m*x,vz:g.vz/m*(2+5*M)-g.vx/m*x},d.angle=Wo(-g.vx,-g.vz),m>6&&i.fx.dent(_,M*.19,d.x,d.z),o(d.x,d.z,m);return}if(!d.panic&&w>0&&w<_.userData.L+Nf(5.5,m*.68)&&Er(y)<1.76&&m>4){let[[x,M],[F,C]]=d.ends;d.to=+(y*((F-x)*g.vz-(C-M)*g.vx)>0),d.wait=.12+.09*(d.id%4),d.panic=2.1}}}function u(d,v,g,m){if(d.safe=Df(0,d.safe-v),d.panic=Df(0,d.panic-v),d.fall||f(d,g),d.fall){let I=d.fall,U=I.t+=v,b=Uf(-v*(U<.48?1.27:5));if(I.vx*=b,I.vz*=b,l(d.x+I.vx*v,d.z)?I.vx*=-.18:d.x+=I.vx*v,l(d.x,d.z+I.vz*v)?I.vz*=-.18:d.z+=I.vz*v,U>.36)for(let{g:R}of g){if(!Dn(R,d.x,d.z,.36))continue;let E=R.rotation.y,D=If(E),O=ps(E),G=Ff((d.x-R.position.x)*D-(d.z-R.position.z)*O)||1,B=d.x+D*G*v*3.4,L=d.z-O*G*v*3.4;l(B,L)||(d.x=B,d.z=L)}if(d.motion=0,U>2.25+I.power*1.35){d.fall=null,d.safe=1.5,d.panic=2.6,d.wait=0;let[R,E]=d.ends;d.to=+(_i(R[0]-d.x,R[1]-d.z)>_i(E[0]-d.x,E[1]-d.z))}return}if(d.motion=0,d.stun>0){d.stun=Df(0,d.stun-v);let I=v*1.72*(d.stun/.73)**2,U=d.x+d.push[0]*I,b=d.z+d.push[1]*I;!l(U,b)&&!g.some(R=>Dn(R.g,U,b,.25))&&(d.x=U,d.z=b);return}if(d.wait>0){d.wait-=v;return}let[_,T]=d.ends[d.to],S=_-d.x,w=T-d.z,y=_i(S,w);if(y<.17){d.to^=1,d.wait=d.panic+.65+d.id%3*.37;return}let x=Wo(S,w)-d.angle;d.angle+=Wo(ps(x),If(x))*(1-Uf(-v*12));let M=d.panic?3.5:1.26+d.id%4*.085,F=d.x+M*v*S/y,C=d.z+M*v*w/y;if(l(F,C)){d.to^=1,d.wait=.25;return}if(!i.flow.player.driving&&m.y<.8&&_i(m.x-F,m.z-C)<.69&&_i(m.x-F,m.z-C)<_i(m.x-d.x,m.z-d.z)){d.to^=1,d.wait=d.panic?.12:.65;return}if(g.some(I=>Dn(I.g,F,C,.24)&&!Dn(I.g,d.x,d.z,.24))){d.to^=1,d.wait=d.panic?.08:.42;return}d.x=F,d.z=C,d.motion=M,d.phase=(d.phase+v*M/(d.panic?2.45:1.39))%1}function h(d,v){let{pivot:g,scale:m,mixer:_,actions:T,joints:S}=d.model,w=d.fall,y=w?.t||0,x=w?Of((y-1.42-w.power*1.35)/.83):0,M=w?Of(y/.48)*(1-x):0,F=w?Df(0,(1.6+w.power*2.7)*y-4.9*y*y):0;g.position.set(d.x,In(d.x,d.z)+(.934-.745*M)*m+F,d.z),g.rotation.set(-M*1.52,d.angle,.25*M*ps(y*5)*Uf(-y),"YXZ");let C=d.motion?d.panic?2:1:0;if(T.forEach((I,U)=>{I.weight+=((U===C?1:0)-I.weight)*(1-Uf(-v*19)),U?I.time=d.phase*(U===1?1.02:.7):I.time+=v}),_.update(0),d.stun>0&&!w){let I=Of(d.stun/.31),U=ps((.73-d.stun)*8)*I;S.Chest.rotateX(-.36*U),S.Skull.rotateX(-.34*U),S.Chest.rotateY(.39*U);for(let b of["L","R"])S[b+"Shoulder"].rotateX(-.61*I),S[b+"Elbow"].rotateX(-1.63*I),S[b+"Hip"].rotateX((b==="L"?.24:-.36)*I)}if(w){let I=Of(y/.16)*(1-x),U=ps(x*Math.PI);S.Chest.rotateX(.15*M+.76*U),S.Skull.rotateX(.22*M);for(let b of["L","R"]){let R=b==="L"?1:-1;S[b+"Shoulder"].rotateZ(R*I*(.96+.34*R)),S[b+"Elbow"].rotateX(-I*.55),S[b+"Hip"].rotateX(-I*(.43+.2*R)-U*.64),S[b+"Knee"].rotateX(I*(.83+.41*R)+U*.77)}}}function p(d,v,g){for(let m of a){u(m,d,v,g);let _=_i(m.x-g.x,m.z-g.z)<42;_&&!m.model&&(m.model=s(m)),m.model&&(m.model.pivot.visible=_),_&&h(m,d)}}return{tick:p,alarm:o,strike:c,list:a,inPath:d=>a.some(v=>d(v.x,v.z,.34))}}var{abs:tn,min:nx,max:ms,hypot:jd,sin:Wn,cos:ti,PI:va,sign:ix}=Math,gs=i=>document.querySelector(i),{clamp:ya,damp:qo}=Xt;function rx(i,e,t,n,r){let{auto:s,blocks:a,camera:o,traffic:l}=i,{L:c,W:f,base:u,type:h,body:p,spin:d}=s.userData,v=s.position,g=e.position,m=null,_=0,T=0,S=0,{fx:w,weather:y,flow:x}=i,M=x?.player,F=0,C=0,I=0;function U(){if(!M?.pending)return;let te=s.rotation.y,Q=b;b=-Wn(te)*M.vx-ti(te)*M.vz,F=M.vx+Wn(te)*b,C=M.vz+ti(te)*b,I=ms(I,nx(.13,jd(F,C,b-Q)*.011)),_=T=0,M.pending=!1}let b=0,R=0,E=0,D=!1,O=!1,G=0,B=0,L=.29,q=0,Y=[[4.75,-30,0],[-4.75,-30,va],[-33,5.25,-va/2],[59.25,30,va],[32,-58.75,va/2],[4.75,24.75,0],[-59.25,33,0]][n.place];r&&(v.set(Y[0],0,Y[1]),s.rotation.y=Y[2],i.usedCar=!1,ds(s,1),x?.clearSlot());let oe=(te,Q,J=.26)=>{let ne=te-v.x,pe=Q-v.z,Ue=s.rotation.y;return tn(ti(Ue)*ne-Wn(Ue)*pe)<f+J&&tn(Wn(Ue)*ne+ti(Ue)*pe)<c+J},Z=()=>jd(v.x-g.x,v.z-g.z)<5.5;function re(){for(let te of[-.35,1.1,-1.3,2.9])for(let Q of[-1.66,1.66,0]){let J=s.rotation.y,ne=v.x+ti(J)*Q+Wn(J)*te,pe=v.z-Wn(J)*Q+ti(J)*te;if(!oe(ne,pe)&&!a.some(([Ue,Pe,He,be])=>tn(Ue-ne)<He+.32&&tn(Pe-pe)<be+.32)&&!l.some(([Ue])=>Dn(Ue,ne,pe,.34)))return[ne,In(ne,pe)+.007,pe]}}function ce(){let te=re();return te?(x?.reset(),F=C=0,g.set(...te),e.rotation.y=s.rotation.y+va,e.visible=!0,D=!1,t.clear(),b=0,R=0,O=!1,_=T=0,w?.skid(0,0,0,0),ds(s,1),d(0),!0):(O=!1,!1)}function K(){if(D){O=!0;return}M&&(M.driving=!0),D=!0,t.clear(),e.visible=!1,g.copy(v),E=s.rotation.y,B=0,q=0,G=0}function V(te,Q,J,ne){U();let pe=[72,101,133,115][h-4]/3.6,Ue=b,Pe=y?.wet??0;S=Math.max(0,S-te);let He=(t.has("ShiftLeft")||t.has("ShiftRight"))&&b>4.5&&!ne&&!O;t.has("KeyR")&&tn(b)<.3&&w?.repair();let be=ne||O||b*Q<0;ne||O||!Q?b=ix(b)*ms(0,tn(b)-te*(ne||O?13*(1-.18*Pe):1.55+tn(b)*.074)):b=ya(b+te*Q*(be?11:Q<0?4:[4.1,5.6,7.2,6.1][h-4]),-6,pe);let me=Tf(v.x,v.z);me>7&&(b*=Math.exp(-te*(me>11.5?.84:.4))),He&&(b*=Math.exp(-te*(.24+.12*tn(_)))),R=qo(R,J*.59/(1+.007*b*b),J?7:11,te);let _e=Math.max(1,Math.ceil(te*90)),Te=0;for(let Ae=0;Ae<_e;Ae++){let N=te/_e,A=b*N,j=b*Math.tan(R)/(u*2),he=_,de=He?ya((b-4.5)/4,0,1):0;T=qo(T,j*(1+de*.51),He?5:12,N),_=qo(_,de*ya(T*.43,-.69,.69)*(1+Pe*.22),He?4.8:5.7-Pe*2,N);let Me=j*N+(_-he)+de*j*N*.13,Se=s.rotation.y+Me+(M?.turn||0)*N;M&&(M.turn*=Math.exp(-2.6*N)),F*=Math.exp(-3.3*N),C*=Math.exp(-3.3*N);let se=Se-Me*.5-(_+he)*.5,le=v.x+F*N-Wn(se)*A-u*(Wn(Se-_)-Wn(Se-Me-he)),ye=v.z+C*N-ti(se)*A-u*(ti(Se-_)-ti(Se-Me-he));M&&(M.vx=(le-v.x)/ms(1e-6,N),M.vz=(ye-v.z)/ms(1e-6,N));let Oe=Af(le,ye,Se,f+.023,c+.055,a,l);if(Oe){if(Oe.other&&x){x.contact(M,Oe),U(),M.turn*=.94;break}let z=ix(b||1)*jd(b,F,C);S<=0&&tn(z)>4&&i.people?.alarm(le,ye,tn(z));let fe=!Oe.other&&S<=0&&w?.hit(Oe,z,Se);if(S=.29,fe){b*=.53;continue}M&&(M.turn=M.vx=M.vz=0),b=F=C=0,_=T=0;break}v.set(le,0,ye),s.rotation.y=Se,Te+=A}Te&&(i.usedCar=!0),w?.skid(te,_,b,Pe);let Ge=gs("#slideInfo");if(Ge&&w&&(Ge.textContent=w.degrees>5?"\u0414\u0440\u0438\u0444\u0442 \xB7 "+w.degrees+"\xB0":w.damage?"\u0423\u0440\u043E\u043D "+w.damage+"%"+(tn(b)<.3?" \xB7 \u041F\u043E\u0447\u0438\u043D\u0438\u0442\u044C":""):"",Ge.hidden=!Ge.textContent,Ge.disabled=tn(b)>.3),d(Te,R,be||He),ds(s,te,ya((b-Ue)*.003/ms(.001,te),-.046,.024),ya(-R*b*b*.0024,-.067,.067)),g.copy(v),O&&tn(b)<.12&&ce())return!0;q-=te,(q<0||tn(b)>2&&q<1.38)&&(B=qo(B,0,5,te));let je=s.rotation.y-_*.77-E;E+=Math.atan2(Wn(je),ti(je))*(1-Math.exp(-7*te));let W=E+B,yt=(G?10.4:7.08)+ms(0,.84-o.aspect)*4+ms(0,.72-o.aspect)*tn(_)*14+tn(b)*.045,We=yt*ti(L),rt=1.04+yt*Wn(L),ve=Wn(W),It=ti(W);for(let Ae=2;Ae<We;Ae+=.3)if(a.some(([N,A,j,he,de=20])=>j+he>.85&&de>1.3+Ae*Wn(L)&&tn(v.x+ve*Ae-N)<j+.23&&tn(v.z+It*Ae-A)<he+.23)){rt+=We-Ae,We=Ae-.32;break}let ue=nx(We,qo(m??We,We,5,te));return m=ue,o.position.set(v.x+ve*ue,rt+p.position.y+(We-ue)*.43,v.z+It*ue),o.lookAt(v.x-ve,1+p.position.y,v.z-It),I*=Math.exp(-te*9),I>.002&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(o.translateY(I*Math.sin(72*I)),o.rotateZ(.19*I*Math.cos(88*I))),gs("#speed").textContent=Math.round(tn(b)*3.6),gs("#gear").textContent=O?"\u0421\u0422\u041E\u041F":b<-.05?"R":b>.05?"D":"P",gs("#locator").setAttribute("transform",`translate(${v.x} ${v.z}) rotate(${-s.rotation.y*180/va})`),!1}function $(){let te=(Q,J)=>{let ne=gs(Q);ne.onpointerdown=pe=>{ne.setPointerCapture(pe.pointerId),t.add(J),ne.classList.add("pressed")},ne.onlostpointercapture=()=>{t.delete(J),ne.classList.remove("pressed")}};te("#left","KeyA"),te("#right","KeyD"),te("#gas","KeyW"),te("#reverse","KeyS"),te("#brake","Space"),te("#slip","ShiftLeft"),gs("#slideInfo").onclick=()=>{tn(b)<.3&&w.repair()},gs("#cam").onclick=()=>G^=1}return{get braking(){return O},get driving(){return D},get angle(){return E+B},start:K,leave:ce,available:Z,inside:oe,step:V,controls:$,pan(te,Q){B-=te*.007,L=ya(L+Q*.004,.075,.79),q=1.85},camera(){G^=1}}}function sx(i,e){return`<div class="dash glass"><b id="gear">P</b><strong id="speed">0</strong><small>\u043A\u043C/\u0447</small></div>
 <svg id="mini" viewBox="-128 -128 256 256">
 ${[-64,0,64].map(t=>`<path stroke="#647283" stroke-width="14" d="M-128 ${t}h256M${t} -128v256"/>`).join("")}
 ${i.map(([,t,n,r],s)=>`<circle cx="${t}" cy="${n}" r="${s===e?12:5}" fill="${r}" stroke="#151a22" stroke-width="2"/>`).join("")}
 <path id="locator" fill="#ffcc25" stroke="#181c25" stroke-width="3" d="M0 -16L11 12L0 7L-11 12Z"/></svg>
 <button id="slideInfo" class="glass" hidden></button><button id="slip" class="glass">\u0414\u0440\u0438\u0444\u0442</button><div class="pedals"><button id="left">\u276E</button><button id="right">\u276F</button><button id="brake">\u0421\u0442\u043E\u043F</button><button id="reverse">R</button><button id="gas">\u0413\u0430\u0437</button></div>`}function Sa(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Tt;l.morphTargetsRelative=o;let c=0;for(let f=0;f<i.length;++f){let u=i[f],h=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(t){let f=0,u=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+f);f+=i[h].attributes.position.count}l.setIndex(u)}for(let f in s){let u=ax(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<u;++h){let p=[];for(let v=0;v<a[f].length;++v)p.push(a[f][v][h]);let d=ax(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(d)}}}return l}function ax(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let f=i[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=f.isInterleavedBufferAttribute?yn:f.gpuType;if(r===-1&&(r=u),r!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let a=new e(s),o=new Ot(a,t,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let u=l/t;for(let h=0,p=f.count;h<p;h++)for(let d=0;d<t;d++){let v=f.getComponent(h,d);o.setComponent(h+u,d,v)}}else a.set(f.array,l);l+=f.count*t}return r!==void 0&&(o.gpuType=r),o}var rM=new Float64Array(1),kT=new Int32Array(rM.buffer);function Qd(i,e){if(e===yd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===da||e===Bo){let t=i.getIndex();if(t===null){let s=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===da)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ox;function lx(){let i=new ra;return ox??=Promise.all(["urban.webp","panel.webp","foliage.webp"].map(e=>i.loadAsync(e))).then(([e,t,n])=>({ground:e,panel:t,foliage:n})).catch(e=>{throw ox=null,e})}function cx(i,e){let t=e.ground,n=new Map,r=new Uint8Array(256*256),s=68;for(let L=0;L<r.length;L++)s=s*16807%2147483647,r[L]=s%256;let a=new xr(r,256,256,ua);a.magFilter=jt,a.generateMipmaps=!0,a.minFilter=jn,a.wrapS=a.wrapT=kn,a.needsUpdate=!0;function o(L){L.uniforms.grain={value:a},L.fragmentShader=`uniform sampler2D grain;
`+L.fragmentShader}function l(L,q,Y,oe,Z=!0){let re=document.createElement("canvas");re.width=Y,re.height=oe,re.getContext("2d").drawImage(t,L,q,Y,oe,0,0,Y,oe);let ce=new rn(re);return ce.wrapS=ce.wrapT=Z?Ai:kn,ce.anisotropy=8,ce.colorSpace=gt,ce}function c(L,q,Y,oe=0){return new bt({map:L,color:q,roughness:Y,bumpMap:oe?L:null,bumpScale:oe})}function f(L,q){n.has(L)||n.set(L,[]),n.get(L).push(q)}function u(L,q,Y,oe,Z,re,ce,K=1,V=1){let $=new sn(Z,re),te=$.attributes.uv;for(let Q=0;Q<4;Q++)te.setXY(Q,te.getX(Q)*K,te.getY(Q)*V);ce===null?$.rotateX(-Math.PI/2):$.rotateY(ce),$.translate(q,Y,oe),f(L,$)}let h=c(l(629,1,624,598,!1),13554908,.81,.018),p=c(l(2,630,622,622),13226684,.98,.009),d=c(l(2,2,622,622),9475487,.78,.004),v=[],g={value:.14,light:{value:1},sunDir:{value:new H}};function m(L){for(let[q,Y,oe]of L){let Z=Math.round(Math.sin(oe)),re=Math.round(Math.cos(oe));v.push(new pt(q+Z*4,Y+re*4,Z,re))}}h.onBeforeCompile=L=>{o(L),L.fragmentShader=L.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   vec2 f=vMapUv/20.;
   float curb=min(min(f.x,1.-f.x),min(f.y,1.-f.y));
   float stain=texture2D(grain,f*.104).r*.68+texture2D(grain,f*.53).r*.32;
   diffuseColor.rgb*=mix(.53,1.08,smoothstep(.22,.74,stain))*(.69+.31*smoothstep(.0,.014,curb));
  `)},d.onBeforeCompile=L=>{o(L),L.uniforms.wetRoad=g,L.uniforms.lightLevel=g.light,L.uniforms.sunRay=g.sunDir,L.uniforms.bays={value:v},L.fragmentShader="uniform float wetRoad;uniform float lightLevel;uniform vec3 sunRay;uniform vec4 bays["+v.length+`];
`+L.fragmentShader,L.fragmentShader=L.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   vec2 pos=(vMapUv/85.-.5)*298.;
   vec2 lane=abs(mod(pos+32.,64.)-32.);
   float edge=min(lane.x,lane.y);
   float path=max(lane.x,lane.y);
   float aa=clamp(fwidth(edge),.006,.21);
   float ab=clamp(fwidth(path),.006,.4);
   float visibility=1.-smoothstep(.085,.44,fwidth(edge));
   float widthFade=1.-smoothstep(.7,1.6,fwidth(path));
   float block=smoothstep(7.,10.,path);
   float tire=abs(abs(edge-3.45)-.865);
   float dashed=(1.-smoothstep(.064,.064+aa,edge))*smoothstep(9.8,10.+ab,path)*(1.-smoothstep(1.63-ab,1.63+ab,abs(mod(path,6.4)-3.2)));
   float border=(1.-smoothstep(.06,.06+aa,abs(edge-6.57)))*smoothstep(9.6,9.6+ab,path);
   float crossing=(1.-smoothstep(1.34,1.34+ab,abs(path-8.)))*(1.-smoothstep(6.32,6.32+aa,edge))
     *(1.-smoothstep(.30,.30+aa,abs(mod(edge+.6,1.2)-.6)));
   float stopLine=(1.-smoothstep(.11,.11+ab,abs(path-10.75)))*step(.15,edge)*step(edge,6.5);
   float paint=max(max(dashed,border)*visibility,max(stopLine,crossing))*widthFade;
   vec2 street=lane.x<lane.y?vec2(pos.x,pos.y):pos.yx;
   float direction=sign(mod(street.x+32.,64.)-32.);
   float blockID=floor((street.x+32.)/64.)+floor(street.y/64.)*3.;
   float section=fract(sin(blockID*64.8+direction*4.)*848.);
   float q=mod(street.y,64.);
   vec2 lid=vec2(edge-1.42,q-18.-section*25.);
   float radius=length(lid);
   float metal=1.-smoothstep(.35,.36+aa,radius);
   float slots=step(.51,fract((lid.x+lid.y)*16.))*step(.51,fract((lid.x-lid.y)*16.));
   vec3 iron=vec3(.029,.032,.038)+.039*step(radius,.29)*slots+.053*(1.-smoothstep(.008,.015+aa,abs(radius-.31)));
   vec2 drain=abs(vec2(edge-6.78,mod(q+4.,16.)-8.));
   float grate=step(drain.x,.16)*step(drain.y,.33);
   float wear=texture2D(grain,pos*.006).r;
   float patchEdge=abs(q-26.-section*9.)+.36*wear;
   float repair=1.-smoothstep(1.7,1.81+ab,patchEdge+max(0.,edge-4.9));
   diffuseColor.rgb*=1.-.33*repair;
   diffuseColor.rgb*=.91+section*.19;
   diffuseColor.rgb*=1.-.35*smoothstep(6.55,7.,edge);
   float grit=diffuseColor.g;
   float stain=texture2D(grain,pos*.0014).r*.56+texture2D(grain,pos*.004).r*.27+texture2D(grain,pos*.021).r*.17;
   float water=smoothstep(.59-.24*wetRoad,.76-.22*wetRoad,stain+grit*.6+.13*smoothstep(5.1,7.,edge));
   diffuseColor.rgb*=1.08-water*.46;
   diffuseColor.rgb*=.72+.45*texture2D(grain,pos*.0018).r;
   diffuseColor.rgb*=1.-block*(.16*(1.-smoothstep(.07,.53,tire))+.34*smoothstep(6.11,7.,edge));
   diffuseColor.rgb+=vec3(.69,.69,.65)*paint*smoothstep(.009,.076,grit);
   diffuseColor.rgb=mix(diffuseColor.rgb,iron,metal*widthFade);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012+.048*step(.5,fract(drain.y*16.))),grate*widthFade);
   water*=1.-max(metal,grate);
   float zig=0.;
   for(int i=0;i<${v.length};i++){
    vec2 delta=vec2(pos.x,-pos.y)-bays[i].xy;
    float outDist=dot(delta,bays[i].zw);
    float along=dot(delta,vec2(bays[i].w,-bays[i].z));
    float tooth=abs(fract(along*.34)-.5)*3.1-.78;
    float mark=abs(outDist-tooth);
    zig=max(zig,(1.-smoothstep(.078,.08+aa+ab,mark))*(1.-smoothstep(3.55,3.75,abs(along))));
   }
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.51,.044),zig*visibility*widthFade*.84);

  `).replace("#include <opaque_fragment>",`
   vec3 gaze=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
   float glint=pow(max(0.,dot(gaze,sunRay*vec3(-1.,1.,-1.))),40.);
   float sky=pow(1.-clamp(gaze.y,0.,1.),3.);
   vec3 reflected=vec3(.16,.22,.33)*sky+vec3(1.,.51,.19)*glint*lightLevel*1.1;
   outgoingLight+=reflected*(.012+water*(.28+wetRoad*.53))*(ambientLightColor.x+hemisphereLights[0].skyColor.r)*.6;
   #include <opaque_fragment>
  `)},u(d,0,0,0,298,298,null,85,85);let _=c(new Gt(e.panel),16777215,.9);_.map.needsUpdate=!0,_.map.wrapS=_.map.wrapT=kn,_.map.colorSpace=gt,_.map.anisotropy=4,_.onBeforeCompile=L=>{L.vertexShader=`varying vec3 facadeXYZ;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 facadeXYZ=position;`),L.fragmentShader=`varying vec3 facadeXYZ;
`+L.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   vec3 n=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
   float wall=dot(n,facadeXYZ);
   float variant=fract(sin(floor(wall*2.1))*38.17);
   vec3 plaster=mix(vec3(.63,.76,.98),vec3(1.,.66,.44),variant);
   diffuseColor.rgb*=mix(vec3(.42,.46,.54),plaster,smoothstep(.1,2.4,facadeXYZ.y));
  `)};let T=c(l(631,630,620,592),16777215,.46),S=c(l(637,633,177,590),14477807,.43),w=document.createElement("canvas");w.width=w.height=512;let y=w.getContext("2d");for(let L=0;L<4;L++)for(let q=0;q<8;q++){let Y=q*64,oe=L*128,Z=(7*q+11*L)%13,re=y.createLinearGradient(Y,oe,Y+12,oe+115);re.addColorStop(0,Z<4?"#355371":"#496987"),re.addColorStop(.79,Z<4?"#718fa2":"#91adbb"),re.addColorStop(.8,"#354353"),re.addColorStop(1,"#243444"),y.fillStyle=re,y.fillRect(Y,oe,64,128),y.fillStyle="#192737",y.fillRect(Y,oe,2,128),y.fillRect(Y,oe,64,4),y.fillStyle="#c2d4d7",y.fillRect(Y+2,oe,1,128),y.fillRect(Y,oe+124,64,2),Z%3===0&&(y.fillStyle="#24293855",y.fillRect(Y+3,oe+4,61,44+Z*3))}let x=c(new rn(w),16777215,.3);x.map.wrapS=x.map.wrapT=kn,x.map.colorSpace=gt,x.map.anisotropy=4;function M(L,q,Y,oe,Z,re){let ce=re?x:_;for(let K of[-1,1])u(ce,L,Z/2,q+K*(oe/2+0),Y,Z,K>0?0:Math.PI,Math.round(Y/14),Z/13),u(ce,L+K*(Y/2+0),Z/2,q,oe,Z,K*Math.PI/2,Math.round(oe/14),Z/13)}function F(L){let q=document.createElement("canvas");q.width=512,q.height=384;let Y=q.getContext("2d");if(Y.fillStyle="#283139",Y.fillRect(0,0,512,384),L)for(let re of[0,1]){let ce=re*244+14;Y.fillStyle="#43505b",Y.fillRect(ce,12,240,365),Y.fillStyle="#1c2933",Y.fillRect(ce+32,42,177,183),Y.drawImage(t,640,728,164,103,ce+36,46,169,175),Y.fillStyle="#222b31",Y.fillRect(ce+25,286,191,74),Y.fillStyle="#34404a",Y.fillRect(ce+28,289,185,69),Y.fillStyle="#c1c6c9",Y.fillRect(ce+(re?16:212),200,10,64)}else{for(let re=12;re<380;re+=10){let ce=Y.createLinearGradient(0,re,0,re+10);ce.addColorStop(0,"#939a9c"),ce.addColorStop(.28,"#71777b"),ce.addColorStop(.85,"#656a70"),ce.addColorStop(1,"#2f393f"),Y.fillStyle=ce,Y.fillRect(10,re,492,10)}for(let re=0;re<4;re++){let ce=30+re*116;Y.fillStyle="#1d252c",Y.fillRect(ce,109,104,67),Y.drawImage(t,636,721,163,91,ce+5,114,94,57)}Y.fillStyle="#323739",Y.fillRect(227,328,58,11)}let oe=Y.createLinearGradient(0,0,0,384);oe.addColorStop(0,"#04081688"),oe.addColorStop(.23,"#00000000"),oe.addColorStop(.88,"#00000000"),oe.addColorStop(1,"#1a131957"),Y.fillStyle=oe,Y.fillRect(0,0,512,384);let Z=new rn(q);return Z.colorSpace=gt,Z.anisotropy=4,c(Z,16777215,.75)}let C=F(!1),I=F(!0);function U(L,q,Y,oe,Z,re){let ce=re===1||re===6,K=L+Y*2.52,V=q+oe*2.52;u(ce?C:re===5?I:T,K,1.87,V,4.4,3.54,Z);for(let $ of[-1,1])u(ce?C:S,K+oe*$*4.38,1.87,V+Y*$*4.38,4.36,3.54,Z,ce?1:2,1);O(K-Y*.47,V-oe*.47,Y?3:15,Y?15:3)}let b=document.createElement("canvas");b.width=b.height=96;let R=b.getContext("2d"),E=R.createRadialGradient(48,48,1,48,48,48);E.addColorStop(0,"#1c1720a8"),E.addColorStop(.56,"#1c172054"),E.addColorStop(1,"#1c172000"),R.fillStyle=E,R.fillRect(0,0,96,96);let D=new Ct({map:new rn(b),transparent:!0,depthWrite:!1});function O(L,q,Y,oe,Z=.11){u(D,L,Z,q,Y,oe,null)}function G(L,q){u(h,L,.101,q,49.64,49.64,null,20,20),u(p,L,.161,q,41,41,null,23,23);for(let Y of[-1,1])u(p,L,.128,q+Y*20.5,41,.066,Y>0?0:Math.PI,23,.045),u(p,L+Y*20.5,.128,q,41,.066,Y*Math.PI/2,23,.045)}function B(){for(let[L,q]of n){let Y=new dt(Sa(q),L);Y.receiveShadow=!L.transparent,i.add(Y)}n.clear()}return{building:M,ground:G,entrance:U,shade:O,finish:B,grain:a,stopMarkings:m,wet:g}}var Bf=class extends Ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ah(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new kf(t,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new kf(t,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new yh(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=nr.extractUrlBase(e);a=nr.resolveURL(c,this.path)}else a=nr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ia(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(f){t(f),s.manager.itemEnd(e)},o)}catch(f){o(f)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===px){try{a[ft.KHR_BINARY_GLTF]=new Sh(e)}catch(u){r&&r(u);return}s=JSON.parse(a[ft.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ch(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let u=this.pluginCallbacks[f](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let u=s.extensionsUsed[f],h=s.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:a[u]=new rh;break;case ft.KHR_DRACO_MESH_COMPRESSION:a[u]=new Mh(s,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:a[u]=new bh;break;case ft.KHR_MESH_QUANTIZATION:a[u]=new wh;break;default:h.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function sM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Vt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ih=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,f=new Be(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],En);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Pi(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ao(f),c.distance=u;break;case"spot":c=new To(f),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},rh=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,n){let r=[];e.color=new Be(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],En),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,gt))}return Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ah=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(s,s)}return Promise.all(r)}},oh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},lh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ch=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},fh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],En)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,gt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},dh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(s[0],s[1],s[2],En),Promise.all(r)}},hh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ph=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(s[0],s[1],s[2],En),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,gt)),Promise.all(r)}},mh=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},xh=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},_h=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},vh=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},kf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,f=r.count,u=r.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(f,u,h,r.mode,r.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(f*u);return a.decodeGltfBuffer(new Uint8Array(p),f,u,h,r.mode,r.filter),p})})}else return null}},yh=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(f=>(l[c]=f,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let f=c.pop(),u=f.isGroup?f.children:[f],h=c[0].count,p=[];for(let d of u){let v=new tt,g=new H,m=new qt,_=new H(1,1,1),T=new mi(d.geometry,d.material,h);for(let w=0;w<h;w++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,w),l.SCALE&&_.fromBufferAttribute(l.SCALE,w),T.setMatrixAt(w,v.compose(g,m,_));let S=null;for(let w in l)if(w==="_COLOR_0"){let y=l[w];T.instanceColor=new Ki(y.array,y.itemSize,y.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(S===null){let x=T.geometry;S=new Tt,S.name=x.name;for(let M in x.attributes)S.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)S.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&S.setIndex(x.index),S.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)S.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(S.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(S.boundingSphere=x.boundingSphere.clone()),S.drawRange.start=x.drawRange.start,S.drawRange.count=x.drawRange.count,S.userData=Object.assign({},x.userData),T.geometry=S}let y=l[w];S.setAttribute(w,new Ki(y.array,y.itemSize,y.normalized))}wt.prototype.copy.call(T,d),this.parser.assignFinalMaterial(T),p.push(T)}return f.isGroup?(f.clear(),f.add(...p),f):p[0]}))}},px="glTF",Xo=12,fx={JSON:1313821514,BIN:5130562},Sh=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==px)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Xo,s=new DataView(e,Xo),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===fx.JSON){let c=new Uint8Array(e,Xo+a,o);this.content=n.decode(c)}else if(l===fx.BIN){let c=Xo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let f in a){let u=Ah[f]||f.toLowerCase();o[u]=a[f]}for(let f in e.attributes){let u=Ah[f]||f.toLowerCase();if(a[f]!==void 0){let h=n.accessors[e.attributes[f]],p=Ma[h.componentType];c[u]=p.name,l[u]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(u,h){r.decodeDracoFile(f,function(p){for(let d in p.attributes){let v=p.attributes[d],g=l[d];g!==void 0&&(v.normalized=g)}u(p)},o,c,En,h)})})}},bh=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},wh=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},zf=class extends Ci{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,f=r-t,u=(n-t)/f,h=u*u,p=h*u,d=e*c,v=d-c,g=-2*p+3*h,m=p-h,_=1-g,T=m-h+u;for(let S=0;S!==o;S++){let w=a[v+S+o],y=a[v+S+l]*f,x=a[d+S+o],M=a[d+S]*f;s[S]=_*w+T*y+g*x+m*M}return s}},aM=new qt,Th=class extends zf{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return aM.fromArray(s).normalize().toArray(s),s}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ma={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ux={9728:Nt,9729:jt,9984:ca,9985:Pc,9986:Lo,9987:jn},dx={33071:Kn,33648:Ai,10497:kn},eh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oM={CUBICSPLINE:void 0,LINEAR:Xr,STEP:qr},th={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Li})),i.DefaultMaterial}function xs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cM(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,f=e.length;c<f;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,f=e.length;c<f;c++){let u=e[c];if(n){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(h)}if(r){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(h)}if(s){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let f=c[0],u=c[1],h=c[2];return n&&(i.morphAttributes.position=f),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function fM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uM(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nh(t.attributes):e=i.indices+":"+nh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+nh(i.targets[n]);return e}function nh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Eh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var hM=new tt,Ch=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?(this.textureLoader=new ns(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Eo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ia(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return xs(s,o,r),Bi(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,f]of a.children.entries())s(f,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(nr.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=eh[r.type],o=Ma[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new Ot(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=eh[r.type],c=Ma[r.componentType],f=c.BYTES_PER_ELEMENT,u=f*l,h=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,v,g;if(p&&p!==u){let m=Math.floor(h/p),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,T=t.cache.get(_);T||(v=new c(o,m*p,r.count*p/f),T=new Kr(v,p/f),t.cache.add(_,T)),g=new gr(T,l,h%p/f,d)}else o===null?v=new c(r.count*l):v=new c(o,h,r.count*l),g=new Ot(v,l,d);if(r.sparse!==void 0){let m=eh.SCALAR,_=Ma[r.sparse.indices.componentType],T=r.sparse.indices.byteOffset||0,S=r.sparse.values.byteOffset||0,w=new _(a[1],T,r.sparse.count*m),y=new c(a[2],S,r.sparse.count*l);o!==null&&(g=new Ot(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,M=w.length;x<M;x++){let F=w[x];if(g.setX(F,y[x*l]),l>=2&&g.setY(F,y[x*l+1]),l>=3&&g.setZ(F,y[x*l+2]),l>=4&&g.setW(F,y[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=a.name||o.name||"",f.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(f.name=o.uri);let h=(s.samplers||{})[a.sampler]||{};return f.magFilter=ux[h.magFilter]||jt,f.minFilter=ux[h.minFilter]||jn,f.wrapS=dx[h.wrapS]||kn,f.wrapT=dx[h.wrapT]||kn,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Nt&&f.minFilter!==jt,r.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,f;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)f=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(p,d){t.parse(h,p,d)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let p=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");f=Promise.resolve(l).then(function(h){return new Promise(function(p,d){let v=p;t.isImageBitmapLoader===!0&&(v=function(g){let m=new Gt(g);m.needsUpdate=!0,p(m)}),t.load(nr.resolveURL(h,s.path),v,void 0,d)})})}let u=f.then(function(h){return c===!0&&o.revokeObjectURL(l),Bi(h,a),h.userData.mimeType=a.mimeType||dM(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ft.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ta,hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new vr,hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return bt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let u=r[ft.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Be(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],En),o.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,gt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=zt);let f=s.alphaMode||th.OPAQUE;if(f===th.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,f===th.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Ct&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new De(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Ct&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Ct){let u=s.emissiveFactor;o.emissive=new Be().setRGB(u[0],u[1],u[2],En)}return s.emissiveTexture!==void 0&&a!==Ct&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,gt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Bi(u,s),t.associations.set(u,{materials:e}),s.extensions&&xs(r,u,s),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return hx(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],f=uM(c),u=r[f];if(u)a.push(u.promise);else{let h;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=hx(new Tt,c,t),c.mode===ni.TRIANGLE_STRIP?h=h.then(p=>Qd(p,Bo)):c.mode===ni.TRIANGLE_FAN&&(h=h.then(p=>Qd(p,da))),r[f]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let f=a[l].material===void 0?lM(this.cache):this.getDependency("material",a[l].material);o.push(f)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),f=l[l.length-1],u=[];for(let p=0,d=f.length;p<d;p++){let v=f[p],g=a[p],m,_=c[p];if(g.mode===ni.TRIANGLES||g.mode===ni.TRIANGLE_STRIP||g.mode===ni.TRIANGLE_FAN||g.mode===void 0){let T=s.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");T&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=T&&S?new oo(v,_):new dt(v,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ni.LINES)m=new jr(v,_);else if(g.mode===ni.LINE_STRIP)m=new Jr(v,_);else if(g.mode===ni.LINE_LOOP)m=new co(v,_);else if(g.mode===ni.POINTS)m=new fo(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&fM(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Bi(m,s),g.extensions&&xs(r,m,g),t.assignFinalMaterial(m),u.push(m)}for(let p=0,d=u.length;p<d;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&xs(r,u[0],s),u[0];let h=new fn;s.extensions&&xs(r,h,s),t.associations.set(h,{meshes:e});for(let p=0,d=u.length;p<d;p++)h.add(u[p]);return h})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(Xt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new ss(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,f=a.length;c<f;c++){let u=a[c];if(u){o.push(u);let h=new tt;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new lo(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],f=[];for(let u=0,h=r.channels.length;u<h;u++){let p=r.channels[u],d=r.samplers[p.sampler],v=p.target,g=v.node,m=r.parameters!==void 0?r.parameters[d.input]:d.input,_=r.parameters!==void 0?r.parameters[d.output]:d.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(d),f.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(f)]).then(function(u){let h=u[0],p=u[1],d=u[2],v=u[3],g=u[4],m=[];for(let T=0,S=h.length;T<S;T++){let w=h[T],y=p[T],x=d[T],M=v[T],F=g[T];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let C=n._createAnimationTracks(w,y,x,M,F);if(C)for(let I=0;I<C.length;I++)m.push(C[I])}let _=new ts(s,void 0,m);return Bi(_,r),_})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,f=o.length;c<f;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let f=c[0],u=c[1],h=c[2];h!==null&&f.traverse(function(p){p.isSkinnedMesh&&p.bind(h,hM)});for(let p=0,d=u.length;p<d;p++)f.add(u[p]);if(f.userData.pivot!==void 0&&u.length>0){let p=f.userData.pivot,d=u[0];f.pivot=new H().fromArray(p),f.position.x-=p[0],f.position.y-=p[1],f.position.z-=p[2],d.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let f;if(s.isBone===!0?f=new ea:c.length>1?f=new fn:c.length===1?f=c[0]:f=new wt,f!==c[0])for(let u=0,h=c.length;u<h;u++)f.add(c[u]);if(s.name&&(f.userData.name=s.name,f.name=a),Bi(f,s),s.extensions&&xs(n,f,s),s.matrix!==void 0){let u=new tt;u.fromArray(s.matrix),f.applyMatrix4(u)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!r.associations.has(f))r.associations.set(f,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let u=r.associations.get(f);r.associations.set(f,{...u})}return r.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new fn;n.name&&(s.name=r.createUniqueName(n.name)),Bi(s,n),n.extensions&&xs(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let f=0,u=l.length;f<u;f++){let h=l[f];h.parent!==null?s.add(Lf(h)):s.add(h)}let c=f=>{let u=new Map;for(let[h,p]of r.associations)(h instanceof hn||h instanceof Gt)&&u.set(h,p);return f.traverse(h=>{let p=r.associations.get(h);p!=null&&u.set(h,p)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Cr[s.path]===Cr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let f;switch(Cr[s.path]){case Cr.weights:f=Qi;break;case Cr.rotation:f=er;break;case Cr.translation:case Cr.scale:f=Sr;break;default:n.itemSize===1?f=Qi:f=Sr;break}let u=r.interpolation!==void 0?oM[r.interpolation]:Xr,h=this._getArrayFromAccessor(n);for(let p=0,d=l.length;p<d;p++){let v=new f(l[p]+"."+Cr[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Eh(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof er?Th:zf;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function pM(i,e,t){let n=e.attributes,r=new Gn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new H(l[0],l[1],l[2]),new H(c[0],c[1],c[2])),o.normalized){let f=Eh(Ma[o.componentType]);r.min.multiplyScalar(f),r.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new H,l=new H;for(let c=0,f=s.length;c<f;c++){let u=s[c];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],p=h.min,d=h.max;if(p!==void 0&&d!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(d[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(d[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(d[2]))),h.normalized){let v=Eh(Ma[h.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new Rn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function hx(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Ah[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return ct.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Bi(i,e),pM(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?cM(i,e.targets,t):i})}var{sin:mx,cos:YT,PI:gx}=Math,mM=["\u2600 \u042F\u0441\u043D\u043E","\u2601 \u041E\u0431\u043B\u0430\u0447\u043D\u043E","\u2602 \u0414\u043E\u0436\u0434\u044C","\u224B \u0422\u0443\u043C\u0430\u043D"];function xx(i,e,t,n,r){let s=new Float32Array(8100);for(let y=0;y<s.length;y+=6){let x=Math.random()*32-16,M=Math.random()*16,F=Math.random()*32-16;s.set([x,M,F,x+.045,M-.46,F+.012],y)}let a=new Tt,o=new Ot(s,3);a.setAttribute("position",o);let l=new jr(a,new vr({color:13492223,transparent:!0,opacity:.32,depthWrite:!1}));l.frustumCulled=!1,i.add(l);let c=n.material.uniforms,f=c.sunDir.value,u=0,h=-1,p=0,d=0,v=!1,g=new Be,m=new H,_=new H,T=52/e.shadow.mapSize.x;function S(y,x=1){if(y===h)return;h=y,v||(u=[0,0,1,2,1,3,0,1][(Math.floor((y-8)/3)+x-1)%8]??0);let M=(y-8)/11;f.set(-.18+1.23*mx(M*gx*.64),Math.max(.15,.26+.94*mx(M*gx)),-1+1.73*M).normalize(),_.crossVectors(e.up,f).normalize(),m.crossVectors(f,_).normalize(),c.night.value=y>=19?1:0,r.sunDir.value.copy(f)}function w(y,x){let M=Xt.damp,F=c.night.value;p=M(p,[0,.77,1,.65][u],2.7,x),d=M(d,[0,.08,.28,1][u],2.8,x),r.light.value=(1-p)*(1-F),r.value=M(r.value,u===2?1:u===3?.5:.14,u===2?2:.54,x),c.cloud.value=p,c.haze.value=d;let C=Math.max(0,f.y-.22);t.intensity=F?.73:1.75+C*.65-p*.37,e.intensity=F?.32:(4.8-C*.82)*(1-.91*p),e.color.setHex(F?11124479:16765843).lerp(g.setHex(16447485),Math.min(1,C+p*.62)),i.fog.color.setHex(F?2504789:16762790).lerp(g.setHex(F?4741489:10268354),Math.min(1,p+C*.8+d)),i.fog.density=.0068+.034*d,n.position.copy(y),e.target.position.copy(y);for(let I of[_,m]){let U=I.dot(y);e.target.position.addScaledVector(I,Math.round(U/T)*T-U)}if(e.position.copy(e.target.position).addScaledVector(f,60),l.visible=u===2,l.visible){l.position.set(Math.floor(y.x/8)*8,0,Math.floor(y.z/8)*8);for(let I=0;I<s.length;I+=6){let U=(s[I+1]+16-15*x)%16;s[I+1]=U,s[I+4]=U-.46;let b=(s[I]+16+1.5*x)%32-16;s[I]=b,s[I+3]=b+.045}o.needsUpdate=!0}}return{time:S,update:w,cycle(){u=(u+1)%4,v=!0},get name(){return mM[u]},get wet(){return r.value}}}function _x(i,e,t){let{body:n,L:r,W:s,base:a}=e.userData,o=new WeakMap,l=new Map,c=0,f=null,u=0,h=0,p=0,d=440,v=new Ot(new Float32Array(d*18),3),g=new Tt;g.setAttribute("position",v);let m=new dt(g,new Ct({color:1117716,opacity:.57,transparent:!0,side:zt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));m.frustumCulled=!1,i.add(m);let _=document.createElement("canvas");_.width=_.height=64;let T=_.getContext("2d"),S=T.createRadialGradient(32,32,1,32,32,32);S.addColorStop(0,"#ffffffaa"),S.addColorStop(.52,"#ffffff54"),S.addColorStop(1,"#ffffff00"),T.fillStyle=S,T.fillRect(0,0,64,64);let w=new rn(_),y=Array.from({length:36},()=>{let E=new ao(new Qs({map:w,transparent:!0,depthWrite:!1}));return E.visible=!1,i.add(E),E}),x=new mi(new vn(1,1,1),new bt({roughness:.43}),64);x.frustumCulled=!1,x.count=0,i.add(x);let M=[],F=[];function C(E=e){let D=o.get(E)||[];for(let[O,G]of D){let B=O.geometry;B.attributes.position.array.set(G),B.attributes.position.needsUpdate=!0,B.computeVertexNormals()}E.userData.damage=0,l.delete(E)}function I(E,D,O,G){let{body:B,W:L,L:q}=E.userData;o.has(E)||o.set(E,B.children.flatMap(V=>V.isMesh?[V]:V.children.filter($=>$.userData.panel)).map(V=>[V,V.geometry.attributes.position.array.slice()]));let Y=o.get(E),oe=E.rotation.y,Z=O-E.position.x,re=G-E.position.z,ce=Xt.clamp(Z*Math.cos(oe)-re*Math.sin(oe),-L,L),K=Xt.clamp(Z*Math.sin(oe)+re*Math.cos(oe),-q,q);E.userData.damage=Math.min(100,(E.userData.damage||0)+Math.round(D*39)),(D>.68||E.userData.damage>=55)&&l.set(E,{time:0,left:8+D*9});for(let[V,$]of Y){let te=V.geometry,Q=te.attributes.position;for(let J=0;J<Q.count;J++){let ne=$[3*J]+V.position.x+(V.userData.panel?V.parent.position.x:0),pe=$[3*J+2]+V.position.z+(V.userData.panel?V.parent.position.z:0),Ue=$[3*J+1]+V.position.y,Pe=(ne-ce)**2+(pe-K)**2+1.4*(Ue-.62)**2;if(Pe>2.8)continue;let He=D*.38*Math.exp(-Pe*1.72),be=(me,_e)=>Xt.clamp(me,_e-.47,_e+.47);Q.setXYZ(J,be(Q.getX(J)-He*ce,$[3*J]),be(Q.getY(J)+He*(.31+.25*Math.sin(ne*19+pe*14)),$[3*J+1]),be(Q.getZ(J)-He*K/q,$[3*J+2]))}Q.needsUpdate=!0,te.computeVertexNormals()}}function U(E,D,O,G=e){let B=Math.min(1,Math.abs(D)/15);if(B<.2)return!1;let L=G.position.x,q=G.position.z,Y=Xt.clamp(L,E[0]-E[2],E[0]+E[2]),oe=Xt.clamp(q,E[1]-E[3],E[1]+E[3]);I(G,B,Y,oe);let Z=E.prop&&Math.abs(D)>E.prop.threshold;if(Z){let re=E.prop;for(let ce=t.length-1;ce>=0;ce--)t[ce].prop===re&&t.splice(ce,1);re.t=0,re.axis=new H(-Math.cos(O),0,Math.sin(O)).multiplyScalar(Math.sign(D)),F.push(re)}for(let re=0;re<(Z?32:12);re++){let ce=new wt;ce.position.set(Y,.58+Math.random(),oe),ce.scale.set(.045+Math.random()*.21,.031,.047+Math.random()*.09);let K=new H((Math.random()-.5)*8,Math.random()*5,(Math.random()-.5)*8);M.push({o:ce,v:K,age:0}),M.length>64&&M.shift()}return Z}function b(E,D,O,G){if(c=Math.round(Math.abs(D)*180/Math.PI),c<6||Math.abs(O)<3.1){f=null;return}p-=E;let B=e.matrixWorld;e.updateMatrixWorld();let L=[-1,1].map(q=>[-.093,.093].map(Y=>{let oe=new H(q*(s-.12)+Y,0,a).applyMatrix4(B);return oe.y=In(oe.x,oe.z)+.007,oe}));if(f)for(let q=0;q<2;q++){let[Y,oe]=f[q],[Z,re]=L[q],ce=u++%d*6;[Y,oe,re,Y,re,Z].forEach((K,V)=>v.setXYZ(ce+V,K.x,K.y,K.z)),v.needsUpdate=!0}if(f=L,p<=0){p=.046;for(let[q]of L){let Y=y[h++%y.length];Y.visible=!0,Y.position.copy(q),Y.position.y+=.19,Y.userData.age=0,Y.material.color.setHex(G>.5?12704751:15131097)}}}function R(E){for(let[D,O]of l){if((O.left-=E)<=0){l.delete(D);continue}if((O.time-=E)>0)continue;O.time=.105;let G=y[h++%y.length],B=D.rotation.y,L=D.userData.L-.54;G.visible=!0,G.userData.age=0,G.material.color.setHex(4540756),G.position.set(D.position.x-Math.sin(B)*L,.93,D.position.z-Math.cos(B)*L)}for(let D of y)if(D.visible){let O=D.userData.age+=E*1.5;D.position.y+=E*.78,D.position.x+=E*.29,D.scale.setScalar(.54+1.83*O),D.material.opacity=.58*(1-O),O>=1&&(D.visible=!1)}for(let D=F.length-1;D>=0;D--){let O=F[D],G=O.t=Math.min(1,O.t+E*1.75);O.drop(G,O.axis),G>=1&&F.splice(D,1)}for(let D=M.length-1;D>=0;D--){let O=M[D],{v:G,o:B}=O;O.age+=E,G.y-=E*9.81,B.position.addScaledVector(G,E);let L=In(B.position.x,B.position.z)+.03;B.position.y<L&&(B.position.y=L,G.y=Math.abs(G.y)*.33,G.x*=.6,G.z*=.6),B.rotation.x+=E*G.x,B.rotation.z+=E*G.z,B.updateMatrix(),O.age>6&&M.splice(D,1)}x.count=M.length,M.length&&(M.forEach(({o:D},O)=>{x.setMatrixAt(O,D.matrix),x.setColorAt(O,new Be([4146506,11324123,8688538][O%3]))}),x.instanceMatrix.needsUpdate=!0,x.instanceColor.needsUpdate=!0)}return{tick:R,hit:U,dent:I,repair:C,skid:b,get damage(){return e.userData.damage||0},get degrees(){return c}}}var{cos:vx,sin:yx,PI:Rh}=Math;function Sx(i,e,t,n){let r=87359,s=()=>(r=r*16807%2147483647)/2147483647,a=[],o=[[],[],[],[]],l=new wt,c=new H(0,1,0),f=document.createElement("canvas");f.width=256,f.height=512;let u=f.getContext("2d");u.fillStyle="#aa9d90",u.fillRect(0,0,256,512);for(let _=0;_<3200;_++){let T=s()*256,S=s()*512;u.lineWidth=.6+s()*2.2,u.strokeStyle=s()<.48?"#3b271b55":"#f9eee833",u.beginPath(),u.moveTo(T,S),u.lineTo(T+s()*4-2,S+s()*55),u.stroke()}function h(_,T,S,w){let y=T.clone().sub(_);l.position.copy(_).lerp(T,.5),l.scale.set(S,y.length()*1.08,S),l.quaternion.setFromUnitVectors(c,y.normalize()),l.updateMatrix(),a.push([l.matrix.clone(),new Be(w)])}function p(_,T,S,w,y,x,M,F,C,I){l.position.set(T,S,w),l.rotation.set(F,M,C,"YXZ"),l.scale.set(y,x,y),l.updateMatrix(),o[_].push([l.matrix.clone(),new Be(I,I,I*.95)])}function d(_,T,S=Math.floor(s()*4),w=1){let y=(.82+s()*.42)*w,x=S===2?6.6:5.1,M=(S===2?1.52:2.2)*y,F=In(_,T),C=S===2?15459799:7428422,I=new H(_,F,T),U=I.clone().add(new H(s()*.36-.18,2.4*y,s()*.36-.18)),b=U.clone().add(new H(s()*.56-.28,(x-1.6)*y,s()*.56-.28));t(_,T,.46*y,.46*y,8),n(_,T,3.8*y,3.6*y,F+.008),h(I,U,.216*y,C),h(U,b,.143*y,C);let R=s()*6.28;for(let E=0;E<15;E++){let D=E/15,O=R+E*2.399+s()*.6,G=M*(.67+s()*.43)*Math.sqrt(1-D*D),B=U.clone().lerp(b,D*.82),L=B.clone().add(new H(.58*G*yx(O),(.48+s()*.62)*y,.58*G*vx(O))),q=L.clone().add(new H(.42*G*yx(O),(.24+s()*.44)*y,.42*G*vx(O)));h(B,L,(.074-D*.04)*y,C),h(L,q,.039*y,C);let Y=y*(1.9+s()*.93),oe=(.48+.38*D+s()*.27)*(S===1?1.23:.86);p(S,q.x,q.y+.52*y,q.z,Y,Y*(S===2?1.19:.9),O+s()*.93-.46,.1+s()*.73,s()-.5,oe),p(S,L.x,L.y+.75*y,L.z,Y*.91,Y,O+Rh/2,-.25+s()*.6,.52+s()*.55,oe*.81)}for(let E=0;E<3;E++)p(S,b.x,b.y+.35,b.z,2.46*y,2.8*y,R+E*1.03,s()*.65,s()-.5,.97)}function v(_,T,S){for(let w=-3;w<=3;w++)for(let y=0;y<2;y++){let x=_+(S?w*.6:0),M=T+(S?0:w*.6);p(1,x,.62+s()*.15,M,1.44,.95+s()*.48,y*1.55+s(),.28,s()-.5,.82)}}function g(_,T,S){if(!S.length)return;let w=new Map;for(let y of S){let x=y[0].elements,M=Math.floor(x[12]/64)*16+Math.floor(x[14]/64);w.has(M)||w.set(M,[]),w.get(M).push(y)}for(let y of w.values()){let x=new mi(_,T,y.length);y.forEach(([M,F],C)=>{x.setMatrixAt(C,M),x.setColorAt(C,F)}),x.castShadow=x.receiveShadow=!0,i.add(x)}}function m(){let _=new rn(f);_.colorSpace=gt,g(new un(.56,1,1,8),new bt({map:_,roughness:1}),a);let T=new Gt(e);T.colorSpace=gt,T.anisotropy=2,T.needsUpdate=!0;let S=new So({map:T,side:zt,alphaTest:.47,alphaToCoverage:!0});for(let[w,y]of o.entries()){let x=new sn(1,1,2,2),{position:M,uv:F}=x.attributes;for(let C=0;C<F.count;C++){let I=F.getX(C),U=F.getY(C);M.setZ(C,.14*Math.sin(I*Rh)*Math.sin(U*Rh)),F.setXY(C,(w%2+.012+I*.976)*.5,(1-Math.floor(w/2)+.012+U*.976)*.5)}x.computeVertexNormals(),g(x,S,y)}}return{tree:d,hedge:v,finish:m}}function Mx(i,e,t){let n=new Map,r=new Map,s=new bt({color:3754071,roughness:.43,metalness:.37}),a=new bt({color:9740973,roughness:.48,metalness:.34}),o=new bt({color:2238770,roughness:.64}),l=new yo({color:6656931,transparent:!0,opacity:.32,side:zt,depthWrite:!1,shininess:62}),c=new Ct({color:16773573}),f=new bt({color:10709825,roughness:.66}),u=(...C)=>new H(...C),h=new tt,p;function d(C,I,U){let b=new H(C,.13,I);p={threshold:U,spans:[],drop(R,E){let D=Math.min(1,R*R*1.14)*1.48,O=new qt().setFromAxisAngle(E,D),G=new H;for(let{attr:B,start:L,coords:q}of this.spans){for(let Y=0;Y<q.length;Y+=3)G.fromArray(q,Y).sub(b).applyQuaternion(O).add(b),B.setXYZ(L+Y/3,G.x,Math.max(.128,G.y),G.z);B.needsUpdate=!0}}}}function v(...C){e(...C).prop=p}function g(C,I,U){h.makeRotationY(U),h.setPosition(C,0,I)}function m(C,I,U=0,b=0,R=0){C.index&&(C=C.toNonIndexed()),C.translate(U,b,R),C.applyMatrix4(h),n.has(I)||n.set(I,[]),C.userData.prop=p,n.get(I).push(C)}function _(C,I,U,b,R,E,D){m(new vn(R,E,D),C,I,U,b)}function T(C,I,...U){m(new es(new yr(U.map(b=>u(...b))),U.length*3,I,8),C)}function S(C,I,U,b,R){m(new un(I,U,R,12),C,0,b,0)}function w(C,I,U,b,R,E,D,O=0,G=2){if(!r.has(C)){let B=document.createElement("canvas");B.width=768,B.height=768/G;let L=B.getContext("2d");I(L);let q=new rn(B);q.colorSpace=gt,q.anisotropy=6,r.set(C,new Ct({map:q,side:zt}))}m(new sn(E,D).rotateY(O),r.get(C),U,b,R)}function y(C,I,U,b){g(C,I,U),d(C,I,9),v(C,I,.32,.32,8);let R=b?6.48:7.55;S(s,.063,.133,.1+R/2,R),S(o,.154,.197,.54,.88),S(a,.189,.19,.21,.076),S(a,.155,.16,1.005,.07);for(let D of[1.32,1.48,R-.66])S(a,.124-D*.007,.124-D*.007,D,.055);T(s,.071,[0,R-.3,0],[0,R+.08,.08],[0,R+.32,.37],[0,R+.51,1.22],[0,R+.53,2.13]),b||T(a,.036,[0,R-.53,.04],[0,R+.04,.65],[0,R+.5,1.53]);let E=2.23;m(new Ji(1,14,8).scale(.235,.108,.637),s,0,R+.52,E),_(o,0,R+.47,E,.421,.089,1.04),_(c,0,R+.414,E,.352,.032,.917);for(let D of[-1,1])_(a,D*.209,R+.503,E,.021,.044,.88);t(C,I,1.12,1.12,.109)}function x(C,I,U){g(C,I,U),d(C,I,4.2),v(C,I,.17,.17,3.8),S(a,.044,.059,1.74,3.27),S(o,.077,.092,.35,.51),_(o,0,2.95,0,.821,.821,.059),w("cross",b=>{b.fillStyle="#ddf54f",b.fillRect(0,0,768,768),b.fillStyle="#1756af",b.fillRect(61,61,646,646),b.fillStyle="white",b.beginPath(),b.moveTo(384,94),b.lineTo(99,637),b.lineTo(669,637),b.fill(),b.fillStyle="#18202a";for(let R=0;R<5;R++)b.fillRect(152+R*96,573,72,37);b.lineCap="round",b.lineWidth=36,b.strokeStyle=b.fillStyle,b.beginPath(),b.arc(361,287,29,0,Math.PI*2),b.fill();for(let R of[[[289,537],[352,450],[382,343],[443,391],[461,435]],[[373,348],[314,406],[274,414]],[[355,435],[444,535]]])b.beginPath(),R.forEach(([E,D])=>b.lineTo(E,D)),b.stroke()},0,2.95,.034,.8,.8,0,1)}function M(C,I,U,b,R,E){g(C,I,U),d(C,I,11);let D=Math.abs(Math.sin(U))>.5,O=Math.sin(U),G=Math.cos(U);function B(L,q,Y,oe,Z){v(C+G*L+O*q,I-O*L+G*q,D?oe:Y,D?Y:oe,Z)}B(0,-.8,5.63,.18,2.86),B(-2.7,0,.14,1.7,2.86),B(2.7,0,.14,1.7,2.86),B(-.32,-.37,3.78,.56,1.09);for(let L of[-2.7,-.9,.9,2.7])_(s,L,1.46,-.8,.112,2.76,.126),_(o,L,.237,-.8,.195,.275,.208),_(a,L,2.697,0,.066,.132,2.06);for(let L of[-1.8,0,1.8]){_(l,L,1.48,-.8,1.68,2.2,.025),_(s,L,.37,-.8,1.71,.075,.09);for(let q of[1.13,1.25])_(a,L,q,-.78,1.66,.018,.02)}for(let L of[-2.7,2.7])_(s,L,1.445,.829,.099,2.68,.096),_(l,L,1.466,0,.028,2.26,1.55),_(s,L,.34,.02,.09,.078,1.73);_(s,0,2.786,0,5.85,.158,2.29),_(o,0,2.898,0,5.9,.078,2.36),_(c,0,2.69,.55,5.03,.024,.1),_(o,0,2.61,1.057,5.82,.46,.12);for(let L=0;L<5;L++)_(f,-.32,.578,-.625+L*.108,3.72,.067,.096);for(let L=0;L<3;L++)_(f,-.32,.791+L*.117,-.646,3.72,.094,.07);for(let L of[-1.89,-.27,1.22])_(s,L,.337,-.386,.095,.47,.488);w(b,L=>{L.fillStyle="#152438",L.fillRect(0,0,768,60),L.fillStyle="#1183bf",L.fillRect(0,0,66,60),L.fillStyle="#fff",L.beginPath(),L.roundRect(15,8,36,39,7),L.fill(),L.fillStyle="#155c98",L.fillRect(18,15,30,17);for(let q of[22,44])L.beginPath(),L.arc(q,39,3,0,7),L.fill();L.fillStyle="#fafafa",L.font="bold 33px Arial",L.fillText(b,86,42,405),L.textAlign="right",L.fillStyle="#ffcb59",L.font="bold 25px Arial",L.fillText(R,748,40)},0,2.61,1.124,5.77,.432,0,13),_(o,2.645,1.5,0,.099,2.14,1.294),w("poster"+E,L=>{let q=L.createLinearGradient(0,0,768,1280);q.addColorStop(0,["#f18346","#546de2","#b96c9b"][E%3]),q.addColorStop(1,"#0a1a31"),L.fillStyle=q,L.fillRect(0,0,768,1280),L.fillStyle="#ffdf86",L.beginPath(),L.arc(468,712,220,0,6.3),L.fill();for(let Y=0;Y<16;Y++){let oe=924-Y*41%73*3.2;L.fillStyle="#14223e",L.fillRect(Y*51,oe,50,1280-oe),L.fillStyle="#ffdd86";for(let Z=0;Z<8;Z++)(Y+Z)%3&&L.fillRect(Y*51+14,oe+Z*27+13,11,14)}L.fillStyle="#fff",L.font="bold 52px Arial",L.fillText("\u0427\u0415\u0420\u0422\u0410\u041D\u041E\u0412\u041E",65,113),L.font="bold 138px Arial",L.fillText("\u0413\u041E\u0420\u041E\u0414",55,300),L.fillText("\u0416\u0418\u0412\u0401\u0422",55,442),L.font="bold 54px Arial",L.fillText("\u0414\u0415\u041B\u0415\u0426   /   0"+(E+1),62,1202)},2.583,1.5,0,1.2,2.02,-Math.PI/2,.6),w("poster"+E,null,2.707,1.5,0,1.2,2.02,Math.PI/2,.6),w("schedule",L=>{L.fillStyle="#faf6eb",L.fillRect(0,0,768,1152),L.fillStyle="#054795",L.fillRect(0,0,768,134),L.fillStyle="white",L.font="bold 68px Arial",L.fillText("\u041C\u0430\u0440\u0448\u0440\u0443\u0442\u044B",55,92);for(let q=0;q<8;q++)L.fillStyle=q%2?"#ee8a50":"#276487",L.fillRect(58,205+q*112,114,64),L.fillStyle="#202e42",L.fillRect(214,211+q*112,461-q*22,18),L.fillRect(214,248+q*112,236,10)},1.94,1.727,-.738,.7,1.05,0,2/3),t(C,I,D?3.5:7.4,D?7.4:3.5,.11)}function F(){for(let[C,I]of n){let U=new dt(Sa(I),C),b=U.geometry.attributes.position,R=0;for(let E of I)E.userData.prop?.spans.push({attr:b,start:R,coords:E.attributes.position.array}),R+=E.attributes.position.count;U.castShadow=U.receiveShadow=C===f||C===o||C===s||C===a,i.add(U)}n.clear()}return{lamp:y,crossing:x,stop:M,finish:F}}var Ph=i=>{let e=new Image;return e.src=i,e},Lh="street.webp",Hf=Ph(Lh),gM=Ph("coupe.webp"),bx=Ph("vehicles.webp");function wx(i,e,t,n){let r=i.getContext("2d",{alpha:!1}),s,a=0,o=0,l=!1,c=p=>p*p*(3-2*p),f=n===4?6.35:5.8;function u(p,d,v,g,m){r.save(),r.translate(p,d),r.scale(v,g);let _=r.createRadialGradient(0,0,0,0,0,1);_.addColorStop(0,m),_.addColorStop(1,"transparent"),r.fillStyle=_,r.fillRect(-1,-1,2,2),r.restore()}function h(p){if(l)return;o&&(a+=Math.min(.1,(p-o)/1e3)),o=p;let d=Math.min(a/f,1),v=c(d),g=84*v,m=504*d*(1-d)/f;if(d>=1){t();return}let _=Math.round(i.clientWidth*Math.min(devicePixelRatio,1.5)),T=Math.round(i.clientHeight*Math.min(devicePixelRatio,1.5));if((i.width!==_||i.height!==T)&&(i.width=_,i.height=T),!_||!T){s=requestAnimationFrame(h);return}let S=900*_/T;r.setTransform(T/900,0,0,T/900,0,0);let w=390,y=S/2,x=Math.max(S,1600),M=Math.sin(v*6.28)*.27,F=M*.72,C=y+8*Math.sin(v*6.28),I=(E,D)=>C+(E-F)*830/D,U=E=>w+1890/E;r.fillStyle="#24282c",r.fillRect(0,0,S,900),Hf.naturalWidth&&r.drawImage(Hf,y-x*.51,w-x*1.02*.244,x*1.02,x*1.02*Hf.height/Hf.width);function b(E,D,O,G,B){let L=D+O;r.fillStyle=B,r.beginPath(),r.moveTo(I(E,D),U(D)),r.lineTo(I(E+G,D),U(D)),r.lineTo(I(E+G,L),U(L)),r.lineTo(I(E,L),U(L)),r.fill()}for(let E of[-1,1]){b(E*8.15,3,200,.13,"#fff6d2aa");for(let D=0;D<21;D++){let O=2+(D*9+188-g)%189;for(let G of[1.73,5.25])b(G*E,O,3,.11,"#fffae5bc")}}for(let E=0;E<570;E++){let D=3+(E*47.43+99-g)%100,O=8*Math.sin(E*78.23);b(O,D,.1+E%14*.05,.01+E%9*.009,E%2?"#ffffff23":"#0000002a")}for(let E=0;E<13;E++){let D=2+(E*13+165-g)%169;b(-8,D,.45,16,"#0e11151c");for(let O of[-1,1]){let G=E%2===0,B=I(O*8.7,D),L=U(D),q=830/D;B<-q*2||B>S+2*q||(r.save(),r.translate(B,L),r.scale(-O*q,q),r.fillStyle="#272224",r.fillRect(-.06,-6.2,.12,6.2),r.fillRect(-.13,-.78,.26,.78),G?(r.beginPath(),r.strokeStyle="#282121",r.lineWidth=.065,r.moveTo(0,-5.7),r.quadraticCurveTo(1,-6.7,1.5,-5.85),r.stroke(),r.fillRect(1.27,-5.88,.5,.13),r.fillStyle="#fff1bd",r.fillRect(1.35,-5.75,.34,.1),u(1.5,-5.7,.86,.89,"#ffbc5a99"),u(1.5,.51,.36,1.8,"#ffb44c80")):(r.fillStyle="#171d25",r.fillRect(-.35,-4.8,.7,1.66),r.fillStyle="#ffc94c",r.fillRect(-.28,-4.7,.56,1.46),r.fillStyle="#121317",r.font="bold .42px Arial",r.fillText("///",-.2,-3.85)),r.restore())}}function R(E,D,O,G=!1){let B=I(E,D),L=U(D),q=(G?2.16:2)*830/D,Y=q*.66;if(B+q<0||B-q>S)return;let oe=bx.naturalWidth&&O!=null,Z=oe?bx:gM;if(!Z.naturalWidth)return;let re=Z.naturalWidth/(oe?2:1),ce=Z.naturalHeight/(oe?2:1),K=oe?O%2*re:0,V=oe?Math.floor(O/2)*ce:0;u(B,L-3,q*.64,Y*.18,"#000000f5");let $=d>.75?1:.5;for(let te of[-1,1])u(B+q*.316*te,L+Y*.14,q*.1,Y*.53,$>.6?"#ff3e1799":"#ff420e50");if(r.drawImage(Z,K,V,re,ce,B-q/2,L-Y,q,Y),G){r.globalCompositeOperation="screen";for(let te of[-1,1])u(B+q*.3*te,L-Y*.45,q*.145,Y*.09,$>.6?"#ff2a17dd":"#ff340855");u(B+q*.2,L-Y*.68,.28*q,Y*.23,"#ffd57d38"),r.globalCompositeOperation="source-over"}}R(0,64-17*v,3),R(-3.52,40-18*v,0),R(3.55,27+10*v,2),R(-3.45,17-15*v,1),R(3.53,10+12*v,3),R(M,5.18+.32*Math.sin(Math.PI*d)+.012*Math.sin(g*2),n>=4?n-4:null,!0),(d<.06||d>.94)&&(r.fillStyle="rgba(6,10,16,"+Math.max(0,1-Math.min(d,1-d)/.06)+")",r.fillRect(0,0,S,900)),e(v,Math.round(m*3.6)),s=requestAnimationFrame(h)}return s=requestAnimationFrame(h),()=>{l=!0,cancelAnimationFrame(s)}}var Yo=new H;function ii(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Yo.copy(e),Yo[n]=0,Yo.normalize();let c=.5*a/(a+o),f=1-Yo.angleTo(i)/l;return Math.sign(Yo[t])===1?f*c:o/(a+o)+c+c*(1-f)}var Gf=class i extends vn{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new H,c=new H,f=new H(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,d=u.length/6,v=new H,g=.5/a;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=f.x*Math.sign(l.x)+c.x*s,u[m+1]=f.y*Math.sign(l.y)+c.y*s,u[m+2]=f.z*Math.sign(l.z)+c.z*s,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/d)){case 0:v.set(1,0,0),p[_+0]=ii(v,c,"z","y",s,n),p[_+1]=1-ii(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),p[_+0]=1-ii(v,c,"z","y",s,n),p[_+1]=1-ii(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),p[_+0]=1-ii(v,c,"x","z",s,e),p[_+1]=ii(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),p[_+0]=1-ii(v,c,"x","z",s,e),p[_+1]=1-ii(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),p[_+0]=1-ii(v,c,"x","y",s,e),p[_+1]=1-ii(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),p[_+0]=ii(v,c,"x","y",s,e),p[_+1]=1-ii(v,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var{sin:Dh,cos:Vf,PI:ri,abs:Ih,sqrt:xM}=Math,Ht=1316896,vi=12897232,Tx=1579549;function Rr(){let i=[];function e(s,a,o=0,l=0,c=0,f=0,u=0,h=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),s.rotateX(f),s.rotateY(u),s.rotateZ(h),s.translate(o,l,c);let p=new Float32Array(s.attributes.position.count*3),d=new Be(a);for(let v=0;v<p.length;v+=3)d.toArray(p,v);s.setAttribute("color",new Ot(p,3)),i.push(s)}let t=(s,a,o,l,c,f,u,h=0,p=0,d=0,v=0)=>e(h?new Gf(c,f,u,1,h):new vn(c,f,u),s,a,o,l,p,d,v),n=(s,a,...o)=>e(new es(new yr(o.map(l=>new H(...l))),Math.max(4,o.length*2),a,5),s);function r(s){let a=new dt(Sa(i),s);return a.castShadow=!0,a.receiveShadow=!0,a}return{put:e,box:t,tube:n,mesh:r}}var $o;function Ax(i){$o||($o=new ns().load(Lh),$o.colorSpace=gt,$o.wrapS=Ai);let e=new bt({vertexColors:!0,side:zt,roughness:i?.21:.255,metalness:i?.56:.41});return e.customProgramCacheKey=()=>i?"tinted":"lacquer",e.onBeforeCompile=t=>{t.uniforms.cityView={value:$o},t.fragmentShader=`uniform sampler2D cityView;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   float rim=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);
   float az=atan(ray.x,ray.z)*.63661977;
   vec2 lookup=vec2(az+cameraPosition.x*.011+cameraPosition.z*.006,
                    clamp(.55+ray.y*.46,.02,.99));
   vec3 cityLight=texture2D(cityView,lookup,2.1).rgb;
   vec3 skyGlow=mix(vec3(.79,.62,.49),vec3(.20,.35,.55),smoothstep(.07,.88,ray.y));
   vec3 env=mix(cityLight,skyGlow,.6*smoothstep(.31,.91,ray.y));
   float sunPower=clamp(directionalLights[0].color.r*.24,0.,1.);
   env=mix(vec3(dot(env,vec3(.25,.55,.2)))*vec3(.47,.52,.62),env,sunPower);
   env=mix(vec3(.023,.026,.032),env,smoothstep(-.87,.02,ray.y));
   ${i?`
    outgoingLight=outgoingLight*.34+env*vec3(.125,.196,.269)*(1.+rim*1.35);
   `:`
    outgoingLight=outgoingLight*(.59+.25*smoothstep(-.44,.15,ray.y))+env*(.46+.47*rim);
   `}
   #include <opaque_fragment>`)},e}function _M(i,e){let{put:t,box:n,mesh:r}=Rr(),s=(o,l,c,f)=>t(new un(o,o,c,32),f,l,0,0,0,0,ri/2),a=i*(e?.62:.735);s(i-.018,0,.225,Tx);for(let o of[-1,1])t(new vo(i-.044,.044,8,36),Tx,o*.078,0,0,0,ri/2);s(a,.116,.017,vi),s(a-.014,.126,.012,Ht),s(a*.76,.134,.009,5857384),s(.058,.148,.029,vi),s(.034,.164,.009,Ht);for(let o=0;o<10;o++){let l=o*ri/5+(o%2?.13:-.13);n(e?vi:12239050,.146,Vf(l)*a*.55,Dh(l)*a*.55,.023,a*.83,.028,0,l)}return r(new bt({vertexColors:!0,roughness:.46,metalness:.21}))}function vM(){let i=document.createElement("canvas");i.width=384,i.height=88;let e=i.getContext("2d");e.fillStyle="#eee",e.fillRect(0,0,384,88),e.fillStyle="#121519",e.font="bold 72px Arial",e.fillText("\u041C 777 \u0410\u0425",10,70,260),e.fillRect(278,0,3,88),e.font="bold 49px Arial",e.fillText("777",289,48),e.font="bold 22px Arial",e.fillText("RUS",289,74),e.fillStyle="#214795",e.fillRect(341,65,33,6),e.fillStyle="#c83030",e.fillRect(341,71,33,6);let t=new rn(i);return t.colorSpace=gt,new dt(new sn(.54,.123),new Ct({map:t}))}function Nh(i=6,e,t=!1){let n=i===4,r=i===7,s=i===6,a=e??[2126955,2571095,14327835,14606305][i-4],o=new fn,l=new fn;o.add(l);let c=Rr(),f=Rr(),u=Rr(),h=Rr(),p=Rr(),{box:d,tube:v}=u,g=n?2.16:r?2.46:s?2.31:2.43,m=n?.87:r?1.01:.965,_=n?1.26:r?1.49:s?1.36:1.45,T=r?.396:n?.312:.353,S=r?1.14:s?.952:.98,w=r?1.79:s?1.345:1.52,y=r?.29:.18,x=n?.08:s?.14:.11,M=[],F=[];for(let K=0;K<=136;K++){let V=K/68-1,$=V*g,te=Ih(V),Q=Math.max(0,(te-.83)/.17),J=m*(1-(n?.028:.1)*Q*Q-.025*Vf(V*5)),ne=S-(V<0?x:.052)*Q*Q+.024*Dh(V*4),pe=Ih($)-_,Ue=T+.041,Pe=Ih(pe)<Ue?T+xM(Ue**2-pe**2):y,He=Pe+(ne-Pe)*.64,be=[[J*.95,Pe],[J*.954,Pe+(He-Pe)*.37],[J*.986,He],[J*.994,ne-.159],[J,ne-.145],[J*.995,ne-.086],[J*.949,ne],[J*.807,ne+.034],[J*.694,ne+.021],[J*.61,ne+.041]],me=[...be,[0,ne+.05],...be.slice().reverse().map(([_e,Te])=>[-_e,Te])];for(let[_e,Te]of me)M.push(_e,Te,$);for(let _e=0;K&&_e<me.length-1;_e++){let Te=K*me.length+_e;F.push(Te-me.length,Te,Te+1,Te-me.length,Te+1,Te-me.length+1)}}let C=new Tt;C.setAttribute("position",new _t(M,3)),C.setIndex(F),C.computeVertexNormals(),c.put(C,a),d(Ht,0,y+.09,0,m*1.72,.16,g*1.91,.042),c.box(a,0,y+.25,0,m*1.66,.47,g*1.92,.1);let I=-1.16,U=r?g-.24:n?1.44:s?1.89:1.66,b=n?-.55:r?-.39:s?-.23:-.32,R=r?1.79:n?1.02:s?.75:.97,E=m*(n?.845:s?.747:.8),D=m*.93,O=[[I,S,D],[b-.13,w-.078,E+.041],[b,w-.029,E],[R,w-.029,E],[R+.13,w-.06,E+.03],[U,S,D]],G=[],B=[];O.forEach(([K,V,$],te)=>{let Q=[[-D,S-.018],[-$,V-.039],[-$*.92,V],[0,V+.021],[$*.92,V],[$,V-.039],[D,S-.018]];for(let[J,ne]of Q)G.push(J,ne,K);for(let J=0;te&&J<6;J++){let ne=te*7+J;B.push(ne-7,ne,ne+1,ne-7,ne+1,ne-6)}});let L=new Tt;L.setAttribute("position",new _t(G,3)),L.setIndex(B),L.computeVertexNormals(),f.put(L,1055270),c.box(a,0,w-.026,(b+R)/2,E*2+.055,.087,R-b+.21,.043),n||f.box(Ht,0,w+.017,(b+R)/2,E*1.54,.014,(R-b)*.86,.006);let q=_M(T,n),Y=[];for(let K of[-1,1]){let V=K*m;for(let $ of[-1,1]){let te=new fn,Q=q.clone();te.position.set(K*(m-.121),T,_*$),Q.rotation.y=K<0?ri:0,te.add(Q),o.add(te),Y.push({hub:te,front:$<0});let J=Array.from({length:15},(ne,pe)=>[V*1.008,T+(T+.038)*Dh(pe*ri/14),_*$+(T+.038)*Vf(pe*ri/14)]);v(r?Ht:a,r?.036:.016,...J)}c.tube(a,.038,...O.map(([$,te,Q])=>[K*Q,te-.028,$])),v(Ht,.018,[K*D,S,I],[K*D,S,U]),v(vi,.009,[K*D,S+.02,I],[K*D,S+.02,U]),v(Ht,.036,[K*D,S,.31],[K*E,w-.038,.31]);for(let $ of s?[-.88,.84]:[-.88,.25,.85]){let te=V*(1-.025*Vf($/g*5));v(2633270,.005,[te*.952,y+.048,$],[te*.965,.436,$+.012],[te*.991,S-.154,$],[te*.995,S-.078,$-.03],[te*.948,S,$-.047])}v(Ht,.007,[V*.951,y+.048,-.88],[V*.93,y+.048,0],[V*.951,y+.048,.84]),n||(c.box(a,V*.965,y+.021,0,.097,.083,_*2-.78,.014),d(Ht,V*.977,y-.012,0,.122,.042,_*2-.76,.011)),s&&c.tube(a,.054,[V*.715,w-.045,.728],[V*.804,w-.102,1.02],[V*.94,S+.066,1.7]);for(let $ of s?[.52]:[.12,.84])d(vi,V*.993,S-.118,$,.042,.037,.168,.017);if(d(Ht,V*.96,y+.039,0,.093,.076,_*2-.82,.023),!n){d(Ht,V*1.013,S-.19,-.942,.017,.089,.15,.008);for(let $=0;$<3;$++)d(vi,V*1.023,S-.163-$*.025,-.942,.013,.008,.127)}d(Ht,V,S+.055,-.71,.23,.043,.082,.019),c.box(a,V*1.107,S+.107,-.71,.226,.122,.177,.054),d(Ht,V*1.107,S+.11,-.62,.19,.085,.014),r&&d(vi,K*E*.84,w+.064,.69,.038,.058,1.98,.017)}for(let K of[-1,1]){let V=K===1,$=S-(V?.052:x),te=m*(n?1.92:1.817);c.box(a,0,(y+$)/2,K*(g-.152),te,$-y+.046,.337,n?.037:.085),d(Ht,0,y+.058,K*(g-.091),te+.012,.112,.266,.035);let Q=V?$-.243:$-.27;if(d(Ht,0,Q,K*(g+.055),.585,.154,.034,.013),t){let J=vM();J.position.set(0,Q,K*(g+.074)),J.rotation.y=V?0:ri,l.add(J)}if(V){if(c.box(a,0,y+.193,g-.051,te*1.026,.184,.198,.064),d(Ht,0,y+.084,g+.012,te*.978,.153,.104,.029),v(2106417,.008,[-te*.434,$-.12,g+.03],[-te*.34,$-.34,g+.036],[0,$-.358,g+.047],[te*.34,$-.34,g+.036],[te*.434,$-.12,g+.03]),d(Ht,0,$-.152,g+.033,.629,.028,.056,.01),n||d(Ht,0,$+.033,g-.065,te*.956,.043,.144,.019),d(Ht,0,$-.045,g+.023,te*.953,.137,.04,.019),t){for(let Ue=1;Ue<=8;Ue++){let Pe=Ue/10;v(3157288,.0025,[-E*.88,w-.046+(S-w+.042)*Pe,R+.131+(U-R-.13)*Pe],[0,w-.035+(S-w+.053)*Pe,R+.135+(U-R-.13)*Pe],[E*.88,w-.046+(S-w+.042)*Pe,R+.131+(U-R-.13)*Pe])}let J=document.createElement("canvas");J.width=256,J.height=44;let ne=J.getContext("2d");ne.fillStyle="#0b1017",ne.fillRect(0,0,256,44),ne.fillStyle="#e6ecef",ne.textAlign="center",ne.font="bold 30px Arial",ne.fillText(s?"V E L A    G T":r?"A T L A S":n?"2 1 0 7":"S E R I E S   E",128,34);let pe=new dt(new sn(.372,.063),new Ct({map:new rn(J)}));pe.position.set(0,$-.079,g+.073),l.add(pe)}s&&h.box(15276304,0,$-.031,g+.049,te*.9,.019,.012),d(vi,0,$-.075,g+.05,.073,.028,.012);for(let J=-2;J<=2;J++)d(2631986,J*.142,y+.062,g+.022,.025,.113,.126)}else{d(Ht,0,$-.108,-g-.027,.77,.233,.049,.024);for(let J=-2;J<=2;J++)d(5396577,0,$-.108+J*.038,-g-.056,.73,.01,.018);d(Ht,0,y+.111,-g-.054,1.64,.148,.065,.022);for(let J=0;J<4;J++)d(3553857,0,y+.065+J*.032,-g-.091,.86,.009,.021);c.box(a,0,y+.023,-g-.049,te,.048,.118,.023);for(let J of[-1,1]){c.box(a,J*.463,y+.123,-g-.077,.067,.171,.089,.023,0,0,-J*.34);for(let ne=0;ne<3;ne++)d(5462368,J*.646,y+.073+ne*.038,-g-.092,.24,.011,.036);d(vi,J*.649,y+.169,-g-.09,.251,.014,.026)}}for(let J of[-1,1]){let ne=J*te*.343;if(p.box(16751124,J*te*.402,$-.077,K*(g+.087),.116,.061,.041,.009),V){h.box(16717089,ne,$-.043,g+.054,te*.235,.022,.035,.008),h.box(16717079,ne+J*.023,$-.087,g+.056,te*.184,.017,.024,.007),d(14954790,ne,y+.192,g+.053,.187,.024,.016),d(Ht,ne+J*.135,y+.247,g+.052,.066,.12,.02,.009),h.box(16717590,ne+J*.179,$-.065,g+.057,.029,.064,.03,.01);for(let pe of s?[-.056,.056]:[0])u.put(new un(.055,.058,.143,16),vi,ne+pe,y+.052,g+.032,ri/2),u.put(new un(.044,.045,.02,16),Ht,ne+pe,y+.052,g+.103,ri/2)}else{d(Ht,ne,$-.057,-g-.023,.441,.14,.072,.031);for(let pe of[-1,1])u.put(new un(.051,.051,.035,16),vi,ne+pe*.091,$-.068,-g-.064,ri/2),u.put(new un(.037,.037,.04,16),5400187,ne+pe*.091,$-.068,-g-.068,ri/2);d(15859711,ne,$-.02,-g-.061,.391,.024,.021);for(let pe of[-1,1])d(15858943,ne+pe*.091,$-.066,-g-.091,.042,.026,.014,.006)}}}let oe=p.mesh(new Ct({vertexColors:!0}));oe.visible=!1,l.add(oe);let Z=new Ct({vertexColors:!0});l.add(c.mesh(Ax(!1)),f.mesh(Ax(!0)),u.mesh(new bt({vertexColors:!0,metalness:.18,roughness:.48})),h.mesh(Z));let re=t?yM(l,l.children.slice(-4,-1),m,y,S,w,s):null,ce=new dt(new sn(m*2.9,g*2.28),new pn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){vec2 u=abs(v-.5)*2.;gl_FragColor=vec4(.02,.015,.025,.77*(1.-smoothstep(.48,1.,u.x))*(1.-smoothstep(.69,1.,u.y)));}"}));return ce.rotation.x=-ri/2,ce.position.y=.014,o.add(ce),o.userData={door:re,roof:w,L:g,W:m,base:_,r:T,type:i,body:l,brake:Z,hazard:oe,wheels:Y,shadow:ce,advance(K){o.translateZ(-K),this.spin(K)},spin(K,V=0,$=!1){Z.color.setScalar($?4.8:1.05);for(let{hub:te,front:Q}of Y)te.rotation.order="YXZ",te.rotation.y=Q?V:0,te.rotation.x-=K/T}},o}function yM(i,e,t,n,r,s,a){let o=a?.79:.285,l=-.865,c=o-l,f=[];for(let u of[-1,1]){let h=new fn;h.position.set(u*t*.954,0,l),i.add(h);let p=[[2,1,l],[2,-1,-o],[0,u,t*.65],[1,1,n+.082],[1,-1,.056-s]];for(let T of e){let M=function(I,U){for(let b=2;b<U.length;b++)I.push(...U[0],...U[b-1],...U[b])},F=function(I){let U=new Tt;for(let[b,R]of["position","normal","color"].entries()){let E=new Float32Array(I.length/3);for(let D=0;D<I.length;D+=9)E.set(I.slice(D+3*b,D+3*b+3),D/3);U.setAttribute(R,new Ot(E,3))}return U},S=T.geometry,w=S.attributes,y=[],x=[];for(let I=0;I<w.position.count;I+=3){let U=[I,I+1,I+2].map(b=>["position","normal","color"].flatMap(R=>[w[R].getX(b),w[R].getY(b),w[R].getZ(b)]));for(let[b,R,E]of p){let D=[],O=[],G=U.at(-1),B=R*G[b]-E;for(let L of U){let q=R*L[b]-E;if(B>=0!=q>=0){let Y=G.map((oe,Z)=>oe+(L[Z]-oe)*B/(B-q));D.push(Y),O.push(Y)}(q>=0?D:O).push(L),G=L,B=q}if(b===0&&T===e[0]&&O.every(L=>L[1]<r+.1&&L[1]>n+.075&&L[0]*u>=-.001)||M(y,O),U=D,U.length<3)break}M(x,U)}T.geometry=F(y),S.dispose();let C=new dt(F(x).translate(-h.position.x,0,-l),T.material);C.castShadow=C.receiveShadow=!0,C.userData.panel=!0,h.add(C)}let d=new bt({vertexColors:!0,roughness:.71}),v=Rr(),g=Rr();v.box(1645603,-u*.09,(n+r)/2+.05,c*.5,.135,r-n-.11,c-.024,.036),v.box(3356996,-u*.162,r-.19,c*.56,.075,.075,c*.68,.03),v.box(12173510,-u*.177,r-.094,c*.32,.043,.033,.146,.012);let m=v.mesh(d);m.visible=!1,h.add(m),g.box(1119516,u*t*.24,(s+n)/2,(o+l)/2+.24,.05,s-n-.14,c-.46),g.box(2303792,u*t*.54,r-.16,o-.132,.51,.76,.19,.075,-.12),g.box(2237482,u*t*.54,s-.19,o-.092,.315,.24,.135,.052),g.box(1579812,u*t*.53,r-.16,l+.12,.73,.32,.28,.05),g.box(1580067,u*t*.48,n+.25,-.2,.56,.27,.68,.054),g.box(1448225,u*t*.7,n+.225,-.16,.22,.21,.62,.065),g.box(1053721,u*t*.75,n+.073,(o+l)/2,.44,.066,c,.021);let _=g.mesh(d);_.visible=!1,i.add(_),f.push({side:u,pivot:h,cabin:_,liner:m})}return(u,h)=>{for(let p of f)p.pivot.rotation.y=p.side===u?u*h*1.14:0,p.liner.visible=p.cabin.visible=p.side===u&&h>0}}var ki=[["\u0420\u044B\u043D\u043E\u043A",10,-30,"#16e4b1"],["\u0413\u0430\u0440\u0430\u0436\u0438",-10,-30,"#ffb326"],["\u041A\u043E\u0444\u0435\u0439\u043D\u044F",-33,10,"#ff8040"],["\u0411\u0438\u0440\u0436\u0430",54,30,"#a599ff"],["\u041E\u0444\u0438\u0441\u044B",32,-54,"#5bcdff"],["\u0414\u043E\u043C",10,22,"#fff2b7"],["\u0421\u043A\u043B\u0430\u0434",-54,33,"#fdb249"]];function Ex(i,e,t){let n=new $r,r=new Jt(53,1,.27,390),s=cx(n,t),a=new Pi(16765843,3.35);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-26,right:26,bottom:-26,top:26,near:1,far:180}),a.shadow.normalBias=.032,a.shadow.bias=-18e-5,a.shadow.radius=2,a.shadow.camera.updateProjectionMatrix();let o=new rs(14806271,9672886,1.58);n.add(a,a.target,o),n.fog=new so(16765100,.0068),n.background=new Be(16766138);let l=[],c=new vn,f=new un(.5,.5,1,12),u=new Map,h=new wt,p=new bt({roughness:.82}),d=4444,v=()=>(d=d*16807%2147483647)/2147483647,g=b=>b[Math.floor(v()*b.length)];function m(b,R,E,D,O,G,B,L=c){h.scale.set(D,O,G),h.position.set(b,R,E),u.has(L)||u.set(L,[]),h.updateMatrix(),u.get(L).push([h.matrix.clone(),new Be(B)])}let _=(b,R,E,D,O=25)=>{let G=[b,R,E/2,D/2,O];return l.push(G),G},T=Sx(n,t.foliage,_,s.shade),S=Mx(n,_,s.shade);function w(b,R,E,D,O,G,B=9){let L=document.createElement("canvas");L.width=768,L.height=144;let q=L.getContext("2d");q.fillStyle=G,q.fillRect(0,0,768,144),q.fillStyle="#172334",q.font="bold 92px Arial",q.textAlign="center",q.textBaseline="middle",q.fillText(b.toUpperCase(),384,77,725);let Y=new rn(L);Y.colorSpace=gt;let oe=new dt(new sn(B,B*.1875),new Ct({map:Y,side:zt}));oe.position.set(R,E,D),oe.rotation.y=O,n.add(oe)}function y(b,R,E,D,O,G=!1){let B=O*3.2+1;_(b,R,E,D),m(b,B+.16,R,E+.45,.32,D+.45,6976131),m(b,B+.8,R,E*.44,1.6,D*.46,8753308),s.building(b,R,E,D,B,G)}let x=[[9.58,14,-Math.PI/2,"\u0414\u043E\u043C \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u044B","\u043C97    938    222"],[-9.58,-15,Math.PI/2,"\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435","938    \u0441997"],[-18,9.58,Math.PI,"\u041A\u043E\u0444\u0435\u0439\u043D\u044F","\u043C97    222"],[28,-9.58,0,"\u0423\u043B\u0438\u0446\u0430 \u042E\u0436\u043D\u0430\u044F","\u0441997    222"],[54.42,-20,Math.PI/2,"\u0411\u0438\u0440\u0436\u0435\u0432\u0430\u044F","\u043C97    938"],[-54.42,19,-Math.PI/2,"\u041B\u0435\u0441\u043D\u0430\u044F","938    \u0441997"]];x.forEach(([b,R,E,D,O],G)=>S.stop(b,R,E,D,O,G)),s.stopMarkings(x);let M=(b,R)=>!x.some(([E,D])=>Math.hypot(E-b,D-R)<4.4)&&!ki.some(([,E,D])=>Math.hypot(E-b,D-R)<4.2);for(let b=-96;b<=96;b+=64)for(let R=-96;R<=96;R+=64){s.ground(b,R);for(let E of[-1,1])for(let D of[-1,1]){for(let re=0;re<50;re++){let ce=re-24.5,K=[10131859,9211273,11645358,10987170,10065809][(re*7+re*re)%5];D<0?m(b+E*24.9,.06,R+ce,.195,.129,.986,K):m(b+ce+(re===0?.194:re===49?-.194:0),.06,R+E*24.9,re===0||re===49?.59:.986,.129,.195,K)}let O=b+E*10,G=R+D*10;ki.some(([,re,ce])=>Math.abs(re-O)<17&&Math.abs(ce-G)<17)||y(O,G,17,17,Math.floor(v()*7+3),v()>.84);let B=b+E*19.68,L=R+D*(15+v()*2.98);M(B,L)&&T.tree(B,L);let q=b+E*(14+v()*3),Y=R+D*19.65;M(q,Y)&&T.tree(q,Y),v()<.52&&M(b+E*19.65,R+D*6.8)&&T.hedge(b+E*19.65,R+D*6.8,!1);let oe=b+E*24.56,Z=R+D*21.84;S.lamp(oe,Z,E*Math.PI/2,b<0),S.crossing(b+E*24.52,R+D*22.85,D>0?Math.PI:0),E===1&&(S.lamp(b+D*12.3,R+D*24.23,D>0?0:Math.PI,R<0),S.crossing(b-D*22.86,R+D*24.52,-D*Math.PI/2))}for(let E of[-1,1]){let D=b+19.6*E,O=R+v()*5-2.5;M(D,O)&&T.tree(D,O),M(b-1,R+19.6*E)&&T.tree(b-1,R+19.6*E),M(D,R+10.5)&&v()<.65&&T.tree(D,R+10.5,2)}}for(let[b,R,E]of[[-8.8,20,1],[-9.5,26,2],[11.89,17.92,0],[11.95,27.68,2],[-8.75,-22,3],[11.77,-24,0],[11.4,-12,1],[-11.55,-36,3],[15.4,11.4,1],[-17,-10.65,0],[-26,-10.45,3],[21.52,-10.77,3],[30,11.6,1]])T.tree(b,R,E,1.14);for(let b=0;b<50;b++){let R=b/50*Math.PI*2;y(Math.cos(R)*220,Math.sin(R)*220,21,21,6+Math.floor(v()*10),!0)}for(let b of[-10.3,10.3])for(let R of[-48,-14,12,43])if(M(b,R)){_(b,R,.69,3.8,1.22).climb=!0,_(b,R+2.86,.66,.66,1.17),s.shade(b,R,1.65,5.25);for(let E=0;E<5;E++)m(b-.26+.13*E,.565,R,.12,.08,3.8,[9917483,10049585,11101236,9128744,10048294][E]);for(let E=0;E<4;E++)m(b+Math.sign(b)*.32,.72+E*.128,R,.08,.113,3.8,[9259554,10838328,9786149,9918e3][E]);for(let E of[-1,1])m(b+Math.sign(b)*.345,.8,R+E*1.52,.08,.58,.085,2504262);for(let E of[-1,1])m(b,.36,R+E*1.52,.52,.52,.12,2504262);m(b,.6,R+2.86,.62,1,.62,3229765,f),m(b,1.09,R+2.86,.67,.092,.67,4740947,f),m(b,1.14,R+2.86,.54,.016,.54,1843491,f),s.shade(b,R+2.86,1.3,1.3)}for(let[b,R,E,D,O]of[[10.5,19.65,2.38,.54,.91],[10.61,30.9,2.62,2.72,1.54],[10.5,-19.8,2.5,2.3,1.58],[-10.45,34,2.4,.56,.98],[-10.4,-32,2.42,2.6,1.45],[54.1,24,2.36,.62,.94],[-54,26,2.34,2.4,1.51],[35,-54,2.4,1.6,1.33],[-26,10,2.46,.65,.96]])if(!l.some(([G,B,L,q])=>Math.abs(G-b)<L+E/2&&Math.abs(B-R)<q+D/2)){_(b,R,E,D,O).climb=!0,m(b,O*.5,R,E-.06,O-.12,D-.06,6777195),m(b,O-.065,R,E,.13,D,12039079),m(b,.21,R,E,.1,D,4671570);for(let G of[-1,1]){for(let B of[-1,1])m(b+G*(E/2-.17),O-.148,R+B*(D/2-.08),.24,.148,.165,14916656),m(b+G*(E/2-.17),O-.15,R+B*(D/2-.08),.085,.15,.167,2631473);for(let B=1;B<5;B++)m(b+(B/5-.5)*E,O*.57,R+G*(D/2-.022),.035,.035,.02,3553597)}s.shade(b,R,E+.68,D+.65)}let F=[];ki.forEach(([b,R,E,D],O)=>{let G=[1,-1,0,-1,0,1,1][O],B=[0,0,1,0,1,0,0][O],L=Math.atan2(-G,-B),q=R+G*8,Y=E+B*8,oe=O===1&&i===2;y(q,Y,G?10:21,G?21:10,oe?9:O===3||O===4?8:O===5?5:2,oe||O===3||O===4),_(R+G*2.77,E+B*2.77,G?.48:13,G?13:.48,3.6),m(R+G*2.9,1.85,E+B*2.9,G?.25:13,3.6,G?13:.25,2373705),s.entrance(R,E,G,B,L,oe?4:O);for(let ce=-6;ce<=6;ce+=3)m(R+G*2.7+ce*B,1.9,E+B*2.7+ce*G,G?.24:.2,3.62,G?.2:.24,12108748);m(R+G*2.3,3.75,E+B*2.3,G?2:15,.45,G?15:2,D),w(oe?"\u0422\u0435\u0445\u043D\u043E\u043F\u0430\u0440\u043A":O===1&&i===1?"\u041A\u043E\u043E\u043F\u0435\u0440\u0430\u0442\u0438\u0432":b,R+G*2.55,5,E+B*2.55,L,D,11);let Z=new dt(new Qr(2.15,2.4,48),new Ct({color:D,side:zt}));Z.rotation.x=-Math.PI/2,Z.position.set(R,.172,E),n.add(Z);let re=new dt(new mo(.52,.9,6),new Ct({color:D}));re.rotation.z=Math.PI,re.position.set(R,2,E),n.add(re),F.push(re)});for(let[b,R]of u){let E=new Map;for(let D of R){let O=D[0].elements,G=Math.floor(O[12]/64)*16+Math.floor(O[14]/64);E.has(G)||E.set(G,[]),E.get(G).push(D)}for(let D of E.values()){let O=new mi(b,p,D.length);D.forEach(([G,B],L)=>{O.setMatrixAt(L,G),O.setColorAt(L,B)}),O.castShadow=!0,O.receiveShadow=!0,n.add(O)}}let C=Nh(e??6,e==null?9545401:void 0,!0);n.add(C),C.position.set(4.65,0,22);let I=[];for(let b=0;b<10;b++){let R=Nh([5,4,7,6][b%4],g([16434733,12003611,2571372,15658732,3355443]));n.add(R);let E=b%2?1:-1;R.position.set(b===3?-14:b===2?34:b===9?-87:b*37%230-115,0,(Math.floor(b/2)%3-1)*64+E*3.2),R.rotation.y=Math.atan2(-E,0),I.push([R,E])}T.finish(),S.finish();let U=new dt(new Ji(340,48,20),new pn({side:an,depthWrite:!1,uniforms:{haze:{value:0},fogTint:{value:n.fog.color},sunDir:{value:new H},cloud:{value:0},night:{value:0},grain:{value:s.grain}},vertexShader:"varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 q;uniform vec3 fogTint;uniform float haze;uniform vec3 sunDir;uniform float cloud;uniform float night;uniform sampler2D grain;void main(){
 vec3 d=normalize(q);float h=max(0.,d.y);
 vec3 c=mix(vec3(1.,.54,.29),vec3(.049,.181,.441),smoothstep(0.,.64,h));
 vec2 uv=.05*d.xz/(h+.09);
 float clouds=texture2D(grain,uv*.21).r*.53+texture2D(grain,uv*.49).r*.26+texture2D(grain,uv*1.2).r*.14+texture2D(grain,uv*3.1).r*.07;
 c=mix(c,mix(vec3(.98,.68,.44),vec3(.24,.26,.39),smoothstep(.38,.77,clouds)),.81*smoothstep(.40,.64,clouds)*smoothstep(.01,.13,h));
 float r=distance(d,sunDir);
 c=mix(c,mix(vec3(.16,.21,.31),vec3(.52,.61,.68),clouds),cloud);
 c+=(1.-smoothstep(.021,.024,r))*vec3(3.2,2.1,1.4)*(1.-night)*(1.-cloud);
 c+=(1.-cloud)*(1.-night)*vec3(1.,.7,.3)*(.016/max(r,.006)+.1*exp(-r*6.));
 c=mix(c,c*vec3(.06,.08,.17),night);
 c=mix(c,fogTint,(1.-smoothstep(.0,.13,h))*(.61+.39*haze));
 c=mix(c,fogTint,haze*.82);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));return n.add(U),s.finish(),{weather:xx(n,a,o,U,s.wet),fx:_x(n,C,l),scene:n,camera:r,blocks:l,rings:F,traffic:I,sun:a,sky:o,dome:U,auto:C,grain:s.grain}}var Pr,$t,wa,Uh;var Ta=0,qf=null,mt=i=>document.querySelector(i),{PI:ba,sin:_s,cos:Ko,min:jo,max:Zo,hypot:Jo}=Math,Wf=Xt.clamp;function vs(){Ta++,Uh?.(),Uh=null,mt("#walk")?.remove()}function Cx(){return!!mt("#walk")}async function Rx(i){vs();let e=Ta,t=document.createElement("section");t.id="walk",t.innerHTML='<div class="walkTitle">\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430\u2026</div><button id="leaveWalk" class="glass">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button>',document.body.appendChild(t),mt("#leaveWalk").onclick=vs;try{Pr||(Pr=new Sf({antialias:!0,powerPreference:"high-performance"}),Pr.setPixelRatio(jo(1.6,window.devicePixelRatio,Math.sqrt(235e4/(innerWidth*innerHeight)))),Pr.shadowMap.enabled=!0,Pr.shadowMap.type=os);let[n,r]=await Promise.all([lx(),wa?null:new Bf().loadAsync("max.glb")]);if(e!==Ta)return;if(!wa){if(e!==Ta)return;let s=new as(r.scene),a=r.animations.map(o=>s.clipAction(o).play());r.scene.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1)}),wa={hero:r.scene,mixer:s,actions:a,clips:r.animations}}if(!$t||$t.zone!==i.zone||$t.vehicle!==i.vehicle){if(mt("#walk .walkTitle").textContent="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0443\u043B\u0438\u0446 \u0438 \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432\u2026",await new Promise(a=>requestAnimationFrame(a)),e!==Ta)return;wa.hero.removeFromParent(),$t?.grain.dispose(),$t?.sun.shadow.dispose();let s=new Set;$t?.scene.traverse(a=>{a.isInstancedMesh&&a.dispose();for(let o of[a.geometry,a.material?.map,a.material])o&&!s.has(o)&&(o.dispose(),s.add(o))}),$t={...Ex(i.zone,i.vehicle,n),zone:i.zone,vehicle:i.vehicle},$t.people=tx($t,wa),$t.flow=jg($t),qf=null}if(e!==Ta)return;SM(t,i)}catch(n){console.error(n),mt("#walk .walkTitle")&&(mt("#walk .walkTitle").textContent="\u0414\u043B\u044F \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430 \u0432\u043A\u043B\u044E\u0447\u0438 WebGL 2 \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.")}}function SM(i,e){let{scene:t,camera:n,blocks:r,rings:s}=$t,{hero:a,mixer:o,actions:l}=wa,c=Pr.domElement,f=e.preview,u=0,h=0,p=.32,d=0,v=.18,g=3.45,m=0,_=0,T=0,S=-1,w=!1;$t.weather.time(e.hour,e.day);let y=ki[e.place],x=a.position;(qf!==e.place||e.reset)&&(x.set(y[1]>0?y[1]-1.85:y[1]+1.85,.1,y[2]+2.7),a.rotation.y=ba);let M=qf!==e.place||e.reset;qf=e.place,d=a.rotation.y-ba;let F=new $r,C=new Jt(36,1,.012,70),I=new Pi(16770771,1.93);I.position.set(-2,3,3);let U=new Pi(13164543,2.4);U.position.set(1,2,-2),F.add(new rs(16775406,14601661,1.42),I,U);let b=new dt(new Ji(20,30,20),new pn({side:an,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;void main(){float v=smoothstep(-.4,.28,normalize(p).y);gl_FragColor=vec4(mix(vec3(.22,.235,.275),vec3(.034,.043,.065),v),1.);
 #include <colorspace_fragment>
 }`}));F.add(b);let R=new dt(new un(.8,.84,.09,72),new bt({color:3423046,roughness:.7}));R.position.y=-.045,F.add(R);let E=new dt(new Qr(.76,.77,72),new Ct({color:16761414}));E.rotation.x=-ba/2,E.position.y=.001,F.add(E);let D=new dt(new sn(1.1,.78),new pn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){gl_FragColor=vec4(0.,0.,0.,.66*(1.-smoothstep(.0,.48,length(u-.5))));}"}));D.rotation.x=-ba/2;let O=document.createElement("div");i.replaceChildren(c,O);let G=performance.now(),B,L=null,q=null,Y=[0,0],oe=new Set,Z=new De,re=x.clone(),ce=a.rotation.y,K=g,V=rx($t,a,oe,e,M),$=Kg($t,a,V),te=null,Q=!1,J=x.y,ne=0;function pe(){Z.set(0,0),w=!1,Y=[0,0],q=null,oe.clear()}function Ue(ue=!1){if(!(f||$.boarding||!V.driving&&!ue&&!V.available())){if(V.driving){Q=!0,V.start();return}if(V.available()&&$.board()){pe(),i.classList.add("boarding");return}ue&&(V.start(),pe(),D.visible=!1,me())}}function Pe(){let ue=(he,de)=>+(oe.has(he)||oe.has(de)),Ae=ue("KeyD","ArrowRight")-ue("KeyA","ArrowLeft")+Y[0],N=ue("KeyS","ArrowDown")-ue("KeyW","ArrowUp")+Y[1],A=w||oe.has("ShiftLeft")||oe.has("ShiftRight"),j=new De(Ae,N).clampLength(0,1).rotateAround(new De,-d).multiplyScalar(A?4.25:1.47);return{x:Ae,z:N,fast:A,dir:j}}function He(){if(f||V.driving)return;let{fast:ue,dir:Ae}=Pe();$.jump(Ae.lengthSq()>.01?Math.atan2(Ae.x,Ae.y):a.rotation.y,ue)}function be(){!f&&!V.driving&&$.punch()}let me=()=>{if(i.classList.toggle("driving",V.driving),f?(re.copy(x),ce=a.rotation.y,F.add(a,D),x.set(0,0,0),a.rotation.y=0):(t.add(a,D),V.driving||(x.copy(re),a.rotation.y=ce)),O.innerHTML=`<div class="walkTitle glass">${f?"\u041C\u0430\u043A\u0441 \u2022 \u041F\u0435\u0440\u0441\u043E\u043D\u0430\u0436":"\u0427\u0435\u0440\u0442\u0430\u043D\u043E\u0432\u043E"}</div><div class="walkBar"><button id="switchView" class="glass">${f?"\u0413\u0443\u043B\u044F\u0442\u044C":"\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u0436"}</button><button id="leaveWalk" class="glass">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button></div>
 ${f?'<div class="poseBar glass"><button data-pose="0">\u041F\u043E\u043A\u043E\u0439</button><button data-pose="1">\u0428\u0430\u0433</button><button data-pose="2">\u0411\u0435\u0433</button><button id="zoom">\u0411\u043B\u0438\u0436\u0435</button></div>':'<button class="walkMap glass">\u041A\u0430\u0440\u0442\u0430</button><div class="walkHelp glass">WASD \xB7 \u0438\u0434\u0442\u0438\u3000 Shift \xB7 \u0431\u0435\u0433\u3000 \u041F\u0440\u043E\u0431\u0435\u043B \xB7 \u043F\u0440\u044B\u0436\u043E\u043A / \u0437\u0430\u043B\u0435\u0437\u0442\u044C\u3000 J \xB7 \u0443\u0434\u0430\u0440\u3000 E \xB7 \u0432\u043E\u0439\u0442\u0438</div><div id="stick"><i></i></div><button class="sprint glass">\u0411\u0435\u0433</button><button id="enter" class="cta" hidden></button>'}`,mt("#leaveWalk").onclick=vs,mt("#switchView").onclick=()=>{!f&&$.busy||(f=!f,oe.clear(),Z.set(0,0),Y=[0,0],q=null,w=!1,me())},f){for(let ue of i.querySelectorAll("[data-pose]"))ue.onclick=()=>{u=+ue.dataset.pose,_e()};mt("#zoom").onclick=()=>{h=(h+1)%3,mt("#zoom").textContent=h===2?"\u0412\u043E \u0432\u0435\u0441\u044C \u0440\u043E\u0441\u0442":"\u0411\u043B\u0438\u0436\u0435"},_e()}else{O.insertAdjacentHTML("beforeend",'<button id="weather" class="glass" title="\u041F\u043E\u0433\u043E\u0434\u0430 \xB7 P"></button>'),mt("#weather").textContent=$t.weather.name,mt("#weather").onclick=()=>{$t.weather.cycle(),mt("#weather").textContent=$t.weather.name},V.driving?(mt("#switchView").id="cam",mt("#cam").textContent="\u041A\u0430\u043C\u0435\u0440\u0430",mt(".walkHelp").textContent="WASD\u3000 Shift \xB7 \u0434\u0440\u0438\u0444\u0442\u3000 \u041F\u0440\u043E\u0431\u0435\u043B \xB7 \u0442\u043E\u0440\u043C\u043E\u0437\u3000 C \xB7 \u043A\u0430\u043C\u0435\u0440\u0430\u3000 F \xB7 \u0432\u044B\u0439\u0442\u0438",O.insertAdjacentHTML("beforeend",sx(ki,e.target)),V.controls()):(O.insertAdjacentHTML("beforeend",'<button id="board" class="glass" hidden></button><button class="glass footAction" id="jump">\u041F\u0440\u044B\u0436\u043E\u043A</button><button class="glass footAction" id="punch">\u0423\u0434\u0430\u0440</button>'),mt("#board").onclick=()=>Ue(),mt("#jump").onpointerdown=He,mt("#punch").onpointerdown=be),e.target!=null&&(mt(".walkTitle").innerHTML='<i id="bearing">\u2191</i><span id="goalText"></span>'),mt(".walkMap").onclick=()=>{vs(),e.map()},mt(".sprint").onclick=()=>{w=!w,mt(".sprint").classList.toggle("gold",w)},mt("#enter").onclick=Te;let ue=mt("#stick");ue.onpointerdown=Ae=>{q=Ae.pointerId,ue.setPointerCapture(q),ue.onpointermove(Ae)},ue.onpointermove=Ae=>{if(Ae.pointerId!==q)return;let N=ue.getBoundingClientRect(),A=Ae.clientX-N.left-N.width/2,j=Ae.clientY-N.top-N.height/2,he=Zo(36,Jo(A,j));Y=[A/he,j/he],ue.firstChild.style.transform="translate("+Y[0]*36+"px,"+Y[1]*36+"px)"},ue.onlostpointercapture=()=>{Y=[0,0],q=null,ue.firstChild.style.transform=""}}};function _e(){for(let ue of i.querySelectorAll("[data-pose]"))ue.classList.toggle("gold",u===+ue.dataset.pose)}function Te(){if(!(!V.driving&&$.busy)){if(V.driving||S<0){Ue();return}f||(vs(),e.arrive(S,$t.usedCar))}}function Ge(){Pr.setSize(i.clientWidth,i.clientHeight),n.aspect=C.aspect=i.clientWidth/i.clientHeight,n.updateProjectionMatrix(),C.updateProjectionMatrix()}function je(ue){if(!f&&ue.code==="KeyP"&&!ue.repeat&&mt("#weather").click(),ue.code==="Escape"){vs();return}ue.code==="KeyF"&&!ue.repeat&&Ue(),V.driving&&ue.code==="KeyC"&&!ue.repeat&&V.camera(),ue.code==="Space"&&(ue.preventDefault(),ue.repeat||He()),ue.code==="KeyJ"&&!ue.repeat&&be(),ue.code==="KeyE"&&!ue.repeat&&Te(),ue.code==="KeyM"&&!f&&(vs(),e.map()),oe.add(ue.code)}let W=ue=>oe.delete(ue.code),yt=()=>{oe.clear(),Y=[0,0]},We=null;c.onpointerup=ue=>{We&&ue.pointerType==="mouse"&&ue.button===0&&Jo(ue.clientX-We[0],ue.clientY-We[1])<5&&be(),We=null},c.onpointerdown=ue=>{We=[ue.clientX,ue.clientY],L=[ue.clientX,ue.clientY],c.setPointerCapture(ue.pointerId)},c.onpointermove=ue=>{if(!L||$.boarding)return;We&&Jo(ue.clientX-We[0],ue.clientY-We[1])>5&&(We=null);let Ae=ue.clientX-L[0],N=ue.clientY-L[1];V.driving?V.pan(Ae,N):f?p-=Ae*.012:(d-=Ae*.007,v=Wf(v+N*.004,-.05,.72)),L=[ue.clientX,ue.clientY]},c.onlostpointercapture=()=>L=null,c.onwheel=ue=>{f?(h=Wf(h+Math.sign(-ue.deltaY),0,2),mt("#zoom").textContent=h===2?"\u0412\u043E \u0432\u0435\u0441\u044C \u0440\u043E\u0441\u0442":"\u0411\u043B\u0438\u0436\u0435"):g=Wf(g+ue.deltaY*.004,2.45,5.6)};let rt=(ue,Ae,N)=>Xt.damp(ue,Ae,N,ve),ve=0;function It(ue){B=requestAnimationFrame(It),ve=jo(.075,Zo(0,(ue-G)/1e3)),G=ue;let Ae=0;if(f){let A=[3.95,1.81,.77][h]*Zo(1,.66/C.aspect),j=[.874,1.315,1.65][h];C.position.set(_s(p)*A,j+.1,Ko(p)*A),C.lookAt(0,j,0),Ae=[0,1.39/1.02,3.5][u]}else{let{x:A,z:j,dir:he,fast:de}=Pe();if(V.driving)V.step(ve,-j,-A,oe.has("Space"))?(pe(),D.visible=!0,$.board(!0)?i.classList.add("boarding"):(re.copy(x),ce=a.rotation.y,d=ce-ba,me()),Q=!1):(d=V.angle,Q=V.braking);else if(Ae=$.step(ve,he,Z,de),!$.boarding){let se=g,le=0;for(let ye=.45;ye<g;ye+=.12){let Oe=x.x+ye*_s(d),z=x.z+ye*Ko(d),fe=r.find(ge=>ge[4]>x.y+1.02+ye*_s(v)&&Math.abs(Oe-ge[0])<ge[2]+.13&&Math.abs(z-ge[1])<ge[3]+.13);if(fe){if(fe.climb){le=Zo(le,jo(1.86,(fe[4]-x.y-.91-ye*_s(v))*g/ye));continue}se=ye-.12;break}}ne=rt(ne,le,le>ne?23:6),K=jo(se,rt(K,se,7)),se=K,J=rt(J,x.y,$.busy?7:14),n.position.set(x.x+_s(d)*se*Ko(v),J+1.12+se*_s(v)+ne,x.z+Ko(d)*se*Ko(v)),n.lookAt(x.x,1.12+J,x.z)}if(te&&!$.boarding){te.t+=ve;let se=1-Xt.smoothstep(te.t,0,.49);n.position.lerp(te.p,se),n.quaternion.slerp(te.q,se),se||(te=null)}let Me=$.finish();Me&&(te={p:n.position.clone(),q:n.quaternion.clone(),t:0},pe(),D.visible=a.visible,Me==="exit"&&(re.copy(x),ce=a.rotation.y,d=ce-ba),i.classList.remove("boarding"),me()),$t.flow.tick(ve,x,V.driving),$t.weather.update(x,ve),$t.fx.tick(ve),S=-1;let Se=se=>Jo(x.x-ki[se][1],x.z-ki[se][2]);if(s.forEach((se,le)=>{se.visible=!$.boarding&&Jo(n.position.x-se.position.x,n.position.z-se.position.z)>2.15,se.position.y=2.36+_s(ue*.003)*.14,se.rotation.y=ue*.001,se.scale.setScalar(le===e.target?1.3:.67),Se(le)<3.05&&(S=le)}),$.boarding)D.visible=a.visible;else if(V.driving)mt("#enter").hidden=!1,mt("#enter").textContent=Q?"\u0422\u043E\u0440\u043C\u043E\u0436\u0443\u2026":"\u0412\u044B\u0439\u0442\u0438";else{mt("#board").hidden=!V.available()||$.busy;let se=matchMedia("(pointer:coarse)").matches;mt("#board").textContent=(se?"":"F \xB7 ")+"\u0417\u0430 \u0440\u0443\u043B\u044C",mt("#enter").hidden=S<0||$.busy,S>=0&&(mt("#enter").textContent=(matchMedia("(pointer:coarse)").matches?"\u0412\u043E\u0439\u0442\u0438 \xB7 ":"E \xB7 ")+ki[S][0])}if(e.target!=null){let[se,le,ye]=ki[e.target];mt("#goalText").textContent=se+" \xB7 "+Math.round(Se(e.target))+" \u043C",mt("#bearing").style.transform="rotate("+(Math.atan2(le-x.x,x.z-ye)+d)+"rad)"}}let N=Wf((Ae-1.47)/2.03,0,1);_=rt(_,jo(Ae/1.08,1),16),T=rt(T,N,13),m=(m+ve*Ae/(1.39+1.06*T))%1,l[0].weight=1-_,l[1].weight=_*(1-T),l[2].weight=_*T,l[0].time=ue*.001%3.6,l[1].time=m*1.02,l[2].time=m*.7,$.restore(),o.update(0),$.pose(ve,Ae,T,m,f),D.position.copy(x),D.position.y=(f?x.y:$.floor(x.x,x.z))+.007,D.scale.setScalar(1+Zo(0,x.y-D.position.y)*.19),Pr.render(f?F:t,f?C:n)}window.addEventListener("keydown",je),window.addEventListener("keyup",W),window.addEventListener("blur",yt),window.addEventListener("resize",Ge),Uh=()=>{cancelAnimationFrame(B),$.cancel(),V.driving&&(V.leave(),a.visible=!0),window.removeEventListener("keydown",je),window.removeEventListener("keyup",W),window.removeEventListener("blur",yt),window.removeEventListener("resize",Ge),f&&(x.copy(re),a.rotation.y=ce),a.removeFromParent();for(let ue of[b,E,R,D])ue.removeFromParent(),ue.material.dispose(),ue.geometry.dispose()},me(),Ge(),It(G),e.drive&&Ue(!0)}var kt=[["\u0421\u043C\u0430\u0440\u0442\u0444\u043E\u043D Pro 13",21900,"\u041D\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0437\u0430\u0440\u044F\u0434","\u0410\u043A\u043A\u0443\u043C\u0443\u043B\u044F\u0442\u043E\u0440 \u0437\u0430\u043C\u0435\u043D\u0451\u043D"],["\u041D\u043E\u0443\u0442\u0431\u0443\u043A Air M1",39500,"\u041D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430","\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430 \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430"],["\u0418\u0433\u0440\u043E\u0432\u0430\u044F \u043A\u043E\u043D\u0441\u043E\u043B\u044C",33700,"\u041F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430\u0435\u0442\u0441\u044F","\u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435 \u043E\u0431\u0441\u043B\u0443\u0436\u0435\u043D\u043E"],["\u0417\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430",27500,"\u0417\u0430\u0435\u0434\u0430\u0435\u0442 \u0437\u0430\u0442\u0432\u043E\u0440","\u0417\u0430\u0442\u0432\u043E\u0440 \u0437\u0430\u043C\u0435\u043D\u0451\u043D"],["\u041B\u0430\u0434\u0430 2107",126e3,"\u0422\u0435\u0447\u044C \u0440\u0430\u0434\u0438\u0430\u0442\u043E\u0440\u0430","\u0420\u0430\u0434\u0438\u0430\u0442\u043E\u0440 \u0437\u0430\u043C\u0435\u043D\u0451\u043D"],["\u0421\u0435\u0434\u0430\u043D E-\u043A\u043B\u0430\u0441\u0441\u0430",48e4,"\u041F\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u043A\u043E\u0440\u043E\u0431\u043A\u0430","\u041A\u043E\u0440\u043E\u0431\u043A\u0430 \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430"],["\u041A\u0443\u043F\u0435 Turbo",119e4,"\u0423\u0431\u0438\u0442\u0430\u044F \u0442\u0443\u0440\u0431\u0438\u043D\u0430","\u0422\u0443\u0440\u0431\u0438\u043D\u0430 \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430"],["\u0412\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A GT",315e4,"\u041F\u0440\u043E\u0441\u0435\u043B\u0430 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0430","\u041F\u043E\u0434\u0432\u0435\u0441\u043A\u0430 \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430"]],Xf=[["\u0412\u0435\u043B\u043E\u043A\u0443\u0440\u044C\u0435\u0440","\u0420\u0430\u0437\u0432\u0435\u0437\u0438 \u0437\u0430\u043A\u0430\u0437\u044B \u043F\u043E \u0440\u0430\u0439\u043E\u043D\u0443",2,20,1550,1],["\u0421\u043A\u043B\u0430\u0434 \u043C\u0430\u0440\u043A\u0435\u0442\u043F\u043B\u0435\u0439\u0441\u0430","\u0420\u0430\u0437\u0433\u0440\u0443\u0437\u0438 \u0442\u043E\u0432\u0430\u0440 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",4,38,3450,1],["\u0410\u0432\u0442\u043E\u043C\u0435\u0445\u0430\u043D\u0438\u043A","\u041F\u043E\u0441\u043B\u0435 3 \u0441\u043C\u0435\u043D \u0440\u0435\u043C\u043E\u043D\u0442 \u0434\u0435\u0448\u0435\u0432\u043B\u0435 \u043D\u0430 25%",4,31,4200,2],["\u0412\u0435\u0431-\u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A","\u0421\u0432\u0435\u0440\u0441\u0442\u0430\u0439 \u0441\u0430\u0439\u0442 \u043C\u0435\u0441\u0442\u043D\u043E\u043C\u0443 \u0431\u0438\u0437\u043D\u0435\u0441\u0443",5,33,6300,4]],zi=[["\u0412\u0435\u043D\u0434\u0438\u043D\u0433",55e3,3600,2150,"\u041F\u0440\u043E\u0434\u0430\u0436\u0430 \u043D\u0430\u043F\u0438\u0442\u043A\u043E\u0432 \u0432 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0435"],["\u041A\u043E\u0444\u0435\u0439\u043D\u044F",18e4,15500,10700,"\u041A\u043E\u0444\u0435 \u0441 \u0441\u043E\u0431\u043E\u0439 \u0443 \u043C\u0435\u0442\u0440\u043E"],["\u0410\u0432\u0442\u043E\u0441\u0435\u0440\u0432\u0438\u0441",62e4,42600,25900,"\u0421\u0432\u043E\u0439 \u0440\u0435\u043C\u043E\u043D\u0442 \u0434\u0435\u0448\u0435\u0432\u043B\u0435 \u043D\u0430 50%"],["\u0411\u0438\u0437\u043D\u0435\u0441-\u0446\u0435\u043D\u0442\u0440",23e5,118e3,65200,"\u0410\u0440\u0435\u043D\u0434\u0430 \u043E\u0444\u0438\u0441\u043E\u0432 \u0432 \u0421\u0438\u0442\u0438"]],yi=[["BTC","Bitcoin",6478200,2.84,.016],["ETH","Ethereum",248340,-1.25,.023],["SOL","Solana",13280,5.62,.038]],Px=[["\u0410\u0436\u0438\u043E\u0442\u0430\u0436 \u043D\u0430 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u0438\u043A\u0443","\u0426\u0435\u043D\u044B \u043D\u0430 \u0442\u0435\u0445\u043D\u0438\u043A\u0443 \u0432\u044B\u0440\u043E\u0441\u043B\u0438 \u043D\u0430 12%",1.12,1,1,1,0],["\u0421\u0435\u0437\u043E\u043D \u0442\u0430\u043A\u0441\u0438","\u041F\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u043D\u044B\u0435 \u0430\u0432\u0442\u043E \u043F\u043E\u0434\u043E\u0440\u043E\u0436\u0430\u043B\u0438 \u043D\u0430 10%",1,1.1,1,1,0],["\u041B\u0438\u0432\u043D\u0438 \u0432 \u0433\u043E\u0440\u043E\u0434\u0435","\u041A\u0443\u0440\u044C\u0435\u0440\u0430\u043C \u043F\u043B\u0430\u0442\u044F\u0442 \u043D\u0430 40% \u0431\u043E\u043B\u044C\u0448\u0435. \u0412\u044B\u0440\u0443\u0447\u043A\u0430 \u0431\u0438\u0437\u043D\u0435\u0441\u0430 \u043D\u0438\u0436\u0435 \u043D\u0430 15%",1,1,.85,1.4,0],["\u0414\u0435\u043D\u044C \u0433\u043E\u0440\u043E\u0434\u0430","\u0412\u044B\u0440\u0443\u0447\u043A\u0430 \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u0439 \u0432\u044B\u0440\u043E\u0441\u043B\u0430 \u043D\u0430 25%",1,1,1.25,1,0],["\u041A\u0440\u0443\u043F\u043D\u0430\u044F \u0440\u0430\u0441\u043F\u0440\u043E\u0434\u0430\u0436\u0430","\u0426\u0435\u043D\u044B \u043D\u0430 \u0442\u0435\u0445\u043D\u0438\u043A\u0443 \u0443\u043F\u0430\u043B\u0438 \u043D\u0430 15%",.85,1,1,1,0],["\u041D\u043E\u0432\u0430\u044F \u043F\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043C\u0430\u0448\u0438\u043D","\u0426\u0435\u043D\u044B \u043D\u0430 \u0432\u0442\u043E\u0440\u0438\u0447\u043D\u043E\u043C \u0430\u0432\u0442\u043E\u0440\u044B\u043D\u043A\u0435 \u0443\u043F\u0430\u043B\u0438 \u043D\u0430 12%",1,.88,1,1,0],["\u0421\u043F\u0440\u043E\u0441 \u043D\u0430 \u043A\u0440\u0438\u043F\u0442\u0443","\u0424\u043E\u043D\u0434\u044B \u0441\u043A\u0443\u043F\u0430\u044E\u0442 \u043C\u043E\u043D\u0435\u0442\u044B. \u0420\u043E\u0441\u0442 \u043A\u0443\u0440\u0441\u043E\u0432 \u0441\u0442\u0430\u043B \u0432\u0435\u0440\u043E\u044F\u0442\u043D\u0435\u0435",1,1,1,1,.24],["\u041F\u0430\u043D\u0438\u043A\u0430 \u043D\u0430 \u0431\u0438\u0440\u0436\u0435","\u0418\u043D\u0432\u0435\u0441\u0442\u043E\u0440\u044B \u0432\u044B\u0432\u043E\u0434\u044F\u0442 \u0434\u0435\u043D\u044C\u0433\u0438. \u0412\u044B\u0440\u043E\u0441 \u0440\u0438\u0441\u043A \u043F\u0430\u0434\u0435\u043D\u0438\u044F \u043A\u0443\u0440\u0441\u043E\u0432",1,1,1,1,-.28],["\u0422\u0438\u0445\u0438\u0439 \u043F\u043E\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u0438\u043A","\u041C\u0430\u043B\u043E \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432. \u0412\u044B\u0440\u0443\u0447\u043A\u0430 \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u0439 \u043D\u0438\u0436\u0435 \u043D\u0430 30%",1,1,.7,1,0]],Lr=[["\u041F\u0435\u0440\u0432\u0430\u044F \u0441\u043E\u0442\u043D\u044F",1e5,5e3],["\u041F\u043E\u043B\u043C\u0438\u043B\u043B\u0438\u043E\u043D\u0430",5e5,2e4],["\u041F\u0435\u0440\u0432\u044B\u0439 \u043C\u0438\u043B\u043B\u0438\u043E\u043D",1e6,5e4],["\u0411\u043E\u043B\u044C\u0448\u0430\u044F \u0438\u0433\u0440\u0430",5e6,15e4],["\u041C\u0430\u0433\u043D\u0430\u0442",1e7,3e5]],Aa=.003,ys=950,Kt=Math.round,Ea=(i,e)=>i+Math.random()*(e-i),Lx=i=>Math.floor(Ea(0,i)),sr=i=>Math.floor(Math.sqrt(i.xp/100))+1,Qo=i=>100*(i-1)**2,Hi=i=>Px[i.event],ar=(i,e)=>i.prices[e].at(-1);var Ca=(i,e)=>Math.floor(i.hold[e]*ar(i,e)*(1-Aa)),Fh=i=>yi.reduce((e,t,n)=>e+Ca(i,n),0),Ms=(i,e)=>Kt(kt[e][1]*Hi(i)[e<4?2:3]*i.trends[e]),Nn=(i,e)=>Kt(Ms(i,e.i)*(e.bad?.56:.91)),el=(i,e)=>Kt(kt[e.i][1]*.235*(i.gear===2?.9:1)*(i.story?.zone===1?.7:1)*(i.business[2]?.5:i.shifts[2]>=3?.75:1)),Oh=i=>i<4?400:2500,Yf=(i,e)=>Kt(zi[i][1]*[1,.65,1.15][e]),Ss=i=>[0,1,1.55,2.55][i],Ra=(i,e)=>Kt(.75*Array.from({length:e},(t,n)=>Yf(i,n)).reduce((t,n)=>t+n,0)),tl=i=>i.cash-(i.story?.active?.pre||0)+Fh(i)+i.stock.reduce((e,t)=>e+Nn(i,t),0)+i.business.reduce((e,t,n)=>e+Ra(n,t),0),Bh=(i,e)=>Kt(Xf[e][4]*(e===0?Hi(i)[5]:1)*(i.gear===1?1.05:1)*(1+Math.min(i.shifts[e],10)*.03)),MM=(i,e,t)=>i.hour+e+(i.minute||0)/60<=22&&i.energy>=t,Ve=i=>Kt(i).toLocaleString("ru-RU")+" \u20BD",Un=i=>(i>0?"+":"")+Ve(i);function Bt(i,e,t=0){i.cash+=t,i.log.unshift([i.day,i.hour,e,t,i.minute||0]),i.log.length=Math.min(100,i.log.length)}function Ir(i,e){let t=sr(i);i.xp+=e,sr(i)>t&&Bt(i,"\u041D\u043E\u0432\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C "+sr(i),sr(i)*1e3)}function Ix(i){i.trends=kt.map((e,t)=>Math.min(1.25,Math.max(.78,(i.trends?.[t]||1)*Ea(.95,1.05)))),i.lots=kt.map((e,t)=>{let n=Lx(3),r=Kt(Ms(i,t)*Ea(.73-n*.075,.99-n*.075)/100)*100;return{i:t,risk:n,cost:r,bad:Math.random()<[.12,.32,.52][n],checked:!1,offer:null,id:8*i.day+t}})}function kh(){let i={name:"\u041C\u0430\u043A\u0441",day:1,hour:8,cash:35e3,start:35e3,energy:100,xp:0,event:0,goal:0,stock:[],shifts:[0,0,0,0],business:[0,0,0,0],hold:[0,0,0],basis:[0,0,0],log:[],prices:yi.map(([,e,t,n],r)=>{let s=[[0,1,0,2,1,4,3,7,5,6,3,5,4,8,7,12,10,9,10,8,6,7,6,9,8,12,11,15,12,13,16,15,18,17],[0,-2,-1,-5,-6,-2,-3,1,-1,0,-3,-5,-4,-7,-5,-10,-8,-11,-7,-6,-8,-4,-5,-7,-8,-12,-11,-13,-10,-8,-11,-10,-14,-13],[0,2,1,6,3,4,1,-1,0,-2,2,1,5,7,6,9,7,11,9,8,6,8,7,9,8,13,12,16,13,17,14,16,20,19]][r];return s.map(a=>Kt(t*(1+n/100*a/s.at(-1))/(1+n/100)))})};return Ix(i),Object.assign(i.lots[0],{cost:18300,bad:!1,risk:0}),Object.assign(i.lots[2],{cost:24500,bad:!0,risk:2}),Bt(i,"\u0421\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0439 \u043A\u0430\u043F\u0438\u0442\u0430\u043B",0),i}function Si(i,e,t){if(!MM(i,e,t))throw Error("\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0438\u043B\u0438 \u044D\u043D\u0435\u0440\u0433\u0438\u0438. \u0417\u0430\u0432\u0435\u0440\u0448\u0438 \u0434\u0435\u043D\u044C.");i.energy-=t;for(let n=0;n<e;n++){let r=Ea(-1,1)+Hi(i)[6];yi.forEach((s,a)=>{let o=i.prices[a];o.push(Math.max(100,Kt(o.at(-1)*(1+(r+Ea(-.65,.65))*s[4])))),o.shift()}),i.hour++}}function Dx(i,e,t,n){if(!Number.isFinite(n)||n<=0)throw Error("\u0423\u043A\u0430\u0436\u0438 \u0441\u0443\u043C\u043C\u0443 \u0441\u0434\u0435\u043B\u043A\u0438");let r=ar(i,e);if(t){if(n>i.cash||!Number.isInteger(n))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0441\u0443\u043C\u043C\u0443 \u043F\u043E\u043A\u0443\u043F\u043A\u0438");i.hold[e]+=n*(1-Aa)/r,i.basis[e]+=n,Bt(i,"\u041F\u043E\u043A\u0443\u043F\u043A\u0430 "+yi[e][0],-n)}else{if(n>i.hold[e])throw Error("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u043C\u043E\u043D\u0435\u0442");let s=Math.floor(n*r*(1-Aa));if(s<1)throw Error("\u0421\u0443\u043C\u043C\u0430 \u043C\u0435\u043D\u044C\u0448\u0435 1 \u20BD");i.basis[e]*=1-n/i.hold[e],i.hold[e]-=n,Bt(i,"\u041F\u0440\u043E\u0434\u0430\u0436\u0430 "+yi[e][0],s)}}function Nx(i){let e=[];i.business.forEach((r,s)=>{if(!r)return;let[a,,o,l]=zi[s],c=Kt(Ss(r)*o*Hi(i)[4]*(s===1&&i.story?.zone===2?1.25:1)*Ea(.75,1.25)),f=Kt(l*Ss(r));Bt(i,a+" \xB7 \u0432\u044B\u0440\u0443\u0447\u043A\u0430",c),Bt(i,a+" \xB7 \u0440\u0430\u0441\u0445\u043E\u0434\u044B",-f),e.push([a,c-f])}),i.stock=i.stock.filter(r=>r.price?Math.random()<r.chance?(Bt(i,kt[r.i][0]+" \xB7 \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044C",r.price),e.push(["\u041F\u0440\u043E\u0434\u0430\u043D\u043E \xB7 "+kt[r.i][0],r.price]),Ir(i,30),!1):(e.push([kt[r.i][0]+" \xB7 \u043D\u0435\u0442 \u0437\u0430\u044F\u0432\u043E\u043A",0]),delete r.price,!0):!0),Bt(i,"\u0416\u0438\u043B\u044C\u0451 \u0438 \u043F\u0438\u0442\u0430\u043D\u0438\u0435",-ys),e.push(["\u0416\u0438\u043B\u044C\u0451 \u0438 \u043F\u0438\u0442\u0430\u043D\u0438\u0435",-ys]),Si(i,22-i.hour,0),i.hour=0,Si(i,8,0),i.day++,i.minute=0,i.energy=100;let t=Lx(Px.length-1);t>=i.event&&t++,i.event=t,Ix(i);let n=i.cash-i.start;return i.start=i.cash,{lines:e,delta:n}}var zh=[["path",{d:"M10 10v4"}],["path",{d:"M14 10v4"}],["path",{d:"M22 14v-4"}],["path",{d:"M6 10v4"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2"}]];var Pa=[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];var nl=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];var $f=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"}],["path",{d:"M7 14h.01"}],["path",{d:"M17 14h.01"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var La=[["path",{d:"M9 5v4"}],["rect",{width:"4",height:"6",x:"7",y:"9",rx:"1"}],["path",{d:"M9 15v2"}],["path",{d:"M17 3v2"}],["rect",{width:"4",height:"8",x:"15",y:"5",rx:"1"}],["path",{d:"M17 13v3"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}]];var Hh=[["path",{d:"m9 18 6-6-6-6"}]];var il=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];var rl=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];var Gh=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]];var Kf=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Zf=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var Vh=[["path",{d:"M12 7v14"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1"}]];var or=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];var Wh=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var qh=[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]];var sl=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var Xh=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var Jf=[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]];var Yh=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];var al=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var ol=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];var $h=[["path",{d:"M15 18h-5"}],["path",{d:"M18 14h-8"}],["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"}],["rect",{width:"8",height:"4",x:"10",y:"6",rx:"1"}]];var ll=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];var jf=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var Kh=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Zh=[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"}]];var Ia=[["path",{d:"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"}],["path",{d:"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"}],["circle",{cx:"18",cy:"20",r:"2"}],["circle",{cx:"8",cy:"20",r:"2"}]];var Jh=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}],["path",{d:"M12 20v-8"}],["path",{d:"M17 20V8"}],["path",{d:"M22 4v16"}]];var jh=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];var Qf=[["rect",{x:"6",y:"2",width:"12",height:"20",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];var Qh=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var eu=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];var ep=[["path",{d:"M16 7h6v6"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17"}]];var cl=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];var tp=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var fl=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];var np=[["path",{d:"M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"}],["path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"}],["path",{d:"M6 13h12"}],["path",{d:"M6 17h12"}]];var tu=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];var ip=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var ul=[["path",{d:"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"}]];var Zt=i=>document.querySelector(i),Ox="delec-v1",k=kh(),Rt=0,Dr=0,lr=0,Yn=!0,Ux,lp=!0;try{k=JSON.parse(localStorage.getItem(Ox))||k}catch{lp=!1}var At=(i,e=20)=>`<svg class="ic" aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${i.map(([t,n])=>"<"+t+" "+Object.entries(n).map(([r,s])=>r+'="'+s+'"').join(" ")+"/>").join("")}</svg>`,Bx=i=>i.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),$e=(i,e,t="",n=!1)=>`<button data-a="${i}" class="${t}" ${n?"disabled":""}>${e}</button>`,vt=(i,e,t=!1)=>$e(i,e,"cta",t),Ze=(i,e,t="")=>`<div class="row"><span>${i}</span><b class="${t}">${e}</b></div>`,ap=i=>`<div class="meter"><div style="width:${Math.min(100,Math.max(0,i*100))}%"></div></div>`,Nr=i=>`<div class="sprite" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%"></div>`,bM=(i,e)=>`<span class="cost">${At(rl,16)} ${i} \u0447 <i>${At(ul,16)}</i> ${e}</span>`,bs=i=>i<0?"red":i>0?"green":"muted",au=(i,e=k.minute||0)=>String(i).padStart(2,"0")+":"+String(e).padStart(2,"0"),kx=i=>`<div class="tabs">${i.map((e,t)=>$e("sub "+t,e,t===Dr?"selected":"")).join("")}</div>`,wM=["\u0420\u0430\u0439\u043E\u043D","\u0420\u0430\u0431\u043E\u0442\u0430","\u041F\u0435\u0440\u0435\u043A\u0443\u043F","\u041A\u0440\u0438\u043F\u0442\u0430","\u0411\u0438\u0437\u043D\u0435\u0441","\u0410\u043A\u0442\u0438\u0432\u044B"],zx=`<button data-a="close" class="square" aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C">${At(ip)}</button>`,Fn=Zt("#modal");function Ut(i,e){Fn.classList.toggle("arrival",i==="\u0417\u0430\u043A\u0430\u0437 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D"&&Rt===10),Fn.innerHTML=`<div class="pophead"><h2>${i}</h2>${zx}</div><div class="inner">${e}</div><div id="warning" role="alert"></div>`,Fn.open||Fn.showModal(),Fn.scrollTop=0}function ou(i){let e=Zt("#toast");e.textContent=i,e.classList.add("visible"),clearTimeout(Ux),Ux=setTimeout(()=>e.classList.remove("visible"),3200)}function cp(){try{localStorage.setItem(Ox,JSON.stringify(k))}catch{lp=!1}}var Hx=i=>`<span class="token t${i}">${["\u20BF",'<svg viewBox="0 0 22 32"><path fill="white" d="M11 0 1 16l10 6zM1 18l10 14v-8z"/><path fill="#bacbff" d="M11 0l10 16-10 6zm10 18L11 32v-8z"/></svg>','<svg viewBox="0 0 32 30"><path fill="#53ffd0" d="M5 3h26l-5 6H0z"/><path fill="#649dff" d="M0 12h26l5 6H5z"/><path fill="#be56ff" d="M5 21h26l-5 6H0z"/></svg>'][i]}</span>`;function TM(){let i=Lr[k.goal],e=tl(k);return i?`<h2>${i[0]}</h2><div class="progressCaption"><b>${Ve(e)}</b><span> / ${Ve(i[1])}</span></div>${ap(e/i[1])}<div class="reward">${At(Vh,17)} ${e>=i[1]?"\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u043D\u0430\u0433\u0440\u0430\u0434\u0443":"\u041D\u0430\u0433\u0440\u0430\u0434\u0430"} <b>+${Ve(i[2])}</b> <b>+100 XP</b></div>`:`<h2>\u041C\u0430\u0433\u043D\u0430\u0442 \u041C\u043E\u0441\u043A\u0432\u044B</h2>\u041A\u0430\u043F\u0438\u0442\u0430\u043B \xB7 ${Ve(e)}`}var lu=i=>'<div class="grid">'+i+"</div>";function AM(){return"<p>\u0420\u0430\u0431\u043E\u0447\u0438\u0439 \u0434\u0435\u043D\u044C \u0434\u043E 22:00. \u041A\u0430\u0436\u0434\u0430\u044F \u0441\u043C\u0435\u043D\u0430 \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442 3% \u043A \u043E\u043F\u043B\u0430\u0442\u0435 \u043F\u043E \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u0438, \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 30%.</p>"+lu(Xf.map(([i,e,t,n,r,s],a)=>{let o=sr(k)<s;return`<article>${Nr(a+12)}<h3>${i}</h3><p>${e} \xB7 \u0421\u043C\u0435\u043D \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E \u2014 ${k.shifts[a]}</p><strong class="price green">${Un(Bh(k,a))}</strong>${bM(t,n)}${$e("job "+a,o?At(qh,16)+" \u0423\u0440\u043E\u0432\u0435\u043D\u044C "+s:"\u041D\u0430 \u0441\u043C\u0435\u043D\u0443","cta",o)}</article>`}).join(""))+$e("energy",At(ul,17)+" \u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u044D\u043D\u0435\u0440\u0433\u0438\u044E","link")}var Gx=["\u041D\u0438\u0437\u043A\u0438\u0439 \u0440\u0438\u0441\u043A","\u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u0440\u0438\u0441\u043A","\u0412\u044B\u0441\u043E\u043A\u0438\u0439 \u0440\u0438\u0441\u043A"],gl=i=>i.fixed?kt[i.i][3]:i.bad?kt[i.i][2]:"\u0411\u0435\u0437 \u0434\u0435\u0444\u0435\u043A\u0442\u043E\u0432";function EM(){let i=Dr===2,e=i?k.stock:k.lots.filter(t=>t&&Math.floor(t.i/4)===Dr);return kx(["\u0422\u0435\u0445\u043D\u0438\u043A\u0430","\u0410\u0432\u0442\u043E","\u041C\u043E\u0438 \u0442\u043E\u0432\u0430\u0440\u044B \xB7 "+k.stock.length])+`<p>${i?"\u0420\u0435\u043C\u043E\u043D\u0442 \u043F\u043E\u0432\u044B\u0448\u0430\u0435\u0442 \u0446\u0435\u043D\u0443. \u041C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0434\u0430\u0442\u044C \u0441\u0440\u0430\u0437\u0443 \u0438\u043B\u0438 \u0432\u044B\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0430 \u043E\u0434\u0438\u043D \u0434\u0435\u043D\u044C.":"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u043E\u0431\u043D\u043E\u0432\u044F\u0442\u0441\u044F \u0443\u0442\u0440\u043E\u043C. \u041E\u0441\u043C\u043E\u0442\u0440 \u043F\u043E\u043A\u0430\u0436\u0435\u0442 \u0442\u043E\u0447\u043D\u043E\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0434\u043E \u043F\u043E\u043A\u0443\u043F\u043A\u0438."}</p>`+(e.length?lu(e.map(t=>`<article>${Nr(t.i)}<h3>${kt[t.i][0]}</h3><p>${i||t.checked?gl(t):Gx[t.risk]}</p>${Ze(i?"\u0412\u043B\u043E\u0436\u0435\u043D\u043E":"\u0420\u044B\u043D\u043E\u043A",Ve(i?t.cost:Ms(k,t.i)))}<strong class="price">${Ve(i?t.price||Nn(k,t):t.cost)}</strong>${$e((i?"item ":"lot ")+t.id,i?t.price?"\u041D\u0430 \u043F\u0440\u043E\u0434\u0430\u0436\u0435":"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C":"\u041A \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044E","secondary")}</article>`).join("")):Vx(i?"\u041A\u0443\u043F\u043B\u0435\u043D\u043D\u044B\u0435 \u0442\u043E\u0432\u0430\u0440\u044B \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C.":"\u041D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u043B\u0438\u0441\u044C.",i?"sub 0":"end",i?"\u041D\u0430 \u0440\u044B\u043D\u043E\u043A":"\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C"))}var Vx=(i,e,t)=>`<div class="box"><p>${i}</p>${vt(e,t)}</div>`;function CM(){return"<p>\u041A\u0430\u0436\u0434\u044B\u0439 \u0432\u0435\u0447\u0435\u0440 \u043F\u043E\u043B\u0443\u0447\u0430\u0439 \u0432\u044B\u0440\u0443\u0447\u043A\u0443 \u0437\u0430 \u0432\u044B\u0447\u0435\u0442\u043E\u043C \u0440\u0430\u0441\u0445\u043E\u0434\u043E\u0432. \u0421\u043F\u0440\u043E\u0441 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F, \u0443\u0431\u044B\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u043D\u0438 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u044B.</p>"+lu(zi.map(([i,e,t,n,r],s)=>{let a=k.business[s];return`<article>${Nr(s+8)}<h3>${i}</h3><p>${r}</p>${Ze("\u0412 \u0441\u0440\u0435\u0434\u043D\u0435\u043C \u0437\u0430 \u0434\u0435\u043D\u044C",Un((t-n)*Ss(a||1)),"green")}<strong class="price">${a?"\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+a+" / 3":Ve(e)}</strong>${$e("biz "+s,a?"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C":"\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435","secondary")}</article>`}).join(""))}function fp(){let i=Number(Zt("#amount").value),e=Yn?i*(1-Aa)/ar(k,lr):k.hold[lr]*(i/100)*ar(k,lr)*(1-Aa);Zt("#preview").innerHTML=Ze("\u041F\u043E\u043B\u0443\u0447\u0438\u0448\u044C",Number.isFinite(e)&&e>0?Yn?e.toFixed(8)+" "+yi[lr][0]:Ve(Math.floor(e)):"\u2014")}function RM(){let i=tl(k);return kx(["\u041E\u0431\u0437\u043E\u0440","\u0422\u043E\u0432\u0430\u0440\u044B","\u0416\u0443\u0440\u043D\u0430\u043B"])+(Dr===1?"<p>\u0422\u043E\u0432\u0430\u0440\u044B \u043E\u0446\u0435\u043D\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u043E \u0446\u0435\u043D\u0435 \u0431\u044B\u0441\u0442\u0440\u043E\u0439 \u043F\u0440\u043E\u0434\u0430\u0436\u0438.</p>"+(k.stock.length?lu(k.stock.map(e=>`<article>${Nr(e.i)}<h3>${kt[e.i][0]}</h3><p>${gl(e)}</p>${Ze("\u0412\u043B\u043E\u0436\u0435\u043D\u043E",Ve(e.cost))}<strong class="price">${Ve(Nn(k,e))}</strong>${$e("item "+e.id,e.price?"\u041D\u0430 \u043F\u0440\u043E\u0434\u0430\u0436\u0435":"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C","secondary")}</article>`).join("")):Vx("\u0417\u0434\u0435\u0441\u044C \u0431\u0443\u0434\u0443\u0442 \u0442\u0432\u043E\u0438 \u043F\u043E\u043A\u0443\u043F\u043A\u0438.","nav 2","\u041D\u0430 \u0440\u044B\u043D\u043E\u043A")):Dr===2?`<div class="box">${k.log.map(([e,t,n,r,s])=>Ze("\u0414\u0435\u043D\u044C "+e+" \xB7 "+au(t,s||0)+" \xB7 "+n,r?Un(r):n==="\u0421\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0439 \u043A\u0430\u043F\u0438\u0442\u0430\u043B"?Ve(35e3):"\u2014",bs(r))).join("")}</div>`:`<div class="exchange"><div class="box"><p>\u041A\u0430\u043F\u0438\u0442\u0430\u043B \u043F\u0440\u0438 \u0431\u044B\u0441\u0442\u0440\u043E\u0439 \u043F\u0440\u043E\u0434\u0430\u0436\u0435</p><h1>${Ve(i)}</h1>${Ze("\u0414\u0435\u043D\u044C\u0433\u0438",Ve(k.cash))}${k.story.active?.pre?Ze("\u041E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E \u043F\u043E \u0430\u0432\u0430\u043D\u0441\u0443",Un(-k.story.active.pre),"red"):""}${Ze("\u041A\u0440\u0438\u043F\u0442\u043E\u0432\u0430\u043B\u044E\u0442\u0430",Ve(Fh(k)))}${Ze("\u0422\u043E\u0432\u0430\u0440\u044B",Ve(k.stock.reduce((e,t)=>e+Nn(k,t),0)))}${Ze("\u0411\u0438\u0437\u043D\u0435\u0441",Ve(k.business.reduce((e,t,n)=>e+Ra(n,t),0)))}${$e("goal",At(eu)+" \u0426\u0435\u043B\u0438 \u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u044B","secondary")}</div><div class="box"><h2>\u041A\u0440\u0438\u043F\u0442\u043E\u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044C</h2>${yi.map(([e],t)=>$e("coin "+t,Hx(t)+" "+e+"<b>"+Ve(Ca(k,t))+"</b>","asset")).join("")}${$e("nav 4","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0431\u0438\u0437\u043D\u0435\u0441\u043E\u043C","secondary")}</div></div>`)}function rp(i){if(i.i>=4){fu=i.id,dn(9);return}let{i:e,checked:t,risk:n,bad:r,id:s,cost:a,offer:o}=i;Ut(kt[e][0],Nr(e)+Ze("\u0426\u0435\u043D\u0430 \u043F\u0440\u043E\u0434\u0430\u0432\u0446\u0430",Ve(a))+Ze("\u0426\u0435\u043D\u0430 \u043D\u0430 \u0440\u044B\u043D\u043A\u0435",Ve(Ms(k,e)))+Ze("\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435",t?gl(i):Gx[n],t?r?"red":"green":"")+(t?Ze("\u0421\u0440\u0430\u0437\u0443 \u0432 \u0441\u043A\u0443\u043F\u043A\u0443",Ve(Nn(k,i)))+(r?Ze("\u0420\u0435\u043C\u043E\u043D\u0442",Ve(el(k,i))):""):$e("check "+s,At(Kf,18)+" \u041E\u0441\u043C\u043E\u0442\u0440 \xB7 "+Ve(Oh(e))+" \xB7 1 \u0447","secondary"))+(o===null?$e("haggle "+s,"\u0422\u043E\u0440\u0433\u043E\u0432\u0430\u0442\u044C\u0441\u044F \xB7 \u0441\u043A\u0438\u0434\u043A\u0430 8%","secondary"):"<p>"+(o?"\u041F\u0440\u043E\u0434\u0430\u0432\u0435\u0446 \u0441\u043E\u0433\u043B\u0430\u0441\u0438\u043B\u0441\u044F. \u0421\u043A\u0438\u0434\u043A\u0430 \u0443\u0447\u0442\u0435\u043D\u0430.":"\u041F\u0440\u043E\u0434\u0430\u0432\u0435\u0446 \u043E\u0442\u043A\u0430\u0437\u0430\u043B\u0441\u044F \u0443\u0441\u0442\u0443\u043F\u0438\u0442\u044C.")+"</p>")+vt("purchase "+s,"\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 "+Ve(a)))}function nu(i){let{i:e,id:t,bad:n,price:r}=i;Ut(kt[e][0],Nr(e)+Ze("\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435",gl(i),n?"red":"green")+Ze("\u0412\u043B\u043E\u0436\u0435\u043D\u043E",Ve(i.cost))+Ze("\u0411\u044B\u0441\u0442\u0440\u0430\u044F \u043F\u0440\u043E\u0434\u0430\u0436\u0430",Ve(Nn(k,i)))+Ze("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442",Un(Nn(k,i)-i.cost),bs(Nn(k,i)-i.cost))+(e>=4&&!n&&!r?$e("selectCar "+t,k.vehicle===t?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u043E\u0439 \u043C\u0430\u0448\u0438\u043D\u0435":"\u0417\u0430 \u0440\u0443\u043B\u044C \xB7 \u0434\u043E "+[72,101,133,115][e-4]+" \u043A\u043C/\u0447","secondary"):"")+(r?Ze("\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435",Ve(r))+$e("unlist "+t,"\u0421\u043D\u044F\u0442\u044C \u0441 \u043F\u0440\u043E\u0434\u0430\u0436\u0438","secondary"):(n?$e("repair "+t,"\u0420\u0435\u043C\u043E\u043D\u0442 \xB7 "+Ve(el(k,i))+" \xB7 2 \u0447 \xB7 12 \u26A1","secondary"):"")+vt("sell "+t,"\u041F\u0440\u043E\u0434\u0430\u0442\u044C \u0441\u0440\u0430\u0437\u0443 \u0437\u0430 "+Ve(Nn(k,i)))+"<p>\u0418\u043B\u0438 \u0436\u0434\u0438 \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044F \u0434\u043E \u0432\u0435\u0447\u0435\u0440\u0430. \u0426\u0435\u043D\u0430 \u0438 \u0432\u0435\u0440\u043E\u044F\u0442\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u043E\u0434\u0430\u0436\u0438</p>"+[0,1].map(s=>$e("list "+t+" "+s,Ve(Wx(i,s))+" \xB7 "+(s?"40%":"80%"),"secondary")).join("")))}var Wx=(i,e)=>Kt(Nn(k,i)*(e?1.27:1.12));function PM(i){let e=k.business[i],t=Ss(e||1),[n,,r,s,a]=zi[i];Ut(n,Nr(i+8)+"<p>"+a+"</p>"+Ze("\u0421\u0440\u0435\u0434\u043D\u044F\u044F \u0432\u044B\u0440\u0443\u0447\u043A\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F",Ve(r*t*Hi(k)[4]*(i===1&&k.story.zone===2?1.25:1)))+Ze("\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u044B\u0435 \u0440\u0430\u0441\u0445\u043E\u0434\u044B",Ve(s*t))+Ze("\u0420\u0430\u0437\u0431\u0440\u043E\u0441 \u0432\u044B\u0440\u0443\u0447\u043A\u0438","\xB125%")+(e<3?(e?Ze("\u041F\u0440\u0438\u0431\u044B\u043B\u044C \u043F\u043E\u0441\u043B\u0435 \u0443\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u0432 \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0434\u0435\u043D\u044C",Ve((r-s)*Ss(e+1))):"")+vt("invest "+i,(e?"\u0423\u043B\u0443\u0447\u0448\u0438\u0442\u044C":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C")+" \u0437\u0430 "+Ve(Yf(i,e))):"<p>\u041C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C</p>")+(e?$e("exitbiz "+i,"\u041F\u0440\u043E\u0434\u0430\u0442\u044C \u0437\u0430 "+Ve(Ra(i,e)),"secondary"):""))}function dl(i){if(i>k.cash)throw Error("\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 "+Ve(i-k.cash)+". \u041C\u043E\u0436\u043D\u043E \u0432\u0437\u044F\u0442\u044C \u0441\u043C\u0435\u043D\u0443 \u043D\u0430 \u0440\u0430\u0431\u043E\u0442\u0435.")}function qn(i){Fn.close(),Xn(),i&&ou(i)}function dn(i,e=0){Rt=i,Dr=e,qn(),Zt("#panel").scrollTop=0}function op(i,e,t){let n=k.lots.find(a=>a?.id===e),r=k.stock.find(a=>a.id===e),s=sr(k);switch(i){case"close":Fn.open?Fn.close():Yx();break;case"nav":dn(e);break;case"sub":Dr=e,Xn();break;case"profile":Ut("\u041F\u0440\u043E\u0444\u0438\u043B\u044C",`<label for="nickname">\u0418\u043C\u044F \u0438\u0433\u0440\u043E\u043A\u0430</label><input id="nickname" value="${Bx(k.name)}" maxlength="14">${Ze("\u0423\u0440\u043E\u0432\u0435\u043D\u044C",s)}${Ze("\u041E\u043F\u044B\u0442",k.xp+" / "+Qo(s+1)+" XP")}${ap((k.xp-Qo(s))/(Qo(s+1)-Qo(s)))}<p>\u0417\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u043D\u043E\u0432\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0448\u044C \u0435\u0433\u043E \u043D\u043E\u043C\u0435\u0440 \xD7 1 000 \u20BD. \u0421\u043C\u0435\u043D\u044B, \u0440\u0435\u043C\u043E\u043D\u0442 \u0438 \u043F\u0440\u043E\u0434\u0430\u0436\u0438 \u0434\u0430\u044E\u0442 \u043E\u043F\u044B\u0442.</p>${vt("name","\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")}`);break;case"name":k.name=Zt("#nickname").value.trim()||"\u041C\u0430\u043A\u0441",qn();break;case"settings":Ut("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",$e("profile",At(cl)+" \u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0438\u0433\u0440\u043E\u043A\u0430","secondary")+$e("help",At(il)+" \u041A\u0430\u043A \u0438\u0433\u0440\u0430\u0442\u044C","secondary")+$e("ledger",At(ll)+" \u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439","secondary")+"<p>"+(lp?"\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.":"\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u0420\u0430\u0437\u0440\u0435\u0448\u0438 \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.")+"</p>"+$e("reset","\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E","secondary red"));break;case"ledger":dn(5,2);break;case"help":Ut("\u041A\u0430\u043A \u0438\u0433\u0440\u0430\u0442\u044C","<p>\u041E\u0442\u043A\u0440\u043E\u0439 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0438 \u0440\u0435\u0448\u0438, \u043A\u043E\u043C\u0443 \u0432 \u0440\u0430\u0439\u043E\u043D\u0435 \u043C\u043E\u0436\u043D\u043E \u0434\u043E\u0432\u0435\u0440\u044F\u0442\u044C. \u0412\u044B\u0431\u0435\u0440\u0438 \u0446\u0435\u043B\u044C \u043D\u0430 \u043A\u0430\u0440\u0442\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u041F\u043E\u0435\u0445\u0430\u0442\u044C\xBB. \u0412 \u043F\u0443\u0442\u0438 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0441\u0446\u0435\u043D\u0443. \u041D\u0430\u0436\u043C\u0438 \xAB\u0417\u0430 \u0440\u0443\u043B\u044C\xBB \u0434\u043B\u044F \u0440\u0443\u0447\u043D\u043E\u0439 \u043F\u043E\u0435\u0437\u0434\u043A\u0438. WASD \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0442 \u043C\u0430\u0448\u0438\u043D\u043E\u0439, Shift \u0432 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0435 \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0434\u0440\u0438\u0444\u0442, \u043F\u0440\u043E\u0431\u0435\u043B \u0442\u043E\u0440\u043C\u043E\u0437\u0438\u0442, F \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u043C\u0430\u0448\u0438\u043D\u0443 \u0438 \u0432\u044B\u0441\u0430\u0436\u0438\u0432\u0430\u0435\u0442 \u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044F. \u041D\u0430 \u0441\u0442\u043E\u044F\u043D\u043A\u0435 \u043D\u0430\u0436\u043C\u0438 R \u0434\u043B\u044F \u0440\u0435\u043C\u043E\u043D\u0442\u0430. P \u043C\u0435\u043D\u044F\u0435\u0442 \u043F\u043E\u0433\u043E\u0434\u0443. \u0412\u044B\u0431\u0435\u0440\u0438 \xAB\u041F\u0435\u0448\u043A\u043E\u043C\xBB, \u0447\u0442\u043E\u0431\u044B \u0438\u0434\u0442\u0438 \u0437\u0430 \u0441\u0442\u0440\u0435\u043B\u043A\u043E\u0439 \u0441\u0430\u043C\u043E\u0441\u0442\u043E\u044F\u0442\u0435\u043B\u044C\u043D\u043E. \u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u043C\u0435\u0442\u043A\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 E. \u0427\u0442\u043E\u0431\u044B \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u0434\u0435\u043D\u044C, \u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0447\u0430\u0441\u044B.</p><p>\u0414\u043E 22:00 \u0443\u0441\u043F\u0435\u0439 \u0437\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u043D\u0430 \u0441\u043C\u0435\u043D\u0430\u0445, \u043F\u0435\u0440\u0435\u043F\u0440\u043E\u0434\u0430\u0442\u044C \u0442\u0435\u0445\u043D\u0438\u043A\u0443 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u0438\u0437\u043D\u0435\u0441. \u0427\u0430\u0441\u044B \u0438\u0434\u0443\u0442 \u043F\u0440\u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F\u0445. \u041E\u0441\u0442\u0430\u0432\u044C "+Ve(ys)+" \u043D\u0430 \u0436\u0438\u043B\u044C\u0451 \u0438 \u0435\u0434\u0443. \u0414\u043E\u043B\u0433 \u043C\u043E\u0436\u043D\u043E \u043E\u0442\u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C.</p><p>\u041A\u0443\u0440\u0441\u044B \u043C\u043E\u043D\u0435\u0442 \u0438 \u0446\u0435\u043D\u044B \u0442\u043E\u0432\u0430\u0440\u043E\u0432 \u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F. \u0412\u0435\u0447\u0435\u0440\u043E\u043C \u0431\u0438\u0437\u043D\u0435\u0441 \u043E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u0440\u0430\u0441\u0445\u043E\u0434\u044B, \u0430 \u043D\u0430 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u043F\u0440\u0438\u0445\u043E\u0434\u044F\u0442 \u043E\u0442\u043A\u043B\u0438\u043A\u0438.</p>"+vt("goal","\u041C\u043E\u0438 \u0446\u0435\u043B\u0438"));break;case"reset":Ut("\u041D\u043E\u0432\u0430\u044F \u0438\u0433\u0440\u0430","<p>\u0412\u0435\u0441\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u0431\u0443\u0434\u0435\u0442 \u0443\u0434\u0430\u043B\u0451\u043D.</p>"+vt("restart","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441")+$e("close","\u041E\u0442\u043C\u0435\u043D\u0430","secondary"));break;case"restart":k=kh(),qx(),lr=0,Yn=!0,Ua=null,dn(0);break;case"clock":Ut("\u0414\u0435\u043D\u044C "+k.day+" \xB7 "+au(k.hour),Ze("\u0414\u043E \u043A\u043E\u043D\u0446\u0430 \u0434\u043D\u044F",22-k.hour-(k.minute?1:0)+" \u0447 "+(60-k.minute)%60+" \u043C\u0438\u043D")+Ze("\u0416\u0438\u043B\u044C\u0451 \u0438 \u0435\u0434\u0430",Ve(ys))+$e("wait",At(rl)+" \u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0447\u0430\u0441","secondary")+vt("end","\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C"));break;case"energy":Ut("\u042D\u043D\u0435\u0440\u0433\u0438\u044F",Ze("\u0417\u0430\u043F\u0430\u0441 \u0441\u0438\u043B",k.energy+" / 100")+ap(k.energy/100)+"<p>\u0421\u043C\u0435\u043D\u0430 \u0438 \u0440\u0435\u043C\u043E\u043D\u0442 \u0437\u0430\u0431\u0438\u0440\u0430\u044E\u0442 \u0441\u0438\u043B\u044B. \u041F\u043E\u0441\u043B\u0435 \u0441\u043D\u0430 \u044D\u043D\u0435\u0440\u0433\u0438\u044F \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E.</p>"+$e("rest","\u041E\u0431\u0435\u0434 \xB7 +35 \u044D\u043D\u0435\u0440\u0433\u0438\u0438 \xB7 450 \u20BD \xB7 1 \u0447","secondary",k.energy>=100)+vt("end","\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C"));break;case"rest":dl(450),Si(k,1,0),k.energy=Math.min(100,k.energy+35),Bt(k,"\u041E\u0431\u0435\u0434",-450),qn("\u0421\u0438\u043B\u044B \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B");break;case"wait":Si(k,1,0),qn("\u041F\u0440\u043E\u0448\u0451\u043B \u043E\u0434\u0438\u043D \u0447\u0430\u0441");break;case"news":Ut("\u041D\u043E\u0432\u043E\u0441\u0442\u0438 \u0433\u043E\u0440\u043E\u0434\u0430","<h3>"+Hi(k)[0]+"</h3><p>"+Hi(k)[1]+". \u042D\u0444\u0444\u0435\u043A\u0442 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u0434\u043D\u044F.</p>"+Xx()+vt("nav "+[2,2,1,4,2,2,3,3,4][k.event],"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0440\u0430\u0437\u0434\u0435\u043B"));break;case"goal":Ut("\u041C\u043E\u0438 \u0446\u0435\u043B\u0438",TM()+"<p>\u041A\u0430\u043F\u0438\u0442\u0430\u043B \u2014 \u044D\u0442\u043E \u0434\u0435\u043D\u044C\u0433\u0438, \u043C\u043E\u043D\u0435\u0442\u044B, \u0442\u043E\u0432\u0430\u0440\u044B \u0438 \u0431\u0438\u0437\u043D\u0435\u0441 \u043F\u043E \u0446\u0435\u043D\u0435 \u0431\u044B\u0441\u0442\u0440\u043E\u0439 \u043F\u0440\u043E\u0434\u0430\u0436\u0438 \u0437\u0430 \u0432\u044B\u0447\u0435\u0442\u043E\u043C \u0430\u0432\u0430\u043D\u0441\u0430 \u043F\u043E \u043D\u0435\u0437\u0430\u043A\u0440\u044B\u0442\u043E\u043C\u0443 \u0437\u0430\u043A\u0430\u0437\u0443.</p>"+Lr.map(([a,o],l)=>Ze(a,Ve(o)+(k.goal>l?" \u2713":""),k.goal===l?"gold":"")).join("")+(Lr[k.goal]&&tl(k)>=Lr[k.goal][1]?vt("claim","\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043D\u0430\u0433\u0440\u0430\u0434\u0443"):vt("nav 5","\u041C\u043E\u0438 \u0430\u043A\u0442\u0438\u0432\u044B")));break;case"claim":Lr[k.goal]&&tl(k)>=Lr[k.goal][1]&&(Bt(k,"\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0437\u0430 \u0446\u0435\u043B\u044C",Lr[k.goal++][2]),Ir(k,100),qn("\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0430"));break;case"job":{let[a,,o,l,,c]=Xf[e];if(s<c)return;let f=Bh(k,e);Si(k,o,l),k.shifts[e]++,Bt(k,a,f),Ir(k,o*10),qn(a+" \xB7 "+Un(f)+" \xB7 +"+o*10+" XP");break}case"lot":rp(n);break;case"check":{if(n.checked)return;let a=Oh(n.i);dl(a),Si(k,1,0),Bt(k,"\u041E\u0441\u043C\u043E\u0442\u0440 \xB7 "+kt[n.i][0],-a),n.checked=!0,Xn(),rp(n);break}case"offer":{if(n.offer!==null)return;let a=(n.body&&n.risk===2?.2:0)+(n.bad&&n.checked?.22:0);n.offer=Math.random()<Math.min(.99,[.78,.41,.13][t]+a+Math.min(sr(k)*.02,.15)),n.offer&&(n.cost=Kt(n.cost*(1-[.04,.09,.16][t]))),qn();break}case"haggle":if(n.i>=4){GM(n);return}if(n.offer!==null)return;n.offer=Math.random()<Math.min(.8,.46+s*.035),n.offer&&(n.cost=Kt(n.cost*.92)),Xn(),rp(n);break;case"purchase":dl(n.cost),Bt(k,kt[n.i][0],-n.cost),k.stock.push(n),k.lots[n.i]=null,dn(2,2),nu(n);break;case"item":nu(r);break;case"repair":{if(!r.bad)return;let a=el(k,r);dl(a),Si(k,2,12),Bt(k,"\u0420\u0435\u043C\u043E\u043D\u0442",-a),r.cost+=a,r.bad=!1,r.fixed=!0,Ir(k,20),Xn(),nu(r);break}case"selectCar":k.vehicle=k.vehicle===e?null:e,Da();break;case"list":k.vehicle===e&&(k.vehicle=null),r.price=Wx(r,t),r.chance=t?.4:.8,qn("\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u043E \u0434\u043E \u0432\u0435\u0447\u0435\u0440\u0430");break;case"unlist":delete r.price,Xn(),nu(r);break;case"sell":k.vehicle===e&&(k.vehicle=null),Bt(k,"\u0421\u043A\u0443\u043F\u043A\u0430 \xB7 "+kt[r.i][0],Nn(k,r)),k.stock=k.stock.filter(a=>a!==r),Ir(k,18),qn("\u041F\u0440\u043E\u0434\u0430\u043D\u043E \xB7 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 "+Un(Nn(k,r)-r.cost));break;case"biz":PM(e);break;case"invest":{let a=k.business[e],o=Yf(e,a);if(a>=3)return;dl(o),Bt(k,zi[e][0],-o),k.business[e]++,Ir(k,50),qn(a?"\u0411\u0438\u0437\u043D\u0435\u0441 \u0443\u043B\u0443\u0447\u0448\u0435\u043D":"\u0411\u0438\u0437\u043D\u0435\u0441 \u043E\u0442\u043A\u0440\u044B\u0442");break}case"exitbiz":Ut("\u041F\u0440\u043E\u0434\u0430\u0436\u0430 \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u044F","<p>"+zi[e][0]+" \xB7 \u0435\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u044B\u0439 \u0434\u043E\u0445\u043E\u0434 \u043F\u0440\u0435\u043A\u0440\u0430\u0442\u0438\u0442\u0441\u044F.</p>"+vt("confirmbiz "+e,"\u041F\u0440\u043E\u0434\u0430\u0442\u044C \u0437\u0430 "+Ve(Ra(e,k.business[e])))+$e("close","\u041E\u0442\u043C\u0435\u043D\u0430","secondary"));break;case"confirmbiz":Bt(k,"\u041F\u0440\u043E\u0434\u0430\u0436\u0430 \xB7 "+zi[e][0],Ra(e,k.business[e])),k.business[e]=0,qn("\u0411\u0438\u0437\u043D\u0435\u0441 \u043F\u0440\u043E\u0434\u0430\u043D");break;case"coin":lr=e,dn(3);break;case"side":Yn=!!e,Xn();break;case"part":Zt("#amount").value=Yn?Math.max(0,Math.floor(k.cash*e/100)):e,fp();break;case"trade":{let a=Number(Zt("#amount").value);if(!Yn&&a>100)throw Error("\u041D\u0435\u043B\u044C\u0437\u044F \u043F\u0440\u043E\u0434\u0430\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 100%");Dx(k,lr,Yn,Yn?a:k.hold[lr]*(a/100)),qn("\u0421\u0434\u0435\u043B\u043A\u0430 \u0438\u0441\u043F\u043E\u043B\u043D\u0435\u043D\u0430 \xB7 "+Un(k.log[0][3]));break}case"end":Ut("\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C "+k.day+"?",Ze("\u0416\u0438\u043B\u044C\u0451 \u0438 \u043F\u0438\u0442\u0430\u043D\u0438\u0435","\u2212"+Ve(ys))+Ze("\u042D\u043D\u0435\u0440\u0433\u0438\u044F \u0443\u0442\u0440\u043E\u043C","100 / 100","green")+"<p>\u041E\u0431\u043D\u043E\u0432\u044F\u0442\u0441\u044F \u0446\u0435\u043D\u044B \u0438 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F. \u041F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u044F \u043F\u043E\u0434\u0432\u0435\u0434\u0443\u0442 \u0438\u0442\u043E\u0433\u0438 \u0434\u043D\u044F.</p>"+LM()+vt("sleep","\u0414\u043E \u0443\u0442\u0440\u0430")+$e("close","\u041E\u0441\u0442\u0430\u0442\u044C\u0441\u044F","secondary"));break;case"sleep":{k.place=5,Rt=7,Dr=0,fu=null;let a=IM();k.minute=0;let o=Nx(k);Xn(),Ut("\u0423\u0442\u0440\u043E \xB7 \u0434\u0435\u043D\u044C "+k.day,o.lines.map(([l,c])=>Ze(l,Un(c),bs(c))).join("")+Ze("\u0411\u0430\u043B\u0430\u043D\u0441 \u0437\u0430 \u0441\u0443\u0442\u043A\u0438",Un(o.delta),bs(o.delta))+a+"<p>"+Hi(k)[1]+"</p>"+vt("close","\u041D\u0430\u0447\u0430\u0442\u044C \u0434\u0435\u043D\u044C"));break}default:qM(i,e,t)}}document.addEventListener("click",i=>{let e=i.target.closest("[data-a]");if(ai&&e?.dataset.a!=="skip")return;if(!e){if(i.target===Fn&&i.clientX!==0){let s=Fn.getBoundingClientRect();(i.clientX<s.left||i.clientX>s.right||i.clientY<s.top||i.clientY>s.bottom)&&Fn.close()}return}let[t,n,r]=e.dataset.a.split(" ");try{op(t,+n,+r)}catch(s){Fn.open?Zt("#warning").textContent=s.message:ou(s.message)}});document.addEventListener("input",i=>{i.target.id==="amount"&&fp()});document.addEventListener("keydown",i=>{Cx()||Fn.open||(i.key==="Escape"?(i.preventDefault(),Yx()):i.code==="KeyE"&&Rt===7?dn(3):i.code==="KeyM"&&Rt!==11&&i.target.tagName!=="INPUT"&&Da())});var ml=[["\u0420\u043E\u043C\u0430","\u041C\u0435\u0445\u0430\u043D\u0438\u043A"],["\u041B\u0435\u0440\u0430","\u0412\u043B\u0430\u0434\u0435\u043B\u0438\u0446\u0430 \u043A\u043E\u0444\u0435\u0439\u043D\u0438"],["\u041D\u0438\u043A\u0438\u0442\u0430","\u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A"],["\u0412\u0438\u043A\u0442\u043E\u0440","\u0414\u0435\u0432\u0435\u043B\u043E\u043F\u0435\u0440"]],up=i=>`<span class="face" style="background-position:${i%2*100}% ${Math.floor(i/2)*100}%"></span>`;function qx(){k.place??=5,k.minute??=0,k.gear??=0,k.story??={chapter:0,trust:[0,0,0,0],active:null,history:[],zone:0}}function ws(){let i=k.story,e=i.chapter,t=i.trust[0]>0;return[[0,"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0442\u0443\u0440\u043D\u0438\u0440","\u0413\u0430\u0440\u0430\u0436\u0438 \u0445\u043E\u0442\u044F\u0442 \u0441\u043D\u0435\u0441\u0442\u0438. \u0423\u0441\u0442\u0440\u043E\u0438\u043C \u0442\u0443\u0440\u043D\u0438\u0440, \u0447\u0442\u043E\u0431\u044B \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u0438. \u041D\u0443\u0436\u043D\u0430 \u0440\u0430\u0431\u043E\u0447\u0430\u044F \u043A\u043E\u043D\u0441\u043E\u043B\u044C. \u0414\u0430\u043C \u0430\u0432\u0430\u043D\u0441, \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u0443 \u0432\u043E\u0440\u043E\u0442 \u0441\u0435\u0440\u0432\u0438\u0441\u0430. \u0415\u0441\u043B\u0438 \u0441\u043E\u0440\u0432\u0451\u0448\u044C, \u0432\u0435\u0440\u043D\u0451\u0448\u044C \u0430\u0432\u0430\u043D\u0441 \u0438 2 000 \u20BD \u0441\u0432\u0435\u0440\u0445\u0443.",2,1,12e3,43500],[1,"\u041F\u043E\u043A\u0430 \u0433\u043E\u0440\u044F\u0447\u043E",(t?"\u0420\u043E\u043C\u0430 \u0434\u0430\u043B \u0442\u0432\u043E\u0439 \u043D\u043E\u043C\u0435\u0440. \u041D\u0430 \u0442\u0443\u0440\u043D\u0438\u0440 \u043F\u0440\u0438\u0448\u043B\u0430 \u0442\u043E\u043B\u043F\u0430!":"\u0423 \u0420\u043E\u043C\u044B \u0441 \u0442\u0443\u0440\u043D\u0438\u0440\u043E\u043C \u043D\u0435 \u0432\u044B\u0448\u043B\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0435\u043C \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u0441\u043E\u0441\u0435\u0434\u0435\u0439 \u043D\u0430 \u043A\u043E\u0444\u0435?")+" \u0417\u0430\u0431\u0435\u0440\u0438 \u043A\u043E\u0440\u043E\u0431\u043A\u0438 \u0443 \u043C\u0435\u043D\u044F \u0432 \u043A\u043E\u0444\u0435\u0439\u043D\u0435 \u0438 \u043E\u0442\u0432\u0435\u0437\u0438 \u0432 \u0433\u0430\u0440\u0430\u0436\u0438 \u0437\u0430 45 \u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u043C\u0438\u043D\u0443\u0442. \u041E\u0442\u0441\u0447\u0451\u0442 \u043F\u043E\u0439\u0434\u0451\u0442 \u0441 \u043C\u043E\u043C\u0435\u043D\u0442\u0430 \u043F\u043E\u0433\u0440\u0443\u0437\u043A\u0438.",-1,1,0,t?9500:6500,2],[2,"\u041F\u0440\u044F\u043C\u0430\u044F \u0442\u0440\u0430\u043D\u0441\u043B\u044F\u0446\u0438\u044F","\u0425\u043E\u0447\u0443 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C, \u043A\u0430\u043A \u0436\u0438\u0432\u0451\u0442 \u0440\u0430\u0439\u043E\u043D. \u041D\u0430\u0439\u0434\u0438 \u0440\u0430\u0431\u043E\u0447\u0443\u044E \u043A\u0430\u043C\u0435\u0440\u0443. \u041E\u043F\u043B\u0430\u0447\u0443 \u0432 SOL \u043F\u043E \u043A\u0443\u0440\u0441\u0443 \u043D\u0430 \u043C\u043E\u043C\u0435\u043D\u0442 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430. \u041A \u0441\u0434\u0430\u0447\u0435 \u043A\u0443\u0440\u0441 \u043C\u043E\u0436\u0435\u0442 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C\u0441\u044F.",3,3,5e3,37600],[3,"\u0426\u0435\u043D\u0430 \u0443\u0447\u0430\u0441\u0442\u043A\u0430","\u0412\u044B\u043A\u0443\u043F\u0430\u044E \u0433\u0430\u0440\u0430\u0436\u0438 \u043F\u043E\u0434 \u043E\u0444\u0438\u0441\u044B. \u041F\u0435\u0440\u0435\u0434\u0430\u0448\u044C \u0434\u043E\u0433\u043E\u0432\u043E\u0440 \u043C\u043E\u0435\u043C\u0443 \u044E\u0440\u0438\u0441\u0442\u0443 \u2014 \u043F\u043E\u043B\u0443\u0447\u0438\u0448\u044C \u0430\u0433\u0435\u043D\u0442\u0441\u043A\u0438\u0435. \u0418\u043B\u0438 \u043E\u0442\u0432\u0435\u0437\u0438 \u0432 \u0441\u0435\u0440\u0432\u0438\u0441 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B \u0434\u043B\u044F \u043A\u043E\u043E\u043F\u0435\u0440\u0430\u0442\u0438\u0432\u0430. \u041D\u0430\u0437\u0430\u0434 \u043F\u0443\u0442\u0438 \u043D\u0435 \u0431\u0443\u0434\u0435\u0442.",-1,4,0,36e3]][e]||[e%3,"\u0421\u0440\u043E\u0447\u043D\u044B\u0439 \u0437\u0430\u043A\u0430\u0437",["\u041F\u0440\u0438\u0432\u0435\u0437\u0438 \u0438\u0441\u043F\u0440\u0430\u0432\u043D\u044B\u0439 \u0441\u043C\u0430\u0440\u0442\u0444\u043E\u043D \u0432 \u0441\u0435\u0440\u0432\u0438\u0441.","\u041D\u0443\u0436\u0435\u043D \u043D\u043E\u0443\u0442\u0431\u0443\u043A \u0434\u043B\u044F \u0431\u0443\u0445\u0433\u0430\u043B\u0442\u0435\u0440\u0438\u0438. \u0412\u0441\u0442\u0440\u0435\u0442\u0438\u043C\u0441\u044F \u0432 \u043A\u0430\u0444\u0435.","\u041A\u0443\u043F\u043B\u044E \u0440\u0430\u0431\u043E\u0447\u0443\u044E \u043A\u0430\u043C\u0435\u0440\u0443 \u0437\u0430 SOL."][e%3],[0,1,3][e%3],[1,2,3][e%3],5e3,Kt([28500,51e3,37e3][e%3]*(1+.025*Math.max(-3,Math.min(6,i.trust[e%3]))))]}var dp=i=>`<div class="person">${up(i)}<div><h3>${ml[i][0]}</h3><span>${ml[i][1]} \xB7 \u0434\u043E\u0432\u0435\u0440\u0438\u0435 ${k.story.trust[i]}</span></div></div>`;function Xx(){return["<p>\u0421\u0443\u0434\u044C\u0431\u0430 \u0433\u0430\u0440\u0430\u0436\u0435\u0439 \u0435\u0449\u0451 \u043D\u0435 \u0440\u0435\u0448\u0435\u043D\u0430. \u041E\u0442\u043A\u0440\u043E\u0439 \u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u043B\u0438\u044F\u0442\u044C \u043D\u0430 \u0440\u0430\u0439\u043E\u043D.</p>","<p>\u041A\u043E\u043E\u043F\u0435\u0440\u0430\u0442\u0438\u0432 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u043B \u0433\u0430\u0440\u0430\u0436\u0438. \u0420\u0435\u043C\u043E\u043D\u0442 \u043E\u0431\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0435\u0449\u0451 \u043D\u0430 30% \u0434\u0435\u0448\u0435\u0432\u043B\u0435.</p>","<p>\u041D\u0430 \u043C\u0435\u0441\u0442\u0435 \u0433\u0430\u0440\u0430\u0436\u0435\u0439 \u043E\u0442\u043A\u0440\u044B\u043B\u0438 \u043E\u0444\u0438\u0441\u044B. \u0412\u044B\u0440\u0443\u0447\u043A\u0430 \u043A\u043E\u0444\u0435\u0439\u043D\u0438 \u0432\u044B\u0440\u043E\u0441\u043B\u0430 \u043D\u0430 25%.</p>"][k.story.zone]}function sp(){let i=k.story,e=i.active,[t,n,r,s,a,o,l]=ws(),c=s>=0?kt[s][0]:"\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430",f=t===2?(e?.sol||(l-o)/ar(k,2)).toFixed(4)+" SOL":Ve(l-o),u=dp(t)+'<div class="bubble">'+r+"</div>"+Ze("\u0417\u0430\u043A\u0430\u0437",c)+Ze("\u0410\u0432\u0430\u043D\u0441",Ve(o))+Ze("\u041F\u0440\u0438 \u0441\u0434\u0430\u0447\u0435",f)+Ze("\u0421\u0440\u043E\u043A","\u0414\u043E \u043A\u043E\u043D\u0446\u0430 \u0434\u043D\u044F "+(e?e.due:k.day+1)),h=i.trust.slice(0,3).reduce((p,d)=>p+d,0)>=2;e?u+="<p>"+hp()+"</p>"+vt(pl()?"find":"city",pl()?"\u041D\u0430\u0439\u0442\u0438 \u0442\u043E\u0432\u0430\u0440":"\u0412 \u0433\u043E\u0440\u043E\u0434")+(s>=0?$e("nav 2","\u0418\u0441\u043A\u0430\u0442\u044C \u043D\u0430 \u0440\u044B\u043D\u043A\u0435","secondary"):""):(u+=vt("accept 0",t===3?"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043E\u0444\u0438\u0441\u044B \xB7 +36 000 \u20BD":"\u0412\u0437\u044F\u0442\u044C \u0437\u0430\u043A\u0430\u0437"),t===3?u+=$e("accept 1",h?"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0433\u0430\u0440\u0430\u0436\u0438 \xB7 +15 000 \u20BD":"\u041D\u0443\u0436\u043D\u043E \u0441\u0443\u043C\u043C\u0430\u0440\u043D\u043E\u0435 \u0434\u043E\u0432\u0435\u0440\u0438\u0435 2","secondary",!h):u+=$e("decline","\u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F \u043E\u0442 \u0437\u0430\u043A\u0430\u0437\u0430","link")),Ut(n,u+$e("contacts","\u0421\u0432\u043E\u0439 \u043A\u0440\u0443\u0433 \xB7 \u0441\u0432\u044F\u0437\u0438 \u0438 \u0440\u0435\u0448\u0435\u043D\u0438\u044F","secondary"))}function hp(){let i=k.story.active;return i?(i.item>=0?"\u0418\u0441\u043F\u0440\u0430\u0432\u043D\u044B\u0439 \u0442\u043E\u0432\u0430\u0440 \xB7 "+kt[i.item][0]+" \xB7 ":"")+(i.pickup!=null?"\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u0433\u0440\u0443\u0437 \xB7 ":"\u0414\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \xB7 ")+cr[i.pickup??i.dest][0]:"\u0422\u0435\u043B\u0435\u0444\u043E\u043D \xB7 "+ws()[1]}function LM(){let i=k.story.active;return i?'<p class="gold">'+hp()+" \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u0434\u043D\u044F "+i.due+(i.due<=k.day?"! \u041F\u0440\u0438 \u0441\u0440\u044B\u0432\u0435 \u0441\u043F\u0438\u0448\u0435\u0442\u0441\u044F "+Ve(i.pre+2e3):"")+"</p>":""}function cu(i){let e=k.story,t=e.active,[n,r]=ws();e.trust[n]=Math.max(-3,Math.min(6,e.trust[n]+(i?1:-1))),i?(t.sol?(k.hold[2]+=t.sol,Bt(k,"\u041E\u043F\u043B\u0430\u0442\u0430 \u0432 SOL")):Bt(k,r,t.pay),Ir(k,75),e.chapter===3&&(e.zone=t.dest===1?1:2)):t&&Bt(k,"\u0421\u0440\u044B\u0432 \xB7 "+r,-t.pre-2e3),e.history.unshift(r+" \xB7 "+(i?n===3?e.zone===1?"\u043A\u043E\u043E\u043F\u0435\u0440\u0430\u0442\u0438\u0432":"\u043E\u0444\u0438\u0441\u044B":"\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E":"\u043E\u0442\u043A\u0430\u0437")),e.active=null,e.chapter++,Ua=null,cp()}function IM(){return k.story.active?.due<=k.day?(cu(!1),'<p class="red">\u0417\u0430\u043A\u0430\u0437 \u0441\u043E\u0440\u0432\u0430\u043D. \u0410\u0432\u0430\u043D\u0441 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0451\u043D \u0441\u043E \u0448\u0442\u0440\u0430\u0444\u043E\u043C.</p>'):""}function pp(i){Ua=null,dn(i===1?10:0);let e=k.story.active;if(e&&i===(e.pickup??e.dest)){if(e.pickup!=null){e.pickup=null,e.started=mp(),e.timer=45,cp(),Da(1),ou("\u041A\u043E\u0440\u043E\u0431\u043A\u0438 \u0432 \u043C\u0430\u0448\u0438\u043D\u0435. \u0414\u043E \u0441\u0434\u0430\u0447\u0438 45 \u043C\u0438\u043D\u0443\u0442");return}let n;if(e.item>=0){if(n=k.stock.find(a=>a.i===e.item&&!a.bad&&!a.price),!n){Ut("\u041D\u0443\u0436\u0435\u043D \u0442\u043E\u0432\u0430\u0440","<p>\u0412\u043E\u0437\u044C\u043C\u0438 \u0441 \u0441\u043E\u0431\u043E\u0439 \u0438\u0441\u043F\u0440\u0430\u0432\u043D\u044B\u0439 \u0442\u043E\u0432\u0430\u0440 \u0431\u0435\u0437 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u043E \u043F\u0440\u043E\u0434\u0430\u0436\u0435 \xB7 "+kt[e.item][0]+".</p>"+vt("nav 2","\u041D\u0430 \u0440\u044B\u043D\u043E\u043A")+$e("stock","\u041C\u043E\u0438 \u0442\u043E\u0432\u0430\u0440\u044B","secondary"));return}k.stock=k.stock.filter(a=>a!==n)}let r=ws()[0],s=e.sol?e.sol.toFixed(4)+" SOL":Ve(e.pay);cu(!0),dn(i===1?10:0),Ut("\u0417\u0430\u043A\u0430\u0437 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D",dp(r)+Ze("\u041E\u043F\u043B\u0430\u0442\u0430","+"+s,"green")+Ze("\u041E\u043F\u044B\u0442","+75 XP","gold")+vt("messages","\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435")+$e("close","\u0417\u0430\u043A\u0440\u044B\u0442\u044C","secondary"));return}dn([2,10,4,3,4,7,1][i])}function Fx(i,e){let t=k.story;switch(i){case"phone":dn(8);break;case"messages":sp();break;case"stock":dn(2,2);break;case"contacts":Ut("\u0421\u0432\u043E\u0439 \u043A\u0440\u0443\u0433",ml.map((n,r)=>dp(r)).join("")+Xx()+t.history.slice(0,8).map(n=>"<p>"+n+"</p>").join("")+vt("messages","\u041A \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0435"));break;case"decline":Ut("\u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F?","<p>\u041A\u043E\u043D\u0442\u0430\u043A\u0442 \u043F\u043E\u0442\u0435\u0440\u044F\u0435\u0442 \u0435\u0434\u0438\u043D\u0438\u0446\u0443 \u0434\u043E\u0432\u0435\u0440\u0438\u044F. \u041F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0437\u0430\u043A\u0430\u0437.</p>"+vt("skip","\u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F")+$e("messages","\u041D\u0430\u0437\u0430\u0434","secondary"));break;case"skip":cu(!1),Xn(),sp();break;case"accept":{let[n,r,,s,a,o,l,c]=ws();if(t.active)return;Ua=null,t.active={item:s,dest:e?1:a,pre:o,pay:e?15e3:l-o,due:k.day+1,pickup:c,sol:n===2?(l-o)/ar(k,2):0},Bt(k,"\u0410\u0432\u0430\u043D\u0441 \xB7 "+r,o),Xn(),sp();break}}}var fu=null,Ua=null,ai=null,iu=24,cr=[["\u0420\u044B\u043D\u043E\u043A",21,36,Ia,"\u0422\u0435\u0445\u043D\u0438\u043A\u0430 \u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438"],["\u0413\u0430\u0440\u0430\u0436\u0438",72,27,tu,"\u0420\u0435\u043C\u043E\u043D\u0442 \u0438 \u0432\u044B\u0434\u0430\u0447\u0430 \u0437\u0430\u043A\u0430\u0437\u043E\u0432"],["\u041A\u043E\u0444\u0435\u0439\u043D\u044F",44,49,Gh,"\u0417\u0430\u043A\u0430\u0437\u044B \u041B\u0435\u0440\u044B \u0438 \u0431\u0438\u0437\u043D\u0435\u0441"],["\u0411\u0438\u0440\u0436\u0430",44,17,La,"\u041A\u0440\u0438\u043F\u0442\u043E\u0432\u0430\u043B\u044E\u0442\u044B"],["\u041E\u0444\u0438\u0441\u044B",77,65,nl,"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0431\u0438\u0437\u043D\u0435\u0441\u043E\u043C"],["\u0414\u043E\u043C",18,73,or,"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u0438 \u043E\u0442\u0434\u044B\u0445"],["\u0421\u043A\u043B\u0430\u0434",49,80,np,"\u041F\u043E\u0434\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u0438 \u043E\u043F\u044B\u0442"]],mp=()=>k.day*1440+k.hour*60+k.minute,hl=()=>k.story.active?.pickup??k.story.active?.dest,pl=()=>k.story.active?.item>=0&&!k.stock.some(i=>i.i===k.story.active.item&&!i.bad&&!i.price),Na=()=>k.stock.find(i=>i.id===k.vehicle),Pt=(i,e,t,n="")=>$e(i,At(e,21)+"<span>"+t+"</span>",n).replace("<button ",'<button aria-label="'+Bx(String(t))+'" '),DM='<span class="wordmark">\u0414\u0415\u041B\u0415\u0426<svg viewBox="0 0 42 32"><path d="M1 30V19h10v11zm14 0V10h10v20zm14 0V1h10v29z" fill="#ffbf1b"/></svg></span>',NM=()=>`<div class="status glass">${Pt("nav 5",fl,Ve(k.cash))}${Pt("energy",ul,k.energy)}${Pt("clock",k.hour>=19?al:Qh,"\u0414\u0435\u043D\u044C "+k.day+"\u3000"+au(k.hour))}</div>`;function UM(){let i=k.story.active,[e,t,n,r,s,a,o]=ws(),l=k.stock.some(f=>f.i===i?.item),c=i?pl()?(l?"\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0442\u043E\u0432\u0430\u0440 \xB7 ":"\u041D\u0443\u0436\u0435\u043D \u0442\u043E\u0432\u0430\u0440 \xB7 ")+kt[i.item][0]:hp().replace("\u0418\u0441\u043F\u0440\u0430\u0432\u043D\u044B\u0439 \u0442\u043E\u0432\u0430\u0440 \xB7 ",""):["\u0420\u043E\u043C\u0435 \u043D\u0443\u0436\u043D\u0430 \u043A\u043E\u043D\u0441\u043E\u043B\u044C \u0434\u043B\u044F \u0442\u0443\u0440\u043D\u0438\u0440\u0430","\u0414\u043E\u0441\u0442\u0430\u0432\u044C \u043A\u043E\u0440\u043E\u0431\u043A\u0438 \u0438\u0437 \u043A\u043E\u0444\u0435\u0439\u043D\u0438","\u041D\u0430\u0439\u0434\u0438 \u043A\u0430\u043C\u0435\u0440\u0443 \u0434\u043B\u044F \u0441\u0442\u0440\u0438\u043C\u0430","\u0420\u0435\u0448\u0438 \u0441\u0443\u0434\u044C\u0431\u0443 \u0433\u0430\u0440\u0430\u0436\u0435\u0439"][k.story.chapter]||"\u0417\u0430\u043A\u0430\u0437 \xB7 "+kt[r][0];return`<aside class="mission glass"><button data-a="messages" class="who">${up(e)}<div><small>${ml[e].join(" \u2022 ")}</small><h2>${t}</h2></div></button><div class="taskline">${c}</div><div class="line"><strong class="green">+${i?.sol?i.sol.toFixed(3)+" SOL":Ve(i?i.pay:o-a)}</strong>${vt(i?pl()?"find":"city":"messages",i?pl()?l?"\u041A \u0442\u043E\u0432\u0430\u0440\u0443":"\u0420\u044B\u043D\u043E\u043A":At(sl,18)+"\u041C\u0430\u0440\u0448\u0440\u0443\u0442":"\u041A \u0437\u0430\u043A\u0430\u0437\u0443")}</div></aside>`}var FM=()=>`<div class="launcher">${Pt("city",ol,"\u0412 \u0433\u043E\u0440\u043E\u0434","cta")}${Pt("drive",$f,"\u0417\u0430 \u0440\u0443\u043B\u044C","glass")}${Pt("walk",Zf,"\u0413\u0443\u043B\u044F\u0442\u044C","glass")}${$e("phone",At(Qf,22)+" \u0422\u0435\u043B\u0435\u0444\u043E\u043D"+(k.story.active?"":'<span class="badge">1</span>'),"glass")}</div>`;function OM(){return`<div class="apartment">
 ${Pt("nav 3",Yh,"\u0417\u0430 \u043D\u043E\u0443\u0442\u0431\u0443\u043A","spot laptop glass")}
 ${Pt("wardrobe",Zh,"\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431","spot clothes glass")}
 ${Pt("end",al,"\u041E\u0442\u0434\u043E\u0445\u043D\u0443\u0442\u044C","spot couch glass")}
 </div><div class="rent glass">${At(or)} \u0416\u0438\u043B\u044C\u0451 \u0438 \u0435\u0434\u0430 \xB7 ${Ve(ys)} \u0432 \u0434\u0435\u043D\u044C</div>`}function BM(){let[i,e]=ws(),t=[["\u0411\u0430\u043D\u043A",Wh,"nav 5","#ffbd27"],["\u041C\u0430\u0440\u043A\u0435\u0442",Ia,"nav 2","#b66ceb"],["\u0411\u0438\u0440\u0436\u0430",ep,"nav 3","#2ad279"],["\u0427\u0430\u0442\u044B",Jf,"messages","#278aff"],["\u041A\u0430\u0440\u0442\u0430",sl,"city","#3bc48c"],["\u0411\u0438\u0437\u043D\u0435\u0441",Pa,"nav 4","#c77e3b"],["\u0413\u0430\u0440\u0430\u0436",$f,"stock","#7494be"],["\u041D\u043E\u0432\u043E\u0441\u0442\u0438",$h,"news","#b3beda"],["\u0421\u0432\u044F\u0437\u0438",tp,"contacts","#9e5bec"]];return`<div class="handset"><div class="osbar">${au(k.hour)}<i></i>${At(Jh,16)} ${At(zh,19)}</div>
 <button class="phonecash" data-a="nav 5">${At(fl,33)}<div>\u0411\u0430\u043B\u0430\u043D\u0441<strong>${Ve(k.cash)}</strong></div></button>
 <div class="apps">${t.map(([n,r,s,a])=>$e(s,`<i style="--app:${a}">${At(r,33)}</i>${n}`)).join("")}</div>
 ${$e("messages",up(i)+"<div><b>"+ml[i][0]+"</b><br>"+e+"</div>"+At(Hh,17),"notification")}
 ${$e("close","<span></span>","gesture")}</div>${$e("close","Esc\u3000\u0423\u0431\u0440\u0430\u0442\u044C","dismiss glass")}`}function kM(){let i=k.lots.find(o=>o?.id===fu);if(!i)return"";let{i:e,cost:t,checked:n,bad:r,id:s,offer:a}=i;return`<div class="carScene car${e}"></div><div class="inspection">
 ${Pt("info 0",Kf,n?r?kt[e][2]:"\u041C\u043E\u0442\u043E\u0440 \u0438\u0441\u043F\u0440\u0430\u0432\u0435\u043D":"\u041F\u043E\u0434 \u043A\u0430\u043F\u043E\u0442\u043E\u043C","spot engine glass")}
 ${Pt("info 1",jf,i.body?i.risk===2?"\u041A\u0440\u044B\u043B\u043E \u043F\u0435\u0440\u0435\u043A\u0440\u0430\u0448\u0435\u043D\u043E":"\u041A\u0443\u0437\u043E\u0432 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D":"\u041E\u0441\u043C\u043E\u0442\u0440 \u043A\u0443\u0437\u043E\u0432\u0430","spot fender glass")}</div>
 <div class="dealbox glass"><small>${kt[e][0]} \xB7 \u0426\u0435\u043D\u0430 \u043F\u0440\u043E\u0434\u0430\u0432\u0446\u0430</small><h1>${Ve(t)}</h1>
 <div class="quote">${a===null?"\xAB\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438, \u043F\u043E\u0442\u043E\u043C \u043E\u0431\u0441\u0443\u0434\u0438\u043C \u0446\u0435\u043D\u0443.\xBB":a?"\xAB\u041B\u0430\u0434\u043D\u043E, \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u043B\u0438\u0441\u044C!\xBB":"\xAB\u0414\u0435\u0448\u0435\u0432\u043B\u0435 \u043D\u0435 \u043E\u0442\u0434\u0430\u043C.\xBB"}</div>
 ${Ze("\u0420\u044B\u043D\u043E\u043A",Ve(Ms(k,e)))}${n?Ze("\u0421\u043A\u0443\u043F\u043A\u0430",Ve(Nn(k,i))):""}
 <div class="line">${a===null?vt("haggle "+s,"\u0422\u043E\u0440\u0433\u043E\u0432\u0430\u0442\u044C\u0441\u044F"):""}${$e("purchase "+s,"\u041A\u0443\u043F\u0438\u0442\u044C",a===null?"secondary":"cta")}</div>
 ${$e("close","\u0423\u0439\u0442\u0438","link")}</div>
 ${Pt(n?"info 0":"check "+s,jf,n?"\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043E\u0441\u043C\u043E\u0442\u0440\u0430":"\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430 \xB7 2 500 \u20BD","diagnostic glass")}`}function Xn(){let i=k.story.active;i?.started&&mp()-i.started>45&&(cu(!1),ou("\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043F\u0440\u043E\u0441\u0440\u043E\u0447\u0435\u043D\u0430. \u0417\u0430\u043A\u0430\u0437 \u0441\u043E\u0440\u0432\u0430\u043D"));let e=["yard","work","store","exchange","business","assets","gps","room","telephone","deal","garage","journey"][Rt];Zt("#game").dataset.screen=e;let t=Rt>=1&&Rt<=5,n=t?"\u041C\u043E\u0441\u043A\u0432\u0430, \u0427\u0435\u0440\u0442\u0430\u043D\u043E\u0432\u043E":{6:"\u041A\u0430\u0440\u0442\u0430 \u0440\u0430\u0439\u043E\u043D\u0430",7:"\u041C\u043E\u044F \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430",9:"\u041E\u0441\u043C\u043E\u0442\u0440 \u0430\u0432\u0442\u043E",10:"\u0413\u0430\u0440\u0430\u0436\u0438",11:"\u0427\u0435\u0440\u0442\u0430\u043D\u043E\u0432\u043E"}[Rt]||"\u041C\u043E\u0441\u043A\u0432\u0430, "+(k.place===5?"\u0427\u0435\u0440\u0442\u0430\u043D\u043E\u0432\u043E":cr[k.place][0]);Zt("#top").innerHTML=`<div class="identity">${$e("nav 0",DM)}${Pt("city",sl,n,"loc")}</div>${Rt!==8?NM():""}${Rt===0?$e("settings",At(Kh,22),"square glass"):Rt!==11?zx:""}`,Zt("#world").style.setProperty("--night",k.hour>=19?".35":"0");let r=Zt("#home"),s=Zt("#panel");r.hidden=t,s.hidden=!t,r.innerHTML=t?"":Rt===6?zM():Rt===7?OM():Rt===8?BM():Rt===9?kM():Rt===11?VM():UM()+FM(),s.innerHTML=t?`<div class="content"><div class="pagehead"><h1>${["","\u0420\u0430\u0431\u043E\u0442\u0430","\u041F\u0435\u0440\u0435\u043A\u0443\u043F","\u041A\u0440\u0438\u043F\u0442\u043E\u0431\u0438\u0440\u0436\u0430","\u0411\u0438\u0437\u043D\u0435\u0441","\u041C\u043E\u0438 \u0430\u043A\u0442\u0438\u0432\u044B"][Rt]}</h1>${Rt===3?$e("ledger",At(ll)+" \u0418\u0441\u0442\u043E\u0440\u0438\u044F"):""}</div>${[null,AM,EM,YM,CM,RM][Rt]()}</div>`:"";let a=Zt("#dock");a.hidden=[6,8,9,11].includes(Rt),a.innerHTML=t?`<nav>${wM.map((o,l)=>Pt("nav "+l,[or,Pa,Ia,La,nl,fl][l],o,l===Rt?"active":"")).join("")}${Pt("end",al,"\u0421\u043F\u0430\u0442\u044C")}</nav>`:`<div class="shortcut glass">${Rt===7?Pt("nav 0",or,"\u0412\u043E \u0434\u0432\u043E\u0440")+Pt("city",Xh,"\u041A\u0430\u0440\u0442\u0430")+Pt("phone",Qf,"\u0422\u0435\u043B\u0435\u0444\u043E\u043D"):Rt===10?Pt("stock",tu,"\u0420\u0435\u043C\u043E\u043D\u0442")+Pt("nav 0",or,"\u0412\u043E \u0434\u0432\u043E\u0440")+Pt("messages",Jf,"\u0417\u0430\u043A\u0430\u0437\u044B"):Pt("nav 2",Ia,"\u0420\u044B\u043D\u043E\u043A")+Pt("nav 3",La,"\u0411\u0438\u0440\u0436\u0430")+Pt("nav 4",Pa,"\u0411\u0438\u0437\u043D\u0435\u0441")}</div>`,Rt===0&&r.insertAdjacentHTML("beforeend",`<div class="rail">${Pt(k.place===5?"nav 7":"route 5",or,"\u0414\u043E\u043C","glass")+Pt("nav 1",Pa,"\u0420\u0430\u0431\u043E\u0442\u0430","glass")+Pt("goal",eu,"\u0426\u0435\u043B\u0438","glass")+Pt("inspect",cl,"\u041C\u0430\u043A\u0441","glass")}</div>`),Rt===3&&fp(),cp()}function Yx(){if(Rt===11){su();return}if(Rt===9){dn(2,1);return}dn(0)}function zM(){let i=cr[k.place],e=Ua??hl()??(k.place===5?0:5),[t,n,r,s,a]=cr[e],{minutes:o,km:l,price:c,walk:f}=ru(e),u=uu(k.place,e).path,h=k.story.active?.started?45-mp()+k.story.active.started:null;return`<div class="mapArea">
 <svg class="routePath" viewBox="0 0 620 349" preserveAspectRatio="none">${e!==k.place?`<path d="${u}" stroke="#161923" stroke-width="10"/><path d="${u}" stroke="#ffca30" stroke-width="5"/>`:""}</svg>
 ${cr.map(([p,d,v,g],m)=>`<button data-a="route ${m}" style="left:${si[m][0]*100/620}%;top:${si[m][1]*100/349}%" class="pin ${e===m?"chosen":""} ${hl()===m?"objectivePin":""}"><i>${At(g,22)}</i><b>${p}</b>${k.place===m?"<small>\u0412\u044B \u0437\u0434\u0435\u0441\u044C</small>":""}</button>`).join("")}</div>
 <div class="routecard glass">
 <small>${e===hl()?"\u0426\u0415\u041B\u042C \u0417\u0410\u041A\u0410\u0417\u0410":"\u041C\u041E\u0421\u041A\u0412\u0410 \u2022 \u0427\u0415\u0420\u0422\u0410\u041D\u041E\u0412\u041E"}</small><h2>${t}</h2><p>${a}</p>
 ${h!=null?'<b class="gold">\u0414\u043E \u0441\u0434\u0430\u0447\u0438 \xB7 '+h+" \u043C\u0438\u043D</b>":""}
 ${e!==k.place?Ze(f?"\u041F\u0435\u0448\u043A\u043E\u043C":Na()?kt[Na().i][0]:"\u0421\u0435\u0440\u0435\u0431\u0440\u0438\u0441\u0442\u043E\u0435 \u043A\u0443\u043F\u0435",l.toFixed(1)+" \u043A\u043C")+Ze("\u0412\u0440\u0435\u043C\u044F \u0432 \u043F\u0443\u0442\u0438",o+" \u043C\u0438\u043D")+Ze("\u0422\u043E\u043F\u043B\u0438\u0432\u043E",Ve(c)):""}
 <div class="travelChoices">${vt("travel "+e,At(ol,19)+(k.place===e?"\u041E\u0442\u043A\u0440\u044B\u0442\u044C":f?"\u041F\u0435\u0440\u0435\u0439\u0442\u0438":"\u041F\u043E\u0435\u0445\u0430\u0442\u044C"))}
 ${e===k.place?"":$e("drive "+e,"\u0417\u0430 \u0440\u0443\u043B\u044C","secondary")+$e("walk "+e,At(Zf,18)+"<span>\u041F\u0435\u0448\u043A\u043E\u043C<em>"+Math.ceil(l*10)+" \u043C\u0438\u043D</em></span>","secondary")}</div>
 </div>`}var si=[[52,129],[379,101],[267,197],[281,73],[389,183],[92,270],[241,296],[140,177],[195,201],[252,231],[242,135],[288,125],[379,137],[290,192],[350,182],[262,248],[321,300],[186,78],[240,56],[186,274],[288,153],[362,102],[305,67]],HM=[[0,7],[0,17],[17,18],[18,3],[3,22],[22,11],[11,10],[11,21],[21,1],[1,12],[12,4],[12,20],[20,11],[20,13],[13,2],[13,14],[14,4],[2,9],[9,15],[15,6],[9,8],[8,7],[7,5],[5,19],[19,6],[15,16],[8,10],[7,17]];function uu(i,e){let t=si.map(()=>1/0),n=[],r=new Set;t[i]=0;for(let a=0;a<si.length;a++){let o=-1;for(let l=0;l<si.length;l++)!r.has(l)&&(o<0||t[l]<t[o])&&(o=l);if(o===e)break;r.add(o);for(let[l,c]of HM){let f=l===o?c:c===o?l:null;if(f==null)continue;let u=t[o]+Math.hypot(si[o][0]-si[f][0],si[o][1]-si[f][1]);u<t[f]&&(n[f]=o,t[f]=u)}}let s=[e];for(;s[0]!==i;)s.unshift(n[s[0]]);return{path:"M"+s.map(a=>si[a].join(" ")).join(" L"),km:t[e]*.017}}function GM(i){let e=(i.body&&i.risk===2?.2:0)+(i.bad&&i.checked?.22:0),t=[.04,.09,.16];Ut("\u0422\u043E\u0440\u0433 \u0441 \u043F\u0440\u043E\u0434\u0430\u0432\u0446\u043E\u043C",Ze("\u0417\u0430\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u0442",Ve(i.cost))+Ze("\u0426\u0435\u043D\u0430 \u043D\u0430 \u0440\u044B\u043D\u043A\u0435",Ve(Ms(k,i.i)))+"<p>\u041F\u0440\u043E\u0434\u0430\u0432\u0435\u0446 \u0432\u044B\u0441\u043B\u0443\u0448\u0430\u0435\u0442 \u043E\u0434\u043D\u043E \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435. \u041D\u0430\u0439\u0434\u0435\u043D\u043D\u044B\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043F\u043E\u0432\u044B\u0448\u0430\u044E\u0442 \u0448\u0430\u043D\u0441\u044B \u043D\u0430 \u0441\u043A\u0438\u0434\u043A\u0443.</p>"+t.map((n,r)=>{let s=Math.min(.99,[.78,.41,.13][r]+e+Math.min(sr(k)*.02,.15));return $e("offer "+i.id+" "+r,Ve(i.cost*(1-n))+" \xB7 \u0448\u0430\u043D\u0441 "+Kt(100*s)+"%","secondary")}).join(""))}function ru(i){let{km:e}=uu(k.place,i),t=Kt(e*[0,0,0,0,9,13,14,20][Na()?.i]||e*12),n=k.cash<t&&i!==k.place;return{km:e,minutes:Math.ceil(e*(n?10:[0,0,0,0,2.7,2.1,1.8,2.2][Na()?.i]||2.4)),price:n?0:t,walk:n}}function Da(i){Ua=i??hl()??(k.place===5?0:5),dn(6)}function VM(){return`<canvas id="film"></canvas><div class="radar"><svg viewBox="0 0 620 349" preserveAspectRatio="none"><path id="trace" d="${uu(k.place,ai.n).path}" fill="none" stroke="#ffca30" stroke-width="12" stroke-linejoin="round"/><circle cx="${si[ai.n][0]}" cy="${si[ai.n][1]}" r="14" fill="#ffca30"/><circle id="now" r="15" fill="white" stroke="#151820" stroke-width="5"/></svg></div><div class="routeLabel glass">${At(ol,28)}<div><strong id="remaining"></strong><br>${cr[ai.n][0]}</div></div>
 <div class="dial"><b id="kph">0</b>\u043A\u043C/\u0447</div>
 <div class="travelFoot">${$e("skip",At(jh,17)+" \u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","glass")}<div class="journeybar"><div></div></div></div>`}function WM(i){if(k.place===i){pp(i);return}let{minutes:e,km:t,price:n,walk:r}=ru(i),s=k.minute+e;if(k.hour*60+s>1320){Ut("\u041F\u043E\u0437\u0434\u043D\u0438\u0439 \u0432\u044B\u0435\u0437\u0434","<p>\u0414\u043E 22:00 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u0442 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043D\u0430 \u043F\u043E\u0435\u0437\u0434\u043A\u0443. \u0423\u0442\u0440\u043E\u043C \u043D\u0430\u0447\u043D\u0451\u0448\u044C \u0434\u0435\u043D\u044C \u0434\u043E\u043C\u0430.</p>"+vt("end","\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C"));return}if(ai={n:i,minutes:e,km:t,price:n,walk:r},r||matchMedia("(prefers-reduced-motion: reduce)").matches){su();return}dn(11),ai.stop=wx(Zt("#film"),(a,o)=>{let l=Zt("#trace"),c=l.getPointAtLength(a*l.getTotalLength());Zt("#now").setAttribute("cx",c.x),Zt("#now").setAttribute("cy",c.y),Zt("#remaining").textContent=Kt(t*1e3*(1-a))+" \u043C",Zt("#kph").textContent=String(o).padStart(3,"0"),Zt(".journeybar div").style.width=a*100+"%"},su,Na()?.i)}function su(){if(!ai)return;let{n:i,minutes:e,price:t,walk:n}=ai;ai.stop?.(),ai=null;let r=k.minute+e;k.minute=r%60,Si(k,Math.floor(r/60),0),k.place=i,Bt(k,(n?"\u041F\u0435\u0448\u043A\u043E\u043C":"\u041F\u043E\u0435\u0437\u0434\u043A\u0430")+" \xB7 "+cr[i][0],-t),pp(i)}function qM(i,e,t){switch(i){case"find":k.stock.some(n=>n.i===k.story.active.item)?dn(2,2):dn(2);break;case"inspect":case"walk":case"drive":{Fn.close();let n=Number.isInteger(e)?e:hl();Rx({drive:i==="drive",preview:i==="inspect",target:n,day:k.day,hour:k.hour,zone:k.story.zone,vehicle:Na()?.i,place:k.place,map:()=>Da(n),arrive:(r,s)=>{if(k.place!==r&&s&&!ru(r).walk){let{minutes:a,price:o}=ru(r),l=k.minute+a;if(k.hour*60+l>1320){Ut("\u041F\u043E\u0437\u0434\u043D\u0438\u0439 \u0432\u044B\u0435\u0437\u0434","<p>\u0414\u043E 22:00 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u0442 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043D\u0430 \u043F\u043E\u0435\u0437\u0434\u043A\u0443.</p>"+vt("end","\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C"));return}k.minute=l%60,Si(k,Math.floor(l/60),0),Bt(k,"\u0417\u0430 \u0440\u0443\u043B\u0451\u043C \xB7 "+cr[r][0],-o)}else if(k.place!==r){let a=Math.ceil(uu(k.place,r).km*10),o=k.minute+a;if(k.hour*60+o>1320){Ut("\u041F\u043E\u0437\u0434\u043D\u044F\u044F \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0430","<p>\u0414\u043E 22:00 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u0442 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0434\u043E\u0439\u0442\u0438 \u0434\u043E \u0446\u0435\u043B\u0438.</p>"+vt("end","\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C"));return}k.minute=o%60,Si(k,Math.floor(o/60),0),Bt(k,"\u041F\u0435\u0448\u043A\u043E\u043C \xB7 "+cr[r][0],0)}k.place=r,pp(r)}});break}case"city":Da();break;case"route":Da(e);break;case"skip":ai?su():Fx("skip",e);break;case"travel":WM(e);break;case"wardrobe":Ut("\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431",vt("inspect","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430")+[[0,"\u0427\u0451\u0440\u043D\u0430\u044F \u0444\u0443\u0442\u0431\u043E\u043B\u043A\u0430","\u041F\u043E\u0432\u0441\u0435\u0434\u043D\u0435\u0432\u043D\u0430\u044F \u043E\u0434\u0435\u0436\u0434\u0430"],[1,"\u0420\u0430\u0431\u043E\u0447\u0438\u0435 \u043A\u0440\u043E\u0441\u0441\u043E\u0432\u043A\u0438","+5% \u0437\u0430 \u0441\u043C\u0435\u043D\u0443"],[2,"\u041F\u0435\u0440\u0447\u0430\u0442\u043A\u0438 \u043C\u0430\u0441\u0442\u0435\u0440\u0430","\u221210% \u043A \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u0440\u0435\u043C\u043E\u043D\u0442\u0430"]].map(([n,r,s])=>$e("wear "+n,(n===k.gear?"\u2713 ":"")+r+" \xB7 "+s,"secondary")).join(""));break;case"wear":k.gear=e,qn("\u042D\u043A\u0438\u043F\u0438\u0440\u043E\u0432\u043A\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u0430");break;case"info":{let n=k.lots.find(r=>r?.id===fu);e?(n.body=!0,Xn(),Ut("\u041A\u0443\u0437\u043E\u0432","<p>"+(n.risk===2?"\u041D\u0430 \u043A\u0440\u044B\u043B\u0435 \u0441\u043B\u0435\u0434\u044B \u043F\u0435\u0440\u0435\u043A\u0440\u0430\u0441\u043A\u0438. \u0415\u0441\u0442\u044C \u043F\u043E\u0432\u043E\u0434 \u0434\u043B\u044F \u0442\u043E\u0440\u0433\u0430.":"\u0422\u043E\u043B\u0449\u0438\u043D\u0430 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F \u0440\u043E\u0432\u043D\u0430\u044F. \u0421\u043B\u0435\u0434\u043E\u0432 \u0440\u0435\u043C\u043E\u043D\u0442\u0430 \u043D\u0435\u0442.")+"</p>"+vt("close","\u041F\u043E\u043D\u044F\u0442\u043D\u043E"))):Ut("\u041F\u043E\u0434 \u043A\u0430\u043F\u043E\u0442\u043E\u043C",n.checked?Ze("\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435",gl(n))+(n.bad?Ze("\u0420\u0435\u043C\u043E\u043D\u0442",Ve(el(k,n))):"")+vt("close","\u041F\u043E\u043D\u044F\u0442\u043D\u043E"):"<p>\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430 \u0437\u0430\u043D\u0438\u043C\u0430\u0435\u0442 \u043E\u0434\u0438\u043D \u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u0447\u0430\u0441. \u041C\u0430\u0441\u0442\u0435\u0440 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442 \u0430\u0433\u0440\u0435\u0433\u0430\u0442\u044B \u0438 \u043D\u0430\u0437\u043E\u0432\u0451\u0442 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0440\u0435\u043C\u043E\u043D\u0442\u0430.</p>"+vt("check "+n.id,"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0437\u0430 2 500 \u20BD"));break}case"range":iu=e,Xn();break;default:Fx(i,e)}}function XM(i){let e=k.prices[i].slice(-iu-1),t=Math.min(...e),n=Math.max(...e),r=630/(e.length-1),s=a=>155-135*(a-t)/(n-t||1);return`<svg class="candles" preserveAspectRatio="none" viewBox="0 0 640 200">${e.slice(1).map((a,o)=>{let l=s(a),c=s(e[o]),f=a>=e[o],u=5+r*(o+.5),h=Math.abs(l-c);return`<g fill="${f?"#50e5ac":"#ff716c"}"><rect x="${u-1}" y="${Math.min(l,c)-5}" width="2" height="${h+10}"/><rect x="${u-r*.31}" y="${Math.min(l,c)}" width="${r*.62}" height="${Math.max(h,2)}"/><rect opacity=".33" x="${u-r*.36}" y="${195-h*.25-6}" height="${h*.25+6}" width="${r*.72}"/></g>`}).join("")}<path stroke="#59e5ac" stroke-dasharray="4 5" d="M0 ${s(e.at(-1))}H640"/></svg>`}function YM(){let i=lr,e=zi.map(([,n,r,s],a)=>Kt(Ss(k.business[a])*(Hi(k)[4]*r*(k.story.zone===2&&a===1?1.25:1)-s))),t=100*(ar(k,i)/k.prices[i].at(-iu-1)-1);return`<div class="exchange terminal"><div class="box">
 <div class="tabs">${yi.map(([n],r)=>$e("coin "+r,Hx(r)+n,r===i?"selected":"")).join("")}</div>
 <div class="line"><h2>${Ve(ar(k,i))}</h2><b class="${bs(t)}">${t>0?"+":""}${t.toFixed(2)}%</b>
 <div class="parts">${[6,12,24].map(n=>$e("range "+n,n+"\u0447",n===iu?"gold":"")).join("")}</div></div>
 <div class="graph">${XM(i)}</div>
 <div class="line">${$e("wait",At(rl,17)+" \u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0447\u0430\u0441","stepTime")}<small>\u041A\u043E\u043C\u0438\u0441\u0441\u0438\u044F 0,3%</small></div>
 <div class="line order">${$e("side 1","\u041A\u0443\u043F\u0438\u0442\u044C",Yn?"gold":"muted")}${$e("side 0","\u041F\u0440\u043E\u0434\u0430\u0442\u044C",Yn?"muted":"gold")}<input aria-label="\u0421\u0443\u043C\u043C\u0430" id="amount" type="number" min="1" step="1" value="${Yn?Math.max(0,Math.min(k.cash,5e3)):100}">${Yn?"\u20BD":"%"}</div>
 <div class="parts">${[25,50,75,100].map(n=>$e("part "+n,n+"%")).join("")}</div>
 <div id="preview"></div>${vt("trade",(Yn?"\u041A\u0443\u043F\u0438\u0442\u044C ":"\u041F\u0440\u043E\u0434\u0430\u0442\u044C ")+yi[i][0])}</div>
 <div class="box"><h2>\u041C\u043E\u0439 \u0431\u0438\u0437\u043D\u0435\u0441</h2>
 ${zi.map(([n,r],s)=>$e("biz "+s,Nr(8+s)+"<div>"+n+"<br>"+(k.business[s]?'<b class="'+bs(e[s])+'">'+Un(e[s])+"</b>":"<small>\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0437\u0430 "+Ve(r)+"</small>")+"</div>","firm")).join("")}
 ${Ze("\u041F\u0440\u043E\u0433\u043D\u043E\u0437 \u0437\u0430 \u0434\u0435\u043D\u044C",Un(e.reduce((n,r)=>n+r,0)),"gold")}
 ${$e("nav 4","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435","secondary")}
 ${Ze("\u041F\u043E\u0440\u0442\u0444\u0435\u043B\u044C",k.hold[i].toLocaleString("ru-RU",{maximumFractionDigits:8})+" "+yi[i][0])}
 ${Ze("\u041F\u0440\u0438 \u043F\u0440\u043E\u0434\u0430\u0436\u0435",Ve(Ca(k,i)))}
 ${Ze("\u041F\u0440\u0438\u0431\u044B\u043B\u044C \u0441 \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u0435\u0439",Un(Ca(k,i)-k.basis[i]),bs(Kt(Ca(k,i)-k.basis[i])))}
 <small>\u041A\u0443\u0440\u0441\u044B \u0438 \u0441\u0434\u0435\u043B\u043A\u0438 \u0438\u0433\u0440\u043E\u0432\u044B\u0435</small></div></div>`}qx();Xn();location.hash==="#drive"?op("drive"):location.hash==="#walk"&&op("walk");})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/icons/battery-full.mjs:
lucide/dist/esm/icons/briefcase.mjs:
lucide/dist/esm/icons/building-complex.mjs:
lucide/dist/esm/icons/car-front.mjs:
lucide/dist/esm/icons/chart-candlestick.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/circle-question-mark.mjs:
lucide/dist/esm/icons/clock-3.mjs:
lucide/dist/esm/icons/coffee.mjs:
lucide/dist/esm/icons/eye.mjs:
lucide/dist/esm/icons/footprints.mjs:
lucide/dist/esm/icons/gift.mjs:
lucide/dist/esm/icons/house.mjs:
lucide/dist/esm/icons/landmark.mjs:
lucide/dist/esm/icons/lock-keyhole.mjs:
lucide/dist/esm/icons/map-pin.mjs:
lucide/dist/esm/icons/map.mjs:
lucide/dist/esm/icons/messages-square.mjs:
lucide/dist/esm/icons/monitor.mjs:
lucide/dist/esm/icons/moon.mjs:
lucide/dist/esm/icons/navigation.mjs:
lucide/dist/esm/icons/newspaper.mjs:
lucide/dist/esm/icons/rotate-ccw-clock.mjs:
lucide/dist/esm/icons/search.mjs:
lucide/dist/esm/icons/settings.mjs:
lucide/dist/esm/icons/shirt.mjs:
lucide/dist/esm/icons/shopping-cart.mjs:
lucide/dist/esm/icons/signal.mjs:
lucide/dist/esm/icons/skip-forward.mjs:
lucide/dist/esm/icons/smartphone.mjs:
lucide/dist/esm/icons/sun.mjs:
lucide/dist/esm/icons/target.mjs:
lucide/dist/esm/icons/trending-up.mjs:
lucide/dist/esm/icons/user-round.mjs:
lucide/dist/esm/icons/users.mjs:
lucide/dist/esm/icons/wallet.mjs:
lucide/dist/esm/icons/warehouse.mjs:
lucide/dist/esm/icons/wrench.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/icons/zap.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.96.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
