(()=>{var{abs:zt,min:dp,max:ol,sin:ps,cos:ms,round:fp,atan2:up,exp:Dx}=Math,ll=(i,e)=>dp(zt(i-64*fp(i/64)),zt(e-64*fp(e/64)));function In(i,e){let t=ll(i,e);return t>=11.5?.161:t>=7.2?.101:t>=7?.125:0}function Nx(i,e,t){let n=ll(i,e),r=(s,a)=>{let o=ol(0,s-n);return o<t?a+Math.sqrt(t*t-o*o)-t:0};return ol(In(i,e),n<7.2?r(7,.125):ol(0,.125-(n-7.2)*.24),r(11.5,.161))}function Cr(i,e,t=0,n=0){let{wheels:r,r:s,base:a,body:o,shadow:l}=i.userData,c=i.rotation.y,f=ms(c),d=ps(c),h=0,u=0,p=0;for(let x of r){let _=x.hub.position,w=i.position.x+f*_.x+d*_.z,S=i.position.z-d*_.x+f*_.z,T=Nx(w,S,s);h+=T*.25,u+=T*(x.front?1:-1)*.5,p+=T*Math.sign(_.x)*.5,x.hub.position.y=s+T}let v=1-Dx(-e*19),m=2*zt(r[0].hub.position.x);o.position.y+=(h-o.position.y)*v,o.rotation.x+=(up(u,2*a)+t-o.rotation.x)*v,o.rotation.z+=(up(p,m)+n-o.rotation.z)*v,l.position.y=In(i.position.x,i.position.z)+.012}function cl(i,e,t,n,r,s,a=[]){let o=ps(t),l=ms(t),c=zt(l),f=zt(o),d=c*n+f*r,h=f*n+c*r;function u(p,v,m,x){let _=p-i,w=v-e;return zt(_)<m+d&&zt(w)<x+h&&zt(l*_-o*w)<n+c*m+f*x&&zt(o*_+l*w)<r+f*m+c*x}if(zt(i)+d>123||zt(e)+h>123)return[i*1.1,e*1.1,0,0];for(let p of s)if(u(p[0],p[1],p[2],p[3]))return p;for(let[p]of a){let v=fl(i,e,t,n,r,p);if(v)return v}return!1}function Gn(i,e,t,n=.25){let r=i.rotation.y,s=e-i.position.x,a=t-i.position.z;return zt(ms(r)*s-ps(r)*a)<i.userData.W+n&&zt(ps(r)*s+ms(r)*a)<i.userData.L+n}function fl(i,e,t,n,r,s){let a=s.position.x-i,o=s.position.z-e;if(zt(a)>6||zt(o)>6)return null;let{W:l,L:c}=s.userData,f=s.rotation.y,d=ms(t),h=ps(t),u=ms(f),p=ps(f),v=(E,P,O,b,L,R)=>zt(E*O-P*b)*L+zt(E*b+P*O)*R,m=1/0,x,_;for(let[E,P]of[[d,-h],[h,d],[u,-p],[p,u]]){let O=E*a+P*o,b=v(E,P,d,h,n,r)+v(E,P,u,p,l,c)-zt(O);if(b<=0)return null;b<m&&(m=b,x=O<0?-E:E,_=O<0?-P:P)}let w=v(x,_,d,h,n,r)-m*.5;function S(E,P,O,b,L,R){let N=x*E-_*P,F=x*P+_*E,G=R+L*((zt(N)<.025?0:-Math.sign(N)*O*F)+(zt(F)<.025?0:Math.sign(F)*b*N)),H=(zt(N)<.025?O:0)+(zt(F)<.025?b:0);return[G-H,G+H]}let[T,y]=S(d,h,n,r,1,0),[g,M]=S(u,p,l,c,-1,x*o-_*a),U=(ol(T,g)+dp(y,M))*.5;return{other:s,nx:x,nz:_,depth:m,px:i+w*x-U*_,pz:e+w*_+U*x}}var{abs:gn,min:Jf,max:hp,hypot:jf,sin:Qf,cos:eu,exp:pp,atan2:Ux,sign:R1}=Math;function mp(i){let{auto:e,traffic:t,blocks:n,fx:r}=i,s=(_,w=0)=>({g:_,vx:w,vz:0,turn:0,crashed:!1,time:0}),a=s(e),o=t.map(([_,w])=>({...s(_,7*w),dir:w,lane:_.position.z})),l=[a,...o],c=new Map,f=0;function d(){Object.assign(a,s(e),{pending:!1,driving:!1})}function h(_,w,S,T,y){if(_===a&&!_.driving)return;let g=_.g.position;_.vx+=w,_.vz+=S,_.turn=hp(-3.4,Jf(3.4,_.turn+((y-g.z)*w-(T-g.x)*S)*.27)),_.crashed=!0,_.time=0,_===a&&(_.pending=!0)}function u(_,w){let{other:S,nx:T,nz:y,px:g,pz:M}=w,U=l.find(b=>b.g===S),E=(_.vx-U.vx)*T+(_.vz-U.vz)*y;if(E<=.01)return;let P=E*(U===a&&!a.driving?1.12:.59);h(_,-T*P,-y*P,g,M),h(U,T*P,y*P,g,M);let O=[_.g.id,U.g.id].sort().join("/");E<2.65||f-(c.get(O)??-1)<.38||(c.set(O,f),r.hit([g,M,0,0],E*1.14,0,_.g),r.dent(S,Jf(1,E/13),g,M),i.people?.alarm(g,M,E))}function p(_){let w=-134*_.dir;if(o.some(g=>g!==_&&gn(g.g.position.x-w)<7&&gn(g.g.position.z-_.lane)<3))return;let{g:S,dir:T,lane:y}=_;_.crashed&&r.repair(S),S.userData.hazard.visible=!1,S.position.set(w,0,y),S.rotation.y=-T*Math.PI/2,Object.assign(_,s(S,7*T)),Cr(S,1)}function v(_,w,S){let{g:T,dir:y}=_,g=T.position,{L:M,W:U,spin:E}=T.userData;if(_.crashed){_.time+=w,T.userData.hazard.visible=!!T.userData.damage&&_.time%.88<.43;let L=pp(-w*(.97-.26*i.weather.wet));if(_.vx*=L,_.vz*=L,_.turn*=pp(-w*1.72),_.time>7&&jf(g.x-S.x,g.z-S.z)>46){p(_);return}if(jf(_.vx,_.vz)<.12&&gn(_.turn)<.035){_.vx=_.vz=_.turn=0,E(0,0,!1);return}}else{if(gn(g.x)>135){p(_);return}let L=(N,F,G)=>gn(F-g.z)<U+G&&(N-g.x)*y>0&&(N-g.x)*y<M+G+3.45,R=!a.driving&&L(S.x,S.z,.45)||i.people?.inPath(L)||l.some(N=>N!==_&&Gn(N.g,g.x+y*(M+2.25),g.z,1.37));if(_.vx=y*(R?hp(0,gn(_.vx)-w*11):Jf(7,gn(_.vx)+w*3.4)),R&&gn(_.vx)<.02){E(0,0,!0);return}}let P=g.x+_.vx*w,O=g.z+_.vz*w,b=T.rotation.y+_.turn*w;if(_.crashed&&gn(P)<120){let L=cl(P,O,b,U,M,n);if(L){let R=jf(_.vx,_.vz),F=r.hit(L,R,Ux(-_.vx,-_.vz),T)?.52:-.18;_.vx*=F,_.vz*=F,_.turn*=F;return}}if(!a.driving&&gn(S.x-P)<U*gn(eu(b))+M*gn(Qf(b))+.28&&gn(S.z-O)<M*gn(eu(b))+U*gn(Qf(b))+.28){_.vx=_.vz=_.turn=0,E(0,0,!0);return}for(let L of l)if(L!==_){let R=fl(P,O,b,U+.01,M+.02,L.g);if(!R)continue;(_.vx-L.vx)*R.nx+(_.vz-L.vz)*R.nz>.04?u(_,R):_.crashed&&(_.turn*=.65);return}g.set(P,0,O),T.rotation.y=b,E((-Qf(b)*_.vx-eu(b)*_.vz)*w,0,!_.crashed&&gn(_.vx)<6.8),_.crashed&&Cr(T,w,0,_.turn*.022)}function m(_,w,S){f+=_,a.driving=S,!S&&a.crashed&&d();let T=Math.ceil(_*60);for(let y=0;y<T;y++)for(let g of o)v(g,_/T,w);i.people.tick(_,l,w)}function x(){d();for(let _ of o)fl(e.position.x,e.position.z,e.rotation.y,e.userData.W+.25,e.userData.L+.25,_.g)&&p(_)}return{tick:m,player:a,contact:u,reset:d,cars:o,clearSlot:x}}var fm=0,zu=1,um=2;var jr=1,dm=2,Js=3,Ai=0,tn=1,Ut=2,Qr=0,js=1,Hu=2,Gu=3,Vu=4,hm=5;var es=100,pm=101,mm=102,gm=103,xm=104,_m=200,vm=201,ym=202,Sm=203,Wu=204,qu=205,Mm=206,bm=207,wm=208,Tm=209,Am=210,Em=211,Cm=212,Rm=213,Pm=214,Xl=0,$l=1,Yl=2,Us=3,Kl=4,Zl=5,Jl=6,jl=7,_o=0,Lm=1,Im=2,Ei=0,Xu=1,$u=2,Yu=3,Ku=4,Zu=5,Ju=6,ju=7,Lu="attached",Dm="detached",Qu=300,Ji=301,xr=302,vo=303,yo=304,Un=1e3,Wn=1001,Si=1002,Rt=1003,Qs=1004;var So=1005;var Xt=1006,bc=1007;var Yn=1008;var Cn=1009,ed=1010,td=1011,ea=1012,wc=1013,di=1014,yn=1015,hi=1016,Tc=1017,Ac=1018,ts=1020,nd=35902,id=35899,rd=1021,sd=1022,Kn=1023,Mi=1026,Ci=1027,ta=1028,Ec=1029,_r=1030,Cc=1031;var Rc=1033,Mo=33776,bo=33777,wo=33778,To=33779,Pc=35840,Lc=35841,Ic=35842,Dc=35843,Nc=36196,Uc=37492,Fc=37496,Oc=37488,Bc=37489,Ao=37490,kc=37491,zc=37808,Hc=37809,Gc=37810,Vc=37811,Wc=37812,qc=37813,Xc=37814,$c=37815,Yc=37816,Kc=37817,Zc=37818,Jc=37819,jc=37820,Qc=37821,ef=36492,tf=36494,nf=36495,rf=36283,sf=36284,Eo=36285,af=36286,Nm=2200,Um=2201,Fm=2202,Fr=2300,Or=2301,Wl=2302,Iu=2303,Nr=2400,Ur=2401,qa=2402,of=2500,Om=2501,ad=0,Co=1,na=2,Bm=3200;var ia=0,km=1,ji="",ct="srgb",wn="srgb-linear",Xa="linear",xt="srgb";var ql=7680;var zm=519,Hm=512,Gm=513,Vm=514,od=515,Wm=516,qm=517,ld=518,cd=519,fd=35044;var ud="300 es",qn=2e3,Fs=2001;function Fx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ox={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ox.Float16Array=Float16Array);function Bx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xm(){let i=Os("canvas");return i.style.display="block",i}var gp={},Bs=null;function $a(...i){let e="THREE."+i.shift();Bs?Bs("log",e,...i):console.log(e,...i)}function $m(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=$m(i);let e="THREE."+i.shift();if(Bs)Bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=$m(i);let e="THREE."+i.shift();if(Bs)Bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xn(...i){let e=i.join(" ");e in gp||(gp[e]=!0,ke(...i))}function Ym(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Km={[Xl]:Xl,[Yl]:Jl,[Kl]:Kl,[Us]:Zl,[$l]:$l,[Jl]:Yl,[jl]:jl,[Zl]:Us},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xp=1234567,Ha=Math.PI/180,Br=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function dd(i,e){return(i%e+e)%e}function kx(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function zx(i,e,t){return i!==e?(t-i)/(e-i):0}function Ga(i,e,t){return(1-t)*i+t*e}function Hx(i,e,t,n){return Ga(i,e,1-Math.exp(-t*n))}function Gx(i,e=1){return e-Math.abs(dd(i,e*2)-e)}function Vx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xx(i,e){return i+Math.random()*(e-i)}function $x(i){return i*(.5-Math.random())}function Yx(i){i!==void 0&&(xp=i);let e=xp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kx(i){return i*Ha}function Zx(i){return i*Br}function Jx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jx(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ro(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qx(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),f=a((e+n)/2),d=s((e-n)/2),h=a((e-n)/2),u=s((n-e)/2),p=a((n-e)/2);switch(r){case"XYX":i.set(o*f,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*f,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*f,o*c);break;case"XZX":i.set(o*f,l*p,l*u,o*c);break;case"YXY":i.set(l*u,o*f,l*p,o*c);break;case"ZYZ":i.set(l*p,l*u,o*f,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function lf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=lf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function pd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=lf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var nn={DEG2RAD:Ha,RAD2DEG:Br,generateUUID:Ri,clamp:et,euclideanModulo:dd,mapLinear:kx,inverseLerp:zx,lerp:Ga,damp:Hx,pingpong:Gx,smoothstep:Vx,smootherstep:Wx,randInt:qx,randFloat:Xx,randFloatSpread:$x,seededRandom:Yx,degToRad:Kx,radToDeg:Zx,isPowerOfTwo:Jx,ceilPowerOfTwo:jx,floorPowerOfTwo:Ro,setQuaternionFromProperEuler:Qx,normalize:pd,denormalize:hd},Te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],f=n[r+2],d=n[r+3],h=s[a+0],u=s[a+1],p=s[a+2],v=s[a+3];if(d!==v||l!==h||c!==u||f!==p){let m=l*h+c*u+f*p+d*v;m<0&&(h=-h,u=-u,p=-p,v=-v,m=-m);let x=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);x=Math.sin(x*_)/w,o=Math.sin(o*_)/w,l=l*x+h*o,c=c*x+u*o,f=f*x+p*o,d=d*x+v*o}else{l=l*x+h*o,c=c*x+u*o,f=f*x+p*o,d=d*x+v*o;let _=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=_,c*=_,f*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],f=n[r+3],d=s[a],h=s[a+1],u=s[a+2],p=s[a+3];return e[t]=o*p+f*d+l*u-c*h,e[t+1]=l*p+f*h+c*d-o*u,e[t+2]=c*p+f*u+o*h-l*d,e[t+3]=f*p-o*d-l*h-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(r/2),d=o(s/2),h=l(n/2),u=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"YXZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"ZXY":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"ZYX":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"YZX":this._x=h*f*d+c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d-h*u*p;break;case"XZY":this._x=h*f*d-c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d+h*u*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],h=n+o+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(f-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-n*c,this._z=s*f+a*c+n*l-r*o,this._w=a*f-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_p.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_p.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),f=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*f,this.y=n+l*f+o*c-s*d,this.z=r+l*d+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tu.copy(this).projectOnVector(e),this.sub(tu)}reflect(e){return this.sub(tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tu=new z,_p=new ln,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],p=n[8],v=r[0],m=r[3],x=r[6],_=r[1],w=r[4],S=r[7],T=r[2],y=r[5],g=r[8];return s[0]=a*v+o*_+l*T,s[3]=a*m+o*w+l*y,s[6]=a*x+o*S+l*g,s[1]=c*v+f*_+d*T,s[4]=c*m+f*w+d*y,s[7]=c*x+f*S+d*g,s[2]=h*v+u*_+p*T,s[5]=h*m+u*w+p*y,s[8]=h*x+u*S+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*s*f+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,h=o*l-f*s,u=c*s-a*l,p=t*d+n*h+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=d*v,e[1]=(r*c-f*n)*v,e[2]=(o*n-r*a)*v,e[3]=h*v,e[4]=(f*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=u*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nu.makeScale(e,t)),this}rotate(e){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nu.makeRotation(-e)),this}translate(e,t){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nu=new Ke,vp=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yp=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){let i={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xt&&(r.r=Gi(r.r),r.g=Gi(r.g),r.b=Gi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(r.r=Ns(r.r),r.g=Ns(r.g),r.b=Ns(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ji?Xa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wn]:{primaries:e,whitePoint:n,transfer:Xa,toXYZ:vp,fromXYZ:yp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ct},outputColorSpaceConfig:{drawingBufferColorSpace:ct}},[ct]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:vp,fromXYZ:yp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ct}}}),i}var nt=e0();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,Ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=Os("canvas")),gs.width=e.width,gs.height=e.height;let r=gs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Gi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t0=0,ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(iu(r[a].image)):s.push(iu(r[a]))}else s=iu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var n0=0,ru=new z,Ot=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,r=Wn,s=Xt,a=Yn,o=Kn,l=Cn,c=i.DEFAULT_ANISOTROPY,f=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Ri(),this.name="",this.source=new ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Si:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Si:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Qu;Ot.DEFAULT_ANISOTROPY=1;var lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],p=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(u+1)/2,T=(x+1)/2,y=(f+h)/4,g=(d+v)/4,M=(p+m)/4;return w>S&&w>T?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=y/n,s=g/n):S>T?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=y/r,s=M/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=g/s,r=M/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-v)/_,this.z=(h-f)/_,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Ot({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ks(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ya=class extends Ot{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends Ot{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ye=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,l,c,f,d,h,u,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,f,d,h,u,p,v,m)}set(e,t,n,r,s,a,o,l,c,f,d,h,u,p,v,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=s,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=f,x[10]=d,x[14]=h,x[3]=u,x[7]=p,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xs.setFromMatrixColumn(e,0).length(),s=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*f,u=a*d,p=o*f,v=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=u+p*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=p+u*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,u=l*d,p=c*f,v=c*d;t[0]=h+v*o,t[4]=p*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=u*o-p,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,u=l*d,p=c*f,v=c*d;t[0]=h-v*o,t[4]=-a*d,t[8]=p+u*o,t[1]=u+p*o,t[5]=a*f,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,u=a*d,p=o*f,v=o*d;t[0]=l*f,t[4]=p*c-u,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=u*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,u=a*c,p=o*l,v=o*c;t[0]=l*f,t[4]=v-h*d,t[8]=p*d+u,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=u*d+p,t[10]=h-v*d}else if(e.order==="XZY"){let h=a*l,u=a*c,p=o*l,v=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=h*d+v,t[5]=a*f,t[9]=u*d-p,t[2]=p*d-u,t[6]=o*f,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i0,e,r0)}lookAt(e,t,n){let r=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ar.crossVectors(n,Dn),ar.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ar.crossVectors(n,Dn)),ar.normalize(),ul.crossVectors(Dn,ar),r[0]=ar.x,r[4]=ul.x,r[8]=Dn.x,r[1]=ar.y,r[5]=ul.y,r[9]=Dn.y,r[2]=ar.z,r[6]=ul.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],p=n[2],v=n[6],m=n[10],x=n[14],_=n[3],w=n[7],S=n[11],T=n[15],y=r[0],g=r[4],M=r[8],U=r[12],E=r[1],P=r[5],O=r[9],b=r[13],L=r[2],R=r[6],N=r[10],F=r[14],G=r[3],H=r[7],I=r[11],W=r[15];return s[0]=a*y+o*E+l*L+c*G,s[4]=a*g+o*P+l*R+c*H,s[8]=a*M+o*O+l*N+c*I,s[12]=a*U+o*b+l*F+c*W,s[1]=f*y+d*E+h*L+u*G,s[5]=f*g+d*P+h*R+u*H,s[9]=f*M+d*O+h*N+u*I,s[13]=f*U+d*b+h*F+u*W,s[2]=p*y+v*E+m*L+x*G,s[6]=p*g+v*P+m*R+x*H,s[10]=p*M+v*O+m*N+x*I,s[14]=p*U+v*b+m*F+x*W,s[3]=_*y+w*E+S*L+T*G,s[7]=_*g+w*P+S*R+T*H,s[11]=_*M+w*O+S*N+T*I,s[15]=_*U+w*b+S*F+T*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],h=e[10],u=e[14],p=e[3],v=e[7],m=e[11],x=e[15],_=l*u-c*h,w=o*u-c*d,S=o*h-l*d,T=a*u-c*f,y=a*h-l*f,g=a*d-o*f;return t*(v*_-m*w+x*S)-n*(p*_-m*T+x*y)+r*(p*w-v*T+x*g)-s*(p*S-v*y+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-n*(s*f-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],h=e[10],u=e[11],p=e[12],v=e[13],m=e[14],x=e[15],_=t*o-n*a,w=t*l-r*a,S=t*c-s*a,T=n*l-r*o,y=n*c-s*o,g=r*c-s*l,M=f*v-d*p,U=f*m-h*p,E=f*x-u*p,P=d*m-h*v,O=d*x-u*v,b=h*x-u*m,L=_*b-w*O+S*P+T*E-y*U+g*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/L;return e[0]=(o*b-l*O+c*P)*R,e[1]=(r*O-n*b-s*P)*R,e[2]=(v*g-m*y+x*T)*R,e[3]=(h*y-d*g-u*T)*R,e[4]=(l*E-a*b-c*U)*R,e[5]=(t*b-r*E+s*U)*R,e[6]=(m*S-p*g-x*w)*R,e[7]=(f*g-h*S+u*w)*R,e[8]=(a*O-o*E+c*M)*R,e[9]=(n*E-t*O-s*M)*R,e[10]=(p*y-v*S+x*_)*R,e[11]=(d*S-f*y-u*_)*R,e[12]=(o*U-a*P-l*M)*R,e[13]=(t*P-n*U+r*M)*R,e[14]=(v*w-p*T-m*_)*R,e[15]=(f*T-d*w+h*_)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+n,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,d=o+o,h=s*c,u=s*f,p=s*d,v=a*f,m=a*d,x=o*d,_=l*c,w=l*f,S=l*d,T=n.x,y=n.y,g=n.z;return r[0]=(1-(v+x))*T,r[1]=(u+S)*T,r[2]=(p-w)*T,r[3]=0,r[4]=(u-S)*y,r[5]=(1-(h+x))*y,r[6]=(m+_)*y,r[7]=0,r[8]=(p+w)*g,r[9]=(m-_)*g,r[10]=(1-(h+v))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=xs.set(r[0],r[1],r[2]).length(),o=xs.set(r[4],r[5],r[6]).length(),l=xs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ri.copy(this);let c=1/a,f=1/o,d=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=f,ri.elements[5]*=f,ri.elements[6]*=f,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,t.setFromRotationMatrix(ri),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=qn,l=!1){let c=this.elements,f=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),u=(n+r)/(n-r),p,v;if(l)p=s/(a-s),v=a*s/(a-s);else if(o===qn)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Fs)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=qn,l=!1){let c=this.elements,f=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),u=-(n+r)/(n-r),p,v;if(l)p=1/(a-s),v=a/(a-s);else if(o===qn)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===Fs)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new z,ri=new Ye,i0=new z(0,0,0),r0=new z(1,1,1),ar=new z,ul=new z,Dn=new z,Sp=new Ye,Mp=new ln,fi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],d=r[2],h=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,u),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mp.setFromEuler(this),this.setFromQuaternion(Mp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},s0=0,bp=new z,_s=new ln,Fi=new Ye,dl=new z,Ca=new z,a0=new z,o0=new ln,wp=new z(1,0,0),Tp=new z(0,1,0),Ap=new z(0,0,1),Ep={type:"added"},l0={type:"removed"},vs={type:"childadded",child:null},su={type:"childremoved",child:null},au=!0,ou=!0,_t=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new fi,n=new ln,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Ke}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=au,this.matrixWorldAutoUpdate=ou,this.matrixWorldNeedsUpdate=!1,this.layers=new Ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(wp,e)}rotateY(e){return this.rotateOnAxis(Tp,e)}rotateZ(e){return this.rotateOnAxis(Ap,e)}translateOnAxis(e,t){return bp.copy(e).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wp,e)}translateY(e){return this.translateOnAxis(Tp,e)}translateZ(e){return this.translateOnAxis(Ap,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dl.copy(e):dl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Ca,dl,this.up):Fi.lookAt(dl,Ca,this.up),this.quaternion.setFromRotationMatrix(Fi),r&&(Fi.extractRotation(r.matrixWorld),_s.setFromRotationMatrix(Fi),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ep),vs.child=e,this.dispatchEvent(vs),vs.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l0),su.child=e,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ep),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,a0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,o0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),h=a(e.skeletons),u=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ou}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ou=e}};_t.DEFAULT_UP=new z(0,1,0);var un=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&h>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=dd(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=lu(a,s,e+1/3),this.g=lu(a,s,e),this.b=lu(a,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=ct){function n(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=Zm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return nt.workingToColorSpace(_n.copy(this),e),Math.round(et(_n.r*255,0,255))*65536+Math.round(et(_n.g*255,0,255))*256+Math.round(et(_n.b*255,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,s=_n.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=ct){nt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Rr),si.s===0&&(si.h=Rr.h),Rr.s===0&&(Rr.h=si.h);let n=Ga(si.h,Rr.h,t),r=Ga(si.s,Rr.s,t),s=Ga(si.l,Rr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Pe;Pe.NAMES=Zm;var Za=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var kr=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new z,Oi=new z,cu=new z,Bi=new z,ys=new z,Ss=new z,Cp=new z,fu=new z,uu=new z,du=new z,hu=new lt,pu=new lt,mu=new lt,Hs=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ai.subVectors(e,t),r.cross(ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ai.subVectors(r,t),Oi.subVectors(n,t),cu.subVectors(e,t);let a=ai.dot(ai),o=ai.dot(Oi),l=ai.dot(cu),c=Oi.dot(Oi),f=Oi.dot(cu),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,u=(c*l-o*f)*h,p=(a*f-o*l)*h;return s.set(1-u-p,p,u)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Bi.x),l.addScaledVector(a,Bi.y),l.addScaledVector(o,Bi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return hu.setScalar(0),pu.setScalar(0),mu.setScalar(0),hu.fromBufferAttribute(e,t),pu.fromBufferAttribute(e,n),mu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(hu,s.x),a.addScaledVector(pu,s.y),a.addScaledVector(mu,s.z),a}static isFrontFacing(e,t,n,r){return ai.subVectors(n,t),Oi.subVectors(e,t),ai.cross(Oi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ai.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ys.subVectors(r,n),Ss.subVectors(s,n),fu.subVectors(e,n);let l=ys.dot(fu),c=Ss.dot(fu);if(l<=0&&c<=0)return t.copy(n);uu.subVectors(e,r);let f=ys.dot(uu),d=Ss.dot(uu);if(f>=0&&d<=f)return t.copy(r);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(n).addScaledVector(ys,a);du.subVectors(e,s);let u=ys.dot(du),p=Ss.dot(du);if(p>=0&&u<=p)return t.copy(s);let v=u*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ss,o);let m=f*p-u*d;if(m<=0&&d-f>=0&&u-p>=0)return Cp.subVectors(s,r),o=(d-f)/(d-f+(u-p)),t.copy(r).addScaledVector(Cp,o);let x=1/(m+v+h);return a=v*x,o=h*x,t.copy(n).addScaledVector(ys,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(s,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hl.copy(n.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ra),pl.subVectors(this.max,Ra),Ms.subVectors(e.a,Ra),bs.subVectors(e.b,Ra),ws.subVectors(e.c,Ra),!gu(f0,Ms,bs,ws,pl)))return!1;or.subVectors(bs,Ms),lr.subVectors(ws,bs),Pr.subVectors(Ms,ws);let t=[0,-or.z,or.y,0,-lr.z,lr.y,0,-Pr.z,Pr.y,or.z,0,-or.x,lr.z,0,-lr.x,Pr.z,0,-Pr.x,-or.y,or.x,0,-lr.y,lr.x,0,-Pr.y,Pr.x,0];return gu(t,Ms,bs,ws,pl)?(ml.crossVectors(or,lr),t=[ml.x,ml.y,ml.z],gu(t,Ms,bs,ws,pl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new z,new z,new z,new z,new z,new z,new z,new z],oi=new z,hl=new On,Ms=new z,bs=new z,ws=new z,or=new z,lr=new z,Pr=new z,Ra=new z,pl=new z,ml=new z,Lr=new z,f0=[1,0,0,0,1,0,0,0,1];function gu(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Lr.fromArray(i,s);let o=r.x*Math.abs(Lr.x)+r.y*Math.abs(Lr.y)+r.z*Math.abs(Lr.z),l=e.dot(Lr),c=t.dot(Lr),f=n.dot(Lr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Zt=new z,gl=new Te,u0=0,Nt=class extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fd,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?lf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix3(e),this.setXY(t,gl.x,gl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pd(e,this.array)}};var Gs=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vs=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},d0=new On,Pa=new z,xu=new z,An=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):d0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);let t=Pa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Pa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(xu)),this.expandByPoint(Pa.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},h0=0,Vn=new Ye,_u=new _t,Ts=new z,Nn=new On,La=new On,_i=new z,xl=new z,_l=new z,Mt=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fx(e)?Vs:Gs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(xl.addVectors(this.boundingBox.min,Nn.min),_l.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(xl),this.boundingBox.expandByPoint(_l)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];La.setFromBufferAttribute(o),this.morphTargetsRelative?(xl.addVectors(Nn.min,La.min),_l.addVectors(Nn.max,La.max),Nn.expandByPoint(xl),Nn.expandByPoint(_l)):(Nn.expandByPoint(La.min),Nn.expandByPoint(La.max))}Nn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)_i.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(_i));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)_i.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(e,c),_i.add(Ts)),r=Math.max(r,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new z,l[U]=new z;let f=new z,d=new z,h=new z,u=new Te,p=new Te,v=new Te,m=new z,x=new z;function _(U,E,P){c[U]=c[E]=c[P]=1,f.fromBufferAttribute(n,U),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,P),u.fromBufferAttribute(s,U),p.fromBufferAttribute(s,E),v.fromBufferAttribute(s,P),d.sub(f),h.sub(f),p.sub(u),v.sub(u);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(O),x.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(O),o[U].add(m),o[E].add(m),o[P].add(m),l[U].add(x),l[E].add(x),l[P].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,E=w.length;U<E;++U){let P=w[U],O=P.start,b=P.count;for(let L=O,R=Math.min(e.count,O+b);L<R;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let S=new z,T=new z,y=new z,g=new z;function M(U){y.fromBufferAttribute(r,U),g.copy(y);let E=o[U];S.copy(E),S.sub(y.multiplyScalar(y.dot(E))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),T.crossVectors(g,E);let O=T.dot(l[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,O)}for(let U=0,E=n.count;U<E;++U)c[U]&&M(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,f=new z,d=new z;if(e)for(let h=0,u=e.count;h<u;h+=3){let p=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,u=t.count;h<u;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),u=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*f;for(let x=0;x<f;x++)h[p++]=c[u++]}return new Nt(h,f,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],u=e(h,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let u=c[d];f.push(u.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],d=s[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fd,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new z,ur=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?lf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){$a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pd(e,this.data.array)}},vu=new z,p0=new z,m0=new Ke,li=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vu.subVectors(n,t).cross(p0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||m0.getNormalMatrix(e),r=this.coplanarPoint(vu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},g0=0,dn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=js,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=qu,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ql,this.stencilZFail=ql,this.stencilZPass=ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ws=class extends dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},As,Ia=new z,Es=new z,Cs=new z,Rs=new Te,Da=new Te,Jm=new Ye,vl=new z,Na=new z,yl=new z,Pp=new Te,yu=new Te,Lp=new Te,Ja=class extends _t{constructor(e=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zr(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new ur(n,3,0,!1)),As.setAttribute("uv",new ur(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new Te(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),Jm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-Cs.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;Sl(vl.set(-.5,-.5,0),Cs,a,Es,r,s),Sl(Na.set(.5,-.5,0),Cs,a,Es,r,s),Sl(yl.set(.5,.5,0),Cs,a,Es,r,s),Pp.set(0,0),yu.set(1,0),Lp.set(1,1);let o=e.ray.intersectTriangle(vl,Na,yl,!1,Ia);if(o===null&&(Sl(Na.set(-.5,.5,0),Cs,a,Es,r,s),yu.set(0,1),o=e.ray.intersectTriangle(vl,yl,Na,!1,Ia),o===null))return;let l=e.ray.origin.distanceTo(Ia);l<e.near||l>e.far||t.push({distance:l,point:Ia.clone(),uv:Hs.getInterpolation(Ia,vl,Na,yl,Pp,yu,Lp,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Sl(i,e,t,n,r,s){Rs.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Da.x=s*Rs.x-r*Rs.y,Da.y=r*Rs.x+s*Rs.y):Da.copy(Rs),i.copy(e),i.x+=Da.x,i.y+=Da.y,i.applyMatrix4(Jm)}var zi=new z,Su=new z,Ml=new z,bl=new z,Hr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Su.copy(e).add(t).multiplyScalar(.5),Ml.copy(t).sub(e).normalize(),bl.copy(this.origin).sub(Su);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ml),o=bl.dot(this.direction),l=-bl.dot(Ml),c=bl.lengthSq(),f=Math.abs(1-a*a),d,h,u,p;if(f>0)if(d=a*l-o,h=a*o-l,p=s*f,d>=0)if(h>=-p)if(h<=p){let v=1/f;d*=v,h*=v,u=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),u=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Su).addScaledVector(Ml,h),u}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);let n=zi.dot(this.direction),r=zi.dot(zi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),f>=0?(s=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=e.x-a.x,h=e.y-a.y,u=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,x=n.x-a.x,_=n.y-a.y,w=n.z-a.z,S=Math.abs(l),T=Math.abs(c),y=Math.abs(f),g,M,U,E,P,O,b,L,R,N,F,G;if(S>=T&&S>=y?(U=l,O=d,R=p,G=x,l>=0?(g=c,M=f,E=h,P=u,b=v,L=m,N=_,F=w):(g=f,M=c,E=u,P=h,b=m,L=v,N=w,F=_)):T>=y?(U=c,O=h,R=v,G=_,c>=0?(g=f,M=l,E=u,P=d,b=m,L=p,N=w,F=x):(g=l,M=f,E=d,P=u,b=p,L=m,N=x,F=w)):(U=f,O=u,R=m,G=w,f>=0?(g=l,M=c,E=d,P=h,b=p,L=v,N=x,F=_):(g=c,M=l,E=h,P=d,b=v,L=p,N=_,F=x)),U===0)return null;let H=g/U,I=M/U,W=1/U,X=E-H*O,le=P-I*O,$=b-H*R,j=L-I*R,K=N-H*G,oe=F-I*G,J=K*j-oe*$,fe=X*oe-le*K,xe=$*le-j*X;if(r){if(J<0||fe<0||xe<0)return null}else if((J<0||fe<0||xe<0)&&(J>0||fe>0||xe>0))return null;let ne=J+fe+xe;if(ne===0)return null;let ue=W*(J*O+fe*R+xe*G);return(ne>0?ue<0:ue>0)?null:this.at(ue/ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ip=new Ye,Ir=new Hr,wl=new An,Dp=new z,Tl=new z,Al=new z,El=new z,Np=new z,Up=new z,Fp=new z,Cl=new Te,Rl=new Te,Pl=new Te,Mu=new lt,Ll=new lt,Op=new z,Il=new z,ot=class extends _t{constructor(e=new Mt,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){Ll.setScalar(0);for(let c=0,f=a.length;c<f;c++){let d=l[c];d!==0&&(Mu.fromBufferAttribute(a[c],t),o?Ll.addScaledVector(Mu,d):Ll.addScaledVector(Mu.sub(n),d))}n.add(Ll)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(s),Ir.copy(e.ray).recast(e.near),!(wl.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(wl,Dp)===null||Ir.origin.distanceToSquared(Dp)>(e.far-e.near)**2))&&(Ip.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(Ip),!(n.boundingBox!==null&&Ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,h=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],x=a[m.materialIndex],_=Math.max(m.start,u.start),w=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let S=_,T=w;S<T;S+=3){let y=o.getX(S),g=o.getX(S+1),M=o.getX(S+2);r=Dl(this,x,e,n,c,f,d,y,g,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=p,x=v;m<x;m+=3){let _=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);r=Dl(this,a,e,n,c,f,d,_,w,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],x=a[m.materialIndex],_=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=_,T=w;S<T;S+=3){let y=S,g=S+1,M=S+2;r=Dl(this,x,e,n,c,f,d,y,g,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=p,x=v;m<x;m+=3){let _=m,w=m+1,S=m+2;r=Dl(this,a,e,n,c,f,d,_,w,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function x0(i,e,t,n,r,s,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Ai,o),l===null)return null;Il.copy(o),Il.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Il);return c<t.near||c>t.far?null:{distance:c,point:Il.clone(),object:i}}function Dl(i,e,t,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,Tl),i.getVertexAttribute("position",l,Al),i.getVertexAttribute("position",c,El);let f=x0(i,e,t,n,Tl,Al,El,Op);if(f){let d=new z;Hs.getBarycoord(Op,Tl,Al,El,d),r&&(i.getVertexAttribute("uv",o,Cl),i.getVertexAttribute("uv",l,Rl),i.getVertexAttribute("uv",c,Pl),f.uv=new Te().addScaledVector(Cl,d.x).addScaledVector(Rl,d.y).addScaledVector(Pl,d.z)),s&&(i.getVertexAttribute("uv1",o,Cl),i.getVertexAttribute("uv1",l,Rl),i.getVertexAttribute("uv1",c,Pl),f.uv1=new Te().addScaledVector(Cl,d.x).addScaledVector(Rl,d.y).addScaledVector(Pl,d.z)),a&&(i.getVertexAttribute("normal",o,Np),i.getVertexAttribute("normal",l,Up),i.getVertexAttribute("normal",c,Fp),f.normal=new z().addScaledVector(Np,d.x).addScaledVector(Up,d.y).addScaledVector(Fp,d.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};Hs.getNormal(Tl,Al,El,h.normal),f.face=h,f.barycoord=d}return f}var Ua=new lt,Bp=new lt,kp=new lt,zp=new lt,Fa=new lt,Nl=new z,bu=new An,Hp=new Ye,wu=new Hr,ja=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lu,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nl),this.boundingBox.expandByPoint(Nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nl),this.boundingSphere.expandByPoint(Nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bu.copy(this.boundingSphere),bu.applyMatrix4(r),e.ray.intersectsSphere(bu)!==!1&&(Hp.copy(r).invert(),wu.copy(e.ray).applyMatrix4(Hp),!(this.boundingBox!==null&&wu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Fa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Fa),n.x=Fa.x,n.y=Fa.y,n.z=Fa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dm?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Bp.fromBufferAttribute(r.attributes.skinIndex,e),kp.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ua.copy(t),t.set(0,0,0,0)):(Ua.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ua.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=kp.getComponent(s);if(a!==0){let o=Bp.getComponent(s);zp.copy(Ua).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(zp,a)}}return t.isVector4&&(t.w=Ua.w),t.applyMatrix4(this.bindMatrixInverse)}},qs=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},dr=class extends Ot{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Rt,f=Rt,d,h){super(null,a,o,l,c,f,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gp=new Ye,_0=new Ye,Qa=class i{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:_0;Gp.multiplyMatrices(o,t[s]),Gp.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new dr(t,e,e,Kn,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(ke("Skeleton: No bone found with UUID:",s),a=new qs),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Vi=class extends Nt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new Ye,Vp=new Ye,Ul=[],Wp=new On,v0=new Ye,Oa=new ot,Ba=new An,ui=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,v0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Wp.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Wp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Ba.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(n),e.ray.intersectsSphere(Ba)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ps),Vp.multiplyMatrices(n,Ps),Oa.matrixWorld=Vp,Oa.raycast(e,Ul);for(let a=0,o=Ul.length;a<o;a++){let l=Ul[a];l.instanceId=s,l.object=this,t.push(l)}Ul.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(r*this.count),r,this.count,ta,yn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Dr=new An,y0=new Te(.5,.5),Fl=new z,hr=class{constructor(e=new li,t=new li,n=new li,r=new li,s=new li,a=new li){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],d=s[5],h=s[6],u=s[7],p=s[8],v=s[9],m=s[10],x=s[11],_=s[12],w=s[13],S=s[14],T=s[15];if(r[0].setComponents(c-a,u-f,x-p,T-_).normalize(),r[1].setComponents(c+a,u+f,x+p,T+_).normalize(),r[2].setComponents(c+o,u+d,x+v,T+w).normalize(),r[3].setComponents(c-o,u-d,x-v,T-w).normalize(),n)r[4].setComponents(l,h,m,S).normalize(),r[5].setComponents(c-l,u-h,x-m,T-S).normalize();else if(r[4].setComponents(c-l,u-h,x-m,T-S).normalize(),t===qn)r[5].setComponents(c+l,u+h,x+m,T+S).normalize();else if(t===Fs)r[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){Dr.center.set(0,0,0);let t=y0.distanceTo(e.center);return Dr.radius=.7071067811865476+t,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Fl.x=r.normal.x>0?e.max.x:e.min.x,Fl.y=r.normal.y>0?e.max.y:e.min.y,Fl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qp=new Ye,nc=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];qp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new hr),n[r].setFromProjectionMatrix(qp,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var pr=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ic=new z,rc=new z,Xp=new Ye,ka=new Hr,Ol=new An,Tu=new z,$p=new z,Gr=class extends _t{constructor(e=new Mt,t=new pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ic.fromBufferAttribute(t,r-1),rc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ic.distanceTo(rc);e.setAttribute("lineDistance",new ut(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(r),Ol.radius+=s,e.ray.intersectsSphere(Ol)===!1)return;Xp.copy(r).invert(),ka.copy(e.ray).applyMatrix4(Xp);let o=s/r.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=u,m=p-1;v<m;v+=c){let x=f.getX(v),_=f.getX(v+1),w=Bl(this,e,ka,l,x,_,v);w&&t.push(w)}if(this.isLineLoop){let v=f.getX(p-1),m=f.getX(u),x=Bl(this,e,ka,l,v,m,p-1);x&&t.push(x)}}else{let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=u,m=p-1;v<m;v+=c){let x=Bl(this,e,ka,l,v,v+1,v);x&&t.push(x)}if(this.isLineLoop){let v=Bl(this,e,ka,l,p-1,u,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Bl(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(ic.fromBufferAttribute(o,r),rc.fromBufferAttribute(o,s),t.distanceSqToSegment(ic,rc,Tu,$p)>n)return;Tu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Tu);if(!(c<e.near||c>e.far))return{distance:c,point:$p.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Yp=new z,Kp=new z,Vr=class extends Gr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Yp.fromBufferAttribute(t,r),Kp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Yp.distanceTo(Kp);e.setAttribute("lineDistance",new ut(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},eo=class extends Gr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xs=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zp=new Ye,Du=new Hr,kl=new An,zl=new z,to=class extends _t{constructor(e=new Mt,t=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(r),kl.radius+=s,e.ray.intersectsSphere(kl)===!1)return;Zp.copy(r).invert(),Du.copy(e.ray).applyMatrix4(Zp);let o=s/r.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=h,v=u;p<v;p++){let m=c.getX(p);zl.fromBufferAttribute(d,m),Jp(zl,m,l,r,e,t,this)}}else{let h=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=h,v=u;p<v;p++)zl.fromBufferAttribute(d,p),Jp(zl,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Jp(i,e,t,n,r,s,a){let o=Du.distanceSqToPoint(i);if(o<t){let l=new z;Du.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var no=class extends Ot{constructor(e=[],t=Ji,n,r,s,a,o,l,c,f){super(e,t,n,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qt=class extends Ot{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends Ot{constructor(e,t,n=di,r,s,a,o=Rt,l=Rt,c,f=Mi,d=1){if(f!==Mi&&f!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},io=class extends Wi{constructor(e,t=di,n=Ji,r,s,a=Rt,o=Rt,l,c=Mi){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ro=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vn=class i extends Mt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],d=[],h=0,u=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,r,a,2),p("x","z","y",1,-1,e,n,-t,r,a,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function p(v,m,x,_,w,S,T,y,g,M,U){let E=S/g,P=T/M,O=S/2,b=T/2,L=y/2,R=g+1,N=M+1,F=0,G=0,H=new z;for(let I=0;I<N;I++){let W=I*P-b;for(let X=0;X<R;X++){let le=X*E-O;H[v]=le*_,H[m]=W*w,H[x]=L,c.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[x]=y>0?1:-1,f.push(H.x,H.y,H.z),d.push(X/g),d.push(1-I/M),F+=1}}for(let I=0;I<M;I++)for(let W=0;W<g;W++){let X=h+W+R*I,le=h+W+R*(I+1),$=h+(W+1)+R*(I+1),j=h+(W+1)+R*I;l.push(X,le,j),l.push(le,$,j),G+=6}o.addGroup(u,G,U),u+=G,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var cn=class i extends Mt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let f=[],d=[],h=[],u=[],p=0,v=[],m=n/2,x=0;_(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function _(){let S=new z,T=new z,y=0,g=(t-e)/n;for(let M=0;M<=s;M++){let U=[],E=M/s,P=E*(t-e)+e;for(let O=0;O<=r;O++){let b=O/r,L=b*l+o,R=Math.sin(L),N=Math.cos(L);T.x=P*R,T.y=-E*n+m,T.z=P*N,d.push(T.x,T.y,T.z),S.set(R,g,N).normalize(),h.push(S.x,S.y,S.z),u.push(b,1-E),U.push(p++)}v.push(U)}for(let M=0;M<r;M++)for(let U=0;U<s;U++){let E=v[U][M],P=v[U+1][M],O=v[U+1][M+1],b=v[U][M+1];(e>0||U!==0)&&(f.push(E,P,b),y+=3),(t>0||U!==s-1)&&(f.push(P,O,b),y+=3)}c.addGroup(x,y,0),x+=y}function w(S){let T=p,y=new Te,g=new z,M=0,U=S===!0?e:t,E=S===!0?1:-1;for(let O=1;O<=r;O++)d.push(0,m*E,0),h.push(0,E,0),u.push(.5,.5),p++;let P=p;for(let O=0;O<=r;O++){let L=O/r*l+o,R=Math.cos(L),N=Math.sin(L);g.x=U*N,g.y=m*E,g.z=U*R,d.push(g.x,g.y,g.z),h.push(0,E,0),y.x=R*.5+.5,y.y=N*.5*E+.5,u.push(y.x,y.y),p++}for(let O=0;O<r;O++){let b=T+O,L=P+O;S===!0?f.push(L,L+1,b):f.push(L+1,L,b),M+=3}c.addGroup(x,M,S===!0?1:2),x+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},so=class i extends cn{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let f=n[r],h=n[r+1]-f,u=(a-f)/h;return(r+u)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Te:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],s=[],a=[],o=new z,l=new Ye;for(let u=0;u<=e;u++){let p=u/e;r[u]=this.getTangentAt(p,new z)}s[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,f=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(et(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(r[u],s[u])}if(t===!0){let u=Math.acos(et(s[0].dot(s[e]),-1,1));u/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(u=-u);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],u*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ao=class extends $n{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*f-u*d+this.aX,c=h*d+u*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sc=class extends ao{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function md(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,f,d){let h=(a-s)/c-(o-s)/(c+f)+(o-a)/f,u=(o-a)/f-(l-a)/(f+d)+(l-o)/d;h*=f,u*=f,r(a,o,h,u)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var jp=new z,Qp=new z,Au=new md,Eu=new md,Cu=new md,mr=class extends $n{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,f;this.closed||o>0?c=r[(o-1)%s]:(Qp.subVectors(r[0],r[1]).add(r[0]),c=Qp);let d=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(jp.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=jp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(f),u);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Au.initNonuniformCatmullRom(c.x,d.x,h.x,f.x,p,v,m),Eu.initNonuniformCatmullRom(c.y,d.y,h.y,f.y,p,v,m),Cu.initNonuniformCatmullRom(c.z,d.z,h.z,f.z,p,v,m)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(c.x,d.x,h.x,f.x,this.tension),Eu.initCatmullRom(c.y,d.y,h.y,f.y,this.tension),Cu.initCatmullRom(c.z,d.z,h.z,f.z,this.tension));return n.set(Au.calc(l),Eu.calc(l),Cu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function em(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function S0(i,e){let t=1-i;return t*t*e}function M0(i,e){return 2*(1-i)*i*e}function b0(i,e){return i*i*e}function Va(i,e,t,n){return S0(i,e)+M0(i,t)+b0(i,n)}function w0(i,e){let t=1-i;return t*t*t*e}function T0(i,e){let t=1-i;return 3*t*t*i*e}function A0(i,e){return 3*(1-i)*i*i*e}function E0(i,e){return i*i*i*e}function Wa(i,e,t,n,r){return w0(i,e)+T0(i,t)+A0(i,n)+E0(i,r)}var ac=class extends $n{constructor(e=new Te,t=new Te,n=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Te){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Wa(e,r.x,s.x,a.x,o.x),Wa(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oc=class extends $n{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Wa(e,r.x,s.x,a.x,o.x),Wa(e,r.y,s.y,a.y,o.y),Wa(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lc=class extends $n{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends $n{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends $n{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Va(e,r.x,s.x,a.x),Va(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends $n{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Va(e,r.x,s.x,a.x),Va(e,r.y,s.y,a.y),Va(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uc=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],f=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(em(o,l.x,c.x,f.x,d.x),em(o,l.y,c.y,f.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Te().fromArray(r))}return this}},C0=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:mr,CubicBezierCurve:ac,CubicBezierCurve3:oc,EllipseCurve:ao,LineCurve:lc,LineCurve3:cc,QuadraticBezierCurve:fc,QuadraticBezierCurve3:oo,SplineCurve:uc});var en=class i extends Mt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,f=l+1,d=e/o,h=t/l,u=[],p=[],v=[],m=[];for(let x=0;x<f;x++){let _=x*h-a;for(let w=0;w<c;w++){let S=w*d-s;p.push(S,-_,0),v.push(0,0,1),m.push(w/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){let w=_+c*x,S=_+c*(x+1),T=_+1+c*(x+1),y=_+1+c*x;u.push(w,S,y),u.push(S,T,y)}this.setIndex(u),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wr=class i extends Mt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],c=[],f=[],d=e,h=(t-e)/r,u=new z,p=new Te;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){let x=s+m/n*a;u.x=d*Math.cos(x),u.y=d*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/t+1)/2,p.y=(u.y/t+1)/2,f.push(p.x,p.y)}d+=h}for(let v=0;v<r;v++){let m=v*(n+1);for(let x=0;x<n;x++){let _=x+m,w=_,S=_+n+1,T=_+n+2,y=_+1;o.push(w,S,y),o.push(S,T,y)}}this.setIndex(o),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var qi=class i extends Mt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new z,h=new z,u=[],p=[],v=[],m=[];for(let x=0;x<=n;x++){let _=[],w=x/n,S=a+w*o,T=e*Math.cos(S),y=Math.sqrt(e*e-T*T),g=0;x===0&&a===0?g=.5/t:x===n&&l===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let U=M/t,E=r+U*s;d.x=-y*Math.cos(E),d.y=T,d.z=y*Math.sin(E),p.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(U+g,1-w),_.push(c++)}f.push(_)}for(let x=0;x<n;x++)for(let _=0;_<t;_++){let w=f[x][_+1],S=f[x][_],T=f[x+1][_],y=f[x+1][_+1];(x!==0||a>0)&&u.push(w,S,y),(x!==n-1||l<Math.PI)&&u.push(S,T,y)}this.setIndex(u),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var lo=class i extends Mt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],f=[],d=[],h=new z,u=new z,p=new z;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let x=0;x<=r;x++){let _=x/r*s;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(u,h).normalize(),f.push(p.x,p.y,p.z),d.push(x/r),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=r;m++){let x=(r+1)*v+m-1,_=(r+1)*(v-1)+m-1,w=(r+1)*(v-1)+m,S=(r+1)*v+m;l.push(x,_,S),l.push(_,w,S)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var qr=class i extends Mt{constructor(e=new oo(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new Te,f=new z,d=[],h=[],u=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function v(){for(let w=0;w<t;w++)m(w);m(s===!1?t:0),_(),x()}function m(w){f=e.getPointAt(w/t,f);let S=a.normals[w],T=a.binormals[w];for(let y=0;y<=r;y++){let g=y/r*Math.PI*2,M=Math.sin(g),U=-Math.cos(g);l.x=U*S.x+M*T.x,l.y=U*S.y+M*T.y,l.z=U*S.z+M*T.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let w=1;w<=t;w++)for(let S=1;S<=r;S++){let T=(r+1)*(w-1)+(S-1),y=(r+1)*w+(S-1),g=(r+1)*w+S,M=(r+1)*(w-1)+S;p.push(T,y,M),p.push(y,g,M)}}function _(){for(let w=0;w<=t;w++)for(let S=0;S<=r;S++)c.x=w/t,c.y=S/r,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new C0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(tm(r))r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(tm(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=ns(i[t]);for(let r in n)e[r]=n[r]}return e}function tm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function R0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var jm={clone:ns,merge:Sn},P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=R0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(r.value);break;case"v3":this.uniforms[n].value=new z().fromArray(r.value);break;case"v4":this.uniforms[n].value=new lt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dc=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vt=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends vt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},co=class extends dn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=_o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var fo=class extends dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=_o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hc=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pc=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function I0(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function nm(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function D0(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var bi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mc=class extends bi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nr,endingEnd:Nr}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ur:s=e,o=2*t-n;break;case qa:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ur:a=e,l=2*n-t;break;case qa:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,p=(n-t)/(r-t),v=p*p,m=v*p,x=-h*m+2*h*v-h*p,_=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,w=(-1-u)*m+(1.5+u)*v+.5*p,S=u*m-u*v;for(let T=0;T!==o;++T)s[T]=x*a[f+T]+_*a[c+T]+w*a[l+T]+S*a[d+T];return s}},uo=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(r-t),d=1-f;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*f;return s}},gc=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xc=class extends bi{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let p=(n-t)/(r-t),v=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*v+a[l+m]*p;return s}let h=o*2,u=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],x=u*h+p*2,_=d[x],w=d[x+1],S=e*h+p*2,T=f[S],y=f[S+1],g=U0(n,t,_,T,r);s[p]=Qm(g,v,w,y,m)}return s}};function Qm(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function N0(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function U0(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Qm(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=N0(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var En=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),za(e.settings)&&(n.settings={inTangents:fr(e.settings.inTangents,Array),outTangents:fr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case Or:t=this.InterpolantFactoryMethodLinear;break;case Wl:t=this.InterpolantFactoryMethodSmooth;break;case Iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Wl;case this.InterpolantFactoryMethodBezier:return Iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;za(this.settings)&&(im(this.settings.inTangents,e),im(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;za(this.settings)&&(rm(this.settings.inTangents,e),rm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Bx(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Wl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*n,h=d-n,u=d+n;for(let p=0;p!==n;++p){let v=t[d+p];if(v!==t[h+p]||v!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let u=0;u!==n;++u)t[h+u]=t[d+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,za(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function im(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function rm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Or;var Xi=class extends En{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Fr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends En{constructor(e,t,n,r){super(e,t,n,r)}};ho.prototype.ValueTypeName="color";var $i=class extends En{constructor(e,t,n,r){super(e,t,n,r)}};$i.prototype.ValueTypeName="number";var _c=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let f=c+o;c!==f;c+=4)ln.slerpFlat(s,0,a,c-o,a,c,l);return s}},Yi=class extends En{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}};Yi.prototype.ValueTypeName="quaternion";Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends En{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Fr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends En{constructor(e,t,n,r){super(e,t,n,r)}};gr.prototype.ValueTypeName="vector";var Xr=class{constructor(e="",t=-1,n=[],r=of){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(O0(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(En.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let f=I0(l);l=nm(l,1,f),c=nm(c,1,f),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new $i(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],f=c.name.match(s);if(f&&f.length>1){let d=f[1],h=r[d];h||(r[d]=h=[]),h.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function F0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $i;case"vector":case"vector2":case"vector3":case"vector4":return gr;case"color":return ho;case"quaternion":return Yi;case"bool":case"boolean":return Xi;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function O0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=F0(i.type);if(i.times===void 0){let n=[],r=[];D0(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),za(i.settings)&&(t.settings={inTangents:fr(i.settings.inTangents,Float32Array),outTangents:fr(i.settings.outTangents,Float32Array)}),t}var yi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(sm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!sm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function sm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var vc=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},eg=new vc,wi=class{constructor(e){this.manager=e!==void 0?e:eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi={},Nu=class extends Error{constructor(e,t){super(e),this.response=t}},$s=class extends wi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=yi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:r});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let f=Hi[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=h?parseInt(h):0,p=u!==0,v=0,m=new ReadableStream({start(x){_();function _(){d.read().then(({done:w,value:S})=>{if(w)x.close();else{v+=S.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:u});for(let y=0,g=f.length;y<g;y++){let M=f[y];M.onProgress&&M.onProgress(T)}x.enqueue(S),_()}},w=>{x.error(w)})}}});return new Response(m)}else throw new Nu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(h);return c.arrayBuffer().then(p=>u.decode(p))}}}).then(c=>{yi.add(`file:${e}`,c);let f=Hi[e];delete Hi[e];for(let d=0,h=f.length;d<h;d++){let u=f[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{let f=Hi[e];if(f===void 0)throw this.manager.itemError(e),c;delete Hi[e];for(let d=0,h=f.length;d<h;d++){let u=f[d];u.onError&&u.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ls=new WeakMap,Ys=class extends wi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=yi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=Ls.get(a);d===void 0&&(d=[],Ls.set(a,d)),d.push({onLoad:t,onError:r})}return a}let o=Os("img");function l(){f(),t&&t(this);let d=Ls.get(this)||[];for(let h=0;h<d.length;h++){let u=d[h];u.onLoad&&u.onLoad(this)}Ls.delete(this),s.manager.itemEnd(e)}function c(d){f(),r&&r(d),yi.remove(`image:${e}`);let h=Ls.get(this)||[];for(let u=0;u<h.length;u++){let p=h[u];p.onError&&p.onError(d)}Ls.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yi.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var $r=class extends wi{constructor(e){super(e)}load(e,t,n,r){let s=new Ot,a=new Ys(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Yr=class extends _t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Kr=class extends Yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ru=new Ye,am=new z,om=new z,Ks=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;am.setFromMatrixPosition(e.matrixWorld),t.position.copy(am),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ru,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Fs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hl=new z,Gl=new ln,vi=new z,po=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hl,Gl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Hl,Gl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,vi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},cr=new z,lm=new Te,cm=new Te,qt=class extends po{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,lm,cm),t.subVectors(cm,lm)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ha*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uu=class extends Ks{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Br*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},mo=class extends Yr{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Uu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Fu=class extends Ks{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},go=class extends Yr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zr=class extends po{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ou=class extends Ks{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ti=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Pu=new WeakMap,xo=class extends wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=yi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{Pu.has(a)===!0?(r&&r(Pu.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return yi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Pu.set(l,c),yi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});yi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Is=-90,Ds=1,Zs=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qt(Is,Ds,e,t);r.layers=this.layers,this.add(r);let s=new qt(Is,Ds,e,t);s.layers=this.layers,this.add(s);let a=new qt(Is,Ds,e,t);a.layers=this.layers,this.add(a);let o=new qt(Is,Ds,e,t);o.layers=this.layers,this.add(o);let l=new qt(Is,Ds,e,t);l.layers=this.layers,this.add(l);let c=new qt(Is,Ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,h,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yc=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Sc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,a;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==r;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,a=r;s!==a;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,r){ln.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let a=this._workIndex*s;ln.multiplyQuaternionsFlat(e,a,e,t,e,n),ln.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,s){let a=1-r;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*r}}},xd="\\[\\]\\.:\\/",B0=new RegExp("["+xd+"]","g"),_d="[^"+xd+"]",k0="[^"+xd.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",_d),H0=/(WCOD+)?/.source.replace("WCOD",k0),G0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),V0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),W0=new RegExp("^"+z0+H0+G0+V0+"$"),q0=["material","materials","bones","map"],Vl=["__proto__","constructor","prototype"],Bu=class{constructor(e,t,n){let r=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B0,"")}static parseTrackName(e){let t=W0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);q0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vl.includes(n)||Vl.includes(t.objectIndex)||Vl.includes(r)||Vl.includes(s)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Bu;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mc=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:Nr,endingEnd:Nr};for(let c=0;c!==a;++c){let f=s[c].createInterpolant(null);o[c]=f,f.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Um,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let r=this._clip.duration,s=e._clip.duration,a=s/r,o=r/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Om:for(let f=0,d=l.length;f!==d;++f)l[f].evaluate(a),c[f].accumulateAdditive(o);break;case of:default:for(let f=0,d=l.length;f!==d;++f)l[f].evaluate(a),c[f].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,a=n===Fm;if(e===0)return s===-1?r:a&&(s&1)===1?t-r:r;if(n===Nm){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let o=Math.floor(r/t);r-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=r;if(a&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,s=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=Ur,r.endingEnd=Ur):(e?r.endingStart=this.zeroSlopeAtStart?Ur:Nr:r.endingStart=qa,t?r.endingEnd=this.zeroSlopeAtEnd?Ur:Nr:r.endingEnd=qa),r.endingStart!==s||r.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},X0=new Float32Array(1),Jr=class extends ci{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,f=c.get(l);f===void 0&&(f=new Map,c.set(l,f));for(let d=0;d!==s;++d){let h=r[d],u=h.name,p=f.get(u);if(p!==void 0)++p.referenceCount,a[d]=p;else{if(p=a[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,u));continue}let v=t&&t._propertyBindings[d].binding.parsedPath;p=new Sc(St.create(n,u,v),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,u),a[d]=p}o[d].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip.get(r);this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,a=s.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,s.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a.get(s),l=o.knownActions,c=l[l.length-1],f=e._byClipCacheIndex;c._byClipCacheIndex=f,l[f]=c,l.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,h=(e._localRoot||this._root).uuid;d.delete(h),l.length===0&&a.delete(s),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a.get(r),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(s),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new uo(new Float32Array(2),new Float32Array(2),1,X0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,a=typeof e=="string"?Xr.findByName(r,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=of),l!==void 0){let d=l.actionByRoot.get(s);if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let f=new Mc(this,a,t,n);return this._bindAction(f,c),this._addInactiveAction(f,o,s),f}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?Xr.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r.get(n);if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let f=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=f,t[f]=d,t.pop(),this._removeInactiveBindingsForAction(c)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let r=this._bindingsByRootAndName,s=r.get(t);if(s!==void 0)for(let a of s.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var ku=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function vd(i,e,t,n){let r=$0(n);switch(t){case rd:return i*e;case ta:return i*e/r.components*r.byteLength;case Ec:return i*e/r.components*r.byteLength;case _r:return i*e*2/r.components*r.byteLength;case Cc:return i*e*2/r.components*r.byteLength;case sd:return i*e*3/r.components*r.byteLength;case Kn:return i*e*4/r.components*r.byteLength;case Rc:return i*e*4/r.components*r.byteLength;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:case Dc:return Math.max(i,16)*Math.max(e,8)/4;case Pc:case Ic:return Math.max(i,8)*Math.max(e,8)/2;case Nc:case Uc:case Oc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fc:case Ao:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ef:case tf:case nf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rf:case sf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Eo:case af:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $0(i){switch(i){case Cn:case ed:return{byteLength:1,components:1};case ea:case td:case hi:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case di:case wc:case yn:return{byteLength:4,components:1};case nd:case id:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mg(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function K0(i){let e=new WeakMap;function t(l,c){let f=l.array,d=l.usage,h=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,d),l.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let d=c.array,h=c.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,d);else{h.sort(r);let u=0;for(let p=1;p<h.length;p++){let v=h[u],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++u,h[u]=m)}h.length=u+1;for(let p=0,v=h.length;p<v;p++){let m=h[p];i.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:s,remove:a,update:o}}var Z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J0=`#ifdef USE_ALPHAHASH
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
#endif`,j0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n_=`#ifdef USE_AOMAP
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
#endif`,i_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r_=`#ifdef USE_BATCHING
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
#endif`,s_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c_=`#ifdef USE_IRIDESCENCE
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
#endif`,f_=`#ifdef USE_BUMPMAP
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
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,__=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v_=`#define PI 3.141592653589793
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
} // validated`,y_=`vec3 transformedNormal = objectNormal;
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
#endif`,S_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T_="gl_FragColor = linearToOutputTexel( gl_FragColor );",A_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F_=`#ifdef USE_GRADIENTMAP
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
}`,O_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,H_=`#ifdef USE_ANISOTROPY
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
#endif`,G_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X_=`PhysicalMaterial material;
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
#endif`,$_=`uniform sampler2D dfgLUT;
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
}`,Y_=`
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
#endif`,K_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,j_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sv=`#if defined( USE_POINTS_UV )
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
#endif`,av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ov=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cv=`#if defined( USE_MORPHCOLORS )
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
#endif`,fv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`#ifdef USE_MORPHTARGETS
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
#endif`,dv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_v=`#ifdef USE_NORMALMAP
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
#endif`,vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nv=`float getShadowMask() {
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
}`,Uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fv=`#ifdef USE_SKINNING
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
#endif`,Ov=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bv=`#ifdef USE_SKINNING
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
#endif`,kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vv=`#ifdef USE_TRANSMISSION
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
#endif`,Wv=`#ifdef USE_TRANSMISSION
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zv=`uniform sampler2D t2D;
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform float backgroundBlurriness;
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`#include <common>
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
}`,ny=`#if DEPTH_PACKING == 3200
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
}`,iy=`#define DISTANCE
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
}`,ry=`#define DISTANCE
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`uniform float scale;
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,fy=`uniform vec3 diffuse;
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
}`,uy=`#define LAMBERT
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
}`,dy=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,py=`#define MATCAP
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
}`,my=`#define NORMAL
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
}`,gy=`#define NORMAL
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
}`,xy=`#define PHONG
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
}`,_y=`#define PHONG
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
}`,vy=`#define STANDARD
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
}`,yy=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,My=`#define TOON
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
}`,by=`uniform float size;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Ay=`uniform vec3 color;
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
}`,Ey=`uniform float rotation;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Z0,alphahash_pars_fragment:J0,alphamap_fragment:j0,alphamap_pars_fragment:Q0,alphatest_fragment:e_,alphatest_pars_fragment:t_,aomap_fragment:n_,aomap_pars_fragment:i_,batching_pars_vertex:r_,batching_vertex:s_,begin_vertex:a_,beginnormal_vertex:o_,bsdfs:l_,iridescence_fragment:c_,bumpmap_pars_fragment:f_,clipping_planes_fragment:u_,clipping_planes_pars_fragment:d_,clipping_planes_pars_vertex:h_,clipping_planes_vertex:p_,color_fragment:m_,color_pars_fragment:g_,color_pars_vertex:x_,color_vertex:__,common:v_,defaultnormal_vertex:y_,displacementmap_pars_vertex:S_,displacementmap_vertex:M_,emissivemap_fragment:b_,emissivemap_pars_fragment:w_,colorspace_fragment:T_,colorspace_pars_fragment:A_,envmap_fragment:E_,envmap_common_pars_fragment:C_,envmap_pars_fragment:R_,envmap_pars_vertex:P_,envmap_physical_pars_fragment:H_,envmap_vertex:L_,fog_vertex:I_,fog_pars_vertex:D_,fog_fragment:N_,fog_pars_fragment:U_,gradientmap_pars_fragment:F_,lightmap_pars_fragment:O_,lights_lambert_fragment:B_,lights_lambert_pars_fragment:k_,lights_pars_begin:z_,lights_toon_fragment:G_,lights_toon_pars_fragment:V_,lights_phong_fragment:W_,lights_phong_pars_fragment:q_,lights_physical_fragment:X_,lights_physical_pars_fragment:$_,lights_fragment_begin:Y_,lights_fragment_maps:K_,lights_fragment_end:Z_,lightprobes_pars_fragment:J_,logdepthbuf_fragment:j_,logdepthbuf_pars_fragment:Q_,logdepthbuf_pars_vertex:ev,logdepthbuf_vertex:tv,map_fragment:nv,map_pars_fragment:iv,map_particle_fragment:rv,map_particle_pars_fragment:sv,metalnessmap_fragment:av,metalnessmap_pars_fragment:ov,morphinstance_vertex:lv,morphcolor_vertex:cv,morphnormal_vertex:fv,morphtarget_pars_vertex:uv,morphtarget_vertex:dv,normal_fragment_begin:hv,normal_fragment_maps:pv,normal_pars_fragment:mv,normal_pars_vertex:gv,normal_vertex:xv,normalmap_pars_fragment:_v,clearcoat_normal_fragment_begin:vv,clearcoat_normal_fragment_maps:yv,clearcoat_pars_fragment:Sv,iridescence_pars_fragment:Mv,opaque_fragment:bv,packing:wv,premultiplied_alpha_fragment:Tv,project_vertex:Av,dithering_fragment:Ev,dithering_pars_fragment:Cv,roughnessmap_fragment:Rv,roughnessmap_pars_fragment:Pv,shadowmap_pars_fragment:Lv,shadowmap_pars_vertex:Iv,shadowmap_vertex:Dv,shadowmask_pars_fragment:Nv,skinbase_vertex:Uv,skinning_pars_vertex:Fv,skinning_vertex:Ov,skinnormal_vertex:Bv,specularmap_fragment:kv,specularmap_pars_fragment:zv,tonemapping_fragment:Hv,tonemapping_pars_fragment:Gv,transmission_fragment:Vv,transmission_pars_fragment:Wv,uv_pars_fragment:qv,uv_pars_vertex:Xv,uv_vertex:$v,worldpos_vertex:Yv,background_vert:Kv,background_frag:Zv,backgroundCube_vert:Jv,backgroundCube_frag:jv,cube_vert:Qv,cube_frag:ey,depth_vert:ty,depth_frag:ny,distance_vert:iy,distance_frag:ry,equirect_vert:sy,equirect_frag:ay,linedashed_vert:oy,linedashed_frag:ly,meshbasic_vert:cy,meshbasic_frag:fy,meshlambert_vert:uy,meshlambert_frag:dy,meshmatcap_vert:hy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:xy,meshphong_frag:_y,meshphysical_vert:vy,meshphysical_frag:yy,meshtoon_vert:Sy,meshtoon_frag:My,points_vert:by,points_frag:wy,shadow_vert:Ty,shadow_frag:Ay,sprite_vert:Ey,sprite_frag:Cy},Io=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new no(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vn(5,5,5),s=new hn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Qr});s.uniforms.tEquirect.value=t;let a=new ot(r,s),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Xt),new Zs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},uf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new ot(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ji||e.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ng(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ng(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function df(i,e,t){return new Io(i,{minFilter:Yn,generateMipmaps:e,type:hi,colorSpace:wn,depthBuffer:t})}function sa(i,e,t){return new hn({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:tn,blending:Qr,depthTest:!1,depthWrite:!1})}function tg(i){return sa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ng(i){return sa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ry=256,ig=256,Py=512,Md=class{constructor(e){this._cubeMapGenerator=new uf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Ro(6/s),16),Ry),o=Math.min(2*a,ig),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=df(a,!1,!1),n.texture.minFilter=Xt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ly());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ji||e.mapping===xr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ro(r),ig),Py);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=df(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ly(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Li={basic:{uniforms:Sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Sn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Sn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Sn([Ae.points,Ae.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Sn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Sn([Ae.common,Ae.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Sn([Ae.sprite,Ae.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Sn([Ae.common,Ae.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Sn([Ae.lights,Ae.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Li.physical={uniforms:Sn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var cf={r:0,b:0,g:0},Iy=new Ye,bg=new Ke;bg.set(-1,0,0,0,1,0,0,0,1);function Dy(i,e,t,n,r,s){let a=new Pe(0),o=r===!0?0:1,l,c,f=null,d=0,h=null,u=new WeakMap,p=null;function v(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let g=y.mapping;(g===Ji||g===xr||g===vo||g===yo)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(T):y=e.get(y)}return y}function m(T){let y=T.background,g=u.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},u.set(T,g));let M=T.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==M){let U=y.image;if(!(U&&(y.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new Md(i)),g.renderTarget=p.fromTexture(y,M,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function x(T){let y=!1,g=v(T);g===null?w(a,o):g&&g.isColor&&(w(g,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,y){let g=v(y);g&&g.isCubeTexture?(c===void 0&&(c=new ot(new vn(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:ns(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,U,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bg),c.material.toneMapped=nt.getTransfer(g.colorSpace)!==xt,(f!==g||d!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=g,d=g.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ot(new en(2,2),new hn({name:"BackgroundMaterial",uniforms:ns(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=nt.getTransfer(g.colorSpace)!==xt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||d!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=g,d=g.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,y){T.getRGB(cf,gd(i)),t.buffers.color.setClear(cf.r,cf.g,cf.b,y,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),o=y,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:x,addToRenderList:_,dispose:S}}function Ny(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(P,O,b,L,R){let N=!1,F=d(P,L,b,O);s!==F&&(s=F,c(s.object)),N=u(P,L,b,R),N&&p(P,L,b,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,S(P,O,b,L),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function f(P){return i.deleteVertexArray(P)}function d(P,O,b,L){let R=L.wireframe===!0,N=n[O.id];N===void 0&&(N={},n[O.id]=N);let F=P.isInstancedMesh===!0?P.id:0,G=N[F];G===void 0&&(G={},N[F]=G);let H=G[b.id];H===void 0&&(H={},G[b.id]=H);let I=H[R];return I===void 0&&(I=h(l()),H[R]=I),I}function h(P){let O=[],b=[],L=[];for(let R=0;R<t;R++)O[R]=0,b[R]=0,L[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:b,attributeDivisors:L,object:P,attributes:{},index:null}}function u(P,O,b,L){let R=s.attributes,N=O.attributes,F=0,G=b.getAttributes();for(let H in G)if(G[H].location>=0){let W=R[H],X=N[H];if(X===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),W===void 0||W.attribute!==X||X&&W.data!==X.data)return!0;F++}return s.attributesNum!==F||s.index!==L}function p(P,O,b,L){let R={},N=O.attributes,F=0,G=b.getAttributes();for(let H in G)if(G[H].location>=0){let W=N[H];W===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let X={};X.attribute=W,W&&W.data&&(X.data=W.data),R[H]=X,F++}s.attributes=R,s.attributesNum=F,s.index=L}function v(){let P=s.newAttributes;for(let O=0,b=P.length;O<b;O++)P[O]=0}function m(P){x(P,0)}function x(P,O){let b=s.newAttributes,L=s.enabledAttributes,R=s.attributeDivisors;b[P]=1,L[P]===0&&(i.enableVertexAttribArray(P),L[P]=1),R[P]!==O&&(i.vertexAttribDivisor(P,O),R[P]=O)}function _(){let P=s.newAttributes,O=s.enabledAttributes;for(let b=0,L=O.length;b<L;b++)O[b]!==P[b]&&(i.disableVertexAttribArray(b),O[b]=0)}function w(P,O,b,L,R,N,F){F===!0?i.vertexAttribIPointer(P,O,b,R,N):i.vertexAttribPointer(P,O,b,L,R,N)}function S(P,O,b,L){v();let R=L.attributes,N=b.getAttributes(),F=O.defaultAttributeValues;for(let G in N){let H=N[G];if(H.location>=0){let I=R[G];if(I===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(I=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(I=P.instanceColor)),I!==void 0){let W=I.normalized,X=I.itemSize,le=e.get(I);if(le===void 0)continue;let $=le.buffer,j=le.type,K=le.bytesPerElement,oe=j===i.INT||j===i.UNSIGNED_INT||I.gpuType===wc;if(I.isInterleavedBufferAttribute){let J=I.data,fe=J.isInterleavedBuffer===!0?J.stride:J.itemSize,xe=I.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let ne=0;ne<H.locationSize;ne++)x(H.location+ne,J.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ne=0;ne<H.locationSize;ne++)m(H.location+ne);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ne=0;ne<H.locationSize;ne++)w(H.location+ne,X/H.locationSize,j,W,fe*K,(xe+X/H.locationSize*ne)*K,oe)}else{if(I.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)x(H.location+J,I.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let J=0;J<H.locationSize;J++)m(H.location+J);i.bindBuffer(i.ARRAY_BUFFER,$);for(let J=0;J<H.locationSize;J++)w(H.location+J,X/H.locationSize,j,W,X*K,X/H.locationSize*J*K,oe)}}else if(F!==void 0){let W=F[G];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(H.location,W);break;case 3:i.vertexAttrib3fv(H.location,W);break;case 4:i.vertexAttrib4fv(H.location,W);break;default:i.vertexAttrib1fv(H.location,W)}}}}_()}function T(){U();for(let P in n){let O=n[P];for(let b in O){let L=O[b];for(let R in L){let N=L[R];for(let F in N)f(N[F].object),delete N[F];delete L[R]}}delete n[P]}}function y(P){if(n[P.id]===void 0)return;let O=n[P.id];for(let b in O){let L=O[b];for(let R in L){let N=L[R];for(let F in N)f(N[F].object),delete N[F];delete L[R]}}delete n[P.id]}function g(P){for(let O in n){let b=n[O];for(let L in b){let R=b[L];if(R[P.id]===void 0)continue;let N=R[P.id];for(let F in N)f(N[F].object),delete N[F];delete R[P.id]}}}function M(P){for(let O in n){let b=n[O],L=P.isInstancedMesh===!0?P.id:0,R=b[L];if(R!==void 0){for(let N in R){let F=R[N];for(let G in F)f(F[G].object),delete F[G];delete R[N]}delete b[L],Object.keys(b).length===0&&delete n[O]}}}function U(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:U,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Uy(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let u=0;u<f;u++)h+=c[u];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Fy(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(g){return!(g!==Kn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Cn&&g!==yn&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(ke("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:S,maxSamples:T,samples:y}}function Oy(i){let e=this,t=null,n=0,r=!1,s=!1,a=new li,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||r;return r=h,n=d.length,u},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,u){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,x=i.get(d);if(!r||p===null||p.length===0||s&&!m)s?f(null):c();else{let _=s?0:n,w=_*4,S=x.clippingState||null;l.value=S,S=f(p,h,w,u);for(let T=0;T!==w;++T)S[T]=t[T];x.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,h,u,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let x=u+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,S=u;w!==v;++w,S+=4)a.copy(d[w]).applyMatrix4(_,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var rg=256,By=3,ky=20,wg=256,Tg=16,zy=3,Hy=new z,Gy=new Pe,hf=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Hy}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Gy));let m=new Zs(n,r,f);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=p,e.background=v,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rg,Ro(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===xr?this._setSize(e.image.length===0?rg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=df(e,!1,!1),n=Math.log2(e)-By;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=df(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vy(),this._integrationMaterial=Wy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Tg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-zy)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(wg*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qy());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function Vy(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wg}u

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
	`)}function Wy(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tg}},`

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
	`)}function qy(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ky}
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
	`)}function Xy(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,u=!1){return h==null?null:u?a(h):s(h)}function s(h){if(h&&h.isTexture){let u=h.mapping;if(u===vo||u===yo)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new Io(p.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,p=u===vo||u===yo,v=u===Ji||u===xr;if(p||v){let m=t.get(h),x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new hf(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new hf(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,u){return u===vo?h.mapping=Ji:u===yo&&(h.mapping=xr),h}function l(h){let u=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&u++;return u===p}function c(h){let u=h.target;u.removeEventListener("dispose",c);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function $y(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Xn("WebGLRenderer: "+n+" extension not supported."),r}}}function Yy(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let v=s.get(p);v&&(e.remove(v),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function f(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,w=m.count>=65535?Vs:Gs,S=new w(Math.ceil(_/3)*6,1),T=S.array;if(v!==null){let g=v.array;x=v.version;for(let M=0,U=0;M<_;M+=3){let E=g[M+0],P=g[M+1],O=g[M+2];T[U++]=E,T[U++]=P,T[U++]=P,T[U++]=O,T[U++]=O,T[U++]=E}}else{x=m.version;for(let g=0,M=0;g<_;g+=3){let U=g+0,E=g+1,P=g+2;T[M++]=U,T[M++]=E,T[M++]=E,T[M++]=P,T[M++]=P,T[M++]=U}}S.version=x;let y=s.get(p);y&&e.remove(y),s.set(p,S)}function h(p){let v=s.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return s.get(p)}function u(){for(let p in r){let v=r[p].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:h,dispose:u}}function Ky(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,s,d*a),t.update(h,n,1)}function c(d,h,u){u!==0&&(i.drawElementsInstanced(n,h,s,d*a,u),t.update(h,n,u))}function f(d,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,u);let v=0;for(let m=0;m<u;m++)v+=h[m];t.update(v,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Zy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Jy(i,e,t){let n=new WeakMap,r=new lt;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let U=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;u===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let S=o.attributes.position.count*w,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let y=new Float32Array(S*T*4*d),g=new Ya(y,S,T,d);g.type=yn,g.needsUpdate=!0;let M=w*4;for(let E=0;E<d;E++){let P=m[E],O=x[E],b=_[E],L=S*T*4*E;for(let R=0;R<P.count;R++){let N=R*M;u===!0&&(r.fromBufferAttribute(P,R),y[L+N+0]=r.x,y[L+N+1]=r.y,y[L+N+2]=r.z,y[L+N+3]=0),p===!0&&(r.fromBufferAttribute(O,R),y[L+N+4]=r.x,y[L+N+5]=r.y,y[L+N+6]=r.z,y[L+N+7]=0),v===!0&&(r.fromBufferAttribute(b,R),y[L+N+8]=r.x,y[L+N+9]=r.y,y[L+N+10]=r.z,y[L+N+11]=b.itemSize===4?r.w:1)}}h={count:d,texture:g,size:new Te(S,T)},n.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function jy(i,e,t,n,r){let s=new WeakMap;function a(c){let f=r.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==f&&(u.update(),s.set(u,f))}return h}function o(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var Qy={[Xu]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[Ku]:"ACES_FILMIC_TONE_MAPPING",[Ju]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[Zu]:"CUSTOM_TONE_MAPPING"};function eS(i,e,t,n,r,s){let a=new Fn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Mt;f.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ut([0,2,0,0,2,0],2));let d=new dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ot(f,d),u=new Zr(-1,1,1,-1,0,1),p=null,v=null,m=!1,x,_=null,w=[],S=!1,T=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),l!==null&&l.setSize(y,g);for(let M=0;M<w.length;M++){let U=w[M];U.setSize&&U.setSize(y,g)}},this.setEffects=function(y){w=y,S=w.length>0&&w[0].isRenderPass===!0;let g=a.width,M=a.height;w.length>0&&o===null&&(o=new Fn(g,M,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(g,M,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let U=r===!0&&w.some(E=>E.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Wi(g,M),s===!0&&(c.format=Ci,c.type=ts)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let E=0;E<w.length;E++){let P=w[E];P.setSize&&P.setSize(g,M),U&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(y,g){if(m||y.toneMapping===Ei&&w.length===0)return!1;if(_=g,g!==null){let M=g.width,U=g.height;(a.width!==M||a.height!==U)&&this.setSize(M,U)}return S===!1&&y.setRenderTarget(a),x=y.toneMapping,y.toneMapping=Ei,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=x,m=!0;let g=performance.now(),M=(g-T)/1e3;T=g;let U=a,E=o;for(let P=0;P<w.length;P++){let O=w[P];O.enabled!==!1&&(O.render(y,E,U,M),O.needsSwap!==!1&&(U=E,E=E===o?l:o))}if(p!==y.outputColorSpace||v!==y.toneMapping){p=y.outputColorSpace,v=y.toneMapping,d.defines={},nt.getTransfer(p)===xt&&(d.defines.SRGB_TRANSFER="");let P=Qy[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,y.setRenderTarget(_),y.render(h,u),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}var Ag=new Ot,Eg=new Wi(1,1),Cg=new io(1),Rg=new Ya,Pg=new tc,Lg=new no,sg=[],ag=[],og=new Float32Array(16),lg=new Float32Array(9),cg=new Float32Array(4);function aa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=sg[r];if(s===void 0&&(s=new Float32Array(r),sg[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function mf(i,e){let t=ag[e];t===void 0&&(t=new Int32Array(e),ag[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function tS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function nS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function iS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function rS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function sS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;cg.set(n),i.uniformMatrix2fv(this.addr,!1,cg),sn(t,n)}}function aS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;lg.set(n),i.uniformMatrix3fv(this.addr,!1,lg),sn(t,n)}}function oS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;og.set(n),i.uniformMatrix4fv(this.addr,!1,og),sn(t,n)}}function lS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function fS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function uS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function dS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function pS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function mS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function gf(i){return i.version===0&&(i.compareFunction=cd,i.needsUpdate=!0),i}function gS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=gf(Eg):s=Ag,t.setTexture2D(e||s,r)}function xS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Pg,r)}function _S(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=gf(Cg):s=Lg,t.setTextureCube(e||s,r)}function vS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Rg,r)}function yS(i){switch(i){case 5126:return tS;case 35664:return nS;case 35665:return iS;case 35666:return rS;case 35674:return sS;case 35675:return aS;case 35676:return oS;case 5124:case 35670:return lS;case 35667:case 35671:return cS;case 35668:case 35672:return fS;case 35669:case 35673:return uS;case 5125:return dS;case 36294:return hS;case 36295:return pS;case 36296:return mS;case 35678:case 36198:case 36298:case 36306:case 35682:return gS;case 35679:case 36299:case 36307:return xS;case 35680:case 36300:case 36308:case 36293:return _S;case 36289:case 36303:case 36311:case 36292:return vS}}function SS(i,e){i.uniform1fv(this.addr,e)}function MS(i,e){let t=aa(e,this.size,2);i.uniform2fv(this.addr,t)}function bS(i,e){let t=aa(e,this.size,3);i.uniform3fv(this.addr,t)}function wS(i,e){let t=aa(e,this.size,4);i.uniform4fv(this.addr,t)}function TS(i,e){let t=aa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function AS(i,e){let t=aa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ES(i,e){let t=aa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function CS(i,e){i.uniform1iv(this.addr,e)}function RS(i,e){i.uniform2iv(this.addr,e)}function PS(i,e){i.uniform3iv(this.addr,e)}function LS(i,e){i.uniform4iv(this.addr,e)}function IS(i,e){i.uniform1uiv(this.addr,e)}function DS(i,e){i.uniform2uiv(this.addr,e)}function NS(i,e){i.uniform3uiv(this.addr,e)}function US(i,e){i.uniform4uiv(this.addr,e)}function FS(i,e,t){let n=this.cache,r=e.length,s=mf(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=gf(Eg):a=Ag;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function OS(i,e,t){let n=this.cache,r=e.length,s=mf(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Pg,s[a])}function BS(i,e,t){let n=this.cache,r=e.length,s=mf(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=gf(Cg):a=Lg;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function kS(i,e,t){let n=this.cache,r=e.length,s=mf(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Rg,s[a])}function zS(i){switch(i){case 5126:return SS;case 35664:return MS;case 35665:return bS;case 35666:return wS;case 35674:return TS;case 35675:return AS;case 35676:return ES;case 5124:case 35670:return CS;case 35667:case 35671:return RS;case 35668:case 35672:return PS;case 35669:case 35673:return LS;case 5125:return IS;case 36294:return DS;case 36295:return NS;case 36296:return US;case 35678:case 36198:case 36298:case 36306:case 35682:return FS;case 35679:case 36299:case 36307:return OS;case 35680:case 36300:case 36308:case 36293:return BS;case 36289:case 36303:case 36311:case 36292:return kS}}var bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yS(t.type)}},wd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zS(t.type)}},Td=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},yd=/(\w+)(\])?(\[|\.)?/g;function fg(i,e){i.seq.push(e),i.map[e.id]=e}function HS(i,e,t){let n=i.name,r=n.length;for(yd.lastIndex=0;;){let s=yd.exec(n),a=yd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){fg(t,c===void 0?new bd(o,i,e):new wd(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Td(o),fg(t,d)),t=d}}}var ra=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);HS(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function ug(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var GS=37297,VS=0;function WS(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var dg=new Ke;function qS(i){nt._getMatrix(dg,nt.workingColorSpace,i);let e=`mat3( ${dg.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Xa:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+WS(i.getShaderSource(e),o)}else return s}function XS(i,e){let t=qS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $S={[Xu]:"Linear",[$u]:"Reinhard",[Yu]:"Cineon",[Ku]:"ACESFilmic",[Ju]:"AgX",[ju]:"Neutral",[Zu]:"Custom"};function YS(i,e){let t=$S[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ff=new z;function KS(){nt.getLuminanceCoefficients(ff);let i=ff.x.toFixed(4),e=ff.y.toFixed(4),t=ff.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function JS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Lo(i){return i!==""}function pg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var QS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(i){return i.replace(QS,eM)}function eM(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ad(t)}var tM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gg(i){return i.replace(tM,nM)}function nM(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var iM={[jr]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function rM(i){return iM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sM={[xr]:"ENVMAP_MODE_REFRACTION"};function aM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oM={[_o]:"ENVMAP_BLENDING_MULTIPLY",[Lm]:"ENVMAP_BLENDING_MIX",[Im]:"ENVMAP_BLENDING_ADD"};function lM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":oM[i.combine]||"ENVMAP_BLENDING_NONE"}function cM(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=rM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=aM(t),d=lM(t),h=ZS(t),u=JS(s),p=r.createProgram(),v,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Lo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Lo).join(`
`),m.length>0&&(m+=`
`)):(v=[xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),m=[xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?YS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,XS("linearToOutputTexel",t.outputColorSpace),KS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),a=Ad(a),a=pg(a,t),a=mg(a,t),o=Ad(o),o=pg(o,t),o=mg(o,t),a=gg(a),o=gg(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+v+a,w=x+m+o,S=ug(r,r.VERTEX_SHADER,_),T=ug(r,r.FRAGMENT_SHADER,w);r.attachShader(p,S),r.attachShader(p,T),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function y(E){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(p)||"",O=r.getShaderInfoLog(S)||"",b=r.getShaderInfoLog(T)||"",L=P.trim(),R=O.trim(),N=b.trim(),F=!0,G=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,S,T);else{let H=hg(r,S,"vertex"),I=hg(r,T,"fragment");Ve("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+H+`
`+I)}else L!==""?ke("WebGLProgram: Program Info Log:",L):(R===""||N==="")&&(G=!1);G&&(E.diagnostics={runnable:F,programLog:L,vertexShader:{log:R,prefix:v},fragmentShader:{log:N,prefix:m}})}r.deleteShader(S),r.deleteShader(T),g=new ra(r,p),M=jS(r,p)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(p,GS)),U},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=VS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}var fM=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cd(e),t.set(e,n)),n}},Cd=class{constructor(e){this.id=fM++,this.code=e,this.usedTimes=0}};function uM(i){return i===_r||i===Ao||i===Eo}function dM(i,e,t,n,r,s){let a=new Ka,o=new Ed,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,M,U,E,P,O){let b=E.fog,L=P.geometry,R=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=e.get(g.envMap||R,N),G=h[g.type],H=n.precision;g.precision!==null&&(H=n.getMaxPrecision(g.precision),H!==g.precision&&ke("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let I=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=I!==void 0?I.length:0,X=0;L.morphAttributes.position!==void 0&&(X=1),L.morphAttributes.normal!==void 0&&(X=2),L.morphAttributes.color!==void 0&&(X=3);let le,$,j,K;if(G){let we=Li[G];le=we.vertexShader,$=we.fragmentShader}else{le=g.vertexShader,$=g.fragmentShader;let we=o.getVertexShaderStage(g),Qe=o.getFragmentShaderStage(g);o.update(g,we,Qe),j=we.id,K=Qe.id}let oe=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),fe=P.isInstancedMesh===!0,xe=P.isBatchedMesh===!0,ne=!!g.map,ue=!!g.matcap,Le=!!F,Ue=Le&&F.isPMREMTexture===!0,Ie=!!g.aoMap,je=!!g.lightMap,ht=!!g.bumpMap&&g.wireframe===!1,Ze=!!g.normalMap,At=!!g.displacementMap,rt=!!g.emissiveMap,Yt=!!g.metalnessMap,Vt=!!g.roughnessMap,an=g.anisotropy>0,q=g.clearcoat>0,Wt=g.diffuseRoughness>0,We=g.dispersion>0,gt=g.retroreflectivity>0,ee=g.iridescence>0,$e=g.sheen>0,Ce=g.transmission>0,Re=an&&!!g.anisotropyMap,D=q&&!!g.clearcoatMap,A=q&&!!g.clearcoatNormalMap,Y=q&&!!g.clearcoatRoughnessMap,ce=Wt&&!!g.diffuseRoughnessMap,ie=ee&&!!g.iridescenceMap,me=ee&&!!g.iridescenceThicknessMap,ge=$e&&!!g.sheenColorMap,ae=$e&&!!g.sheenRoughnessMap,re=!!g.specularMap,pe=!!g.specularColorMap,ve=!!g.specularIntensityMap,k=Ce&&!!g.transmissionMap,se=Ce&&!!g.thicknessMap,de=!!g.gradientMap,_e=!!g.alphaMap,Me=g.alphaTest>0,be=!!g.alphaHash,qe=!!g.extensions,he=Ei;g.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(he=i.toneMapping);let Je=Ue?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Be={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:le,fragmentShader:$,defines:g.defines,customVertexShaderID:j,customFragmentShaderID:K,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:xe,batchingColor:xe&&P._colorsTexture!==null,instancing:fe,instancingColor:fe&&P.instanceColor!==null,instancingMorph:fe&&P.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ne,matcap:ue,envMap:Le,envMapMode:Le&&F.mapping,envMapPMREM:Ue,envMapMaxLod:Ue?Je.length-1:null,envMapSize:Ue?Je[0].width:null,aoMap:Ie,lightMap:je,bumpMap:ht,normalMap:Ze,displacementMap:At,emissiveMap:rt,normalMapObjectSpace:Ze&&g.normalMapType===km,normalMapTangentSpace:Ze&&g.normalMapType===ia,packedNormalMap:Ze&&g.normalMapType===ia&&uM(g.normalMap.format),metalnessMap:Yt,roughnessMap:Vt,anisotropy:an,anisotropyMap:Re,clearcoat:q,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:Y,diffuseRoughness:Wt,diffuseRoughnessMap:ce,dispersion:We,retroreflection:gt,iridescence:ee,iridescenceMap:ie,iridescenceThicknessMap:me,sheen:$e,sheenColorMap:ge,sheenRoughnessMap:ae,specularMap:re,specularColorMap:pe,specularIntensityMap:ve,transmission:Ce,transmissionMap:k,thicknessMap:se,gradientMap:de,opaque:g.transparent===!1&&g.blending===js&&g.alphaToCoverage===!1,alphaMap:_e,alphaTest:Me,alphaHash:be,combine:g.combine,mapUv:ne&&u(g.map.channel),aoMapUv:Ie&&u(g.aoMap.channel),lightMapUv:je&&u(g.lightMap.channel),bumpMapUv:ht&&u(g.bumpMap.channel),normalMapUv:Ze&&u(g.normalMap.channel),displacementMapUv:At&&u(g.displacementMap.channel),emissiveMapUv:rt&&u(g.emissiveMap.channel),metalnessMapUv:Yt&&u(g.metalnessMap.channel),roughnessMapUv:Vt&&u(g.roughnessMap.channel),anisotropyMapUv:Re&&u(g.anisotropyMap.channel),clearcoatMapUv:D&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:me&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:ae&&u(g.sheenRoughnessMap.channel),specularMapUv:re&&u(g.specularMap.channel),specularColorMapUv:pe&&u(g.specularColorMap.channel),specularIntensityMapUv:ve&&u(g.specularIntensityMap.channel),transmissionMapUv:k&&u(g.transmissionMap.channel),thicknessMapUv:se&&u(g.thicknessMap.channel),alphaMapUv:_e&&u(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ze||an),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(ne||_e),fog:!!b,useFog:g.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&Ze===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:X,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:ne&&g.map.isVideoTexture===!0&&nt.getTransfer(g.map.colorSpace)===xt,decodeVideoTextureEmissive:rt&&g.emissiveMap.isVideoTexture===!0&&nt.getTransfer(g.emissiveMap.colorSpace)===xt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ut,flipSided:g.side===tn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:qe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&g.extensions.multiDraw===!0||xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function v(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)M.push(U),M.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(m(M,g),x(M,g)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function x(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let M=h[g.type],U;if(M){let E=Li[M];U=jm.clone(E.uniforms)}else U=g.uniforms;return U}function w(g,M){let U=f.get(M);return U!==void 0?++U.usedTimes:(U=new cM(i,M,g,r),c.push(U),f.set(M,U)),U}function S(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:y}}function hM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function pM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _g(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vg(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,p,v,m,x){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:u,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:x},i[e]=_):(_.id=h.id,_.object=h,_.geometry=u,_.material=p,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=m,_.group=x),e++,_}function l(h,u,p,v,m,x,_){_.reversedDepth===!0&&(m=-m);let w=o(h,u,p,v,m,x);p.transmission>0?n.push(w):p.transparent===!0?r.push(w):t.push(w)}function c(h,u,p,v,m,x){let _=o(h,u,p,v,m,x);p.transmission>0?n.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function f(h,u){t.length>1&&t.sort(h||pM),n.length>1&&n.sort(u||_g),r.length>1&&r.sort(u||_g)}function d(){for(let h=e,u=i.length;h<u;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:f}}function mM(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new vg,i.set(n,[a])):r>=s.length?(a=new vg,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function gM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Pe};break;case"SpotLight":t={position:new z,direction:new z,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function xM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _M=0;function vM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function yM(i){let e=new gM,t=xM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new z,s=new Ye,a=new Ye;function o(c){let f=0,d=0,h=0,u=0,p=0,v=0,m=0,x=0,_=0,w=0,S=0,T=0,y=0,g=0,M=0,U=0;c.sort(vM);for(let P=0,O=c.length;P<O;P++){let b=c[P],L=b.color,R=b.intensity,N=b.distance,F=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===_r?F=b.shadow.map.texture:F=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)f+=L.r*R,d+=L.g*R,h+=L.b*R;else if(b.isSunLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let H=b.shadow,I=t.get(b);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=I,n.sunShadowMap[p]=F;let W=H.getViewportCount();for(let X=0;X<W;X++)n.sunShadowMatrix[v+X]=H.getMatrix(X),n.sunShadowCascade[v+X]=H._cascadeData[X];v+=W,p++}n.sun[u]=G,u++}else if(b.isDirectionalLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let H=b.shadow,I=t.get(b);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,n.directionalShadow[m]=I,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=b.shadow.matrix,T++}n.directional[m]=G,m++}else if(b.isSpotLight){let G=e.get(b);G.position.setFromMatrixPosition(b.matrixWorld),G.color.copy(L).multiplyScalar(R),G.distance=N,G.coneCos=Math.cos(b.angle),G.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),G.decay=b.decay,n.spot[_]=G;let H=b.shadow;if(b.map&&(n.spotLightMap[M]=b.map,M++,H.updateMatrices(b),b.castShadow&&U++),n.spotLightMatrix[_]=H.matrix,b.castShadow){let I=t.get(b);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,n.spotShadow[_]=I,n.spotShadowMap[_]=F,g++}_++}else if(b.isRectAreaLight){let G=e.get(b);G.color.copy(L).multiplyScalar(R),G.halfWidth.set(b.width*.5,0,0),G.halfHeight.set(0,b.height*.5,0),n.rectArea[w]=G,w++}else if(b.isPointLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),G.distance=b.distance,G.decay=b.decay,b.castShadow){let H=b.shadow,I=t.get(b);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,I.shadowCameraNear=H.camera.near,I.shadowCameraFar=H.camera.far,n.pointShadow[x]=I,n.pointShadowMap[x]=F,n.pointShadowMatrix[x]=b.shadow.matrix,y++}n.point[x]=G,x++}else if(b.isHemisphereLight){let G=e.get(b);G.skyColor.copy(b.color).multiplyScalar(R),G.groundColor.copy(b.groundColor).multiplyScalar(R),n.hemi[S]=G,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let E=n.hash;(E.sunLength!==u||E.directionalLength!==m||E.pointLength!==x||E.spotLength!==_||E.rectAreaLength!==w||E.hemiLength!==S||E.numSunShadows!==p||E.numDirectionalShadows!==T||E.numPointShadows!==y||E.numSpotShadows!==g||E.numSpotMaps!==M)&&(n.sun.length=u,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=x,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-U,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=U,E.sunLength=u,E.directionalLength=m,E.pointLength=x,E.spotLength=_,E.rectAreaLength=w,E.hemiLength=S,E.numSunShadows=p,E.numDirectionalShadows=T,E.numPointShadows=y,E.numSpotShadows=g,E.numSpotMaps=M,n.version=_M++)}function l(c,f){let d=0,h=0,u=0,p=0,v=0,m=0,x=f.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let S=c[_];if(S.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),d++}else if(S.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(x),h++}else if(S.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(x),p++}else if(S.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),a.identity(),s.copy(S.matrixWorld),s.premultiply(x),a.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),u++}else if(S.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function yg(i){let e=new yM(i),t=[],n=[],r=[];function s(d){f.camera=d,t.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function SM(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new yg(i),e.set(r,[o])):s>=a.length?(o=new yg(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var MM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bM=`uniform sampler2D shadow_pass;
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
}`,wM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],TM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Sg=new Ye,Po=new z,Sd=new z;function AM(i,e,t){let n=new hr,r=new Te,s=new Te,a=new lt,o=new hc,l=new pc,c={},f=t.maxTextureSize,d={[Ai]:tn,[tn]:Ai,[Ut]:Ut},h=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:MM,fragmentShader:bM}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let p=new Mt;p.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ot(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let x=this.type;this.render=function(y,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===dm&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);let U=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Qr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let b=x!==this.type;b&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(R=>R.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,R=y.length;L<R;L++){let N=y[L],F=N.shadow;if(F===void 0){ke("WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let G=F.getFrameExtents();r.multiply(G),s.copy(F.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/G.x),r.x=s.x*G.x,F.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/G.y),r.y=s.y*G.y,F.mapSize.y=s.y));let H=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||b===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Js){if(N.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Fn(r.x,r.y,{format:_r,type:hi,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),F.map.texture.name=N.name+".shadowMap",F.map.depthTexture=new Wi(r.x,r.y,yn),F.map.depthTexture.name=N.name+".shadowMapDepth",F.map.depthTexture.format=Mi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Rt,F.map.depthTexture.magFilter=Rt}else N.isPointLight?(F.map=new Io(r.x),F.map.depthTexture=new io(r.x,di)):(F.map=new Fn(r.x,r.y),F.map.depthTexture=new Wi(r.x,r.y,di)),F.map.depthTexture.name=N.name+".shadowMap",F.map.depthTexture.format=Mi,this.type===jr?(F.map.depthTexture.compareFunction=H?ld:od,F.map.depthTexture.minFilter=Xt,F.map.depthTexture.magFilter=Xt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Rt,F.map.depthTexture.magFilter=Rt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);let I=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();N.isPointLight!==!0&&F.updateMatrices(N,M);let W=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let X=0;X<I;X++){let le=F.getCamera(X);if(N.isPointLight){let $=F.camera,j=F.matrix,K=N.distance||$.far;K!==$.far&&($.far=K,$.updateProjectionMatrix()),Po.setFromMatrixPosition(N.matrixWorld),$.position.copy(Po),Sd.copy($.position),Sd.add(wM[X]),$.up.copy(TM[X]),$.lookAt(Sd),$.updateMatrixWorld(),j.makeTranslation(-Po.x,-Po.y,-Po.z),Sg.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Sg,$.coordinateSystem,$.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,X),i.clear();else{X===0&&(i.setRenderTarget(F.map),i.clear());let $=F.getViewport(X);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),O.viewport(a)}n=F.getFrustum(X),S(g,M,le,N,W,this.type)}F.isPointLightShadow!==!0&&this.type===Js&&_(F,M),F.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(U,E,P)};function _(y,g){let M=e.update(v);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new Fn(r.x,r.y,{format:_r,type:hi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,M,h,v,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,M,u,v,null)}function w(y,g,M,U){let E=null,P=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)E=P;else if(E=M.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=E.uuid,b=g.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let R=L[b];R===void 0&&(R=E.clone(),L[b]=R,g.addEventListener("dispose",T)),E=R}if(E.visible=g.visible,E.wireframe=g.wireframe,U===Js?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:d[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=i.properties.get(E);O.light=M}return E}function S(y,g,M,U,E,P){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===Js)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let L=e.update(y),R=y.material;if(Array.isArray(R)){let N=L.groups;for(let F=0,G=N.length;F<G;F++){let H=N[F],I=R[H.materialIndex];if(I&&I.visible){let W=w(y,I,U,P);y.onBeforeShadow(i,y,g,M,L,W,H),i.renderBufferDirect(M,null,L,W,y,H),y.onAfterShadow(i,y,g,M,L,W,H)}}}else if(R.visible){let N=w(y,R,U,P);y.onBeforeShadow(i,y,g,M,L,N,null),i.renderBufferDirect(M,null,L,N,y,null),y.onAfterShadow(i,y,g,M,L,N,null)}}let b=y.children;for(let L=0,R=b.length;L<R;L++)S(b[L],g,M,U,E,P)}function T(y){y.target.removeEventListener("dispose",T);for(let M in c){let U=c[M],E=y.target.uuid;E in U&&(U[E].dispose(),delete U[E])}}}function EM(i,e){function t(){let k=!1,se=new lt,de=null,_e=new lt(0,0,0,0);return{setMask:function(Me){de!==Me&&!k&&(i.colorMask(Me,Me,Me,Me),de=Me)},setLocked:function(Me){k=Me},setClear:function(Me,be,qe,he,Je){Je===!0&&(Me*=he,be*=he,qe*=he),se.set(Me,be,qe,he),_e.equals(se)===!1&&(i.clearColor(Me,be,qe,he),_e.copy(se))},reset:function(){k=!1,de=null,_e.set(-1,0,0,0)}}}function n(){let k=!1,se=!1,de=null,_e=null,Me=null;return{setReversed:function(be){if(se!==be){let qe=e.get("EXT_clip_control");be?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),se=be;let he=Me;Me=null,this.setClear(he)}},getReversed:function(){return se},setTest:function(be){be?J(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(be){de!==be&&!k&&(i.depthMask(be),de=be)},setFunc:function(be){if(se&&(be=Km[be]),_e!==be){switch(be){case Xl:i.depthFunc(i.NEVER);break;case $l:i.depthFunc(i.ALWAYS);break;case Yl:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case Kl:i.depthFunc(i.EQUAL);break;case Zl:i.depthFunc(i.GEQUAL);break;case Jl:i.depthFunc(i.GREATER);break;case jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=be}},setLocked:function(be){k=be},setClear:function(be){Me!==be&&(Me=be,se&&(be=1-be),i.clearDepth(be))},reset:function(){k=!1,de=null,_e=null,Me=null,se=!1}}}function r(){let k=!1,se=null,de=null,_e=null,Me=null,be=null,qe=null,he=null,Je=null;return{setTest:function(Be){k||(Be?J(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Be){se!==Be&&!k&&(i.stencilMask(Be),se=Be)},setFunc:function(Be,we,Qe){(de!==Be||_e!==we||Me!==Qe)&&(i.stencilFunc(Be,we,Qe),de=Be,_e=we,Me=Qe)},setOp:function(Be,we,Qe){(be!==Be||qe!==we||he!==Qe)&&(i.stencilOp(Be,we,Qe),be=Be,qe=we,he=Qe)},setLocked:function(Be){k=Be},setClear:function(Be){Je!==Be&&(i.clearStencil(Be),Je=Be)},reset:function(){k=!1,se=null,de=null,_e=null,Me=null,be=null,qe=null,he=null,Je=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,f={},d={},h={},u=new WeakMap,p=[],v=null,m=!1,x=null,_=null,w=null,S=null,T=null,y=null,g=null,M=new Pe(0,0,0),U=0,E=!1,P=null,O=null,b=null,L=null,R=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=G>=2);let I=null,W={},X=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),$=new lt().fromArray(X),j=new lt().fromArray(le);function K(k,se,de,_e){let Me=new Uint8Array(4),be=i.createTexture();i.bindTexture(k,be),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<de;qe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(se+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return be}let oe={};oe[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Us),Ze(!1),At(zu),J(i.CULL_FACE),je(Qr);function J(k){f[k]!==!0&&(i.enable(k),f[k]=!0)}function fe(k){f[k]!==!1&&(i.disable(k),f[k]=!1)}function xe(k,se){return k===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===se&&h[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),h[i.DRAW_FRAMEBUFFER]=se,h[i.READ_FRAMEBUFFER]=se,!0):h[k]===se?!1:(i.bindFramebuffer(k,se),h[k]=se,!0)}function ne(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),h[k]||null}function ue(k,se){let de=p,_e=!1;if(k){de=u.get(se),de===void 0&&(de=[],u.set(se,de));let Me=k.textures;if(de.length!==Me.length||de[0]!==i.COLOR_ATTACHMENT0){for(let be=0,qe=Me.length;be<qe;be++)de[be]=i.COLOR_ATTACHMENT0+be;de.length=Me.length,_e=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,_e=!0);_e&&i.drawBuffers(de)}function Le(k){return v!==k?(i.useProgram(k),v=k,!0):!1}let Ue={[es]:i.FUNC_ADD,[pm]:i.FUNC_SUBTRACT,[mm]:i.FUNC_REVERSE_SUBTRACT};Ue[gm]=i.MIN,Ue[xm]=i.MAX;let Ie={[_m]:i.ZERO,[vm]:i.ONE,[ym]:i.SRC_COLOR,[Wu]:i.SRC_ALPHA,[Am]:i.SRC_ALPHA_SATURATE,[wm]:i.DST_COLOR,[Mm]:i.DST_ALPHA,[Sm]:i.ONE_MINUS_SRC_COLOR,[qu]:i.ONE_MINUS_SRC_ALPHA,[Tm]:i.ONE_MINUS_DST_COLOR,[bm]:i.ONE_MINUS_DST_ALPHA,[Em]:i.CONSTANT_COLOR,[Cm]:i.ONE_MINUS_CONSTANT_COLOR,[Rm]:i.CONSTANT_ALPHA,[Pm]:i.ONE_MINUS_CONSTANT_ALPHA};function je(k,se,de,_e,Me,be,qe,he,Je,Be){if(k===Qr){m===!0&&(fe(i.BLEND),m=!1);return}if(m===!1&&(J(i.BLEND),m=!0),k!==hm){if(k!==x||Be!==E){if((_!==es||T!==es)&&(i.blendEquation(i.FUNC_ADD),_=es,T=es),Be)switch(k){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFunc(i.ONE,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",k);break}else switch(k){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gu:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",k);break}w=null,S=null,y=null,g=null,M.set(0,0,0),U=0,x=k,E=Be}return}Me=Me||se,be=be||de,qe=qe||_e,(se!==_||Me!==T)&&(i.blendEquationSeparate(Ue[se],Ue[Me]),_=se,T=Me),(de!==w||_e!==S||be!==y||qe!==g)&&(i.blendFuncSeparate(Ie[de],Ie[_e],Ie[be],Ie[qe]),w=de,S=_e,y=be,g=qe),(he.equals(M)===!1||Je!==U)&&(i.blendColor(he.r,he.g,he.b,Je),M.copy(he),U=Je),x=k,E=!1}function ht(k,se){k.side===Ut?fe(i.CULL_FACE):J(i.CULL_FACE);let de=k.side===tn;se&&(de=!de),Ze(de),k.blending===js&&k.transparent===!1?je(Qr):je(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let _e=k.stencilWrite;o.setTest(_e),_e&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Yt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(k){P!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),P=k)}function At(k){k!==fm?(J(i.CULL_FACE),k!==O&&(k===zu?i.cullFace(i.BACK):k===um?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),O=k}function rt(k){k!==b&&(F&&i.lineWidth(k),b=k)}function Yt(k,se,de){k?(J(i.POLYGON_OFFSET_FILL),(L!==se||R!==de)&&(L=se,R=de,a.getReversed()&&(se=-se,de=-de),i.polygonOffset(se,de))):fe(i.POLYGON_OFFSET_FILL)}function Vt(k){k?J(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function an(k){k===void 0&&(k=i.TEXTURE0+N-1),I!==k&&(i.activeTexture(k),I=k)}function q(k,se,de){de===void 0&&(I===null?de=i.TEXTURE0+N-1:de=I);let _e=W[de];_e===void 0&&(_e={type:void 0,texture:void 0},W[de]=_e),(_e.type!==k||_e.texture!==se)&&(I!==de&&(i.activeTexture(de),I=de),i.bindTexture(k,se||oe[k]),_e.type=k,_e.texture=se)}function Wt(){let k=W[I];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function ee(){try{i.texSubImage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function $e(){try{i.texSubImage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function D(){try{i.texStorage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function A(){try{i.texStorage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function Y(){try{i.texImage2D(...arguments)}catch(k){Ve("WebGLState:",k)}}function ce(){try{i.texImage3D(...arguments)}catch(k){Ve("WebGLState:",k)}}function ie(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function me(k,se){d[k]!==se&&(i.pixelStorei(k,se),d[k]=se)}function ge(k){$.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),$.copy(k))}function ae(k){j.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function re(k,se){let de=c.get(se);de===void 0&&(de=new WeakMap,c.set(se,de));let _e=de.get(k);_e===void 0&&(_e=i.getUniformBlockIndex(se,k.name),i.uniformBlockBinding(se,_e,_e),de.set(k,_e))}function pe(k,se,de){let Me=c.get(se).get(k);l[Me]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,de),l[Me]=de)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},I=null,W={},h={},l={},u=new WeakMap,p=[],v=null,m=!1,x=null,_=null,w=null,S=null,T=null,y=null,g=null,M=new Pe(0,0,0),U=0,E=!1,P=null,O=null,b=null,L=null,R=null,$.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:fe,bindFramebuffer:xe,getBoundFramebuffer:ne,drawBuffers:ue,useProgram:Le,setBlending:je,setMaterial:ht,setFlipSided:Ze,setCullFace:At,setLineWidth:rt,setPolygonOffset:Yt,setScissorTest:Vt,activeTexture:an,bindTexture:q,unbindTexture:Wt,compressedTexImage2D:We,compressedTexImage3D:gt,texImage2D:Y,texImage3D:ce,pixelStorei:me,getParameter:ie,updateUBOMapping:re,uniformBlockBinding:pe,texStorage2D:D,texStorage3D:A,texSubImage2D:ee,texSubImage3D:$e,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Re,scissor:ge,viewport:ae,reset:ve}}function CM(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,f=new WeakMap,d=new Set,h,u=new WeakMap,p=new Set,v=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,A){return m?new OffscreenCanvas(D,A):Os("canvas")}function _(D,A,Y){let ce=1,ie=Re(D);if((ie.width>Y||ie.height>Y)&&(ce=Y/Math.max(ie.width,ie.height)),ce<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let me=Math.floor(ce*ie.width),ge=Math.floor(ce*ie.height);h===void 0&&(h=x(me,ge));let ae=A?x(me,ge):h;return ae.width=me,ae.height=ge,ae.getContext("2d").drawImage(D,0,0,me,ge),ke("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+me+"x"+ge+")."),ae}else return"data"in D&&ke("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),D;return D}function w(D){return D.type===yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function S(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,A,Y,ce,ie,me=!1){if(D!==null){if(i[D]!==void 0)return i[D];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ge;ce&&(ge=e.get("EXT_texture_norm16"),ge||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=A;if(A===i.RED&&(Y===i.FLOAT&&(ae=i.R32F),Y===i.HALF_FLOAT&&(ae=i.R16F),Y===i.UNSIGNED_BYTE&&(ae=i.R8),Y===i.UNSIGNED_SHORT&&ge&&(ae=ge.R16_EXT),Y===i.SHORT&&ge&&(ae=ge.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ae=i.R8UI),Y===i.UNSIGNED_SHORT&&(ae=i.R16UI),Y===i.UNSIGNED_INT&&(ae=i.R32UI),Y===i.BYTE&&(ae=i.R8I),Y===i.SHORT&&(ae=i.R16I),Y===i.INT&&(ae=i.R32I)),A===i.RG&&(Y===i.FLOAT&&(ae=i.RG32F),Y===i.HALF_FLOAT&&(ae=i.RG16F),Y===i.UNSIGNED_BYTE&&(ae=i.RG8),Y===i.UNSIGNED_SHORT&&ge&&(ae=ge.RG16_EXT),Y===i.SHORT&&ge&&(ae=ge.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ae=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ae=i.RG16UI),Y===i.UNSIGNED_INT&&(ae=i.RG32UI),Y===i.BYTE&&(ae=i.RG8I),Y===i.SHORT&&(ae=i.RG16I),Y===i.INT&&(ae=i.RG32I)),A===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),Y===i.UNSIGNED_INT&&(ae=i.RGB32UI),Y===i.BYTE&&(ae=i.RGB8I),Y===i.SHORT&&(ae=i.RGB16I),Y===i.INT&&(ae=i.RGB32I)),A===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ae=i.RGBA32UI),Y===i.BYTE&&(ae=i.RGBA8I),Y===i.SHORT&&(ae=i.RGBA16I),Y===i.INT&&(ae=i.RGBA32I)),A===i.RGB&&(Y===i.UNSIGNED_SHORT&&ge&&(ae=ge.RGB16_EXT),Y===i.SHORT&&ge&&(ae=ge.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),A===i.RGBA){let re=me?Xa:nt.getTransfer(ie);Y===i.FLOAT&&(ae=i.RGBA32F),Y===i.HALF_FLOAT&&(ae=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ae=re===xt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&ge&&(ae=ge.RGBA16_EXT),Y===i.SHORT&&ge&&(ae=ge.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function g(D,A){let Y;return D?A===null||A===di||A===ts?Y=i.DEPTH24_STENCIL8:A===yn?Y=i.DEPTH32F_STENCIL8:A===ea&&(Y=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===di||A===ts?Y=i.DEPTH_COMPONENT24:A===yn?Y=i.DEPTH_COMPONENT32F:A===ea&&(Y=i.DEPTH_COMPONENT16),Y}function M(D,A){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==Rt&&D.minFilter!==Xt?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function U(D){let A=new WeakRef(D);n.get(D).__ref=A,p.add(A),v.register(D,A,A)}function E(D){let A=n.get(D).__ref;A!==void 0&&(p.delete(A),v.unregister(A))}function P(D){b(D.target)}function O(D){L(D.target)}function b(D){D.removeEventListener("dispose",P),E(D),N(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&d.delete(D)}function L(D){D.removeEventListener("dispose",O),E(D),G(D)}function R(){for(let D of p){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?L(A):b(A))}p.clear(),d.clear()}function N(D){let A=n.get(D);if(A.__webglInit===void 0)return;let Y=D.source,ce=u.get(Y);if(ce){let ie=ce[A.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&F(D),Object.keys(ce).length===0&&u.delete(Y)}n.remove(D)}function F(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let Y=D.source,ce=u.get(Y);delete ce[A.__cacheKey],a.memory.textures--}function G(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Y=D.depthTexture;if(Y&&Y.renderTarget===D&&b(Y),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(A.__webglFramebuffer[ie]))for(let me=0;me<A.__webglFramebuffer[ie].length;me++)i.deleteFramebuffer(A.__webglFramebuffer[ie][me]);else i.deleteFramebuffer(A.__webglFramebuffer[ie]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ie])}else{if(Array.isArray(A.__webglFramebuffer))for(let ie=0;ie<A.__webglFramebuffer.length;ie++)i.deleteFramebuffer(A.__webglFramebuffer[ie]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ie=0;ie<A.__webglColorRenderbuffer.length;ie++)A.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ie]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ce=D.textures;for(let ie=0,me=ce.length;ie<me;ie++){let ge=n.get(ce[ie]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(ce[ie])}n.remove(D)}let H=0;function I(){H=0}function W(){return H}function X(D){H=D}function le(){let D=H;return D>=r.maxTextures&&ke("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,D}function $(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function j(D,A){let Y=n.get(D);if(D.isVideoTexture&&$e(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let ce=D.image;if(ce===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{je(Y,D,A);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+A)}function K(D,A){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){je(Y,D,A);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+A)}function oe(D,A){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){je(Y,D,A);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+A)}function J(D,A){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){ht(Y,D,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+A)}let fe={[Un]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Si]:i.MIRRORED_REPEAT},xe={[Rt]:i.NEAREST,[Qs]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[bc]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},ne={[Hm]:i.NEVER,[cd]:i.ALWAYS,[Gm]:i.LESS,[od]:i.LEQUAL,[Vm]:i.EQUAL,[ld]:i.GEQUAL,[Wm]:i.GREATER,[qm]:i.NOTEQUAL};function ue(D,A){let Y=A.magFilter,ce=A.minFilter;if(A.type===yn&&A.format!==Mi&&A.format!==Ci&&e.has("OES_texture_float_linear")===!1&&((Y!==Rt||ce!==Rt&&ce!==Qs)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Rt,ce=ce!==Rt&&ce!==Xt&&A.mipmaps.length>0?Qs:Rt),i.texParameteri(D,i.TEXTURE_WRAP_S,fe[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,fe[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,fe[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,xe[Y]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,xe[ce]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ne[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Rt||A.minFilter!==So&&A.minFilter!==Yn||A.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Le(D,A){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",P),U(A));let ce=A.source,ie=u.get(ce);ie===void 0&&(ie={},u.set(ce,ie));let me=$(A);if(me!==D.__cacheKey){ie[me]===void 0&&(ie[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ie[me].usedTimes++;let ge=ie[D.__cacheKey];ge!==void 0&&(ie[D.__cacheKey].usedTimes--,ge.usedTimes===0&&F(A)),D.__cacheKey=me,D.__webglTexture=ie[me].texture}return Y}function Ue(D,A,Y){return Math.floor(Math.floor(D/Y)/A)}function Ie(D,A,Y,ce){let me=D.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Y,ce,A.data);else{me.sort((ve,k)=>ve.start-k.start);let ge=0;for(let ve=1;ve<me.length;ve++){let k=me[ge],se=me[ve],de=k.start+k.count,_e=Ue(se.start,A.width,4),Me=Ue(k.start,A.width,4);se.start<=de+1&&_e===Me&&Ue(se.start+se.count-1,A.width,4)===_e?k.count=Math.max(k.count,se.start+se.count-k.start):(++ge,me[ge]=se)}me.length=ge+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ve=0,k=me.length;ve<k;ve++){let se=me[ve],de=Math.floor(se.start/4),_e=Math.ceil(se.count/4),Me=de%A.width,be=Math.floor(de/A.width),qe=_e,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,Me,be,qe,he,Y,ce,A.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function je(D,A,Y){let ce=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ce=i.TEXTURE_3D);let ie=Le(D,A),me=A.source;t.bindTexture(ce,D.__webglTexture,i.TEXTURE0+Y);let ge=n.get(me);if(me.version!==ge.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let he=nt.getPrimaries(nt.workingColorSpace),Je=A.colorSpace===ji?null:nt.getPrimaries(A.colorSpace),Be=A.colorSpace===ji||he===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let re=_(A.image,!1,r.maxTextureSize);re=Ce(A,re);let pe=s.convert(A.format,A.colorSpace),ve=s.convert(A.type),k=y(A.internalFormat,pe,ve,A.normalized,A.colorSpace,A.isVideoTexture);ue(ce,A);let se,de=A.mipmaps,_e=A.isVideoTexture!==!0,Me=ge.__version===void 0||ie===!0,be=me.dataReady,qe=M(A,re);if(A.isDepthTexture)k=g(A.format===Ci,A.type),Me&&(_e?t.texStorage2D(i.TEXTURE_2D,1,k,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,k,re.width,re.height,0,pe,ve,null));else if(A.isDataTexture)if(de.length>0){_e&&Me&&t.texStorage2D(i.TEXTURE_2D,qe,k,de[0].width,de[0].height);for(let he=0,Je=de.length;he<Je;he++)se=de[he],_e?be&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,se.width,se.height,pe,ve,se.data):t.texImage2D(i.TEXTURE_2D,he,k,se.width,se.height,0,pe,ve,se.data);A.generateMipmaps=!1}else _e?(Me&&t.texStorage2D(i.TEXTURE_2D,qe,k,re.width,re.height),be&&Ie(A,re,pe,ve)):t.texImage2D(i.TEXTURE_2D,0,k,re.width,re.height,0,pe,ve,re.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){_e&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,k,de[0].width,de[0].height,re.depth);for(let he=0,Je=de.length;he<Je;he++)if(se=de[he],A.format!==Kn)if(pe!==null)if(_e){if(be)if(A.layerUpdates.size>0){let Be=vd(se.width,se.height,A.format,A.type);for(let we of A.layerUpdates){let Qe=se.data.subarray(we*Be/se.data.BYTES_PER_ELEMENT,(we+1)*Be/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,we,se.width,se.height,1,pe,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,se.width,se.height,re.depth,pe,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,k,se.width,se.height,re.depth,0,se.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,se.width,se.height,re.depth,pe,ve,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,k,se.width,se.height,re.depth,0,pe,ve,se.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{_e&&Me&&t.texStorage2D(i.TEXTURE_2D,qe,k,de[0].width,de[0].height);for(let he=0,Je=de.length;he<Je;he++)se=de[he],A.format!==Kn?pe!==null?_e?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,se.width,se.height,pe,se.data):t.compressedTexImage2D(i.TEXTURE_2D,he,k,se.width,se.height,0,se.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?be&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,se.width,se.height,pe,ve,se.data):t.texImage2D(i.TEXTURE_2D,he,k,se.width,se.height,0,pe,ve,se.data)}else if(A.isDataArrayTexture)if(_e){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,k,re.width,re.height,re.depth),be)if(A.layerUpdates.size>0){let he=vd(re.width,re.height,A.format,A.type);for(let Je of A.layerUpdates){let Be=re.data.subarray(Je*he/re.data.BYTES_PER_ELEMENT,(Je+1)*he/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,re.width,re.height,1,pe,ve,Be)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,pe,ve,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,re.width,re.height,re.depth,0,pe,ve,re.data);else if(A.isData3DTexture)_e?(Me&&t.texStorage3D(i.TEXTURE_3D,qe,k,re.width,re.height,re.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,pe,ve,re.data)):t.texImage3D(i.TEXTURE_3D,0,k,re.width,re.height,re.depth,0,pe,ve,re.data);else if(A.isFramebufferTexture){if(Me)if(_e)t.texStorage2D(i.TEXTURE_2D,qe,k,re.width,re.height);else{let he=re.width,Je=re.height;for(let Be=0;Be<qe;Be++)t.texImage2D(i.TEXTURE_2D,Be,k,he,Je,0,pe,ve,null),he>>=1,Je>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==he){he.appendChild(re),d.add(A),he.onpaint=Qe=>{let Kt=Qe.changedElements;for(let ni of d)Kt.includes(ni.image)&&(ni.needsUpdate=!0)},he.requestPaint();return}let Je;try{Je=he.getElementImageDefaultSize(re)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;he.requestPaint();return}let Be=Math.ceil(Je.width),we=Math.ceil(Je.height);if(Be===0||we===0)return;(Me||D.__width!==Be||D.__height!==we)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Be,we,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Be,D.__height=we),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:Be,height:we}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(_e&&Me){let he=Re(de[0]);t.texStorage2D(i.TEXTURE_2D,qe,k,he.width,he.height)}for(let he=0,Je=de.length;he<Je;he++)se=de[he],_e?be&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,pe,ve,se):t.texImage2D(i.TEXTURE_2D,he,k,pe,ve,se);A.generateMipmaps=!1}else if(_e){if(Me){let he=Re(re);t.texStorage2D(i.TEXTURE_2D,qe,k,he.width,he.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,ve,re)}else t.texImage2D(i.TEXTURE_2D,0,k,pe,ve,re);w(A)&&A.mipmapsAutoUpdate===!0&&S(ce),ge.__version=me.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ht(D,A,Y){if(A.image.length!==6)return;let ce=Le(D,A),ie=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Y);let me=n.get(ie);if(ie.version!==me.__version||ce===!0){t.activeTexture(i.TEXTURE0+Y);let ge=nt.getPrimaries(nt.workingColorSpace),ae=A.colorSpace===ji?null:nt.getPrimaries(A.colorSpace),re=A.colorSpace===ji||ge===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let pe=A.isCompressedTexture||A.image[0].isCompressedTexture,ve=A.image[0]&&A.image[0].isDataTexture,k=[];for(let we=0;we<6;we++)!pe&&!ve?k[we]=_(A.image[we],!0,r.maxCubemapSize):k[we]=ve?A.image[we].image:A.image[we],k[we]=Ce(A,k[we]);let se=k[0],de=s.convert(A.format,A.colorSpace),_e=s.convert(A.type),Me=y(A.internalFormat,de,_e,A.normalized,A.colorSpace),be=A.isVideoTexture!==!0,qe=me.__version===void 0||ce===!0,he=ie.dataReady,Je=M(A,se);ue(i.TEXTURE_CUBE_MAP,A);let Be;if(A.isDepthTexture){if(Me=g(A.format===Ci,A.type),qe)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,se.width,se.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,se.width,se.height,0,de,_e,null)}else if(pe){be&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Me,se.width,se.height);for(let we=0;we<6;we++){Be=k[we].mipmaps;for(let Qe=0;Qe<Be.length;Qe++){let Kt=Be[Qe];A.format!==Kn?de!==null?be?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe,0,0,Kt.width,Kt.height,de,Kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe,Me,Kt.width,Kt.height,0,Kt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe,0,0,Kt.width,Kt.height,de,_e,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe,Me,Kt.width,Kt.height,0,de,_e,Kt.data)}}}else{if(Be=A.mipmaps,be&&qe){Be.length>0&&Je++;let we=Re(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Me,we.width,we.height)}for(let we=0;we<6;we++)if(ve){be?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,k[we].width,k[we].height,de,_e,k[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,k[we].width,k[we].height,0,de,_e,k[we].data);for(let Qe=0;Qe<Be.length;Qe++){let ni=Be[Qe].image[we].image;be?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe+1,0,0,ni.width,ni.height,de,_e,ni.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe+1,Me,ni.width,ni.height,0,de,_e,ni.data)}}else{be?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,de,_e,k[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,de,_e,k[we]);for(let Qe=0;Qe<Be.length;Qe++){let Kt=Be[Qe];be?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe+1,0,0,de,_e,Kt.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe+1,Me,de,_e,Kt.image[we])}}}w(A)&&A.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),me.__version=ie.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Ze(D,A,Y,ce,ie,me){let ge=s.convert(Y.format,Y.colorSpace),ae=s.convert(Y.type),re=y(Y.internalFormat,ge,ae,Y.normalized,Y.colorSpace),pe=n.get(A),ve=n.get(Y);if(ve.__renderTarget=A,!pe.__hasExternalTextures){let k=Math.max(1,A.width>>me),se=Math.max(1,A.height>>me);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,me,re,k,se,A.depth,0,ge,ae,null):t.texImage2D(ie,me,re,k,se,0,ge,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ee(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ie,ve.__webglTexture,0,gt(A)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ie,ve.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(D,A,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let ce=A.depthTexture,ie=ce&&ce.isDepthTexture?ce.type:null,me=g(A.stencilBuffer,ie),ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ee(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(A),me,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(A),me,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,me,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,D)}else{let ce=A.textures;for(let ie=0;ie<ce.length;ie++){let me=ce[ie],ge=s.convert(me.format,me.colorSpace),ae=s.convert(me.type),re=y(me.internalFormat,ge,ae,me.normalized,me.colorSpace);ee(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(A),re,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(A),re,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,re,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(D,A,Y){let ce=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(A.depthTexture);ie.__renderTarget=A;let me=ce?A.depthTexture.image[0]:A.depthTexture.image;(!ie.__webglTexture||me.width!==A.width||me.height!==A.height)&&(me.width=A.width,me.height=A.height,A.depthTexture.needsUpdate=!0),ce?J(A.depthTexture,0):j(A.depthTexture,0);let ge=ie.__webglTexture,ae=gt(A),re=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,pe=A.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Mi)ee(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,re,ge,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,pe,re,ge,0);else if(A.depthTexture.format===Ci)ee(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,re,ge,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,pe,re,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(D){let A=n.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let ce=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ce){let ie=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ce.removeEventListener("dispose",ie)};ce.addEventListener("dispose",ie),A.__depthDisposeCallback=ie}A.__boundDepthTexture=ce}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(Y)for(let ce=0;ce<6;ce++)rt(A.__webglFramebuffer[ce],D,ce);else D.texture.mipmaps.length>0?rt(A.__webglFramebuffer[0],D,0):rt(A.__webglFramebuffer,D,0);else if(Y){A.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ce]),A.__webglDepthbuffer[ce]===void 0)A.__webglDepthbuffer[ce]=i.createRenderbuffer(),At(A.__webglDepthbuffer[ce],D,!1);else{let ie=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,me)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),At(A.__webglDepthbuffer,D,!1);else{let ie=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(D,A,Y){let ce=n.get(D);A!==void 0&&Ze(ce.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Yt(D)}function an(D){let A=D.texture,Y=n.get(D),ce=n.get(A);D.addEventListener("dispose",O),U(D);let ie=D.textures,me=D.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=A.version,a.memory.textures++),me){Y.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(A.mipmaps.length>0){Y.__webglFramebuffer[ae]=[];for(let re=0;re<A.mipmaps.length;re++)Y.__webglFramebuffer[ae][re]=i.createFramebuffer()}else Y.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ae=0;ae<A.mipmaps.length;ae++)Y.__webglFramebuffer[ae]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ge)for(let ae=0,re=ie.length;ae<re;ae++){let pe=n.get(ie[ae]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&ee(D)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ae=0;ae<ie.length;ae++){let re=ie[ae];Y.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ae]);let pe=s.convert(re.format,re.colorSpace),ve=s.convert(re.type),k=y(re.internalFormat,pe,ve,re.normalized,re.colorSpace,D.isXRRenderTarget===!0),se=gt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,k,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),At(Y.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),ue(i.TEXTURE_CUBE_MAP,A);for(let ae=0;ae<6;ae++)if(A.mipmaps.length>0)for(let re=0;re<A.mipmaps.length;re++)Ze(Y.__webglFramebuffer[ae][re],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,re);else Ze(Y.__webglFramebuffer[ae],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);w(A)?S(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ae=0,re=ie.length;ae<re;ae++){let pe=ie[ae],ve=n.get(pe),k=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(k=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,ve.__webglTexture),ue(k,pe),Ze(Y.__webglFramebuffer,D,pe,i.COLOR_ATTACHMENT0+ae,k,0),w(pe)&&S(k)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ae=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,ce.__webglTexture),ue(ae,A),A.mipmaps.length>0)for(let re=0;re<A.mipmaps.length;re++)Ze(Y.__webglFramebuffer[re],D,A,i.COLOR_ATTACHMENT0,ae,re);else Ze(Y.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,ae,0);w(A)?S(ae):A.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Yt(D)}function q(D){let A=D.textures;for(let Y=0,ce=A.length;Y<ce;Y++){let ie=A[Y];if(w(ie)&&ie.mipmapsAutoUpdate===!0){let me=T(D),ge=n.get(ie).__webglTexture;t.bindTexture(me,ge),S(me),t.unbindTexture()}}}let Wt=[];function We(D){if(D.samples>0){if(ee(D)===!1){let A=D.textures,Y=D.width,ce=D.height,ie=i.COLOR_BUFFER_BIT,me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(D),ae=A.length>1;if(ae)for(let pe=0;pe<A.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let pe=0;pe<A.length;pe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let ve=n.get(A[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,Y,ce,0,0,Y,ce,ie,i.NEAREST),l===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+pe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Wt.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let pe=0;pe<A.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let ve=n.get(A[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function gt(D){return Math.min(r.maxSamples,D.samples)}function ee(D){let A=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function $e(D){let A=a.render.frame;f.get(D)!==A&&(f.set(D,A),D.update())}function Ce(D,A){let Y=D.colorSpace,ce=D.format,ie=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==wn&&Y!==ji&&(nt.getTransfer(Y)===xt?(ce!==Kn||ie!==Cn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",Y)),A}function Re(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=I,this.getTextureUnits=W,this.setTextureUnits=X,this.setTexture2D=j,this.setTexture2DArray=K,this.setTexture3D=oe,this.setTextureCube=J,this.rebindTextures=Vt,this.setupRenderTarget=an,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=ee,this.dispose=R}function RM(i,e){function t(n,r=ji){let s,a=nt.getTransfer(r);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===id)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ed)return i.BYTE;if(n===td)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===rd)return i.ALPHA;if(n===sd)return i.RGB;if(n===Kn)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===ta)return i.RED;if(n===Ec)return i.RED_INTEGER;if(n===_r)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===Mo||n===bo||n===wo||n===To)if(a===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Mo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Mo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Lc||n===Ic||n===Dc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Pc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===Ao||n===kc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Nc||n===Uc)return a===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Fc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oc)return s.COMPRESSED_R11_EAC;if(n===Bc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return s.COMPRESSED_RG11_EAC;if(n===kc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===Hc||n===Gc||n===Vc||n===Wc||n===qc||n===Xc||n===$c||n===Yc||n===Kc||n===Zc||n===Jc||n===jc||n===Qc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===zc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ef||n===tf||n===nf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ef)return a===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rf||n===sf||n===Eo||n===af)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===rf)return s.COMPRESSED_RED_RGTC1_EXT;if(n===sf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===af)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var PM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LM=`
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

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:PM,fragmentShader:LM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pd=class extends ci{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,p=null,v=typeof XRWebGLBinding<"u",m=new Rd,x={},_=t.getContextAttributes(),w=null,S=null,T=[],y=[],g=new Te,M=null,U=null,E=new qt;E.viewport=new lt;let P=new qt;P.viewport=new lt;let O=[E,P],b=new yc,L=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let j=T[$];return j===void 0&&(j=new zs,T[$]=j),j.getTargetRaySpace()},this.getControllerGrip=function($){let j=T[$];return j===void 0&&(j=new zs,T[$]=j),j.getGripSpace()},this.getHand=function($){let j=T[$];return j===void 0&&(j=new zs,T[$]=j),j.getHandSpace()};function N($){let j=y.indexOf($.inputSource);if(j===-1)return;let K=T[j];K!==void 0&&(K.update($.inputSource,$.frame,c||a),K.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",G);for(let $=0;$<T.length;$++){let j=y[$];j!==null&&(y[$]=null,T[$].disconnect(j))}L=null,R=null,m.reset();for(let $ in x)delete x[$];if(e.setRenderTarget(w),u=null,h=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),U!==null){let $=U.camera;$.fov=U.fov,$.zoom=U.zoom,$.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",F),r.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,oe=null,J=null;_.depth&&(J=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=_.stencil?Ci:Mi,oe=_.stencil?ts:di);let fe={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(fe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Fn(h.textureWidth,h.textureHeight,{format:Kn,type:Cn,depthTexture:new Wi(h.textureWidth,h.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let K={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Fn(u.framebufferWidth,u.framebufferHeight,{format:Kn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G($){for(let j=0;j<$.removed.length;j++){let K=$.removed[j],oe=y.indexOf(K);oe>=0&&(y[oe]=null,T[oe].disconnect(K))}for(let j=0;j<$.added.length;j++){let K=$.added[j],oe=y.indexOf(K);if(oe===-1){for(let fe=0;fe<T.length;fe++)if(fe>=y.length){y.push(K),oe=fe;break}else if(y[fe]===null){y[fe]=K,oe=fe;break}if(oe===-1)break}let J=T[oe];J&&J.connect(K)}}function H($,j){j===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(j.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let j=$.near,K=$.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(K=m.depthFar)),b.near=P.near=E.near=j,b.far=P.far=E.far=K,(L!==b.near||R!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,R=b.far),b.layers.mask=$.layers.mask|6,E.layers.mask=b.layers.mask&-5,P.layers.mask=b.layers.mask&-3;let oe=$.parent,J=b.cameras;H(b,oe);for(let fe=0;fe<J.length;fe++)H(J[fe],oe);b.projectionMatrix.copy(E.projectionMatrix),b.projectionMatrixInverse.copy(E.projectionMatrixInverse),U===null&&$.isPerspectiveCamera&&(U={camera:$,fov:$.fov,zoom:$.zoom}),I($,b,oe)};function I($,j,K){K===null?$.matrix.copy(j.matrixWorld):($.matrix.copy(K.matrixWorld),$.matrix.invert(),$.matrix.multiply(j.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Br*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(b)},this.getCameraTexture=function($){return x[$]};let W=null;function X($,j){if(f=j.getViewerPose(c||a),p=j,f!==null){let K=f.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let oe=!1;K.length!==b.cameras.length&&(b.cameras.length=0,oe=!0);for(let ne=0;ne<K.length;ne++){let ue=K[ne],Le=null;if(u!==null)Le=u.getViewport(ue);else{let Ie=d.getViewSubImage(h,ue);Le=Ie.viewport,ne===0&&(e.setRenderTargetTextures(S,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(S))}let Ue=O[ne];Ue===void 0&&(Ue=new qt,Ue.layers.enable(ne),Ue.viewport=new lt,O[ne]=Ue),Ue.matrix.fromArray(ue.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(ue.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Le.x,Le.y,Le.width,Le.height),ne===0&&(b.matrix.copy(Ue.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),oe===!0&&b.cameras.push(Ue)}let J=r.enabledFeatures;if(J&&J.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let ne=d.getDepthInformation(K[0]);ne&&ne.isValid&&ne.texture&&m.init(ne,r.renderState)}if(J&&J.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let ne=0;ne<K.length;ne++){let ue=K[ne].camera;if(ue){let Le=x[ue];Le||(Le=new ro,x[ue]=Le);let Ue=d.getCameraImage(ue);Le.sourceTexture=Ue}}}}for(let K=0;K<T.length;K++){let oe=y[K],J=T[K];oe!==null&&J!==void 0&&J.update(oe,j,c||a)}W&&W($,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let le=new Mg;le.setAnimationLoop(X),this.setAnimationLoop=function($){W=$},this.dispose=function(){}}},IM=new Ye,Ig=new Ke;Ig.set(-1,0,0,0,1,0,0,0,1);function DM(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,gd(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function r(m,x,_,w,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),d(m,x)):x.isMeshPhongMaterial?(s(m,x),f(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),h(m,x),x.isMeshPhysicalMaterial&&u(m,x,S)):x.isMeshMatcapMaterial?(s(m,x),p(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),v(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,_,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===tn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===tn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let _=e.get(x),w=_.envMap,S=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(IM.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ig),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,_,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=w*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function f(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function h(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function u(m,x,_){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===tn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let _=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function NM(i,e,t,n){let r={},s={};function a(_,w){let S=w.program;n.uniformBlockBinding(_,S,r[_.id])}function o(_,w){let S=r[_.id];S===void 0&&(p(_),S=l(_),r[_.id]=S,_.addEventListener("dispose",m));let T=w.program;n.updateUBOMapping(_,T);let y=e.render.frame;s[_.id]!==y&&(c(_),s[_.id]=y)}function l(_){let w=i.createBuffer(),S=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=r[_.id],S=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,g=S.length;y<g;y++){let M=S[y];if(Array.isArray(M))for(let U=0,E=M.length;U<E;U++)f(M[U],y,U,T);else f(M,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,w,S,T){if(h(_,w,S,T)===!0){let y=_.__offset,g=_.value;if(Array.isArray(g)){let M=0;for(let U=0;U<g.length;U++){let E=g[U],P=v(E,!0);d(E,_.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function d(_,w,S){typeof _=="number"||typeof _=="boolean"?w[S]=_:_.isMatrix3?(w[S]=_.elements[0],w[S+1]=_.elements[1],w[S+2]=_.elements[2],w[S+3]=0,w[S+4]=_.elements[3],w[S+5]=_.elements[4],w[S+6]=_.elements[5],w[S+7]=0,w[S+8]=_.elements[6],w[S+9]=_.elements[7],w[S+10]=_.elements[8],w[S+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-S),S):_.toArray(w,S)}function h(_,w,S,T){let y=_.value,g=w+"_"+S;if(Array.isArray(y)){T[g]===void 0&&(T[g]=[]);let M=T[g],U=!1;for(let E=0;E<y.length;E++)u(y[E],M,E)===!0&&(U=!0);return U}return u(y,T,g)}function u(_,w,S){if(w[S]===void 0)return typeof _=="number"||typeof _=="boolean"?w[S]=_:ArrayBuffer.isView(_)?w[S]=_.slice():w[S]=_.clone(),!0;{let T=w[S];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return w[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let w=_.uniforms,S=0,T=16;for(let g=0,M=w.length;g<M;g++){let U=Array.isArray(w[g])?w[g]:[w[g]];for(let E=0,P=U.length;E<P;E++){let O=U[E],b=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(w[g])||Array.isArray(O.value),R=S;for(let F=0,G=b.length;F<G;F++){let H=b[F],I=v(H,L),W=S%T,X=W%I.boundary,le=W+X;S+=X,le!==0&&T-le<I.storage&&(S+=T-le),F===0&&(R=S),S+=I.storage}let N=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new N((S-R)/Float32Array.BYTES_PER_ELEMENT),O.__offset=R}}let y=S%T;return y>0&&(S+=T-y),_.__size=S,_.__cache={},this}function v(_,w){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(_){let w=_.target;w.removeEventListener("dispose",m),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function x(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:x}}var UM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function FM(){return Pi===null&&(Pi=new dr(UM,16,16,_r,hi),Pi.name="DFG_LUT",Pi.minFilter=Xt,Pi.magFilter=Xt,Pi.wrapS=Wn,Pi.wrapT=Wn,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var pf=class{constructor(e={}){let{canvas:t=Xm(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=Cn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=u,m=new Set([Rc,Cc,Ec]),x=new Set([Cn,di,ea,ts,Tc,Ac]),_=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,g=[],M=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,O=null,b=null,L=null,R=null;this._outputColorSpace=ct;let N=0,F=0,G=null,H=-1,I=null,W=new lt,X=new lt,le=null,$=new Pe(0),j=0,K=t.width,oe=t.height,J=1,fe=null,xe=null,ne=new lt(0,0,K,oe),ue=new lt(0,0,K,oe),Le=!1,Ue=new hr,Ie=new nc,je=!1,ht=!1,Ze=new Ye,At=new z,rt=new lt,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function an(){return G===null?J:1}let q=n;function Wt(C,V){return t.getContext(C,V)}let We,gt,ee,$e,Ce,Re,D,A,Y,ce,ie,me,ge,ae,re,pe,ve,k,se,de,_e,Me,be;try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",we,!1),q===null){let V="webgl2";if(q=Wt(V,C),q===null)throw Wt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(C){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ve("WebGLRenderer: "+C.message),C}function qe(){We=new $y(q),We.init(),_e=new RM(q,We),gt=new Fy(q,We,e,_e),ee=new EM(q,We),gt.reversedDepthBuffer&&h&&ee.buffers.depth.setReversed(!0),b=q.createFramebuffer(),L=q.createFramebuffer(),R=q.createFramebuffer(),$e=new Zy(q),Ce=new hM,Re=new CM(q,We,ee,Ce,gt,_e,$e),D=new Xy(E),A=new K0(q),Me=new Ny(q,A),Y=new Yy(q,A,$e,Me),ce=new jy(q,Y,A,Me,$e),k=new Jy(q,gt,Re),re=new Oy(Ce),ie=new dM(E,D,We,gt,Me,re),me=new DM(E,Ce),ge=new mM,ae=new SM(We),ve=new Dy(E,D,ee,ce,p,l),pe=new AM(E,ce,gt),be=new NM(q,$e,gt,ee),se=new Uy(q,We,$e),de=new Ky(q,We,$e),$e.programs=ie.programs,E.capabilities=gt,E.extensions=We,E.properties=Ce,E.renderLists=ge,E.shadowMap=pe,E.state=ee,E.info=$e}v!==Cn&&(U=new eS(v,t.width,t.height,o,r,s));let he=new Pd(E,q);this.xr=he,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let C=We.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=We.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C===void 0||C===J||(J=C,this.setSize(K,oe,!1))},this.getSize=function(C){return C.set(K,oe)},this.setSize=function(C,V,te=!0){if(he.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}K=C,oe=V,t.width=Math.floor(C*J),t.height=Math.floor(V*J),te===!0&&(t.style.width=C+"px",t.style.height=V+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(K*J,oe*J).floor()},this.setDrawingBufferSize=function(C,V,te){K=C,oe=V,J=te,t.width=Math.floor(C*te),t.height=Math.floor(V*te),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(v===Cn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(W)},this.getViewport=function(C){return C.copy(ne)},this.setViewport=function(C,V,te,Z){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,V,te,Z),ee.viewport(W.copy(ne).multiplyScalar(an()).round())},this.getScissor=function(C){return C.copy(ue)},this.setScissor=function(C,V,te,Z){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,V,te,Z),ee.scissor(X.copy(ue).multiplyScalar(an()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(C){ee.setScissorTest(Le=C)},this.setOpaqueSort=function(C){fe=C},this.setTransparentSort=function(C){xe=C},this.getClearColor=function(C){return C.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,te=!0){let Z=0;if(C){let Q=!1;if(G!==null){let ye=G.texture.format;Q=m.has(ye)}if(Q){let ye=G.texture.type,De=x.has(ye),Se=ve.getClearColor(),Ee=ve.getClearAlpha(),He=Se.r,Xe=Se.g,at=Se.b;De?(_[0]=He,_[1]=Xe,_[2]=at,_[3]=Ee,q.clearBufferuiv(q.COLOR,0,_)):(w[0]=He,w[1]=Xe,w[2]=at,w[3]=Ee,q.clearBufferiv(q.COLOR,0,w))}else Z|=q.COLOR_BUFFER_BIT}V&&(Z|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Z|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&q.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),U!==null&&U.dispose(),ve.dispose(),ge.dispose(),ae.dispose(),Re.dispose(),Ce.dispose(),D.dispose(),ce.dispose(),Y.dispose(),Me.dispose(),be.dispose(),ie.dispose(),he.dispose(),he.removeEventListener("sessionstart",ep),he.removeEventListener("sessionend",tp),Tr.stop()};function Je(C){C.preventDefault(),$a("WebGLRenderer: Context Lost."),P=!0}function Be(){$a("WebGLRenderer: Context Restored."),P=!1;let C=$e.autoReset,V=pe.enabled,te=pe.autoUpdate,Z=pe.needsUpdate,Q=pe.type;qe(),$e.autoReset=C,pe.enabled=V,pe.autoUpdate=te,pe.needsUpdate=Z,pe.type=Q}function we(C){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Qe(C){let V=C.target;V.removeEventListener("dispose",Qe),Kt(V)}function Kt(C){ni(C),Ce.remove(C)}function ni(C){let V=Ce.get(C).programs;V!==void 0&&(V.forEach(function(te){ie.releaseProgram(te)}),(C.isShaderMaterial||C.isNodeMaterial)&&ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,te,Z,Q,ye){V===null&&(V=Yt);let De=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Se=Px(C,V,te,Z,Q);ee.setMaterial(Z,De);let Ee=te.index,He=1;if(Z.wireframe===!0){if(Ee=Y.getWireframeAttribute(te),Ee===void 0)return;He=2}let Xe=te.drawRange,at=te.attributes.position,Oe=Xe.start*He,st=(Xe.start+Xe.count)*He;ye!==null&&(Oe=Math.max(Oe,ye.start*He),st=Math.min(st,(ye.start+ye.count)*He)),Ee!==null?(Oe=Math.max(Oe,0),st=Math.min(st,Ee.count)):at!=null&&(Oe=Math.max(Oe,0),st=Math.min(st,at.count));let kt=st-Oe;if(kt<0||kt===1/0)return;Me.setup(Q,Z,Se,te,Ee);let Ct,Et=se;if(Ee!==null&&(Ct=A.get(Ee),Et=de,Et.setIndex(Ct)),Q.isMesh)Z.wireframe===!0?(ee.setLineWidth(Z.wireframeLinewidth*an()),Et.setMode(q.LINES)):Et.setMode(q.TRIANGLES);else if(Q.isLine){let pn=Z.linewidth;pn===void 0&&(pn=1),ee.setLineWidth(pn*an()),Q.isLineSegments?Et.setMode(q.LINES):Q.isLineLoop?Et.setMode(q.LINE_LOOP):Et.setMode(q.LINE_STRIP)}else Q.isPoints?Et.setMode(q.POINTS):Q.isSprite&&Et.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(We.get("WEBGL_multi_draw"))Et.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let pn=Q._multiDrawStarts,Ne=Q._multiDrawCounts,Mn=Q._multiDrawCount,mt=Ee?A.get(Ee).bytesPerElement:1,Ar=Ce.get(Z).currentProgram.getUniforms();for(let mn=0;mn<Mn;mn++)Ar.setValue(q,"_gl_DrawID",mn),Et.render(pn[mn]/mt,Ne[mn])}else if(Q.isInstancedMesh)Et.renderInstances(Oe,kt,Q.count);else if(te.isInstancedBufferGeometry){let pn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ne=Math.min(te.instanceCount,pn);Et.renderInstances(Oe,kt,Ne)}else Et.render(Oe,kt)};function Qh(C,V,te,Z){O!==null&&C.isNodeMaterial&&O.setObject(Z,C),je===!0&&re.setState(C,te,!1),C.transparent===!0&&C.side===Ut&&C.forceSinglePass===!1?(C.side=tn,C.needsUpdate=!0,Ea(C,V,Z),C.side=Ai,C.needsUpdate=!0,Ea(C,V,Z),C.side=Ut):Ea(C,V,Z)}this.compile=function(C,V,te=null){te===null&&(te=C),O!==null&&O.renderStart(C,V,te),y=ae.get(te),y.init(V),M.push(y),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),C!==te&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights(),O!==null&&O.updateLights(y.state.lightsArray),ht=this.localClippingEnabled,je=re.init(this.clippingPlanes,ht),je===!0&&re.setGlobalState(this.clippingPlanes,V),O!==null&&pe.render(y.state.shadowsArray,te,V);let Z=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let ye=Q.material;if(ye)if(Array.isArray(ye))for(let De=0;De<ye.length;De++){let Se=ye[De];Qh(Se,te,V,Q),Z.add(Se)}else Qh(ye,te,V,Q),Z.add(ye)}),y=M.pop(),O!==null&&O.renderEnd(),Z},this.compileAsync=function(C,V,te=null){let Z=this.compile(C,V,te);return new Promise(Q=>{function ye(){if(Z.forEach(function(De){let Ee=Ce.get(De).currentProgram;(Ee===void 0||Ee.isReady())&&Z.delete(De)}),Z.size===0){Q(C);return}setTimeout(ye,10)}We.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Kf=null;function Cx(C){Kf&&Kf(C)}function ep(){Tr.stop()}function tp(){Tr.start()}let Tr=new Mg;Tr.setAnimationLoop(Cx),typeof self<"u"&&Tr.setContext(self),this.setAnimationLoop=function(C){Kf=C,he.setAnimationLoop(C),C===null?Tr.stop():Tr.start()},he.addEventListener("sessionstart",ep),he.addEventListener("sessionend",tp),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(C,V);let te=he.enabled===!0&&he.isPresenting===!0,Z=U!==null&&(G===null||te)&&U.begin(E,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(V),V=he.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,V,G),y=ae.get(C,M.length),y.init(V),y.state.textureUnits=Re.getTextureUnits(),M.push(y),Ze.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Ie.setFromArrayCamera(V):Ue.setFromProjectionMatrix(Ze,qn,V.reversedDepth),ht=this.localClippingEnabled,je=re.init(this.clippingPlanes,ht),T=ge.get(C,g.length),T.init(),g.push(T),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let De=E.xr.getDepthSensingMesh();De!==null&&Zf(De,V,-1/0,E.sortObjects)}Zf(C,V,0,E.sortObjects),T.finish(),O!==null&&O.updateLights(y.state.lightsArray),E.sortObjects===!0&&T.sort(fe,xe),Vt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Vt&&ve.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),je===!0&&re.beginShadows();let Q=y.state.shadowsArray;if(pe.render(Q,C,V),je===!0&&re.endShadows(),(Z&&U.hasRenderPass())===!1){let De=T.opaque,Se=T.transmissive;if(y.setupLights(),V.isArrayCamera){let Ee=V.cameras;if(Se.length>0)for(let He=0,Xe=Ee.length;He<Xe;He++){let at=Ee[He];ip(De,Se,C,at)}Vt&&ve.render(C);for(let He=0,Xe=Ee.length;He<Xe;He++){let at=Ee[He];np(T,C,at,at.viewport)}}else Se.length>0&&ip(De,Se,C,V),Vt&&ve.render(C),np(T,C,V)}G!==null&&F===0&&(Re.updateMultisampleRenderTarget(G),Re.updateRenderTargetMipmap(G)),Z&&U.end(E),C.isScene===!0&&C.onAfterRender(E,C,V),Me.resetDefaultState(),H=-1,I=null,M.pop(),M.length>0?(y=M[M.length-1],Re.setTextureUnits(y.state.textureUnits),je===!0&&re.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,O!==null&&O.renderEnd()};function Zf(C,V,te,Z){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){let De=V.isArrayCamera?Ie:Ue;if(!C.frustumCulled||C.intersectsFrustum(De)){Z&&rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ze);let Se=ce.update(C),Ee=C.material;Ee.visible&&T.push(C,Se,Ee,te,rt.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){let De=V.isArrayCamera?Ie:Ue;if(!C.frustumCulled||C.intersectsFrustum(De)){let Se=ce.update(C),Ee=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),rt.copy(C.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),rt.copy(Se.boundingSphere.center)),rt.applyMatrix4(C.matrixWorld).applyMatrix4(Ze)),Array.isArray(Ee)){let He=Se.groups;for(let Xe=0,at=He.length;Xe<at;Xe++){let Oe=He[Xe],st=Ee[Oe.materialIndex];st&&st.visible&&T.push(C,Se,st,te,rt.z,Oe,V)}}else Ee.visible&&T.push(C,Se,Ee,te,rt.z,null,V)}}}let ye=C.children;for(let De=0,Se=ye.length;De<Se;De++)Zf(ye[De],V,te,Z)}function np(C,V,te,Z){let{opaque:Q,transmissive:ye,transparent:De}=C;y.setupLightsView(te),je===!0&&re.setGlobalState(E.clippingPlanes,te),Z&&ee.viewport(W.copy(Z)),Q.length>0&&sl(Q,V,te),ye.length>0&&sl(ye,V,te),De.length>0&&sl(De,V,te),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function ip(C,V,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Z.id]===void 0){let Oe=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Z.id]=new Fn(1,1,{generateMipmaps:!0,type:Oe?hi:Cn,minFilter:Yn,samples:Math.max(4,gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let ye=y.state.transmissionRenderTarget[Z.id],De=Z.viewport||W;ye.setSize(De.z*E.transmissionResolutionScale,De.w*E.transmissionResolutionScale);let Se=E.getRenderTarget(),Ee=E.getActiveCubeFace(),He=E.getActiveMipmapLevel();E.setRenderTarget(ye),E.getClearColor($),j=E.getClearAlpha(),j<1&&E.setClearColor(16777215,.5),E.clear(),Vt&&ve.render(te);let Xe=E.toneMapping;E.toneMapping=Ei;let at=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),y.setupLightsView(Z),je===!0&&re.setGlobalState(E.clippingPlanes,Z),sl(C,te,Z),Re.updateMultisampleRenderTarget(ye),Re.updateRenderTargetMipmap(ye),We.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let st=0,kt=V.length;st<kt;st++){let Ct=V[st],{object:Et,geometry:pn,material:Ne,group:Mn}=Ct;if(Ne.side===Ut&&Et.layers.test(Z.layers)){let mt=Ne.side;Ne.side=tn,Ne.needsUpdate=!0,rp(Et,te,Z,pn,Ne,Mn),Ne.side=mt,Ne.needsUpdate=!0,Oe=!0}}Oe===!0&&(Re.updateMultisampleRenderTarget(ye),Re.updateRenderTargetMipmap(ye))}E.setRenderTarget(Se,Ee,He),E.setClearColor($,j),at!==void 0&&(Z.viewport=at),E.toneMapping=Xe}function sl(C,V,te){let Z=V.isScene===!0?V.overrideMaterial:null;for(let Q=0,ye=C.length;Q<ye;Q++){let De=C[Q],{object:Se,geometry:Ee,group:He}=De,Xe=De.material;Xe.allowOverride===!0&&Z!==null&&(Xe=Z),Se.layers.test(te.layers)&&rp(Se,V,te,Ee,Xe,He)}}function rp(C,V,te,Z,Q,ye){O!==null&&Q.isNodeMaterial&&O.setObject(C,Q),C.onBeforeRender(E,V,te,Z,Q,ye),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(E,V,te,Z,C,ye),Q.transparent===!0&&Q.side===Ut&&Q.forceSinglePass===!1?(Q.side=tn,Q.needsUpdate=!0,E.renderBufferDirect(te,V,Z,Q,C,ye),Q.side=Ai,Q.needsUpdate=!0,E.renderBufferDirect(te,V,Z,Q,C,ye),Q.side=Ut):E.renderBufferDirect(te,V,Z,Q,C,ye),C.onAfterRender(E,V,te,Z,Q,ye)}function sp(C){let V=0;for(let te of C)te.texture!==null&&V++;return V}function Ea(C,V,te){V.isScene!==!0&&(V=Yt);let Z=Ce.get(C),Q=y.state.lights,ye=y.state.shadowsArray,De=Q.state.version,Se=ie.getParameters(C,Q.state,ye,V,te,y.state.lightProbeGridArray),Ee=ie.getProgramCacheKey(Se),He=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let Xe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=D.get(C.envMap||Z.environment,Xe),Z.envMapRotation=Z.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",Qe),He=new Map,Z.programs=He,Z.programVariants=new Map);let at=He.get(Ee);if(at!==void 0){if(Z.currentProgram===at&&Z.lightsStateVersion===De)return op(C,Se),at}else Se.uniforms=ie.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,te,Se),C.onBeforeCompile(Se,E),at=ie.acquireProgram(Se,Ee),He.set(Ee,at),Z.uniforms=Se.uniforms;let Oe=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Oe.clippingPlanes=re.uniform),op(C,Se),Z.needsLights=Ix(C),Z.lightsStateVersion=De,Z.needsLights&&(Oe.ambientLightColor.value=Q.state.ambient,Oe.sunLights.value=Q.state.sun,Oe.sunLightShadows.value=Q.state.sunShadow,Oe.directionalLights.value=Q.state.directional,Oe.directionalLightShadows.value=Q.state.directionalShadow,Oe.spotLights.value=Q.state.spot,Oe.spotLightShadows.value=Q.state.spotShadow,Oe.rectAreaLights.value=Q.state.rectArea,Oe.ltc_1.value=Q.state.rectAreaLTC1,Oe.ltc_2.value=Q.state.rectAreaLTC2,Oe.pointLights.value=Q.state.point,Oe.pointLightShadows.value=Q.state.pointShadow,Oe.hemisphereLights.value=Q.state.hemi,Oe.sunShadowMatrix.value=Q.state.sunShadowMatrix,Oe.sunShadowCascade.value=Q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=Q.state.spotLightMatrix,Oe.spotLightMap.value=Q.state.spotLightMap,Oe.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=sp(y.state.lightProbeGridArray),Z.currentProgram=at,Z.uniformsList=null,at}function Rx(C,V,te,Z,Q){let ye=Ce.get(C),De=ye.currentProgram.id+","+Z+","+Q,Se=ye.programVariants.get(De);return Se===void 0?(Se=Ea(C,V,te),ye.programVariants.set(De,Se)):(ye.currentProgram=Se,ye.uniformsList=null,ye.outputColorSpace=Z,ye.toneMapping=Q),Se}function ap(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=ra.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function op(C,V){let te=Ce.get(C);te.outputColorSpace=V.outputColorSpace,te.batching=V.batching,te.batchingColor=V.batchingColor,te.instancing=V.instancing,te.instancingColor=V.instancingColor,te.instancingMorph=V.instancingMorph,te.skinning=V.skinning,te.morphTargets=V.morphTargets,te.morphNormals=V.morphNormals,te.morphColors=V.morphColors,te.morphTargetsCount=V.morphTargetsCount,te.numClippingPlanes=V.numClippingPlanes,te.numIntersection=V.numClipIntersection,te.vertexAlphas=V.vertexAlphas,te.vertexTangents=V.vertexTangents,te.toneMapping=V.toneMapping}function Px(C,V,te,Z,Q){V.isScene!==!0&&(V=Yt),Re.resetTextureUnits();let ye=V.fog,De=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Se=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:nt.workingColorSpace,Ee=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,He=D.get(Z.envMap||De,Ee),Xe=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,at=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!te.morphAttributes.position,st=!!te.morphAttributes.normal,kt=!!te.morphAttributes.color,Ct=Ei;Z.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ct=E.toneMapping);let Et=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,pn=Et!==void 0?Et.length:0,Ne=Ce.get(Z),Mn=y.state.lights;if(je===!0&&(ht===!0||C!==I)){let Lt=C===I&&Z.id===H;re.setState(Z,C,Lt)}let mt=!1,Ar=!1;Z.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Mn.state.version||Q.isBatchedMesh&&Ne.batching===!1||!Q.isBatchedMesh&&Ne.batching===!0||Q.isBatchedMesh&&Ne.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ne.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ne.instancing===!1||!Q.isInstancedMesh&&Ne.instancing===!0||Q.isSkinnedMesh&&Ne.skinning===!1||!Q.isSkinnedMesh&&Ne.skinning===!0||Q.isInstancedMesh&&Ne.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ne.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ne.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ne.instancingMorph===!1&&Q.morphTexture!==null||Ne.envMap!==He||Z.fog===!0&&Ne.fog!==ye||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==re.numPlanes||Ne.numIntersection!==re.numIntersection)||Ne.vertexAlphas!==Xe||Ne.vertexTangents!==at||Ne.morphTargets!==Oe||Ne.morphNormals!==st||Ne.morphColors!==kt||Ne.morphTargetsCount!==pn||Ne.numLightProbeGrids!==sp(y.state.lightProbeGridArray)?mt=!0:(Ne.outputColorSpace!==Se||Ne.toneMapping!==Ct)&&(Ar=!0):(mt=!0,Ne.__version=Z.version);let mn=Ne.currentProgram;(mt===!0||Ar===!0)&&(mn=Ar===!0?Rx(Z,V,Q,Se,Ct):Ea(Z,V,Q),O&&Z.isNodeMaterial&&O.onUpdateProgram(Z,mn,Ne));let al=!1,sr=!1,Er=!1,ft=mn.getUniforms(),on=Ne.uniforms;if(ee.useProgram(mn.program)&&(al=!0,sr=!0,Er=!0),Z.id!==H&&(H=Z.id,sr=!0),al||I!==C){ee.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ft.setValue(q,"projectionMatrix",C.projectionMatrix),ft.setValue(q,"viewMatrix",C.matrixWorldInverse);let jt=ft.map.cameraPosition;jt!==void 0&&jt.setValue(q,At.setFromMatrixPosition(C.matrixWorld)),gt.logarithmicDepthBuffer&&ft.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ft.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),I!==C&&(I=C,sr=!0,Er=!0)}if(Ne.needsLights&&(Mn.state.sunShadowMap.length>0&&ft.setValue(q,"sunShadowMap",Mn.state.sunShadowMap,Re),Mn.state.directionalShadowMap.length>0&&ft.setValue(q,"directionalShadowMap",Mn.state.directionalShadowMap,Re),Mn.state.spotShadowMap.length>0&&ft.setValue(q,"spotShadowMap",Mn.state.spotShadowMap,Re),Mn.state.pointShadowMap.length>0&&ft.setValue(q,"pointShadowMap",Mn.state.pointShadowMap,Re)),Q.isSkinnedMesh){ft.setOptional(q,Q,"bindMatrix"),ft.setOptional(q,Q,"bindMatrixInverse");let Lt=Q.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ft.setValue(q,"boneTexture",Lt.boneTexture,Re))}Q.isBatchedMesh&&(ft.setOptional(q,Q,"batchingTexture"),ft.setValue(q,"batchingTexture",Q._matricesTexture,Re),ft.setOptional(q,Q,"batchingIdTexture"),ft.setValue(q,"batchingIdTexture",Q._indirectTexture,Re),ft.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ft.setValue(q,"batchingColorTexture",Q._colorsTexture,Re));let ii=te.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&k.update(Q,te,mn),(sr||Ne.receiveShadow!==Q.receiveShadow)&&(Ne.receiveShadow=Q.receiveShadow,ft.setValue(q,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(on.envMapIntensity.value=V.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=FM()),sr){if(ft.setValue(q,"toneMappingExposure",E.toneMappingExposure),Ne.needsLights&&Lx(on,Er),ye&&Z.fog===!0&&me.refreshFogUniforms(on,ye),me.refreshMaterialUniforms(on,Z,J,oe,y.state.transmissionRenderTarget[C.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Lt=S,jt=0;for(let xi of y.state.lightProbeGridArray)xi.texture!==null&&(Lt.textures[jt]=xi.texture,Lt.min[jt]=xi.boundingBox.min,Lt.max[jt]=xi.boundingBox.max,Lt.resolution[jt]=xi.resolution,Lt.intensity[jt]=xi.intensity,jt++);for(let xi in Lt)Lt[xi].length=jt;on.probesSH.value=Lt.textures,on.probesMin.value=Lt.min,on.probesMax.value=Lt.max,on.probesResolution.value=Lt.resolution,on.probesIntensity.value=Lt.intensity}ra.upload(q,ap(Ne),on,Re)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ra.upload(q,ap(Ne),on,Re),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ft.setValue(q,"center",Q.center),ft.setValue(q,"modelViewMatrix",Q.modelViewMatrix),ft.setValue(q,"normalMatrix",Q.normalMatrix),ft.setValue(q,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){let Lt=Z.uniformsGroups;for(let jt=0,xi=Lt.length;jt<xi;jt++){let cp=Lt[jt];be.update(cp,mn),be.bind(cp,mn)}}return mn}function Lx(C,V){C.ambientLightColor.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Ix(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,V,te){let Z=Ce.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ce.get(C.texture).__webglTexture=V,Ce.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let te=Ce.get(C);te.__webglFramebuffer=V,te.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,te=0){G=C,N=V,F=te;let Z=null,Q=!1,ye=!1;if(C){let Se=Ce.get(C);if(Se.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(q.FRAMEBUFFER,Se.__webglFramebuffer),W.copy(C.viewport),X.copy(C.scissor),le=C.scissorTest,ee.viewport(W),ee.scissor(X),ee.setScissorTest(le),H=-1;return}else if(Se.__webglFramebuffer===void 0)Re.setupRenderTarget(C);else if(Se.__hasExternalTextures)Re.rebindTextures(C,Ce.get(C.texture).__webglTexture,Ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Xe=C.depthTexture;if(Se.__boundDepthTexture!==Xe){if(Xe!==null&&Ce.has(Xe)&&(C.width!==Xe.image.width||C.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(C)}}let Ee=C.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ye=!0);let He=Ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(He[V])?Z=He[V][te]:Z=He[V],Q=!0):C.samples>0&&Re.useMultisampledRTT(C)===!1?Z=Ce.get(C).__webglMultisampledFramebuffer:Array.isArray(He)?Z=He[te]:Z=He,W.copy(C.viewport),X.copy(C.scissor),le=C.scissorTest}else W.copy(ne).multiplyScalar(J).round(),X.copy(ue).multiplyScalar(J).round(),le=Le;if(te!==0&&(Z=b),ee.bindFramebuffer(q.FRAMEBUFFER,Z)&&ee.drawBuffers(C,Z),ee.viewport(W),ee.scissor(X),ee.setScissorTest(le),Q){let Se=Ce.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+V,Se.__webglTexture,te)}else if(ye){let Se=V;for(let Ee=0;Ee<C.textures.length;Ee++){let He=Ce.get(C.textures[Ee]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ee,He.__webglTexture,te,Se)}}else if(C!==null&&te!==0){let Se=Ce.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Se.__webglTexture,te)}H=-1};function lp(C){let V=Ce.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=gt.textureFormatReadable(C.format),V.__typeReadable=gt.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,te,Z,Q,ye,De,Se=0){if(!(C&&C.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ee=Ee[De]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let He=ee.getBoundFramebuffer(q.READ_FRAMEBUFFER);ee.bindFramebuffer(q.READ_FRAMEBUFFER,Ee);try{let Xe=C.textures[Se],at=Xe.format,Oe=Xe.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Se);let st=lp(Xe);if(st.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Z&&te>=0&&te<=C.height-Q&&q.readPixels(V,te,Z,Q,_e.convert(at),_e.convert(Oe),ye)}finally{ee.bindFramebuffer(q.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(C,V,te,Z,Q,ye,De,Se=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ee=Ee[De]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(V>=0&&V<=C.width-Z&&te>=0&&te<=C.height-Q){let He=ee.getBoundFramebuffer(q.READ_FRAMEBUFFER);ee.bindFramebuffer(q.READ_FRAMEBUFFER,Ee);let Xe=C.textures[Se],at=Xe.format,Oe=Xe.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Se);let st=lp(Xe);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,kt),q.bufferData(q.PIXEL_PACK_BUFFER,ye.byteLength,q.STREAM_READ),q.readPixels(V,te,Z,Q,_e.convert(at),_e.convert(Oe),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),ee.bindFramebuffer(q.READ_FRAMEBUFFER,He);let Ct=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Ym(q,Ct,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,kt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ye),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(kt),q.deleteSync(Ct),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,te=0){let Z=Math.pow(2,-te),Q=Math.floor(C.image.width*Z),ye=Math.floor(C.image.height*Z),De=V!==null?V.x:0,Se=V!==null?V.y:0;Re.setTexture2D(C,0),ee.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,te,0,0,De,Se,Q,ye),ee.unbindTexture()},this.copyTextureToTexture=function(C,V,te=null,Z=null,Q=0,ye=0){let De,Se,Ee,He,Xe,at,Oe,st,kt,Ct=C.isCompressedTexture?C.mipmaps[ye]:C.image;if(te!==null)De=te.max.x-te.min.x,Se=te.max.y-te.min.y,Ee=te.isBox3?te.max.z-te.min.z:1,He=te.min.x,Xe=te.min.y,at=te.isBox3?te.min.z:0;else{let ft=Math.pow(2,-Q);De=Math.floor(C.width*ft),Se=Math.floor(C.height*ft),C.isDataArrayTexture?Ee=Ct.depth:C.isData3DTexture?Ee=Math.floor(Ct.depth*ft):Ee=1,He=0,Xe=0,at=0}Z!==null?(Oe=Z.x,st=Z.y,kt=Z.z):(Oe=0,st=0,kt=0);let Et=_e.convert(V.format),pn=_e.convert(V.type),Ne;V.isData3DTexture?(Re.setTexture3D(V,0),Ne=q.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Re.setTexture2DArray(V,0),Ne=q.TEXTURE_2D_ARRAY):(Re.setTexture2D(V,0),Ne=q.TEXTURE_2D),ee.activeTexture(q.TEXTURE0),ee.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,V.flipY),ee.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ee.pixelStorei(q.UNPACK_ALIGNMENT,V.unpackAlignment);let Mn=ee.getParameter(q.UNPACK_ROW_LENGTH),mt=ee.getParameter(q.UNPACK_IMAGE_HEIGHT),Ar=ee.getParameter(q.UNPACK_SKIP_PIXELS),mn=ee.getParameter(q.UNPACK_SKIP_ROWS),al=ee.getParameter(q.UNPACK_SKIP_IMAGES);ee.pixelStorei(q.UNPACK_ROW_LENGTH,Ct.width),ee.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ct.height),ee.pixelStorei(q.UNPACK_SKIP_PIXELS,He),ee.pixelStorei(q.UNPACK_SKIP_ROWS,Xe),ee.pixelStorei(q.UNPACK_SKIP_IMAGES,at);let sr=C.isDataArrayTexture||C.isData3DTexture,Er=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let ft=Ce.get(C),on=Ce.get(V),ii=Ce.get(ft.__renderTarget),Lt=Ce.get(on.__renderTarget);ee.bindFramebuffer(q.READ_FRAMEBUFFER,ii.__webglFramebuffer),ee.bindFramebuffer(q.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let jt=0;jt<Ee;jt++)sr&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ce.get(C).__webglTexture,Q,at+jt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ce.get(V).__webglTexture,ye,kt+jt)),q.blitFramebuffer(He,Xe,He+De,Xe+Se,Oe,st,Oe+De,st+Se,q.DEPTH_BUFFER_BIT,q.NEAREST);ee.bindFramebuffer(q.READ_FRAMEBUFFER,null),ee.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||Ce.has(C)){let ft=Ce.get(C),on=Ce.get(V);ee.bindFramebuffer(q.READ_FRAMEBUFFER,L),ee.bindFramebuffer(q.DRAW_FRAMEBUFFER,R);for(let ii=0;ii<Ee;ii++)sr?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ft.__webglTexture,Q,at+ii):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ft.__webglTexture,Q),Er?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,on.__webglTexture,ye,kt+ii):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,on.__webglTexture,ye),Q!==0?q.blitFramebuffer(He,Xe,He+De,Xe+Se,Oe,st,Oe+De,st+Se,q.COLOR_BUFFER_BIT,q.NEAREST):Er?q.copyTexSubImage3D(Ne,ye,Oe,st,kt+ii,He,Xe,De,Se):q.copyTexSubImage2D(Ne,ye,Oe,st,He,Xe,De,Se);ee.bindFramebuffer(q.READ_FRAMEBUFFER,null),ee.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Er?C.isDataTexture||C.isData3DTexture?q.texSubImage3D(Ne,ye,Oe,st,kt,De,Se,Ee,Et,pn,Ct.data):V.isCompressedArrayTexture?q.compressedTexSubImage3D(Ne,ye,Oe,st,kt,Ct.width,Ct.height,Ee,Et,Ct.data):q.texSubImage3D(Ne,ye,Oe,st,kt,De,Se,Ee,Et,pn,Ct):C.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,ye,Oe,st,De,Se,Et,pn,Ct.data):C.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,ye,Oe,st,Ct.width,Ct.height,Et,Ct.data):q.texSubImage2D(q.TEXTURE_2D,ye,Oe,st,De,Se,Et,pn,Ct);ee.pixelStorei(q.UNPACK_ROW_LENGTH,Mn),ee.pixelStorei(q.UNPACK_IMAGE_HEIGHT,mt),ee.pixelStorei(q.UNPACK_SKIP_PIXELS,Ar),ee.pixelStorei(q.UNPACK_SKIP_ROWS,mn),ee.pixelStorei(q.UNPACK_SKIP_IMAGES,al),ye===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&q.generateMipmap(Ne),ee.unbindTexture()},this.initRenderTarget=function(C){Ce.get(C).__webglFramebuffer===void 0&&Re.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Re.setTextureCube(C,0):C.isData3DTexture?Re.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Re.setTexture2DArray(C,0):Re.setTexture2D(C,0),ee.unbindTexture()},this.resetState=function(){N=0,F=0,G=null,ee.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};function xf(i){let e=new Map,t=new Map,n=i.clone();return Dg(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Dg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Dg(i.children[n],e.children[n],t)}var{abs:is,sin:Do,cos:Ld,hypot:rs,max:Id,min:_f,exp:vf,atan2:yf,sign:Sf}=Math,Dd=i=>nn.smoothstep(i,0,1),Ng=[14316604,2320233,12627342,8606332,5467802,9318961,3487305],OM=[[8.14,10,8.14,43,.27],[8.6,8,-8.6,8,.055],[-8.26,9,-8.26,45,.64],[-8.15,-8.3,8.15,-8.3,.51],[8.22,-9,8.22,-49,.22],[-8.17,-46,-8.17,-9,.45],[-49,8.2,-10,8.2,.73],[10,-8.3,50,-8.3,.32],[55.78,44,55.78,10,.4],[-55.86,10,-55.86,49,.55],[-55.83,-9,-55.83,-48,.66],[55.83,-10,55.83,-49,.4],[9,55.82,51,55.82,.54],[-49,-55.82,-10,-55.82,.88],[-8.4,56.1,8.4,56.1,.4],[8.4,-55.8,-8.4,-55.8,.85],[56.1,8.45,56.1,-8.45,.22],[-56.14,-8.4,-56.14,8.4,.61]];function Ug(i,{hero:e,clips:t}){let{scene:n,blocks:r}=i;function s(u){let p=xf(e),v=new un;p.visible=!0,p.rotation.set(0,0,0),p.position.set(0,-.93,0),v.add(p),n.add(v);let m=new vt({color:Ng[u.id%Ng.length],roughness:.86}),x=new vt({color:[2634565,3158070,5851453][u.id%3]}),_=[];p.traverse(g=>{if(!g.isMesh)return;let M=g.material.name;(["Hair","Hair umber","Steel","Watch dial","Laces","Ear interior","Stitching"].includes(M)||u.id%3!==1&&["Webbing","Bag"].includes(M))&&_.push(g),M==="Cotton denim"&&g.parent.name!=="Head"&&(g.material=g.name.includes("Leg")?x:m)}),_.forEach(g=>g.removeFromParent());let w=new Jr(p),S=t.map((g,M)=>w.clipAction(g).setEffectiveWeight(M===1?1:0).play()),T={};for(let g of["Chest","Skull","LShoulder","RShoulder","LElbow","RElbow","LHip","RHip","LKnee","RKnee"])T[g]=p.getObjectByName(g);let y=[1,.94,1.02,.975][u.id%4];return v.scale.set(y*(u.id%2?1.09:.94),y,y),{pivot:v,mixer:w,actions:S,joints:T,scale:y}}let a=OM.map(([u,p,v,m,x],_)=>({id:_,x:u+(v-u)*x,z:p+(m-p)*x,ends:[[u,p],[v,m]],to:1,angle:yf(v-u,m-p),panic:0,wait:0,phase:x,fall:null,safe:0,motion:0}));function o(u,p,v){for(let m of a){let x=m.x-u,_=m.z-p;if(m.fall||rs(x,_)>_f(17,5+v*.82))continue;let[[w,S],[T,y]]=m.ends;m.to=+(x*(T-w)+_*(y-S)>=0),m.wait=0,m.panic=2.3+m.id%3*.45,rs(m.x-m.ends[m.to][0],m.z-m.ends[m.to][1])<.7&&(m.wait=m.panic+.6)}}let l=(u,p)=>r.some(([v,m,x,_])=>is(v-u)<x+.19&&is(m-p)<_+.19);function c(u,p){for(let v of p){let m=rs(v.vx,v.vz),x=v.g,_=u.x-x.position.x,w=u.z-x.position.z;if(is(_)>24||is(w)>24)continue;if(m<=2.2&&Gn(x,u.x,u.z,.24)){let y=Ld(x.rotation.y),g=Do(x.rotation.y),M=Sf(_*y-w*g)||1,U=Sf(_*g+w*y)||1,E=x.userData.W+.26-is(_*y-w*g),P=x.userData.L+.26-is(_*g+w*y),O=u.x+(E<P?M*E*y:U*P*g),b=u.z+(E<P?-M*E*g:U*P*y);l(O,b)||(u.x=O,u.z=b)}if(m<.5)continue;let S=(_*v.vx+w*v.vz)/m,T=(_*v.vz-w*v.vx)/m;if(!u.safe&&m>2.2&&Gn(x,u.x,u.z,.18)&&S>-.72){let y=(Sf(T)||1)*(1.55+_f(1.7,m*.12)),g=_f(1,m/15);u.fall={t:0,power:g,vx:v.vx/m*(2+5*g)+v.vz/m*y,vz:v.vz/m*(2+5*g)-v.vx/m*y},u.angle=yf(-v.vx,-v.vz),m>6&&i.fx.dent(x,g*.19,u.x,u.z),o(u.x,u.z,m);return}if(!u.panic&&S>0&&S<x.userData.L+_f(5.5,m*.68)&&is(T)<1.76&&m>4){let[[y,g],[M,U]]=u.ends;u.to=+(T*((M-y)*v.vz-(U-g)*v.vx)>0),u.wait=.12+.09*(u.id%4),u.panic=2.1}}}function f(u,p,v){if(u.safe=Id(0,u.safe-p),u.panic=Id(0,u.panic-p),u.fall||c(u,v),u.fall){let U=u.fall,E=U.t+=p,P=vf(-p*(E<.48?1.27:5));if(U.vx*=P,U.vz*=P,l(u.x+U.vx*p,u.z)?U.vx*=-.18:u.x+=U.vx*p,l(u.x,u.z+U.vz*p)?U.vz*=-.18:u.z+=U.vz*p,E>.36)for(let{g:O}of v){if(!Gn(O,u.x,u.z,.36))continue;let b=O.rotation.y,L=Ld(b),R=Do(b),N=Sf((u.x-O.position.x)*L-(u.z-O.position.z)*R)||1,F=u.x+L*N*p*3.4,G=u.z-R*N*p*3.4;l(F,G)||(u.x=F,u.z=G)}if(u.motion=0,E>2.25+U.power*1.35){u.fall=null,u.safe=1.5,u.panic=2.6,u.wait=0;let[O,b]=u.ends;u.to=+(rs(O[0]-u.x,O[1]-u.z)>rs(b[0]-u.x,b[1]-u.z))}return}if(u.motion=0,u.wait>0){u.wait-=p;return}let[m,x]=u.ends[u.to],_=m-u.x,w=x-u.z,S=rs(_,w);if(S<.17){u.to^=1,u.wait=u.panic+.65+u.id%3*.37;return}let T=yf(_,w)-u.angle;u.angle+=yf(Do(T),Ld(T))*(1-vf(-p*12));let y=u.panic?3.5:1.26+u.id%4*.085,g=u.x+y*p*_/S,M=u.z+y*p*w/S;if(l(g,M)){u.to^=1,u.wait=.25;return}if(v.some(U=>Gn(U.g,g,M,.24)&&!Gn(U.g,u.x,u.z,.24))){u.to^=1,u.wait=u.panic?.08:.42;return}u.x=g,u.z=M,u.motion=y,u.phase=(u.phase+p*y/(u.panic?2.45:1.39))%1}function d(u,p){let{pivot:v,scale:m,mixer:x,actions:_,joints:w}=u.model,S=u.fall,T=S?.t||0,y=S?Dd((T-1.42-S.power*1.35)/.83):0,g=S?Dd(T/.48)*(1-y):0,M=S?Id(0,(1.6+S.power*2.7)*T-4.9*T*T):0;v.position.set(u.x,In(u.x,u.z)+(.934-.745*g)*m+M,u.z),v.rotation.set(-g*1.52,u.angle,.25*g*Do(T*5)*vf(-T),"YXZ");let U=u.motion?u.panic?2:1:0;if(_.forEach((E,P)=>{E.weight+=((P===U?1:0)-E.weight)*(1-vf(-p*19)),P?E.time=u.phase*(P===1?1.02:.7):E.time+=p}),x.update(0),S){let E=Dd(T/.16)*(1-y),P=Do(y*Math.PI);w.Chest.rotateX(.15*g+.76*P),w.Skull.rotateX(.22*g);for(let O of["L","R"]){let b=O==="L"?1:-1;w[O+"Shoulder"].rotateZ(b*E*(.96+.34*b)),w[O+"Elbow"].rotateX(-E*.55),w[O+"Hip"].rotateX(-E*(.43+.2*b)-P*.64),w[O+"Knee"].rotateX(E*(.83+.41*b)+P*.77)}}}function h(u,p,v){for(let m of a){f(m,u,p);let x=rs(m.x-v.x,m.z-v.z)<42;x&&!m.model&&(m.model=s(m)),m.model&&(m.model.pivot.visible=x),x&&d(m,u)}}return{tick:h,alarm:o,list:a,inPath:u=>a.some(p=>u(p.x,p.z,.34))}}var{abs:Jt,min:Fg,max:ss,hypot:Nd,sin:Bn,cos:Zn,PI:oa,sign:Og}=Math,as=i=>document.querySelector(i),{clamp:la,damp:No}=nn;function Bg(i,e,t,n,r){let{auto:s,blocks:a,camera:o,traffic:l}=i,{L:c,W:f,base:d,type:h,body:u,spin:p}=s.userData,v=s.position,m=e.position,x=null,_=0,w=0,S=0,{fx:T,weather:y,flow:g}=i,M=g?.player,U=0,E=0,P=0;function O(){if(!M?.pending)return;let xe=s.rotation.y,ne=b;b=-Bn(xe)*M.vx-Zn(xe)*M.vz,U=M.vx+Bn(xe)*b,E=M.vz+Zn(xe)*b,P=ss(P,Fg(.13,Nd(U,E,b-ne)*.011)),_=w=0,M.pending=!1}let b=0,L=0,R=0,N=!1,F=!1,G=0,H=0,I=.29,W=0,X=[[4.75,-30,0],[-4.75,-30,oa],[-33,5.25,-oa/2],[59.25,30,oa],[32,-58.75,oa/2],[4.75,24.75,0],[-59.25,33,0]][n.place];r&&(v.set(X[0],0,X[1]),s.rotation.y=X[2],i.usedCar=!1,Cr(s,1),g?.clearSlot());let le=(xe,ne,ue=.26)=>{let Le=xe-v.x,Ue=ne-v.z,Ie=s.rotation.y;return Jt(Zn(Ie)*Le-Bn(Ie)*Ue)<f+ue&&Jt(Bn(Ie)*Le+Zn(Ie)*Ue)<c+ue},$=()=>Nd(v.x-m.x,v.z-m.z)<5.5;function j(){for(let xe of[-.35,1.1,-1.3,2.9])for(let ne of[-1.66,1.66,0]){let ue=s.rotation.y,Le=v.x+Zn(ue)*ne+Bn(ue)*xe,Ue=v.z-Bn(ue)*ne+Zn(ue)*xe;if(!le(Le,Ue)&&!a.some(([Ie,je,ht,Ze])=>Jt(Ie-Le)<ht+.32&&Jt(je-Ue)<Ze+.32)&&!l.some(([Ie])=>Gn(Ie,Le,Ue,.34)))return[Le,In(Le,Ue)+.007,Ue]}}function K(){let xe=j();return xe?(g?.reset(),U=E=0,m.set(...xe),e.rotation.y=s.rotation.y+oa,e.visible=!0,N=!1,t.clear(),b=0,L=0,F=!1,_=w=0,T?.skid(0,0,0,0),Cr(s,1),p(0),!0):(F=!1,!1)}function oe(){if(N){F=!0;return}M&&(M.driving=!0),N=!0,t.clear(),e.visible=!1,m.copy(v),R=s.rotation.y,H=0,W=0,G=0}function J(xe,ne,ue,Le){O();let Ue=[72,101,133,115][h-4]/3.6,Ie=b,je=y?.wet??0;S=Math.max(0,S-xe);let ht=(t.has("ShiftLeft")||t.has("ShiftRight"))&&b>4.5&&!Le&&!F;t.has("KeyR")&&Jt(b)<.3&&T?.repair();let Ze=Le||F||b*ne<0;Le||F||!ne?b=Og(b)*ss(0,Jt(b)-xe*(Le||F?13*(1-.18*je):1.55+Jt(b)*.074)):b=la(b+xe*ne*(Ze?11:ne<0?4:[4.1,5.6,7.2,6.1][h-4]),-6,Ue);let At=ll(v.x,v.z);At>7&&(b*=Math.exp(-xe*(At>11.5?.84:.4))),ht&&(b*=Math.exp(-xe*(.24+.12*Jt(_)))),L=No(L,ue*.59/(1+.007*b*b),ue?7:11,xe);let rt=Math.max(1,Math.ceil(xe*90)),Yt=0;for(let Re=0;Re<rt;Re++){let D=xe/rt,A=b*D,Y=b*Math.tan(L)/(d*2),ce=_,ie=ht?la((b-4.5)/4,0,1):0;w=No(w,Y*(1+ie*.51),ht?5:12,D),_=No(_,ie*la(w*.43,-.69,.69)*(1+je*.22),ht?4.8:5.7-je*2,D);let me=Y*D+(_-ce)+ie*Y*D*.13,ge=s.rotation.y+me+(M?.turn||0)*D;M&&(M.turn*=Math.exp(-2.6*D)),U*=Math.exp(-3.3*D),E*=Math.exp(-3.3*D);let ae=ge-me*.5-(_+ce)*.5,re=v.x+U*D-Bn(ae)*A-d*(Bn(ge-_)-Bn(ge-me-ce)),pe=v.z+E*D-Zn(ae)*A-d*(Zn(ge-_)-Zn(ge-me-ce));M&&(M.vx=(re-v.x)/ss(1e-6,D),M.vz=(pe-v.z)/ss(1e-6,D));let ve=cl(re,pe,ge,f+.023,c+.055,a,l);if(ve){if(ve.other&&g){g.contact(M,ve),O(),M.turn*=.94;break}let k=Og(b||1)*Nd(b,U,E);S<=0&&Jt(k)>4&&i.people?.alarm(re,pe,Jt(k));let se=!ve.other&&S<=0&&T?.hit(ve,k,ge);if(S=.29,se){b*=.53;continue}M&&(M.turn=M.vx=M.vz=0),b=U=E=0,_=w=0;break}v.set(re,0,pe),s.rotation.y=ge,Yt+=A}Yt&&(i.usedCar=!0),T?.skid(xe,_,b,je);let Vt=as("#slideInfo");if(Vt&&T&&(Vt.textContent=T.degrees>5?"\u0414\u0440\u0438\u0444\u0442 \xB7 "+T.degrees+"\xB0":T.damage?"\u0423\u0440\u043E\u043D "+T.damage+"%"+(Jt(b)<.3?" \xB7 \u041F\u043E\u0447\u0438\u043D\u0438\u0442\u044C":""):"",Vt.hidden=!Vt.textContent,Vt.disabled=Jt(b)>.3),p(Yt,L,Ze||ht),Cr(s,xe,la((b-Ie)*.003/ss(.001,xe),-.046,.024),la(-L*b*b*.0024,-.067,.067)),m.copy(v),F&&Jt(b)<.12&&K())return!0;W-=xe,(W<0||Jt(b)>2&&W<1.38)&&(H=No(H,0,5,xe));let an=s.rotation.y-_*.77-R;R+=Math.atan2(Bn(an),Zn(an))*(1-Math.exp(-7*xe));let q=R+H,Wt=(G?10.4:7.08)+ss(0,.84-o.aspect)*4+ss(0,.72-o.aspect)*Jt(_)*14+Jt(b)*.045,We=Wt*Zn(I),gt=1.04+Wt*Bn(I),ee=Bn(q),$e=Zn(q);for(let Re=2;Re<We;Re+=.3)if(a.some(([D,A,Y,ce,ie=20])=>Y+ce>.85&&ie>1.3+Re*Bn(I)&&Jt(v.x+ee*Re-D)<Y+.23&&Jt(v.z+$e*Re-A)<ce+.23)){gt+=We-Re,We=Re-.32;break}let Ce=Fg(We,No(x??We,We,5,xe));return x=Ce,o.position.set(v.x+ee*Ce,gt+u.position.y+(We-Ce)*.43,v.z+$e*Ce),o.lookAt(v.x-ee,1+u.position.y,v.z-$e),P*=Math.exp(-xe*9),P>.002&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(o.translateY(P*Math.sin(72*P)),o.rotateZ(.19*P*Math.cos(88*P))),as("#speed").textContent=Math.round(Jt(b)*3.6),as("#gear").textContent=F?"\u0421\u0422\u041E\u041F":b<-.05?"R":b>.05?"D":"P",as("#locator").setAttribute("transform",`translate(${v.x} ${v.z}) rotate(${-s.rotation.y*180/oa})`),!1}function fe(){let xe=(ne,ue)=>{let Le=as(ne);Le.onpointerdown=Ue=>{Le.setPointerCapture(Ue.pointerId),t.add(ue),Le.classList.add("pressed")},Le.onlostpointercapture=()=>{t.delete(ue),Le.classList.remove("pressed")}};xe("#left","KeyA"),xe("#right","KeyD"),xe("#gas","KeyW"),xe("#reverse","KeyS"),xe("#brake","Space"),xe("#slip","ShiftLeft"),as("#slideInfo").onclick=()=>{Jt(b)<.3&&T.repair()},as("#cam").onclick=()=>G^=1}return{get driving(){return N},get angle(){return R+H},start:oe,leave:K,available:$,inside:le,step:J,controls:fe,pan(xe,ne){H-=xe*.007,I=la(I+ne*.004,.075,.79),W=1.85},camera(){G^=1}}}function kg(i,e){return`<div class="dash glass"><b id="gear">P</b><strong id="speed">0</strong><small>\u043A\u043C/\u0447</small></div>
 <svg id="mini" viewBox="-128 -128 256 256">
 ${[-64,0,64].map(t=>`<path stroke="#647283" stroke-width="14" d="M-128 ${t}h256M${t} -128v256"/>`).join("")}
 ${i.map(([,t,n,r],s)=>`<circle cx="${t}" cy="${n}" r="${s===e?12:5}" fill="${r}" stroke="#151a22" stroke-width="2"/>`).join("")}
 <path id="locator" fill="#ffcc25" stroke="#181c25" stroke-width="3" d="M0 -16L11 12L0 7L-11 12Z"/></svg>
 <button id="slideInfo" class="glass" hidden></button><button id="slip" class="glass">\u0414\u0440\u0438\u0444\u0442</button><div class="pedals"><button id="left">\u276E</button><button id="right">\u276F</button><button id="brake">\u0421\u0442\u043E\u043F</button><button id="reverse">R</button><button id="gas">\u0413\u0430\u0437</button></div>`}function ca(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Mt;l.morphTargetsRelative=o;let c=0;for(let f=0;f<i.length;++f){let d=i[f],h=0,u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(t){let f=0,d=[];for(let h=0;h<i.length;++h){let u=i[h].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+f);f+=i[h].attributes.position.count}l.setIndex(d)}for(let f in s){let d=zg(s[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(let f in a){let d=a[f][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<d;++h){let u=[];for(let v=0;v<a[f].length;++v)u.push(a[f][v][h]);let p=zg(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}}return l}function zg(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let f=i[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=f.isInterleavedBufferAttribute?yn:f.gpuType;if(r===-1&&(r=d),r!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let a=new e(s),o=new Nt(a,t,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let d=l/t;for(let h=0,u=f.count;h<u;h++)for(let p=0;p<t;p++){let v=f.getComponent(h,p);o.setComponent(h+d,p,v)}}else a.set(f.array,l);l+=f.count*t}return r!==void 0&&(o.gpuType=r),o}var BM=new Float64Array(1),xT=new Int32Array(BM.buffer);function Ud(i,e){if(e===ad)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===na||e===Co){let t=i.getIndex();if(t===null){let s=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===na)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Hg;function Gg(){let i=new Ys;return Hg??=Promise.all(["urban.webp","panel.webp","foliage.webp"].map(e=>i.loadAsync(e))).then(([e,t,n])=>({ground:e,panel:t,foliage:n})).catch(e=>{throw Hg=null,e})}function Vg(i,e){let t=e.ground,n=new Map,r=new Uint8Array(256*256),s=68;for(let I=0;I<r.length;I++)s=s*16807%2147483647,r[I]=s%256;let a=new dr(r,256,256,ta);a.magFilter=Xt,a.generateMipmaps=!0,a.minFilter=Yn,a.wrapS=a.wrapT=Un,a.needsUpdate=!0;function o(I){I.uniforms.grain={value:a},I.fragmentShader=`uniform sampler2D grain;
`+I.fragmentShader}function l(I,W,X,le,$=!0){let j=document.createElement("canvas");j.width=X,j.height=le,j.getContext("2d").drawImage(t,I,W,X,le,0,0,X,le);let K=new Qt(j);return K.wrapS=K.wrapT=$?Si:Un,K.anisotropy=8,K.colorSpace=ct,K}function c(I,W,X,le=0){return new vt({map:I,color:W,roughness:X,bumpMap:le?I:null,bumpScale:le})}function f(I,W){n.has(I)||n.set(I,[]),n.get(I).push(W)}function d(I,W,X,le,$,j,K,oe=1,J=1){let fe=new en($,j),xe=fe.attributes.uv;for(let ne=0;ne<4;ne++)xe.setXY(ne,xe.getX(ne)*oe,xe.getY(ne)*J);K===null?fe.rotateX(-Math.PI/2):fe.rotateY(K),fe.translate(W,X,le),f(I,fe)}let h=c(l(629,1,624,598,!1),13554908,.81,.018),u=c(l(2,630,622,622),13226684,.98,.009),p=c(l(2,2,622,622),9475487,.78,.004),v=[],m={value:.14,light:{value:1},sunDir:{value:new z}};function x(I){for(let[W,X,le]of I){let $=Math.round(Math.sin(le)),j=Math.round(Math.cos(le));v.push(new lt(W+$*4,X+j*4,$,j))}}h.onBeforeCompile=I=>{o(I),I.fragmentShader=I.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   vec2 f=vMapUv/20.;
   float curb=min(min(f.x,1.-f.x),min(f.y,1.-f.y));
   float stain=texture2D(grain,f*.104).r*.68+texture2D(grain,f*.53).r*.32;
   diffuseColor.rgb*=mix(.53,1.08,smoothstep(.22,.74,stain))*(.69+.31*smoothstep(.0,.014,curb));
  `)},p.onBeforeCompile=I=>{o(I),I.uniforms.wetRoad=m,I.uniforms.lightLevel=m.light,I.uniforms.sunRay=m.sunDir,I.uniforms.bays={value:v},I.fragmentShader="uniform float wetRoad;uniform float lightLevel;uniform vec3 sunRay;uniform vec4 bays["+v.length+`];
`+I.fragmentShader,I.fragmentShader=I.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
  `)},d(p,0,0,0,298,298,null,85,85);let _=c(new Ot(e.panel),16777215,.9);_.map.needsUpdate=!0,_.map.wrapS=_.map.wrapT=Un,_.map.colorSpace=ct,_.map.anisotropy=4,_.onBeforeCompile=I=>{I.vertexShader=`varying vec3 facadeXYZ;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 facadeXYZ=position;`),I.fragmentShader=`varying vec3 facadeXYZ;
`+I.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   vec3 n=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
   float wall=dot(n,facadeXYZ);
   float variant=fract(sin(floor(wall*2.1))*38.17);
   vec3 plaster=mix(vec3(.63,.76,.98),vec3(1.,.66,.44),variant);
   diffuseColor.rgb*=mix(vec3(.42,.46,.54),plaster,smoothstep(.1,2.4,facadeXYZ.y));
  `)};let w=c(l(631,630,620,592),16777215,.46),S=c(l(637,633,177,590),14477807,.43),T=document.createElement("canvas");T.width=T.height=512;let y=T.getContext("2d");for(let I=0;I<4;I++)for(let W=0;W<8;W++){let X=W*64,le=I*128,$=(7*W+11*I)%13,j=y.createLinearGradient(X,le,X+12,le+115);j.addColorStop(0,$<4?"#355371":"#496987"),j.addColorStop(.79,$<4?"#718fa2":"#91adbb"),j.addColorStop(.8,"#354353"),j.addColorStop(1,"#243444"),y.fillStyle=j,y.fillRect(X,le,64,128),y.fillStyle="#192737",y.fillRect(X,le,2,128),y.fillRect(X,le,64,4),y.fillStyle="#c2d4d7",y.fillRect(X+2,le,1,128),y.fillRect(X,le+124,64,2),$%3===0&&(y.fillStyle="#24293855",y.fillRect(X+3,le+4,61,44+$*3))}let g=c(new Qt(T),16777215,.3);g.map.wrapS=g.map.wrapT=Un,g.map.colorSpace=ct,g.map.anisotropy=4;function M(I,W,X,le,$,j){let K=j?g:_;for(let oe of[-1,1])d(K,I,$/2,W+oe*(le/2+0),X,$,oe>0?0:Math.PI,Math.round(X/14),$/13),d(K,I+oe*(X/2+0),$/2,W,le,$,oe*Math.PI/2,Math.round(le/14),$/13)}function U(I){let W=document.createElement("canvas");W.width=512,W.height=384;let X=W.getContext("2d");if(X.fillStyle="#283139",X.fillRect(0,0,512,384),I)for(let j of[0,1]){let K=j*244+14;X.fillStyle="#43505b",X.fillRect(K,12,240,365),X.fillStyle="#1c2933",X.fillRect(K+32,42,177,183),X.drawImage(t,640,728,164,103,K+36,46,169,175),X.fillStyle="#222b31",X.fillRect(K+25,286,191,74),X.fillStyle="#34404a",X.fillRect(K+28,289,185,69),X.fillStyle="#c1c6c9",X.fillRect(K+(j?16:212),200,10,64)}else{for(let j=12;j<380;j+=10){let K=X.createLinearGradient(0,j,0,j+10);K.addColorStop(0,"#939a9c"),K.addColorStop(.28,"#71777b"),K.addColorStop(.85,"#656a70"),K.addColorStop(1,"#2f393f"),X.fillStyle=K,X.fillRect(10,j,492,10)}for(let j=0;j<4;j++){let K=30+j*116;X.fillStyle="#1d252c",X.fillRect(K,109,104,67),X.drawImage(t,636,721,163,91,K+5,114,94,57)}X.fillStyle="#323739",X.fillRect(227,328,58,11)}let le=X.createLinearGradient(0,0,0,384);le.addColorStop(0,"#04081688"),le.addColorStop(.23,"#00000000"),le.addColorStop(.88,"#00000000"),le.addColorStop(1,"#1a131957"),X.fillStyle=le,X.fillRect(0,0,512,384);let $=new Qt(W);return $.colorSpace=ct,$.anisotropy=4,c($,16777215,.75)}let E=U(!1),P=U(!0);function O(I,W,X,le,$,j){let K=j===1||j===6,oe=I+X*2.52,J=W+le*2.52;d(K?E:j===5?P:w,oe,1.87,J,4.4,3.54,$);for(let fe of[-1,1])d(K?E:S,oe+le*fe*4.38,1.87,J+X*fe*4.38,4.36,3.54,$,K?1:2,1);F(oe-X*.47,J-le*.47,X?3:15,X?15:3)}let b=document.createElement("canvas");b.width=b.height=96;let L=b.getContext("2d"),R=L.createRadialGradient(48,48,1,48,48,48);R.addColorStop(0,"#1c1720a8"),R.addColorStop(.56,"#1c172054"),R.addColorStop(1,"#1c172000"),L.fillStyle=R,L.fillRect(0,0,96,96);let N=new bt({map:new Qt(b),transparent:!0,depthWrite:!1});function F(I,W,X,le,$=.11){d(N,I,$,W,X,le,null)}function G(I,W){d(h,I,.101,W,49.64,49.64,null,20,20),d(u,I,.161,W,41,41,null,23,23);for(let X of[-1,1])d(u,I,.128,W+X*20.5,41,.066,X>0?0:Math.PI,23,.045),d(u,I+X*20.5,.128,W,41,.066,X*Math.PI/2,23,.045)}function H(){for(let[I,W]of n){let X=new ot(ca(W),I);X.receiveShadow=!I.transparent,i.add(X)}n.clear()}return{building:M,ground:G,entrance:O,shade:F,finish:H,grain:a,stopMarkings:x,wet:m}}var Mf=class extends wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new bf(t,it.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new bf(t,it.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new nh(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Zi.extractUrlBase(e);a=Zi.resolveURL(c,this.path)}else a=Zi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new $s(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(f){t(f),s.manager.itemEnd(e)},o)}catch(f){o(f)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Yg){try{a[it.KHR_BINARY_GLTF]=new ih(e)}catch(d){r&&r(d);return}s=JSON.parse(a[it.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new fh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let d=this.pluginCallbacks[f](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let d=s.extensionsUsed[f],h=s.extensionsRequired||[];switch(d){case it.KHR_MATERIALS_UNLIT:a[d]=new zd;break;case it.KHR_DRACO_MESH_COMPRESSION:a[d]=new rh(s,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:a[d]=new sh;break;case it.KHR_MESH_QUANTIZATION:a[d]=new ah;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function kM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Bt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kd=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,f=new Pe(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],wn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ti(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new go(f),c.distance=d;break;case"spot":c=new mo(f),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},zd=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return bt}extendParams(e,t,n){let r=[];e.color=new Pe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],wn),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,ct))}return Promise.all(r)}},Hd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Gd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(s,s)}return Promise.all(r)}},Vd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},Wd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},qd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Xd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],wn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ct)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},$d=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},Yd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(s[0],s[1],s[2],wn),Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Zd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(s[0],s[1],s[2],wn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ct)),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},jd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Qd=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},eh=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},th=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},bf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,f=r.count,d=r.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(f,d,h,r.mode,r.filter).then(function(u){return u.buffer}):a.ready.then(function(){let u=new ArrayBuffer(f*d);return a.decodeGltfBuffer(new Uint8Array(u),f,d,h,r.mode,r.filter),u})})}else return null}},nh=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(f=>(l[c]=f,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let f=c.pop(),d=f.isGroup?f.children:[f],h=c[0].count,u=[];for(let p of d){let v=new Ye,m=new z,x=new ln,_=new z(1,1,1),w=new ui(p.geometry,p.material,h);for(let T=0;T<h;T++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,T),l.SCALE&&_.fromBufferAttribute(l.SCALE,T),w.setMatrixAt(T,v.compose(m,x,_));let S=null;for(let T in l)if(T==="_COLOR_0"){let y=l[T];w.instanceColor=new Vi(y.array,y.itemSize,y.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(S===null){let g=w.geometry;S=new Mt,S.name=g.name;for(let M in g.attributes)S.setAttribute(M,g.attributes[M]);for(let M in g.morphAttributes)S.morphAttributes[M]=g.morphAttributes[M];g.index!==null&&S.setIndex(g.index),S.morphTargetsRelative=g.morphTargetsRelative;for(let M of g.groups)S.addGroup(M.start,M.count,M.materialIndex);g.boundingBox!==null&&(S.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(S.boundingSphere=g.boundingSphere.clone()),S.drawRange.start=g.drawRange.start,S.drawRange.count=g.drawRange.count,S.userData=Object.assign({},g.userData),w.geometry=S}let y=l[T];S.setAttribute(T,new Vi(y.array,y.itemSize,y.normalized))}_t.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),u.push(w)}return f.isGroup?(f.clear(),f.add(...u),f):u[0]}))}},Yg="glTF",Uo=12,Wg={JSON:1313821514,BIN:5130562},ih=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Uo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Uo,s=new DataView(e,Uo),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===Wg.JSON){let c=new Uint8Array(e,Uo+a,o);this.content=n.decode(c)}else if(l===Wg.BIN){let c=Uo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let f in a){let d=lh[f]||f.toLowerCase();o[d]=a[f]}for(let f in e.attributes){let d=lh[f]||f.toLowerCase();if(a[f]!==void 0){let h=n.accessors[e.attributes[f]],u=fa[h.componentType];c[d]=u.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(d,h){r.decodeDracoFile(f,function(u){for(let p in u.attributes){let v=u.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}d(u)},o,c,wn,h)})})}},sh=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ah=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},wf=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,f=r-t,d=(n-t)/f,h=d*d,u=h*d,p=e*c,v=p-c,m=-2*u+3*h,x=u-h,_=1-m,w=x-h+d;for(let S=0;S!==o;S++){let T=a[v+S+o],y=a[v+S+l]*f,g=a[p+S+o],M=a[p+S]*f;s[S]=_*T+w*y+m*g+x*M}return s}},zM=new ln,oh=class extends wf{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return zM.fromArray(s).normalize().toArray(s),s}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qg={9728:Rt,9729:Xt,9984:Qs,9985:bc,9986:So,9987:Yn},Xg={33071:Wn,33648:Si,10497:Un},Fd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},HM={CUBICSPLINE:void 0,LINEAR:Or,STEP:Fr},Od={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function GM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new vt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ai})),i.DefaultMaterial}function os(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function VM(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,f=e.length;c<f;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,f=e.length;c<f;c++){let d=e[c];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(r){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(h)}if(s){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let f=c[0],d=c[1],h=c[2];return n&&(i.morphAttributes.position=f),r&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function WM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function qM(i){let e,t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bd(t.attributes):e=i.indices+":"+Bd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Bd(i.targets[n]);return e}function Bd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ch(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function XM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $M=new Ye,fh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new kM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?(this.textureLoader=new $r(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new xo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $s(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return os(s,o,r),Ii(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,f]of a.children.entries())s(f,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(Zi.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=Fd[r.type],o=fa[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new Nt(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Fd[r.type],c=fa[r.componentType],f=c.BYTES_PER_ELEMENT,d=f*l,h=r.byteOffset||0,u=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,v,m;if(u&&u!==d){let x=Math.floor(h/u),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+x+":"+r.count,w=t.cache.get(_);w||(v=new c(o,x*u,r.count*u/f),w=new zr(v,u/f),t.cache.add(_,w)),m=new ur(w,l,h%u/f,p)}else o===null?v=new c(r.count*l):v=new c(o,h,r.count*l),m=new Nt(v,l,p);if(r.sparse!==void 0){let x=Fd.SCALAR,_=fa[r.sparse.indices.componentType],w=r.sparse.indices.byteOffset||0,S=r.sparse.values.byteOffset||0,T=new _(a[1],w,r.sparse.count*x),y=new c(a[2],S,r.sparse.count*l);o!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,M=T.length;g<M;g++){let U=T[g];if(m.setX(U,y[g*l]),l>=2&&m.setY(U,y[g*l+1]),l>=3&&m.setZ(U,y[g*l+2]),l>=4&&m.setW(U,y[g*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=a.name||o.name||"",f.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(f.name=o.uri);let h=(s.samplers||{})[a.sampler]||{};return f.magFilter=qg[h.magFilter]||Xt,f.minFilter=qg[h.minFilter]||Yn,f.wrapS=Xg[h.wrapS]||Un,f.wrapT=Xg[h.wrapT]||Un,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Rt&&f.minFilter!==Xt,r.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,f;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)f=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(u,p){t.parse(h,u,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let u=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");f=Promise.resolve(l).then(function(h){return new Promise(function(u,p){let v=u;t.isImageBitmapLoader===!0&&(v=function(m){let x=new Ot(m);x.needsUpdate=!0,u(x)}),t.load(Zi.resolveURL(h,s.path),v,void 0,p)})})}let d=f.then(function(h){return c===!0&&o.revokeObjectURL(l),Ii(h,a),h.userData.mimeType=a.mimeType||XM(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[it.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Xs,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new pr,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return vt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){let d=r[it.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,s,t))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],wn),o.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,ct)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Ut);let f=s.alphaMode||Od.OPAQUE;if(f===Od.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,f===Od.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==bt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Te(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==bt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==bt){let d=s.emissiveFactor;o.emissive=new Pe().setRGB(d[0],d[1],d[2],wn)}return s.emissiveTexture!==void 0&&a!==bt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,ct)),Promise.all(c).then(function(){let d=new a(o);return s.name&&(d.name=s.name),Ii(d,s),t.associations.set(d,{materials:e}),s.extensions&&os(r,d,s),d})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return $g(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],f=qM(c),d=r[f];if(d)a.push(d.promise);else{let h;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=$g(new Mt,c,t),c.mode===Jn.TRIANGLE_STRIP?h=h.then(u=>Ud(u,Co)):c.mode===Jn.TRIANGLE_FAN&&(h=h.then(u=>Ud(u,na))),r[f]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let f=a[l].material===void 0?GM(this.cache):this.getDependency("material",a[l].material);o.push(f)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),f=l[l.length-1],d=[];for(let u=0,p=f.length;u<p;u++){let v=f[u],m=a[u],x,_=c[u];if(m.mode===Jn.TRIANGLES||m.mode===Jn.TRIANGLE_STRIP||m.mode===Jn.TRIANGLE_FAN||m.mode===void 0){let w=s.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");w&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=w&&S?new ja(v,_):new ot(v,_),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===Jn.LINES)x=new Vr(v,_);else if(m.mode===Jn.LINE_STRIP)x=new Gr(v,_);else if(m.mode===Jn.LINE_LOOP)x=new eo(v,_);else if(m.mode===Jn.POINTS)x=new to(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&WM(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Ii(x,s),m.extensions&&os(r,x,m),t.assignFinalMaterial(x),d.push(x)}for(let u=0,p=d.length;u<p;u++)t.associations.set(d[u],{meshes:e,primitives:u});if(d.length===1)return s.extensions&&os(r,d[0],s),d[0];let h=new un;s.extensions&&os(r,h,s),t.associations.set(h,{meshes:e});for(let u=0,p=d.length;u<p;u++)h.add(d[u]);return h})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(nn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Zr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,f=a.length;c<f;c++){let d=a[c];if(d){o.push(d);let h=new Ye;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Qa(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],f=[];for(let d=0,h=r.channels.length;d<h;d++){let u=r.channels[d],p=r.samplers[u.sampler],v=u.target,m=v.node,x=r.parameters!==void 0?r.parameters[p.input]:p.input,_=r.parameters!==void 0?r.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",_)),c.push(p),f.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(f)]).then(function(d){let h=d[0],u=d[1],p=d[2],v=d[3],m=d[4],x=[];for(let w=0,S=h.length;w<S;w++){let T=h[w],y=u[w],g=p[w],M=v[w],U=m[w];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let E=n._createAnimationTracks(T,y,g,M,U);if(E)for(let P=0;P<E.length;P++)x.push(E[P])}let _=new Xr(s,void 0,x);return Ii(_,r),_})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,f=o.length;c<f;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let f=c[0],d=c[1],h=c[2];h!==null&&f.traverse(function(u){u.isSkinnedMesh&&u.bind(h,$M)});for(let u=0,p=d.length;u<p;u++)f.add(d[u]);if(f.userData.pivot!==void 0&&d.length>0){let u=f.userData.pivot,p=d[0];f.pivot=new z().fromArray(u),f.position.x-=u[0],f.position.y-=u[1],f.position.z-=u[2],p.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let f;if(s.isBone===!0?f=new qs:c.length>1?f=new un:c.length===1?f=c[0]:f=new _t,f!==c[0])for(let d=0,h=c.length;d<h;d++)f.add(c[d]);if(s.name&&(f.userData.name=s.name,f.name=a),Ii(f,s),s.extensions&&os(n,f,s),s.matrix!==void 0){let d=new Ye;d.fromArray(s.matrix),f.applyMatrix4(d)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!r.associations.has(f))r.associations.set(f,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let d=r.associations.get(f);r.associations.set(f,{...d})}return r.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new un;n.name&&(s.name=r.createUniqueName(n.name)),Ii(s,n),n.extensions&&os(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let f=0,d=l.length;f<d;f++){let h=l[f];h.parent!==null?s.add(xf(h)):s.add(h)}let c=f=>{let d=new Map;for(let[h,u]of r.associations)(h instanceof dn||h instanceof Ot)&&d.set(h,u);return f.traverse(h=>{let u=r.associations.get(h);u!=null&&d.set(h,u)}),d};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}vr[s.path]===vr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let f;switch(vr[s.path]){case vr.weights:f=$i;break;case vr.rotation:f=Yi;break;case vr.translation:case vr.scale:f=gr;break;default:n.itemSize===1?f=$i:f=gr;break}let d=r.interpolation!==void 0?HM[r.interpolation]:Or,h=this._getArrayFromAccessor(n);for(let u=0,p=l.length;u<p;u++){let v=new f(l[u]+"."+vr[s.path],t.array,h,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ch(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Yi?oh:wf;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function YM(i,e,t){let n=e.attributes,r=new On;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),o.normalized){let f=ch(fa[o.componentType]);r.min.multiplyScalar(f),r.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new z,l=new z;for(let c=0,f=s.length;c<f;c++){let d=s[c];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],u=h.min,p=h.max;if(u!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(u[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(u[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(u[2]),Math.abs(p[2]))),h.normalized){let v=ch(fa[h.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new An;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function $g(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=lh[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return nt.workingColorSpace!==wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Ii(i,e),YM(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?VM(i,e.targets,t):i})}var{sin:Kg,cos:TT,PI:Zg}=Math,KM=["\u2600 \u042F\u0441\u043D\u043E","\u2601 \u041E\u0431\u043B\u0430\u0447\u043D\u043E","\u2602 \u0414\u043E\u0436\u0434\u044C","\u224B \u0422\u0443\u043C\u0430\u043D"];function Jg(i,e,t,n,r){let s=new Float32Array(8100);for(let y=0;y<s.length;y+=6){let g=Math.random()*32-16,M=Math.random()*16,U=Math.random()*32-16;s.set([g,M,U,g+.045,M-.46,U+.012],y)}let a=new Mt,o=new Nt(s,3);a.setAttribute("position",o);let l=new Vr(a,new pr({color:13492223,transparent:!0,opacity:.32,depthWrite:!1}));l.frustumCulled=!1,i.add(l);let c=n.material.uniforms,f=c.sunDir.value,d=0,h=-1,u=0,p=0,v=!1,m=new Pe,x=new z,_=new z,w=52/e.shadow.mapSize.x;function S(y,g=1){if(y===h)return;h=y,v||(d=[0,0,1,2,1,3,0,1][(Math.floor((y-8)/3)+g-1)%8]??0);let M=(y-8)/11;f.set(-.18+1.23*Kg(M*Zg*.64),Math.max(.15,.26+.94*Kg(M*Zg)),-1+1.73*M).normalize(),_.crossVectors(e.up,f).normalize(),x.crossVectors(f,_).normalize(),c.night.value=y>=19?1:0,r.sunDir.value.copy(f)}function T(y,g){let M=nn.damp,U=c.night.value;u=M(u,[0,.77,1,.65][d],2.7,g),p=M(p,[0,.08,.28,1][d],2.8,g),r.light.value=(1-u)*(1-U),r.value=M(r.value,d===2?1:d===3?.5:.14,d===2?2:.54,g),c.cloud.value=u,c.haze.value=p;let E=Math.max(0,f.y-.22);t.intensity=U?.73:1.75+E*.65-u*.37,e.intensity=U?.32:(4.8-E*.82)*(1-.91*u),e.color.setHex(U?11124479:16765843).lerp(m.setHex(16447485),Math.min(1,E+u*.62)),i.fog.color.setHex(U?2504789:16762790).lerp(m.setHex(U?4741489:10268354),Math.min(1,u+E*.8+p)),i.fog.density=.0068+.034*p,n.position.copy(y),e.target.position.copy(y);for(let P of[_,x]){let O=P.dot(y);e.target.position.addScaledVector(P,Math.round(O/w)*w-O)}if(e.position.copy(e.target.position).addScaledVector(f,60),l.visible=d===2,l.visible){l.position.set(Math.floor(y.x/8)*8,0,Math.floor(y.z/8)*8);for(let P=0;P<s.length;P+=6){let O=(s[P+1]+16-15*g)%16;s[P+1]=O,s[P+4]=O-.46;let b=(s[P]+16+1.5*g)%32-16;s[P]=b,s[P+3]=b+.045}o.needsUpdate=!0}}return{time:S,update:T,cycle(){d=(d+1)%4,v=!0},get name(){return KM[d]},get wet(){return r.value}}}function jg(i,e,t){let{body:n,L:r,W:s,base:a}=e.userData,o=new WeakMap,l=new Map,c=0,f=null,d=0,h=0,u=0,p=440,v=new Nt(new Float32Array(p*18),3),m=new Mt;m.setAttribute("position",v);let x=new ot(m,new bt({color:1117716,opacity:.57,transparent:!0,side:Ut,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));x.frustumCulled=!1,i.add(x);let _=document.createElement("canvas");_.width=_.height=64;let w=_.getContext("2d"),S=w.createRadialGradient(32,32,1,32,32,32);S.addColorStop(0,"#ffffffaa"),S.addColorStop(.52,"#ffffff54"),S.addColorStop(1,"#ffffff00"),w.fillStyle=S,w.fillRect(0,0,64,64);let T=new Qt(_),y=Array.from({length:36},()=>{let R=new Ja(new Ws({map:T,transparent:!0,depthWrite:!1}));return R.visible=!1,i.add(R),R}),g=new ui(new vn(1,1,1),new vt({roughness:.43}),64);g.frustumCulled=!1,g.count=0,i.add(g);let M=[],U=[];function E(R=e){let N=o.get(R)||[];for(let[F,G]of N){let H=F.geometry;H.attributes.position.array.set(G),H.attributes.position.needsUpdate=!0,H.computeVertexNormals()}R.userData.damage=0,l.delete(R)}function P(R,N,F,G){let{body:H,W:I,L:W}=R.userData;o.has(R)||o.set(R,H.children.filter(J=>J.isMesh).map(J=>[J,J.geometry.attributes.position.array.slice()]));let X=o.get(R),le=R.rotation.y,$=F-R.position.x,j=G-R.position.z,K=nn.clamp($*Math.cos(le)-j*Math.sin(le),-I,I),oe=nn.clamp($*Math.sin(le)+j*Math.cos(le),-W,W);R.userData.damage=Math.min(100,(R.userData.damage||0)+Math.round(N*39)),(N>.68||R.userData.damage>=55)&&l.set(R,{time:0,left:8+N*9});for(let[J,fe]of X){let xe=J.geometry,ne=xe.attributes.position;for(let ue=0;ue<ne.count;ue++){let Le=fe[3*ue]+J.position.x,Ue=fe[3*ue+2]+J.position.z,Ie=fe[3*ue+1]+J.position.y,je=(Le-K)**2+(Ue-oe)**2+1.4*(Ie-.62)**2;if(je>2.8)continue;let ht=N*.38*Math.exp(-je*1.72),Ze=(At,rt)=>nn.clamp(At,rt-.47,rt+.47);ne.setXYZ(ue,Ze(ne.getX(ue)-ht*K,fe[3*ue]),Ze(ne.getY(ue)+ht*(.31+.25*Math.sin(Le*19+Ue*14)),fe[3*ue+1]),Ze(ne.getZ(ue)-ht*oe/W,fe[3*ue+2]))}ne.needsUpdate=!0,xe.computeVertexNormals()}}function O(R,N,F,G=e){let H=Math.min(1,Math.abs(N)/15);if(H<.2)return!1;let I=G.position.x,W=G.position.z,X=nn.clamp(I,R[0]-R[2],R[0]+R[2]),le=nn.clamp(W,R[1]-R[3],R[1]+R[3]);P(G,H,X,le);let $=R.prop&&Math.abs(N)>R.prop.threshold;if($){let j=R.prop;for(let K=t.length-1;K>=0;K--)t[K].prop===j&&t.splice(K,1);j.t=0,j.axis=new z(-Math.cos(F),0,Math.sin(F)).multiplyScalar(Math.sign(N)),U.push(j)}for(let j=0;j<($?32:12);j++){let K=new _t;K.position.set(X,.58+Math.random(),le),K.scale.set(.045+Math.random()*.21,.031,.047+Math.random()*.09);let oe=new z((Math.random()-.5)*8,Math.random()*5,(Math.random()-.5)*8);M.push({o:K,v:oe,age:0}),M.length>64&&M.shift()}return $}function b(R,N,F,G){if(c=Math.round(Math.abs(N)*180/Math.PI),c<6||Math.abs(F)<3.1){f=null;return}u-=R;let H=e.matrixWorld;e.updateMatrixWorld();let I=[-1,1].map(W=>[-.093,.093].map(X=>{let le=new z(W*(s-.12)+X,0,a).applyMatrix4(H);return le.y=In(le.x,le.z)+.007,le}));if(f)for(let W=0;W<2;W++){let[X,le]=f[W],[$,j]=I[W],K=d++%p*6;[X,le,j,X,j,$].forEach((oe,J)=>v.setXYZ(K+J,oe.x,oe.y,oe.z)),v.needsUpdate=!0}if(f=I,u<=0){u=.046;for(let[W]of I){let X=y[h++%y.length];X.visible=!0,X.position.copy(W),X.position.y+=.19,X.userData.age=0,X.material.color.setHex(G>.5?12704751:15131097)}}}function L(R){for(let[N,F]of l){if((F.left-=R)<=0){l.delete(N);continue}if((F.time-=R)>0)continue;F.time=.105;let G=y[h++%y.length],H=N.rotation.y,I=N.userData.L-.54;G.visible=!0,G.userData.age=0,G.material.color.setHex(4540756),G.position.set(N.position.x-Math.sin(H)*I,.93,N.position.z-Math.cos(H)*I)}for(let N of y)if(N.visible){let F=N.userData.age+=R*1.5;N.position.y+=R*.78,N.position.x+=R*.29,N.scale.setScalar(.54+1.83*F),N.material.opacity=.58*(1-F),F>=1&&(N.visible=!1)}for(let N=U.length-1;N>=0;N--){let F=U[N],G=F.t=Math.min(1,F.t+R*1.75);F.drop(G,F.axis),G>=1&&U.splice(N,1)}for(let N=M.length-1;N>=0;N--){let F=M[N],{v:G,o:H}=F;F.age+=R,G.y-=R*9.81,H.position.addScaledVector(G,R);let I=In(H.position.x,H.position.z)+.03;H.position.y<I&&(H.position.y=I,G.y=Math.abs(G.y)*.33,G.x*=.6,G.z*=.6),H.rotation.x+=R*G.x,H.rotation.z+=R*G.z,H.updateMatrix(),F.age>6&&M.splice(N,1)}g.count=M.length,M.length&&(M.forEach(({o:N},F)=>{g.setMatrixAt(F,N.matrix),g.setColorAt(F,new Pe([4146506,11324123,8688538][F%3]))}),g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0)}return{tick:L,hit:O,dent:P,repair:E,skid:b,get damage(){return e.userData.damage||0},get degrees(){return c}}}var{cos:Qg,sin:ex,PI:uh}=Math;function tx(i,e,t,n){let r=87359,s=()=>(r=r*16807%2147483647)/2147483647,a=[],o=[[],[],[],[]],l=new _t,c=new z(0,1,0),f=document.createElement("canvas");f.width=256,f.height=512;let d=f.getContext("2d");d.fillStyle="#aa9d90",d.fillRect(0,0,256,512);for(let _=0;_<3200;_++){let w=s()*256,S=s()*512;d.lineWidth=.6+s()*2.2,d.strokeStyle=s()<.48?"#3b271b55":"#f9eee833",d.beginPath(),d.moveTo(w,S),d.lineTo(w+s()*4-2,S+s()*55),d.stroke()}function h(_,w,S,T){let y=w.clone().sub(_);l.position.copy(_).lerp(w,.5),l.scale.set(S,y.length()*1.08,S),l.quaternion.setFromUnitVectors(c,y.normalize()),l.updateMatrix(),a.push([l.matrix.clone(),new Pe(T)])}function u(_,w,S,T,y,g,M,U,E,P){l.position.set(w,S,T),l.rotation.set(U,M,E,"YXZ"),l.scale.set(y,g,y),l.updateMatrix(),o[_].push([l.matrix.clone(),new Pe(P,P,P*.95)])}function p(_,w,S=Math.floor(s()*4),T=1){let y=(.82+s()*.42)*T,g=S===2?6.6:5.1,M=(S===2?1.52:2.2)*y,U=In(_,w),E=S===2?15459799:7428422,P=new z(_,U,w),O=P.clone().add(new z(s()*.36-.18,2.4*y,s()*.36-.18)),b=O.clone().add(new z(s()*.56-.28,(g-1.6)*y,s()*.56-.28));t(_,w,.46*y,.46*y,8),n(_,w,3.8*y,3.6*y,U+.008),h(P,O,.216*y,E),h(O,b,.143*y,E);let L=s()*6.28;for(let R=0;R<15;R++){let N=R/15,F=L+R*2.399+s()*.6,G=M*(.67+s()*.43)*Math.sqrt(1-N*N),H=O.clone().lerp(b,N*.82),I=H.clone().add(new z(.58*G*ex(F),(.48+s()*.62)*y,.58*G*Qg(F))),W=I.clone().add(new z(.42*G*ex(F),(.24+s()*.44)*y,.42*G*Qg(F)));h(H,I,(.074-N*.04)*y,E),h(I,W,.039*y,E);let X=y*(1.9+s()*.93),le=(.48+.38*N+s()*.27)*(S===1?1.23:.86);u(S,W.x,W.y+.52*y,W.z,X,X*(S===2?1.19:.9),F+s()*.93-.46,.1+s()*.73,s()-.5,le),u(S,I.x,I.y+.75*y,I.z,X*.91,X,F+uh/2,-.25+s()*.6,.52+s()*.55,le*.81)}for(let R=0;R<3;R++)u(S,b.x,b.y+.35,b.z,2.46*y,2.8*y,L+R*1.03,s()*.65,s()-.5,.97)}function v(_,w,S){for(let T=-3;T<=3;T++)for(let y=0;y<2;y++){let g=_+(S?T*.6:0),M=w+(S?0:T*.6);u(1,g,.62+s()*.15,M,1.44,.95+s()*.48,y*1.55+s(),.28,s()-.5,.82)}}function m(_,w,S){if(!S.length)return;let T=new Map;for(let y of S){let g=y[0].elements,M=Math.floor(g[12]/64)*16+Math.floor(g[14]/64);T.has(M)||T.set(M,[]),T.get(M).push(y)}for(let y of T.values()){let g=new ui(_,w,y.length);y.forEach(([M,U],E)=>{g.setMatrixAt(E,M),g.setColorAt(E,U)}),g.castShadow=g.receiveShadow=!0,i.add(g)}}function x(){let _=new Qt(f);_.colorSpace=ct,m(new cn(.56,1,1,8),new vt({map:_,roughness:1}),a);let w=new Ot(e);w.colorSpace=ct,w.anisotropy=2,w.needsUpdate=!0;let S=new fo({map:w,side:Ut,alphaTest:.47,alphaToCoverage:!0});for(let[T,y]of o.entries()){let g=new en(1,1,2,2),{position:M,uv:U}=g.attributes;for(let E=0;E<U.count;E++){let P=U.getX(E),O=U.getY(E);M.setZ(E,.14*Math.sin(P*uh)*Math.sin(O*uh)),U.setXY(E,(T%2+.012+P*.976)*.5,(1-Math.floor(T/2)+.012+O*.976)*.5)}g.computeVertexNormals(),m(g,S,y)}}return{tree:p,hedge:v,finish:x}}function nx(i,e,t){let n=new Map,r=new Map,s=new vt({color:3754071,roughness:.43,metalness:.37}),a=new vt({color:9740973,roughness:.48,metalness:.34}),o=new vt({color:2238770,roughness:.64}),l=new co({color:6656931,transparent:!0,opacity:.32,side:Ut,depthWrite:!1,shininess:62}),c=new bt({color:16773573}),f=new vt({color:10709825,roughness:.66}),d=(...E)=>new z(...E),h=new Ye,u;function p(E,P,O){let b=new z(E,.13,P);u={threshold:O,spans:[],drop(L,R){let N=Math.min(1,L*L*1.14)*1.48,F=new ln().setFromAxisAngle(R,N),G=new z;for(let{attr:H,start:I,coords:W}of this.spans){for(let X=0;X<W.length;X+=3)G.fromArray(W,X).sub(b).applyQuaternion(F).add(b),H.setXYZ(I+X/3,G.x,Math.max(.128,G.y),G.z);H.needsUpdate=!0}}}}function v(...E){e(...E).prop=u}function m(E,P,O){h.makeRotationY(O),h.setPosition(E,0,P)}function x(E,P,O=0,b=0,L=0){E.index&&(E=E.toNonIndexed()),E.translate(O,b,L),E.applyMatrix4(h),n.has(P)||n.set(P,[]),E.userData.prop=u,n.get(P).push(E)}function _(E,P,O,b,L,R,N){x(new vn(L,R,N),E,P,O,b)}function w(E,P,...O){x(new qr(new mr(O.map(b=>d(...b))),O.length*3,P,8),E)}function S(E,P,O,b,L){x(new cn(P,O,L,12),E,0,b,0)}function T(E,P,O,b,L,R,N,F=0,G=2){if(!r.has(E)){let H=document.createElement("canvas");H.width=768,H.height=768/G;let I=H.getContext("2d");P(I);let W=new Qt(H);W.colorSpace=ct,W.anisotropy=6,r.set(E,new bt({map:W,side:Ut}))}x(new en(R,N).rotateY(F),r.get(E),O,b,L)}function y(E,P,O,b){m(E,P,O),p(E,P,9),v(E,P,.32,.32,8);let L=b?6.48:7.55;S(s,.063,.133,.1+L/2,L),S(o,.154,.197,.54,.88),S(a,.189,.19,.21,.076),S(a,.155,.16,1.005,.07);for(let N of[1.32,1.48,L-.66])S(a,.124-N*.007,.124-N*.007,N,.055);w(s,.071,[0,L-.3,0],[0,L+.08,.08],[0,L+.32,.37],[0,L+.51,1.22],[0,L+.53,2.13]),b||w(a,.036,[0,L-.53,.04],[0,L+.04,.65],[0,L+.5,1.53]);let R=2.23;x(new qi(1,14,8).scale(.235,.108,.637),s,0,L+.52,R),_(o,0,L+.47,R,.421,.089,1.04),_(c,0,L+.414,R,.352,.032,.917);for(let N of[-1,1])_(a,N*.209,L+.503,R,.021,.044,.88);t(E,P,1.12,1.12,.109)}function g(E,P,O){m(E,P,O),p(E,P,4.2),v(E,P,.17,.17,3.8),S(a,.044,.059,1.74,3.27),S(o,.077,.092,.35,.51),_(o,0,2.95,0,.821,.821,.059),T("cross",b=>{b.fillStyle="#ddf54f",b.fillRect(0,0,768,768),b.fillStyle="#1756af",b.fillRect(61,61,646,646),b.fillStyle="white",b.beginPath(),b.moveTo(384,94),b.lineTo(99,637),b.lineTo(669,637),b.fill(),b.fillStyle="#18202a";for(let L=0;L<5;L++)b.fillRect(152+L*96,573,72,37);b.lineCap="round",b.lineWidth=36,b.strokeStyle=b.fillStyle,b.beginPath(),b.arc(361,287,29,0,Math.PI*2),b.fill();for(let L of[[[289,537],[352,450],[382,343],[443,391],[461,435]],[[373,348],[314,406],[274,414]],[[355,435],[444,535]]])b.beginPath(),L.forEach(([R,N])=>b.lineTo(R,N)),b.stroke()},0,2.95,.034,.8,.8,0,1)}function M(E,P,O,b,L,R){m(E,P,O),p(E,P,11);let N=Math.abs(Math.sin(O))>.5,F=Math.sin(O),G=Math.cos(O);function H(I,W,X,le,$){v(E+G*I+F*W,P-F*I+G*W,N?le:X,N?X:le,$)}H(0,-.8,5.63,.18,2.86),H(-2.7,0,.14,1.7,2.86),H(2.7,0,.14,1.7,2.86),H(-.32,-.37,3.78,.56,1.09);for(let I of[-2.7,-.9,.9,2.7])_(s,I,1.46,-.8,.112,2.76,.126),_(o,I,.237,-.8,.195,.275,.208),_(a,I,2.697,0,.066,.132,2.06);for(let I of[-1.8,0,1.8]){_(l,I,1.48,-.8,1.68,2.2,.025),_(s,I,.37,-.8,1.71,.075,.09);for(let W of[1.13,1.25])_(a,I,W,-.78,1.66,.018,.02)}for(let I of[-2.7,2.7])_(s,I,1.445,.829,.099,2.68,.096),_(l,I,1.466,0,.028,2.26,1.55),_(s,I,.34,.02,.09,.078,1.73);_(s,0,2.786,0,5.85,.158,2.29),_(o,0,2.898,0,5.9,.078,2.36),_(c,0,2.69,.55,5.03,.024,.1),_(o,0,2.61,1.057,5.82,.46,.12);for(let I=0;I<5;I++)_(f,-.32,.578,-.625+I*.108,3.72,.067,.096);for(let I=0;I<3;I++)_(f,-.32,.791+I*.117,-.646,3.72,.094,.07);for(let I of[-1.89,-.27,1.22])_(s,I,.337,-.386,.095,.47,.488);T(b,I=>{I.fillStyle="#152438",I.fillRect(0,0,768,60),I.fillStyle="#1183bf",I.fillRect(0,0,66,60),I.fillStyle="#fff",I.beginPath(),I.roundRect(15,8,36,39,7),I.fill(),I.fillStyle="#155c98",I.fillRect(18,15,30,17);for(let W of[22,44])I.beginPath(),I.arc(W,39,3,0,7),I.fill();I.fillStyle="#fafafa",I.font="bold 33px Arial",I.fillText(b,86,42,405),I.textAlign="right",I.fillStyle="#ffcb59",I.font="bold 25px Arial",I.fillText(L,748,40)},0,2.61,1.124,5.77,.432,0,13),_(o,2.645,1.5,0,.099,2.14,1.294),T("poster"+R,I=>{let W=I.createLinearGradient(0,0,768,1280);W.addColorStop(0,["#f18346","#546de2","#b96c9b"][R%3]),W.addColorStop(1,"#0a1a31"),I.fillStyle=W,I.fillRect(0,0,768,1280),I.fillStyle="#ffdf86",I.beginPath(),I.arc(468,712,220,0,6.3),I.fill();for(let X=0;X<16;X++){let le=924-X*41%73*3.2;I.fillStyle="#14223e",I.fillRect(X*51,le,50,1280-le),I.fillStyle="#ffdd86";for(let $=0;$<8;$++)(X+$)%3&&I.fillRect(X*51+14,le+$*27+13,11,14)}I.fillStyle="#fff",I.font="bold 52px Arial",I.fillText("\u0427\u0415\u0420\u0422\u0410\u041D\u041E\u0412\u041E",65,113),I.font="bold 138px Arial",I.fillText("\u0413\u041E\u0420\u041E\u0414",55,300),I.fillText("\u0416\u0418\u0412\u0401\u0422",55,442),I.font="bold 54px Arial",I.fillText("\u0414\u0415\u041B\u0415\u0426   /   0"+(R+1),62,1202)},2.583,1.5,0,1.2,2.02,-Math.PI/2,.6),T("poster"+R,null,2.707,1.5,0,1.2,2.02,Math.PI/2,.6),T("schedule",I=>{I.fillStyle="#faf6eb",I.fillRect(0,0,768,1152),I.fillStyle="#054795",I.fillRect(0,0,768,134),I.fillStyle="white",I.font="bold 68px Arial",I.fillText("\u041C\u0430\u0440\u0448\u0440\u0443\u0442\u044B",55,92);for(let W=0;W<8;W++)I.fillStyle=W%2?"#ee8a50":"#276487",I.fillRect(58,205+W*112,114,64),I.fillStyle="#202e42",I.fillRect(214,211+W*112,461-W*22,18),I.fillRect(214,248+W*112,236,10)},1.94,1.727,-.738,.7,1.05,0,2/3),t(E,P,N?3.5:7.4,N?7.4:3.5,.11)}function U(){for(let[E,P]of n){let O=new ot(ca(P),E),b=O.geometry.attributes.position,L=0;for(let R of P)R.userData.prop?.spans.push({attr:b,start:L,coords:R.attributes.position.array}),L+=R.attributes.position.count;O.castShadow=O.receiveShadow=E===f||E===o||E===s||E===a,i.add(O)}n.clear()}return{lamp:y,crossing:g,stop:M,finish:U}}var dh=i=>{let e=new Image;return e.src=i,e},hh="street.webp",Tf=dh(hh),ZM=dh("coupe.webp"),ix=dh("vehicles.webp");function rx(i,e,t,n){let r=i.getContext("2d",{alpha:!1}),s,a=0,o=0,l=!1,c=u=>u*u*(3-2*u),f=n===4?6.35:5.8;function d(u,p,v,m,x){r.save(),r.translate(u,p),r.scale(v,m);let _=r.createRadialGradient(0,0,0,0,0,1);_.addColorStop(0,x),_.addColorStop(1,"transparent"),r.fillStyle=_,r.fillRect(-1,-1,2,2),r.restore()}function h(u){if(l)return;o&&(a+=Math.min(.1,(u-o)/1e3)),o=u;let p=Math.min(a/f,1),v=c(p),m=84*v,x=504*p*(1-p)/f;if(p>=1){t();return}let _=Math.round(i.clientWidth*Math.min(devicePixelRatio,1.5)),w=Math.round(i.clientHeight*Math.min(devicePixelRatio,1.5));if((i.width!==_||i.height!==w)&&(i.width=_,i.height=w),!_||!w){s=requestAnimationFrame(h);return}let S=900*_/w;r.setTransform(w/900,0,0,w/900,0,0);let T=390,y=S/2,g=Math.max(S,1600),M=Math.sin(v*6.28)*.27,U=M*.72,E=y+8*Math.sin(v*6.28),P=(R,N)=>E+(R-U)*830/N,O=R=>T+1890/R;r.fillStyle="#24282c",r.fillRect(0,0,S,900),Tf.naturalWidth&&r.drawImage(Tf,y-g*.51,T-g*1.02*.244,g*1.02,g*1.02*Tf.height/Tf.width);function b(R,N,F,G,H){let I=N+F;r.fillStyle=H,r.beginPath(),r.moveTo(P(R,N),O(N)),r.lineTo(P(R+G,N),O(N)),r.lineTo(P(R+G,I),O(I)),r.lineTo(P(R,I),O(I)),r.fill()}for(let R of[-1,1]){b(R*8.15,3,200,.13,"#fff6d2aa");for(let N=0;N<21;N++){let F=2+(N*9+188-m)%189;for(let G of[1.73,5.25])b(G*R,F,3,.11,"#fffae5bc")}}for(let R=0;R<570;R++){let N=3+(R*47.43+99-m)%100,F=8*Math.sin(R*78.23);b(F,N,.1+R%14*.05,.01+R%9*.009,R%2?"#ffffff23":"#0000002a")}for(let R=0;R<13;R++){let N=2+(R*13+165-m)%169;b(-8,N,.45,16,"#0e11151c");for(let F of[-1,1]){let G=R%2===0,H=P(F*8.7,N),I=O(N),W=830/N;H<-W*2||H>S+2*W||(r.save(),r.translate(H,I),r.scale(-F*W,W),r.fillStyle="#272224",r.fillRect(-.06,-6.2,.12,6.2),r.fillRect(-.13,-.78,.26,.78),G?(r.beginPath(),r.strokeStyle="#282121",r.lineWidth=.065,r.moveTo(0,-5.7),r.quadraticCurveTo(1,-6.7,1.5,-5.85),r.stroke(),r.fillRect(1.27,-5.88,.5,.13),r.fillStyle="#fff1bd",r.fillRect(1.35,-5.75,.34,.1),d(1.5,-5.7,.86,.89,"#ffbc5a99"),d(1.5,.51,.36,1.8,"#ffb44c80")):(r.fillStyle="#171d25",r.fillRect(-.35,-4.8,.7,1.66),r.fillStyle="#ffc94c",r.fillRect(-.28,-4.7,.56,1.46),r.fillStyle="#121317",r.font="bold .42px Arial",r.fillText("///",-.2,-3.85)),r.restore())}}function L(R,N,F,G=!1){let H=P(R,N),I=O(N),W=(G?2.16:2)*830/N,X=W*.66;if(H+W<0||H-W>S)return;let le=ix.naturalWidth&&F!=null,$=le?ix:ZM;if(!$.naturalWidth)return;let j=$.naturalWidth/(le?2:1),K=$.naturalHeight/(le?2:1),oe=le?F%2*j:0,J=le?Math.floor(F/2)*K:0;d(H,I-3,W*.64,X*.18,"#000000f5");let fe=p>.75?1:.5;for(let xe of[-1,1])d(H+W*.316*xe,I+X*.14,W*.1,X*.53,fe>.6?"#ff3e1799":"#ff420e50");if(r.drawImage($,oe,J,j,K,H-W/2,I-X,W,X),G){r.globalCompositeOperation="screen";for(let xe of[-1,1])d(H+W*.3*xe,I-X*.45,W*.145,X*.09,fe>.6?"#ff2a17dd":"#ff340855");d(H+W*.2,I-X*.68,.28*W,X*.23,"#ffd57d38"),r.globalCompositeOperation="source-over"}}L(0,64-17*v,3),L(-3.52,40-18*v,0),L(3.55,27+10*v,2),L(-3.45,17-15*v,1),L(3.53,10+12*v,3),L(M,5.18+.32*Math.sin(Math.PI*p)+.012*Math.sin(m*2),n>=4?n-4:null,!0),(p<.06||p>.94)&&(r.fillStyle="rgba(6,10,16,"+Math.max(0,1-Math.min(p,1-p)/.06)+")",r.fillRect(0,0,S,900)),e(v,Math.round(x*3.6)),s=requestAnimationFrame(h)}return s=requestAnimationFrame(h),()=>{l=!0,cancelAnimationFrame(s)}}var Fo=new z;function jn(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Fo.copy(e),Fo[n]=0,Fo.normalize();let c=.5*a/(a+o),f=1-Fo.angleTo(i)/l;return Math.sign(Fo[t])===1?f*c:o/(a+o)+c+c*(1-f)}var Af=class i extends vn{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,f=new z(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,v=new z,m=.5/a;for(let x=0,_=0;x<d.length;x+=3,_+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[x+0]=f.x*Math.sign(l.x)+c.x*s,d[x+1]=f.y*Math.sign(l.y)+c.y*s,d[x+2]=f.z*Math.sign(l.z)+c.z*s,h[x+0]=c.x,h[x+1]=c.y,h[x+2]=c.z,Math.floor(x/p)){case 0:v.set(1,0,0),u[_+0]=jn(v,c,"z","y",s,n),u[_+1]=1-jn(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),u[_+0]=1-jn(v,c,"z","y",s,n),u[_+1]=1-jn(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),u[_+0]=1-jn(v,c,"x","z",s,e),u[_+1]=jn(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),u[_+0]=1-jn(v,c,"x","z",s,e),u[_+1]=1-jn(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),u[_+0]=1-jn(v,c,"x","y",s,e),u[_+1]=1-jn(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),u[_+0]=jn(v,c,"x","y",s,e),u[_+1]=1-jn(v,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var{sin:mh,cos:Ef,PI:Qn,abs:ph,sqrt:JM}=Math,Ft=1316896,pi=12897232,sx=1579549;function ua(){let i=[];function e(s,a,o=0,l=0,c=0,f=0,d=0,h=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),s.rotateX(f),s.rotateY(d),s.rotateZ(h),s.translate(o,l,c);let u=new Float32Array(s.attributes.position.count*3),p=new Pe(a);for(let v=0;v<u.length;v+=3)p.toArray(u,v);s.setAttribute("color",new Nt(u,3)),i.push(s)}let t=(s,a,o,l,c,f,d,h=0,u=0,p=0,v=0)=>e(h?new Af(c,f,d,1,h):new vn(c,f,d),s,a,o,l,u,p,v),n=(s,a,...o)=>e(new qr(new mr(o.map(l=>new z(...l))),Math.max(4,o.length*2),a,5),s);function r(s){let a=new ot(ca(i),s);return a.castShadow=!0,a.receiveShadow=!0,a}return{put:e,box:t,tube:n,mesh:r}}var Oo;function ax(i){Oo||(Oo=new $r().load(hh),Oo.colorSpace=ct,Oo.wrapS=Si);let e=new vt({vertexColors:!0,side:Ut,roughness:i?.21:.255,metalness:i?.56:.41});return e.customProgramCacheKey=()=>i?"tinted":"lacquer",e.onBeforeCompile=t=>{t.uniforms.cityView={value:Oo},t.fragmentShader=`uniform sampler2D cityView;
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
   #include <opaque_fragment>`)},e}function jM(i,e){let{put:t,box:n,mesh:r}=ua(),s=(o,l,c,f)=>t(new cn(o,o,c,32),f,l,0,0,0,0,Qn/2),a=i*(e?.62:.735);s(i-.018,0,.225,sx);for(let o of[-1,1])t(new lo(i-.044,.044,8,36),sx,o*.078,0,0,0,Qn/2);s(a,.116,.017,pi),s(a-.014,.126,.012,Ft),s(a*.76,.134,.009,5857384),s(.058,.148,.029,pi),s(.034,.164,.009,Ft);for(let o=0;o<10;o++){let l=o*Qn/5+(o%2?.13:-.13);n(e?pi:12239050,.146,Ef(l)*a*.55,mh(l)*a*.55,.023,a*.83,.028,0,l)}return r(new vt({vertexColors:!0,roughness:.46,metalness:.21}))}function QM(){let i=document.createElement("canvas");i.width=384,i.height=88;let e=i.getContext("2d");e.fillStyle="#eee",e.fillRect(0,0,384,88),e.fillStyle="#121519",e.font="bold 72px Arial",e.fillText("\u041C 777 \u0410\u0425",10,70,260),e.fillRect(278,0,3,88),e.font="bold 49px Arial",e.fillText("777",289,48),e.font="bold 22px Arial",e.fillText("RUS",289,74),e.fillStyle="#214795",e.fillRect(341,65,33,6),e.fillStyle="#c83030",e.fillRect(341,71,33,6);let t=new Qt(i);return t.colorSpace=ct,new ot(new en(.54,.123),new bt({map:t}))}function gh(i=6,e,t=!1){let n=i===4,r=i===7,s=i===6,a=e??[2126955,2571095,14327835,14606305][i-4],o=new un,l=new un;o.add(l);let c=ua(),f=ua(),d=ua(),h=ua(),u=ua(),{box:p,tube:v}=d,m=n?2.16:r?2.46:s?2.31:2.43,x=n?.87:r?1.01:.965,_=n?1.26:r?1.49:s?1.36:1.45,w=r?.396:n?.312:.353,S=r?1.14:s?.952:.98,T=r?1.79:s?1.345:1.52,y=r?.29:.18,g=n?.08:s?.14:.11,M=[],U=[];for(let K=0;K<=136;K++){let oe=K/68-1,J=oe*m,fe=ph(oe),xe=Math.max(0,(fe-.83)/.17),ne=x*(1-(n?.028:.1)*xe*xe-.025*Ef(oe*5)),ue=S-(oe<0?g:.052)*xe*xe+.024*mh(oe*4),Le=ph(J)-_,Ue=w+.041,Ie=ph(Le)<Ue?w+JM(Ue**2-Le**2):y,je=Ie+(ue-Ie)*.64,ht=[[ne*.95,Ie],[ne*.954,Ie+(je-Ie)*.37],[ne*.986,je],[ne*.994,ue-.159],[ne,ue-.145],[ne*.995,ue-.086],[ne*.949,ue],[ne*.807,ue+.034],[ne*.694,ue+.021],[ne*.61,ue+.041]],Ze=[...ht,[0,ue+.05],...ht.slice().reverse().map(([At,rt])=>[-At,rt])];for(let[At,rt]of Ze)M.push(At,rt,J);for(let At=0;K&&At<Ze.length-1;At++){let rt=K*Ze.length+At;U.push(rt-Ze.length,rt,rt+1,rt-Ze.length,rt+1,rt-Ze.length+1)}}let E=new Mt;E.setAttribute("position",new ut(M,3)),E.setIndex(U),E.computeVertexNormals(),c.put(E,a),p(Ft,0,y+.09,0,x*1.72,.16,m*1.91,.042),c.box(a,0,y+.25,0,x*1.66,.47,m*1.92,.1);let P=-1.16,O=r?m-.24:n?1.44:s?1.89:1.66,b=n?-.55:r?-.39:s?-.23:-.32,L=r?1.79:n?1.02:s?.75:.97,R=x*(n?.845:s?.747:.8),N=x*.93,F=[[P,S,N],[b-.13,T-.078,R+.041],[b,T-.029,R],[L,T-.029,R],[L+.13,T-.06,R+.03],[O,S,N]],G=[],H=[];F.forEach(([K,oe,J],fe)=>{let xe=[[-N,S-.018],[-J,oe-.039],[-J*.92,oe],[0,oe+.021],[J*.92,oe],[J,oe-.039],[N,S-.018]];for(let[ne,ue]of xe)G.push(ne,ue,K);for(let ne=0;fe&&ne<6;ne++){let ue=fe*7+ne;H.push(ue-7,ue,ue+1,ue-7,ue+1,ue-6)}});let I=new Mt;I.setAttribute("position",new ut(G,3)),I.setIndex(H),I.computeVertexNormals(),f.put(I,1055270),c.box(a,0,T-.026,(b+L)/2,R*2+.055,.087,L-b+.21,.043),n||f.box(Ft,0,T+.017,(b+L)/2,R*1.54,.014,(L-b)*.86,.006);let W=jM(w,n),X=[];for(let K of[-1,1]){let oe=K*x;for(let J of[-1,1]){let fe=new un,xe=W.clone();fe.position.set(K*(x-.121),w,_*J),xe.rotation.y=K<0?Qn:0,fe.add(xe),o.add(fe),X.push({hub:fe,front:J<0});let ne=Array.from({length:15},(ue,Le)=>[oe*1.008,w+(w+.038)*mh(Le*Qn/14),_*J+(w+.038)*Ef(Le*Qn/14)]);v(r?Ft:a,r?.036:.016,...ne)}c.tube(a,.038,...F.map(([J,fe,xe])=>[K*xe,fe-.028,J])),v(Ft,.018,[K*N,S,P],[K*N,S,O]),v(pi,.009,[K*N,S+.02,P],[K*N,S+.02,O]),v(Ft,.036,[K*N,S,.31],[K*R,T-.038,.31]);for(let J of s?[-.88,.84]:[-.88,.25,.85]){let fe=oe*(1-.025*Ef(J/m*5));v(2633270,.005,[fe*.952,y+.048,J],[fe*.965,.436,J+.012],[fe*.991,S-.154,J],[fe*.995,S-.078,J-.03],[fe*.948,S,J-.047])}v(Ft,.007,[oe*.951,y+.048,-.88],[oe*.93,y+.048,0],[oe*.951,y+.048,.84]),n||(c.box(a,oe*.965,y+.021,0,.097,.083,_*2-.78,.014),p(Ft,oe*.977,y-.012,0,.122,.042,_*2-.76,.011)),s&&c.tube(a,.054,[oe*.715,T-.045,.728],[oe*.804,T-.102,1.02],[oe*.94,S+.066,1.7]);for(let J of s?[.52]:[.12,.84])p(pi,oe*.993,S-.118,J,.042,.037,.168,.017);if(p(Ft,oe*.96,y+.039,0,.093,.076,_*2-.82,.023),!n){p(Ft,oe*1.013,S-.19,-.942,.017,.089,.15,.008);for(let J=0;J<3;J++)p(pi,oe*1.023,S-.163-J*.025,-.942,.013,.008,.127)}p(Ft,oe,S+.055,-.71,.23,.043,.082,.019),c.box(a,oe*1.107,S+.107,-.71,.226,.122,.177,.054),p(Ft,oe*1.107,S+.11,-.62,.19,.085,.014),r&&p(pi,K*R*.84,T+.064,.69,.038,.058,1.98,.017)}for(let K of[-1,1]){let oe=K===1,J=S-(oe?.052:g),fe=x*(n?1.92:1.817);c.box(a,0,(y+J)/2,K*(m-.152),fe,J-y+.046,.337,n?.037:.085),p(Ft,0,y+.058,K*(m-.091),fe+.012,.112,.266,.035);let xe=oe?J-.243:J-.27;if(p(Ft,0,xe,K*(m+.055),.585,.154,.034,.013),t){let ne=QM();ne.position.set(0,xe,K*(m+.074)),ne.rotation.y=oe?0:Qn,l.add(ne)}if(oe){if(c.box(a,0,y+.193,m-.051,fe*1.026,.184,.198,.064),p(Ft,0,y+.084,m+.012,fe*.978,.153,.104,.029),v(2106417,.008,[-fe*.434,J-.12,m+.03],[-fe*.34,J-.34,m+.036],[0,J-.358,m+.047],[fe*.34,J-.34,m+.036],[fe*.434,J-.12,m+.03]),p(Ft,0,J-.152,m+.033,.629,.028,.056,.01),n||p(Ft,0,J+.033,m-.065,fe*.956,.043,.144,.019),p(Ft,0,J-.045,m+.023,fe*.953,.137,.04,.019),t){for(let Ue=1;Ue<=8;Ue++){let Ie=Ue/10;v(3157288,.0025,[-R*.88,T-.046+(S-T+.042)*Ie,L+.131+(O-L-.13)*Ie],[0,T-.035+(S-T+.053)*Ie,L+.135+(O-L-.13)*Ie],[R*.88,T-.046+(S-T+.042)*Ie,L+.131+(O-L-.13)*Ie])}let ne=document.createElement("canvas");ne.width=256,ne.height=44;let ue=ne.getContext("2d");ue.fillStyle="#0b1017",ue.fillRect(0,0,256,44),ue.fillStyle="#e6ecef",ue.textAlign="center",ue.font="bold 30px Arial",ue.fillText(s?"V E L A    G T":r?"A T L A S":n?"2 1 0 7":"S E R I E S   E",128,34);let Le=new ot(new en(.372,.063),new bt({map:new Qt(ne)}));Le.position.set(0,J-.079,m+.073),l.add(Le)}s&&h.box(15276304,0,J-.031,m+.049,fe*.9,.019,.012),p(pi,0,J-.075,m+.05,.073,.028,.012);for(let ne=-2;ne<=2;ne++)p(2631986,ne*.142,y+.062,m+.022,.025,.113,.126)}else{p(Ft,0,J-.108,-m-.027,.77,.233,.049,.024);for(let ne=-2;ne<=2;ne++)p(5396577,0,J-.108+ne*.038,-m-.056,.73,.01,.018);p(Ft,0,y+.111,-m-.054,1.64,.148,.065,.022);for(let ne=0;ne<4;ne++)p(3553857,0,y+.065+ne*.032,-m-.091,.86,.009,.021);c.box(a,0,y+.023,-m-.049,fe,.048,.118,.023);for(let ne of[-1,1]){c.box(a,ne*.463,y+.123,-m-.077,.067,.171,.089,.023,0,0,-ne*.34);for(let ue=0;ue<3;ue++)p(5462368,ne*.646,y+.073+ue*.038,-m-.092,.24,.011,.036);p(pi,ne*.649,y+.169,-m-.09,.251,.014,.026)}}for(let ne of[-1,1]){let ue=ne*fe*.343;if(u.box(16751124,ne*fe*.402,J-.077,K*(m+.087),.116,.061,.041,.009),oe){h.box(16717089,ue,J-.043,m+.054,fe*.235,.022,.035,.008),h.box(16717079,ue+ne*.023,J-.087,m+.056,fe*.184,.017,.024,.007),p(14954790,ue,y+.192,m+.053,.187,.024,.016),p(Ft,ue+ne*.135,y+.247,m+.052,.066,.12,.02,.009),h.box(16717590,ue+ne*.179,J-.065,m+.057,.029,.064,.03,.01);for(let Le of s?[-.056,.056]:[0])d.put(new cn(.055,.058,.143,16),pi,ue+Le,y+.052,m+.032,Qn/2),d.put(new cn(.044,.045,.02,16),Ft,ue+Le,y+.052,m+.103,Qn/2)}else{p(Ft,ue,J-.057,-m-.023,.441,.14,.072,.031);for(let Le of[-1,1])d.put(new cn(.051,.051,.035,16),pi,ue+Le*.091,J-.068,-m-.064,Qn/2),d.put(new cn(.037,.037,.04,16),5400187,ue+Le*.091,J-.068,-m-.068,Qn/2);p(15859711,ue,J-.02,-m-.061,.391,.024,.021);for(let Le of[-1,1])p(15858943,ue+Le*.091,J-.066,-m-.091,.042,.026,.014,.006)}}}let le=u.mesh(new bt({vertexColors:!0}));le.visible=!1,l.add(le);let $=new bt({vertexColors:!0});l.add(c.mesh(ax(!1)),f.mesh(ax(!0)),d.mesh(new vt({vertexColors:!0,metalness:.18,roughness:.48})),h.mesh($));let j=new ot(new en(x*2.9,m*2.28),new hn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){vec2 u=abs(v-.5)*2.;gl_FragColor=vec4(.02,.015,.025,.77*(1.-smoothstep(.48,1.,u.x))*(1.-smoothstep(.69,1.,u.y)));}"}));return j.rotation.x=-Qn/2,j.position.y=.014,o.add(j),o.userData={L:m,W:x,base:_,r:w,type:i,body:l,brake:$,hazard:le,wheels:X,shadow:j,advance(K){o.translateZ(-K),this.spin(K)},spin(K,oe=0,J=!1){$.color.setScalar(J?4.8:1.05);for(let{hub:fe,front:xe}of X)fe.rotation.order="YXZ",fe.rotation.y=xe?oe:0,fe.rotation.x-=K/w}},o}var Di=[["\u0420\u044B\u043D\u043E\u043A",10,-30,"#16e4b1"],["\u0413\u0430\u0440\u0430\u0436\u0438",-10,-30,"#ffb326"],["\u041A\u043E\u0444\u0435\u0439\u043D\u044F",-33,10,"#ff8040"],["\u0411\u0438\u0440\u0436\u0430",54,30,"#a599ff"],["\u041E\u0444\u0438\u0441\u044B",32,-54,"#5bcdff"],["\u0414\u043E\u043C",10,22,"#fff2b7"],["\u0421\u043A\u043B\u0430\u0434",-54,33,"#fdb249"]];function ox(i,e,t){let n=new kr,r=new qt(53,1,.27,390),s=Vg(n,t),a=new Ti(16765843,3.35);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-26,right:26,bottom:-26,top:26,near:1,far:180}),a.shadow.normalBias=.032,a.shadow.bias=-18e-5,a.shadow.radius=2,a.shadow.camera.updateProjectionMatrix();let o=new Kr(14806271,9672886,1.58);n.add(a,a.target,o),n.fog=new Za(16765100,.0068),n.background=new Pe(16766138);let l=[],c=new vn,f=new cn(.5,.5,1,12),d=new Map,h=new _t,u=new vt({roughness:.82}),p=4444,v=()=>(p=p*16807%2147483647)/2147483647,m=b=>b[Math.floor(v()*b.length)];function x(b,L,R,N,F,G,H,I=c){h.scale.set(N,F,G),h.position.set(b,L,R),d.has(I)||d.set(I,[]),h.updateMatrix(),d.get(I).push([h.matrix.clone(),new Pe(H)])}let _=(b,L,R,N,F=25)=>{let G=[b,L,R/2,N/2,F];return l.push(G),G},w=tx(n,t.foliage,_,s.shade),S=nx(n,_,s.shade);function T(b,L,R,N,F,G,H=9){let I=document.createElement("canvas");I.width=768,I.height=144;let W=I.getContext("2d");W.fillStyle=G,W.fillRect(0,0,768,144),W.fillStyle="#172334",W.font="bold 92px Arial",W.textAlign="center",W.textBaseline="middle",W.fillText(b.toUpperCase(),384,77,725);let X=new Qt(I);X.colorSpace=ct;let le=new ot(new en(H,H*.1875),new bt({map:X,side:Ut}));le.position.set(L,R,N),le.rotation.y=F,n.add(le)}function y(b,L,R,N,F,G=!1){let H=F*3.2+1;_(b,L,R,N),x(b,H+.16,L,R+.45,.32,N+.45,6976131),x(b,H+.8,L,R*.44,1.6,N*.46,8753308),s.building(b,L,R,N,H,G)}let g=[[9.58,14,-Math.PI/2,"\u0414\u043E\u043C \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u044B","\u043C97    938    222"],[-9.58,-15,Math.PI/2,"\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435","938    \u0441997"],[-18,9.58,Math.PI,"\u041A\u043E\u0444\u0435\u0439\u043D\u044F","\u043C97    222"],[28,-9.58,0,"\u0423\u043B\u0438\u0446\u0430 \u042E\u0436\u043D\u0430\u044F","\u0441997    222"],[54.42,-20,Math.PI/2,"\u0411\u0438\u0440\u0436\u0435\u0432\u0430\u044F","\u043C97    938"],[-54.42,19,-Math.PI/2,"\u041B\u0435\u0441\u043D\u0430\u044F","938    \u0441997"]];g.forEach(([b,L,R,N,F],G)=>S.stop(b,L,R,N,F,G)),s.stopMarkings(g);let M=(b,L)=>!g.some(([R,N])=>Math.hypot(R-b,N-L)<4.4)&&!Di.some(([,R,N])=>Math.hypot(R-b,N-L)<4.2);for(let b=-96;b<=96;b+=64)for(let L=-96;L<=96;L+=64){s.ground(b,L);for(let R of[-1,1])for(let N of[-1,1]){for(let j=0;j<50;j++){let K=j-24.5,oe=[10131859,9211273,11645358,10987170,10065809][(j*7+j*j)%5];N<0?x(b+R*24.9,.06,L+K,.195,.129,.986,oe):x(b+K+(j===0?.194:j===49?-.194:0),.06,L+R*24.9,j===0||j===49?.59:.986,.129,.195,oe)}let F=b+R*10,G=L+N*10;Di.some(([,j,K])=>Math.abs(j-F)<17&&Math.abs(K-G)<17)||y(F,G,17,17,Math.floor(v()*7+3),v()>.84);let H=b+R*19.68,I=L+N*(15+v()*2.98);M(H,I)&&w.tree(H,I);let W=b+R*(14+v()*3),X=L+N*19.65;M(W,X)&&w.tree(W,X),v()<.52&&M(b+R*19.65,L+N*6.8)&&w.hedge(b+R*19.65,L+N*6.8,!1);let le=b+R*24.56,$=L+N*21.84;S.lamp(le,$,R*Math.PI/2,b<0),S.crossing(b+R*24.52,L+N*22.85,N>0?Math.PI:0),R===1&&(S.lamp(b+N*12.3,L+N*24.23,N>0?0:Math.PI,L<0),S.crossing(b-N*22.86,L+N*24.52,-N*Math.PI/2))}for(let R of[-1,1]){let N=b+19.6*R,F=L+v()*5-2.5;M(N,F)&&w.tree(N,F),M(b-1,L+19.6*R)&&w.tree(b-1,L+19.6*R),M(N,L+10.5)&&v()<.65&&w.tree(N,L+10.5,2)}}for(let[b,L,R]of[[-8.8,20,1],[-9.5,26,2],[11.89,17.92,0],[11.95,27.68,2],[-8.75,-22,3],[11.77,-24,0],[11.4,-12,1],[-11.55,-36,3],[15.4,11.4,1],[-17,-10.65,0],[-26,-10.45,3],[21.52,-10.77,3],[30,11.6,1]])w.tree(b,L,R,1.14);for(let b=0;b<50;b++){let L=b/50*Math.PI*2;y(Math.cos(L)*220,Math.sin(L)*220,21,21,6+Math.floor(v()*10),!0)}for(let b of[-10.3,10.3])for(let L of[-48,-14,12,43])if(M(b,L)){_(b,L,.69,3.8,1.22),_(b,L+2.86,.66,.66,1.17),s.shade(b,L,1.65,5.25);for(let R=0;R<5;R++)x(b-.26+.13*R,.565,L,.12,.08,3.8,[9917483,10049585,11101236,9128744,10048294][R]);for(let R=0;R<4;R++)x(b+Math.sign(b)*.32,.72+R*.128,L,.08,.113,3.8,[9259554,10838328,9786149,9918e3][R]);for(let R of[-1,1])x(b+Math.sign(b)*.345,.8,L+R*1.52,.08,.58,.085,2504262);for(let R of[-1,1])x(b,.36,L+R*1.52,.52,.52,.12,2504262);x(b,.6,L+2.86,.62,1,.62,3229765,f),x(b,1.09,L+2.86,.67,.092,.67,4740947,f),x(b,1.14,L+2.86,.54,.016,.54,1843491,f),s.shade(b,L+2.86,1.3,1.3)}let U=[];Di.forEach(([b,L,R,N],F)=>{let G=[1,-1,0,-1,0,1,1][F],H=[0,0,1,0,1,0,0][F],I=Math.atan2(-G,-H),W=L+G*8,X=R+H*8,le=F===1&&i===2;y(W,X,G?10:21,G?21:10,le?9:F===3||F===4?8:F===5?5:2,le||F===3||F===4),_(L+G*2.77,R+H*2.77,G?.48:13,G?13:.48,3.6),x(L+G*2.9,1.85,R+H*2.9,G?.25:13,3.6,G?13:.25,2373705),s.entrance(L,R,G,H,I,le?4:F);for(let K=-6;K<=6;K+=3)x(L+G*2.7+K*H,1.9,R+H*2.7+K*G,G?.24:.2,3.62,G?.2:.24,12108748);x(L+G*2.3,3.75,R+H*2.3,G?2:15,.45,G?15:2,N),T(le?"\u0422\u0435\u0445\u043D\u043E\u043F\u0430\u0440\u043A":F===1&&i===1?"\u041A\u043E\u043E\u043F\u0435\u0440\u0430\u0442\u0438\u0432":b,L+G*2.55,5,R+H*2.55,I,N,11);let $=new ot(new Wr(2.15,2.4,48),new bt({color:N,side:Ut}));$.rotation.x=-Math.PI/2,$.position.set(L,.172,R),n.add($);let j=new ot(new so(.52,.9,6),new bt({color:N}));j.rotation.z=Math.PI,j.position.set(L,2,R),n.add(j),U.push(j)});for(let[b,L]of d){let R=new Map;for(let N of L){let F=N[0].elements,G=Math.floor(F[12]/64)*16+Math.floor(F[14]/64);R.has(G)||R.set(G,[]),R.get(G).push(N)}for(let N of R.values()){let F=new ui(b,u,N.length);N.forEach(([G,H],I)=>{F.setMatrixAt(I,G),F.setColorAt(I,H)}),F.castShadow=!0,F.receiveShadow=!0,n.add(F)}}let E=gh(e??6,e==null?9545401:void 0,!0);n.add(E),E.position.set(4.65,0,22);let P=[];for(let b=0;b<10;b++){let L=gh([5,4,7,6][b%4],m([16434733,12003611,2571372,15658732,3355443]));n.add(L);let R=b%2?1:-1;L.position.set(b===3?-14:b===2?34:b===9?-87:b*37%230-115,0,(Math.floor(b/2)%3-1)*64+R*3.2),L.rotation.y=Math.atan2(-R,0),P.push([L,R])}w.finish(),S.finish();let O=new ot(new qi(340,48,20),new hn({side:tn,depthWrite:!1,uniforms:{haze:{value:0},fogTint:{value:n.fog.color},sunDir:{value:new z},cloud:{value:0},night:{value:0},grain:{value:s.grain}},vertexShader:"varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 q;uniform vec3 fogTint;uniform float haze;uniform vec3 sunDir;uniform float cloud;uniform float night;uniform sampler2D grain;void main(){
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
 }`}));return n.add(O),s.finish(),{weather:Jg(n,a,o,O,s.wet),fx:jg(n,E,l),scene:n,camera:r,blocks:l,rings:U,traffic:P,sun:a,sky:o,dome:O,auto:E,grain:s.grain}}var yr,$t,ma,_h;var ga=0,Cf=null,dt=i=>document.querySelector(i),{PI:Bo,sin:da,cos:ha,min:zo,max:ko,hypot:xh}=Math,pa=nn.clamp;function ls(){ga++,_h?.(),_h=null,dt("#walk")?.remove()}function lx(){return!!dt("#walk")}async function cx(i){ls();let e=ga,t=document.createElement("section");t.id="walk",t.innerHTML='<div class="walkTitle">\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430\u2026</div><button id="leaveWalk" class="glass">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button>',document.body.appendChild(t),dt("#leaveWalk").onclick=ls;try{yr||(yr=new pf({antialias:!0,powerPreference:"high-performance"}),yr.setPixelRatio(zo(1.6,window.devicePixelRatio,Math.sqrt(235e4/(innerWidth*innerHeight)))),yr.shadowMap.enabled=!0,yr.shadowMap.type=jr);let[n,r]=await Promise.all([Gg(),ma?null:new Mf().loadAsync("max.glb")]);if(e!==ga)return;if(!ma){if(e!==ga)return;let s=new Jr(r.scene),a=r.animations.map(o=>s.clipAction(o).play());r.scene.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1)}),ma={hero:r.scene,mixer:s,actions:a,clips:r.animations}}if(!$t||$t.zone!==i.zone||$t.vehicle!==i.vehicle){if(dt("#walk .walkTitle").textContent="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0443\u043B\u0438\u0446 \u0438 \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432\u2026",await new Promise(a=>requestAnimationFrame(a)),e!==ga)return;ma.hero.removeFromParent(),$t?.grain.dispose(),$t?.sun.shadow.dispose();let s=new Set;$t?.scene.traverse(a=>{a.isInstancedMesh&&a.dispose();for(let o of[a.geometry,a.material?.map,a.material])o&&!s.has(o)&&(o.dispose(),s.add(o))}),$t={...ox(i.zone,i.vehicle,n),zone:i.zone,vehicle:i.vehicle},$t.people=Ug($t,ma),$t.flow=mp($t),Cf=null}if(e!==ga)return;e1(t,i)}catch(n){console.error(n),dt("#walk .walkTitle")&&(dt("#walk .walkTitle").textContent="\u0414\u043B\u044F \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430 \u0432\u043A\u043B\u044E\u0447\u0438 WebGL 2 \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.")}}function e1(i,e){let{scene:t,camera:n,blocks:r,rings:s,traffic:a,sun:o,sky:l,dome:c}=$t,{hero:f,mixer:d,actions:h}=ma,u=yr.domElement,p=e.preview,v=0,m=0,x=.32,_=0,w=.18,S=3.45,T=0,y=0,g=0,M=-1,U=!1;$t.weather.time(e.hour,e.day);let E=Di[e.place],P=f.position;(Cf!==e.place||e.reset)&&(P.set(E[1]>0?E[1]-1.85:E[1]+1.85,.1,E[2]+2.7),f.rotation.y=Bo);let O=Cf!==e.place||e.reset;Cf=e.place,_=f.rotation.y-Bo;let b=new kr,L=new qt(36,1,.012,70),R=new Ti(16770771,1.93);R.position.set(-2,3,3);let N=new Ti(13164543,2.4);N.position.set(1,2,-2),b.add(new Kr(16775406,14601661,1.42),R,N);let F=new ot(new qi(20,30,20),new hn({side:tn,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;void main(){float v=smoothstep(-.4,.28,normalize(p).y);gl_FragColor=vec4(mix(vec3(.22,.235,.275),vec3(.034,.043,.065),v),1.);
 #include <colorspace_fragment>
 }`}));b.add(F);let G=new ot(new cn(.8,.84,.09,72),new vt({color:3423046,roughness:.7}));G.position.y=-.045,b.add(G);let H=new ot(new Wr(.76,.77,72),new bt({color:16761414}));H.rotation.x=-Bo/2,H.position.y=.001,b.add(H);let I=new ot(new en(1.1,.78),new hn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){gl_FragColor=vec4(0.,0.,0.,.66*(1.-smoothstep(.0,.48,length(u-.5))));}"}));I.rotation.x=-Bo/2;let W=document.createElement("div");i.replaceChildren(u,W);let X=performance.now(),le,$=null,j=null,K=[0,0],oe=new Set,J=new Te,fe=P.clone(),xe=f.rotation.y,ne=0,ue=S,Le=f.getObjectByName("Chest"),Ue=f.getObjectByName("Skull"),Ie=Bg($t,f,oe,e,O);function je(ee=!1){p||!Ie.driving&&!ee&&!Ie.available()||(Ie.start(),Ie.driving&&!f.visible&&(J.set(0,0),U=!1,ne=0,K=[0,0],j=null,I.visible=!1,i.classList.contains("driving")||ht()))}let ht=()=>{if(i.classList.toggle("driving",Ie.driving),p?(fe.copy(P),xe=f.rotation.y,b.add(f,I),P.set(0,0,0),f.rotation.y=0):(t.add(f,I),Ie.driving||(P.copy(fe),f.rotation.y=xe)),W.innerHTML=`<div class="walkTitle glass">${p?"\u041C\u0430\u043A\u0441 \u2022 \u041F\u0435\u0440\u0441\u043E\u043D\u0430\u0436":"\u0427\u0435\u0440\u0442\u0430\u043D\u043E\u0432\u043E"}</div><div class="walkBar"><button id="switchView" class="glass">${p?"\u0413\u0443\u043B\u044F\u0442\u044C":"\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u0436"}</button><button id="leaveWalk" class="glass">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button></div>
 ${p?'<div class="poseBar glass"><button data-pose="0">\u041F\u043E\u043A\u043E\u0439</button><button data-pose="1">\u0428\u0430\u0433</button><button data-pose="2">\u0411\u0435\u0433</button><button id="zoom">\u0411\u043B\u0438\u0436\u0435</button></div>':'<button class="walkMap glass">\u041A\u0430\u0440\u0442\u0430</button><div class="walkHelp glass">WASD \xB7 \u0438\u0434\u0442\u0438\u3000 Shift \xB7 \u0431\u0435\u0436\u0430\u0442\u044C\u3000 E \xB7 \u0432\u043E\u0439\u0442\u0438\u3000 \u041C\u044B\u0448\u044C \xB7 \u043E\u0431\u0437\u043E\u0440</div><div id="stick"><i></i></div><button class="sprint glass">\u0411\u0435\u0433</button><button id="enter" class="cta" hidden></button>'}`,dt("#leaveWalk").onclick=ls,dt("#switchView").onclick=()=>{p=!p,oe.clear(),J.set(0,0),K=[0,0],j=null,U=!1,ne=0,ht()},p){for(let ee of i.querySelectorAll("[data-pose]"))ee.onclick=()=>{v=+ee.dataset.pose,Ze()};dt("#zoom").onclick=()=>{m=(m+1)%3,dt("#zoom").textContent=m===2?"\u0412\u043E \u0432\u0435\u0441\u044C \u0440\u043E\u0441\u0442":"\u0411\u043B\u0438\u0436\u0435"},Ze()}else{W.insertAdjacentHTML("beforeend",'<button id="weather" class="glass" title="\u041F\u043E\u0433\u043E\u0434\u0430 \xB7 P"></button>'),dt("#weather").textContent=$t.weather.name,dt("#weather").onclick=()=>{$t.weather.cycle(),dt("#weather").textContent=$t.weather.name},Ie.driving?(dt("#switchView").id="cam",dt("#cam").textContent="\u041A\u0430\u043C\u0435\u0440\u0430",dt(".walkHelp").textContent="WASD\u3000 Shift \xB7 \u0434\u0440\u0438\u0444\u0442\u3000 \u041F\u0440\u043E\u0431\u0435\u043B \xB7 \u0442\u043E\u0440\u043C\u043E\u0437\u3000 C \xB7 \u043A\u0430\u043C\u0435\u0440\u0430\u3000 F \xB7 \u0432\u044B\u0439\u0442\u0438",W.insertAdjacentHTML("beforeend",kg(Di,e.target)),Ie.controls()):(W.insertAdjacentHTML("beforeend",'<button id="board" class="glass" hidden></button>'),dt("#board").onclick=()=>je()),e.target!=null&&(dt(".walkTitle").innerHTML='<i id="bearing">\u2191</i><span id="goalText"></span>'),dt(".walkMap").onclick=()=>{ls(),e.map()},dt(".sprint").onclick=()=>{U=!U,dt(".sprint").classList.toggle("gold",U)},dt("#enter").onclick=At;let ee=dt("#stick");ee.onpointerdown=$e=>{j=$e.pointerId,ee.setPointerCapture(j),ee.onpointermove($e)},ee.onpointermove=$e=>{if($e.pointerId!==j)return;let Ce=ee.getBoundingClientRect(),Re=$e.clientX-Ce.left-Ce.width/2,D=$e.clientY-Ce.top-Ce.height/2,A=ko(36,xh(Re,D));K=[Re/A,D/A],ee.firstChild.style.transform="translate("+K[0]*36+"px,"+K[1]*36+"px)"},ee.onlostpointercapture=()=>{K=[0,0],j=null,ee.firstChild.style.transform=""}}};function Ze(){for(let ee of i.querySelectorAll("[data-pose]"))ee.classList.toggle("gold",v===+ee.dataset.pose)}function At(){if(Ie.driving||M<0){je();return}p||(ls(),e.arrive(M,$t.usedCar))}function rt(){yr.setSize(i.clientWidth,i.clientHeight),n.aspect=L.aspect=i.clientWidth/i.clientHeight,n.updateProjectionMatrix(),L.updateProjectionMatrix()}function Yt(ee){if(!p&&ee.code==="KeyP"&&!ee.repeat&&dt("#weather").click(),ee.code==="Escape"){ls();return}ee.code==="KeyF"&&!ee.repeat&&je(),Ie.driving&&ee.code==="KeyC"&&!ee.repeat&&Ie.camera(),Ie.driving&&ee.code==="Space"&&ee.preventDefault(),ee.code==="KeyE"&&!ee.repeat&&At(),ee.code==="KeyM"&&!p&&(ls(),e.map()),oe.add(ee.code)}let Vt=ee=>oe.delete(ee.code),an=()=>{oe.clear(),K=[0,0]};u.onpointerdown=ee=>{$=[ee.clientX,ee.clientY],u.setPointerCapture(ee.pointerId)},u.onpointermove=ee=>{if(!$)return;let $e=ee.clientX-$[0],Ce=ee.clientY-$[1];Ie.driving?Ie.pan($e,Ce):p?x-=$e*.012:(_-=$e*.007,w=pa(w+Ce*.004,-.05,.72)),$=[ee.clientX,ee.clientY]},u.onlostpointercapture=()=>$=null,u.onwheel=ee=>{p?(m=pa(m+Math.sign(-ee.deltaY),0,2),dt("#zoom").textContent=m===2?"\u0412\u043E \u0432\u0435\u0441\u044C \u0440\u043E\u0441\u0442":"\u0411\u043B\u0438\u0436\u0435"):S=pa(S+ee.deltaY*.004,2.45,5.6)};function q(ee,$e,Ce=.25){return ko(Math.abs(ee),Math.abs($e))>123||r.some(([Re,D,A,Y])=>Math.abs(ee-Re)<A+Ce&&Math.abs($e-D)<Y+Ce)}let Wt=(ee,$e,Ce)=>nn.damp(ee,$e,Ce,We),We=0;function gt(ee){le=requestAnimationFrame(gt),We=zo(.075,ko(0,(ee-X)/1e3)),X=ee;let $e=0;if(p){let Re=[3.95,1.81,.77][m]*ko(1,.66/L.aspect),D=[.874,1.315,1.65][m];L.position.set(da(x)*Re,D+.1,ha(x)*Re),L.lookAt(0,D,0),$e=[0,1.39/1.02,3.5][v]}else{let Re=(ce,ie)=>+(oe.has(ce)||oe.has(ie)),D=Re("KeyD","ArrowRight")-Re("KeyA","ArrowLeft")+K[0],A=Re("KeyS","ArrowDown")-Re("KeyW","ArrowUp")+K[1];if(Ie.driving)Ie.step(We,-A,-D,oe.has("Space"))?(fe.copy(P),xe=f.rotation.y,_=xe-Bo,I.visible=!0,ht()):_=Ie.angle;else{let ce=U||oe.has("ShiftLeft")||oe.has("ShiftRight"),ie=new Te(D,A).clampLength(0,1).rotateAround(new Te,-_).multiplyScalar(ce?3.5:1.39/1.02);J.lerp(ie,1-Math.exp(-11*We));let me=P.x,ge=P.z,ae=(ve,k)=>!q(ve,k)&&!Ie.inside(ve,k)&&!a.some(([se])=>Gn(se,ve,k,.27));ae(me+J.x*We,ge)&&(P.x+=J.x*We),ae(P.x,ge+J.y*We)&&(P.z+=J.y*We),$e=xh(P.x-me,P.z-ge)/ko(We,1e-5);let re=0;if($e>.05){let ve=Math.atan2(P.x-me,P.z-ge)-f.rotation.y;re=Math.atan2(da(ve),ha(ve)),f.rotation.y+=pa(re*(1-Math.exp(-16*We)),-10*We,10*We)}ne=Wt(ne,pa(re,-1,1)*zo($e/1.35,1),12),P.y=Wt(P.y,In(P.x,P.z)+.007,25);let pe=S;for(let ve=.45;ve<S;ve+=.12)if(q(P.x+ve*da(_),P.z+ve*ha(_),.13)){pe=ve-.12;break}ue=zo(pe,Wt(ue,pe,7)),pe=ue,n.position.set(P.x+da(_)*pe*ha(w),P.y+1.12+pe*da(w),P.z+ha(_)*pe*ha(w)),n.lookAt(P.x,1.12+P.y,P.z)}$t.flow.tick(We,P,Ie.driving),$t.weather.update(P,We),$t.fx.tick(We),M=-1;let Y=ce=>xh(P.x-Di[ce][1],P.z-Di[ce][2]);if(s.forEach((ce,ie)=>{ce.position.y=2.36+da(ee*.003)*.14,ce.rotation.y=ee*.001,ce.scale.setScalar(ie===e.target?1.3:.67),Y(ie)<3.05&&(M=ie)}),Ie.driving)dt("#enter").hidden=!1,dt("#enter").textContent="\u0412\u044B\u0439\u0442\u0438";else{dt("#board").hidden=!Ie.available();let ce=matchMedia("(pointer:coarse)").matches;dt("#board").textContent=(ce?"":"F \xB7 ")+"\u0417\u0430 \u0440\u0443\u043B\u044C",dt("#enter").hidden=M<0,M>=0&&(dt("#enter").textContent=(matchMedia("(pointer:coarse)").matches?"\u0412\u043E\u0439\u0442\u0438 \xB7 ":"E \xB7 ")+Di[M][0])}if(e.target!=null){let[ce,ie,me]=Di[e.target];dt("#goalText").textContent=ce+" \xB7 "+Math.round(Y(e.target))+" \u043C",dt("#bearing").style.transform="rotate("+(Math.atan2(ie-P.x,P.z-me)+_)+"rad)"}}let Ce=pa(($e-1.36)/2.14,0,1);y=Wt(y,zo($e/1.08,1),16),g=Wt(g,Ce,13),T=(T+We*$e/(1.39+1.06*g))%1,h[0].weight=1-y,h[1].weight=y*(1-g),h[2].weight=y*g,h[0].time=ee*.001%3.6,h[1].time=T*1.02,h[2].time=T*.7,d.update(0),p||(Le.rotateZ(-ne*(.072+.102*g)),Le.rotateY(ne*.13),Ue.rotateY(ne*.34)),I.position.copy(P),I.position.y+=.007,yr.render(p?b:t,p?L:n)}window.addEventListener("keydown",Yt),window.addEventListener("keyup",Vt),window.addEventListener("blur",an),window.addEventListener("resize",rt),_h=()=>{cancelAnimationFrame(le),Ie.driving&&(Ie.leave(),f.visible=!0),window.removeEventListener("keydown",Yt),window.removeEventListener("keyup",Vt),window.removeEventListener("blur",an),window.removeEventListener("resize",rt),p&&(P.copy(fe),f.rotation.y=xe),f.removeFromParent();for(let ee of[F,H,G,I])ee.removeFromParent(),ee.material.dispose(),ee.geometry.dispose()},ht(),e.drive&&je(!0),rt(),gt(X)}var Dt=[["\u0421\u043C\u0430\u0440\u0442\u0444\u043E\u043D Pro 13",21900,"\u041D\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0437\u0430\u0440\u044F\u0434","\u0410\u043A\u043A\u0443\u043C\u0443\u043B\u044F\u0442\u043E\u0440 \u0437\u0430\u043C\u0435\u043D\u0451\u043D"],["\u041D\u043E\u0443\u0442\u0431\u0443\u043A Air M1",39500,"\u041D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430","\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430 \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430"],["\u0418\u0433\u0440\u043E\u0432\u0430\u044F \u043A\u043E\u043D\u0441\u043E\u043B\u044C",33700,"\u041F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430\u0435\u0442\u0441\u044F","\u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435 \u043E\u0431\u0441\u043B\u0443\u0436\u0435\u043D\u043E"],["\u0417\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430",27500,"\u0417\u0430\u0435\u0434\u0430\u0435\u0442 \u0437\u0430\u0442\u0432\u043E\u0440","\u0417\u0430\u0442\u0432\u043E\u0440 \u0437\u0430\u043C\u0435\u043D\u0451\u043D"],["\u041B\u0430\u0434\u0430 2107",126e3,"\u0422\u0435\u0447\u044C \u0440\u0430\u0434\u0438\u0430\u0442\u043E\u0440\u0430","\u0420\u0430\u0434\u0438\u0430\u0442\u043E\u0440 \u0437\u0430\u043C\u0435\u043D\u0451\u043D"],["\u0421\u0435\u0434\u0430\u043D E-\u043A\u043B\u0430\u0441\u0441\u0430",48e4,"\u041F\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u043A\u043E\u0440\u043E\u0431\u043A\u0430","\u041A\u043E\u0440\u043E\u0431\u043A\u0430 \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430"],["\u041A\u0443\u043F\u0435 Turbo",119e4,"\u0423\u0431\u0438\u0442\u0430\u044F \u0442\u0443\u0440\u0431\u0438\u043D\u0430","\u0422\u0443\u0440\u0431\u0438\u043D\u0430 \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430"],["\u0412\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A GT",315e4,"\u041F\u0440\u043E\u0441\u0435\u043B\u0430 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0430","\u041F\u043E\u0434\u0432\u0435\u0441\u043A\u0430 \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430"]],Rf=[["\u0412\u0435\u043B\u043E\u043A\u0443\u0440\u044C\u0435\u0440","\u0420\u0430\u0437\u0432\u0435\u0437\u0438 \u0437\u0430\u043A\u0430\u0437\u044B \u043F\u043E \u0440\u0430\u0439\u043E\u043D\u0443",2,20,1550,1],["\u0421\u043A\u043B\u0430\u0434 \u043C\u0430\u0440\u043A\u0435\u0442\u043F\u043B\u0435\u0439\u0441\u0430","\u0420\u0430\u0437\u0433\u0440\u0443\u0437\u0438 \u0442\u043E\u0432\u0430\u0440 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",4,38,3450,1],["\u0410\u0432\u0442\u043E\u043C\u0435\u0445\u0430\u043D\u0438\u043A","\u041F\u043E\u0441\u043B\u0435 3 \u0441\u043C\u0435\u043D \u0440\u0435\u043C\u043E\u043D\u0442 \u0434\u0435\u0448\u0435\u0432\u043B\u0435 \u043D\u0430 25%",4,31,4200,2],["\u0412\u0435\u0431-\u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A","\u0421\u0432\u0435\u0440\u0441\u0442\u0430\u0439 \u0441\u0430\u0439\u0442 \u043C\u0435\u0441\u0442\u043D\u043E\u043C\u0443 \u0431\u0438\u0437\u043D\u0435\u0441\u0443",5,33,6300,4]],Ni=[["\u0412\u0435\u043D\u0434\u0438\u043D\u0433",55e3,3600,2150,"\u041F\u0440\u043E\u0434\u0430\u0436\u0430 \u043D\u0430\u043F\u0438\u0442\u043A\u043E\u0432 \u0432 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0435"],["\u041A\u043E\u0444\u0435\u0439\u043D\u044F",18e4,15500,10700,"\u041A\u043E\u0444\u0435 \u0441 \u0441\u043E\u0431\u043E\u0439 \u0443 \u043C\u0435\u0442\u0440\u043E"],["\u0410\u0432\u0442\u043E\u0441\u0435\u0440\u0432\u0438\u0441",62e4,42600,25900,"\u0421\u0432\u043E\u0439 \u0440\u0435\u043C\u043E\u043D\u0442 \u0434\u0435\u0448\u0435\u0432\u043B\u0435 \u043D\u0430 50%"],["\u0411\u0438\u0437\u043D\u0435\u0441-\u0446\u0435\u043D\u0442\u0440",23e5,118e3,65200,"\u0410\u0440\u0435\u043D\u0434\u0430 \u043E\u0444\u0438\u0441\u043E\u0432 \u0432 \u0421\u0438\u0442\u0438"]],mi=[["BTC","Bitcoin",6478200,2.84,.016],["ETH","Ethereum",248340,-1.25,.023],["SOL","Solana",13280,5.62,.038]],fx=[["\u0410\u0436\u0438\u043E\u0442\u0430\u0436 \u043D\u0430 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u0438\u043A\u0443","\u0426\u0435\u043D\u044B \u043D\u0430 \u0442\u0435\u0445\u043D\u0438\u043A\u0443 \u0432\u044B\u0440\u043E\u0441\u043B\u0438 \u043D\u0430 12%",1.12,1,1,1,0],["\u0421\u0435\u0437\u043E\u043D \u0442\u0430\u043A\u0441\u0438","\u041F\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u043D\u044B\u0435 \u0430\u0432\u0442\u043E \u043F\u043E\u0434\u043E\u0440\u043E\u0436\u0430\u043B\u0438 \u043D\u0430 10%",1,1.1,1,1,0],["\u041B\u0438\u0432\u043D\u0438 \u0432 \u0433\u043E\u0440\u043E\u0434\u0435","\u041A\u0443\u0440\u044C\u0435\u0440\u0430\u043C \u043F\u043B\u0430\u0442\u044F\u0442 \u043D\u0430 40% \u0431\u043E\u043B\u044C\u0448\u0435. \u0412\u044B\u0440\u0443\u0447\u043A\u0430 \u0431\u0438\u0437\u043D\u0435\u0441\u0430 \u043D\u0438\u0436\u0435 \u043D\u0430 15%",1,1,.85,1.4,0],["\u0414\u0435\u043D\u044C \u0433\u043E\u0440\u043E\u0434\u0430","\u0412\u044B\u0440\u0443\u0447\u043A\u0430 \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u0439 \u0432\u044B\u0440\u043E\u0441\u043B\u0430 \u043D\u0430 25%",1,1,1.25,1,0],["\u041A\u0440\u0443\u043F\u043D\u0430\u044F \u0440\u0430\u0441\u043F\u0440\u043E\u0434\u0430\u0436\u0430","\u0426\u0435\u043D\u044B \u043D\u0430 \u0442\u0435\u0445\u043D\u0438\u043A\u0443 \u0443\u043F\u0430\u043B\u0438 \u043D\u0430 15%",.85,1,1,1,0],["\u041D\u043E\u0432\u0430\u044F \u043F\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043C\u0430\u0448\u0438\u043D","\u0426\u0435\u043D\u044B \u043D\u0430 \u0432\u0442\u043E\u0440\u0438\u0447\u043D\u043E\u043C \u0430\u0432\u0442\u043E\u0440\u044B\u043D\u043A\u0435 \u0443\u043F\u0430\u043B\u0438 \u043D\u0430 12%",1,.88,1,1,0],["\u0421\u043F\u0440\u043E\u0441 \u043D\u0430 \u043A\u0440\u0438\u043F\u0442\u0443","\u0424\u043E\u043D\u0434\u044B \u0441\u043A\u0443\u043F\u0430\u044E\u0442 \u043C\u043E\u043D\u0435\u0442\u044B. \u0420\u043E\u0441\u0442 \u043A\u0443\u0440\u0441\u043E\u0432 \u0441\u0442\u0430\u043B \u0432\u0435\u0440\u043E\u044F\u0442\u043D\u0435\u0435",1,1,1,1,.24],["\u041F\u0430\u043D\u0438\u043A\u0430 \u043D\u0430 \u0431\u0438\u0440\u0436\u0435","\u0418\u043D\u0432\u0435\u0441\u0442\u043E\u0440\u044B \u0432\u044B\u0432\u043E\u0434\u044F\u0442 \u0434\u0435\u043D\u044C\u0433\u0438. \u0412\u044B\u0440\u043E\u0441 \u0440\u0438\u0441\u043A \u043F\u0430\u0434\u0435\u043D\u0438\u044F \u043A\u0443\u0440\u0441\u043E\u0432",1,1,1,1,-.28],["\u0422\u0438\u0445\u0438\u0439 \u043F\u043E\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u0438\u043A","\u041C\u0430\u043B\u043E \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432. \u0412\u044B\u0440\u0443\u0447\u043A\u0430 \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u0439 \u043D\u0438\u0436\u0435 \u043D\u0430 30%",1,1,.7,1,0]],Sr=[["\u041F\u0435\u0440\u0432\u0430\u044F \u0441\u043E\u0442\u043D\u044F",1e5,5e3],["\u041F\u043E\u043B\u043C\u0438\u043B\u043B\u0438\u043E\u043D\u0430",5e5,2e4],["\u041F\u0435\u0440\u0432\u044B\u0439 \u043C\u0438\u043B\u043B\u0438\u043E\u043D",1e6,5e4],["\u0411\u043E\u043B\u044C\u0448\u0430\u044F \u0438\u0433\u0440\u0430",5e6,15e4],["\u041C\u0430\u0433\u043D\u0430\u0442",1e7,3e5]],xa=.003,cs=950,Ht=Math.round,_a=(i,e)=>i+Math.random()*(e-i),ux=i=>Math.floor(_a(0,i)),er=i=>Math.floor(Math.sqrt(i.xp/100))+1,Ho=i=>100*(i-1)**2,Ui=i=>fx[i.event],tr=(i,e)=>i.prices[e].at(-1);var va=(i,e)=>Math.floor(i.hold[e]*tr(i,e)*(1-xa)),vh=i=>mi.reduce((e,t,n)=>e+va(i,n),0),us=(i,e)=>Ht(Dt[e][1]*Ui(i)[e<4?2:3]*i.trends[e]),Rn=(i,e)=>Ht(us(i,e.i)*(e.bad?.56:.91)),Go=(i,e)=>Ht(Dt[e.i][1]*.235*(i.gear===2?.9:1)*(i.story?.zone===1?.7:1)*(i.business[2]?.5:i.shifts[2]>=3?.75:1)),yh=i=>i<4?400:2500,Pf=(i,e)=>Ht(Ni[i][1]*[1,.65,1.15][e]),fs=i=>[0,1,1.55,2.55][i],ya=(i,e)=>Ht(.75*Array.from({length:e},(t,n)=>Pf(i,n)).reduce((t,n)=>t+n,0)),Vo=i=>i.cash-(i.story?.active?.pre||0)+vh(i)+i.stock.reduce((e,t)=>e+Rn(i,t),0)+i.business.reduce((e,t,n)=>e+ya(n,t),0),Sh=(i,e)=>Ht(Rf[e][4]*(e===0?Ui(i)[5]:1)*(i.gear===1?1.05:1)*(1+Math.min(i.shifts[e],10)*.03)),t1=(i,e,t)=>i.hour+e+(i.minute||0)/60<=22&&i.energy>=t,Fe=i=>Ht(i).toLocaleString("ru-RU")+" \u20BD",Pn=i=>(i>0?"+":"")+Fe(i);function It(i,e,t=0){i.cash+=t,i.log.unshift([i.day,i.hour,e,t,i.minute||0]),i.log.length=Math.min(100,i.log.length)}function Mr(i,e){let t=er(i);i.xp+=e,er(i)>t&&It(i,"\u041D\u043E\u0432\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C "+er(i),er(i)*1e3)}function dx(i){i.trends=Dt.map((e,t)=>Math.min(1.25,Math.max(.78,(i.trends?.[t]||1)*_a(.95,1.05)))),i.lots=Dt.map((e,t)=>{let n=ux(3),r=Ht(us(i,t)*_a(.73-n*.075,.99-n*.075)/100)*100;return{i:t,risk:n,cost:r,bad:Math.random()<[.12,.32,.52][n],checked:!1,offer:null,id:8*i.day+t}})}function Mh(){let i={name:"\u041C\u0430\u043A\u0441",day:1,hour:8,cash:35e3,start:35e3,energy:100,xp:0,event:0,goal:0,stock:[],shifts:[0,0,0,0],business:[0,0,0,0],hold:[0,0,0],basis:[0,0,0],log:[],prices:mi.map(([,e,t,n],r)=>{let s=[[0,1,0,2,1,4,3,7,5,6,3,5,4,8,7,12,10,9,10,8,6,7,6,9,8,12,11,15,12,13,16,15,18,17],[0,-2,-1,-5,-6,-2,-3,1,-1,0,-3,-5,-4,-7,-5,-10,-8,-11,-7,-6,-8,-4,-5,-7,-8,-12,-11,-13,-10,-8,-11,-10,-14,-13],[0,2,1,6,3,4,1,-1,0,-2,2,1,5,7,6,9,7,11,9,8,6,8,7,9,8,13,12,16,13,17,14,16,20,19]][r];return s.map(a=>Ht(t*(1+n/100*a/s.at(-1))/(1+n/100)))})};return dx(i),Object.assign(i.lots[0],{cost:18300,bad:!1,risk:0}),Object.assign(i.lots[2],{cost:24500,bad:!0,risk:2}),It(i,"\u0421\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0439 \u043A\u0430\u043F\u0438\u0442\u0430\u043B",0),i}function gi(i,e,t){if(!t1(i,e,t))throw Error("\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0438\u043B\u0438 \u044D\u043D\u0435\u0440\u0433\u0438\u0438. \u0417\u0430\u0432\u0435\u0440\u0448\u0438 \u0434\u0435\u043D\u044C.");i.energy-=t;for(let n=0;n<e;n++){let r=_a(-1,1)+Ui(i)[6];mi.forEach((s,a)=>{let o=i.prices[a];o.push(Math.max(100,Ht(o.at(-1)*(1+(r+_a(-.65,.65))*s[4])))),o.shift()}),i.hour++}}function hx(i,e,t,n){if(!Number.isFinite(n)||n<=0)throw Error("\u0423\u043A\u0430\u0436\u0438 \u0441\u0443\u043C\u043C\u0443 \u0441\u0434\u0435\u043B\u043A\u0438");let r=tr(i,e);if(t){if(n>i.cash||!Number.isInteger(n))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0441\u0443\u043C\u043C\u0443 \u043F\u043E\u043A\u0443\u043F\u043A\u0438");i.hold[e]+=n*(1-xa)/r,i.basis[e]+=n,It(i,"\u041F\u043E\u043A\u0443\u043F\u043A\u0430 "+mi[e][0],-n)}else{if(n>i.hold[e])throw Error("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u043C\u043E\u043D\u0435\u0442");let s=Math.floor(n*r*(1-xa));if(s<1)throw Error("\u0421\u0443\u043C\u043C\u0430 \u043C\u0435\u043D\u044C\u0448\u0435 1 \u20BD");i.basis[e]*=1-n/i.hold[e],i.hold[e]-=n,It(i,"\u041F\u0440\u043E\u0434\u0430\u0436\u0430 "+mi[e][0],s)}}function px(i){let e=[];i.business.forEach((r,s)=>{if(!r)return;let[a,,o,l]=Ni[s],c=Ht(fs(r)*o*Ui(i)[4]*(s===1&&i.story?.zone===2?1.25:1)*_a(.75,1.25)),f=Ht(l*fs(r));It(i,a+" \xB7 \u0432\u044B\u0440\u0443\u0447\u043A\u0430",c),It(i,a+" \xB7 \u0440\u0430\u0441\u0445\u043E\u0434\u044B",-f),e.push([a,c-f])}),i.stock=i.stock.filter(r=>r.price?Math.random()<r.chance?(It(i,Dt[r.i][0]+" \xB7 \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044C",r.price),e.push(["\u041F\u0440\u043E\u0434\u0430\u043D\u043E \xB7 "+Dt[r.i][0],r.price]),Mr(i,30),!1):(e.push([Dt[r.i][0]+" \xB7 \u043D\u0435\u0442 \u0437\u0430\u044F\u0432\u043E\u043A",0]),delete r.price,!0):!0),It(i,"\u0416\u0438\u043B\u044C\u0451 \u0438 \u043F\u0438\u0442\u0430\u043D\u0438\u0435",-cs),e.push(["\u0416\u0438\u043B\u044C\u0451 \u0438 \u043F\u0438\u0442\u0430\u043D\u0438\u0435",-cs]),gi(i,22-i.hour,0),i.hour=0,gi(i,8,0),i.day++,i.minute=0,i.energy=100;let t=ux(fx.length-1);t>=i.event&&t++,i.event=t,dx(i);let n=i.cash-i.start;return i.start=i.cash,{lines:e,delta:n}}var bh=[["path",{d:"M10 10v4"}],["path",{d:"M14 10v4"}],["path",{d:"M22 14v-4"}],["path",{d:"M6 10v4"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2"}]];var Sa=[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];var Wo=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];var Lf=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"}],["path",{d:"M7 14h.01"}],["path",{d:"M17 14h.01"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var Ma=[["path",{d:"M9 5v4"}],["rect",{width:"4",height:"6",x:"7",y:"9",rx:"1"}],["path",{d:"M9 15v2"}],["path",{d:"M17 3v2"}],["rect",{width:"4",height:"8",x:"15",y:"5",rx:"1"}],["path",{d:"M17 13v3"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}]];var wh=[["path",{d:"m9 18 6-6-6-6"}]];var qo=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];var Xo=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];var Th=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]];var If=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Df=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var Ah=[["path",{d:"M12 7v14"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1"}]];var nr=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];var Eh=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var Ch=[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]];var $o=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var Rh=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var Nf=[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]];var Ph=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];var Yo=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var Ko=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];var Lh=[["path",{d:"M15 18h-5"}],["path",{d:"M18 14h-8"}],["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"}],["rect",{width:"8",height:"4",x:"10",y:"6",rx:"1"}]];var Zo=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];var Uf=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var Ih=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Dh=[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"}]];var ba=[["path",{d:"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"}],["path",{d:"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"}],["circle",{cx:"18",cy:"20",r:"2"}],["circle",{cx:"8",cy:"20",r:"2"}]];var Nh=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}],["path",{d:"M12 20v-8"}],["path",{d:"M17 20V8"}],["path",{d:"M22 4v16"}]];var Uh=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];var Ff=[["rect",{x:"6",y:"2",width:"12",height:"20",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];var Fh=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var Of=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];var Oh=[["path",{d:"M16 7h6v6"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17"}]];var Jo=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];var Bh=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var jo=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];var kh=[["path",{d:"M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"}],["path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"}],["path",{d:"M6 13h12"}],["path",{d:"M6 17h12"}]];var Bf=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];var zh=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Qo=[["path",{d:"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"}]];var Gt=i=>document.querySelector(i),xx="delec-v1",B=Mh(),wt=0,br=0,ir=0,Hn=!0,mx,qh=!0;try{B=JSON.parse(localStorage.getItem(xx))||B}catch{qh=!1}var yt=(i,e=20)=>`<svg class="ic" aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${i.map(([t,n])=>"<"+t+" "+Object.entries(n).map(([r,s])=>r+'="'+s+'"').join(" ")+"/>").join("")}</svg>`,_x=i=>i.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),ze=(i,e,t="",n=!1)=>`<button data-a="${i}" class="${t}" ${n?"disabled":""}>${e}</button>`,pt=(i,e,t=!1)=>ze(i,e,"cta",t),Ge=(i,e,t="")=>`<div class="row"><span>${i}</span><b class="${t}">${e}</b></div>`,Vh=i=>`<div class="meter"><div style="width:${Math.min(100,Math.max(0,i*100))}%"></div></div>`,wr=i=>`<div class="sprite" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%"></div>`,n1=(i,e)=>`<span class="cost">${yt(Xo,16)} ${i} \u0447 <i>${yt(Qo,16)}</i> ${e}</span>`,ds=i=>i<0?"red":i>0?"green":"muted",Vf=(i,e=B.minute||0)=>String(i).padStart(2,"0")+":"+String(e).padStart(2,"0"),vx=i=>`<div class="tabs">${i.map((e,t)=>ze("sub "+t,e,t===br?"selected":"")).join("")}</div>`,i1=["\u0420\u0430\u0439\u043E\u043D","\u0420\u0430\u0431\u043E\u0442\u0430","\u041F\u0435\u0440\u0435\u043A\u0443\u043F","\u041A\u0440\u0438\u043F\u0442\u0430","\u0411\u0438\u0437\u043D\u0435\u0441","\u0410\u043A\u0442\u0438\u0432\u044B"],yx=`<button data-a="close" class="square" aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C">${yt(zh)}</button>`,Ln=Gt("#modal");function Pt(i,e){Ln.classList.toggle("arrival",i==="\u0417\u0430\u043A\u0430\u0437 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D"&&wt===10),Ln.innerHTML=`<div class="pophead"><h2>${i}</h2>${yx}</div><div class="inner">${e}</div><div id="warning" role="alert"></div>`,Ln.open||Ln.showModal(),Ln.scrollTop=0}function Wf(i){let e=Gt("#toast");e.textContent=i,e.classList.add("visible"),clearTimeout(mx),mx=setTimeout(()=>e.classList.remove("visible"),3200)}function Xh(){try{localStorage.setItem(xx,JSON.stringify(B))}catch{qh=!1}}var Sx=i=>`<span class="token t${i}">${["\u20BF",'<svg viewBox="0 0 22 32"><path fill="white" d="M11 0 1 16l10 6zM1 18l10 14v-8z"/><path fill="#bacbff" d="M11 0l10 16-10 6zm10 18L11 32v-8z"/></svg>','<svg viewBox="0 0 32 30"><path fill="#53ffd0" d="M5 3h26l-5 6H0z"/><path fill="#649dff" d="M0 12h26l5 6H5z"/><path fill="#be56ff" d="M5 21h26l-5 6H0z"/></svg>'][i]}</span>`;function r1(){let i=Sr[B.goal],e=Vo(B);return i?`<h2>${i[0]}</h2><div class="progressCaption"><b>${Fe(e)}</b><span> / ${Fe(i[1])}</span></div>${Vh(e/i[1])}<div class="reward">${yt(Ah,17)} ${e>=i[1]?"\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u043D\u0430\u0433\u0440\u0430\u0434\u0443":"\u041D\u0430\u0433\u0440\u0430\u0434\u0430"} <b>+${Fe(i[2])}</b> <b>+100 XP</b></div>`:`<h2>\u041C\u0430\u0433\u043D\u0430\u0442 \u041C\u043E\u0441\u043A\u0432\u044B</h2>\u041A\u0430\u043F\u0438\u0442\u0430\u043B \xB7 ${Fe(e)}`}var qf=i=>'<div class="grid">'+i+"</div>";function s1(){return"<p>\u0420\u0430\u0431\u043E\u0447\u0438\u0439 \u0434\u0435\u043D\u044C \u0434\u043E 22:00. \u041A\u0430\u0436\u0434\u0430\u044F \u0441\u043C\u0435\u043D\u0430 \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442 3% \u043A \u043E\u043F\u043B\u0430\u0442\u0435 \u043F\u043E \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u0438, \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 30%.</p>"+qf(Rf.map(([i,e,t,n,r,s],a)=>{let o=er(B)<s;return`<article>${wr(a+12)}<h3>${i}</h3><p>${e} \xB7 \u0421\u043C\u0435\u043D \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E \u2014 ${B.shifts[a]}</p><strong class="price green">${Pn(Sh(B,a))}</strong>${n1(t,n)}${ze("job "+a,o?yt(Ch,16)+" \u0423\u0440\u043E\u0432\u0435\u043D\u044C "+s:"\u041D\u0430 \u0441\u043C\u0435\u043D\u0443","cta",o)}</article>`}).join(""))+ze("energy",yt(Qo,17)+" \u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u044D\u043D\u0435\u0440\u0433\u0438\u044E","link")}var Mx=["\u041D\u0438\u0437\u043A\u0438\u0439 \u0440\u0438\u0441\u043A","\u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u0440\u0438\u0441\u043A","\u0412\u044B\u0441\u043E\u043A\u0438\u0439 \u0440\u0438\u0441\u043A"],rl=i=>i.fixed?Dt[i.i][3]:i.bad?Dt[i.i][2]:"\u0411\u0435\u0437 \u0434\u0435\u0444\u0435\u043A\u0442\u043E\u0432";function a1(){let i=br===2,e=i?B.stock:B.lots.filter(t=>t&&Math.floor(t.i/4)===br);return vx(["\u0422\u0435\u0445\u043D\u0438\u043A\u0430","\u0410\u0432\u0442\u043E","\u041C\u043E\u0438 \u0442\u043E\u0432\u0430\u0440\u044B \xB7 "+B.stock.length])+`<p>${i?"\u0420\u0435\u043C\u043E\u043D\u0442 \u043F\u043E\u0432\u044B\u0448\u0430\u0435\u0442 \u0446\u0435\u043D\u0443. \u041C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0434\u0430\u0442\u044C \u0441\u0440\u0430\u0437\u0443 \u0438\u043B\u0438 \u0432\u044B\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0430 \u043E\u0434\u0438\u043D \u0434\u0435\u043D\u044C.":"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u043E\u0431\u043D\u043E\u0432\u044F\u0442\u0441\u044F \u0443\u0442\u0440\u043E\u043C. \u041E\u0441\u043C\u043E\u0442\u0440 \u043F\u043E\u043A\u0430\u0436\u0435\u0442 \u0442\u043E\u0447\u043D\u043E\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0434\u043E \u043F\u043E\u043A\u0443\u043F\u043A\u0438."}</p>`+(e.length?qf(e.map(t=>`<article>${wr(t.i)}<h3>${Dt[t.i][0]}</h3><p>${i||t.checked?rl(t):Mx[t.risk]}</p>${Ge(i?"\u0412\u043B\u043E\u0436\u0435\u043D\u043E":"\u0420\u044B\u043D\u043E\u043A",Fe(i?t.cost:us(B,t.i)))}<strong class="price">${Fe(i?t.price||Rn(B,t):t.cost)}</strong>${ze((i?"item ":"lot ")+t.id,i?t.price?"\u041D\u0430 \u043F\u0440\u043E\u0434\u0430\u0436\u0435":"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C":"\u041A \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044E","secondary")}</article>`).join("")):bx(i?"\u041A\u0443\u043F\u043B\u0435\u043D\u043D\u044B\u0435 \u0442\u043E\u0432\u0430\u0440\u044B \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C.":"\u041D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u043B\u0438\u0441\u044C.",i?"sub 0":"end",i?"\u041D\u0430 \u0440\u044B\u043D\u043E\u043A":"\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C"))}var bx=(i,e,t)=>`<div class="box"><p>${i}</p>${pt(e,t)}</div>`;function o1(){return"<p>\u041A\u0430\u0436\u0434\u044B\u0439 \u0432\u0435\u0447\u0435\u0440 \u043F\u043E\u043B\u0443\u0447\u0430\u0439 \u0432\u044B\u0440\u0443\u0447\u043A\u0443 \u0437\u0430 \u0432\u044B\u0447\u0435\u0442\u043E\u043C \u0440\u0430\u0441\u0445\u043E\u0434\u043E\u0432. \u0421\u043F\u0440\u043E\u0441 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F, \u0443\u0431\u044B\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u043D\u0438 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u044B.</p>"+qf(Ni.map(([i,e,t,n,r],s)=>{let a=B.business[s];return`<article>${wr(s+8)}<h3>${i}</h3><p>${r}</p>${Ge("\u0412 \u0441\u0440\u0435\u0434\u043D\u0435\u043C \u0437\u0430 \u0434\u0435\u043D\u044C",Pn((t-n)*fs(a||1)),"green")}<strong class="price">${a?"\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+a+" / 3":Fe(e)}</strong>${ze("biz "+s,a?"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C":"\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435","secondary")}</article>`}).join(""))}function $h(){let i=Number(Gt("#amount").value),e=Hn?i*(1-xa)/tr(B,ir):B.hold[ir]*(i/100)*tr(B,ir)*(1-xa);Gt("#preview").innerHTML=Ge("\u041F\u043E\u043B\u0443\u0447\u0438\u0448\u044C",Number.isFinite(e)&&e>0?Hn?e.toFixed(8)+" "+mi[ir][0]:Fe(Math.floor(e)):"\u2014")}function l1(){let i=Vo(B);return vx(["\u041E\u0431\u0437\u043E\u0440","\u0422\u043E\u0432\u0430\u0440\u044B","\u0416\u0443\u0440\u043D\u0430\u043B"])+(br===1?"<p>\u0422\u043E\u0432\u0430\u0440\u044B \u043E\u0446\u0435\u043D\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u043E \u0446\u0435\u043D\u0435 \u0431\u044B\u0441\u0442\u0440\u043E\u0439 \u043F\u0440\u043E\u0434\u0430\u0436\u0438.</p>"+(B.stock.length?qf(B.stock.map(e=>`<article>${wr(e.i)}<h3>${Dt[e.i][0]}</h3><p>${rl(e)}</p>${Ge("\u0412\u043B\u043E\u0436\u0435\u043D\u043E",Fe(e.cost))}<strong class="price">${Fe(Rn(B,e))}</strong>${ze("item "+e.id,e.price?"\u041D\u0430 \u043F\u0440\u043E\u0434\u0430\u0436\u0435":"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C","secondary")}</article>`).join("")):bx("\u0417\u0434\u0435\u0441\u044C \u0431\u0443\u0434\u0443\u0442 \u0442\u0432\u043E\u0438 \u043F\u043E\u043A\u0443\u043F\u043A\u0438.","nav 2","\u041D\u0430 \u0440\u044B\u043D\u043E\u043A")):br===2?`<div class="box">${B.log.map(([e,t,n,r,s])=>Ge("\u0414\u0435\u043D\u044C "+e+" \xB7 "+Vf(t,s||0)+" \xB7 "+n,r?Pn(r):n==="\u0421\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0439 \u043A\u0430\u043F\u0438\u0442\u0430\u043B"?Fe(35e3):"\u2014",ds(r))).join("")}</div>`:`<div class="exchange"><div class="box"><p>\u041A\u0430\u043F\u0438\u0442\u0430\u043B \u043F\u0440\u0438 \u0431\u044B\u0441\u0442\u0440\u043E\u0439 \u043F\u0440\u043E\u0434\u0430\u0436\u0435</p><h1>${Fe(i)}</h1>${Ge("\u0414\u0435\u043D\u044C\u0433\u0438",Fe(B.cash))}${B.story.active?.pre?Ge("\u041E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E \u043F\u043E \u0430\u0432\u0430\u043D\u0441\u0443",Pn(-B.story.active.pre),"red"):""}${Ge("\u041A\u0440\u0438\u043F\u0442\u043E\u0432\u0430\u043B\u044E\u0442\u0430",Fe(vh(B)))}${Ge("\u0422\u043E\u0432\u0430\u0440\u044B",Fe(B.stock.reduce((e,t)=>e+Rn(B,t),0)))}${Ge("\u0411\u0438\u0437\u043D\u0435\u0441",Fe(B.business.reduce((e,t,n)=>e+ya(n,t),0)))}${ze("goal",yt(Of)+" \u0426\u0435\u043B\u0438 \u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u044B","secondary")}</div><div class="box"><h2>\u041A\u0440\u0438\u043F\u0442\u043E\u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044C</h2>${mi.map(([e],t)=>ze("coin "+t,Sx(t)+" "+e+"<b>"+Fe(va(B,t))+"</b>","asset")).join("")}${ze("nav 4","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0431\u0438\u0437\u043D\u0435\u0441\u043E\u043C","secondary")}</div></div>`)}function Hh(i){if(i.i>=4){$f=i.id,fn(9);return}let{i:e,checked:t,risk:n,bad:r,id:s,cost:a,offer:o}=i;Pt(Dt[e][0],wr(e)+Ge("\u0426\u0435\u043D\u0430 \u043F\u0440\u043E\u0434\u0430\u0432\u0446\u0430",Fe(a))+Ge("\u0426\u0435\u043D\u0430 \u043D\u0430 \u0440\u044B\u043D\u043A\u0435",Fe(us(B,e)))+Ge("\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435",t?rl(i):Mx[n],t?r?"red":"green":"")+(t?Ge("\u0421\u0440\u0430\u0437\u0443 \u0432 \u0441\u043A\u0443\u043F\u043A\u0443",Fe(Rn(B,i)))+(r?Ge("\u0420\u0435\u043C\u043E\u043D\u0442",Fe(Go(B,i))):""):ze("check "+s,yt(If,18)+" \u041E\u0441\u043C\u043E\u0442\u0440 \xB7 "+Fe(yh(e))+" \xB7 1 \u0447","secondary"))+(o===null?ze("haggle "+s,"\u0422\u043E\u0440\u0433\u043E\u0432\u0430\u0442\u044C\u0441\u044F \xB7 \u0441\u043A\u0438\u0434\u043A\u0430 8%","secondary"):"<p>"+(o?"\u041F\u0440\u043E\u0434\u0430\u0432\u0435\u0446 \u0441\u043E\u0433\u043B\u0430\u0441\u0438\u043B\u0441\u044F. \u0421\u043A\u0438\u0434\u043A\u0430 \u0443\u0447\u0442\u0435\u043D\u0430.":"\u041F\u0440\u043E\u0434\u0430\u0432\u0435\u0446 \u043E\u0442\u043A\u0430\u0437\u0430\u043B\u0441\u044F \u0443\u0441\u0442\u0443\u043F\u0438\u0442\u044C.")+"</p>")+pt("purchase "+s,"\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 "+Fe(a)))}function kf(i){let{i:e,id:t,bad:n,price:r}=i;Pt(Dt[e][0],wr(e)+Ge("\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435",rl(i),n?"red":"green")+Ge("\u0412\u043B\u043E\u0436\u0435\u043D\u043E",Fe(i.cost))+Ge("\u0411\u044B\u0441\u0442\u0440\u0430\u044F \u043F\u0440\u043E\u0434\u0430\u0436\u0430",Fe(Rn(B,i)))+Ge("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442",Pn(Rn(B,i)-i.cost),ds(Rn(B,i)-i.cost))+(e>=4&&!n&&!r?ze("selectCar "+t,B.vehicle===t?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u043E\u0439 \u043C\u0430\u0448\u0438\u043D\u0435":"\u0417\u0430 \u0440\u0443\u043B\u044C \xB7 \u0434\u043E "+[72,101,133,115][e-4]+" \u043A\u043C/\u0447","secondary"):"")+(r?Ge("\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435",Fe(r))+ze("unlist "+t,"\u0421\u043D\u044F\u0442\u044C \u0441 \u043F\u0440\u043E\u0434\u0430\u0436\u0438","secondary"):(n?ze("repair "+t,"\u0420\u0435\u043C\u043E\u043D\u0442 \xB7 "+Fe(Go(B,i))+" \xB7 2 \u0447 \xB7 12 \u26A1","secondary"):"")+pt("sell "+t,"\u041F\u0440\u043E\u0434\u0430\u0442\u044C \u0441\u0440\u0430\u0437\u0443 \u0437\u0430 "+Fe(Rn(B,i)))+"<p>\u0418\u043B\u0438 \u0436\u0434\u0438 \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044F \u0434\u043E \u0432\u0435\u0447\u0435\u0440\u0430. \u0426\u0435\u043D\u0430 \u0438 \u0432\u0435\u0440\u043E\u044F\u0442\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u043E\u0434\u0430\u0436\u0438</p>"+[0,1].map(s=>ze("list "+t+" "+s,Fe(wx(i,s))+" \xB7 "+(s?"40%":"80%"),"secondary")).join("")))}var wx=(i,e)=>Ht(Rn(B,i)*(e?1.27:1.12));function c1(i){let e=B.business[i],t=fs(e||1),[n,,r,s,a]=Ni[i];Pt(n,wr(i+8)+"<p>"+a+"</p>"+Ge("\u0421\u0440\u0435\u0434\u043D\u044F\u044F \u0432\u044B\u0440\u0443\u0447\u043A\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F",Fe(r*t*Ui(B)[4]*(i===1&&B.story.zone===2?1.25:1)))+Ge("\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u044B\u0435 \u0440\u0430\u0441\u0445\u043E\u0434\u044B",Fe(s*t))+Ge("\u0420\u0430\u0437\u0431\u0440\u043E\u0441 \u0432\u044B\u0440\u0443\u0447\u043A\u0438","\xB125%")+(e<3?(e?Ge("\u041F\u0440\u0438\u0431\u044B\u043B\u044C \u043F\u043E\u0441\u043B\u0435 \u0443\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u0432 \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0434\u0435\u043D\u044C",Fe((r-s)*fs(e+1))):"")+pt("invest "+i,(e?"\u0423\u043B\u0443\u0447\u0448\u0438\u0442\u044C":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C")+" \u0437\u0430 "+Fe(Pf(i,e))):"<p>\u041C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C</p>")+(e?ze("exitbiz "+i,"\u041F\u0440\u043E\u0434\u0430\u0442\u044C \u0437\u0430 "+Fe(ya(i,e)),"secondary"):""))}function el(i){if(i>B.cash)throw Error("\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 "+Fe(i-B.cash)+". \u041C\u043E\u0436\u043D\u043E \u0432\u0437\u044F\u0442\u044C \u0441\u043C\u0435\u043D\u0443 \u043D\u0430 \u0440\u0430\u0431\u043E\u0442\u0435.")}function kn(i){Ln.close(),zn(),i&&Wf(i)}function fn(i,e=0){wt=i,br=e,kn(),Gt("#panel").scrollTop=0}function Wh(i,e,t){let n=B.lots.find(a=>a?.id===e),r=B.stock.find(a=>a.id===e),s=er(B);switch(i){case"close":Ln.open?Ln.close():Ex();break;case"nav":fn(e);break;case"sub":br=e,zn();break;case"profile":Pt("\u041F\u0440\u043E\u0444\u0438\u043B\u044C",`<label for="nickname">\u0418\u043C\u044F \u0438\u0433\u0440\u043E\u043A\u0430</label><input id="nickname" value="${_x(B.name)}" maxlength="14">${Ge("\u0423\u0440\u043E\u0432\u0435\u043D\u044C",s)}${Ge("\u041E\u043F\u044B\u0442",B.xp+" / "+Ho(s+1)+" XP")}${Vh((B.xp-Ho(s))/(Ho(s+1)-Ho(s)))}<p>\u0417\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u043D\u043E\u0432\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0448\u044C \u0435\u0433\u043E \u043D\u043E\u043C\u0435\u0440 \xD7 1 000 \u20BD. \u0421\u043C\u0435\u043D\u044B, \u0440\u0435\u043C\u043E\u043D\u0442 \u0438 \u043F\u0440\u043E\u0434\u0430\u0436\u0438 \u0434\u0430\u044E\u0442 \u043E\u043F\u044B\u0442.</p>${pt("name","\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")}`);break;case"name":B.name=Gt("#nickname").value.trim()||"\u041C\u0430\u043A\u0441",kn();break;case"settings":Pt("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",ze("profile",yt(Jo)+" \u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0438\u0433\u0440\u043E\u043A\u0430","secondary")+ze("help",yt(qo)+" \u041A\u0430\u043A \u0438\u0433\u0440\u0430\u0442\u044C","secondary")+ze("ledger",yt(Zo)+" \u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439","secondary")+"<p>"+(qh?"\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.":"\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u0420\u0430\u0437\u0440\u0435\u0448\u0438 \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.")+"</p>"+ze("reset","\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E","secondary red"));break;case"ledger":fn(5,2);break;case"help":Pt("\u041A\u0430\u043A \u0438\u0433\u0440\u0430\u0442\u044C","<p>\u041E\u0442\u043A\u0440\u043E\u0439 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0438 \u0440\u0435\u0448\u0438, \u043A\u043E\u043C\u0443 \u0432 \u0440\u0430\u0439\u043E\u043D\u0435 \u043C\u043E\u0436\u043D\u043E \u0434\u043E\u0432\u0435\u0440\u044F\u0442\u044C. \u0412\u044B\u0431\u0435\u0440\u0438 \u0446\u0435\u043B\u044C \u043D\u0430 \u043A\u0430\u0440\u0442\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u041F\u043E\u0435\u0445\u0430\u0442\u044C\xBB. \u0412 \u043F\u0443\u0442\u0438 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0441\u0446\u0435\u043D\u0443. \u041D\u0430\u0436\u043C\u0438 \xAB\u0417\u0430 \u0440\u0443\u043B\u044C\xBB \u0434\u043B\u044F \u0440\u0443\u0447\u043D\u043E\u0439 \u043F\u043E\u0435\u0437\u0434\u043A\u0438. WASD \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0442 \u043C\u0430\u0448\u0438\u043D\u043E\u0439, Shift \u0432 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0435 \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0434\u0440\u0438\u0444\u0442, \u043F\u0440\u043E\u0431\u0435\u043B \u0442\u043E\u0440\u043C\u043E\u0437\u0438\u0442, F \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u043C\u0430\u0448\u0438\u043D\u0443 \u0438 \u0432\u044B\u0441\u0430\u0436\u0438\u0432\u0430\u0435\u0442 \u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044F. \u041D\u0430 \u0441\u0442\u043E\u044F\u043D\u043A\u0435 \u043D\u0430\u0436\u043C\u0438 R \u0434\u043B\u044F \u0440\u0435\u043C\u043E\u043D\u0442\u0430. P \u043C\u0435\u043D\u044F\u0435\u0442 \u043F\u043E\u0433\u043E\u0434\u0443. \u0412\u044B\u0431\u0435\u0440\u0438 \xAB\u041F\u0435\u0448\u043A\u043E\u043C\xBB, \u0447\u0442\u043E\u0431\u044B \u0438\u0434\u0442\u0438 \u0437\u0430 \u0441\u0442\u0440\u0435\u043B\u043A\u043E\u0439 \u0441\u0430\u043C\u043E\u0441\u0442\u043E\u044F\u0442\u0435\u043B\u044C\u043D\u043E. \u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u043C\u0435\u0442\u043A\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 E. \u0427\u0442\u043E\u0431\u044B \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u0434\u0435\u043D\u044C, \u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0447\u0430\u0441\u044B.</p><p>\u0414\u043E 22:00 \u0443\u0441\u043F\u0435\u0439 \u0437\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u043D\u0430 \u0441\u043C\u0435\u043D\u0430\u0445, \u043F\u0435\u0440\u0435\u043F\u0440\u043E\u0434\u0430\u0442\u044C \u0442\u0435\u0445\u043D\u0438\u043A\u0443 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u0438\u0437\u043D\u0435\u0441. \u0427\u0430\u0441\u044B \u0438\u0434\u0443\u0442 \u043F\u0440\u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F\u0445. \u041E\u0441\u0442\u0430\u0432\u044C "+Fe(cs)+" \u043D\u0430 \u0436\u0438\u043B\u044C\u0451 \u0438 \u0435\u0434\u0443. \u0414\u043E\u043B\u0433 \u043C\u043E\u0436\u043D\u043E \u043E\u0442\u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C.</p><p>\u041A\u0443\u0440\u0441\u044B \u043C\u043E\u043D\u0435\u0442 \u0438 \u0446\u0435\u043D\u044B \u0442\u043E\u0432\u0430\u0440\u043E\u0432 \u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F. \u0412\u0435\u0447\u0435\u0440\u043E\u043C \u0431\u0438\u0437\u043D\u0435\u0441 \u043E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u0440\u0430\u0441\u0445\u043E\u0434\u044B, \u0430 \u043D\u0430 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u043F\u0440\u0438\u0445\u043E\u0434\u044F\u0442 \u043E\u0442\u043A\u043B\u0438\u043A\u0438.</p>"+pt("goal","\u041C\u043E\u0438 \u0446\u0435\u043B\u0438"));break;case"reset":Pt("\u041D\u043E\u0432\u0430\u044F \u0438\u0433\u0440\u0430","<p>\u0412\u0435\u0441\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u0431\u0443\u0434\u0435\u0442 \u0443\u0434\u0430\u043B\u0451\u043D.</p>"+pt("restart","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441")+ze("close","\u041E\u0442\u043C\u0435\u043D\u0430","secondary"));break;case"restart":B=Mh(),Tx(),ir=0,Hn=!0,Aa=null,fn(0);break;case"clock":Pt("\u0414\u0435\u043D\u044C "+B.day+" \xB7 "+Vf(B.hour),Ge("\u0414\u043E \u043A\u043E\u043D\u0446\u0430 \u0434\u043D\u044F",22-B.hour-(B.minute?1:0)+" \u0447 "+(60-B.minute)%60+" \u043C\u0438\u043D")+Ge("\u0416\u0438\u043B\u044C\u0451 \u0438 \u0435\u0434\u0430",Fe(cs))+ze("wait",yt(Xo)+" \u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0447\u0430\u0441","secondary")+pt("end","\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C"));break;case"energy":Pt("\u042D\u043D\u0435\u0440\u0433\u0438\u044F",Ge("\u0417\u0430\u043F\u0430\u0441 \u0441\u0438\u043B",B.energy+" / 100")+Vh(B.energy/100)+"<p>\u0421\u043C\u0435\u043D\u0430 \u0438 \u0440\u0435\u043C\u043E\u043D\u0442 \u0437\u0430\u0431\u0438\u0440\u0430\u044E\u0442 \u0441\u0438\u043B\u044B. \u041F\u043E\u0441\u043B\u0435 \u0441\u043D\u0430 \u044D\u043D\u0435\u0440\u0433\u0438\u044F \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E.</p>"+ze("rest","\u041E\u0431\u0435\u0434 \xB7 +35 \u044D\u043D\u0435\u0440\u0433\u0438\u0438 \xB7 450 \u20BD \xB7 1 \u0447","secondary",B.energy>=100)+pt("end","\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C"));break;case"rest":el(450),gi(B,1,0),B.energy=Math.min(100,B.energy+35),It(B,"\u041E\u0431\u0435\u0434",-450),kn("\u0421\u0438\u043B\u044B \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B");break;case"wait":gi(B,1,0),kn("\u041F\u0440\u043E\u0448\u0451\u043B \u043E\u0434\u0438\u043D \u0447\u0430\u0441");break;case"news":Pt("\u041D\u043E\u0432\u043E\u0441\u0442\u0438 \u0433\u043E\u0440\u043E\u0434\u0430","<h3>"+Ui(B)[0]+"</h3><p>"+Ui(B)[1]+". \u042D\u0444\u0444\u0435\u043A\u0442 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u0434\u043D\u044F.</p>"+Ax()+pt("nav "+[2,2,1,4,2,2,3,3,4][B.event],"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0440\u0430\u0437\u0434\u0435\u043B"));break;case"goal":Pt("\u041C\u043E\u0438 \u0446\u0435\u043B\u0438",r1()+"<p>\u041A\u0430\u043F\u0438\u0442\u0430\u043B \u2014 \u044D\u0442\u043E \u0434\u0435\u043D\u044C\u0433\u0438, \u043C\u043E\u043D\u0435\u0442\u044B, \u0442\u043E\u0432\u0430\u0440\u044B \u0438 \u0431\u0438\u0437\u043D\u0435\u0441 \u043F\u043E \u0446\u0435\u043D\u0435 \u0431\u044B\u0441\u0442\u0440\u043E\u0439 \u043F\u0440\u043E\u0434\u0430\u0436\u0438 \u0437\u0430 \u0432\u044B\u0447\u0435\u0442\u043E\u043C \u0430\u0432\u0430\u043D\u0441\u0430 \u043F\u043E \u043D\u0435\u0437\u0430\u043A\u0440\u044B\u0442\u043E\u043C\u0443 \u0437\u0430\u043A\u0430\u0437\u0443.</p>"+Sr.map(([a,o],l)=>Ge(a,Fe(o)+(B.goal>l?" \u2713":""),B.goal===l?"gold":"")).join("")+(Sr[B.goal]&&Vo(B)>=Sr[B.goal][1]?pt("claim","\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043D\u0430\u0433\u0440\u0430\u0434\u0443"):pt("nav 5","\u041C\u043E\u0438 \u0430\u043A\u0442\u0438\u0432\u044B")));break;case"claim":Sr[B.goal]&&Vo(B)>=Sr[B.goal][1]&&(It(B,"\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0437\u0430 \u0446\u0435\u043B\u044C",Sr[B.goal++][2]),Mr(B,100),kn("\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0430"));break;case"job":{let[a,,o,l,,c]=Rf[e];if(s<c)return;let f=Sh(B,e);gi(B,o,l),B.shifts[e]++,It(B,a,f),Mr(B,o*10),kn(a+" \xB7 "+Pn(f)+" \xB7 +"+o*10+" XP");break}case"lot":Hh(n);break;case"check":{if(n.checked)return;let a=yh(n.i);el(a),gi(B,1,0),It(B,"\u041E\u0441\u043C\u043E\u0442\u0440 \xB7 "+Dt[n.i][0],-a),n.checked=!0,zn(),Hh(n);break}case"offer":{if(n.offer!==null)return;let a=(n.body&&n.risk===2?.2:0)+(n.bad&&n.checked?.22:0);n.offer=Math.random()<Math.min(.99,[.78,.41,.13][t]+a+Math.min(er(B)*.02,.15)),n.offer&&(n.cost=Ht(n.cost*(1-[.04,.09,.16][t]))),kn();break}case"haggle":if(n.i>=4){S1(n);return}if(n.offer!==null)return;n.offer=Math.random()<Math.min(.8,.46+s*.035),n.offer&&(n.cost=Ht(n.cost*.92)),zn(),Hh(n);break;case"purchase":el(n.cost),It(B,Dt[n.i][0],-n.cost),B.stock.push(n),B.lots[n.i]=null,fn(2,2),kf(n);break;case"item":kf(r);break;case"repair":{if(!r.bad)return;let a=Go(B,r);el(a),gi(B,2,12),It(B,"\u0420\u0435\u043C\u043E\u043D\u0442",-a),r.cost+=a,r.bad=!1,r.fixed=!0,Mr(B,20),zn(),kf(r);break}case"selectCar":B.vehicle=B.vehicle===e?null:e,wa();break;case"list":B.vehicle===e&&(B.vehicle=null),r.price=wx(r,t),r.chance=t?.4:.8,kn("\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u043E \u0434\u043E \u0432\u0435\u0447\u0435\u0440\u0430");break;case"unlist":delete r.price,zn(),kf(r);break;case"sell":B.vehicle===e&&(B.vehicle=null),It(B,"\u0421\u043A\u0443\u043F\u043A\u0430 \xB7 "+Dt[r.i][0],Rn(B,r)),B.stock=B.stock.filter(a=>a!==r),Mr(B,18),kn("\u041F\u0440\u043E\u0434\u0430\u043D\u043E \xB7 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 "+Pn(Rn(B,r)-r.cost));break;case"biz":c1(e);break;case"invest":{let a=B.business[e],o=Pf(e,a);if(a>=3)return;el(o),It(B,Ni[e][0],-o),B.business[e]++,Mr(B,50),kn(a?"\u0411\u0438\u0437\u043D\u0435\u0441 \u0443\u043B\u0443\u0447\u0448\u0435\u043D":"\u0411\u0438\u0437\u043D\u0435\u0441 \u043E\u0442\u043A\u0440\u044B\u0442");break}case"exitbiz":Pt("\u041F\u0440\u043E\u0434\u0430\u0436\u0430 \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u044F","<p>"+Ni[e][0]+" \xB7 \u0435\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u044B\u0439 \u0434\u043E\u0445\u043E\u0434 \u043F\u0440\u0435\u043A\u0440\u0430\u0442\u0438\u0442\u0441\u044F.</p>"+pt("confirmbiz "+e,"\u041F\u0440\u043E\u0434\u0430\u0442\u044C \u0437\u0430 "+Fe(ya(e,B.business[e])))+ze("close","\u041E\u0442\u043C\u0435\u043D\u0430","secondary"));break;case"confirmbiz":It(B,"\u041F\u0440\u043E\u0434\u0430\u0436\u0430 \xB7 "+Ni[e][0],ya(e,B.business[e])),B.business[e]=0,kn("\u0411\u0438\u0437\u043D\u0435\u0441 \u043F\u0440\u043E\u0434\u0430\u043D");break;case"coin":ir=e,fn(3);break;case"side":Hn=!!e,zn();break;case"part":Gt("#amount").value=Hn?Math.max(0,Math.floor(B.cash*e/100)):e,$h();break;case"trade":{let a=Number(Gt("#amount").value);if(!Hn&&a>100)throw Error("\u041D\u0435\u043B\u044C\u0437\u044F \u043F\u0440\u043E\u0434\u0430\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 100%");hx(B,ir,Hn,Hn?a:B.hold[ir]*(a/100)),kn("\u0421\u0434\u0435\u043B\u043A\u0430 \u0438\u0441\u043F\u043E\u043B\u043D\u0435\u043D\u0430 \xB7 "+Pn(B.log[0][3]));break}case"end":Pt("\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C "+B.day+"?",Ge("\u0416\u0438\u043B\u044C\u0451 \u0438 \u043F\u0438\u0442\u0430\u043D\u0438\u0435","\u2212"+Fe(cs))+Ge("\u042D\u043D\u0435\u0440\u0433\u0438\u044F \u0443\u0442\u0440\u043E\u043C","100 / 100","green")+"<p>\u041E\u0431\u043D\u043E\u0432\u044F\u0442\u0441\u044F \u0446\u0435\u043D\u044B \u0438 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F. \u041F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u044F \u043F\u043E\u0434\u0432\u0435\u0434\u0443\u0442 \u0438\u0442\u043E\u0433\u0438 \u0434\u043D\u044F.</p>"+f1()+pt("sleep","\u0414\u043E \u0443\u0442\u0440\u0430")+ze("close","\u041E\u0441\u0442\u0430\u0442\u044C\u0441\u044F","secondary"));break;case"sleep":{B.place=5,wt=7,br=0,$f=null;let a=u1();B.minute=0;let o=px(B);zn(),Pt("\u0423\u0442\u0440\u043E \xB7 \u0434\u0435\u043D\u044C "+B.day,o.lines.map(([l,c])=>Ge(l,Pn(c),ds(c))).join("")+Ge("\u0411\u0430\u043B\u0430\u043D\u0441 \u0437\u0430 \u0441\u0443\u0442\u043A\u0438",Pn(o.delta),ds(o.delta))+a+"<p>"+Ui(B)[1]+"</p>"+pt("close","\u041D\u0430\u0447\u0430\u0442\u044C \u0434\u0435\u043D\u044C"));break}default:w1(i,e,t)}}document.addEventListener("click",i=>{let e=i.target.closest("[data-a]");if(ti&&e?.dataset.a!=="skip")return;if(!e){if(i.target===Ln&&i.clientX!==0){let s=Ln.getBoundingClientRect();(i.clientX<s.left||i.clientX>s.right||i.clientY<s.top||i.clientY>s.bottom)&&Ln.close()}return}let[t,n,r]=e.dataset.a.split(" ");try{Wh(t,+n,+r)}catch(s){Ln.open?Gt("#warning").textContent=s.message:Wf(s.message)}});document.addEventListener("input",i=>{i.target.id==="amount"&&$h()});document.addEventListener("keydown",i=>{lx()||Ln.open||(i.key==="Escape"?(i.preventDefault(),Ex()):i.code==="KeyE"&&wt===7?fn(3):i.code==="KeyM"&&wt!==11&&i.target.tagName!=="INPUT"&&wa())});var il=[["\u0420\u043E\u043C\u0430","\u041C\u0435\u0445\u0430\u043D\u0438\u043A"],["\u041B\u0435\u0440\u0430","\u0412\u043B\u0430\u0434\u0435\u043B\u0438\u0446\u0430 \u043A\u043E\u0444\u0435\u0439\u043D\u0438"],["\u041D\u0438\u043A\u0438\u0442\u0430","\u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A"],["\u0412\u0438\u043A\u0442\u043E\u0440","\u0414\u0435\u0432\u0435\u043B\u043E\u043F\u0435\u0440"]],Yh=i=>`<span class="face" style="background-position:${i%2*100}% ${Math.floor(i/2)*100}%"></span>`;function Tx(){B.place??=5,B.minute??=0,B.gear??=0,B.story??={chapter:0,trust:[0,0,0,0],active:null,history:[],zone:0}}function hs(){let i=B.story,e=i.chapter,t=i.trust[0]>0;return[[0,"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0442\u0443\u0440\u043D\u0438\u0440","\u0413\u0430\u0440\u0430\u0436\u0438 \u0445\u043E\u0442\u044F\u0442 \u0441\u043D\u0435\u0441\u0442\u0438. \u0423\u0441\u0442\u0440\u043E\u0438\u043C \u0442\u0443\u0440\u043D\u0438\u0440, \u0447\u0442\u043E\u0431\u044B \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u0438. \u041D\u0443\u0436\u043D\u0430 \u0440\u0430\u0431\u043E\u0447\u0430\u044F \u043A\u043E\u043D\u0441\u043E\u043B\u044C. \u0414\u0430\u043C \u0430\u0432\u0430\u043D\u0441, \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u0443 \u0432\u043E\u0440\u043E\u0442 \u0441\u0435\u0440\u0432\u0438\u0441\u0430. \u0415\u0441\u043B\u0438 \u0441\u043E\u0440\u0432\u0451\u0448\u044C, \u0432\u0435\u0440\u043D\u0451\u0448\u044C \u0430\u0432\u0430\u043D\u0441 \u0438 2 000 \u20BD \u0441\u0432\u0435\u0440\u0445\u0443.",2,1,12e3,43500],[1,"\u041F\u043E\u043A\u0430 \u0433\u043E\u0440\u044F\u0447\u043E",(t?"\u0420\u043E\u043C\u0430 \u0434\u0430\u043B \u0442\u0432\u043E\u0439 \u043D\u043E\u043C\u0435\u0440. \u041D\u0430 \u0442\u0443\u0440\u043D\u0438\u0440 \u043F\u0440\u0438\u0448\u043B\u0430 \u0442\u043E\u043B\u043F\u0430!":"\u0423 \u0420\u043E\u043C\u044B \u0441 \u0442\u0443\u0440\u043D\u0438\u0440\u043E\u043C \u043D\u0435 \u0432\u044B\u0448\u043B\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0435\u043C \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u0441\u043E\u0441\u0435\u0434\u0435\u0439 \u043D\u0430 \u043A\u043E\u0444\u0435?")+" \u0417\u0430\u0431\u0435\u0440\u0438 \u043A\u043E\u0440\u043E\u0431\u043A\u0438 \u0443 \u043C\u0435\u043D\u044F \u0432 \u043A\u043E\u0444\u0435\u0439\u043D\u0435 \u0438 \u043E\u0442\u0432\u0435\u0437\u0438 \u0432 \u0433\u0430\u0440\u0430\u0436\u0438 \u0437\u0430 45 \u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u043C\u0438\u043D\u0443\u0442. \u041E\u0442\u0441\u0447\u0451\u0442 \u043F\u043E\u0439\u0434\u0451\u0442 \u0441 \u043C\u043E\u043C\u0435\u043D\u0442\u0430 \u043F\u043E\u0433\u0440\u0443\u0437\u043A\u0438.",-1,1,0,t?9500:6500,2],[2,"\u041F\u0440\u044F\u043C\u0430\u044F \u0442\u0440\u0430\u043D\u0441\u043B\u044F\u0446\u0438\u044F","\u0425\u043E\u0447\u0443 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C, \u043A\u0430\u043A \u0436\u0438\u0432\u0451\u0442 \u0440\u0430\u0439\u043E\u043D. \u041D\u0430\u0439\u0434\u0438 \u0440\u0430\u0431\u043E\u0447\u0443\u044E \u043A\u0430\u043C\u0435\u0440\u0443. \u041E\u043F\u043B\u0430\u0447\u0443 \u0432 SOL \u043F\u043E \u043A\u0443\u0440\u0441\u0443 \u043D\u0430 \u043C\u043E\u043C\u0435\u043D\u0442 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430. \u041A \u0441\u0434\u0430\u0447\u0435 \u043A\u0443\u0440\u0441 \u043C\u043E\u0436\u0435\u0442 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C\u0441\u044F.",3,3,5e3,37600],[3,"\u0426\u0435\u043D\u0430 \u0443\u0447\u0430\u0441\u0442\u043A\u0430","\u0412\u044B\u043A\u0443\u043F\u0430\u044E \u0433\u0430\u0440\u0430\u0436\u0438 \u043F\u043E\u0434 \u043E\u0444\u0438\u0441\u044B. \u041F\u0435\u0440\u0435\u0434\u0430\u0448\u044C \u0434\u043E\u0433\u043E\u0432\u043E\u0440 \u043C\u043E\u0435\u043C\u0443 \u044E\u0440\u0438\u0441\u0442\u0443 \u2014 \u043F\u043E\u043B\u0443\u0447\u0438\u0448\u044C \u0430\u0433\u0435\u043D\u0442\u0441\u043A\u0438\u0435. \u0418\u043B\u0438 \u043E\u0442\u0432\u0435\u0437\u0438 \u0432 \u0441\u0435\u0440\u0432\u0438\u0441 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B \u0434\u043B\u044F \u043A\u043E\u043E\u043F\u0435\u0440\u0430\u0442\u0438\u0432\u0430. \u041D\u0430\u0437\u0430\u0434 \u043F\u0443\u0442\u0438 \u043D\u0435 \u0431\u0443\u0434\u0435\u0442.",-1,4,0,36e3]][e]||[e%3,"\u0421\u0440\u043E\u0447\u043D\u044B\u0439 \u0437\u0430\u043A\u0430\u0437",["\u041F\u0440\u0438\u0432\u0435\u0437\u0438 \u0438\u0441\u043F\u0440\u0430\u0432\u043D\u044B\u0439 \u0441\u043C\u0430\u0440\u0442\u0444\u043E\u043D \u0432 \u0441\u0435\u0440\u0432\u0438\u0441.","\u041D\u0443\u0436\u0435\u043D \u043D\u043E\u0443\u0442\u0431\u0443\u043A \u0434\u043B\u044F \u0431\u0443\u0445\u0433\u0430\u043B\u0442\u0435\u0440\u0438\u0438. \u0412\u0441\u0442\u0440\u0435\u0442\u0438\u043C\u0441\u044F \u0432 \u043A\u0430\u0444\u0435.","\u041A\u0443\u043F\u043B\u044E \u0440\u0430\u0431\u043E\u0447\u0443\u044E \u043A\u0430\u043C\u0435\u0440\u0443 \u0437\u0430 SOL."][e%3],[0,1,3][e%3],[1,2,3][e%3],5e3,Ht([28500,51e3,37e3][e%3]*(1+.025*Math.max(-3,Math.min(6,i.trust[e%3]))))]}var Kh=i=>`<div class="person">${Yh(i)}<div><h3>${il[i][0]}</h3><span>${il[i][1]} \xB7 \u0434\u043E\u0432\u0435\u0440\u0438\u0435 ${B.story.trust[i]}</span></div></div>`;function Ax(){return["<p>\u0421\u0443\u0434\u044C\u0431\u0430 \u0433\u0430\u0440\u0430\u0436\u0435\u0439 \u0435\u0449\u0451 \u043D\u0435 \u0440\u0435\u0448\u0435\u043D\u0430. \u041E\u0442\u043A\u0440\u043E\u0439 \u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u043B\u0438\u044F\u0442\u044C \u043D\u0430 \u0440\u0430\u0439\u043E\u043D.</p>","<p>\u041A\u043E\u043E\u043F\u0435\u0440\u0430\u0442\u0438\u0432 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u043B \u0433\u0430\u0440\u0430\u0436\u0438. \u0420\u0435\u043C\u043E\u043D\u0442 \u043E\u0431\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0435\u0449\u0451 \u043D\u0430 30% \u0434\u0435\u0448\u0435\u0432\u043B\u0435.</p>","<p>\u041D\u0430 \u043C\u0435\u0441\u0442\u0435 \u0433\u0430\u0440\u0430\u0436\u0435\u0439 \u043E\u0442\u043A\u0440\u044B\u043B\u0438 \u043E\u0444\u0438\u0441\u044B. \u0412\u044B\u0440\u0443\u0447\u043A\u0430 \u043A\u043E\u0444\u0435\u0439\u043D\u0438 \u0432\u044B\u0440\u043E\u0441\u043B\u0430 \u043D\u0430 25%.</p>"][B.story.zone]}function Gh(){let i=B.story,e=i.active,[t,n,r,s,a,o,l]=hs(),c=s>=0?Dt[s][0]:"\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430",f=t===2?(e?.sol||(l-o)/tr(B,2)).toFixed(4)+" SOL":Fe(l-o),d=Kh(t)+'<div class="bubble">'+r+"</div>"+Ge("\u0417\u0430\u043A\u0430\u0437",c)+Ge("\u0410\u0432\u0430\u043D\u0441",Fe(o))+Ge("\u041F\u0440\u0438 \u0441\u0434\u0430\u0447\u0435",f)+Ge("\u0421\u0440\u043E\u043A","\u0414\u043E \u043A\u043E\u043D\u0446\u0430 \u0434\u043D\u044F "+(e?e.due:B.day+1)),h=i.trust.slice(0,3).reduce((u,p)=>u+p,0)>=2;e?d+="<p>"+Zh()+"</p>"+pt(nl()?"find":"city",nl()?"\u041D\u0430\u0439\u0442\u0438 \u0442\u043E\u0432\u0430\u0440":"\u0412 \u0433\u043E\u0440\u043E\u0434")+(s>=0?ze("nav 2","\u0418\u0441\u043A\u0430\u0442\u044C \u043D\u0430 \u0440\u044B\u043D\u043A\u0435","secondary"):""):(d+=pt("accept 0",t===3?"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043E\u0444\u0438\u0441\u044B \xB7 +36 000 \u20BD":"\u0412\u0437\u044F\u0442\u044C \u0437\u0430\u043A\u0430\u0437"),t===3?d+=ze("accept 1",h?"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0433\u0430\u0440\u0430\u0436\u0438 \xB7 +15 000 \u20BD":"\u041D\u0443\u0436\u043D\u043E \u0441\u0443\u043C\u043C\u0430\u0440\u043D\u043E\u0435 \u0434\u043E\u0432\u0435\u0440\u0438\u0435 2","secondary",!h):d+=ze("decline","\u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F \u043E\u0442 \u0437\u0430\u043A\u0430\u0437\u0430","link")),Pt(n,d+ze("contacts","\u0421\u0432\u043E\u0439 \u043A\u0440\u0443\u0433 \xB7 \u0441\u0432\u044F\u0437\u0438 \u0438 \u0440\u0435\u0448\u0435\u043D\u0438\u044F","secondary"))}function Zh(){let i=B.story.active;return i?(i.item>=0?"\u0418\u0441\u043F\u0440\u0430\u0432\u043D\u044B\u0439 \u0442\u043E\u0432\u0430\u0440 \xB7 "+Dt[i.item][0]+" \xB7 ":"")+(i.pickup!=null?"\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u0433\u0440\u0443\u0437 \xB7 ":"\u0414\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \xB7 ")+rr[i.pickup??i.dest][0]:"\u0422\u0435\u043B\u0435\u0444\u043E\u043D \xB7 "+hs()[1]}function f1(){let i=B.story.active;return i?'<p class="gold">'+Zh()+" \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u0434\u043D\u044F "+i.due+(i.due<=B.day?"! \u041F\u0440\u0438 \u0441\u0440\u044B\u0432\u0435 \u0441\u043F\u0438\u0448\u0435\u0442\u0441\u044F "+Fe(i.pre+2e3):"")+"</p>":""}function Xf(i){let e=B.story,t=e.active,[n,r]=hs();e.trust[n]=Math.max(-3,Math.min(6,e.trust[n]+(i?1:-1))),i?(t.sol?(B.hold[2]+=t.sol,It(B,"\u041E\u043F\u043B\u0430\u0442\u0430 \u0432 SOL")):It(B,r,t.pay),Mr(B,75),e.chapter===3&&(e.zone=t.dest===1?1:2)):t&&It(B,"\u0421\u0440\u044B\u0432 \xB7 "+r,-t.pre-2e3),e.history.unshift(r+" \xB7 "+(i?n===3?e.zone===1?"\u043A\u043E\u043E\u043F\u0435\u0440\u0430\u0442\u0438\u0432":"\u043E\u0444\u0438\u0441\u044B":"\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E":"\u043E\u0442\u043A\u0430\u0437")),e.active=null,e.chapter++,Aa=null,Xh()}function u1(){return B.story.active?.due<=B.day?(Xf(!1),'<p class="red">\u0417\u0430\u043A\u0430\u0437 \u0441\u043E\u0440\u0432\u0430\u043D. \u0410\u0432\u0430\u043D\u0441 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0451\u043D \u0441\u043E \u0448\u0442\u0440\u0430\u0444\u043E\u043C.</p>'):""}function Jh(i){Aa=null,fn(i===1?10:0);let e=B.story.active;if(e&&i===(e.pickup??e.dest)){if(e.pickup!=null){e.pickup=null,e.started=jh(),e.timer=45,Xh(),wa(1),Wf("\u041A\u043E\u0440\u043E\u0431\u043A\u0438 \u0432 \u043C\u0430\u0448\u0438\u043D\u0435. \u0414\u043E \u0441\u0434\u0430\u0447\u0438 45 \u043C\u0438\u043D\u0443\u0442");return}let n;if(e.item>=0){if(n=B.stock.find(a=>a.i===e.item&&!a.bad&&!a.price),!n){Pt("\u041D\u0443\u0436\u0435\u043D \u0442\u043E\u0432\u0430\u0440","<p>\u0412\u043E\u0437\u044C\u043C\u0438 \u0441 \u0441\u043E\u0431\u043E\u0439 \u0438\u0441\u043F\u0440\u0430\u0432\u043D\u044B\u0439 \u0442\u043E\u0432\u0430\u0440 \u0431\u0435\u0437 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u043E \u043F\u0440\u043E\u0434\u0430\u0436\u0435 \xB7 "+Dt[e.item][0]+".</p>"+pt("nav 2","\u041D\u0430 \u0440\u044B\u043D\u043E\u043A")+ze("stock","\u041C\u043E\u0438 \u0442\u043E\u0432\u0430\u0440\u044B","secondary"));return}B.stock=B.stock.filter(a=>a!==n)}let r=hs()[0],s=e.sol?e.sol.toFixed(4)+" SOL":Fe(e.pay);Xf(!0),fn(i===1?10:0),Pt("\u0417\u0430\u043A\u0430\u0437 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D",Kh(r)+Ge("\u041E\u043F\u043B\u0430\u0442\u0430","+"+s,"green")+Ge("\u041E\u043F\u044B\u0442","+75 XP","gold")+pt("messages","\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435")+ze("close","\u0417\u0430\u043A\u0440\u044B\u0442\u044C","secondary"));return}fn([2,10,4,3,4,7,1][i])}function gx(i,e){let t=B.story;switch(i){case"phone":fn(8);break;case"messages":Gh();break;case"stock":fn(2,2);break;case"contacts":Pt("\u0421\u0432\u043E\u0439 \u043A\u0440\u0443\u0433",il.map((n,r)=>Kh(r)).join("")+Ax()+t.history.slice(0,8).map(n=>"<p>"+n+"</p>").join("")+pt("messages","\u041A \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0435"));break;case"decline":Pt("\u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F?","<p>\u041A\u043E\u043D\u0442\u0430\u043A\u0442 \u043F\u043E\u0442\u0435\u0440\u044F\u0435\u0442 \u0435\u0434\u0438\u043D\u0438\u0446\u0443 \u0434\u043E\u0432\u0435\u0440\u0438\u044F. \u041F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0437\u0430\u043A\u0430\u0437.</p>"+pt("skip","\u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F")+ze("messages","\u041D\u0430\u0437\u0430\u0434","secondary"));break;case"skip":Xf(!1),zn(),Gh();break;case"accept":{let[n,r,,s,a,o,l,c]=hs();if(t.active)return;Aa=null,t.active={item:s,dest:e?1:a,pre:o,pay:e?15e3:l-o,due:B.day+1,pickup:c,sol:n===2?(l-o)/tr(B,2):0},It(B,"\u0410\u0432\u0430\u043D\u0441 \xB7 "+r,o),zn(),Gh();break}}}var $f=null,Aa=null,ti=null,zf=24,rr=[["\u0420\u044B\u043D\u043E\u043A",21,36,ba,"\u0422\u0435\u0445\u043D\u0438\u043A\u0430 \u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438"],["\u0413\u0430\u0440\u0430\u0436\u0438",72,27,Bf,"\u0420\u0435\u043C\u043E\u043D\u0442 \u0438 \u0432\u044B\u0434\u0430\u0447\u0430 \u0437\u0430\u043A\u0430\u0437\u043E\u0432"],["\u041A\u043E\u0444\u0435\u0439\u043D\u044F",44,49,Th,"\u0417\u0430\u043A\u0430\u0437\u044B \u041B\u0435\u0440\u044B \u0438 \u0431\u0438\u0437\u043D\u0435\u0441"],["\u0411\u0438\u0440\u0436\u0430",44,17,Ma,"\u041A\u0440\u0438\u043F\u0442\u043E\u0432\u0430\u043B\u044E\u0442\u044B"],["\u041E\u0444\u0438\u0441\u044B",77,65,Wo,"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0431\u0438\u0437\u043D\u0435\u0441\u043E\u043C"],["\u0414\u043E\u043C",18,73,nr,"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u0438 \u043E\u0442\u0434\u044B\u0445"],["\u0421\u043A\u043B\u0430\u0434",49,80,kh,"\u041F\u043E\u0434\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u0438 \u043E\u043F\u044B\u0442"]],jh=()=>B.day*1440+B.hour*60+B.minute,tl=()=>B.story.active?.pickup??B.story.active?.dest,nl=()=>B.story.active?.item>=0&&!B.stock.some(i=>i.i===B.story.active.item&&!i.bad&&!i.price),Ta=()=>B.stock.find(i=>i.id===B.vehicle),Tt=(i,e,t,n="")=>ze(i,yt(e,21)+"<span>"+t+"</span>",n).replace("<button ",'<button aria-label="'+_x(String(t))+'" '),d1='<span class="wordmark">\u0414\u0415\u041B\u0415\u0426<svg viewBox="0 0 42 32"><path d="M1 30V19h10v11zm14 0V10h10v20zm14 0V1h10v29z" fill="#ffbf1b"/></svg></span>',h1=()=>`<div class="status glass">${Tt("nav 5",jo,Fe(B.cash))}${Tt("energy",Qo,B.energy)}${Tt("clock",B.hour>=19?Yo:Fh,"\u0414\u0435\u043D\u044C "+B.day+"\u3000"+Vf(B.hour))}</div>`;function p1(){let i=B.story.active,[e,t,n,r,s,a,o]=hs(),l=B.stock.some(f=>f.i===i?.item),c=i?nl()?(l?"\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0442\u043E\u0432\u0430\u0440 \xB7 ":"\u041D\u0443\u0436\u0435\u043D \u0442\u043E\u0432\u0430\u0440 \xB7 ")+Dt[i.item][0]:Zh().replace("\u0418\u0441\u043F\u0440\u0430\u0432\u043D\u044B\u0439 \u0442\u043E\u0432\u0430\u0440 \xB7 ",""):["\u0420\u043E\u043C\u0435 \u043D\u0443\u0436\u043D\u0430 \u043A\u043E\u043D\u0441\u043E\u043B\u044C \u0434\u043B\u044F \u0442\u0443\u0440\u043D\u0438\u0440\u0430","\u0414\u043E\u0441\u0442\u0430\u0432\u044C \u043A\u043E\u0440\u043E\u0431\u043A\u0438 \u0438\u0437 \u043A\u043E\u0444\u0435\u0439\u043D\u0438","\u041D\u0430\u0439\u0434\u0438 \u043A\u0430\u043C\u0435\u0440\u0443 \u0434\u043B\u044F \u0441\u0442\u0440\u0438\u043C\u0430","\u0420\u0435\u0448\u0438 \u0441\u0443\u0434\u044C\u0431\u0443 \u0433\u0430\u0440\u0430\u0436\u0435\u0439"][B.story.chapter]||"\u0417\u0430\u043A\u0430\u0437 \xB7 "+Dt[r][0];return`<aside class="mission glass"><button data-a="messages" class="who">${Yh(e)}<div><small>${il[e].join(" \u2022 ")}</small><h2>${t}</h2></div></button><div class="taskline">${c}</div><div class="line"><strong class="green">+${i?.sol?i.sol.toFixed(3)+" SOL":Fe(i?i.pay:o-a)}</strong>${pt(i?nl()?"find":"city":"messages",i?nl()?l?"\u041A \u0442\u043E\u0432\u0430\u0440\u0443":"\u0420\u044B\u043D\u043E\u043A":yt($o,18)+"\u041C\u0430\u0440\u0448\u0440\u0443\u0442":"\u041A \u0437\u0430\u043A\u0430\u0437\u0443")}</div></aside>`}var m1=()=>`<div class="launcher">${Tt("city",Ko,"\u0412 \u0433\u043E\u0440\u043E\u0434","cta")}${Tt("drive",Lf,"\u0417\u0430 \u0440\u0443\u043B\u044C","glass")}${Tt("walk",Df,"\u0413\u0443\u043B\u044F\u0442\u044C","glass")}${ze("phone",yt(Ff,22)+" \u0422\u0435\u043B\u0435\u0444\u043E\u043D"+(B.story.active?"":'<span class="badge">1</span>'),"glass")}</div>`;function g1(){return`<div class="apartment">
 ${Tt("nav 3",Ph,"\u0417\u0430 \u043D\u043E\u0443\u0442\u0431\u0443\u043A","spot laptop glass")}
 ${Tt("wardrobe",Dh,"\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431","spot clothes glass")}
 ${Tt("end",Yo,"\u041E\u0442\u0434\u043E\u0445\u043D\u0443\u0442\u044C","spot couch glass")}
 </div><div class="rent glass">${yt(nr)} \u0416\u0438\u043B\u044C\u0451 \u0438 \u0435\u0434\u0430 \xB7 ${Fe(cs)} \u0432 \u0434\u0435\u043D\u044C</div>`}function x1(){let[i,e]=hs(),t=[["\u0411\u0430\u043D\u043A",Eh,"nav 5","#ffbd27"],["\u041C\u0430\u0440\u043A\u0435\u0442",ba,"nav 2","#b66ceb"],["\u0411\u0438\u0440\u0436\u0430",Oh,"nav 3","#2ad279"],["\u0427\u0430\u0442\u044B",Nf,"messages","#278aff"],["\u041A\u0430\u0440\u0442\u0430",$o,"city","#3bc48c"],["\u0411\u0438\u0437\u043D\u0435\u0441",Sa,"nav 4","#c77e3b"],["\u0413\u0430\u0440\u0430\u0436",Lf,"stock","#7494be"],["\u041D\u043E\u0432\u043E\u0441\u0442\u0438",Lh,"news","#b3beda"],["\u0421\u0432\u044F\u0437\u0438",Bh,"contacts","#9e5bec"]];return`<div class="handset"><div class="osbar">${Vf(B.hour)}<i></i>${yt(Nh,16)} ${yt(bh,19)}</div>
 <button class="phonecash" data-a="nav 5">${yt(jo,33)}<div>\u0411\u0430\u043B\u0430\u043D\u0441<strong>${Fe(B.cash)}</strong></div></button>
 <div class="apps">${t.map(([n,r,s,a])=>ze(s,`<i style="--app:${a}">${yt(r,33)}</i>${n}`)).join("")}</div>
 ${ze("messages",Yh(i)+"<div><b>"+il[i][0]+"</b><br>"+e+"</div>"+yt(wh,17),"notification")}
 ${ze("close","<span></span>","gesture")}</div>${ze("close","Esc\u3000\u0423\u0431\u0440\u0430\u0442\u044C","dismiss glass")}`}function _1(){let i=B.lots.find(o=>o?.id===$f);if(!i)return"";let{i:e,cost:t,checked:n,bad:r,id:s,offer:a}=i;return`<div class="carScene car${e}"></div><div class="inspection">
 ${Tt("info 0",If,n?r?Dt[e][2]:"\u041C\u043E\u0442\u043E\u0440 \u0438\u0441\u043F\u0440\u0430\u0432\u0435\u043D":"\u041F\u043E\u0434 \u043A\u0430\u043F\u043E\u0442\u043E\u043C","spot engine glass")}
 ${Tt("info 1",Uf,i.body?i.risk===2?"\u041A\u0440\u044B\u043B\u043E \u043F\u0435\u0440\u0435\u043A\u0440\u0430\u0448\u0435\u043D\u043E":"\u041A\u0443\u0437\u043E\u0432 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D":"\u041E\u0441\u043C\u043E\u0442\u0440 \u043A\u0443\u0437\u043E\u0432\u0430","spot fender glass")}</div>
 <div class="dealbox glass"><small>${Dt[e][0]} \xB7 \u0426\u0435\u043D\u0430 \u043F\u0440\u043E\u0434\u0430\u0432\u0446\u0430</small><h1>${Fe(t)}</h1>
 <div class="quote">${a===null?"\xAB\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438, \u043F\u043E\u0442\u043E\u043C \u043E\u0431\u0441\u0443\u0434\u0438\u043C \u0446\u0435\u043D\u0443.\xBB":a?"\xAB\u041B\u0430\u0434\u043D\u043E, \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u043B\u0438\u0441\u044C!\xBB":"\xAB\u0414\u0435\u0448\u0435\u0432\u043B\u0435 \u043D\u0435 \u043E\u0442\u0434\u0430\u043C.\xBB"}</div>
 ${Ge("\u0420\u044B\u043D\u043E\u043A",Fe(us(B,e)))}${n?Ge("\u0421\u043A\u0443\u043F\u043A\u0430",Fe(Rn(B,i))):""}
 <div class="line">${a===null?pt("haggle "+s,"\u0422\u043E\u0440\u0433\u043E\u0432\u0430\u0442\u044C\u0441\u044F"):""}${ze("purchase "+s,"\u041A\u0443\u043F\u0438\u0442\u044C",a===null?"secondary":"cta")}</div>
 ${ze("close","\u0423\u0439\u0442\u0438","link")}</div>
 ${Tt(n?"info 0":"check "+s,Uf,n?"\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043E\u0441\u043C\u043E\u0442\u0440\u0430":"\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430 \xB7 2 500 \u20BD","diagnostic glass")}`}function zn(){let i=B.story.active;i?.started&&jh()-i.started>45&&(Xf(!1),Wf("\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043F\u0440\u043E\u0441\u0440\u043E\u0447\u0435\u043D\u0430. \u0417\u0430\u043A\u0430\u0437 \u0441\u043E\u0440\u0432\u0430\u043D"));let e=["yard","work","store","exchange","business","assets","gps","room","telephone","deal","garage","journey"][wt];Gt("#game").dataset.screen=e;let t=wt>=1&&wt<=5,n=t?"\u041C\u043E\u0441\u043A\u0432\u0430, \u0427\u0435\u0440\u0442\u0430\u043D\u043E\u0432\u043E":{6:"\u041A\u0430\u0440\u0442\u0430 \u0440\u0430\u0439\u043E\u043D\u0430",7:"\u041C\u043E\u044F \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430",9:"\u041E\u0441\u043C\u043E\u0442\u0440 \u0430\u0432\u0442\u043E",10:"\u0413\u0430\u0440\u0430\u0436\u0438",11:"\u0427\u0435\u0440\u0442\u0430\u043D\u043E\u0432\u043E"}[wt]||"\u041C\u043E\u0441\u043A\u0432\u0430, "+(B.place===5?"\u0427\u0435\u0440\u0442\u0430\u043D\u043E\u0432\u043E":rr[B.place][0]);Gt("#top").innerHTML=`<div class="identity">${ze("nav 0",d1)}${Tt("city",$o,n,"loc")}</div>${wt!==8?h1():""}${wt===0?ze("settings",yt(Ih,22),"square glass"):wt!==11?yx:""}`,Gt("#world").style.setProperty("--night",B.hour>=19?".35":"0");let r=Gt("#home"),s=Gt("#panel");r.hidden=t,s.hidden=!t,r.innerHTML=t?"":wt===6?v1():wt===7?g1():wt===8?x1():wt===9?_1():wt===11?M1():p1()+m1(),s.innerHTML=t?`<div class="content"><div class="pagehead"><h1>${["","\u0420\u0430\u0431\u043E\u0442\u0430","\u041F\u0435\u0440\u0435\u043A\u0443\u043F","\u041A\u0440\u0438\u043F\u0442\u043E\u0431\u0438\u0440\u0436\u0430","\u0411\u0438\u0437\u043D\u0435\u0441","\u041C\u043E\u0438 \u0430\u043A\u0442\u0438\u0432\u044B"][wt]}</h1>${wt===3?ze("ledger",yt(Zo)+" \u0418\u0441\u0442\u043E\u0440\u0438\u044F"):""}</div>${[null,s1,a1,A1,o1,l1][wt]()}</div>`:"";let a=Gt("#dock");a.hidden=[6,8,9,11].includes(wt),a.innerHTML=t?`<nav>${i1.map((o,l)=>Tt("nav "+l,[nr,Sa,ba,Ma,Wo,jo][l],o,l===wt?"active":"")).join("")}${Tt("end",Yo,"\u0421\u043F\u0430\u0442\u044C")}</nav>`:`<div class="shortcut glass">${wt===7?Tt("nav 0",nr,"\u0412\u043E \u0434\u0432\u043E\u0440")+Tt("city",Rh,"\u041A\u0430\u0440\u0442\u0430")+Tt("phone",Ff,"\u0422\u0435\u043B\u0435\u0444\u043E\u043D"):wt===10?Tt("stock",Bf,"\u0420\u0435\u043C\u043E\u043D\u0442")+Tt("nav 0",nr,"\u0412\u043E \u0434\u0432\u043E\u0440")+Tt("messages",Nf,"\u0417\u0430\u043A\u0430\u0437\u044B"):Tt("nav 2",ba,"\u0420\u044B\u043D\u043E\u043A")+Tt("nav 3",Ma,"\u0411\u0438\u0440\u0436\u0430")+Tt("nav 4",Sa,"\u0411\u0438\u0437\u043D\u0435\u0441")}</div>`,wt===0&&r.insertAdjacentHTML("beforeend",`<div class="rail">${Tt(B.place===5?"nav 7":"route 5",nr,"\u0414\u043E\u043C","glass")+Tt("nav 1",Sa,"\u0420\u0430\u0431\u043E\u0442\u0430","glass")+Tt("goal",Of,"\u0426\u0435\u043B\u0438","glass")+Tt("inspect",Jo,"\u041C\u0430\u043A\u0441","glass")}</div>`),wt===3&&$h(),Xh()}function Ex(){if(wt===11){Gf();return}if(wt===9){fn(2,1);return}fn(0)}function v1(){let i=rr[B.place],e=Aa??tl()??(B.place===5?0:5),[t,n,r,s,a]=rr[e],{minutes:o,km:l,price:c,walk:f}=Hf(e),d=Yf(B.place,e).path,h=B.story.active?.started?45-jh()+B.story.active.started:null;return`<div class="mapArea">
 <svg class="routePath" viewBox="0 0 620 349" preserveAspectRatio="none">${e!==B.place?`<path d="${d}" stroke="#161923" stroke-width="10"/><path d="${d}" stroke="#ffca30" stroke-width="5"/>`:""}</svg>
 ${rr.map(([u,p,v,m],x)=>`<button data-a="route ${x}" style="left:${ei[x][0]*100/620}%;top:${ei[x][1]*100/349}%" class="pin ${e===x?"chosen":""} ${tl()===x?"objectivePin":""}"><i>${yt(m,22)}</i><b>${u}</b>${B.place===x?"<small>\u0412\u044B \u0437\u0434\u0435\u0441\u044C</small>":""}</button>`).join("")}</div>
 <div class="routecard glass">
 <small>${e===tl()?"\u0426\u0415\u041B\u042C \u0417\u0410\u041A\u0410\u0417\u0410":"\u041C\u041E\u0421\u041A\u0412\u0410 \u2022 \u0427\u0415\u0420\u0422\u0410\u041D\u041E\u0412\u041E"}</small><h2>${t}</h2><p>${a}</p>
 ${h!=null?'<b class="gold">\u0414\u043E \u0441\u0434\u0430\u0447\u0438 \xB7 '+h+" \u043C\u0438\u043D</b>":""}
 ${e!==B.place?Ge(f?"\u041F\u0435\u0448\u043A\u043E\u043C":Ta()?Dt[Ta().i][0]:"\u0421\u0435\u0440\u0435\u0431\u0440\u0438\u0441\u0442\u043E\u0435 \u043A\u0443\u043F\u0435",l.toFixed(1)+" \u043A\u043C")+Ge("\u0412\u0440\u0435\u043C\u044F \u0432 \u043F\u0443\u0442\u0438",o+" \u043C\u0438\u043D")+Ge("\u0422\u043E\u043F\u043B\u0438\u0432\u043E",Fe(c)):""}
 <div class="travelChoices">${pt("travel "+e,yt(Ko,19)+(B.place===e?"\u041E\u0442\u043A\u0440\u044B\u0442\u044C":f?"\u041F\u0435\u0440\u0435\u0439\u0442\u0438":"\u041F\u043E\u0435\u0445\u0430\u0442\u044C"))}
 ${e===B.place?"":ze("drive "+e,"\u0417\u0430 \u0440\u0443\u043B\u044C","secondary")+ze("walk "+e,yt(Df,18)+"<span>\u041F\u0435\u0448\u043A\u043E\u043C<em>"+Math.ceil(l*10)+" \u043C\u0438\u043D</em></span>","secondary")}</div>
 </div>`}var ei=[[52,129],[379,101],[267,197],[281,73],[389,183],[92,270],[241,296],[140,177],[195,201],[252,231],[242,135],[288,125],[379,137],[290,192],[350,182],[262,248],[321,300],[186,78],[240,56],[186,274],[288,153],[362,102],[305,67]],y1=[[0,7],[0,17],[17,18],[18,3],[3,22],[22,11],[11,10],[11,21],[21,1],[1,12],[12,4],[12,20],[20,11],[20,13],[13,2],[13,14],[14,4],[2,9],[9,15],[15,6],[9,8],[8,7],[7,5],[5,19],[19,6],[15,16],[8,10],[7,17]];function Yf(i,e){let t=ei.map(()=>1/0),n=[],r=new Set;t[i]=0;for(let a=0;a<ei.length;a++){let o=-1;for(let l=0;l<ei.length;l++)!r.has(l)&&(o<0||t[l]<t[o])&&(o=l);if(o===e)break;r.add(o);for(let[l,c]of y1){let f=l===o?c:c===o?l:null;if(f==null)continue;let d=t[o]+Math.hypot(ei[o][0]-ei[f][0],ei[o][1]-ei[f][1]);d<t[f]&&(n[f]=o,t[f]=d)}}let s=[e];for(;s[0]!==i;)s.unshift(n[s[0]]);return{path:"M"+s.map(a=>ei[a].join(" ")).join(" L"),km:t[e]*.017}}function S1(i){let e=(i.body&&i.risk===2?.2:0)+(i.bad&&i.checked?.22:0),t=[.04,.09,.16];Pt("\u0422\u043E\u0440\u0433 \u0441 \u043F\u0440\u043E\u0434\u0430\u0432\u0446\u043E\u043C",Ge("\u0417\u0430\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u0442",Fe(i.cost))+Ge("\u0426\u0435\u043D\u0430 \u043D\u0430 \u0440\u044B\u043D\u043A\u0435",Fe(us(B,i.i)))+"<p>\u041F\u0440\u043E\u0434\u0430\u0432\u0435\u0446 \u0432\u044B\u0441\u043B\u0443\u0448\u0430\u0435\u0442 \u043E\u0434\u043D\u043E \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435. \u041D\u0430\u0439\u0434\u0435\u043D\u043D\u044B\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043F\u043E\u0432\u044B\u0448\u0430\u044E\u0442 \u0448\u0430\u043D\u0441\u044B \u043D\u0430 \u0441\u043A\u0438\u0434\u043A\u0443.</p>"+t.map((n,r)=>{let s=Math.min(.99,[.78,.41,.13][r]+e+Math.min(er(B)*.02,.15));return ze("offer "+i.id+" "+r,Fe(i.cost*(1-n))+" \xB7 \u0448\u0430\u043D\u0441 "+Ht(100*s)+"%","secondary")}).join(""))}function Hf(i){let{km:e}=Yf(B.place,i),t=Ht(e*[0,0,0,0,9,13,14,20][Ta()?.i]||e*12),n=B.cash<t&&i!==B.place;return{km:e,minutes:Math.ceil(e*(n?10:[0,0,0,0,2.7,2.1,1.8,2.2][Ta()?.i]||2.4)),price:n?0:t,walk:n}}function wa(i){Aa=i??tl()??(B.place===5?0:5),fn(6)}function M1(){return`<canvas id="film"></canvas><div class="radar"><svg viewBox="0 0 620 349" preserveAspectRatio="none"><path id="trace" d="${Yf(B.place,ti.n).path}" fill="none" stroke="#ffca30" stroke-width="12" stroke-linejoin="round"/><circle cx="${ei[ti.n][0]}" cy="${ei[ti.n][1]}" r="14" fill="#ffca30"/><circle id="now" r="15" fill="white" stroke="#151820" stroke-width="5"/></svg></div><div class="routeLabel glass">${yt(Ko,28)}<div><strong id="remaining"></strong><br>${rr[ti.n][0]}</div></div>
 <div class="dial"><b id="kph">0</b>\u043A\u043C/\u0447</div>
 <div class="travelFoot">${ze("skip",yt(Uh,17)+" \u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","glass")}<div class="journeybar"><div></div></div></div>`}function b1(i){if(B.place===i){Jh(i);return}let{minutes:e,km:t,price:n,walk:r}=Hf(i),s=B.minute+e;if(B.hour*60+s>1320){Pt("\u041F\u043E\u0437\u0434\u043D\u0438\u0439 \u0432\u044B\u0435\u0437\u0434","<p>\u0414\u043E 22:00 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u0442 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043D\u0430 \u043F\u043E\u0435\u0437\u0434\u043A\u0443. \u0423\u0442\u0440\u043E\u043C \u043D\u0430\u0447\u043D\u0451\u0448\u044C \u0434\u0435\u043D\u044C \u0434\u043E\u043C\u0430.</p>"+pt("end","\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C"));return}if(ti={n:i,minutes:e,km:t,price:n,walk:r},r||matchMedia("(prefers-reduced-motion: reduce)").matches){Gf();return}fn(11),ti.stop=rx(Gt("#film"),(a,o)=>{let l=Gt("#trace"),c=l.getPointAtLength(a*l.getTotalLength());Gt("#now").setAttribute("cx",c.x),Gt("#now").setAttribute("cy",c.y),Gt("#remaining").textContent=Ht(t*1e3*(1-a))+" \u043C",Gt("#kph").textContent=String(o).padStart(3,"0"),Gt(".journeybar div").style.width=a*100+"%"},Gf,Ta()?.i)}function Gf(){if(!ti)return;let{n:i,minutes:e,price:t,walk:n}=ti;ti.stop?.(),ti=null;let r=B.minute+e;B.minute=r%60,gi(B,Math.floor(r/60),0),B.place=i,It(B,(n?"\u041F\u0435\u0448\u043A\u043E\u043C":"\u041F\u043E\u0435\u0437\u0434\u043A\u0430")+" \xB7 "+rr[i][0],-t),Jh(i)}function w1(i,e,t){switch(i){case"find":B.stock.some(n=>n.i===B.story.active.item)?fn(2,2):fn(2);break;case"inspect":case"walk":case"drive":{Ln.close();let n=Number.isInteger(e)?e:tl();cx({drive:i==="drive",preview:i==="inspect",target:n,day:B.day,hour:B.hour,zone:B.story.zone,vehicle:Ta()?.i,place:B.place,map:()=>wa(n),arrive:(r,s)=>{if(B.place!==r&&s&&!Hf(r).walk){let{minutes:a,price:o}=Hf(r),l=B.minute+a;if(B.hour*60+l>1320){Pt("\u041F\u043E\u0437\u0434\u043D\u0438\u0439 \u0432\u044B\u0435\u0437\u0434","<p>\u0414\u043E 22:00 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u0442 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043D\u0430 \u043F\u043E\u0435\u0437\u0434\u043A\u0443.</p>"+pt("end","\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C"));return}B.minute=l%60,gi(B,Math.floor(l/60),0),It(B,"\u0417\u0430 \u0440\u0443\u043B\u0451\u043C \xB7 "+rr[r][0],-o)}else if(B.place!==r){let a=Math.ceil(Yf(B.place,r).km*10),o=B.minute+a;if(B.hour*60+o>1320){Pt("\u041F\u043E\u0437\u0434\u043D\u044F\u044F \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0430","<p>\u0414\u043E 22:00 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u0442 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0434\u043E\u0439\u0442\u0438 \u0434\u043E \u0446\u0435\u043B\u0438.</p>"+pt("end","\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0434\u0435\u043D\u044C"));return}B.minute=o%60,gi(B,Math.floor(o/60),0),It(B,"\u041F\u0435\u0448\u043A\u043E\u043C \xB7 "+rr[r][0],0)}B.place=r,Jh(r)}});break}case"city":wa();break;case"route":wa(e);break;case"skip":ti?Gf():gx("skip",e);break;case"travel":b1(e);break;case"wardrobe":Pt("\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431",pt("inspect","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430")+[[0,"\u0427\u0451\u0440\u043D\u0430\u044F \u0444\u0443\u0442\u0431\u043E\u043B\u043A\u0430","\u041F\u043E\u0432\u0441\u0435\u0434\u043D\u0435\u0432\u043D\u0430\u044F \u043E\u0434\u0435\u0436\u0434\u0430"],[1,"\u0420\u0430\u0431\u043E\u0447\u0438\u0435 \u043A\u0440\u043E\u0441\u0441\u043E\u0432\u043A\u0438","+5% \u0437\u0430 \u0441\u043C\u0435\u043D\u0443"],[2,"\u041F\u0435\u0440\u0447\u0430\u0442\u043A\u0438 \u043C\u0430\u0441\u0442\u0435\u0440\u0430","\u221210% \u043A \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u0440\u0435\u043C\u043E\u043D\u0442\u0430"]].map(([n,r,s])=>ze("wear "+n,(n===B.gear?"\u2713 ":"")+r+" \xB7 "+s,"secondary")).join(""));break;case"wear":B.gear=e,kn("\u042D\u043A\u0438\u043F\u0438\u0440\u043E\u0432\u043A\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u0430");break;case"info":{let n=B.lots.find(r=>r?.id===$f);e?(n.body=!0,zn(),Pt("\u041A\u0443\u0437\u043E\u0432","<p>"+(n.risk===2?"\u041D\u0430 \u043A\u0440\u044B\u043B\u0435 \u0441\u043B\u0435\u0434\u044B \u043F\u0435\u0440\u0435\u043A\u0440\u0430\u0441\u043A\u0438. \u0415\u0441\u0442\u044C \u043F\u043E\u0432\u043E\u0434 \u0434\u043B\u044F \u0442\u043E\u0440\u0433\u0430.":"\u0422\u043E\u043B\u0449\u0438\u043D\u0430 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F \u0440\u043E\u0432\u043D\u0430\u044F. \u0421\u043B\u0435\u0434\u043E\u0432 \u0440\u0435\u043C\u043E\u043D\u0442\u0430 \u043D\u0435\u0442.")+"</p>"+pt("close","\u041F\u043E\u043D\u044F\u0442\u043D\u043E"))):Pt("\u041F\u043E\u0434 \u043A\u0430\u043F\u043E\u0442\u043E\u043C",n.checked?Ge("\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435",rl(n))+(n.bad?Ge("\u0420\u0435\u043C\u043E\u043D\u0442",Fe(Go(B,n))):"")+pt("close","\u041F\u043E\u043D\u044F\u0442\u043D\u043E"):"<p>\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430 \u0437\u0430\u043D\u0438\u043C\u0430\u0435\u0442 \u043E\u0434\u0438\u043D \u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u0447\u0430\u0441. \u041C\u0430\u0441\u0442\u0435\u0440 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442 \u0430\u0433\u0440\u0435\u0433\u0430\u0442\u044B \u0438 \u043D\u0430\u0437\u043E\u0432\u0451\u0442 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0440\u0435\u043C\u043E\u043D\u0442\u0430.</p>"+pt("check "+n.id,"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0437\u0430 2 500 \u20BD"));break}case"range":zf=e,zn();break;default:gx(i,e)}}function T1(i){let e=B.prices[i].slice(-zf-1),t=Math.min(...e),n=Math.max(...e),r=630/(e.length-1),s=a=>155-135*(a-t)/(n-t||1);return`<svg class="candles" preserveAspectRatio="none" viewBox="0 0 640 200">${e.slice(1).map((a,o)=>{let l=s(a),c=s(e[o]),f=a>=e[o],d=5+r*(o+.5),h=Math.abs(l-c);return`<g fill="${f?"#50e5ac":"#ff716c"}"><rect x="${d-1}" y="${Math.min(l,c)-5}" width="2" height="${h+10}"/><rect x="${d-r*.31}" y="${Math.min(l,c)}" width="${r*.62}" height="${Math.max(h,2)}"/><rect opacity=".33" x="${d-r*.36}" y="${195-h*.25-6}" height="${h*.25+6}" width="${r*.72}"/></g>`}).join("")}<path stroke="#59e5ac" stroke-dasharray="4 5" d="M0 ${s(e.at(-1))}H640"/></svg>`}function A1(){let i=ir,e=Ni.map(([,n,r,s],a)=>Ht(fs(B.business[a])*(Ui(B)[4]*r*(B.story.zone===2&&a===1?1.25:1)-s))),t=100*(tr(B,i)/B.prices[i].at(-zf-1)-1);return`<div class="exchange terminal"><div class="box">
 <div class="tabs">${mi.map(([n],r)=>ze("coin "+r,Sx(r)+n,r===i?"selected":"")).join("")}</div>
 <div class="line"><h2>${Fe(tr(B,i))}</h2><b class="${ds(t)}">${t>0?"+":""}${t.toFixed(2)}%</b>
 <div class="parts">${[6,12,24].map(n=>ze("range "+n,n+"\u0447",n===zf?"gold":"")).join("")}</div></div>
 <div class="graph">${T1(i)}</div>
 <div class="line">${ze("wait",yt(Xo,17)+" \u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0447\u0430\u0441","stepTime")}<small>\u041A\u043E\u043C\u0438\u0441\u0441\u0438\u044F 0,3%</small></div>
 <div class="line order">${ze("side 1","\u041A\u0443\u043F\u0438\u0442\u044C",Hn?"gold":"muted")}${ze("side 0","\u041F\u0440\u043E\u0434\u0430\u0442\u044C",Hn?"muted":"gold")}<input aria-label="\u0421\u0443\u043C\u043C\u0430" id="amount" type="number" min="1" step="1" value="${Hn?Math.max(0,Math.min(B.cash,5e3)):100}">${Hn?"\u20BD":"%"}</div>
 <div class="parts">${[25,50,75,100].map(n=>ze("part "+n,n+"%")).join("")}</div>
 <div id="preview"></div>${pt("trade",(Hn?"\u041A\u0443\u043F\u0438\u0442\u044C ":"\u041F\u0440\u043E\u0434\u0430\u0442\u044C ")+mi[i][0])}</div>
 <div class="box"><h2>\u041C\u043E\u0439 \u0431\u0438\u0437\u043D\u0435\u0441</h2>
 ${Ni.map(([n,r],s)=>ze("biz "+s,wr(8+s)+"<div>"+n+"<br>"+(B.business[s]?'<b class="'+ds(e[s])+'">'+Pn(e[s])+"</b>":"<small>\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0437\u0430 "+Fe(r)+"</small>")+"</div>","firm")).join("")}
 ${Ge("\u041F\u0440\u043E\u0433\u043D\u043E\u0437 \u0437\u0430 \u0434\u0435\u043D\u044C",Pn(e.reduce((n,r)=>n+r,0)),"gold")}
 ${ze("nav 4","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435","secondary")}
 ${Ge("\u041F\u043E\u0440\u0442\u0444\u0435\u043B\u044C",B.hold[i].toLocaleString("ru-RU",{maximumFractionDigits:8})+" "+mi[i][0])}
 ${Ge("\u041F\u0440\u0438 \u043F\u0440\u043E\u0434\u0430\u0436\u0435",Fe(va(B,i)))}
 ${Ge("\u041F\u0440\u0438\u0431\u044B\u043B\u044C \u0441 \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u0435\u0439",Pn(va(B,i)-B.basis[i]),ds(Ht(va(B,i)-B.basis[i])))}
 <small>\u041A\u0443\u0440\u0441\u044B \u0438 \u0441\u0434\u0435\u043B\u043A\u0438 \u0438\u0433\u0440\u043E\u0432\u044B\u0435</small></div></div>`}Tx();zn();location.hash==="#drive"?Wh("drive"):location.hash==="#walk"&&Wh("walk");})();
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
