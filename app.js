(()=>{var fd=0,Dh=1,dd=2;var Ws=1,pd=2,Gr=3,yi=0,mn=1,Ot=2,qs=0,Vr=1,Nh=2,Fh=3,Uh=4,md=5;var Xs=100,gd=101,bd=102,xd=103,vd=104,_d=200,yd=201,Md=202,Sd=203,Oh=204,kh=205,wd=206,Td=207,Ad=208,Ed=209,Rd=210,Cd=211,Pd=212,Id=213,Ld=214,oc=0,cc=1,lc=2,Tr=3,hc=4,uc=5,fc=6,dc=7,Lc=0,Dd=1,Nd=2,Mi=0,Bh=1,zh=2,Gh=3,Vh=4,Hh=5,Wh=6,qh=7,_h="attached",Fd="detached",Xh=300,js=301,Hr=302,Dc=303,Nc=304,$n=1e3,Zn=1001,Ar=1002,jt=1003,Fc=1004;var Ks=1005;var Mt=1006,Wr=1007;var Sn=1008,jh=1008,kn=1009,Kh=1010,Yh=1011,qr=1012,Uc=1013,qn=1014,Xn=1015,ui=1016,Oc=1017,kc=1018,Ys=1020,Jh=35902,Zh=35899,Qh=1021,$h=1022,Bn=1023,Wi=1026,Zi=1027,Bc=1028,zc=1029,bs=1030,Gc=1031;var Vc=1033,to=33776,no=33777,io=33778,so=33779,Hc=35840,Wc=35841,qc=35842,Xc=35843,jc=36196,Kc=37492,Yc=37496,Jc=37488,Zc=37489,ro=37490,Qc=37491,$c=37808,el=37809,tl=37810,nl=37811,il=37812,sl=37813,rl=37814,al=37815,ol=37816,cl=37817,ll=37818,hl=37819,ul=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,bl=36284,ao=36285,xl=36286;var Fs=2300,Us=2301,rc=2302,yh=2303,Mh=2400,Sh=2401,wh=2402,Ud=2500;var eu=0,oo=1,Xr=2,Od=3200;var co=0,kd=1,Qi="",qt="srgb",Pn="srgb-linear",Ra="linear",wt="srgb";var ac=7680;var Bd=519,zd=512,Gd=513,Vd=514,tu=515,Hd=516,Wd=517,nu=518,iu=519,su=35044,Dn=35048;var ru="300 es",Qn=2e3,Er=2001;function gg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){let i=Rr("canvas");return i.style.display="block",i}var wf={},Cr=null;function Ca(...i){let e="THREE."+i.shift();Cr?Cr("log",e,...i):console.log(e,...i)}function Xd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=Xd(i);let e="THREE."+i.shift();if(Cr)Cr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=Xd(i);let e="THREE."+i.shift();if(Cr)Cr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ns(...i){let e=i.join(" ");e in wf||(wf[e]=!0,Ve(...i))}function jd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kd={[oc]:oc,[lc]:fc,[hc]:hc,[Tr]:uc,[cc]:cc,[fc]:lc,[dc]:dc,[uc]:Tr},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tf=1234567,Aa=Math.PI/180,Os=180/Math.PI;function Si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function au(i,e){return(i%e+e)%e}function xg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vg(i,e,t){return i!==e?(t-i)/(e-i):0}function Ea(i,e,t){return(1-t)*i+t*e}function _g(i,e,t,n){return Ea(i,e,1-Math.exp(-t*n))}function yg(i,e=1){return e-Math.abs(au(i,e*2)-e)}function Mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tg(i,e){return i+Math.random()*(e-i)}function Ag(i){return i*(.5-Math.random())}function Eg(i){i!==void 0&&(Tf=i);let e=Tf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rg(i){return i*Aa}function Cg(i){return i*Os}function Pg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ig(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ou(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*d,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*x,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*x,o*l);break;case"ZYZ":i.set(c*x,c*p,o*h,o*l);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cu(i,e){if(e.constructor===Float32Array)return i;let t=vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function lu(i,e){if(e.constructor===Float32Array)return i;let t=vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _l={DEG2RAD:Aa,RAD2DEG:Os,generateUUID:Si,clamp:ft,euclideanModulo:au,mapLinear:xg,inverseLerp:vg,lerp:Ea,damp:_g,pingpong:yg,smoothstep:Mg,smootherstep:Sg,randInt:wg,randFloat:Tg,randFloatSpread:Ag,seededRandom:Eg,degToRad:Rg,radToDeg:Cg,isPowerOfTwo:Pg,ceilPowerOfTwo:Ig,floorPowerOfTwo:ou,setQuaternionFromProperEuler:Lg,normalize:lu,denormalize:cu},Ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],x=r[a+2],w=r[a+3];if(d!==w||c!==f||l!==p||h!==x){let m=c*f+l*p+h*x+d*w;m<0&&(f=-f,p=-p,x=-x,w=-w,m=-m);let u=1-o;if(m<.9995){let b=Math.acos(m),_=Math.sin(b);u=Math.sin(u*b)/_,o=Math.sin(o*b)/_,c=c*u+f*o,l=l*u+p*o,h=h*u+x*o,d=d*u+w*o}else{c=c*u+f*o,l=l*u+p*o,h=h*u+x*o,d=d*u+w*o;let b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+h*d+c*p-l*f,e[t+1]=c*x+h*f+l*d-o*p,e[t+2]=l*x+h*p+o*f-c*d,e[t+3]=h*x-o*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*p*x,this._y=l*p*d-f*h*x,this._z=l*h*x+f*p*d,this._w=l*h*d-f*p*x;break;case"YXZ":this._x=f*h*d+l*p*x,this._y=l*p*d-f*h*x,this._z=l*h*x-f*p*d,this._w=l*h*d+f*p*x;break;case"ZXY":this._x=f*h*d-l*p*x,this._y=l*p*d+f*h*x,this._z=l*h*x+f*p*d,this._w=l*h*d-f*p*x;break;case"ZYX":this._x=f*h*d-l*p*x,this._y=l*p*d+f*h*x,this._z=l*h*x-f*p*d,this._w=l*h*d+f*p*x;break;case"YZX":this._x=f*h*d+l*p*x,this._y=l*p*d+f*h*x,this._z=l*h*x-f*p*d,this._w=l*h*d-f*p*x;break;case"XZY":this._x=f*h*d-l*p*x,this._y=l*p*d-f*h*x,this._z=l*h*x+f*p*d,this._w=l*h*d+f*p*x;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Af.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Af.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jl.copy(this).projectOnVector(e),this.sub(Jl)}reflect(e){return this.sub(Jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jl=new G,Af=new Ft,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],x=n[8],w=s[0],m=s[3],u=s[6],b=s[1],_=s[4],v=s[7],M=s[2],T=s[5],g=s[8];return r[0]=a*w+o*b+c*M,r[3]=a*m+o*_+c*T,r[6]=a*u+o*v+c*g,r[1]=l*w+h*b+d*M,r[4]=l*m+h*_+d*T,r[7]=l*u+h*v+d*g,r[2]=f*w+p*b+x*M,r[5]=f*m+p*_+x*T,r[8]=f*u+p*v+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,f=o*c-h*r,p=l*r-a*c,x=t*d+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/x;return e[0]=d*w,e[1]=(s*l-h*n)*w,e[2]=(o*n-s*a)*w,e[3]=f*w,e[4]=(h*t-s*c)*w,e[5]=(s*r-o*t)*w,e[6]=p*w,e[7]=(n*c-l*t)*w,e[8]=(a*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(e,t)),this}rotate(e){return Ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-e)),this}translate(e,t){return Ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new tt,Ef=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dg(){let i={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pn]:{primaries:e,whitePoint:n,transfer:Ra,toXYZ:Ef,fromXYZ:Rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Ef,fromXYZ:Rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var at=Dg();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hr,pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hr===void 0&&(hr=Rr("canvas")),hr.width=e.width,hr.height=e.height;let s=hr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ng=0,Pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ql(s[a].image)):r.push(Ql(s[a]))}else r=Ql(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Fg=0,$l=new G,sn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=Mt,a=Sn,o=Bn,c=kn,l=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Si(),this.name="",this.source=new Pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($l).x}get height(){return this.source.getSize($l).y}get depth(){return this.source.getSize($l).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case Ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case Ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Xh;sn.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],x=c[9],w=c[2],m=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-w)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+w)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(p+1)/2,M=(u+1)/2,T=(h+f)/4,g=(d+w)/4,y=(x+m)/4;return _>v&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=g/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=y/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=g/r,s=y/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-x)*(m-x)+(d-w)*(d-w)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(d-w)/b,this.z=(f-h)/b,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pa=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var De=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,d,f,p,x,w,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,f,p,x,w,m)}set(e,t,n,s,r,a,o,c,l,h,d,f,p,x,w,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=x,u[11]=w,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ur.setFromMatrixColumn(e,0).length(),r=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*d,x=o*h,w=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+x*l,t[5]=f-w*l,t[9]=-o*c,t[2]=w-f*l,t[6]=x+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,p=c*d,x=l*h,w=l*d;t[0]=f+w*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-x,t[6]=w+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,p=c*d,x=l*h,w=l*d;t[0]=f-w*o,t[4]=-a*d,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*h,t[9]=w-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,p=a*d,x=o*h,w=o*d;t[0]=c*h,t[4]=x*l-p,t[8]=f*l+w,t[1]=c*d,t[5]=w*l+f,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,x=o*c,w=o*l;t[0]=c*h,t[4]=w-f*d,t[8]=x*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+x,t[10]=f-w*d}else if(e.order==="XZY"){let f=a*c,p=a*l,x=o*c,w=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+w,t[5]=a*h,t[9]=p*d-x,t[2]=x*d-p,t[6]=o*h,t[10]=w*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ug,e,Og)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),cs.crossVectors(n,Vn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),cs.crossVectors(n,Vn)),cs.normalize(),No.crossVectors(Vn,cs),s[0]=cs.x,s[4]=No.x,s[8]=Vn.x,s[1]=cs.y,s[5]=No.y,s[9]=Vn.y,s[2]=cs.z,s[6]=No.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],x=n[2],w=n[6],m=n[10],u=n[14],b=n[3],_=n[7],v=n[11],M=n[15],T=s[0],g=s[4],y=s[8],A=s[12],S=s[1],C=s[5],P=s[9],L=s[13],I=s[2],z=s[6],k=s[10],B=s[14],Q=s[3],q=s[7],O=s[11],Y=s[15];return r[0]=a*T+o*S+c*I+l*Q,r[4]=a*g+o*C+c*z+l*q,r[8]=a*y+o*P+c*k+l*O,r[12]=a*A+o*L+c*B+l*Y,r[1]=h*T+d*S+f*I+p*Q,r[5]=h*g+d*C+f*z+p*q,r[9]=h*y+d*P+f*k+p*O,r[13]=h*A+d*L+f*B+p*Y,r[2]=x*T+w*S+m*I+u*Q,r[6]=x*g+w*C+m*z+u*q,r[10]=x*y+w*P+m*k+u*O,r[14]=x*A+w*L+m*B+u*Y,r[3]=b*T+_*S+v*I+M*Q,r[7]=b*g+_*C+v*z+M*q,r[11]=b*y+_*P+v*k+M*O,r[15]=b*A+_*L+v*B+M*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],p=e[14],x=e[3],w=e[7],m=e[11],u=e[15],b=c*p-l*f,_=o*p-l*d,v=o*f-c*d,M=a*p-l*h,T=a*f-c*h,g=a*d-o*h;return t*(w*b-m*_+u*v)-n*(x*b-m*M+u*T)+s*(x*_-w*M+u*g)-r*(x*v-w*T+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],p=e[11],x=e[12],w=e[13],m=e[14],u=e[15],b=t*o-n*a,_=t*c-s*a,v=t*l-r*a,M=n*c-s*o,T=n*l-r*o,g=s*l-r*c,y=h*w-d*x,A=h*m-f*x,S=h*u-p*x,C=d*m-f*w,P=d*u-p*w,L=f*u-p*m,I=b*L-_*P+v*C+M*S-T*A+g*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return e[0]=(o*L-c*P+l*C)*z,e[1]=(s*P-n*L-r*C)*z,e[2]=(w*g-m*T+u*M)*z,e[3]=(f*T-d*g-p*M)*z,e[4]=(c*S-a*L-l*A)*z,e[5]=(t*L-s*S+r*A)*z,e[6]=(m*v-x*g-u*_)*z,e[7]=(h*g-f*v+p*_)*z,e[8]=(a*P-o*S+l*y)*z,e[9]=(n*S-t*P-r*y)*z,e[10]=(x*T-w*v+u*b)*z,e[11]=(d*v-h*T-p*b)*z,e[12]=(o*A-a*C-c*y)*z,e[13]=(t*C-n*A+s*y)*z,e[14]=(w*_-x*M-m*b)*z,e[15]=(h*M-d*_+f*b)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,f=r*l,p=r*h,x=r*d,w=a*h,m=a*d,u=o*d,b=c*l,_=c*h,v=c*d,M=n.x,T=n.y,g=n.z;return s[0]=(1-(w+u))*M,s[1]=(p+v)*M,s[2]=(x-_)*M,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(f+u))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(x+_)*g,s[9]=(m-b)*g,s[10]=(1-(f+w))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),c=ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let l=1/a,h=1/o,d=1/c;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,t.setFromRotationMatrix(ri),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Qn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),x,w;if(c)x=r/(a-r),w=a*r/(a-r);else if(o===Qn)x=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===Er)x=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),x,w;if(c)x=1/(a-r),w=a/(a-r);else if(o===Qn)x=-2/(a-r),w=-(a+r)/(a-r);else if(o===Er)x=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new G,ri=new De,Ug=new G(0,0,0),Og=new G(1,1,1),cs=new G,No=new G,Vn=new G,Cf=new De,Pf=new Ft,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kg=0,If=new G,fr=new Ft,Oi=new De,Fo=new G,ba=new G,Bg=new G,zg=new Ft,Lf=new G(1,0,0),Df=new G(0,1,0),Nf=new G(0,0,1),Ff={type:"added"},Gg={type:"removed"},dr={type:"childadded",child:null},eh={type:"childremoved",child:null},Et=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new ei,n=new Ft,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new tt}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(Lf,e)}rotateY(e){return this.rotateOnAxis(Df,e)}rotateZ(e){return this.rotateOnAxis(Nf,e)}translateOnAxis(e,t){return If.copy(e).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lf,e)}translateY(e){return this.translateOnAxis(Df,e)}translateZ(e){return this.translateOnAxis(Nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fo.copy(e):Fo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(ba,Fo,this.up):Oi.lookAt(Fo,ba,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(Oi),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ff),dr.child=e,this.dispatchEvent(dr),dr.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),eh.child=e,this.dispatchEvent(eh),eh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ff),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,Bg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,zg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new G(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vg={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let w of e.hand.values()){let m=t.getJointPose(w,n),u=this._getHandJoint(l,w);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,x=.005;l.inputState.pinching&&f>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function th(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=au(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=th(a,r,e+1/3),this.g=th(a,r,e),this.b=th(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=Yd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return at.workingToColorSpace(xn.copy(this),e),Math.round(ft(xn.r*255,0,255))*65536+Math.round(ft(xn.g*255,0,255))*256+Math.round(ft(xn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=qt){at.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Uo);let n=Ea(ls.h,Uo.h,t),s=Ea(ls.s,Uo.s,t),r=Ea(ls.l,Uo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Fe;Fe.NAMES=Yd;var Ia=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ks=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new G,ki=new G,nh=new G,Bi=new G,pr=new G,mr=new G,Uf=new G,ih=new G,sh=new G,rh=new G,ah=new At,oh=new At,ch=new At,ps=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),ki.subVectors(n,t),nh.subVectors(e,t);let a=ai.dot(ai),o=ai.dot(ki),c=ai.dot(nh),l=ki.dot(ki),h=ki.dot(nh),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-o*h)*f,x=(a*h-o*c)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(a,Bi.y),c.addScaledVector(o,Bi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ah.setScalar(0),oh.setScalar(0),ch.setScalar(0),ah.fromBufferAttribute(e,t),oh.fromBufferAttribute(e,n),ch.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ah,r.x),a.addScaledVector(oh,r.y),a.addScaledVector(ch,r.z),a}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),ki.subVectors(e,t),ai.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ai.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;pr.subVectors(s,n),mr.subVectors(r,n),ih.subVectors(e,n);let c=pr.dot(ih),l=mr.dot(ih);if(c<=0&&l<=0)return t.copy(n);sh.subVectors(e,s);let h=pr.dot(sh),d=mr.dot(sh);if(h>=0&&d<=h)return t.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(pr,a);rh.subVectors(e,r);let p=pr.dot(rh),x=mr.dot(rh);if(x>=0&&p<=x)return t.copy(r);let w=p*l-c*x;if(w<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(mr,o);let m=h*x-p*d;if(m<=0&&d-h>=0&&p-x>=0)return Uf.subVectors(r,s),o=(d-h)/(d-h+(p-x)),t.copy(s).addScaledVector(Uf,o);let u=1/(m+w+f);return a=w*u,o=f*u,t.copy(n).addScaledVector(pr,a).addScaledVector(mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$t=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),ko.subVectors(this.max,xa),gr.subVectors(e.a,xa),br.subVectors(e.b,xa),xr.subVectors(e.c,xa),hs.subVectors(br,gr),us.subVectors(xr,br),Ps.subVectors(gr,xr);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ps.z,Ps.y,hs.z,0,-hs.x,us.z,0,-us.x,Ps.z,0,-Ps.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ps.y,Ps.x,0];return!lh(t,gr,br,xr,ko)||(t=[1,0,0,0,1,0,0,0,1],!lh(t,gr,br,xr,ko))?!1:(Bo.crossVectors(hs,us),t=[Bo.x,Bo.y,Bo.z],lh(t,gr,br,xr,ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new G,new G,new G,new G,new G,new G,new G,new G],oi=new G,Oo=new $t,gr=new G,br=new G,xr=new G,hs=new G,us=new G,Ps=new G,xa=new G,ko=new G,Bo=new G,Is=new G;function lh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Is.fromArray(i,r);let o=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),c=e.dot(Is),l=t.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Qt=new G,zo=new Ke,Hg=0,Ct=class extends bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?vl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lu(e,this.array)}};var La=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Da=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wg=new $t,va=new G,hh=new G,Vt=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);let t=va.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(va,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(hh)),this.expandByPoint(va.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qg=0,Jn=new De,uh=new Et,vr=new G,Hn=new $t,_a=new $t,fn=new G,yt=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gg(e)?Da:La)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return uh.lookAt(e),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];_a.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Hn.min,_a.min),Hn.expandByPoint(fn),fn.addVectors(Hn.max,_a.max),Hn.expandByPoint(fn)):(Hn.expandByPoint(_a.min),Hn.expandByPoint(_a.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)fn.fromBufferAttribute(o,l),c&&(vr.fromBufferAttribute(e,l),fn.add(vr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new G,c[A]=new G;let h=new G,d=new G,f=new G,p=new Ke,x=new Ke,w=new Ke,m=new G,u=new G;function b(A,S,C){l[A]=l[S]=l[C]=1,h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,S),f.fromBufferAttribute(n,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,S),w.fromBufferAttribute(r,C),d.sub(h),f.sub(h),x.sub(p),w.sub(p);let P=1/(x.x*w.y-w.x*x.y);isFinite(P)&&(m.copy(d).multiplyScalar(w.y).addScaledVector(f,-x.y).multiplyScalar(P),u.copy(f).multiplyScalar(x.x).addScaledVector(d,-w.x).multiplyScalar(P),o[A].add(m),o[S].add(m),o[C].add(m),c[A].add(u),c[S].add(u),c[C].add(u))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,S=_.length;A<S;++A){let C=_[A],P=C.start,L=C.count;for(let I=P,z=P+L;I<z;I+=3)b(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new G,M=new G,T=new G,g=new G;function y(A){T.fromBufferAttribute(s,A),g.copy(T);let S=o[A];v.copy(S),v.sub(T.multiplyScalar(T.dot(S))).normalize(),M.crossVectors(g,S);let P=M.dot(c[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,P)}for(let A=0,S=n.count;A<S;++A)l[A]&&y(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,h=new G,d=new G;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),w=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,w),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,w),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),p=0,x=0;for(let w=0,m=c.length;w<m;w++){o.isInterleavedBufferAttribute?p=c[w]*o.data.stride+o.offset:p=c[w]*h;for(let u=0;u<h;u++)f[x++]=l[p++]}return new Ct(f,h,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=su,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Of(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Of(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Of(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Cn=new G,Nr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?vl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lu(e,this.data.array)}},fh=new G,Xg=new G,jg=new tt,Wn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=fh.subVectors(n,t).cross(Xg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jg.getNormalMatrix(e),s=this.coplanarPoint(fh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kg=0,In=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Vr,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=kh,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Gi=new G,dh=new G,Go=new G,Vo=new G,ms=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dh.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),Vo.copy(this.origin).sub(dh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Go),o=Vo.dot(this.direction),c=-Vo.dot(Go),l=Vo.lengthSq(),h=Math.abs(1-a*a),d,f,p,x;if(h>0)if(d=a*c-o,f=a*o-c,x=r*h,d>=0)if(f>=-x)if(f<=x){let w=1/h;d*=w,f*=w,p=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-x?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(dh).addScaledVector(Go,f),p}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,p=e.z-a.z,x=t.x-a.x,w=t.y-a.y,m=t.z-a.z,u=n.x-a.x,b=n.y-a.y,_=n.z-a.z,v=Math.abs(c),M=Math.abs(l),T=Math.abs(h),g,y,A,S,C,P,L,I,z,k,B,Q;if(v>=M&&v>=T?(A=c,P=d,z=x,Q=u,c>=0?(g=l,y=h,S=f,C=p,L=w,I=m,k=b,B=_):(g=h,y=l,S=p,C=f,L=m,I=w,k=_,B=b)):M>=T?(A=l,P=f,z=w,Q=b,l>=0?(g=h,y=c,S=p,C=d,L=m,I=x,k=_,B=u):(g=c,y=h,S=d,C=p,L=x,I=m,k=u,B=_)):(A=h,P=p,z=m,Q=_,h>=0?(g=c,y=l,S=d,C=f,L=x,I=w,k=u,B=b):(g=l,y=c,S=f,C=d,L=w,I=x,k=b,B=u)),A===0)return null;let q=g/A,O=y/A,Y=1/A,oe=S-q*P,fe=C-O*P,Z=L-q*z,J=I-O*z,te=k-q*Q,he=B-O*Q,ae=te*J-he*Z,ue=oe*he-fe*te,Ge=Z*fe-J*oe;if(s){if(ae<0||ue<0||Ge<0)return null}else if((ae<0||ue<0||Ge<0)&&(ae>0||ue>0||Ge>0))return null;let Re=ae+ue+Ge;if(Re===0)return null;let Ie=Y*(ae*P+ue*z+Ge*Q);return(Re>0?Ie<0:Ie>0)?null:this.at(Ie/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kf=new De,Ls=new ms,Ho=new Vt,Bf=new G,Wo=new G,qo=new G,Xo=new G,ph=new G,jo=new G,zf=new G,Ko=new G,Pt=class extends Et{constructor(e=new yt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){jo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(ph.fromBufferAttribute(d,e),a?jo.addScaledVector(ph,h):jo.addScaledVector(ph.sub(t),h))}t.add(jo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(Ho.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Ho,Bf)===null||Ls.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(kf.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(kf),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,w=f.length;x<w;x++){let m=f[x],u=a[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,M=_;v<M;v+=3){let T=o.getX(v),g=o.getX(v+1),y=o.getX(v+2);s=Yo(this,u,e,n,l,h,d,T,g,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),w=Math.min(o.count,p.start+p.count);for(let m=x,u=w;m<u;m+=3){let b=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=Yo(this,a,e,n,l,h,d,b,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,w=f.length;x<w;x++){let m=f[x],u=a[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,M=_;v<M;v+=3){let T=v,g=v+1,y=v+2;s=Yo(this,u,e,n,l,h,d,T,g,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),w=Math.min(c.count,p.start+p.count);for(let m=x,u=w;m<u;m+=3){let b=m,_=m+1,v=m+2;s=Yo(this,a,e,n,l,h,d,b,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Yg(i,e,t,n,s,r,a,o){let c;if(e.side===mn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===yi,o),c===null)return null;Ko.copy(o),Ko.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ko);return l<t.near||l>t.far?null:{distance:l,point:Ko.clone(),object:i}}function Yo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Wo),i.getVertexPosition(c,qo),i.getVertexPosition(l,Xo);let h=Yg(i,e,t,n,Wo,qo,Xo,zf);if(h){let d=new G;ps.getBarycoord(zf,Wo,qo,Xo,d),s&&(h.uv=ps.getInterpolatedAttribute(s,o,c,l,d,new Ke)),r&&(h.uv1=ps.getInterpolatedAttribute(r,o,c,l,d,new Ke)),a&&(h.normal=ps.getInterpolatedAttribute(a,o,c,l,d,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new G,materialIndex:0};ps.getNormal(Wo,qo,Xo,f.normal),h.face=f,h.barycoord=d}return h}var ya=new At,Gf=new At,Vf=new At,Jg=new At,Hf=new De,Jo=new G,mh=new Vt,Wf=new De,gh=new ms,Na=class extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_h,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $t),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jo),this.boundingBox.expandByPoint(Jo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jo),this.boundingSphere.expandByPoint(Jo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mh.copy(this.boundingSphere),mh.applyMatrix4(s),e.ray.intersectsSphere(mh)!==!1&&(Wf.copy(s).invert(),gh.copy(e.ray).applyMatrix4(Wf),!(this.boundingBox!==null&&gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Gf.fromBufferAttribute(s.attributes.skinIndex,e),Vf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ya.copy(t),t.set(0,0,0,0)):(ya.set(t.x,t.y,t.z,1),t.set(0,0,0)),ya.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Vf.getComponent(r);if(a!==0){let o=Gf.getComponent(r);Hf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Jg.copy(ya).applyMatrix4(Hf),a)}}return t.isVector4&&(t.w=ya.w),t.applyMatrix4(this.bindMatrixInverse)}},Fr=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},vn=class extends sn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=jt,h=jt,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qf=new De,Zg=new De,Fa=class i{constructor(e=[],t=[]){this.uuid=Si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Zg;qf.multiplyMatrices(o,t[r]),qf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vn(t,e,e,Bn,Xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ve("Skeleton: No bone found with UUID:",r),a=new Fr),this.bones.push(a),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},_n=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new De,Xf=new De,Zo=[],jf=new $t,Qg=new De,Ma=new Pt,Sa=new Vt,Ut=class extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $t),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),jf.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(jf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),Sa.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(n),e.ray.intersectsSphere(Sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),Xf.multiplyMatrices(n,_r),Ma.matrixWorld=Xf,Ma.raycast(e,Zo);for(let a=0,o=Zo.length;a<o;a++){let c=Zo[a];c.instanceId=r,c.object=this,t.push(c)}Zo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vn(new Float32Array(s*this.count),s,this.count,Bc,Xn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new Vt,$g=new Ke(.5,.5),Qo=new G,Un=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],p=r[7],x=r[8],w=r[9],m=r[10],u=r[11],b=r[12],_=r[13],v=r[14],M=r[15];if(s[0].setComponents(l-a,p-h,u-x,M-b).normalize(),s[1].setComponents(l+a,p+h,u+x,M+b).normalize(),s[2].setComponents(l+o,p+d,u+w,M+_).normalize(),s[3].setComponents(l-o,p-d,u-w,M-_).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,p-f,u-m,M-v).normalize();else if(s[4].setComponents(l-c,p-f,u-m,M-v).normalize(),t===Qn)s[5].setComponents(l+c,p+f,u+m,M+v).normalize();else if(t===Er)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=$g.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qo.x=s.normal.x>0?e.max.x:e.min.x,Qo.y=s.normal.y>0?e.max.y:e.min.y,Qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kf=new De,bc=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Kf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Un),n[s].setFromProjectionMatrix(Kf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Un),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ur=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xc=new G,vc=new G,Yf=new De,wa=new ms,$o=new Vt,bh=new G,Jf=new G,Bs=class extends Et{constructor(e=new yt,t=new Ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)xc.fromBufferAttribute(t,s-1),vc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=xc.distanceTo(vc);e.setAttribute("lineDistance",new et(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,e.ray.intersectsSphere($o)===!1)return;Yf.copy(s).invert(),wa.copy(e.ray).applyMatrix4(Yf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let w=p,m=x-1;w<m;w+=l){let u=h.getX(w),b=h.getX(w+1),_=ec(this,e,wa,c,u,b,w);_&&t.push(_)}if(this.isLineLoop){let w=h.getX(x-1),m=h.getX(p),u=ec(this,e,wa,c,w,m,x-1);u&&t.push(u)}}else{let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let w=p,m=x-1;w<m;w+=l){let u=ec(this,e,wa,c,w,w+1,w);u&&t.push(u)}if(this.isLineLoop){let w=ec(this,e,wa,c,x-1,p,x-1);w&&t.push(w)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ec(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(xc.fromBufferAttribute(o,s),vc.fromBufferAttribute(o,r),t.distanceSqToSegment(xc,vc,bh,Jf)>n)return;bh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(bh);if(!(l<e.near||l>e.far))return{distance:l,point:Jf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Zf=new G,Qf=new G,Ua=class extends Bs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Zf.fromBufferAttribute(t,s),Qf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zf.distanceTo(Qf);e.setAttribute("lineDistance",new et(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Oa=class extends Bs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Or=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$f=new De,Th=new ms,tc=new Vt,nc=new G,ka=class extends Et{constructor(e=new yt,t=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,e.ray.intersectsSphere(tc)===!1)return;$f.copy(s).invert(),Th.copy(e.ray).applyMatrix4($f);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=f,w=p;x<w;x++){let m=l.getX(x);nc.fromBufferAttribute(d,m),ed(nc,m,c,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,w=p;x<w;x++)nc.fromBufferAttribute(d,x),ed(nc,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ed(i,e,t,n,s,r,a){let o=Th.distanceSqToPoint(i);if(o<t){let c=new G;Th.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ba=class extends sn{constructor(e=[],t=js,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},za=class extends sn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends sn{constructor(e,t,n=qn,s,r,a,o=jt,c=jt,l,h=Wi,d=1){if(h!==Wi&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ga=class extends ci{constructor(e,t=qn,n=js,s,r,a=jt,o=jt,c,l=Wi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Va=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ti=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(d,2));function x(w,m,u,b,_,v,M,T,g,y,A){let S=v/g,C=M/y,P=v/2,L=M/2,I=T/2,z=g+1,k=y+1,B=0,Q=0,q=new G;for(let O=0;O<k;O++){let Y=O*C-L;for(let oe=0;oe<z;oe++){let fe=oe*S-P;q[w]=fe*b,q[m]=Y*_,q[u]=I,l.push(q.x,q.y,q.z),q[w]=0,q[m]=0,q[u]=T>0?1:-1,h.push(q.x,q.y,q.z),d.push(oe/g),d.push(1-O/y),B+=1}}for(let O=0;O<y;O++)for(let Y=0;Y<g;Y++){let oe=f+Y+z*O,fe=f+Y+z*(O+1),Z=f+(Y+1)+z*(O+1),J=f+(Y+1)+z*O;c.push(oe,fe,J),c.push(fe,Z,J),Q+=6}o.addGroup(p,Q,A),p+=Q,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ha=class i extends yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new G,h=new Ke;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let p=n+d/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xi=class i extends yt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],x=0,w=[],m=n/2,u=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(p,2));function b(){let v=new G,M=new G,T=0,g=(t-e)/n;for(let y=0;y<=r;y++){let A=[],S=y/r,C=S*(t-e)+e;for(let P=0;P<=s;P++){let L=P/s,I=L*c+o,z=Math.sin(I),k=Math.cos(I);M.x=C*z,M.y=-S*n+m,M.z=C*k,d.push(M.x,M.y,M.z),v.set(z,g,k).normalize(),f.push(v.x,v.y,v.z),p.push(L,1-S),A.push(x++)}w.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let S=w[A][y],C=w[A+1][y],P=w[A+1][y+1],L=w[A][y+1];(e>0||A!==0)&&(h.push(S,C,L),T+=3),(t>0||A!==r-1)&&(h.push(C,P,L),T+=3)}l.addGroup(u,T,0),u+=T}function _(v){let M=x,T=new Ke,g=new G,y=0,A=v===!0?e:t,S=v===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),x++;let C=x;for(let P=0;P<=s;P++){let I=P/s*c+o,z=Math.cos(I),k=Math.sin(I);g.x=A*k,g.y=m*S,g.z=A*z,d.push(g.x,g.y,g.z),f.push(0,S,0),T.x=z*.5+.5,T.y=k*.5*S+.5,p.push(T.x,T.y),x++}for(let P=0;P<s;P++){let L=M+P,I=C+P;v===!0?h.push(I,I+1,L):h.push(I+1,I,L),y+=3}l.addGroup(u,y,v===!0?1:2),u+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _c=class i extends yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new G,v=new G,M=new G;for(let T=0;T<t.length;T+=3)p(t[T+0],_),p(t[T+1],v),p(t[T+2],M),c(_,v,M,b)}function c(b,_,v,M){let T=M+1,g=[];for(let y=0;y<=T;y++){g[y]=[];let A=b.clone().lerp(v,y/T),S=_.clone().lerp(v,y/T),C=T-y;for(let P=0;P<=C;P++)P===0&&y===T?g[y][P]=A:g[y][P]=A.clone().lerp(S,P/C)}for(let y=0;y<T;y++)for(let A=0;A<2*(T-y)-1;A++){let S=Math.floor(A/2);A%2===0?(f(g[y][S+1]),f(g[y+1][S]),f(g[y][S])):(f(g[y][S+1]),f(g[y+1][S+1]),f(g[y+1][S]))}}function l(b){let _=new G;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(b),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let b=new G;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let v=m(b)/2/Math.PI+.5,M=u(b)/Math.PI+.5;a.push(v,1-M)}x(),d()}function d(){for(let b=0;b<a.length;b+=6){let _=a[b+0],v=a[b+2],M=a[b+4],T=Math.max(_,v,M),g=Math.min(_,v,M);T>.9&&g<.1&&(_<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),M<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,_){let v=b*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function x(){let b=new G,_=new G,v=new G,M=new G,T=new Ke,g=new Ke,y=new Ke;for(let A=0,S=0;A<r.length;A+=9,S+=6){b.set(r[A+0],r[A+1],r[A+2]),_.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),T.set(a[S+0],a[S+1]),g.set(a[S+2],a[S+3]),y.set(a[S+4],a[S+5]),M.copy(b).add(_).add(v).divideScalar(3);let C=m(M);w(T,S+0,b,C),w(g,S+2,_,C),w(y,S+4,v,C)}}function w(b,_,v,M){M<0&&b.x===1&&(a[_]=b.x-1),v.x===0&&v.z===0&&(a[_]=M/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function u(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Wa=class i extends _c{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yn=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,f=t/c,p=[],x=[],w=[],m=[];for(let u=0;u<h;u++){let b=u*f-a;for(let _=0;_<l;_++){let v=_*d-r;x.push(v,-b,0),w.push(0,0,1),m.push(_/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let b=0;b<o;b++){let _=b+l*u,v=b+l*(u+1),M=b+1+l*(u+1),T=b+1+l*u;p.push(_,v,T),p.push(v,M,T)}this.setIndex(p),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(w,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},qa=class i extends yt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,f=(t-e)/s,p=new G,x=new Ke;for(let w=0;w<=s;w++){for(let m=0;m<=n;m++){let u=r+m/n*a;p.x=d*Math.cos(u),p.y=d*Math.sin(u),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,h.push(x.x,x.y)}d+=f}for(let w=0;w<s;w++){let m=w*(n+1);for(let u=0;u<n;u++){let b=u+m,_=b,v=b+n+1,M=b+n+2,T=b+1;o.push(_,v,T),o.push(v,M,T)}}this.setIndex(o),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var li=class i extends yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new G,f=new G,p=[],x=[],w=[],m=[];for(let u=0;u<=n;u++){let b=[],_=u/n,v=a+_*o,M=e*Math.cos(v),T=Math.sqrt(e*e-M*M),g=0;u===0&&a===0?g=.5/t:u===n&&c===Math.PI&&(g=-.5/t);for(let y=0;y<=t;y++){let A=y/t,S=s+A*r;d.x=-T*Math.cos(S),d.y=M,d.z=T*Math.sin(S),x.push(d.x,d.y,d.z),f.copy(d).normalize(),w.push(f.x,f.y,f.z),m.push(A+g,1-_),b.push(l++)}h.push(b)}for(let u=0;u<n;u++)for(let b=0;b<t;b++){let _=h[u][b+1],v=h[u][b],M=h[u+1][b],T=h[u+1][b+1];(u!==0||a>0)&&p.push(_,v,T),(u!==n-1||c<Math.PI)&&p.push(v,M,T)}this.setIndex(p),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(w,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hi=class i extends yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],f=new G,p=new G,x=new G;for(let w=0;w<=n;w++){let m=a+w/n*o;for(let u=0;u<=s;u++){let b=u/s*r;p.x=(e+t*Math.cos(m))*Math.cos(b),p.y=(e+t*Math.cos(m))*Math.sin(b),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),x.subVectors(p,f).normalize(),h.push(x.x,x.y,x.z),d.push(u/s),d.push(w/n)}}for(let w=1;w<=n;w++)for(let m=1;m<=s;m++){let u=(s+1)*w+m-1,b=(s+1)*(w-1)+m-1,_=(s+1)*(w-1)+m,v=(s+1)*w+m;c.push(u,b,v),c.push(b,_,v)}this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(td(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(td(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=Js(i[t]);for(let s in n)e[s]=n[s]}return e}function td(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function e0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Jd={clone:Js,merge:wn},t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=e0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yc=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zs=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends zs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Kt=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mc=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function i0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function nd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function s0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wc=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sh:r=e,o=2*t-n;break;case wh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sh:a=e,c=2*n-t;break;case wh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),w=x*x,m=w*x,u=-f*m+2*f*w-f*x,b=(1+f)*m+(-1.5-2*f)*w+(-.5+f)*x+1,_=(-1-p)*m+(1.5+p)*w+.5*x,v=p*m-p*w;for(let M=0;M!==o;++M)r[M]=u*a[h+M]+b*a[l+M]+_*a[c+M]+v*a[d+M];return r}},Tc=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},Ac=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ec=class extends vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(s-t),w=1-x;for(let m=0;m!==o;++m)r[m]=a[l+m]*w+a[c+m]*x;return r}let f=o*2,p=e-1;for(let x=0;x!==o;++x){let w=a[l+x],m=a[c+x],u=p*f+x*2,b=d[u],_=d[u+1],v=e*f+x*2,M=h[v],T=h[v+1],g=a0(n,t,b,M,s);r[x]=Zd(g,w,_,T,m)}return r}};function Zd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function r0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function a0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Zd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=r0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ta(e.settings)&&(n.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Us:t=this.InterpolantFactoryMethodLinear;break;case rc:t=this.InterpolantFactoryMethodSmooth;break;case yh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Us;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return yh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ta(this.settings)&&(id(this.settings.inTangents,e),id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ta(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ze("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&bg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,f=d-n,p=d+n;for(let x=0;x!==n;++x){let w=t[d+x];if(w!==t[f+x]||w!==t[p+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function id(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function sd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Us;var qi=class extends On{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Fs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="color";var Xi=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Xi.prototype.ValueTypeName="number";var Rc=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ft.slerpFlat(r,0,a,l-o,a,l,c);return r}},ji=class extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}};ji.prototype.ValueTypeName="quaternion";ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends On{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Fs;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="vector";var ja=class{constructor(e="",t=-1,n=[],s=Ud){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(c0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(On.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=i0(c);c=nd(c,1,h),l=nd(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Xi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let d=h[1],f=s[d];f||(s[d]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function o0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xi;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return Xa;case"quaternion":return ji;case"bool":case"boolean":return qi;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function c0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=o0(i.type);if(i.times===void 0){let n=[],s=[];s0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ta(i.settings)&&(t.settings={inTangents:ds(i.settings.inTangents,Float32Array),outTangents:ds(i.settings.outTangents,Float32Array)}),t}var gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(rd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!rd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function rd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Cc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],x=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qd=new Cc,_i=class{constructor(e){this.manager=e!==void 0?e:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_i.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vi={},Ah=class extends Error{constructor(e,t){super(e),this.response=t}},kr=class extends _i{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Vi[e]!==void 0){Vi[e].push({onLoad:t,onProgress:n,onError:s});return}Vi[e]=[],Vi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Vi[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,x=p!==0,w=0,m=new ReadableStream({start(u){b();function b(){d.read().then(({done:_,value:v})=>{if(_)u.close();else{w+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:x,loaded:w,total:p});for(let T=0,g=h.length;T<g;T++){let y=h[T];y.onProgress&&y.onProgress(M)}u.enqueue(v),b()}},_=>{u.error(_)})}}});return new Response(m)}else throw new Ah(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(x=>p.decode(x))}}}).then(l=>{gi.add(`file:${e}`,l);let h=Vi[e];delete Vi[e];for(let d=0,f=h.length;d<f;d++){let p=h[d];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Vi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Vi[e];for(let d=0,f=h.length;d<f;d++){let p=h[d];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yr=new WeakMap,Pc=class extends _i{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=yr.get(a);d===void 0&&(d=[],yr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Rr("img");function c(){h(),t&&t(this);let d=yr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onLoad&&p.onLoad(this)}yr.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),gi.remove(`image:${e}`);let f=yr.get(this)||[];for(let p=0;p<f.length;p++){let x=f[p];x.onError&&x.onError(d)}yr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ka=class extends _i{constructor(e){super(e)}load(e,t,n,s){let r=new sn,a=new Pc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Gs=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ya=class extends Gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xh=new De,ad=new G,od=new G,Br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Un,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(ad),od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(od),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Er||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ic=new G,sc=new Ft,mi=new G,Ja=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ic,sc,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ic,sc,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fs=new G,cd=new Ke,ld=new Ke,Xt=class extends Ja{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,cd,ld),t.subVectors(ld,cd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Aa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eh=class extends Br{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Os*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Za=class extends Gs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Rh=class extends Br{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},Vs=class extends Gs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yi=class extends Ja{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ch=class extends Br{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Ch}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Qa=class extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vh=new WeakMap,$a=class extends _i{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{vh.has(a)===!0?(s&&s(vh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return gi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),vh.set(c,l),gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mr=-90,Sr=1,zr=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(Mr,Sr,e,t);s.layers=this.layers,this.add(s);let r=new Xt(Mr,Sr,e,t);r.layers=this.layers,this.add(r);let a=new Xt(Mr,Sr,e,t);a.layers=this.layers,this.add(a);let o=new Xt(Mr,Sr,e,t);o.layers=this.layers,this.add(o);let c=new Xt(Mr,Sr,e,t);c.layers=this.layers,this.add(c);let l=new Xt(Mr,Sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ic=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uu="\\[\\]\\.:\\/",l0=new RegExp("["+uu+"]","g"),fu="[^"+uu+"]",h0="[^"+uu.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",fu),f0=/(WCOD+)?/.source.replace("WCOD",h0),d0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),p0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),m0=new RegExp("^"+u0+f0+d0+p0+"$"),g0=["material","materials","bones","map"],Ph=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l0,"")}static parseTrackName(e){let t=m0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Ph;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);var hd=new De,eo=class{constructor(e,t,n=0,s=1/0){this.ray=new ms(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hd),this}intersectObject(e,t=!0,n=[]){return Ih(e,this,n,t),n.sort(ud),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ih(e[s],this,n,t);return n.sort(ud),n}};function ud(i,e){return i.distance-e.distance}function Ih(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ih(r[a],e,t,!0)}}var Lh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function du(i,e,t,n){let s=b0(n);switch(t){case Qh:return i*e;case Bc:return i*e/s.components*s.byteLength;case zc:return i*e/s.components*s.byteLength;case bs:return i*e*2/s.components*s.byteLength;case Gc:return i*e*2/s.components*s.byteLength;case $h:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case Vc:return i*e*4/s.components*s.byteLength;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:case Xc:return Math.max(i,16)*Math.max(e,8)/4;case Hc:case qc:return Math.max(i,8)*Math.max(e,8)/2;case jc:case Kc:case Jc:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yc:case ro:case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gl:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ao:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b0(i){switch(i){case kn:case Kh:return{byteLength:1,components:1};case qr:case Yh:case ui:return{byteLength:2,components:1};case Oc:case kc:return{byteLength:2,components:4};case qn:case Uc:case Xn:return{byteLength:4,components:1};case Jh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _p(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function v0(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<d.length;p++){let x=d[f],w=d[p];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++f,d[f]=w)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let w=d[p];i.bufferSubData(l,w.start*h.BYTES_PER_ELEMENT,h,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,M0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,N0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,eb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tb=`#ifdef USE_ENVMAP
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
#endif`,nb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ib=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ab=`#ifdef USE_GRADIENTMAP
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
}`,ob=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hb=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,ub=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gb=`PhysicalMaterial material;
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
#endif`,bb=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xb=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,_b=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ab=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cb=`#if defined( USE_POINTS_UV )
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
#endif`,Pb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ib=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Db=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fb=`#ifdef USE_MORPHTARGETS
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
#endif`,Ub=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ob=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vb=`#ifdef USE_NORMALMAP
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
#endif`,Hb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$b=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sx=`float getShadowMask() {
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
}`,rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_x=`uniform sampler2D t2D;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Ex=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`uniform float scale;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Fx=`#define LAMBERT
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
}`,Ux=`#define LAMBERT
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
}`,Ox=`#define MATCAP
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
}`,kx=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,zx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Vx=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,Wx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Xx=`#define TOON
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
}`,jx=`uniform float size;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Jx=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:_0,alphahash_pars_fragment:y0,alphamap_fragment:M0,alphamap_pars_fragment:S0,alphatest_fragment:w0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:E0,batching_pars_vertex:R0,batching_vertex:C0,begin_vertex:P0,beginnormal_vertex:I0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:N0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:U0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:k0,color_fragment:B0,color_pars_fragment:z0,color_pars_vertex:G0,color_vertex:V0,common:H0,defaultnormal_vertex:W0,displacementmap_pars_vertex:q0,displacementmap_vertex:X0,emissivemap_fragment:j0,emissivemap_pars_fragment:K0,colorspace_fragment:Y0,colorspace_pars_fragment:J0,envmap_fragment:Z0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:$0,envmap_pars_vertex:eb,envmap_physical_pars_fragment:ub,envmap_vertex:tb,fog_vertex:nb,fog_pars_vertex:ib,fog_fragment:sb,fog_pars_fragment:rb,gradientmap_pars_fragment:ab,lightmap_pars_fragment:ob,lights_lambert_fragment:cb,lights_lambert_pars_fragment:lb,lights_pars_begin:hb,lights_toon_fragment:fb,lights_toon_pars_fragment:db,lights_phong_fragment:pb,lights_phong_pars_fragment:mb,lights_physical_fragment:gb,lights_physical_pars_fragment:bb,lights_fragment_begin:xb,lights_fragment_maps:vb,lights_fragment_end:_b,lightprobes_pars_fragment:yb,logdepthbuf_fragment:Mb,logdepthbuf_pars_fragment:Sb,logdepthbuf_pars_vertex:wb,logdepthbuf_vertex:Tb,map_fragment:Ab,map_pars_fragment:Eb,map_particle_fragment:Rb,map_particle_pars_fragment:Cb,metalnessmap_fragment:Pb,metalnessmap_pars_fragment:Ib,morphinstance_vertex:Lb,morphcolor_vertex:Db,morphnormal_vertex:Nb,morphtarget_pars_vertex:Fb,morphtarget_vertex:Ub,normal_fragment_begin:Ob,normal_fragment_maps:kb,normal_pars_fragment:Bb,normal_pars_vertex:zb,normal_vertex:Gb,normalmap_pars_fragment:Vb,clearcoat_normal_fragment_begin:Hb,clearcoat_normal_fragment_maps:Wb,clearcoat_pars_fragment:qb,iridescence_pars_fragment:Xb,opaque_fragment:jb,packing:Kb,premultiplied_alpha_fragment:Yb,project_vertex:Jb,dithering_fragment:Zb,dithering_pars_fragment:Qb,roughnessmap_fragment:$b,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:tx,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:sx,skinbase_vertex:rx,skinning_pars_vertex:ax,skinning_vertex:ox,skinnormal_vertex:cx,specularmap_fragment:lx,specularmap_pars_fragment:hx,tonemapping_fragment:ux,tonemapping_pars_fragment:fx,transmission_fragment:dx,transmission_pars_fragment:px,uv_pars_fragment:mx,uv_pars_vertex:gx,uv_vertex:bx,worldpos_vertex:xx,background_vert:vx,background_frag:_x,backgroundCube_vert:yx,backgroundCube_frag:Mx,cube_vert:Sx,cube_frag:wx,depth_vert:Tx,depth_frag:Ax,distance_vert:Ex,distance_frag:Rx,equirect_vert:Cx,equirect_frag:Px,linedashed_vert:Ix,linedashed_frag:Lx,meshbasic_vert:Dx,meshbasic_frag:Nx,meshlambert_vert:Fx,meshlambert_frag:Ux,meshmatcap_vert:Ox,meshmatcap_frag:kx,meshnormal_vert:Bx,meshnormal_frag:zx,meshphong_vert:Gx,meshphong_frag:Vx,meshphysical_vert:Hx,meshphysical_frag:Wx,meshtoon_vert:qx,meshtoon_frag:Xx,points_vert:jx,points_frag:Kx,shadow_vert:Yx,shadow_frag:Jx,sprite_vert:Zx,sprite_frag:Qx},Pe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ti={basic:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:wn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:wn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:wn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:wn([Pe.points,Pe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:wn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:wn([Pe.common,Pe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:wn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:wn([Pe.sprite,Pe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:wn([Pe.common,Pe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:wn([Pe.lights,Pe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Ti.physical={uniforms:wn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var yl={r:0,b:0,g:0},$x=new De,yp=new tt;yp.set(-1,0,0,0,1,0,0,0,1);function ev(i,e,t,n,s,r){let a=new Fe(0),o=s===!0?0:1,c,l,h=null,d=0,f=null;function p(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let v=b.backgroundBlurriness>0;_=e.get(_,v)}return _}function x(b){let _=!1,v=p(b);v===null?m(a,o):v&&v.isColor&&(m(v,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(b,_){let v=p(_);v&&v.isCubeTexture?(l===void 0&&(l=new Pt(new ti(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Js(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($x.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yp),l.material.toneMapped=at.getTransfer(v.colorSpace)!==wt,(h!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Pt(new yn(2,2),new Mn({name:"BackgroundMaterial",uniforms:Js(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=at.getTransfer(v.colorSpace)!==wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,_){b.getRGB(yl,hu(i)),t.buffers.color.setClear(yl.r,yl.g,yl.b,_,r)}function u(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:x,addToRenderList:w,dispose:u}}function tv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,P,L,I,z){let k=!1,B=d(C,I,L,P);r!==B&&(r=B,l(r.object)),k=p(C,I,L,z),k&&x(C,I,L,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,v(C,P,L,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,P,L,I){let z=I.wireframe===!0,k=n[P.id];k===void 0&&(k={},n[P.id]=k);let B=C.isInstancedMesh===!0?C.id:0,Q=k[B];Q===void 0&&(Q={},k[B]=Q);let q=Q[L.id];q===void 0&&(q={},Q[L.id]=q);let O=q[z];return O===void 0&&(O=f(c()),q[z]=O),O}function f(C){let P=[],L=[],I=[];for(let z=0;z<t;z++)P[z]=0,L[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:I,object:C,attributes:{},index:null}}function p(C,P,L,I){let z=r.attributes,k=P.attributes,B=0,Q=L.getAttributes();for(let q in Q)if(Q[q].location>=0){let Y=z[q],oe=k[q];if(oe===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(oe=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(oe=C.instanceColor)),Y===void 0||Y.attribute!==oe||oe&&Y.data!==oe.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function x(C,P,L,I){let z={},k=P.attributes,B=0,Q=L.getAttributes();for(let q in Q)if(Q[q].location>=0){let Y=k[q];Y===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor));let oe={};oe.attribute=Y,Y&&Y.data&&(oe.data=Y.data),z[q]=oe,B++}r.attributes=z,r.attributesNum=B,r.index=I}function w(){let C=r.newAttributes;for(let P=0,L=C.length;P<L;P++)C[P]=0}function m(C){u(C,0)}function u(C,P){let L=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;L[C]=1,I[C]===0&&(i.enableVertexAttribArray(C),I[C]=1),z[C]!==P&&(i.vertexAttribDivisor(C,P),z[C]=P)}function b(){let C=r.newAttributes,P=r.enabledAttributes;for(let L=0,I=P.length;L<I;L++)P[L]!==C[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function _(C,P,L,I,z,k,B){B===!0?i.vertexAttribIPointer(C,P,L,z,k):i.vertexAttribPointer(C,P,L,I,z,k)}function v(C,P,L,I){w();let z=I.attributes,k=L.getAttributes(),B=P.defaultAttributeValues;for(let Q in k){let q=k[Q];if(q.location>=0){let O=z[Q];if(O===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(O=C.instanceColor)),O!==void 0){let Y=O.normalized,oe=O.itemSize,fe=e.get(O);if(fe===void 0)continue;let Z=fe.buffer,J=fe.type,te=fe.bytesPerElement,he=J===i.INT||J===i.UNSIGNED_INT||O.gpuType===Uc;if(O.isInterleavedBufferAttribute){let ae=O.data,ue=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Ge=O.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Re=0;Re<q.locationSize;Re++)u(q.location+Re,ae.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Re=0;Re<q.locationSize;Re++)m(q.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Re=0;Re<q.locationSize;Re++)_(q.location+Re,oe/q.locationSize,J,Y,ue*te,(Ge+oe/q.locationSize*Re)*te,he)}else{if(O.isInstancedBufferAttribute){for(let ae=0;ae<q.locationSize;ae++)u(q.location+ae,O.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ae=0;ae<q.locationSize;ae++)m(q.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ae=0;ae<q.locationSize;ae++)_(q.location+ae,oe/q.locationSize,J,Y,oe*te,oe/q.locationSize*ae*te,he)}}else if(B!==void 0){let Y=B[Q];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(q.location,Y);break;case 3:i.vertexAttrib3fv(q.location,Y);break;case 4:i.vertexAttrib4fv(q.location,Y);break;default:i.vertexAttrib1fv(q.location,Y)}}}}b()}function M(){A();for(let C in n){let P=n[C];for(let L in P){let I=P[L];for(let z in I){let k=I[z];for(let B in k)h(k[B].object),delete k[B];delete I[z]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let L in P){let I=P[L];for(let z in I){let k=I[z];for(let B in k)h(k[B].object),delete k[B];delete I[z]}}delete n[C.id]}function g(C){for(let P in n){let L=n[P];for(let I in L){let z=L[I];if(z[C.id]===void 0)continue;let k=z[C.id];for(let B in k)h(k[B].object),delete k[B];delete z[C.id]}}}function y(C){for(let P in n){let L=n[P],I=C.isInstancedMesh===!0?C.id:0,z=L[I];if(z!==void 0){for(let k in z){let B=z[k];for(let Q in B)h(B[Q].object),delete B[Q];delete z[k]}delete L[I],Object.keys(L).length===0&&delete n[P]}}}function A(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:w,enableAttribute:m,disableUnusedAttributes:b}}function nv(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let p=0;p<h;p++)f+=l[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function iv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Bn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let y=g===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==kn&&g!==Xn&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,maxSamples:M,samples:T}}function sv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Wn,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let x=d.clippingPlanes,w=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,_=b*4,v=u.clippingState||null;c.value=v,v=h(x,f,_,p);for(let M=0;M!==_;++M)v[M]=t[M];u.clippingState=v,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,x){let w=d!==null?d.length:0,m=null;if(w!==0){if(m=c.value,x!==!0||m===null){let u=p+w*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let _=0,v=p;_!==w;++_,v+=4)a.copy(d[_]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,m}}var uo=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ba(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:qs});r.uniforms.tEquirect.value=t;let a=new Pt(s,r),o=t.minFilter;return t.minFilter===Sn&&(t.minFilter=Mt),new zr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$d=256,rv=3,av=20,Mp=256,Sp=16,ov=3,cv=new G,lv=new Fe,Sl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zr(1,10,null),this._boxMesh=new Pt(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=cv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,x=c.autoClearStencil,w=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,w===null&&(e.background=c.getClearColor(lv));let m=new zr(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=x,e.background=w,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($d,ou(e))}_fromTexture(e,t){e.mapping===js||e.mapping===Hr?this._setSize(e.image.length===0?$d:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ep(e,!1,!1),n=Math.log2(e)-rv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ep(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===js||e.mapping===Hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hv(),this._integrationMaterial=uv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Sp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ov)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Mp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function ep(i,e,t){return new uo(i,{minFilter:Sn,generateMipmaps:e,type:ui,colorSpace:Pn,depthBuffer:t})}function fo(i,e,t){return new Mn({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:mn,blending:qs,depthTest:!1,depthWrite:!1})}function hv(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mp}u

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
	`)}function uv(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sp}},`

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
	`)}function fv(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${av}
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
	`)}function tp(){return fo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(){return fo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Dc||p===Nc)if(e.has(f)){let x=e.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let w=new uo(x.height);return w.fromEquirectangularTexture(i,f),e.set(f,w),f.addEventListener("dispose",l),o(w.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,x=p===Dc||p===Nc,w=p===js||p===Hr;if(x||w){let m=t.get(f),u=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return n===null&&(n=new Sl(i)),m=x?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return x&&b&&b.height>0||w&&b&&c(b)?(n===null&&(n=new Sl(i)),m=x?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===Dc?f.mapping=js:p===Nc&&(f.mapping=Hr),f}function c(f){let p=0,x=6;for(let w=0;w<x;w++)f[w]!==void 0&&p++;return p===x}function l(f){let p=f.target;p.removeEventListener("dispose",l);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function pv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ns("WebGLRenderer: "+n+" extension not supported."),s}}}function mv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let w=r.get(x);w&&(e.remove(w),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function h(x){let w=x.attributes;for(let m in w)e.update(w[m],i.ARRAY_BUFFER)}function d(x){let w=x.index,m=x.attributes.position,u=0;if(m===void 0)return;let b=w!==null?w.array.length:m.array.length/3-1,_=m.count>=65535?Da:La,v=new _(Math.ceil(b/3)*6,1),M=v.array;if(w!==null){let g=w.array;u=w.version;for(let y=0,A=0;y<b;y+=3){let S=g[y+0],C=g[y+1],P=g[y+2];M[A++]=S,M[A++]=C,M[A++]=C,M[A++]=P,M[A++]=P,M[A++]=S}}else{u=m.version;for(let g=0,y=0;g<b;g+=3){let A=g+0,S=g+1,C=g+2;M[y++]=A,M[y++]=S,M[y++]=S,M[y++]=C,M[y++]=C,M[y++]=A}}v.version=u;let T=r.get(x);T&&e.remove(T),r.set(x,v)}function f(x){let w=r.get(x);if(w){let m=x.index;m!==null&&w.version<m.version&&d(x)}else d(x);return r.get(x)}function p(){for(let x in s){let w=s[x].deref();w!==void 0&&c(w)}}return{get:l,update:h,getWireframeAttribute:f,dispose:p}}function gv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*a,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let w=0;for(let m=0;m<p;m++)w+=f[m];t.update(w,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function bv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xv(i,e,t){let n=new WeakMap,s=new At;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let A=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;p===!0&&(_=1),x===!0&&(_=2),w===!0&&(_=3);let v=o.attributes.position.count*_,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*M*4*d),g=new Pa(T,v,M,d);g.type=Xn,g.needsUpdate=!0;let y=_*4;for(let S=0;S<d;S++){let C=m[S],P=u[S],L=b[S],I=v*M*4*S;for(let z=0;z<C.count;z++){let k=z*y;p===!0&&(s.fromBufferAttribute(C,z),T[I+k+0]=s.x,T[I+k+1]=s.y,T[I+k+2]=s.z,T[I+k+3]=0),x===!0&&(s.fromBufferAttribute(P,z),T[I+k+4]=s.x,T[I+k+5]=s.y,T[I+k+6]=s.z,T[I+k+7]=0),w===!0&&(s.fromBufferAttribute(L,z),T[I+k+8]=s.x,T[I+k+9]=s.y,T[I+k+10]=s.z,T[I+k+11]=L.itemSize===4?s.w:1)}}f={count:d,texture:g,size:new Ke(v,M)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let w=0;w<l.length;w++)p+=l[w];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vv(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,f=e.get(l,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var _v={[Bh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[Gh]:"CINEON_TONE_MAPPING",[Vh]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[qh]:"NEUTRAL_TONE_MAPPING",[Hh]:"CUSTOM_TONE_MAPPING"};function yv(i,e,t,n,s,r){let a=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new yt;h.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new et([0,2,0,0,2,0],2));let d=new yc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Pt(h,d),p=new Yi(-1,1,1,-1,0,1),x=null,w=null,m=!1,u,b=null,_=[],v=!1;this.setSize=function(M,T){a.setSize(M,T),o!==null&&o.setSize(M,T),c!==null&&c.setSize(M,T);for(let g=0;g<_.length;g++){let y=_[g];y.setSize&&y.setSize(M,T)}},this.setEffects=function(M){_=M,v=_.length>0&&_[0].isRenderPass===!0;let T=a.width,g=a.height;_.length>0&&o===null&&(o=new pn(T,g,{type:ui,depthBuffer:!1,stencilBuffer:!1}),c=new pn(T,g,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&_.some(A=>A.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&l===null&&(l=new ci(T,g),r===!0&&(l.format=Zi,l.type=Ys)),a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let A=0;A<_.length;A++){let S=_[A];S.setSize&&S.setSize(T,g),y&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(l)}},this.begin=function(M,T){if(m||M.toneMapping===Mi&&_.length===0)return!1;if(b=T,T!==null){let g=T.width,y=T.height;(a.width!==g||a.height!==y)&&this.setSize(g,y)}return v===!1&&M.setRenderTarget(a),u=M.toneMapping,M.toneMapping=Mi,!0},this.hasRenderPass=function(){return v},this.end=function(M,T){M.toneMapping=u,m=!0;let g=a,y=o;for(let A=0;A<_.length;A++){let S=_[A];S.enabled!==!1&&(S.render(M,y,g,T),S.needsSwap!==!1&&(g=y,y=y===o?c:o))}if(x!==M.outputColorSpace||w!==M.toneMapping){x=M.outputColorSpace,w=M.toneMapping,d.defines={},at.getTransfer(x)===wt&&(d.defines.SRGB_TRANSFER="");let A=_v[w];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,M.setRenderTarget(b),M.render(f,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var wp=new sn,Tp=new ci(1,1),Ap=new Ga(1),Ep=new Pa,Rp=new gc,Cp=new Ba,ip=[],sp=[],rp=new Float32Array(16),ap=new Float32Array(9),op=new Float32Array(4);function Kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ip[s];if(r===void 0&&(r=new Float32Array(s),ip[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tl(i,e){let t=sp[e];t===void 0&&(t=new Int32Array(e),sp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;op.set(n),i.uniformMatrix2fv(this.addr,!1,op),on(t,n)}}function Ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;ap.set(n),i.uniformMatrix3fv(this.addr,!1,ap),on(t,n)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;rp.set(n),i.uniformMatrix4fv(this.addr,!1,rp),on(t,n)}}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function Dv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function Al(i){return i.version===0&&(i.compareFunction=iu,i.needsUpdate=!0),i}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Al(Tp):r=wp,t.setTexture2D(e||r,s)}function kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rp,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Al(Ap):r=Cp,t.setTextureCube(e||r,s)}function zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ep,s)}function Gv(i){switch(i){case 5126:return Mv;case 35664:return Sv;case 35665:return wv;case 35666:return Tv;case 35674:return Av;case 35675:return Ev;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Pv;case 35668:case 35672:return Iv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Fv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return zv}}function Vv(i,e){i.uniform1fv(this.addr,e)}function Hv(i,e){let t=Kr(e,this.size,2);i.uniform2fv(this.addr,t)}function Wv(i,e){let t=Kr(e,this.size,3);i.uniform3fv(this.addr,t)}function qv(i,e){let t=Kr(e,this.size,4);i.uniform4fv(this.addr,t)}function Xv(i,e){let t=Kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jv(i,e){let t=Kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kv(i,e){let t=Kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yv(i,e){i.uniform1iv(this.addr,e)}function Jv(i,e){i.uniform2iv(this.addr,e)}function Zv(i,e){i.uniform3iv(this.addr,e)}function Qv(i,e){i.uniform4iv(this.addr,e)}function $v(i,e){i.uniform1uiv(this.addr,e)}function e_(i,e){i.uniform2uiv(this.addr,e)}function t_(i,e){i.uniform3uiv(this.addr,e)}function n_(i,e){i.uniform4uiv(this.addr,e)}function i_(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Al(Tp):a=wp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function s_(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Rp,r[a])}function r_(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Al(Ap):a=Cp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function a_(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ep,r[a])}function o_(i){switch(i){case 5126:return Vv;case 35664:return Hv;case 35665:return Wv;case 35666:return qv;case 35674:return Xv;case 35675:return jv;case 35676:return Kv;case 5124:case 35670:return Yv;case 35667:case 35671:return Jv;case 35668:case 35672:return Zv;case 35669:case 35673:return Qv;case 5125:return $v;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gv(t.type)}},bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function cp(i,e){i.seq.push(e),i.map[e.id]=e}function c_(i,e,t){let n=i.name,s=n.length;for(pu.lastIndex=0;;){let r=pu.exec(n),a=pu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){cp(t,l===void 0?new gu(o,i,e):new bu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new xu(o),cp(t,d)),t=d}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);c_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function lp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l_=37297,h_=0;function u_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var hp=new tt;function f_(i){at._getMatrix(hp,at.workingColorSpace,i);let e=`mat3( ${hp.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Ra:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function up(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+u_(i.getShaderSource(e),o)}else return r}function d_(i,e){let t=f_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p_={[Bh]:"Linear",[zh]:"Reinhard",[Gh]:"Cineon",[Vh]:"ACESFilmic",[Wh]:"AgX",[qh]:"Neutral",[Hh]:"Custom"};function m_(i,e){let t=p_[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ml=new G;function g_(){at.getLuminanceCoefficients(Ml);let i=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function x_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function v_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ho(i){return i!==""}function fp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var __=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(i){return i.replace(__,y_)}function y_(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vu(t)}var M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pp(i){return i.replace(M_,S_)}function S_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var w_={[Ws]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function T_(i){return w_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A_={[Hr]:"ENVMAP_MODE_REFRACTION"};function E_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R_={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function C_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":R_[i.combine]||"ENVMAP_BLENDING_NONE"}function P_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=T_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=E_(t),d=C_(t),f=b_(t),p=x_(r),x=s.createProgram(),w,m,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ho).join(`
`),w.length>0&&(w+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(w=[mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Mi?m_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,d_("linearToOutputTexel",t.outputColorSpace),g_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),a=vu(a),a=fp(a,t),a=dp(a,t),o=vu(o),o=fp(o,t),o=dp(o,t),a=pp(a),o=pp(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,w=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,m=["#define varying in",t.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=u+w+a,_=u+m+o,v=lp(s,s.VERTEX_SHADER,b),M=lp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,v),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(S){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(M)||"",I=C.trim(),z=P.trim(),k=L.trim(),B=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,v,M);else{let q=up(s,v,"vertex"),O=up(s,M,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+I+`
`+q+`
`+O)}else I!==""?Ve("WebGLProgram: Program Info Log:",I):(z===""||k==="")&&(Q=!1);Q&&(S.diagnostics={runnable:B,programLog:I,vertexShader:{log:z,prefix:w},fragmentShader:{log:k,prefix:m}})}s.deleteShader(v),s.deleteShader(M),g=new jr(s,x),y=v_(s,x)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,l_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=M,this}var I_=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=I_++,this.code=e,this.usedTimes=0}};function L_(i){return i===bs||i===ro||i===ao}function D_(i,e,t,n,s,r){let a=new Ir,o=new _u,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,y,A,S,C,P){let L=S.fog,I=C.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?S.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=e.get(g.envMap||z,k),Q=f[g.type],q=n.precision;g.precision!==null&&(q=n.getMaxPrecision(g.precision),q!==g.precision&&Ve("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let O=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Y=O!==void 0?O.length:0,oe=0;I.morphAttributes.position!==void 0&&(oe=1),I.morphAttributes.normal!==void 0&&(oe=2),I.morphAttributes.color!==void 0&&(oe=3);let fe,Z,J,te;if(Q){let Te=Ti[Q];fe=Te.vertexShader,Z=Te.fragmentShader}else{fe=g.vertexShader,Z=g.fragmentShader;let Te=o.getVertexShaderStage(g),lt=o.getFragmentShaderStage(g);o.update(g,Te,lt),J=Te.id,te=lt.id}let he=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),ue=C.isInstancedMesh===!0,Ge=C.isBatchedMesh===!0,Re=!!g.map,Ie=!!g.matcap,Oe=!!B,Ne=Oe&&B.isPMREMTexture===!0,xt=!!g.aoMap,He=!!g.lightMap,Qe=!!g.bumpMap&&g.wireframe===!1,ct=!!g.normalMap,qe=!!g.displacementMap,dt=!!g.emissiveMap,nt=!!g.metalnessMap,vt=!!g.roughnessMap,it=g.anisotropy>0,W=g.clearcoat>0,zt=g.diffuseRoughness>0,pt=g.dispersion>0,_t=g.retroreflectivity>0,we=g.iridescence>0,mt=g.sheen>0,ke=g.transmission>0,je=it&&!!g.anisotropyMap,D=W&&!!g.clearcoatMap,R=W&&!!g.clearcoatNormalMap,j=W&&!!g.clearcoatRoughnessMap,me=zt&&!!g.diffuseRoughnessMap,re=we&&!!g.iridescenceMap,xe=we&&!!g.iridescenceThicknessMap,ve=mt&&!!g.sheenColorMap,ee=mt&&!!g.sheenRoughnessMap,ie=!!g.specularMap,pe=!!g.specularColorMap,N=!!g.specularIntensityMap,$=ke&&!!g.transmissionMap,ne=ke&&!!g.thicknessMap,Se=!!g.gradientMap,le=!!g.alphaMap,Me=g.alphaTest>0,Be=!!g.alphaHash,Ye=!!g.extensions,ge=Mi;g.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(ge=i.toneMapping);let ze=Ne?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,$e={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:fe,fragmentShader:Z,defines:g.defines,customVertexShaderID:J,customFragmentShaderID:te,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:Ge,batchingColor:Ge&&C._colorsTexture!==null,instancing:ue,instancingColor:ue&&C.instanceColor!==null,instancingMorph:ue&&C.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Re,matcap:Ie,envMap:Oe,envMapMode:Oe&&B.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?ze.length-1:null,envMapSize:Ne?ze[0].width:null,aoMap:xt,lightMap:He,bumpMap:Qe,normalMap:ct,displacementMap:qe,emissiveMap:dt,normalMapObjectSpace:ct&&g.normalMapType===kd,normalMapTangentSpace:ct&&g.normalMapType===co,packedNormalMap:ct&&g.normalMapType===co&&L_(g.normalMap.format),metalnessMap:nt,roughnessMap:vt,anisotropy:it,anisotropyMap:je,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:j,diffuseRoughness:zt,diffuseRoughnessMap:me,dispersion:pt,retroreflection:_t,iridescence:we,iridescenceMap:re,iridescenceThicknessMap:xe,sheen:mt,sheenColorMap:ve,sheenRoughnessMap:ee,specularMap:ie,specularColorMap:pe,specularIntensityMap:N,transmission:ke,transmissionMap:$,thicknessMap:ne,gradientMap:Se,opaque:g.transparent===!1&&g.blending===Vr&&g.alphaToCoverage===!1,alphaMap:le,alphaTest:Me,alphaHash:Be,combine:g.combine,mapUv:Re&&p(g.map.channel),aoMapUv:xt&&p(g.aoMap.channel),lightMapUv:He&&p(g.lightMap.channel),bumpMapUv:Qe&&p(g.bumpMap.channel),normalMapUv:ct&&p(g.normalMap.channel),displacementMapUv:qe&&p(g.displacementMap.channel),emissiveMapUv:dt&&p(g.emissiveMap.channel),metalnessMapUv:nt&&p(g.metalnessMap.channel),roughnessMapUv:vt&&p(g.roughnessMap.channel),anisotropyMapUv:je&&p(g.anisotropyMap.channel),clearcoatMapUv:D&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(g.sheenRoughnessMap.channel),specularMapUv:ie&&p(g.specularMap.channel),specularColorMapUv:pe&&p(g.specularColorMap.channel),specularIntensityMapUv:N&&p(g.specularIntensityMap.channel),transmissionMapUv:$&&p(g.transmissionMap.channel),thicknessMapUv:ne&&p(g.thicknessMap.channel),alphaMapUv:le&&p(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ct||it),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Re||le),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&ct===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:oe,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:P.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:Re&&g.map.isVideoTexture===!0&&at.getTransfer(g.map.colorSpace)===wt,decodeVideoTextureEmissive:dt&&g.emissiveMap.isVideoTexture===!0&&at.getTransfer(g.emissiveMap.colorSpace)===wt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ot,flipSided:g.side===mn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ye&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&g.extensions.multiDraw===!0||Ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function w(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)y.push(A),y.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(m(y,g),u(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function m(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function u(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function b(g){let y=f[g.type],A;if(y){let S=Ti[y];A=Jd.clone(S.uniforms)}else A=g.uniforms;return A}function _(g,y){let A=h.get(y);return A!==void 0?++A.usedTimes:(A=new P_(i,y,g,s),l.push(A),h.set(y,A)),A}function v(g){if(--g.usedTimes===0){let y=l.indexOf(g);l[y]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function M(g){o.remove(g)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:w,getUniforms:b,acquireProgram:_,releaseProgram:v,releaseShaderCache:M,programs:l,dispose:T}}function N_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,x,w,m,u){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:p,material:x,materialVariant:a(f),groupOrder:w,renderOrder:f.renderOrder,z:m,group:u},i[e]=b):(b.id=f.id,b.object=f,b.geometry=p,b.material=x,b.materialVariant=a(f),b.groupOrder=w,b.renderOrder=f.renderOrder,b.z=m,b.group=u),e++,b}function c(f,p,x,w,m,u,b){b.reversedDepth===!0&&(m=-m);let _=o(f,p,x,w,m,u);x.transmission>0?n.push(_):x.transparent===!0?s.push(_):t.push(_)}function l(f,p,x,w,m,u){let b=o(f,p,x,w,m,u);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function h(f,p){t.length>1&&t.sort(f||F_),n.length>1&&n.sort(p||gp),s.length>1&&s.sort(p||gp)}function d(){for(let f=e,p=i.length;f<p;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function U_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new bp,i.set(n,[a])):s>=r.length?(a=new bp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function O_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Fe};break;case"SpotLight":t={position:new G,direction:new G,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function k_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var B_=0;function z_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G_(i){let e=new O_,t=k_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new De,a=new De;function o(l){let h=0,d=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let p=0,x=0,w=0,m=0,u=0,b=0,_=0,v=0,M=0,T=0,g=0,y=0,A=0,S=0;l.sort(z_);for(let P=0,L=l.length;P<L;P++){let I=l[P],z=I.color,k=I.intensity,B=I.distance,Q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===bs?Q=I.shadow.map.texture:Q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*k,d+=z.g*k,f+=z.b*k;else if(I.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(I.sh.coefficients[q],k);S++}else if(I.isSunLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,Y=t.get(I);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[x]=Y,n.sunShadowMap[x]=Q;let oe=O.getViewportCount();for(let fe=0;fe<oe;fe++)n.sunShadowMatrix[w+fe]=O.getMatrix(fe),n.sunShadowCascade[w+fe]=O._cascadeData[fe];w+=oe,x++}n.sun[p]=q,p++}else if(I.isDirectionalLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,Y=t.get(I);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=I.shadow.matrix,M++}n.directional[m]=q,m++}else if(I.isSpotLight){let q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(z).multiplyScalar(k),q.distance=B,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[b]=q;let O=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,O.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[b]=O.matrix,I.castShadow){let Y=t.get(I);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.spotShadow[b]=Y,n.spotShadowMap[b]=Q,g++}b++}else if(I.isRectAreaLight){let q=e.get(I);q.color.copy(z).multiplyScalar(k),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=q,_++}else if(I.isPointLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let O=I.shadow,Y=t.get(I);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,Y.shadowCameraNear=O.camera.near,Y.shadowCameraFar=O.camera.far,n.pointShadow[u]=Y,n.pointShadowMap[u]=Q,n.pointShadowMatrix[u]=I.shadow.matrix,T++}n.point[u]=q,u++}else if(I.isHemisphereLight){let q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(k),q.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[v]=q,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==u||C.spotLength!==b||C.rectAreaLength!==_||C.hemiLength!==v||C.numSunShadows!==x||C.numDirectionalShadows!==M||C.numPointShadows!==T||C.numSpotShadows!==g||C.numSpotMaps!==y||C.numLightProbes!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=b,n.rectArea.length=_,n.point.length=u,n.hemi.length=v,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=S,C.sunLength=p,C.directionalLength=m,C.pointLength=u,C.spotLength=b,C.rectAreaLength=_,C.hemiLength=v,C.numSunShadows=x,C.numDirectionalShadows=M,C.numPointShadows=T,C.numSpotShadows=g,C.numSpotMaps=y,C.numLightProbes=S,n.version=B_++)}function c(l,h){let d=0,f=0,p=0,x=0,w=0,m=0,u=h.matrixWorldInverse;for(let b=0,_=l.length;b<_;b++){let v=l[b];if(v.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(u),d++}else if(v.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(u),f++}else if(v.isSpotLight){let M=n.spot[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(u),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(u),x++}else if(v.isRectAreaLight){let M=n.rectArea[w];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(u),a.identity(),r.copy(v.matrixWorld),r.premultiply(u),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),w++}else if(v.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(u),p++}else if(v.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(u),m++}}}return{setup:o,setupView:c,state:n}}function xp(i){let e=new G_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function V_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new xp(i),e.set(s,[o])):r>=a.length?(o=new xp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,q_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],X_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],vp=new De,lo=new G,mu=new G;function j_(i,e,t){let n=new Un,s=new Ke,r=new Ke,a=new At,o=new Mc,c=new Sc,l={},h=t.maxTextureSize,d={[yi]:mn,[mn]:yi,[Ot]:Ot},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:H_,fragmentShader:W_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new yt;x.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Pt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let u=this.type;this.render=function(T,g,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===pd&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let A=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(qs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=u!==this.type;L&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=T.length;I<z;I++){let k=T[I],B=k.shadow;if(B===void 0){Ve("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Q=B.getFrameExtents();s.multiply(Q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Gr){if(k.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new pn(s.x,s.y,{format:bs,type:ui,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new ci(s.x,s.y,Xn),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=Wi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=jt,B.map.depthTexture.magFilter=jt}else k.isPointLight?(B.map=new uo(s.x),B.map.depthTexture=new Ga(s.x,qn)):(B.map=new pn(s.x,s.y),B.map.depthTexture=new ci(s.x,s.y,qn)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=Wi,this.type===Ws?(B.map.depthTexture.compareFunction=q?nu:tu,B.map.depthTexture.minFilter=Mt,B.map.depthTexture.magFilter=Mt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=jt,B.map.depthTexture.magFilter=jt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let O=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,y);let Y=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let oe=0;oe<O;oe++){let fe=B.getCamera(oe);if(k.isPointLight){let Z=B.camera,J=B.matrix,te=k.distance||Z.far;te!==Z.far&&(Z.far=te,Z.updateProjectionMatrix()),lo.setFromMatrixPosition(k.matrixWorld),Z.position.copy(lo),mu.copy(Z.position),mu.add(q_[oe]),Z.up.copy(X_[oe]),Z.lookAt(mu),Z.updateMatrixWorld(),J.makeTranslation(-lo.x,-lo.y,-lo.z),vp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(vp,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(oe);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),P.viewport(a)}n=B.getFrustum(oe),v(g,y,fe,k,Y,this.type)}B.isPointLightShadow!==!0&&this.type===Gr&&b(B,y),B.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(A,S,C)};function b(T,g){let y=e.update(w);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new pn(s.x,s.y,{format:bs,type:ui}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,y,f,w,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,y,p,w,null)}function _(T,g,y,A){let S=null,C=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)S=C;else if(S=y.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let P=S.uuid,L=g.uuid,I=l[P];I===void 0&&(I={},l[P]=I);let z=I[L];z===void 0&&(z=S.clone(),I[L]=z,g.addEventListener("dispose",M)),S=z}if(S.visible=g.visible,S.wireframe=g.wireframe,A===Gr?S.side=g.shadowSide!==null?g.shadowSide:g.side:S.side=g.shadowSide!==null?g.shadowSide:d[g.side],S.alphaMap=g.alphaMap,S.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,S.map=g.map,S.clipShadows=g.clipShadows,S.clippingPlanes=g.clippingPlanes,S.clipIntersection=g.clipIntersection,S.displacementMap=g.displacementMap,S.displacementScale=g.displacementScale,S.displacementBias=g.displacementBias,S.wireframeLinewidth=g.wireframeLinewidth,S.linewidth=g.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=i.properties.get(S);P.light=y}return S}function v(T,g,y,A,S,C){if(T.visible===!1)return;if(T.layers.test(S)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===Gr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let I=e.update(T),z=T.material;if(Array.isArray(z)){let k=I.groups;for(let B=0,Q=k.length;B<Q;B++){let q=k[B],O=z[q.materialIndex];if(O&&O.visible){let Y=_(T,O,A,C);T.onBeforeShadow(i,T,g,y,I,Y,q),i.renderBufferDirect(y,null,I,Y,T,q),T.onAfterShadow(i,T,g,y,I,Y,q)}}}else if(z.visible){let k=_(T,z,A,C);T.onBeforeShadow(i,T,g,y,I,k,null),i.renderBufferDirect(y,null,I,k,T,null),T.onAfterShadow(i,T,g,y,I,k,null)}}let L=T.children;for(let I=0,z=L.length;I<z;I++)v(L[I],g,y,A,S,C)}function M(T){T.target.removeEventListener("dispose",M);for(let y in l){let A=l[y],S=T.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}function K_(i,e){function t(){let N=!1,$=new At,ne=null,Se=new At(0,0,0,0);return{setMask:function(le){ne!==le&&!N&&(i.colorMask(le,le,le,le),ne=le)},setLocked:function(le){N=le},setClear:function(le,Me,Be,Ye,ge){ge===!0&&(le*=Ye,Me*=Ye,Be*=Ye),$.set(le,Me,Be,Ye),Se.equals($)===!1&&(i.clearColor(le,Me,Be,Ye),Se.copy($))},reset:function(){N=!1,ne=null,Se.set(-1,0,0,0)}}}function n(){let N=!1,$=!1,ne=null,Se=null,le=null;return{setReversed:function(Me){if($!==Me){let Be=e.get("EXT_clip_control");Me?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),$=Me;let Ye=le;le=null,this.setClear(Ye)}},getReversed:function(){return $},setTest:function(Me){Me?ae(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Me){ne!==Me&&!N&&(i.depthMask(Me),ne=Me)},setFunc:function(Me){if($&&(Me=Kd[Me]),Se!==Me){switch(Me){case oc:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case fc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Me}},setLocked:function(Me){N=Me},setClear:function(Me){le!==Me&&(le=Me,$&&(Me=1-Me),i.clearDepth(Me))},reset:function(){N=!1,ne=null,Se=null,le=null,$=!1}}}function s(){let N=!1,$=null,ne=null,Se=null,le=null,Me=null,Be=null,Ye=null,ge=null;return{setTest:function(ze){N||(ze?ae(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(ze){$!==ze&&!N&&(i.stencilMask(ze),$=ze)},setFunc:function(ze,$e,Te){(ne!==ze||Se!==$e||le!==Te)&&(i.stencilFunc(ze,$e,Te),ne=ze,Se=$e,le=Te)},setOp:function(ze,$e,Te){(Me!==ze||Be!==$e||Ye!==Te)&&(i.stencilOp(ze,$e,Te),Me=ze,Be=$e,Ye=Te)},setLocked:function(ze){N=ze},setClear:function(ze){ge!==ze&&(i.clearStencil(ze),ge=ze)},reset:function(){N=!1,$=null,ne=null,Se=null,le=null,Me=null,Be=null,Ye=null,ge=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},f={},p=new WeakMap,x=[],w=null,m=!1,u=null,b=null,_=null,v=null,M=null,T=null,g=null,y=new Fe(0,0,0),A=0,S=!1,C=null,P=null,L=null,I=null,z=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=Q>=2);let O=null,Y={},oe=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Z=new At().fromArray(oe),J=new At().fromArray(fe);function te(N,$,ne,Se){let le=new Uint8Array(4),Me=i.createTexture();i.bindTexture(N,Me),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ne;Be++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D($+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return Me}let he={};he[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(Tr),Qe(!1),ct(Dh),ae(i.CULL_FACE),xt(qs);function ae(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ue(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ge(N,$){return f[N]!==$?(i.bindFramebuffer(N,$),f[N]=$,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=$),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Re(N,$){let ne=x,Se=!1;if(N){ne=p.get($),ne===void 0&&(ne=[],p.set($,ne));let le=N.textures;if(ne.length!==le.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Be=le.length;Me<Be;Me++)ne[Me]=i.COLOR_ATTACHMENT0+Me;ne.length=le.length,Se=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ne)}function Ie(N){return w!==N?(i.useProgram(N),w=N,!0):!1}let Oe={[Xs]:i.FUNC_ADD,[gd]:i.FUNC_SUBTRACT,[bd]:i.FUNC_REVERSE_SUBTRACT};Oe[xd]=i.MIN,Oe[vd]=i.MAX;let Ne={[_d]:i.ZERO,[yd]:i.ONE,[Md]:i.SRC_COLOR,[Oh]:i.SRC_ALPHA,[Rd]:i.SRC_ALPHA_SATURATE,[Ad]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[kh]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[Td]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(N,$,ne,Se,le,Me,Be,Ye,ge,ze){if(N===qs){m===!0&&(ue(i.BLEND),m=!1);return}if(m===!1&&(ae(i.BLEND),m=!0),N!==md){if(N!==u||ze!==S){if((b!==Xs||M!==Xs)&&(i.blendEquation(i.FUNC_ADD),b=Xs,M=Xs),ze)switch(N){case Vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nh:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",N);break}else switch(N){case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fh:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",N);break}_=null,v=null,T=null,g=null,y.set(0,0,0),A=0,u=N,S=ze}return}le=le||$,Me=Me||ne,Be=Be||Se,($!==b||le!==M)&&(i.blendEquationSeparate(Oe[$],Oe[le]),b=$,M=le),(ne!==_||Se!==v||Me!==T||Be!==g)&&(i.blendFuncSeparate(Ne[ne],Ne[Se],Ne[Me],Ne[Be]),_=ne,v=Se,T=Me,g=Be),(Ye.equals(y)===!1||ge!==A)&&(i.blendColor(Ye.r,Ye.g,Ye.b,ge),y.copy(Ye),A=ge),u=N,S=!1}function He(N,$){N.side===Ot?ue(i.CULL_FACE):ae(i.CULL_FACE);let ne=N.side===mn;$&&(ne=!ne),Qe(ne),N.blending===Vr&&N.transparent===!1?xt(qs):xt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Se=N.stencilWrite;o.setTest(Se),Se&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function ct(N){N!==fd?(ae(i.CULL_FACE),N!==P&&(N===Dh?i.cullFace(i.BACK):N===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),P=N}function qe(N){N!==L&&(B&&i.lineWidth(N),L=N)}function dt(N,$,ne){N?(ae(i.POLYGON_OFFSET_FILL),(I!==$||z!==ne)&&(I=$,z=ne,a.getReversed()&&($=-$,ne=-ne),i.polygonOffset($,ne))):ue(i.POLYGON_OFFSET_FILL)}function nt(N){N?ae(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function vt(N){N===void 0&&(N=i.TEXTURE0+k-1),O!==N&&(i.activeTexture(N),O=N)}function it(N,$,ne){ne===void 0&&(O===null?ne=i.TEXTURE0+k-1:ne=O);let Se=Y[ne];Se===void 0&&(Se={type:void 0,texture:void 0},Y[ne]=Se),(Se.type!==N||Se.texture!==$)&&(O!==ne&&(i.activeTexture(ne),O=ne),i.bindTexture(N,$||he[N]),Se.type=N,Se.texture=$)}function W(){let N=Y[O];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function _t(){try{i.texSubImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function we(){try{i.texSubImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function je(){try{i.texStorage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function D(){try{i.texStorage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function R(){try{i.texImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function j(){try{i.texImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function me(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function re(N,$){d[N]!==$&&(i.pixelStorei(N,$),d[N]=$)}function xe(N){Z.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function ve(N){J.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function ee(N,$){let ne=l.get($);ne===void 0&&(ne=new WeakMap,l.set($,ne));let Se=ne.get(N);Se===void 0&&(Se=i.getUniformBlockIndex($,N.name),i.uniformBlockBinding($,Se,Se),ne.set(N,Se))}function ie(N,$,ne){let le=l.get($).get(N);c[le]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,ne),c[le]=ne)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},O=null,Y={},f={},c={},p=new WeakMap,x=[],w=null,m=!1,u=null,b=null,_=null,v=null,M=null,T=null,g=null,y=new Fe(0,0,0),A=0,S=!1,C=null,P=null,L=null,I=null,z=null,Z.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:ue,bindFramebuffer:Ge,drawBuffers:Re,useProgram:Ie,setBlending:xt,setMaterial:He,setFlipSided:Qe,setCullFace:ct,setLineWidth:qe,setPolygonOffset:dt,setScissorTest:nt,activeTexture:vt,bindTexture:it,unbindTexture:W,compressedTexImage2D:zt,compressedTexImage3D:pt,texImage2D:R,texImage3D:j,pixelStorei:re,getParameter:me,updateUBOMapping:ee,uniformBlockBinding:ie,texStorage2D:je,texStorage3D:D,texSubImage2D:_t,texSubImage3D:we,compressedTexSubImage2D:mt,compressedTexSubImage3D:ke,scissor:xe,viewport:ve,reset:pe}}function Y_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ke,h=new WeakMap,d=new Set,f,p=new WeakMap,x=new Set,w=new FinalizationRegistry(D=>x.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(D,R){return m?new OffscreenCanvas(D,R):Rr("canvas")}function b(D,R,j){let me=1,re=je(D);if((re.width>j||re.height>j)&&(me=j/Math.max(re.width,re.height)),me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let xe=Math.floor(me*re.width),ve=Math.floor(me*re.height);f===void 0&&(f=u(xe,ve));let ee=R?u(xe,ve):f;return ee.width=xe,ee.height=ve,ee.getContext("2d").drawImage(D,0,0,xe,ve),Ve("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+xe+"x"+ve+")."),ee}else return"data"in D&&Ve("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function _(D){return D.generateMipmaps}function v(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(D,R,j,me,re,xe=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ve;me&&(ve=e.get("EXT_texture_norm16"),ve||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=R;if(R===i.RED&&(j===i.FLOAT&&(ee=i.R32F),j===i.HALF_FLOAT&&(ee=i.R16F),j===i.UNSIGNED_BYTE&&(ee=i.R8),j===i.UNSIGNED_SHORT&&ve&&(ee=ve.R16_EXT),j===i.SHORT&&ve&&(ee=ve.R16_SNORM_EXT)),R===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ee=i.R8UI),j===i.UNSIGNED_SHORT&&(ee=i.R16UI),j===i.UNSIGNED_INT&&(ee=i.R32UI),j===i.BYTE&&(ee=i.R8I),j===i.SHORT&&(ee=i.R16I),j===i.INT&&(ee=i.R32I)),R===i.RG&&(j===i.FLOAT&&(ee=i.RG32F),j===i.HALF_FLOAT&&(ee=i.RG16F),j===i.UNSIGNED_BYTE&&(ee=i.RG8),j===i.UNSIGNED_SHORT&&ve&&(ee=ve.RG16_EXT),j===i.SHORT&&ve&&(ee=ve.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ee=i.RG8UI),j===i.UNSIGNED_SHORT&&(ee=i.RG16UI),j===i.UNSIGNED_INT&&(ee=i.RG32UI),j===i.BYTE&&(ee=i.RG8I),j===i.SHORT&&(ee=i.RG16I),j===i.INT&&(ee=i.RG32I)),R===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),j===i.UNSIGNED_INT&&(ee=i.RGB32UI),j===i.BYTE&&(ee=i.RGB8I),j===i.SHORT&&(ee=i.RGB16I),j===i.INT&&(ee=i.RGB32I)),R===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),j===i.UNSIGNED_INT&&(ee=i.RGBA32UI),j===i.BYTE&&(ee=i.RGBA8I),j===i.SHORT&&(ee=i.RGBA16I),j===i.INT&&(ee=i.RGBA32I)),R===i.RGB&&(j===i.UNSIGNED_SHORT&&ve&&(ee=ve.RGB16_EXT),j===i.SHORT&&ve&&(ee=ve.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),R===i.RGBA){let ie=xe?Ra:at.getTransfer(re);j===i.FLOAT&&(ee=i.RGBA32F),j===i.HALF_FLOAT&&(ee=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ee=ie===wt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&ve&&(ee=ve.RGBA16_EXT),j===i.SHORT&&ve&&(ee=ve.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function g(D,R){let j;return D?R===null||R===qn||R===Ys?j=i.DEPTH24_STENCIL8:R===Xn?j=i.DEPTH32F_STENCIL8:R===qr&&(j=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===qn||R===Ys?j=i.DEPTH_COMPONENT24:R===Xn?j=i.DEPTH_COMPONENT32F:R===qr&&(j=i.DEPTH_COMPONENT16),j}function y(D,R){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==jt&&D.minFilter!==Mt?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function A(D){let R=new WeakRef(D);n.get(D).__ref=R,x.add(R),w.register(D,R,R)}function S(D){let R=n.get(D).__ref;R!==void 0&&(x.delete(R),w.unregister(R))}function C(D){L(D.target)}function P(D){I(D.target)}function L(D){D.removeEventListener("dispose",C),S(D),k(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function I(D){D.removeEventListener("dispose",P),S(D),Q(D)}function z(){for(let D of x){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?I(R):L(R))}x.clear(),d.clear()}function k(D){let R=n.get(D);if(R.__webglInit===void 0)return;let j=D.source,me=p.get(j);if(me){let re=me[R.__cacheKey];re.usedTimes--,re.usedTimes===0&&B(D),Object.keys(me).length===0&&p.delete(j)}n.remove(D)}function B(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let j=D.source,me=p.get(j);delete me[R.__cacheKey],a.memory.textures--}function Q(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let j=D.depthTexture;if(j&&j.renderTarget===D&&L(j),D.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(R.__webglFramebuffer[re]))for(let xe=0;xe<R.__webglFramebuffer[re].length;xe++)i.deleteFramebuffer(R.__webglFramebuffer[re][xe]);else i.deleteFramebuffer(R.__webglFramebuffer[re]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[re])}else{if(Array.isArray(R.__webglFramebuffer))for(let re=0;re<R.__webglFramebuffer.length;re++)i.deleteFramebuffer(R.__webglFramebuffer[re]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let re=0;re<R.__webglColorRenderbuffer.length;re++)R.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[re]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let me=D.textures;for(let re=0,xe=me.length;re<xe;re++){let ve=n.get(me[re]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(me[re])}n.remove(D)}let q=0;function O(){q=0}function Y(){return q}function oe(D){q=D}function fe(){let D=q;return D>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,D}function Z(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function J(D,R){let j=n.get(D);if(D.isVideoTexture&&mt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&j.__version!==D.version){let me=D.image;if(me===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{He(j,D,R);return}}else D.isExternalTexture&&(j.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+R)}function te(D,R){let j=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){He(j,D,R);return}else D.isExternalTexture&&(j.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+R)}function he(D,R){let j=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){He(j,D,R);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+R)}function ae(D,R){let j=n.get(D);if(D.version>0&&j.__version!==D.version){Qe(j,D,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+R)}let ue={[$n]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Ar]:i.MIRRORED_REPEAT},Ge={[jt]:i.NEAREST,[Fc]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[Mt]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[Sn]:i.LINEAR_MIPMAP_LINEAR},Re={[zd]:i.NEVER,[iu]:i.ALWAYS,[Gd]:i.LESS,[tu]:i.LEQUAL,[Vd]:i.EQUAL,[nu]:i.GEQUAL,[Hd]:i.GREATER,[Wd]:i.NOTEQUAL};function Ie(D,R){if(R.type===Xn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Mt||R.magFilter===Wr||R.magFilter===Ks||R.magFilter===Sn||R.minFilter===Mt||R.minFilter===Wr||R.minFilter===Ks||R.minFilter===Sn)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ue[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ue[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ue[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ge[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ge[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Re[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===jt||R.minFilter!==Ks&&R.minFilter!==Sn||R.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Oe(D,R){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",C),A(R));let me=R.source,re=p.get(me);re===void 0&&(re={},p.set(me,re));let xe=Z(R);if(xe!==D.__cacheKey){re[xe]===void 0&&(re[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),re[xe].usedTimes++;let ve=re[D.__cacheKey];ve!==void 0&&(re[D.__cacheKey].usedTimes--,ve.usedTimes===0&&B(R)),D.__cacheKey=xe,D.__webglTexture=re[xe].texture}return j}function Ne(D,R,j){return Math.floor(Math.floor(D/j)/R)}function xt(D,R,j,me){let xe=D.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,j,me,R.data);else{xe.sort((N,$)=>N.start-$.start);let ve=0;for(let N=1;N<xe.length;N++){let $=xe[ve],ne=xe[N],Se=$.start+$.count,le=Ne(ne.start,R.width,4),Me=Ne($.start,R.width,4);ne.start<=Se+1&&le===Me&&Ne(ne.start+ne.count-1,R.width,4)===le?$.count=Math.max($.count,ne.start+ne.count-$.start):(++ve,xe[ve]=ne)}xe.length=ve+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let N=0,$=xe.length;N<$;N++){let ne=xe[N],Se=Math.floor(ne.start/4),le=Math.ceil(ne.count/4),Me=Se%R.width,Be=Math.floor(Se/R.width),Ye=le,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,Me,Be,Ye,ge,j,me,R.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function He(D,R,j){let me=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(me=i.TEXTURE_3D);let re=Oe(D,R),xe=R.source;t.bindTexture(me,D.__webglTexture,i.TEXTURE0+j);let ve=n.get(xe);if(xe.version!==ve.__version||re===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ge=at.getPrimaries(at.workingColorSpace),ze=R.colorSpace===Qi?null:at.getPrimaries(R.colorSpace),$e=R.colorSpace===Qi||ge===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let ie=b(R.image,!1,s.maxTextureSize);ie=ke(R,ie);let pe=r.convert(R.format,R.colorSpace),N=r.convert(R.type),$=T(R.internalFormat,pe,N,R.normalized,R.colorSpace,R.isVideoTexture);Ie(me,R);let ne,Se=R.mipmaps,le=R.isVideoTexture!==!0,Me=ve.__version===void 0||re===!0,Be=xe.dataReady,Ye=y(R,ie);if(R.isDepthTexture)$=g(R.format===Zi,R.type),Me&&(le?t.texStorage2D(i.TEXTURE_2D,1,$,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,$,ie.width,ie.height,0,pe,N,null));else if(R.isDataTexture)if(Se.length>0){le&&Me&&t.texStorage2D(i.TEXTURE_2D,Ye,$,Se[0].width,Se[0].height);for(let ge=0,ze=Se.length;ge<ze;ge++)ne=Se[ge],le?Be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ne.width,ne.height,pe,N,ne.data):t.texImage2D(i.TEXTURE_2D,ge,$,ne.width,ne.height,0,pe,N,ne.data);R.generateMipmaps=!1}else le?(Me&&t.texStorage2D(i.TEXTURE_2D,Ye,$,ie.width,ie.height),Be&&xt(R,ie,pe,N)):t.texImage2D(i.TEXTURE_2D,0,$,ie.width,ie.height,0,pe,N,ie.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){le&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,$,Se[0].width,Se[0].height,ie.depth);for(let ge=0,ze=Se.length;ge<ze;ge++)if(ne=Se[ge],R.format!==Bn)if(pe!==null)if(le){if(Be)if(R.layerUpdates.size>0){let $e=du(ne.width,ne.height,R.format,R.type);for(let Te of R.layerUpdates){let lt=ne.data.subarray(Te*$e/ne.data.BYTES_PER_ELEMENT,(Te+1)*$e/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Te,ne.width,ne.height,1,pe,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,ne.width,ne.height,ie.depth,pe,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,$,ne.width,ne.height,ie.depth,0,ne.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,ne.width,ne.height,ie.depth,pe,N,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,$,ne.width,ne.height,ie.depth,0,pe,N,ne.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{le&&Me&&t.texStorage2D(i.TEXTURE_2D,Ye,$,Se[0].width,Se[0].height);for(let ge=0,ze=Se.length;ge<ze;ge++)ne=Se[ge],R.format!==Bn?pe!==null?le?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,ne.width,ne.height,pe,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,$,ne.width,ne.height,0,ne.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ne.width,ne.height,pe,N,ne.data):t.texImage2D(i.TEXTURE_2D,ge,$,ne.width,ne.height,0,pe,N,ne.data)}else if(R.isDataArrayTexture)if(le){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,$,ie.width,ie.height,ie.depth),Be)if(R.layerUpdates.size>0){let ge=du(ie.width,ie.height,R.format,R.type);for(let ze of R.layerUpdates){let $e=ie.data.subarray(ze*ge/ie.data.BYTES_PER_ELEMENT,(ze+1)*ge/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,ie.width,ie.height,1,pe,N,$e)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,pe,N,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,ie.width,ie.height,ie.depth,0,pe,N,ie.data);else if(R.isData3DTexture)le?(Me&&t.texStorage3D(i.TEXTURE_3D,Ye,$,ie.width,ie.height,ie.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,pe,N,ie.data)):t.texImage3D(i.TEXTURE_3D,0,$,ie.width,ie.height,ie.depth,0,pe,N,ie.data);else if(R.isFramebufferTexture){if(Me)if(le)t.texStorage2D(i.TEXTURE_2D,Ye,$,ie.width,ie.height);else{let ge=ie.width,ze=ie.height;for(let $e=0;$e<Ye;$e++)t.texImage2D(i.TEXTURE_2D,$e,$,ge,ze,0,pe,N,null),ge>>=1,ze>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let ge=i.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),ie.parentNode!==ge){ge.appendChild(ie),d.add(R),ge.onpaint=ze=>{let $e=ze.changedElements;for(let Te of d)$e.includes(Te.image)&&(Te.needsUpdate=!0)},ge.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let $e=i.RGBA,Te=i.RGBA,lt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$e,Te,lt,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(le&&Me){let ge=je(Se[0]);t.texStorage2D(i.TEXTURE_2D,Ye,$,ge.width,ge.height)}for(let ge=0,ze=Se.length;ge<ze;ge++)ne=Se[ge],le?Be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,pe,N,ne):t.texImage2D(i.TEXTURE_2D,ge,$,pe,N,ne);R.generateMipmaps=!1}else if(le){if(Me){let ge=je(ie);t.texStorage2D(i.TEXTURE_2D,Ye,$,ge.width,ge.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,N,ie)}else t.texImage2D(i.TEXTURE_2D,0,$,pe,N,ie);_(R)&&R.mipmapsAutoUpdate===!0&&v(me),ve.__version=xe.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Qe(D,R,j){if(R.image.length!==6)return;let me=Oe(D,R),re=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+j);let xe=n.get(re);if(re.version!==xe.__version||me===!0){t.activeTexture(i.TEXTURE0+j);let ve=at.getPrimaries(at.workingColorSpace),ee=R.colorSpace===Qi?null:at.getPrimaries(R.colorSpace),ie=R.colorSpace===Qi||ve===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let pe=R.isCompressedTexture||R.image[0].isCompressedTexture,N=R.image[0]&&R.image[0].isDataTexture,$=[];for(let Te=0;Te<6;Te++)!pe&&!N?$[Te]=b(R.image[Te],!0,s.maxCubemapSize):$[Te]=N?R.image[Te].image:R.image[Te],$[Te]=ke(R,$[Te]);let ne=$[0],Se=r.convert(R.format,R.colorSpace),le=r.convert(R.type),Me=T(R.internalFormat,Se,le,R.normalized,R.colorSpace),Be=R.isVideoTexture!==!0,Ye=xe.__version===void 0||me===!0,ge=re.dataReady,ze=y(R,ne);Ie(i.TEXTURE_CUBE_MAP,R);let $e;if(R.isDepthTexture){if(Me=g(R.format===Zi,R.type),Ye)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,ne.width,ne.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,ne.width,ne.height,0,Se,le,null)}else if(pe){Be&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Me,ne.width,ne.height);for(let Te=0;Te<6;Te++){$e=$[Te].mipmaps;for(let lt=0;lt<$e.length;lt++){let Ht=$e[lt];R.format!==Bn?Se!==null?Be?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt,0,0,Ht.width,Ht.height,Se,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt,Me,Ht.width,Ht.height,0,Ht.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt,0,0,Ht.width,Ht.height,Se,le,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt,Me,Ht.width,Ht.height,0,Se,le,Ht.data)}}}else{if($e=R.mipmaps,Be&&Ye){$e.length>0&&ze++;let Te=je($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Me,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(N){Be?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,$[Te].width,$[Te].height,Se,le,$[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,$[Te].width,$[Te].height,0,Se,le,$[Te].data);for(let lt=0;lt<$e.length;lt++){let pi=$e[lt].image[Te].image;Be?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt+1,0,0,pi.width,pi.height,Se,le,pi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt+1,Me,pi.width,pi.height,0,Se,le,pi.data)}}else{Be?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Se,le,$[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,Se,le,$[Te]);for(let lt=0;lt<$e.length;lt++){let Ht=$e[lt];Be?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt+1,0,0,Se,le,Ht.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt+1,Me,Se,le,Ht.image[Te])}}}_(R)&&R.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),xe.__version=re.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ct(D,R,j,me,re,xe){let ve=r.convert(j.format,j.colorSpace),ee=r.convert(j.type),ie=T(j.internalFormat,ve,ee,j.normalized,j.colorSpace),pe=n.get(R),N=n.get(j);if(N.__renderTarget=R,!pe.__hasExternalTextures){let $=Math.max(1,R.width>>xe),ne=Math.max(1,R.height>>xe);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,xe,ie,$,ne,R.depth,0,ve,ee,null):t.texImage2D(re,xe,ie,$,ne,0,ve,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),we(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,re,N.__webglTexture,0,_t(R)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,re,N.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(D,R,j){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let me=R.depthTexture,re=me&&me.isDepthTexture?me.type:null,xe=g(R.stencilBuffer,re),ve=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(R),xe,R.width,R.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(R),xe,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,xe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,D)}else{let me=R.textures;for(let re=0;re<me.length;re++){let xe=me[re],ve=r.convert(xe.format,xe.colorSpace),ee=r.convert(xe.type),ie=T(xe.internalFormat,ve,ee,xe.normalized,xe.colorSpace);we(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(R),ie,R.width,R.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(R),ie,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ie,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(D,R,j){let me=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(R.depthTexture);re.__renderTarget=R;let xe=me?R.depthTexture.image[0]:R.depthTexture.image;(!re.__webglTexture||xe.width!==R.width||xe.height!==R.height)&&(xe.width=R.width,xe.height=R.height,R.depthTexture.needsUpdate=!0),me?ae(R.depthTexture,0):J(R.depthTexture,0);let ve=re.__webglTexture,ee=_t(R),ie=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,pe=R.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Wi)we(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ie,ve,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ie,ve,0);else if(R.depthTexture.format===Zi)we(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ie,ve,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ie,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(D){let R=n.get(D),j=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let me=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),me){let re=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,me.removeEventListener("dispose",re)};me.addEventListener("dispose",re),R.__depthDisposeCallback=re}R.__boundDepthTexture=me}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(j)for(let me=0;me<6;me++)dt(R.__webglFramebuffer[me],D,me);else D.texture.mipmaps.length>0?dt(R.__webglFramebuffer[0],D,0):dt(R.__webglFramebuffer,D,0);else if(j){R.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[me]),R.__webglDepthbuffer[me]===void 0)R.__webglDepthbuffer[me]=i.createRenderbuffer(),qe(R.__webglDepthbuffer[me],D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=R.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,xe)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),qe(R.__webglDepthbuffer,D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(D,R,j){let me=n.get(D);R!==void 0&&ct(me.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&nt(D)}function it(D){let R=D.texture,j=n.get(D),me=n.get(R);D.addEventListener("dispose",P),A(D);let re=D.textures,xe=D.isWebGLCubeRenderTarget===!0,ve=re.length>1;if(ve||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=R.version,a.memory.textures++),xe){j.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(R.mipmaps.length>0){j.__webglFramebuffer[ee]=[];for(let ie=0;ie<R.mipmaps.length;ie++)j.__webglFramebuffer[ee][ie]=i.createFramebuffer()}else j.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(R.mipmaps.length>0){j.__webglFramebuffer=[];for(let ee=0;ee<R.mipmaps.length;ee++)j.__webglFramebuffer[ee]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ee=0,ie=re.length;ee<ie;ee++){let pe=n.get(re[ee]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&we(D)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ee=0;ee<re.length;ee++){let ie=re[ee];j.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ee]);let pe=r.convert(ie.format,ie.colorSpace),N=r.convert(ie.type),$=T(ie.internalFormat,pe,N,ie.normalized,ie.colorSpace,D.isXRRenderTarget===!0),ne=_t(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,$,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,j.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(j.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,R);for(let ee=0;ee<6;ee++)if(R.mipmaps.length>0)for(let ie=0;ie<R.mipmaps.length;ie++)ct(j.__webglFramebuffer[ee][ie],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else ct(j.__webglFramebuffer[ee],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);_(R)?v(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ee=0,ie=re.length;ee<ie;ee++){let pe=re[ee],N=n.get(pe),$=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&($=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,N.__webglTexture),Ie($,pe),ct(j.__webglFramebuffer,D,pe,i.COLOR_ATTACHMENT0+ee,$,0),_(pe)&&v($)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ee=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,me.__webglTexture),Ie(ee,R),R.mipmaps.length>0)for(let ie=0;ie<R.mipmaps.length;ie++)ct(j.__webglFramebuffer[ie],D,R,i.COLOR_ATTACHMENT0,ee,ie);else ct(j.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,ee,0);_(R)?v(ee):R.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&nt(D)}function W(D){let R=D.textures;for(let j=0,me=R.length;j<me;j++){let re=R[j];if(_(re)&&re.mipmapsAutoUpdate===!0){let xe=M(D),ve=n.get(re).__webglTexture;t.bindTexture(xe,ve),v(xe),t.unbindTexture()}}}let zt=[];function pt(D){if(D.samples>0){if(we(D)===!1){let R=D.textures,j=D.width,me=D.height,re=i.COLOR_BUFFER_BIT,xe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(D),ee=R.length>1;if(ee)for(let pe=0;pe<R.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let pe=0;pe<R.length;pe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);let N=n.get(R[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,j,me,0,0,j,me,re,i.NEAREST),c===!0&&(zt.length=0,zt.push(i.COLOR_ATTACHMENT0+pe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&zt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let pe=0;pe<R.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);let N=n.get(R[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function _t(D){return Math.min(s.maxSamples,D.samples)}function we(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function mt(D){let R=a.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function ke(D,R){let j=D.colorSpace,me=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==Pn&&j!==Qi&&(at.getTransfer(j)===wt?(me!==Bn||re!==kn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",j)),R}function je(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=fe,this.resetTextureUnits=O,this.getTextureUnits=Y,this.setTextureUnits=oe,this.setTexture2D=J,this.setTexture2DArray=te,this.setTexture3D=he,this.setTextureCube=ae,this.rebindTextures=vt,this.setupRenderTarget=it,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=we,this.dispose=z}function J_(i,e){function t(n,s=Qi){let r,a=at.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Uc)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===Qh)return i.ALPHA;if(n===$h)return i.RGB;if(n===Bn)return i.RGBA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Bc)return i.RED;if(n===zc)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===Gc)return i.RG_INTEGER;if(n===Vc)return i.RGBA_INTEGER;if(n===to||n===no||n===io||n===so)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Wc||n===qc||n===Xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Kc||n===Yc||n===Jc||n===Zc||n===ro||n===Qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Kc)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jc)return r.COMPRESSED_R11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return r.COMPRESSED_RG11_EAC;if(n===Qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$c||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$c)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===pl||n===ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===bl||n===ao||n===xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:Z_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,x=null,w=typeof XRWebGLBinding<"u",m=new Mu,u={},b=t.getContextAttributes(),_=null,v=null,M=[],T=[],g=new Ke,y=null,A=null,S=new Xt;S.viewport=new At;let C=new Xt;C.viewport=new At;let P=[S,C],L=new Ic,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let J=M[Z];return J===void 0&&(J=new Lr,M[Z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Z){let J=M[Z];return J===void 0&&(J=new Lr,M[Z]=J),J.getGripSpace()},this.getHand=function(Z){let J=M[Z];return J===void 0&&(J=new Lr,M[Z]=J),J.getHandSpace()};function k(Z){let J=T.indexOf(Z.inputSource);if(J===-1)return;let te=M[J];te!==void 0&&(te.update(Z.inputSource,Z.frame,l||a),te.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<M.length;Z++){let J=T[Z];J!==null&&(T[Z]=null,M[Z].disconnect(J))}I=null,z=null,m.reset();for(let Z in u)delete u[Z];if(e.setRenderTarget(_),p=null,f=null,d=null,s=null,v=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),A!==null){let Z=A.camera;Z.fov=A.fov,Z.zoom=A.zoom,Z.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&w&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,he=null,ae=null;b.depth&&(ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=b.stencil?Zi:Wi,he=b.stencil?Ys:qn);let ue={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new pn(f.textureWidth,f.textureHeight,{format:Bn,type:kn,depthTexture:new ci(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let te={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new pn(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Z){for(let J=0;J<Z.removed.length;J++){let te=Z.removed[J],he=T.indexOf(te);he>=0&&(T[he]=null,M[he].disconnect(te))}for(let J=0;J<Z.added.length;J++){let te=Z.added[J],he=T.indexOf(te);if(he===-1){for(let ue=0;ue<M.length;ue++)if(ue>=T.length){T.push(te),he=ue;break}else if(T[ue]===null){T[ue]=te,he=ue;break}if(he===-1)break}let ae=M[he];ae&&ae.connect(te)}}function q(Z,J){J===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(J.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let J=Z.near,te=Z.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(te=m.depthFar)),L.near=C.near=S.near=J,L.far=C.far=S.far=te,(I!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,z=L.far),L.layers.mask=Z.layers.mask|6,S.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let he=Z.parent,ae=L.cameras;q(L,he);for(let ue=0;ue<ae.length;ue++)q(ae[ue],he);L.projectionMatrix.copy(S.projectionMatrix),L.projectionMatrixInverse.copy(S.projectionMatrixInverse),A===null&&Z.isPerspectiveCamera&&(A={camera:Z,fov:Z.fov,zoom:Z.zoom}),O(Z,L,he)};function O(Z,J,te){te===null?Z.matrix.copy(J.matrixWorld):(Z.matrix.copy(te.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(J.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Os*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Z){return u[Z]};let Y=null;function oe(Z,J){if(h=J.getViewerPose(l||a),x=J,h!==null){let te=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let he=!1;te.length!==L.cameras.length&&(L.cameras.length=0,he=!0);for(let Re=0;Re<te.length;Re++){let Ie=te[Re],Oe=null;if(p!==null)Oe=p.getViewport(Ie);else{let xt=d.getViewSubImage(f,Ie);Oe=xt.viewport,Re===0&&(e.setRenderTargetTextures(v,xt.colorTexture,xt.depthStencilTexture),e.setRenderTarget(v))}let Ne=P[Re];Ne===void 0&&(Ne=new Xt,Ne.layers.enable(Re),Ne.viewport=new At,P[Re]=Ne),Ne.matrix.fromArray(Ie.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ie.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Re===0&&(L.matrix.copy(Ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),he===!0&&L.cameras.push(Ne)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){d=n.getBinding();let Re=d.getDepthInformation(te[0]);Re&&Re.isValid&&Re.texture&&m.init(Re,s.renderState)}if(ae&&ae.includes("camera-access")&&w){e.state.unbindTexture(),d=n.getBinding();for(let Re=0;Re<te.length;Re++){let Ie=te[Re].camera;if(Ie){let Oe=u[Ie];Oe||(Oe=new Va,u[Ie]=Oe);let Ne=d.getCameraImage(Ie);Oe.sourceTexture=Ne}}}}for(let te=0;te<M.length;te++){let he=T[te],ae=M[te];he!==null&&ae!==void 0&&ae.update(he,J,l||a)}Y&&Y(Z,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),x=null}let fe=new _p;fe.setAnimationLoop(oe),this.setAnimationLoop=function(Z){Y=Z},this.dispose=function(){}}},$_=new De,Pp=new tt;Pp.set(-1,0,0,0,1,0,0,0,1);function e1(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,hu(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,b,_,v){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(m,u):u.isMeshLambertMaterial?(r(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,v)):u.isMeshMatcapMaterial?(r(m,u),x(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),w(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,b,_):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===mn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===mn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let b=e.get(u),_=b.envMap,v=b.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4($_.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pp),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,b,_){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=_*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,b){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===mn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function w(m,u){let b=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t1(i,e,t,n){let s={},r={};function a(b,_){let v=_.program;n.uniformBlockBinding(b,v,s[b.id])}function o(b,_){let v=s[b.id];v===void 0&&(x(b),v=c(b),s[b.id]=v,b.addEventListener("dispose",m));let M=_.program;n.updateUBOMapping(b,M);let T=e.render.frame;r[b.id]!==T&&(l(b),r[b.id]=T)}function c(b){let _=i.createBuffer(),v=b.__size,M=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,M),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(b){let _=s[b.id],v=b.uniforms,M=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,g=v.length;T<g;T++){let y=v[T];if(Array.isArray(y))for(let A=0,S=y.length;A<S;A++)h(y[A],T,A,M);else h(y,T,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,_,v,M){if(f(b,_,v,M)===!0){let T=b.__offset,g=b.value;if(Array.isArray(g)){let y=0;for(let A=0;A<g.length;A++){let S=g[A],C=w(S,!0);d(S,b.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,b.__data)}}function d(b,_,v){typeof b=="number"||typeof b=="boolean"?_[v]=b:b.isMatrix3?(_[v]=b.elements[0],_[v+1]=b.elements[1],_[v+2]=b.elements[2],_[v+3]=0,_[v+4]=b.elements[3],_[v+5]=b.elements[4],_[v+6]=b.elements[5],_[v+7]=0,_[v+8]=b.elements[6],_[v+9]=b.elements[7],_[v+10]=b.elements[8],_[v+11]=0):ArrayBuffer.isView(b)?_.set(b.subarray(0,_.length-v),v):b.toArray(_,v)}function f(b,_,v,M){let T=b.value,g=_+"_"+v;if(Array.isArray(T)){M[g]===void 0&&(M[g]=[]);let y=M[g],A=!1;for(let S=0;S<T.length;S++)p(T[S],y,S)===!0&&(A=!0);return A}return p(T,M,g)}function p(b,_,v){if(_[v]===void 0)return typeof b=="number"||typeof b=="boolean"?_[v]=b:ArrayBuffer.isView(b)?_[v]=b.slice():_[v]=b.clone(),!0;{let M=_[v];if(typeof b=="number"||typeof b=="boolean"){if(M!==b)return _[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(M.equals(b)===!1)return M.copy(b),!0}}return!1}function x(b){let _=b.uniforms,v=0,M=16;for(let g=0,y=_.length;g<y;g++){let A=Array.isArray(_[g])?_[g]:[_[g]];for(let S=0,C=A.length;S<C;S++){let P=A[S],L=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(_[g])||Array.isArray(P.value),z=v;for(let B=0,Q=L.length;B<Q;B++){let q=L[B],O=w(q,I),Y=v%M,oe=Y%O.boundary,fe=Y+oe;v+=oe,fe!==0&&M-fe<O.storage&&(v+=M-fe),B===0&&(z=v),v+=O.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((v-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}let T=v%M;return T>0&&(v+=M-T),b.__size=v,b.__cache={},this}function w(b,_){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",b),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let _=b.target;_.removeEventListener("dispose",m),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:u}}var n1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function i1(){return wi===null&&(wi=new vn(n1,16,16,bs,ui),wi.name="DFG_LUT",wi.minFilter=Mt,wi.magFilter=Mt,wi.wrapS=Zn,wi.wrapT=Zn,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var wl=class{constructor(e={}){let{canvas:t=qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=kn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let w=p,m=new Set([Vc,Gc,zc]),u=new Set([kn,qn,qr,Ys,Oc,kc]),b=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},M=null,T=null,g=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1,P=null,L=null,I=null,z=null;this._outputColorSpace=qt;let k=0,B=0,Q=null,q=-1,O=null,Y=new At,oe=new At,fe=null,Z=new Fe(0),J=0,te=t.width,he=t.height,ae=1,ue=null,Ge=null,Re=new At(0,0,te,he),Ie=new At(0,0,te,he),Oe=!1,Ne=new Un,xt=new bc,He=!1,Qe=!1,ct=new De,qe=new G,dt=new At,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function it(){return Q===null?ae:1}let W=n;function zt(E,U){return t.getContext(E,U)}let pt,_t,we,mt,ke,je,D,R,j,me,re,xe,ve,ee,ie,pe,N,$,ne,Se,le,Me,Be;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Te,!1),W===null){let U="webgl2";if(W=zt(U,E),W===null)throw zt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(E){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ze("WebGLRenderer: "+E.message),E}function Ye(){pt=new pv(W),pt.init(),le=new J_(W,pt),_t=new iv(W,pt,e,le),we=new K_(W,pt),_t.reversedDepthBuffer&&f&&we.buffers.depth.setReversed(!0),L=W.createFramebuffer(),I=W.createFramebuffer(),z=W.createFramebuffer(),mt=new bv(W),ke=new N_,je=new Y_(W,pt,we,ke,_t,le,mt),D=new dv(S),R=new v0(W),Me=new tv(W,R),j=new mv(W,R,mt,Me),me=new vv(W,j,R,Me,mt),$=new xv(W,_t,je),ie=new sv(ke),re=new D_(S,D,pt,_t,Me,ie),xe=new e1(S,ke),ve=new U_,ee=new V_(pt),N=new ev(S,D,we,me,x,c),pe=new j_(S,me,_t),Be=new t1(W,mt,_t,we),ne=new nv(W,pt,mt),Se=new gv(W,pt,mt),mt.programs=re.programs,S.capabilities=_t,S.extensions=pt,S.properties=ke,S.renderLists=ve,S.shadowMap=pe,S.state=we,S.info=mt}w!==kn&&(A=new yv(w,t.width,t.height,o,s,r));let ge=new Su(S,W);this.xr=ge,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=pt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(E){E!==void 0&&(ae=E,this.setSize(te,he,!1))},this.getSize=function(E){return E.set(te,he)},this.setSize=function(E,U,X=!0){if(ge.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}te=E,he=U,t.width=Math.floor(E*ae),t.height=Math.floor(U*ae),X===!0&&(t.style.width=E+"px",t.style.height=U+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(te*ae,he*ae).floor()},this.setDrawingBufferSize=function(E,U,X){te=E,he=U,ae=X,t.width=Math.floor(E*X),t.height=Math.floor(U*X),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(w===kn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Y)},this.getViewport=function(E){return E.copy(Re)},this.setViewport=function(E,U,X,V){E.isVector4?Re.set(E.x,E.y,E.z,E.w):Re.set(E,U,X,V),we.viewport(Y.copy(Re).multiplyScalar(it()).round())},this.getScissor=function(E){return E.copy(Ie)},this.setScissor=function(E,U,X,V){E.isVector4?Ie.set(E.x,E.y,E.z,E.w):Ie.set(E,U,X,V),we.scissor(oe.copy(Ie).multiplyScalar(it()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(E){we.setScissorTest(Oe=E)},this.setOpaqueSort=function(E){ue=E},this.setTransparentSort=function(E){Ge=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,X=!0){let V=0;if(E){let H=!1;if(Q!==null){let ce=Q.texture.format;H=m.has(ce)}if(H){let ce=Q.texture.type,be=u.has(ce),_e=N.getClearColor(),se=N.getClearAlpha(),Ee=_e.r,Ue=_e.g,Xe=_e.b;be?(b[0]=Ee,b[1]=Ue,b[2]=Xe,b[3]=se,W.clearBufferuiv(W.COLOR,0,b)):(_[0]=Ee,_[1]=Ue,_[2]=Xe,_[3]=se,W.clearBufferiv(W.COLOR,0,_))}else V|=W.COLOR_BUFFER_BIT}U&&(V|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&W.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),N.dispose(),ve.dispose(),ee.dispose(),je.dispose(),ke.dispose(),D.dispose(),me.dispose(),j.dispose(),Me.dispose(),Be.dispose(),re.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Io),ge.removeEventListener("sessionend",fa),Fi.stop()};function ze(E){E.preventDefault(),Ca("WebGLRenderer: Context Lost."),C=!0}function $e(){Ca("WebGLRenderer: Context Restored."),C=!1;let E=mt.autoReset,U=pe.enabled,X=pe.autoUpdate,V=pe.needsUpdate,H=pe.type;Ye(),mt.autoReset=E,pe.enabled=U,pe.autoUpdate=X,pe.needsUpdate=V,pe.type=H}function Te(E){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){let U=E.target;U.removeEventListener("dispose",lt),Ht(U)}function Ht(E){pi(E),ke.remove(E)}function pi(E){let U=ke.get(E).programs;U!==void 0&&(U.forEach(function(X){re.releaseProgram(X)}),E.isShaderMaterial&&re.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,X,V,H,ce){U===null&&(U=nt);let be=H.isMesh&&H.matrixWorld.determinantAffine()<0,_e=F(E,U,X,V,H);we.setMaterial(V,be);let se=X.index,Ee=1;if(V.wireframe===!0){if(se=j.getWireframeAttribute(X),se===void 0)return;Ee=2}let Ue=X.drawRange,Xe=X.attributes.position,Le=Ue.start*Ee,Je=(Ue.start+Ue.count)*Ee;ce!==null&&(Le=Math.max(Le,ce.start*Ee),Je=Math.min(Je,(ce.start+ce.count)*Ee)),se!==null?(Le=Math.max(Le,0),Je=Math.min(Je,se.count)):Xe!=null&&(Le=Math.max(Le,0),Je=Math.min(Je,Xe.count));let ut=Je-Le;if(ut<0||ut===1/0)return;Me.setup(H,V,_e,X,se);let We,st=ne;if(se!==null&&(We=R.get(se),st=Se,st.setIndex(We)),H.isMesh)V.wireframe===!0?(we.setLineWidth(V.wireframeLinewidth*it()),st.setMode(W.LINES)):st.setMode(W.TRIANGLES);else if(H.isLine){let Dt=V.linewidth;Dt===void 0&&(Dt=1),we.setLineWidth(Dt*it()),H.isLineSegments?st.setMode(W.LINES):H.isLineLoop?st.setMode(W.LINE_LOOP):st.setMode(W.LINE_STRIP)}else H.isPoints?st.setMode(W.POINTS):H.isSprite&&st.setMode(W.TRIANGLES);if(H.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))st.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Dt=H._multiDrawStarts,Ce=H._multiDrawCounts,Jt=H._multiDrawCount,gt=se?R.get(se).bytesPerElement:1,Ui=ke.get(V).currentProgram.getUniforms();for(let nn=0;nn<Jt;nn++)Ui.setValue(W,"_gl_DrawID",nn),st.render(Dt[nn]/gt,Ce[nn])}else if(H.isInstancedMesh)st.renderInstances(Le,ut,H.count);else if(X.isInstancedBufferGeometry){let Dt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ce=Math.min(X.instanceCount,Dt);st.renderInstances(Le,ut,Ce)}else st.render(Le,ut)};function rs(E,U,X,V){P!==null&&E.isNodeMaterial&&P.setObject(V,E),He===!0&&ie.setState(E,X,!1),E.transparent===!0&&E.side===Ot&&E.forceSinglePass===!1?(E.side=mn,E.needsUpdate=!0,os(E,U,V),E.side=yi,E.needsUpdate=!0,os(E,U,V),E.side=Ot):os(E,U,V)}this.compile=function(E,U,X=null){X===null&&(X=E),P!==null&&P.renderStart(E,U,X),T=ee.get(X),T.init(U),y.push(T),X.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),E!==X&&E.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),Qe=this.localClippingEnabled,He=ie.init(this.clippingPlanes,Qe),He===!0&&ie.setGlobalState(this.clippingPlanes,U),P!==null&&pe.render(T.state.shadowsArray,X,U);let V=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ce=H.material;if(ce)if(Array.isArray(ce))for(let be=0;be<ce.length;be++){let _e=ce[be];rs(_e,X,U,H),V.add(_e)}else rs(ce,X,U,H),V.add(ce)}),T=y.pop(),P!==null&&P.renderEnd(),V},this.compileAsync=function(E,U,X=null){let V=this.compile(E,U,X);return new Promise(H=>{function ce(){if(V.forEach(function(be){let se=ke.get(be).currentProgram;(se===void 0||se.isReady())&&V.delete(be)}),V.size===0){H(E);return}setTimeout(ce,10)}pt.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let cr=null;function Po(E){cr&&cr(E)}function Io(){Fi.stop()}function fa(){Fi.start()}let Fi=new _p;Fi.setAnimationLoop(Po),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(E){cr=E,ge.setAnimationLoop(E),E===null?Fi.stop():Fi.start()},ge.addEventListener("sessionstart",Io),ge.addEventListener("sessionend",fa),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(E,U);let X=ge.enabled===!0&&ge.isPresenting===!0,V=A!==null&&(Q===null||X)&&A.begin(S,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(U),U=ge.getCamera()),E.isScene===!0&&E.onBeforeRender(S,E,U,Q),T=ee.get(E,y.length),T.init(U),T.state.textureUnits=je.getTextureUnits(),y.push(T),ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?xt.setFromArrayCamera(U):Ne.setFromProjectionMatrix(ct,Qn,U.reversedDepth),Qe=this.localClippingEnabled,He=ie.init(this.clippingPlanes,Qe),M=ve.get(E,g.length),M.init(),g.push(M),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let be=S.xr.getDepthSensingMesh();be!==null&&En(be,U,-1/0,S.sortObjects)}En(E,U,0,S.sortObjects),M.finish(),P!==null&&P.updateLights(T.state.lightsArray),S.sortObjects===!0&&M.sort(ue,Ge),vt=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,vt&&N.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),He===!0&&ie.beginShadows();let H=T.state.shadowsArray;if(pe.render(H,E,U),He===!0&&ie.endShadows(),(V&&A.hasRenderPass())===!1){let be=M.opaque,_e=M.transmissive;if(T.setupLights(),U.isArrayCamera){let se=U.cameras;if(_e.length>0)for(let Ee=0,Ue=se.length;Ee<Ue;Ee++){let Xe=se[Ee];da(be,_e,E,Xe)}vt&&N.render(E);for(let Ee=0,Ue=se.length;Ee<Ue;Ee++){let Xe=se[Ee];as(M,E,Xe,Xe.viewport)}}else _e.length>0&&da(be,_e,E,U),vt&&N.render(E),as(M,E,U)}Q!==null&&B===0&&(je.updateMultisampleRenderTarget(Q),je.updateRenderTargetMipmap(Q)),V&&A.end(S),E.isScene===!0&&E.onAfterRender(S,E,U),Me.resetDefaultState(),q=-1,O=null,y.pop(),y.length>0?(T=y[y.length-1],je.setTextureUnits(T.state.textureUnits),He===!0&&ie.setGlobalState(S.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?M=g[g.length-1]:M=null,P!==null&&P.renderEnd()};function En(E,U,X,V){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let be=U.isArrayCamera?xt:Ne;if(!E.frustumCulled||E.intersectsFrustum(be)){V&&dt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ct);let _e=me.update(E),se=E.material;se.visible&&M.push(E,_e,se,X,dt.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let be=U.isArrayCamera?xt:Ne;if(!E.frustumCulled||E.intersectsFrustum(be)){let _e=me.update(E),se=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),dt.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),dt.copy(_e.boundingSphere.center)),dt.applyMatrix4(E.matrixWorld).applyMatrix4(ct)),Array.isArray(se)){let Ee=_e.groups;for(let Ue=0,Xe=Ee.length;Ue<Xe;Ue++){let Le=Ee[Ue],Je=se[Le.materialIndex];Je&&Je.visible&&M.push(E,_e,Je,X,dt.z,Le,U)}}else se.visible&&M.push(E,_e,se,X,dt.z,null,U)}}}let ce=E.children;for(let be=0,_e=ce.length;be<_e;be++)En(ce[be],U,X,V)}function as(E,U,X,V){let{opaque:H,transmissive:ce,transparent:be}=E;T.setupLightsView(X),He===!0&&ie.setGlobalState(S.clippingPlanes,X),V&&we.viewport(Y.copy(V)),H.length>0&&lr(H,U,X),ce.length>0&&lr(ce,U,X),be.length>0&&lr(be,U,X),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function da(E,U,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Le=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new pn(1,1,{generateMipmaps:!0,type:Le?ui:kn,minFilter:Sn,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let ce=T.state.transmissionRenderTarget[V.id],be=V.viewport||Y;ce.setSize(be.z*S.transmissionResolutionScale,be.w*S.transmissionResolutionScale);let _e=S.getRenderTarget(),se=S.getActiveCubeFace(),Ee=S.getActiveMipmapLevel();S.setRenderTarget(ce),S.getClearColor(Z),J=S.getClearAlpha(),J<1&&S.setClearColor(16777215,.5),S.clear(),vt&&N.render(X);let Ue=S.toneMapping;S.toneMapping=Mi;let Xe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),He===!0&&ie.setGlobalState(S.clippingPlanes,V),lr(E,X,V),je.updateMultisampleRenderTarget(ce),je.updateRenderTargetMipmap(ce),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Je=0,ut=U.length;Je<ut;Je++){let We=U[Je],{object:st,geometry:Dt,material:Ce,group:Jt}=We;if(Ce.side===Ot&&st.layers.test(V.layers)){let gt=Ce.side;Ce.side=mn,Ce.needsUpdate=!0,Lo(st,X,V,Dt,Ce,Jt),Ce.side=gt,Ce.needsUpdate=!0,Le=!0}}Le===!0&&(je.updateMultisampleRenderTarget(ce),je.updateRenderTargetMipmap(ce))}S.setRenderTarget(_e,se,Ee),S.setClearColor(Z,J),Xe!==void 0&&(V.viewport=Xe),S.toneMapping=Ue}function lr(E,U,X){let V=U.isScene===!0?U.overrideMaterial:null;for(let H=0,ce=E.length;H<ce;H++){let be=E[H],{object:_e,geometry:se,group:Ee}=be,Ue=be.material;Ue.allowOverride===!0&&V!==null&&(Ue=V),_e.layers.test(X.layers)&&Lo(_e,U,X,se,Ue,Ee)}}function Lo(E,U,X,V,H,ce){P!==null&&H.isNodeMaterial&&P.setObject(E,H),E.onBeforeRender(S,U,X,V,H,ce),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(S,U,X,V,E,ce),H.transparent===!0&&H.side===Ot&&H.forceSinglePass===!1?(H.side=mn,H.needsUpdate=!0,S.renderBufferDirect(X,U,V,H,E,ce),H.side=yi,H.needsUpdate=!0,S.renderBufferDirect(X,U,V,H,E,ce),H.side=Ot):S.renderBufferDirect(X,U,V,H,E,ce),E.onAfterRender(S,U,X,V,H,ce)}function pa(E){let U=0;for(let X of E)X.texture!==null&&U++;return U}function os(E,U,X){U.isScene!==!0&&(U=nt);let V=ke.get(E),H=T.state.lights,ce=T.state.shadowsArray,be=H.state.version,_e=re.getParameters(E,H.state,ce,U,X,T.state.lightProbeGridArray),se=re.getProgramCacheKey(_e),Ee=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Ue=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=D.get(E.envMap||V.environment,Ue),V.envMapRotation=V.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Ee===void 0&&(E.addEventListener("dispose",lt),Ee=new Map,V.programs=Ee,V.programVariants=new Map);let Xe=Ee.get(se);if(Xe!==void 0){if(V.currentProgram===Xe&&V.lightsStateVersion===be)return ma(E,_e),Xe}else _e.uniforms=re.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,X,_e),E.onBeforeCompile(_e,S),Xe=re.acquireProgram(_e,se),Ee.set(se,Xe),V.uniforms=_e.uniforms;let Le=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Le.clippingPlanes=ie.uniform),ma(E,_e),V.needsLights=de(E),V.lightsStateVersion=be,V.needsLights&&(Le.ambientLightColor.value=H.state.ambient,Le.lightProbe.value=H.state.probe,Le.sunLights.value=H.state.sun,Le.sunLightShadows.value=H.state.sunShadow,Le.directionalLights.value=H.state.directional,Le.directionalLightShadows.value=H.state.directionalShadow,Le.spotLights.value=H.state.spot,Le.spotLightShadows.value=H.state.spotShadow,Le.rectAreaLights.value=H.state.rectArea,Le.ltc_1.value=H.state.rectAreaLTC1,Le.ltc_2.value=H.state.rectAreaLTC2,Le.pointLights.value=H.state.point,Le.pointLightShadows.value=H.state.pointShadow,Le.hemisphereLights.value=H.state.hemi,Le.sunShadowMatrix.value=H.state.sunShadowMatrix,Le.sunShadowCascade.value=H.state.sunShadowCascade,Le.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Le.spotLightMatrix.value=H.state.spotLightMatrix,Le.spotLightMap.value=H.state.spotLightMap,Le.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=pa(T.state.lightProbeGridArray),V.currentProgram=Xe,V.uniformsList=null,Xe}function jl(E,U,X,V,H){let ce=ke.get(E),be=ce.currentProgram.id+","+V+","+H,_e=ce.programVariants.get(be);return _e===void 0?(_e=os(E,U,X),ce.programVariants.set(be,_e)):(ce.currentProgram=_e,ce.uniformsList=null,ce.outputColorSpace=V,ce.toneMapping=H),_e}function si(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=jr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function ma(E,U){let X=ke.get(E);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function F(E,U,X,V,H){U.isScene!==!0&&(U=nt),je.resetTextureUnits();let ce=U.fog,be=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,_e=Q===null?S.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:at.workingColorSpace,se=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ee=D.get(V.envMap||be,se),Ue=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xe=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Le=!!X.morphAttributes.position,Je=!!X.morphAttributes.normal,ut=!!X.morphAttributes.color,We=Mi;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(We=S.toneMapping);let st=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Dt=st!==void 0?st.length:0,Ce=ke.get(V),Jt=T.state.lights;if(He===!0&&(Qe===!0||E!==O)){let St=E===O&&V.id===q;ie.setState(V,E,St)}let gt=!1,Ui=!1;V.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Jt.state.version||H.isBatchedMesh&&Ce.batching===!1||!H.isBatchedMesh&&Ce.batching===!0||H.isBatchedMesh&&Ce.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ce.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ce.instancing===!1||!H.isInstancedMesh&&Ce.instancing===!0||H.isSkinnedMesh&&Ce.skinning===!1||!H.isSkinnedMesh&&Ce.skinning===!0||H.isInstancedMesh&&Ce.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ce.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ce.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ce.instancingMorph===!1&&H.morphTexture!==null||Ce.envMap!==Ee||V.fog===!0&&Ce.fog!==ce||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ie.numPlanes||Ce.numIntersection!==ie.numIntersection)||Ce.vertexAlphas!==Ue||Ce.vertexTangents!==Xe||Ce.morphTargets!==Le||Ce.morphNormals!==Je||Ce.morphColors!==ut||Ce.morphTargetsCount!==Dt||Ce.numLightProbeGrids!==pa(T.state.lightProbeGridArray)?gt=!0:(Ce.outputColorSpace!==_e||Ce.toneMapping!==We)&&(Ui=!0):(gt=!0,Ce.__version=V.version);let nn=Ce.currentProgram;(gt===!0||Ui===!0)&&(nn=Ui===!0?jl(V,U,H,_e,We):os(V,U,H),P&&V.isNodeMaterial&&P.onUpdateProgram(V,nn,Ce));let Cs=!1,Rn=!1,Fn=!1,bt=nn.getUniforms(),Zt=Ce.uniforms;if(we.useProgram(nn.program)&&(Cs=!0,Rn=!0,Fn=!0),V.id!==q&&(q=V.id,Rn=!0),Cs||O!==E){we.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),bt.setValue(W,"projectionMatrix",E.projectionMatrix),bt.setValue(W,"viewMatrix",E.matrixWorldInverse);let Wt=bt.map.cameraPosition;Wt!==void 0&&Wt.setValue(W,qe.setFromMatrixPosition(E.matrixWorld)),_t.logarithmicDepthBuffer&&bt.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&bt.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),O!==E&&(O=E,Rn=!0,Fn=!0)}if(Ce.needsLights&&(Jt.state.sunShadowMap.length>0&&bt.setValue(W,"sunShadowMap",Jt.state.sunShadowMap,je),Jt.state.directionalShadowMap.length>0&&bt.setValue(W,"directionalShadowMap",Jt.state.directionalShadowMap,je),Jt.state.spotShadowMap.length>0&&bt.setValue(W,"spotShadowMap",Jt.state.spotShadowMap,je),Jt.state.pointShadowMap.length>0&&bt.setValue(W,"pointShadowMap",Jt.state.pointShadowMap,je)),H.isSkinnedMesh){bt.setOptional(W,H,"bindMatrix"),bt.setOptional(W,H,"bindMatrixInverse");let St=H.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),bt.setValue(W,"boneTexture",St.boneTexture,je))}H.isBatchedMesh&&(bt.setOptional(W,H,"batchingTexture"),bt.setValue(W,"batchingTexture",H._matricesTexture,je),bt.setOptional(W,H,"batchingIdTexture"),bt.setValue(W,"batchingIdTexture",H._indirectTexture,je),bt.setOptional(W,H,"batchingColorTexture"),H._colorsTexture!==null&&bt.setValue(W,"batchingColorTexture",H._colorsTexture,je));let un=X.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&$.update(H,X,nn),(Rn||Ce.receiveShadow!==H.receiveShadow)&&(Ce.receiveShadow=H.receiveShadow,bt.setValue(W,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Zt.envMapIntensity.value=U.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=i1()),Rn){if(bt.setValue(W,"toneMappingExposure",S.toneMappingExposure),Ce.needsLights&&K(Zt,Fn),ce&&V.fog===!0&&xe.refreshFogUniforms(Zt,ce),xe.refreshMaterialUniforms(Zt,V,ae,he,T.state.transmissionRenderTarget[E.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let St=v,Wt=0;for(let Yn of T.state.lightProbeGridArray)Yn.texture!==null&&(St.textures[Wt]=Yn.texture,St.min[Wt]=Yn.boundingBox.min,St.max[Wt]=Yn.boundingBox.max,St.resolution[Wt]=Yn.resolution,Wt++);for(let Yn in St)St[Yn].length=Wt;Zt.probesSH.value=St.textures,Zt.probesMin.value=St.min,Zt.probesMax.value=St.max,Zt.probesResolution.value=St.resolution}jr.upload(W,si(Ce),Zt,je)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(jr.upload(W,si(Ce),Zt,je),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&bt.setValue(W,"center",H.center),bt.setValue(W,"modelViewMatrix",H.modelViewMatrix),bt.setValue(W,"normalMatrix",H.normalMatrix),bt.setValue(W,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let St=V.uniformsGroups;for(let Wt=0,Yn=St.length;Wt<Yn;Wt++){let ga=St[Wt];Be.update(ga,nn),Be.bind(ga,nn)}}return nn}function K(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function de(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,U,X){let V=ke.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ke.get(E.texture).__webglTexture=U,ke.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let X=ke.get(E);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,X=0){Q=E,k=U,B=X;let V=null,H=!1,ce=!1;if(E){let _e=ke.get(E);if(_e.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(W.FRAMEBUFFER,_e.__webglFramebuffer),Y.copy(E.viewport),oe.copy(E.scissor),fe=E.scissorTest,we.viewport(Y),we.scissor(oe),we.setScissorTest(fe),q=-1;return}else if(_e.__webglFramebuffer===void 0)je.setupRenderTarget(E);else if(_e.__hasExternalTextures)je.rebindTextures(E,ke.get(E.texture).__webglTexture,ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ue=E.depthTexture;if(_e.__boundDepthTexture!==Ue){if(Ue!==null&&ke.has(Ue)&&(E.width!==Ue.image.width||E.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(E)}}let se=E.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(ce=!0);let Ee=ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ee[U])?V=Ee[U][X]:V=Ee[U],H=!0):E.samples>0&&je.useMultisampledRTT(E)===!1?V=ke.get(E).__webglMultisampledFramebuffer:Array.isArray(Ee)?V=Ee[X]:V=Ee,Y.copy(E.viewport),oe.copy(E.scissor),fe=E.scissorTest}else Y.copy(Re).multiplyScalar(ae).floor(),oe.copy(Ie).multiplyScalar(ae).floor(),fe=Oe;if(X!==0&&(V=L),we.bindFramebuffer(W.FRAMEBUFFER,V)&&we.drawBuffers(E,V),we.viewport(Y),we.scissor(oe),we.setScissorTest(fe),H){let _e=ke.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,X)}else if(ce){let _e=U;for(let se=0;se<E.textures.length;se++){let Ee=ke.get(E.textures[se]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+se,Ee.__webglTexture,X,_e)}}else if(E!==null&&X!==0){let _e=ke.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,_e.__webglTexture,X)}q=-1};function ye(E){let U=ke.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=_t.textureFormatReadable(E.format),U.__typeReadable=_t.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,X,V,H,ce,be,_e=0){if(!(E&&E.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(se=se[be],Array.isArray(se)&&(se=se[0])),se){we.bindFramebuffer(W.FRAMEBUFFER,se);try{let Ee=E.textures[_e],Ue=Ee.format,Xe=Ee.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+_e);let Le=ye(Ee);if(Le.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-V&&X>=0&&X<=E.height-H&&W.readPixels(U,X,V,H,le.convert(Ue),le.convert(Xe),ce)}finally{let Ee=Q!==null?ke.get(Q).__webglFramebuffer:null;we.bindFramebuffer(W.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(E,U,X,V,H,ce,be,_e=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(se=se[be],Array.isArray(se)&&(se=se[0])),se)if(U>=0&&U<=E.width-V&&X>=0&&X<=E.height-H){we.bindFramebuffer(W.FRAMEBUFFER,se);let Ee=E.textures[_e],Ue=Ee.format,Xe=Ee.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+_e);let Le=ye(Ee);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Je),W.bufferData(W.PIXEL_PACK_BUFFER,ce.byteLength,W.STREAM_READ),W.readPixels(U,X,V,H,le.convert(Ue),le.convert(Xe),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let ut=Q!==null?ke.get(Q).__webglFramebuffer:null;we.bindFramebuffer(W.FRAMEBUFFER,ut);let We=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await jd(W,We,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Je),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,ce),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Je),W.deleteSync(We),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,X=0){let V=Math.pow(2,-X),H=Math.floor(E.image.width*V),ce=Math.floor(E.image.height*V),be=U!==null?U.x:0,_e=U!==null?U.y:0;je.setTexture2D(E,0),W.copyTexSubImage2D(W.TEXTURE_2D,X,0,0,be,_e,H,ce),we.unbindTexture()},this.copyTextureToTexture=function(E,U,X=null,V=null,H=0,ce=0){let be,_e,se,Ee,Ue,Xe,Le,Je,ut,We=E.isCompressedTexture?E.mipmaps[ce]:E.image;if(X!==null)be=X.max.x-X.min.x,_e=X.max.y-X.min.y,se=X.isBox3?X.max.z-X.min.z:1,Ee=X.min.x,Ue=X.min.y,Xe=X.isBox3?X.min.z:0;else{let bt=Math.pow(2,-H);be=Math.floor(We.width*bt),_e=Math.floor(We.height*bt),E.isDataArrayTexture?se=We.depth:E.isData3DTexture?se=Math.floor(We.depth*bt):se=1,Ee=0,Ue=0,Xe=0}V!==null?(Le=V.x,Je=V.y,ut=V.z):(Le=0,Je=0,ut=0);let st=le.convert(U.format),Dt=le.convert(U.type),Ce;U.isData3DTexture?(je.setTexture3D(U,0),Ce=W.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(je.setTexture2DArray(U,0),Ce=W.TEXTURE_2D_ARRAY):(je.setTexture2D(U,0),Ce=W.TEXTURE_2D),we.activeTexture(W.TEXTURE0),we.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,U.flipY),we.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),we.pixelStorei(W.UNPACK_ALIGNMENT,U.unpackAlignment);let Jt=we.getParameter(W.UNPACK_ROW_LENGTH),gt=we.getParameter(W.UNPACK_IMAGE_HEIGHT),Ui=we.getParameter(W.UNPACK_SKIP_PIXELS),nn=we.getParameter(W.UNPACK_SKIP_ROWS),Cs=we.getParameter(W.UNPACK_SKIP_IMAGES);we.pixelStorei(W.UNPACK_ROW_LENGTH,We.width),we.pixelStorei(W.UNPACK_IMAGE_HEIGHT,We.height),we.pixelStorei(W.UNPACK_SKIP_PIXELS,Ee),we.pixelStorei(W.UNPACK_SKIP_ROWS,Ue),we.pixelStorei(W.UNPACK_SKIP_IMAGES,Xe);let Rn=E.isDataArrayTexture||E.isData3DTexture,Fn=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let bt=ke.get(E),Zt=ke.get(U),un=ke.get(bt.__renderTarget),St=ke.get(Zt.__renderTarget);we.bindFramebuffer(W.READ_FRAMEBUFFER,un.__webglFramebuffer),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Wt=0;Wt<se;Wt++)Rn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ke.get(E).__webglTexture,H,Xe+Wt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ke.get(U).__webglTexture,ce,ut+Wt)),W.blitFramebuffer(Ee,Ue,Ee+be,Ue+_e,Le,Je,Le+be,Je+_e,W.DEPTH_BUFFER_BIT,W.NEAREST);we.bindFramebuffer(W.READ_FRAMEBUFFER,null),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||ke.has(E)){let bt=ke.get(E),Zt=ke.get(U);we.bindFramebuffer(W.READ_FRAMEBUFFER,I),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,z);for(let un=0;un<se;un++)Rn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,bt.__webglTexture,H,Xe+un):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,bt.__webglTexture,H),Fn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Zt.__webglTexture,ce,ut+un):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Zt.__webglTexture,ce),H!==0?W.blitFramebuffer(Ee,Ue,Ee+be,Ue+_e,Le,Je,Le+be,Je+_e,W.COLOR_BUFFER_BIT,W.NEAREST):Fn?W.copyTexSubImage3D(Ce,ce,Le,Je,ut+un,Ee,Ue,be,_e):W.copyTexSubImage2D(Ce,ce,Le,Je,Ee,Ue,be,_e);we.bindFramebuffer(W.READ_FRAMEBUFFER,null),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Fn?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(Ce,ce,Le,Je,ut,be,_e,se,st,Dt,We.data):U.isCompressedArrayTexture?W.compressedTexSubImage3D(Ce,ce,Le,Je,ut,be,_e,se,st,We.data):W.texSubImage3D(Ce,ce,Le,Je,ut,be,_e,se,st,Dt,We):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,ce,Le,Je,be,_e,st,Dt,We.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,ce,Le,Je,We.width,We.height,st,We.data):W.texSubImage2D(W.TEXTURE_2D,ce,Le,Je,be,_e,st,Dt,We);we.pixelStorei(W.UNPACK_ROW_LENGTH,Jt),we.pixelStorei(W.UNPACK_IMAGE_HEIGHT,gt),we.pixelStorei(W.UNPACK_SKIP_PIXELS,Ui),we.pixelStorei(W.UNPACK_SKIP_ROWS,nn),we.pixelStorei(W.UNPACK_SKIP_IMAGES,Cs),ce===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&W.generateMipmap(Ce),we.unbindTexture()},this.initRenderTarget=function(E){ke.get(E).__webglFramebuffer===void 0&&je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?je.setTextureCube(E,0):E.isData3DTexture?je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?je.setTexture2DArray(E,0):je.setTexture2D(E,0),we.unbindTexture()},this.resetState=function(){k=0,B=0,Q=null,we.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var{PI:Yr,sin:s1,cos:r1}=Math;function Ip({ren:i,scene:e,root:t,cam:n,light:s,models:r}){let a=new pn(1,1,{generateMipmaps:!0,minFilter:Sn,magFilter:Mt,depthBuffer:!0}),o=new Xt,c=new G,l=new G,h={value:0},d={value:s.sdir},f={value:a.texture},p={value:new De},x={phase:h,solar:d,refl:f,refVP:p,skyTint:s.cu.c1,hour:s.cu.mood,fine:{value:!0}},w=new Ke,m=new G,u=new Ft,b=new Wn(new G(0,1,0),0),_=-1/0,v=-1,M=0;function T(q,O,Y){let oe=Y?700:360,fe=Math.round(oe*Math.min(n.aspect,1)),Z=Math.round(oe/Math.max(1,n.aspect)),J=m.distanceToSquared(n.position)>.001||u.angleTo(n.quaternion)>.003,te=Y?J?30:12:J?15:7;if(M===q&&v===s.cu.mood.value&&fe===a.width&&Z===a.height&&O-_<.94/te&&u.angleTo(n.quaternion)<.09&&m.distanceToSquared(n.position)<.72)return;a.setSize(fe,Z),n.getWorldDirection(l),c.copy(n.position),c.y=2*q-c.y,l.y*=-1,o.position.copy(c),o.lookAt(c.clone().add(l)),o.near=n.near,o.far=n.far,o.aspect=n.aspect,o.fov=2*Math.atan(1.36*Math.tan(n.fov*Yr/360))*180/Yr,o.updateProjectionMatrix(),o.updateMatrixWorld(),p.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);let he=i.getRenderTarget(),ae=i.clippingPlanes,ue=i.shadowMap.needsUpdate;s.sky.position.copy(c),s.cu.clock.value=O,b.constant=-q,i.clippingPlanes=[b],i.shadowMap.needsUpdate=!1;try{i.setRenderTarget(a),i.render(e,o),m.copy(n.position),u.copy(n.quaternion),_=O,M=q,v=s.cu.mood.value}finally{i.setRenderTarget(he),i.clippingPlanes=ae,i.shadowMap.needsUpdate=ue,s.sky.position.copy(n.position)}}let g=[];function y(q,O,Y){let oe=q.geometry,fe=oe.index.array,Z=oe.attributes.position,J=oe.attributes.color,te=new fe.constructor(fe.length),he=new G,ae=0;for(let ue=0;ue<fe.length;ue+=3){let Ge=fe[ue];if(Math.round(J.getX(Ge)*255)*65536+Math.round(J.getY(Ge)*255)*256+Math.round(J.getZ(Ge)*255)===O){if(Y)for(let Ie=0;Ie<3;Ie++)he.fromBufferAttribute(Z,fe[ue+Ie]).applyMatrix4(q.matrix),g.push(he.x,.028,he.z)}else te[ae++]=fe[ue],te[ae++]=fe[ue+1],te[ae++]=fe[ue+2]}ae<fe.length&&oe.setIndex(new Ct(te.slice(0,ae),1))}for(let[q,O]of Object.entries(r)){if(!/^g\d+$/.test(q))continue;let Y=new $t().setFromObject(O);Y.max.x>847&&Y.min.x<994&&Y.min.z<-247&&Y.max.z>-354&&y(O,1127985,!0)}let A=new yt;A.setAttribute("position",new et(g,3));let S=`
 varying vec3 vWorld;
 varying vec4 vRefl;
 uniform mat4 refVP;
 void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   vWorld=p.xyz;vRefl=refVP*p;
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,C=`
 uniform sampler2D refl;
 uniform float phase,hour;
 uniform vec3 skyTint;
 uniform bool fine,hasMirror;
 uniform vec3 solar;
 varying vec3 vWorld;
 varying vec4 vRefl;
 // Deep-water dispersion. Dampen waves smaller than the pixel footprint.
 vec2 band(vec2 p,vec2 d,float wavelength,float steepness,float seed){
    float k=6.2831853/wavelength;
    float arg=k*dot(p,d);
    float gate=1.-smoothstep(.6,3.9,fwidth(arg));
    float w=arg-phase*sqrt(9.81*k)*.61+seed;
    return gate*steepness*d*(sin(w)+.14*sin(2.*w+seed));
 }
 void main(){
  vec3 V=normalize(cameraPosition-vWorld);
  float range=length(cameraPosition-vWorld);
  vec2 p=vWorld.xz-vec2(860.,-257.);
  vec2 bend=vec2(sin(dot(p,vec2(1.1,.54))+.58*phase),sin(dot(p,vec2(-.32,1.2))-.77*phase));
  p+=.087*bend+.031*sin(p.yx*3.8+phase*.67);
  vec2 grad=vec2(0.);
  grad+=band(p,vec2(.994,.110),1.80,.017,1.32);
  grad+=band(p,vec2(-.71,.704),1.21,.013,5.46);
  grad+=band(p,vec2(.893,-.45),.86,.018,4.7);
  grad+=band(p,vec2(.97,.243),.55,.022,1.34);
  grad+=band(p,vec2(-.89,-.456),.43,.014,2.67);
  grad+=band(p,vec2(.955,-.298),.31,.021,4.2);
  grad+=band(p,vec2(.84,.542),.245,.016,5.64);
  grad+=band(p,vec2(-.96,.28),.193,.012,2.84);
  if(fine){
  grad+=band(p,vec2(.925,-.38),.152,.014,6.04);
  grad+=band(p,vec2(.972,.232),.118,.015,3.84);
  grad+=band(p,vec2(.60,-.8),.102,.011,2.51);
  grad+=band(p,vec2(-.992,.12),.076,.012,3.16);
  grad+=band(p,vec2(.993,-.119),.053,.011,4.43);
  grad+=band(p,vec2(.833,.554),.045,.009,5.67);
  grad+=band(p,vec2(.923,-.386),.031,.008,.97);
  }
  float wind=.92+.16*sin(.84*p.x+.59*p.y+.63*phase)+.11*sin(.27*p.x-1.1*p.y+.29*phase);
  grad*=wind;
  vec3 N=normalize(vec3(grad.x,1.,grad.y));
  vec3 R=reflect(-V,N);
  vec2 uv=.5+.5*vRefl.xy/max(.0001,vRefl.w);
  vec2 offset=vec2(-grad.y*.47,grad.x*.74)*(.26+.74*smoothstep(.006,.21,V.y));
  offset.y=max(offset.y,-V.y*.53);
  vec2 lookup=uv+offset;
  float lod=clamp(log2(1.+length(fwidth(lookup)*vec2(textureSize(refl,0))))-.55,1.8,5.4);
  vec3 mirror=hasMirror?textureLod(refl,lookup,max(.6,lod-1.2)).rgb:skyTint*.66;
  float evening=step(1.5,hour);
  // Tint transmission deep teal. At grazing incidence the actual scene takes over.
  float cosine=clamp(dot(N,V),.0,1.);
  float F=.031+.9*pow(1.-cosine,4.4);
  vec3 body=mix(vec3(.014,.062,.078),vec3(.035,.113,.139),smoothstep(.28,.76,V.y));
  body*=.84+1.42*grad.x+.09*bend.y;
  vec3 colour=mix(body,mirror*vec3(.80,.86,.93),F);
  float s=max(dot(R,solar),.0);
  vec3 H=normalize(V+solar);
  float spec=pow(max(0.,dot(H,N)),1800.);
  float trail=pow(max(0.,dot(normalize(-V.xz),normalize(solar.xz))),135.);
  vec3 sunset=mix(vec3(1.,.91,.75),vec3(1.,.54,.17),evening);
  colour+=sunset*(.17*pow(s,87.)*trail+3.6*pow(s,2490.)*(.15+.85*trail)+.87*spec*trail);
  colour+=evening*vec3(.14,.058,.018)*trail*pow(1.-V.y,2.);
  colour=mix(colour,skyTint,1.-exp(-.000018*range*range));
  gl_FragColor=vec4(colour,1.);
  #include <colorspace_fragment>
 }`,P=new Pt(A,new Mn({side:Ot,uniforms:x,vertexShader:S,fragmentShader:C}));x.hasMirror={value:!1},t.add(P);let L=new Un,I=new De,z=new Vt(new G(649,2,-178.6),13.9),k=new $t(new G(848,0,-353),new G(993,.1,-248));r.water1.visible=!1;let B,Q=!1;return(q,O)=>{h.value=q,x.fine.value=O,n.updateMatrixWorld(),L.setFromProjectionMatrix(I.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let Y=n.position.distanceTo(z.center),oe=Y<160&&L.intersectsSphere(z),fe=k.distanceToPoint(n.position)<(O?140:85)&&L.intersectsBox(k);!Q&&r.foam1&&(r.foam1.visible=!1,y(r.foam0,5934499,!1),Q=!0),oe&&!B&&(B=a1(x,S,t));let Z=oe&&Y<(O?43:31);B&&(i.getDrawingBufferSize(w),B.update(q,O,oe,Y,w.y*n.projectionMatrix.elements[5]/2,Q&&O&&Y<76)),P.visible=!1,x.hasMirror.value=fe&&!Z,Z?T(.184,q,O):fe&&T(.032,q,O),P.visible=!0,B&&(B.wet.visible=Z)}}function a1(i,e,t){let n=new Gt;t.add(n);let s={...i,focusLength:{value:1},sprayTime:{value:0},dropGain:{value:1}},r=[],a=1493171,o=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,c=[[9.07,46,1.25],[5.85,30,1.91],[2.44,13,2.71],[.53,5,4.12]];for(let[T,[g,y,A]]of c.entries())for(let S=0;S<y;S++){let C=2*Yr*S/y+.11*T;r.push([g*r1(C),-g*s1(C),A*(.81+.37*o()),o()*6.283])}let l=`
 uniform float sprayTime;
 uniform float focusLength,dropGain;
 uniform vec3 solar;
 attribute vec4 nozzle;
 const vec3 plaza=vec3(649.,.193,-178.6);
 float head(float launch) {
  float r=length(nozzle.xy);
  return nozzle.z*(1.+.14*sin(2.47*launch+r*.77)+.085*cos(1.83*launch+nozzle.w)+.054*cos(4.15*launch+.23*r));
 }
 vec2 steer(float launch){
   return .132*vec2(cos(nozzle.w+launch*.87),sin(nozzle.w+launch*.87))
         +.046*vec2(sin(launch*18.+nozzle.w),cos(launch*15.-nozzle.w))-.013*nozzle.xy;
 }
 vec2 windDrift(float t){
   return vec2(-.132,-.085)*t*t;
 }
 `;function h(T,g){let y=new Qa;y.index=T.index;for(let A of Object.keys(T.attributes))y.setAttribute(A,T.attributes[A]);for(let[A,S]of Object.entries(g))y.setAttribute(A,new _n(new Float32Array(S),4));return y.instanceCount=g.nozzle.length/4,y}function d(T,g,y,A){let S=new Pt(T,new Mn({uniforms:s,vertexShader:g,fragmentShader:y,transparent:!0,depthWrite:!1,depthTest:!0,side:Ot}));return S.material.forceSinglePass=!0,S.renderOrder=A,S.frustumCulled=!1,n.add(S),S}let f={nozzle:[],strand:[]};for(let T=0;T<3;T++)for(let g of r)f.nozzle.push(...g),f.strand.push(T===0?.033:.008+o()*.007,T===0?0:1,o()*6.28,T===0?.8:.49+.44*o());let p=new yn(1,1,6,20),x=d(h(p,f),l+`
  attribute vec4 strand;
  varying vec3 norm,eye;
  varying vec2 detail;
  varying float alpha;
  void main(){
   float h=nozzle.z;
   float side=strand.y;
   float q=strand.z;
   float f=uv.y*strand.w;
   float life=sqrt(h/4.905);
   float tau=life*f;
   float start=sprayTime-tau;
   float velocity=sqrt(head(start)*19.62)*(1.-side*(.068+.094*cos(q)));
   float elevation=velocity*tau-4.905*tau*tau;
   vec2 split=vec2(cos(q),sin(q))*(.25+.11*cos(start*13.+q));
   vec2 centre=nozzle.xy+windDrift(tau)+tau*(steer(start)+side*split);
   float a=uv.x*6.2831853;
   float roil=sin(a*3.+start*53.+q)+.53*cos(a*5.-start*106.);
   float radius=strand.x*(1.+.17*roil*smoothstep(0.,.37,f))*(1.+.6*f)*(1.-.43*smoothstep(.34,.94,uv.y));
   vec2 radial=vec2(cos(a),sin(a));
   centre+=radial*radius;
   vec3 point=plaza+vec3(centre.x,elevation,centre.y);
   vec4 view=viewMatrix*vec4(point,1.);
   norm=vec3(radial.x+.13*roil,.096*roil*(1.+3.8*f),radial.y-.085*roil);
   eye=cameraPosition-point;
   alpha=(1.-smoothstep(.51,1.,uv.y))*(1.-.41*side)*(.94+.06*roil);
   detail=vec2(a,start+q);
   gl_Position=projectionMatrix*view;
  }`,`
  varying vec3 norm,eye;
  varying vec2 detail;
  varying float alpha;
  uniform vec3 solar;
  void main(){
    vec3 N=normalize(norm),V=normalize(eye);
    float f=pow(1.-abs(dot(N,V)),2.55);
    float line=sin(detail.x*7.+detail.y*23.)*.5+.5;
    float sparkle=pow(max(0.,dot(reflect(-V,N),solar)),32.);
    float rim=pow(max(0.,dot(-V,solar)),5.);
    float lightness=.14+.35*f+.27*line+.21*max(0.,N.y);
    vec3 col=mix(vec3(.09,.175,.207),vec3(.84,.92,1.),lightness);
    col+=rim*vec3(.48,.27,.10)*(.23+f)+vec3(1.,.82,.56)*sparkle*1.6;
    gl_FragColor=vec4(col,(.27+.44*f+.24*line)*alpha);
    #include <colorspace_fragment>
  }`,4),w={nozzle:[],drop:[],launch:[]},m=320;for(let T=0;T<m;T++)for(let g of r){let y=o(),A=y<.25,S=y>.92,C=o()**1.67,P=o()*2*Yr,L=(o()-.55)*.29+.99,I=S?.016+.043*o():A?.0019+.0049*o()**2:.0022+.0058*o()**2.6;w.nozzle.push(...g),w.drop.push(o(),I,L,o()*6.28),w.launch.push(C,P,A?1:S?2:0,o())}let u=d(h(new yn(2,2),w),l+`
  attribute vec4 drop,launch;
  varying vec2 disk;
  varying vec4 tint;
  varying float crisp;
  void main(){
   float seed=drop.w;
   float kind=launch.z;
   bool rebound=kind==1.;
   bool mist=kind>1.;
   float life=sqrt(nozzle.z/4.905)*drop.z;
   float cycle=life*2.36;
   if(rebound)cycle=.32+.31*launch.w;
   float age=fract(sprayTime/cycle+drop.x)*cycle;
   float start=sprayTime-age-(rebound?2.*life:0.);
   float v0=sqrt(19.62*head(start))*drop.z;
   float total=v0/4.905;
   float tau=rebound?total:age;
   float u=tau/total;
   vec2 radial=vec2(cos(launch.y),sin(launch.y));
   vec2 dir=steer(start)+radial*(.054+.59*launch.x)*(.7+.32*launch.w);
   vec2 centre=nozzle.xy+dir*tau+windDrift(tau);
   float y=v0*tau-4.905*tau*tau;
   vec3 vel=vec3(dir.x,v0-9.81*tau,dir.y);
   float strength=smoothstep(.10,.33,u)*(1.-smoothstep(.985,1.,u));
   if(rebound){
     float rise=.47+1.56*launch.w;
     vec2 kick=(.37+1.18*launch.x)*vec2(cos(seed),sin(seed));
     centre+=kick*age;
     y=age*(rise-4.905*age);
     vel=vec3(kick.x,rise-9.81*age,kick.y);
     strength=1.-smoothstep(rise/4.905-.025,rise/4.905,age);
   }
   if(mist){
     centre+=windDrift(tau)*.9;
     strength*=smoothstep(.18,.49,u)*.012;
   }
   vec3 point=plaza+vec3(centre.x,y,centre.y);
   vec4 view=viewMatrix*vec4(point,1.);
   float ppm=focusLength/max(.15,-view.z);
   float radius=min(15.,drop.y*ppm*dropGain);
   float defocus=.34;
   float width=sqrt(radius*radius+defocus*defocus+.54);
   vec2 vs=(mat3(viewMatrix)*vel).xy;
   float streak=mist?0.:min(24.,length(vs)*ppm*.0045);
   vec2 axis=normalize(vs+vec2(.00001));
   float ha=width+streak;
   vec2 offset=(axis*ha*position.y+vec2(-axis.y,axis.x)*width*position.x)/ppm;
   view.xy+=offset;
   disk=position.xy;
   crisp=smoothstep(.32,1.15,radius/max(.58,defocus));
   vec3 V=normalize(cameraPosition-point);
   float back=pow(max(0.,dot(-V,solar)),6.);
   float sparkle=smoothstep(.77,.995,sin(seed*61.+age*9.));
   vec3 cool=vec3(.28,.55,.69);
   vec3 warm=vec3(.79,.78,.69);
   vec3 color=mix(cool,warm,.18+back*.71)+sparkle*vec3(1.,.83,.56)*1.68;
   float alpha=min(1.,2.07*radius*radius/(ha*width));
   tint=vec4(color,smoothstep(.22,.85,-view.z)*strength*alpha*(rebound?1.06:(.66+.23*back)));
   if(strength<.00001||y<-.002)gl_Position=vec4(2.,2.,2.,1.);
   else gl_Position=projectionMatrix*view;
  }`,`
   varying vec2 disk;
   varying vec4 tint;
   varying float crisp;
   void main(){
    float d2=dot(disk,disk);
    if(d2>1.)discard;
    float a=(1.-smoothstep(.12+.23*crisp,1.,d2))*tint.a;
    float glint=pow(max(0.,1.-length(disk-vec2(-.29,.38))*.95),4.);
    vec3 c=tint.rgb*(.76+.32*crisp*d2)+vec3(.94,.89,.76)*glint*crisp;
    gl_FragColor=vec4(c,a);
    #include <colorspace_fragment>
   }`,5),b=new Ha(13.79,160).rotateX(-Yr/2),_=d(b,e,`
   uniform sampler2D refl;
   uniform float sprayTime;
   uniform bool fine;
   uniform vec3 solar;
   varying vec3 vWorld;
   varying vec4 vRefl;
   vec2 rnd(vec2 p){
    vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.xx+a.yz)*a.zy);
   }
   vec2 splashAt(vec2 p){
    vec2 cell=floor(p),f=fract(p);
    vec2 n=vec2(0.);
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
      vec2 k=vec2(float(i),float(j));
      vec2 h=rnd(cell+k);
      vec2 d=f-k-h;
      float r=length(d);
      float age=fract(sprayTime*(1.86+h.x*.38)+h.y);
      float wave=r-.71*age;
      float a=smoothstep(0.,.12,age)*(1.-smoothstep(.25,1.,age));
      n+=d/(.05+r)*exp(-56.*wave*wave)*cos(51.*wave)*a;
    }
    return n;
   }
   void main(){
    vec2 p=vWorld.xz-vec2(649.,-178.6);
    float r=length(p);
    float a=atan(-p.y,p.x);
    vec2 row=vec2(9.07,46.);float gap=0.;
    if(r<7.46){row=vec2(5.85,30.);gap=.11;}
    if(r<4.15){row=vec2(2.44,13.);gap=.22;}
    if(r<1.49){row=vec2(.53,5.);gap=.33;}
    float da=6.283185/row.y;
    float dist=length(vec2(r-row.x,r*(mod(a-gap+da*.5,da)-da*.5)));
    float damp=1.-smoothstep(.22,1.34,dist+.095*sin(8.*p.x+12.*p.y)+.055*cos(13.*p.x-4.*p.y));
    damp*=smoothstep(.101,.116,dist)*smoothstep(.144,.18,min(abs(r-9.55),abs(r-5.35)));
    if(damp<=.001)discard;
    vec2 n=.006*cos(p.yx*23.+12.*sprayTime);
    if(fine)n+=.047*splashAt(p*3.5)+.015*splashAt(p*6.3+15.8);
    vec3 V=normalize(cameraPosition-vWorld);
    vec3 N=normalize(vec3(n.x,1.,n.y));
    float fr=pow(1.-max(0.,dot(V,N)),4.);
    vec2 uv=.5+.5*vRefl.xy/max(.0001,vRefl.w);
    vec3 mirror=textureLod(refl,uv+vec2(.42,.68)*n.yx,1.7+2.*min(1.,length(n)*13.)).rgb;
    float s=pow(max(0.,dot(reflect(-V,N),solar)),361.);
    vec3 c=mirror*vec3(.78,.86,.92)+s*vec3(1.,.84,.62);
    gl_FragColor=vec4(c,min(.80,damp*(.12+.64*fr+.21*s)));
    #include <colorspace_fragment>
   }`,2);_.position.set(649,.1802,-178.6);let v=new Ut(new qa(.048,.107,12).rotateX(-Yr/2),new Kt({color:9016216}),r.length),M=new De;return r.forEach(([T,g],y)=>v.setMatrixAt(y,M.makeTranslation(649+T,.19,-178.6+g))),n.add(v),{wet:_,update(T,g,y,A,S,C){if(n.visible=y,_.visible=!1,!y)return;let P=g&&A<54;v.visible=!C,s.sprayTime.value=T*.81,s.focusLength.value=S,s.dropGain.value=P?1.62:2.14,x.geometry.instanceCount=r.length*(P?3:1),u.geometry.instanceCount=r.length*(P?m:A<44?96:32),u.visible=A<80}}}var Zs=["\u65E5\u65B0\u697C",-48.04,-76.22,-43.21,-113.33,.254],Jr=8;function Lp(i,e,t,n,s,r,a,o,c=2100){let l=Math.min(i.width/e,i.height/t),h=(n-i.left-i.width/2)/l,d=(s-i.top-i.height/2)/l;if(Math.abs(h)>e/2||Math.abs(d)>t/2)return null;let f=e/c*r;return[a+h/f,o-d/f]}function Dp(i,e,t,n=()=>!1){if(!Number.isFinite(e)||!Number.isFinite(t)||!i.inCampus(e,t))return null;let s=(r,a)=>i.isFree(r,a,.4)&&!n(r,a);if(s(e,t))return{x:e,y:t,adjusted:!1};for(let r=.6;r<=90;r+=r<4?.42:1.1){let a=Math.min(128,Math.max(12,Math.ceil(r*3.2))),o;for(let c=0;c<a;c++){let l=c*Math.PI*2/a,h=e+r*Math.cos(l),d=t+r*Math.sin(l);if(!s(h,d))continue;let f={x:h,y:d,adjusted:!0};if(i.ground(h,d)>.06)return f;o||(o=f)}if(o)return o}return null}function Np(i,e,t){let{sin:n,cos:s,PI:r}=Math,a=new Kt({color:16777215,flatShading:!0,side:Ot}),o=new yt;o.setAttribute("position",new et([-.059,.006,0,-.015,.002,-.029,.041,.006,-.023,.078,.017,0,.018,0,.027,-.027,.005,.02,0,.014,0,.02,.019,0],3)),o.setIndex([0,1,6,1,2,6,6,2,7,7,2,3,3,4,7,7,4,6,6,4,5,0,6,5]),o.computeVertexNormals();let c=new Ut(o,a,760);c.frustumCulled=!1,c.receiveShadow=!0,i.add(c);let l=new Et,h=new Fe,d=[11958313,13539898,14068282,9601080,10112279,10056001],f=(P,L,I)=>{let z=n(P*89.1+L*173.65+733.71*I)*18829.715;return z-Math.floor(z)},p=1e7,x=1e7;function w(P,L){let I=Math.floor(P/6),z=Math.floor(L/6);if(p===I&&x===z)return;p=I,x=z;let k=0;for(let B=I-4;B<=I+4;B++)for(let Q=z-4;Q<=z+4;Q++){let q=6*(B+f(B,Q,0)),O=6*(Q+f(B,Q,1)),Y=f(B,Q,2),oe=Y<.2?12:Y<.6?4:2;for(let fe=0;fe<oe&&k<760;fe++){let Z=q+(f(B,Q,fe*5+3)-.5)*4.3,J=O+(f(B,Q,fe*5+4)-.5)*3.5,te=e.ground(Z,J);te<.024||te>.26||Math.hypot(Z-649,J-178.6)<14||(l.position.set(Z,te+.006,-J),l.rotation.set(0,f(B,Q,fe*5+5)*r*2,0),l.scale.setScalar(.53+f(B,Q,fe*5+6)*.62),l.updateMatrix(),c.setMatrixAt(k,l.matrix),c.setColorAt(k++,h.set(d[Math.floor(f(B,Q,fe*5+7)*6)])))}}c.count=k,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)}let m=new Gt;i.add(m);let u=new Kt({color:3558500,flatShading:!0}),b=new Kt({color:15656398,flatShading:!0});function _(P,L,I,z,k,B,Q,q){let O=new Pt(P,L);return O.position.set(I,z,k),O.scale.set(B,Q,q),O.castShadow=O.receiveShadow=!0,m.add(O),O}let v=new li(1,10,8),M=new xi(.088,.066,.398,10);for(let P of[-1,1]){let L=.128*P;_(v,u,.24,.537,L,.292,.111,.101),_(M,u,.47,.319,L,1,1,1).rotation.z=.13,_(v,u,.438,.512,L,.127,.122,.1),_(v,b,.577,.09,L,.155,.086,.081),_(v,b,.59,.041,L,.166,.038,.087);for(let I=0;I<3;I++)_(v,u,.561+I*.024,.168,L,.007,.006,.046)}let T=64,g=new Uint8Array(T*T*4);for(let P=0;P<T*T;P++){let L=(P%T+.5)/32-1,I=(Math.floor(P/T)+.5)/32-1;g[4*P+3]=Math.floor(Math.max(0,1-L*L-I*I)**2*101)}let y=new vn(g,T,T);y.magFilter=Mt,y.needsUpdate=!0;let A=new Ut(new yn(1,1),new rn({map:y,transparent:!0,depthWrite:!1,color:1513762}),t.places.length);A.frustumCulled=!1,i.add(A);let S=-1e5,C=0;return P=>{let{x:L,y:I}=P;if(w(L,I),m.visible=!!P.seat,P.seat&&(m.rotation.y=P.seat.angle,m.position.set(L,P.seat.level,-I)),Math.hypot(S-L,C-I)>4){let z=0;S=L,C=I;for(let k of t.places)Math.hypot(k.x-L,k.y-I)>70||(l.position.set(k.x,k.z+.008,-k.y),l.scale.set(k.k==="bin"?1.05:1.35,k.k==="bin"?1.8:3.25,1),l.rotation.set(-r*.5,k.a,0,"YXZ"),l.updateMatrix(),A.setMatrixAt(z++,l.matrix));A.count=z,A.instanceMatrix.needsUpdate=!0}}}var cn=i=>Math.floor(i/12),po=(i,e)=>i*4096+e;function El(i,e){let t=new Map,n=new Map,s=new Map;function r(u,b,_,v){let M=po(b,_),T=u.get(M);T?T.push(v):u.set(M,[v])}function a(u,b,_,v,M,T){for(let g=cn(_);g<=cn(M);++g)for(let y=cn(v);y<=cn(T);++y)r(u,g,y,b)}function o(u,b=!1,_=0,v=!1){let M=new Map,T=1/0,g=1/0,y=-1/0,A=-1/0;for(let C of u)for(let P=0,L=C.length-2;P<C.length;L=P,P+=2){let I=C[L],z=C[L+1],k=C[P],B=C[P+1];T=Math.min(T,I),y=Math.max(y,I),g=Math.min(g,z),A=Math.max(A,z);let Q=k-I,q=B-z,O=Math.hypot(Q,q);if(!O)continue;let Y={x:I,y:z,u:k,v:B,dx:Q,dy:q,length:O,sight:b,r:0};if(q)for(let oe=cn(Math.min(z,B));oe<=cn(Math.max(z,B));oe++)M.has(oe)||M.set(oe,[]),M.get(oe).push(Y);_||a(t,Y,Math.min(I,k),Math.min(z,B),Math.max(I,k),Math.max(z,B))}let S={rows:M,minX:T,maxX:y,minY:g,maxY:A,sight:b,height:_};return v||a(_?s:n,S,T,g,y,A),S}function c(u,b,_){if(b<u.minX||b>u.maxX||_<u.minY||_>u.maxY)return!1;let v=u.rows.get(cn(_)),M=!1;if(v)for(let T of v)T.y>_!=T.v>_&&T.x+(_-T.y)*T.dx/T.dy>b&&(M=!M);return M}function l(u,b,_,v=!1){a(t,{x:u,y:b,r:_,sight:v,length:0},u-_,b-_,u+_,b+_)}let h=o(e.boundary,!0,0,!0);for(let u of e.buildings)for(let b of u)o(b,!0);for(let u of e.solid)o(u,!0);for(let u of e.low)o(u);for(let[u,b]of e.ground)o(b,!1,u);for(let[u,b,_]of e.circles)l(u,b,_);for(let[u,b,_,,,v,M]of i.trees)l(b,_,e.trunks[u]*Math.max(v,M),!0);for(let[u,b,_,,v,M,T,,g]of i.props){if(g==="people"||g==="bike"&&u>=4&&u<=7)continue;let y=e.props[u],A=[],S=Math.cos(v),C=Math.sin(v);if(y){for(let P=0;P<y.length;P+=2){let L=y[P]*M,I=y[P+1]*T;A.push(b+L*S-I*C,_+L*C+I*S)}o([A])}}function d(u,b){let _=0,v=s.get(po(cn(u),cn(b)));if(v)for(let M of v)M.height>_&&c(M,u,b)&&(_=M.height);return _}function f(u,b,_){if(!c(h,u,b))return!1;let v=n.get(po(cn(u),cn(b)));if(v){for(let M of v)if((!_||M.sight)&&c(M,u,b))return!1}return!0}function p(u,b,_=.29){if(!f(u,b,!1))return!1;for(let v=cn(u-_);v<=cn(u+_);v++)for(let M=cn(b-_);M<=cn(b+_);M++){let T=t.get(po(v,M));if(T)for(let g of T){let y=u-g.x,A=b-g.y;if(g.length){let S=Math.max(0,Math.min(1,(y*g.dx+A*g.dy)/(g.length*g.length)));y-=S*g.dx,A-=S*g.dy}if(y*y+A*A<(_+g.r)**2)return!1}}return!0}function x(u,b,_,v,M,T){let g=_*_+v*v,y=1,A=0,S=0,C=cn(Math.min(u,u+_)-M),P=cn(Math.max(u,u+_)+M),L=cn(Math.min(b,b+v)-M),I=cn(Math.max(b,b+v)+M);for(let z=C;z<=P;z++)for(let k=L;k<=I;k++){let B=t.get(po(z,k));if(B)for(let Q of B){if(T&&!Q.sight)continue;let q=u-Q.x,O=b-Q.y,Y=M+Q.r;if(Q.length){let te=q*Q.dy-O*Q.dx>=0?1:-1,he=te*Q.dy/Q.length,ae=-te*Q.dx/Q.length,ue=-(he*_+ae*v);if(ue>1e-12){let Ge=(q*he+O*ae-Y)/ue;if(Ge>=-1e-8&&Ge<y){let Re=(q+Ge*_)*Q.dx+(O+Ge*v)*Q.dy;Re>=0&&Re<=Q.length*Q.length&&(y=Math.max(0,Ge),A=he,S=ae)}}}let oe=q*q+O*O-Y*Y;if(T&&oe<=0)return{time:0};let fe=-(q*_+O*v);if(fe<=0)continue;let Z=fe*fe-g*oe;if(Z<=0)continue;let J=Math.max(0,oe/(fe+Math.sqrt(Z)));if(J<y){y=J;let te=q+J*_,he=O+J*v,ae=Math.hypot(te,he);ae&&(A=te/ae,S=he/ae)}}}return{time:y,nx:A,ny:S}}function w(u,b,_,v,M=.29){for(let T=0;T<6;T++){let g=Math.hypot(_,v);if(g<=1e-8)break;let{time:y,nx:A,ny:S}=x(u,b,_,v,M,!1),C=y<1?Math.max(0,y-1e-5/g):1;if(u+=C*_,b+=C*v,y===1)break;let P=_*A+v*S;_=(_-P*A)*(1-y),v=(v-P*S)*(1-y)}return[u,b]}function m(u,b,_,v){return f(u,b,!0)&&f(_,v,!0)&&x(u,b,_-u,v-b,.001,!0).time===1}return{move:w,isFree:p,ground:d,clear:m,inCampus:(u,b)=>c(h,u,b)}}function o1([i,e,,t]){let n=Math.cos(t),s=Math.sin(t);return[[[-.91,-.1],[-.56,-.24],[.53,-.29],[.91,-.1],[.91,.1],[.53,.29],[-.56,.24],[-.91,.1]].flatMap(([a,o])=>[i+a*n-o*s,e+a*s+o*n])]}function Rl(i,e,t){let n=t.map(c=>c.bikes.map(o1));function s(c){let l=e.low.concat(n.flatMap(h=>h.slice(0,c)));return El(i,{...e,low:l})}let r=s(1/0),a,o;return c=>c!==2&&c!==0?r:(c!==o&&(a=s(c),o=c),a)}var ln=2503749,Zr=2369587,Ei=4740968,Qs=10596535,Cl=16775137,Fp=[16758807,2730475,2277281],Qr=[-1,1],{PI:Pl,sin:Up,cos:Op}=Math,gn=null;function kp(i){let e=[[],[]],t=new G(0,1,0);function n(o,c,l,h,d){o.translate(l,h,d);let f=new Fe(c??16777215),p=new Float32Array(o.attributes.position.count*3);for(let x=0;x<p.length;x+=3)f.toArray(p,x);o.setAttribute("color",new Ct(p,3)),e[+(c===gn)].push(o)}function s(o,c,l,h,d,f,p,x=0){n(new ti(d,f,p).rotateZ(x),o,c,l,h)}function r(o,c,l,h,d,f,p,x,w=i?7:4){let m=new G(f-l,p-h,x-d),u=new xi(c,c,m.length(),w,1,!0);u.applyQuaternion(new Ft().setFromUnitVectors(t,m.normalize())),n(u,o,(l+f)/2,(h+p)/2,(d+x)/2)}function a(o,c,l,h,d,f){n(new xi(d,d,f,i?12:6).rotateX(Pl/2),o,c,l,h)}for(let o of Qr){let c=.559*o,l=.328;if(n(new hi(.301,.027,i?6:4,i?32:12),Zr,c,l,0),i){n(new hi(.274,.009,4,32),Qs,c,l,0);for(let p=0;p<16;p++){let x=(p+.32*o)*Pl/8;r(Qs,.0028,c,l,p%2?.026:-.026,c+.274*Op(x),l+.274*Up(x),0,3)}a(ln,c,l,0,.043,.13),a(Qs,c,l,0,.02,.155),s(16759881,c-.18*o,l+.045,0,.039,.071,.015,.2*o)}else for(let p=0;p<4;p++){let x=(p+.31*o)*Pl/4,w=.288*Op(x),m=.288*Up(x);r(Ei,.005,c-w,l-m,0,c+w,l+m,0,3)}let h=o<0?.52:.66,d=o<0?2.47:2.26,f=new hi(.342,.014,4,i?17:7,d);n(f.scale(1,1,2.95).rotateZ(h),gn,c,l,0),i&&(r(Ei,.0055,c,l,.05*o,c-.324,.444,.034*o,4),r(Ei,.0055,c,l,-.05*o,c-.324,.444,-.034*o,4))}r(gn,.037,-.091,.303,0,-.248,.733,0),r(gn,.04,-.097,.316,0,.116,.397,0),r(gn,.04,.101,.385,0,.407,.748,0),r(gn,.021,-.185,.562,0,.072,.468,0),r(gn,.021,.056,.464,0,.396,.746,0),r(gn,.036,.421,.694,0,.379,.888,0),r(Qs,.022,.379,.88,0,.34,1.056,0),r(Qs,.021,-.246,.716,0,-.306,.879,0);for(let o of Qr)o<0&&!i||(r(gn,.019,-.56,.328,o*.055,-.244,.724,o*.03),r(gn,.017,-.56,.328,o*.055,-.091,.303,o*.055),r(gn,.021,.559,.328,o*.055,.418,.708,o*.023));if(i){for(let o of[.36,.48,.6]){let c=.101+.306*o,l=.385+.363*o;r(Cl,.041,c,l,0,c+.014,l+.0166,0)}r(ln,.038,-.241,.704,0,-.253,.743,0),r(ln,.035,.38,.882,0,.375,.911,0)}if(s(ln,-.357,.596,0,.114,.12,.126,-.57),s(gn,-.361,.636,0,.125,.052,.138,-.57),s(Ei,-.882,.455,0,.046,.088,.071,-.36),s(14761025,-.903,.457,0,.016,.056,.059,-.36),a(gn,-.091,.303,.081,.107,.037),s(gn,-.335,.32,.081,.455,.129,.035,-.05),i){a(gn,-.557,.327,.081,.067,.036),s(Cl,-.365,.331,.101,.196,.021,.005,-.05),a(ln,-.091,.303,0,.069,.218),a(Qs,-.09,.303,0,.029,.238);for(let o of Qr){let c=-.091+o*.121,l=.303-o*.087;r(Ei,.016,-.091,.303,o*.109,c,l,o*.122),s(ln,c,l,o*.161,.094,.029,.105),s(16759085,c,l,o*.214,.064,.017,.005)}}r(ln,.013,-.277,.31,.064,-.408,.017,.245),s(Zr,-.407,.018,.245,.055,.023,.04),n(new li(1,i?12:6,i?6:3).scale(.111,.046,.102),Zr,-.342,.895,0),i&&n(new li(1,10,5).scale(.109,.032,.047),Zr,-.245,.903,0),s(ln,.335,1.06,0,.104,.061,.105,.26),i&&(s(Cl,.331,1.091,0,.077,.005,.075,.26),s(ln,.33,1.095,0,.051,.006,.051,.26));for(let o of Qr)r(Qs,.016,.34,1.056,0,.302,1.11,o*.195),r(Zr,.024,.31,1.106,o*.166,.251,1.11,o*.284),i&&(r(Ei,.008,.31,1.084,o*.166,.316,1.057,o*.26),r(ln,.005,.31,1.084,o*.166,.41,.866,o*.102,4),r(Ei,.011,.559,.328,o*.066,.58,.742,o*.115),r(gn,.0245,.258,1.11,o*.274,.25,1.11,o*.284),n(new li(.023,7,4),Zr,.25,1.11,o*.284));if(s(ln,.424,.772,0,.116,.055,.084),i){s(ln,.586,.751,0,.275,.021,.316);for(let o of Qr){s(ln,.586,.966,o*.185,.321,.022,.019),s(ln,.586+o*.157,.966,0,.019,.022,.379);for(let c=-3;c<=3;c++){let l=c/3;r(Ei,.0055,.586+.134*l,.75,o*.154,.586+.157*l,.966,o*.184,4),r(Ei,.0055,.586+o*.134,.75,l*.154,.586+o*.157,.966,l*.184,4)}s(ln,.586,.842,o*.167,.29,.01,.009),s(ln,.586+o*.145,.842,0,.009,.01,.34)}}else{s(ln,.586,.751,0,.275,.027,.316);for(let o of Qr){s(ln,.586,.966,o*.185,.321,.027,.021),s(ln,.586+o*.157,.966,0,.021,.027,.379);for(let c of[-1,0,1])r(Ei,.01,.586+c*.134,.75,o*.154,.586+c*.157,.966,o*.184,3)}}return s(gn,.741,.859,0,.024,.129,.191,-.105),s(Cl,.755,.867,0,.006,.034,.119,-.105),e.map(o=>{let c=[],l=[],h=[],d=[];for(let p of o){let x=c.length/3;for(let w of p.index.array)d.push(x+w);c.push(...p.attributes.position.array),l.push(...p.attributes.normal.array),h.push(...p.attributes.color.array),p.dispose()}let f=new yt;return f.setIndex(d),f.setAttribute("position",new et(c,3)),f.setAttribute("normal",new et(l,3)),f.setAttribute("color",new et(h,3)),f})}function c1(){let t=new Uint8Array(12288);for(let r=0;r<32;r++)for(let a=0;a<96;a++){let o=((a+.5)/96-.5)*2.24,c=(.5-(r+.5)/32)*.75,l=(d,f,p,x)=>Math.max(0,1-(d/p)**2-(f/x)**2)**2,h=62*l(o,c,1.11,.36)+145*l(Math.abs(o)-.559,c,.232,.096)+85*l(o+.407,c-.245,.11,.084);t.set([255,255,255,Math.round(h)],4*(r*96+a))}let n=new vn(t,96,32);n.minFilter=n.magFilter=Mt,n.needsUpdate=!0;let s=new rn({map:n,color:1581108,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return[new yn(2.24,.75).rotateX(-Pl/2),s]}var $s;function Il(i,e){$s??={near:kp(!0),far:kp(!1),shade:c1(),material:new Kt({vertexColors:!0})};let t=[];for(let x of e)x.bikes.forEach(([w,m,u,b],_)=>{let v=new De().makeRotationY(b).setPosition(w,u+.009,-m),M=new De().makeRotationY(b).multiply(new De().makeRotationX(.043+.006*(_%3))).setPosition(w,u,-m);t.push({x:w,y:m,body:M,m:v,i:_,color:new Fe(Fp[(_+Number(x.id))%Fp.length])})});function n(x,w,m,u=$s.material){let b=new Ut(x,u,t.length);return b.name="\u505C\u653E\u7684\u5171\u4EAB\u5355\u8F66",b.castShadow=m,b.receiveShadow=u===$s.material,b.frustumCulled=!1,b.instanceMatrix.setUsage(Dn),w&&t.length&&(b.setColorAt(0,t[0].color),b.instanceColor.setUsage(Dn)),b.visible=!1,b.count=0,i.add(b),b}let s=$s.near.map((x,w)=>n(x,w,!0)),r=$s.far.map((x,w)=>n(x,w,!1)),a=n($s.shade[0],!1,!1,$s.shade[1]),o=[...s,...r,a],c=1/0,l=1/0,h,d,f=0;function p(x,w,m,u=1/0){if(h===m&&d===u&&(x-c)**2+(w-l)**2<.36)return;c=x,l=w,h=m,d=u,f=0;for(let v of o)v.count=0;let b=(m?21:10)**2,_=(m?100:59)**2;for(let v of t){if(v.i>=u)continue;let M=(v.x-x)**2+(v.y-w)**2;if(M>_)continue;let[T,g]=M<=b?s:r;T.setMatrixAt(T.count++,v.body),g.setColorAt(g.count,v.color),g.setMatrixAt(g.count++,v.body),M<45**2&&a.setMatrixAt(a.count++,v.m),f++}for(let v of o)if(v.visible=v.count>0,!!v.visible)for(let M of[v.instanceMatrix,v.instanceColor])M&&(M.clearUpdateRanges(),M.addUpdateRange(0,v.count*M.itemSize),M.needsUpdate=!0)}return{update:p,get count(){return f}}}var xs=["\u6885\u83DC\u6263\u8089\u997C","\u94C1\u677F\u725B\u8089\u6C49\u5821","\u6B63\u65B0\u9E21\u6392","\u4E34\u6986\u70B8\u9E21\u817F","\u5BCC\u5229\u6765","\u53E4\u65E9\u96C6"];var $r="#25262c",It="#fff7e1",Bp="#ffce75",mo="#e4f5ff",go="#aa2530";function zp(i){let e=document.createElement("canvas");e.width=i,e.height=i*2560/2048;let t=e.getContext("2d");t.scale(i/2048,i/2048);let n=(p,x,w,m,u)=>{t.fillStyle=u,t.fillRect(p,x,w,m)},s=(p,x,w,m,u=w)=>{t.beginPath(),t.ellipse(p,x,w,u,0,0,Math.PI*2),t.fillStyle=m,t.fill()};function r(p,x,w,m,u,b=1024,_=800,v="sans-serif"){t.fillStyle=u,t.font=_+" "+m+'px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",'+v,t.textBaseline="middle",t.textAlign="center",t.fillText(p,x,w,b)}function a(p,x,w,m,u,b,_){t.save(),t.shadowColor="#0f1013",t.shadowOffsetY=5,r(p,x,w,m,u,b),t.shadowOffsetY=0,t.shadowBlur=9*i/2048,t.shadowColor=_,r(p,x,w,m,u,b),t.restore()}function o(p,x,w,m,u,b){let _=t.createLinearGradient(p,x,p,x+m);_.addColorStop(0,u),_.addColorStop(1,b),n(p,x,w,m,_)}function c(p,x,w,m){if(t.save(),t.translate(x,w),t.scale(m/50,m/50),s(0,34,46,"#3b131539",8),p===0||p===4){s(0,6,46,"#99441e",32),s(0,-3,46,"#ffb451",32),s(0,-5,41,"#ffdd91",26);for(let u=0;u<32;u++){let b=u*2.4,_=6+u;s(_*Math.cos(b),.61*_*Math.sin(b)-6,1.4+u%4,["#b65b30","#de9141","#ffecc3"][u%3],1+u%3)}}else if(p===1){s(0,21,45,"#d77a26",15),n(-44,11,88,10,"#ffbf56");for(let u=-3;u<=3;u++)s(u*12,12+Math.sin(u*3)*5,12,"#7ea140",7);s(0,6,47,"#532d20",12),s(0,-4,46,"#f8ab30",8),s(0,-9,44,"#ab3220",6),s(0,-16,44,"#ffb54d",18);for(let u=0;u<13;u++)s(Math.cos(u*2.4)*Math.sqrt(u)*10,-16+Math.sin(u*2.4)*Math.sqrt(u)*4,2.6,It,1.4)}else if(p===6)n(-27,-29,54,67,"#efaa22"),n(-25,-28,50,66,"#ffdb68"),n(-23,-6,46,25,It),r("\u7389\u7C73",0,7,16,"#6f4b26"),n(5,-46,5,22,"#69b697"),n(-30,-32,60,9,"#fff9eb"),n(-22,-22,3,52,"#ffffff7a");else if(p===7){s(0,7,40,"#b29776",31),s(0,2,40,"#fffcf0",31),s(0,3,25,"#754525",18),s(0,1,19,"#edab3c",13);for(let u=-1;u<2;u++)s(u*10,4-u*5,5,"#729349",4);n(-38,18,76,10,"#313929")}else if(p===5){s(0,-5,32,"#e4525a");for(let u=-2;u<=2;u++)s(u*13,23+Math.cos(u*4)*4,6,"#e4525a",10);for(let u of[-1,1])s(u*13,-7,3,It);s(0,5,7,It,6),s(0,5,4,go,3)}else{p===2?(t.translate(0,9),t.scale(1.32,1.05)):(t.rotate(.48),n(-6,4,12,36,It),s(-5,37,8,It),s(5,37,8,It)),s(0,-10,32,"#a7421d",35),s(-3,-14,31,"#ef8a26",33);for(let u=0;u<28;u++){let b=u*2.4,_=Math.sqrt(u)*5.5;s(-3+Math.cos(b)*_,-14+Math.sin(b)*_,2+u%3,[Bp,"#ffc348","#d65e1d"][u%3])}}t.restore()}let l=[["\u6885\u83DC\u6263\u8089\u997C","\u53F0\u6E7E\u996D\u56E2","\u73B0\u70E4\u51FA\u7089"],["\u94C1\u677F\u725B\u8089\u6C49\u5821","\u7389\u7C73\u6C41","\u70B8\u9E21\u817F"],["\u6B63\u65B0\u9E21\u6392","\u9E21\u6392","\u73B0\u70B8\u9E21\u6392"],["\u4E34\u6986\u70B8\u9E21\u817F","\u70B8\u9E21\u817F","\u73B0\u70B8\u51FA\u9505"]],h=["\u53F0\u6E7E\u996D\u56E2\u3000\u9999\u9165\u6885\u83DC\u6263\u8089\u997C","\u94C1\u677F\u725B\u8089\u6C49\u5821\u3000 \u9E21\u6392\u3000 \u7389\u7C73\u6C41","\u6B63\u65B0\u9E21\u6392\u3000\u73B0\u70B9\u73B0\u70B8","\u672C\u5E97\u652F\u6301\u5C0F\u7A0B\u5E8F\u4E0B\u5355"],d=[[0,7,0],[1,6,3],[2,2,2],[3,3,3]],f=[[["#e3b544",go],["#ffebb2",go],["#ddf4ff","#275071"]],[["#e8f5ea","#315038"],["#294e44","#ffd339"],["#f8bb39","#c03520"]],[["#dfefef","#9d3023"],["#fff4d9",go],["#c62c34",It]],[["#fce890",go],["#f6de62","#94242b"],["#c73632",It]]];for(let p=0;p<4;p++){if(t.save(),t.translate(p%2*1024,Math.floor(p/2)*800),o(0,0,1024,272,"#35353c","#20212a"),p===0)n(37,44,155,181,It),s(114,113,63,"#e9ac35"),c(0,113,116,60),r("\u6885 \u83DC",114,197,33,$r),a(xs[p],598,122,146,Bp,758,"#fac26248"),r("\u73B0 \u70E4 \u51FA \u7089",764,228,36,It);else if(p===1){for(let m=0;m<2;m++)s(70,76+m*118,52,mo),r("\u997C\u9762"[m],70,79+m*118,60,"#3763a3");a(xs[p],571,117,139,mo,832,"#80bdff77"),r("\u9E21\u6392  |  \u7389\u7C73\u6C41",754,225,42,It)}else p===2?(a(xs[p],483,145,204,"#f4faff",880,"#cfebff40"),r("\xAE",932,67,51,mo)):(s(102,117,78,"#c66376"),s(102,117,65,It),c(3,102,122,55),a(xs[p],551,119,140,mo,708,"#95bfff68"),r("\u73B0 \u70B8 \u9E21 \u817F",658,225,35,It),c(3,952,132,78));let x=p>1;n(0,272,1024,120,x?"#350e17":"#131c24"),a(h[p],512,335,x?79:71,x?"#ff534d":"#cdedff",970,x?"#ff1212":"#91dbff");for(let m=275;m<390;m+=6)n(0,m,1024,1,"#110c154a");for(let m=1;m<1024;m+=6)n(m,272,1,120,"#110c1535");if(x)for(let m=6;m<1024;m+=20)for(let u of[280,384])n(m,u,10,3,"#f7574b");let w=l[p];n(0,392,1024,142,"#282729");for(let m=0;m<3;m++){let[u,b]=f[p][m],_=342*m;if(n(_+7,399,326,128,m===0?"#ffeebe":"#e7f6fa"),c(d[p][m],_+72,466,55),r(w[m],_+221,443,32,"#663822",182),n(_+143,471,153,3,"#ce8c50"),r(m===1?"\u53D6 \u9910":"\u73B0 \u5236",_+222,498,20,"#68514b"),n(_+5,535,330,264,$r),n(_+11,541,318,251,u),p===1&&m===2)r("\u70B8\u9E21\u817F",_+170,672,96,b,295);else{r(w[m],_+170,595,51,b,294),p>1&&m===1?(c(p,_+114,696,67),c(p,_+214,714,69)):c(d[p][m],_+170,703,89);for(let v of[-1,1])for(let M=0;M<3;M++)n(_+170+v*118-12,681+M*14,24,4,b)}}t.restore()}for(let p=0;p<2;p++){if(t.save(),t.translate(p*1024,1600),n(0,0,1024,448,$r),!p)s(118,94,80,It),c(4,118,95,67),a(xs[4],471,95,136,It,478,"#fff8de50"),r("BAKERY",858,67,51,It,252),n(731,106,254,45,It),r("\u70D8 \u7119",856,130,34,$r),r("\u9C9C \u70E4 \u9762 \u5305",512,233,61,mo);else{for(let x=0;x<10;x++)n(33+31*x,0,15,180,"#f5f2e3");n(348,4,660,172,"#fffef5"),r(xs[5],662,95,146,"#34333c",596,650),Array.from("\u624B\u4F5C\u8C46\u82B1\u751C\u54C1").forEach((x,w)=>{s(202+w*124,231,52,"#ffbf39",47),r(x,202+w*124,233,65,$r)})}for(let x=0;x<2;x++)n(2+x*512,290,508,156,x?"#2e3839":p?"#ad4120":"#844924"),c(p?5:4,x*512+92,371,70),r((p?["\u7AE0\u9C7C\u70E7","\u624B\u4F5C\u8C46\u82B1"]:["\u73B0\u70E4\u9762\u5305","\u7CD5\u70B9"])[x],x*512+328,370,70,It,326);t.restore()}t.save(),t.translate(0,2048),n(0,0,2048,512,$r),n(0,0,1024,256,"#342924"),r("BURGER KING",512,90,134,It,968),n(0,171,1024,85,"#8b3425"),r("\u6C49  \u5821  \u738B",512,214,58,It);for(let p=0;p<2;p++){let x=1024+512*p;r(p?"6":"1",x+110,128,156,It),r("\u53F7\u95E8",x+210,150,44,It),r("\u65E5\u65B0\u697C",x+374,145,58,It)}return n(0,256,1024,256,"#95918a"),a("H E Y T E A",388,389,122,"#fffefb",690,"#fff4d480"),r("\u559C \u8336",869,390,84,"#fffefb",234),n(1024,256,1024,256,"#be1526"),r("\u6768 \u56FD \u798F",1328,383,120,It,542),r("\u9EBB\u8FA3\u70EB",1812,357,74,It),r("YANGGUOFU",1812,439,38,It),t.restore(),e}var bo=23.6*Math.PI/180,Gp=Math.cos(bo),Vp=Math.sin(bo),er=(i,e)=>[-23.2305+Gp*(.45-i)-Vp*(41.6+e),-150.4915+Vp*(.45-i)+Gp*(41.6+e)];function Hp(i){let e=(t,n,s,r)=>[[...er(t,s),...er(n,s),...er(n,r),...er(t,r)]];for(let t of[-32.68,33.45]){let n=Math.sign(t);i.solid.push(e(t-.1*n,t+.41*n,-29.58,.32))}i.ground.push([.151,e(-37.18,-32.68,-29.6,.4)]);for(let t of[-1,1])i.low.push(e(5.29*t,12.37*t,-.21,.168)),i.solid.push(e(12.12*t,12.38*t,.06,2.47))}function Wp(i,e,t){if(i==="east"||i==="west"){let c=i==="east"?1:-1,[l,h]=er(.45-c*(e<1?45:48.5),(e<1?c===1?28.9:29.8:c===1?34:27)-41.6);return t.isFree(l,h,.46)?{x:l,y:h,yaw:bo+(c===1?Math.PI:0),pitch:.129}:void 0}i==="1"&&e<1&&(i="left");let n=i==="left"?-1:i==="right"?1:0;if(!n&&i!=="1")return;let s=n*6.82,r=n?Math.min(17,Math.max(6,7.36/e)):Math.min(23,Math.max(15,24.8/e)),[a,o]=er(s,r);if(t.isFree(a,o,.46))return{x:a,y:o,yaw:bo-Math.PI/2-n*Math.atan(2.76/r),pitch:Math.atan((n?.66:1.66)/r)}}function qp(){let[i,e]=er(0,0),t=new Gt;t.name="\u65E5\u65B0\u697C \xB7 \u5317\u95E8\u4E00\u5C42",t.position.set(i,0,-e),t.rotation.y=bo+Math.PI;let n=[],s=[],r=[],a=[],o=[],c=9343635,l=3420985,h=2303017;function d(m,u,b){let _=new De().makeRotationY(b).setPosition(m,0,u);function v(T,g,y,A,S,C,P,L=!1){let I=new De().makeScale(A,S,C).setPosition(T,g,y).premultiply(_);(L?s:n).push([I,P])}function M(T,g,y,A,S,C,P,L,I=0,z=1024){let k=C%2*1024,B=C<6?Math.floor(C/2)*800:2048+(C>=8?256:0),Q=r.length/3;for(let[q,O]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Y=new G(T+q*A/2,g+O*S/2,y).applyMatrix4(_);r.push(Y.x,Y.y,Y.z),a.push((k+(q===1?z-2:I+2))/2048,1-(B+(O===1?P+2:L-2))/2560)}o.push(Q,Q+1,Q+2,Q,Q+2,Q+3)}return{box:v,panel:M}}for(let m=0;m<4;m++){let{box:u,panel:b}=d([-10.55,-7.03,7.03,10.55][m],0,0),_=m===1?-.295:m===2?.295:0;u(0,3.61,-.025,3.52,1.01,.22,l),b(_,3.61,.092,3.49-2*Math.abs(_),.89,m,0,272);for(let M of[3.13,4.09])u(0,M,.028,3.52,.078,.22,14145225);u(0,2.871,-.06,3.52,.453,.23,h),b(_,2.87,.061,3.517-2*Math.abs(_),.402,m,272,392),u(0,1.85,-.398,3.51,1.77,.058,[5258546,4206892,6695465,4205097][m]);for(let M=0;M<4;M++)u(-.26+M*.162,1.735,-.343,.102,.219,.071,[10112313,10913626,7898226,9851715][(M+m)%4]),u(-.26+M*.162,1.868,-.343,.063,.052,.048,13942947);u(0,1.601,-.335,.981,.043,.141,c);for(let M=0;M<3;M++){let T=(M-1)*1.12;u(T,2.394,-.18,1.088,.433,.15,l),b(T,2.394,-.096,1.057,.4,m,392,534,M*342,M*342+340),u(T,2.164,-.225,.91,.018,.14,16768672),b(T,2.144,-.114,.886,.026,0,54,67,42,58)}u(0,.621,-.18,3.52,.912,.447,l),u(0,.227,.055,3.5,.118,.047,h),b(0,.644,.052,3.36,.758,m,534,800),u(0,1.064,-.1,3.49,.095,.534,c),u(0,1.029,.16,3.49,.025,.034,12961466);for(let M of[-1.718,1.718])u(M,1.896,-.167,.085,1.595,.39,l);for(let M of[-.56,.56])u(M,1.645,-.025,.059,1.115,.092,l);for(let M of[-1.122,1.122])u(M,1.637,-.038,1.065,1.066,.012,9291478,!0);let v=(m%2?1:-1)*1.11;for(let M of[1.164,1.397,1.63]){u(v,M,-.188,.958,.034,.316,c);for(let T=-2;T<=2;T++)u(v+.174*T,M+.063,-.174,.141,.085,.19,(T+m+Math.round(M*2))%3?15179851:11824689)}for(let M of[-1,1])u(v+M*.458,1.408,-.073,.035,.564,.03,c);if(u(v,1.694,-.181,.966,.083,.32,6968656),u(v,1.642,-.058,.862,.028,.034,16764532),m<2)for(let M=-1;M<=1;M++){let T=-v+M*.286;u(T,1.23,-.207,.241,.259,.257,12170923),u(T,1.499,-.207,.209,.308,.219,[16766042,16181195,10669777][M+1]),u(T,1.668,-.207,.233,.049,.225,c),u(T,1.346,-.056,.043,.093,.088,h)}else for(let M=-2;M<=2;M++){let T=-v+M*.17;u(T,1.24,-.204,.113,.275,.127,M%2?11348276:14725442),u(T,1.405,-.204,.069,.07,.079,16774093)}u(.334,1.205,-.088,.294,.19,.095,h),u(.334,1.207,-.033,.255,.147,.015,9028288),u(-.31,1.164,-.134,.296,.14,.23,m<2?14995617:11350579);for(let M=0;M<4;M++)u(-.31,1.237+M*.019,-.131,.28-M*.006,.013,.213,16772288)}for(let m of[-1,1]){let u=m<0?4:5,{box:b,panel:_}=d(m*12.375,1.27,-m*Math.PI/2);b(0,2.119,.048,2.42,3.914,.125,h),_(0,3.65,.12,2.34,.696,u,0,180),b(0,3.196,.17,2.425,.089,.357,l),_(0,2.958,.131,2.32,.35,u,180,287);for(let v of[-1,1]){b(v*.559,1.484,.118,1.068,2.478,.024,3491147);for(let M of[-1,1])b(v*.559+M*.53,1.484,.155,.057,2.501,.096,l);b(v*.147,1.395,.214,.034,.76,.065,c),b(v*.56,.341,.158,1.067,.187,.08,c)}_(0,2.345,.225,1.94,.47,u,288,448,512,1024);for(let v of[-1,1])b(v*.819,1.38,.148,.36,1.19,.044,u===4?8998452:10961445);_(0,.735,.226,1.94,.526,u,288,448,0,512)}for(let m of[!0,!1]){let M=function(g,y){for(let A of[-1,1])b(g+.546*A,1.716,.243,1.09,2.992,.071,4083797),b(g+1.078*A,1.727,.301,.081,3.079,.082,y),b(g+.149*A,1.523,.347,.038,.72,.079,14866368);b(g,1.718,.289,.079,3.006,.062,y),b(g,3.186,.285,2.24,.111,.138,y),b(g,.278,.277,2.22,.177,.112,y)},u=m?1:-1,{box:b,panel:_}=d(m?-32.68:33.45,27-41.6,-u*Math.PI/2);if(m){b(0,.07,2.25,30,.15,4.5,9273718);for(let g=0;g<40;g++)for(let y=0;y<6;y++){let A=[12431777,13088423,12891555,12168863][(g*17+y*7+g*y)%4];b((g-19.5)*.75,.147,(y+.5)*.75,.737,.008,.737,y===5?11051929:A)}}b(0,.11,.064,30,.21,.21,7632242);let v=u*11.19;b(v,2.3,.136,7.46,4.42,.149,h);for(let g of[-1,1])b(v+g*3.66,2.343,.237,.136,4.44,.238,13947848),b(v+g*2.18,1.85,.242,2.25,3.31,.083,2568251);b(v,4.512,.217,7.46,.128,.269,14343123),_(v,3.953,.24,2.82,.98,7,0,256,m?0:512,m?512:1024),b(v+u*2.72,2.041,.324,.46,1.418,.073,12724276),b(v+u*2.72,1.831,.368,.422,.673,.027,15985370),M(v,l);let T=m?[[1.865,11.19,6,8603960]]:[[-2.7975,9.325,8,12170667],[8.3925,13.055,9,12066855]];for(let[g,y,A,S]of T){b(g,3.766,.186,y,1.025,.274,S),b(g,3.249,.18,y,.068,.36,h);for(let P of[-1,1])b(g+P*(y/2-.14),1.724,.172,.252,3.129,.239,S);A===9?(_(g-2.42,3.76,.34,7.84,.875,A,0,256),b(g+4,1.806,.16,4.66,3.36,.15,S),_(g+4,1.92,.257,3.77,1.78,A,5,251,540,1024)):_(g,3.76,.34,A===6?5.34:5.107,.927,A,0,256);for(let P=-2;P<=2;P++)b(g+P*1.45,3.193,.197,.74,.027,.171,16770986),_(g+P*1.45,3.175,.25,.704,.026,0,54,67,42,58);let C=g+(A===9?-2.41:0);M(C,S);for(let P of[-1,1]){let L=C+P*1.745;if(b(L,1.406,.16,.861,1.378,.095,l),A===6)b(L,1.407,.214,.786,1.291,.015,9775902),_(L,1.407,.225,.783,.686,1,610,800,0,338),_(L,1.886,.225,.783,.246,6,146,254,246,778);else{b(L,1.409,.216,.775,1.25,.03,15721681);for(let I=0;I<7;I++)b(L,1.865-.15*I,.239,I%3?.418:.56,.043,.022,I%3?l:S)}}}}let{box:f}=d(0,0,0);f(4.776,2.286,1.628,.593,1.73,.078,13683384),f(4.776,2.846,1.675,.601,.656,.049,11740199);for(let m=0;m<4;m++)f(4.776,2.371-.165*m,1.676,.408,.04,.016,l);f(-4.789,1.722,1.628,.501,.905,.066,14933710);for(let m=0;m<6;m++)f(-4.789,2.052-.11*m,1.669,.382,.034,.015,m%3?c:10823730);for(let m=-2;m<=2;m++)f(m*1.8,3.722,.484,.216,.033,.183,16771776);let p=new za(zp(innerWidth<800?1280:2048));p.colorSpace=qt,p.anisotropy=4;let x=new yt;x.setAttribute("position",new et(r,3)),x.setAttribute("uv",new et(a,2)),x.setIndex(o),t.add(new Pt(x,new rn({map:p})));function w(m,u){let b=new Ut(new ti,u,m.length);m.forEach(([_,v],M)=>{b.setMatrixAt(M,_),b.setColorAt(M,new Fe(v))}),b.receiveShadow=!u.transparent,t.add(b)}return w(n,new Kt),w(s,new rn({transparent:!0,opacity:.15,depthWrite:!1})),t.userData.dispose=()=>{for(let m of t.children)m.dispose?.(),m.material.dispose(),m.geometry.dispose();p.dispose()},t}var h1=[[0,3,1,7,5,2,4,6],[6,0,4,7,1,5,3,2],[4,2,5,3,1,6,7,0],[7,3,1,2,5,6,0,4],[4,6,0,1,2,5,3,7],[4,1,7,0,6,2,3,5]],[u1,Kp,f1,d1,p1,m1,Xp]=[0,1,2,3,4,5,6],na=[3165816,12901599,7502933,11354180,7905721,15918280,6333585,13856333],xo=[4350850,3489877,12164473,7639726,3424596,4548233,3295336,3555400],g1=[7437402,4277851,3490377,12034688,2835814,10827068,11901047,2500661],b1=[2630444,3877420,2433322,5781295,3353130,2367786,4337455,2433834],ta=[14985342,16304035,15907207,16237472,14261110,15907987,15579019,15908506],x1=[.996,.978,1.043,.957,1.032,.938,.988,1.012],jp=[.273,.192,.236,-.291,.197,-.224,.235,-.262],Yp=i=>i?19:11,zn=16774364,dn=2437188,_s=15971399,vo=2435122,$i=10793146,es=[-1,1],{sin:Nt,cos:Nn,PI:ia,hypot:v1}=Math,vs=ia*2,Jp=(i,e=0,t=1)=>Math.max(e,Math.min(t,i));function ea(i){return i=Jp(i),i*i*(3-2*i)}function wu(i){return Math.atan2(Nt(i),Nn(i))}function Tu(i,e,t,n){return(i[8]==="people"||i[8]==="bike"&&i[0]>=4&&i[0]<=7)&&(i[1]-e)**2+(i[2]-t)**2<Yp(n)**2}function Ri(i,e=10){let t=[],n=[];i.forEach(([a,o,c=o,l=0],h)=>{for(let d=0;d<e;d++){let f=d*vs/e;if(t.push(l+o*Nn(f),a,c*Nt(f)),h){let p=(h-1)*e+d,x=(h-1)*e+(d+1)%e;n.push(p,p+e,x,x,p+e,x+e)}}});let s=(i.length-1)*e;for(let a=1;a<e-1;a++)n.push(0,a,a+1,s,s+a+1,s+a);let r=new yt;return r.setAttribute("position",new et(t,3)),r.setIndex(n),r.computeVertexNormals(),r}function _1(){return{oval:Ri([[-1,.13],[-.72,.704],[0,1],[.72,.704],[1,.13]],8),box:new ti,tube:new xi(1,1,1,7),thigh:Ri([[-.5,.82],[-.39,1],[.17,.87],[.5,.76]]),shin:Ri([[-.5,.95],[-.25,1],[.28,.74],[.5,.78]]),sleeve:Ri([[-.5,.84],[-.31,1],[.28,.83],[.5,.76]]),shirt:Ri([[-.035,.14,.18],[.025,.149,.184],[.137,.126,.159],[.28,.14,.19],[.423,.136,.204],[.474,.11,.187],[.52,.077,.092]],14),pack:Ri([[.038,.049,.102],[.081,.092,.145],[.31,.095,.15],[.416,.066,.131],[.455,.024,.076]],12),shoe:Ri([[.029,.132,.053],[.065,.127,.055],[.09,.093,.053,-.03],[.126,.061,.047,-.063]]),sole:Ri([[.002,.124,.05],[.013,.134,.055],[.036,.133,.054]]),head:Ri([[-.125,.039,.04,.043],[-.097,.08,.075,.023],[-.055,.098,.095,.013],[-.02,.104,.101,.008],[.044,.108,.1],[.095,.088,.083,-.008],[.125,.06,.052,-.013]],18),crown:Ri([[.031,.118,.111,-.013],[.085,.12,.114,-.016],[.126,.091,.093,-.021],[.15,.048,.053,-.017]],14),wheel:new hi(.301,.024,6,28),rim:new hi(.275,.008,4,28),lens:new hi(.031,.0032,5,14)}}function y1(i){let e=new Kt({flatShading:!0}),t={},n=new Map;for(let[M,T]of Object.entries(_1())){let g={oval:2048,tube:2048,box:1024,thigh:96,shin:96,sleeve:192,sole:96,shoe:96}[M]||64,y=new Ut(T,e,g);y.name="\u6821\u56ED\u4EBA\u7269 \xB7 "+M,y.frustumCulled=!1,y.count=0,y.receiveShadow=!0,y.castShadow=!0,y.instanceMatrix.setUsage(Dn),y.setColorAt(0,new Fe),y.instanceColor.setUsage(Dn),t[M]=y,i.add(y)}let s=new Uint8Array(1024*4);for(let M=0;M<1024;M++){let T=((M%32-15.5)**2+(Math.floor(M/32)-15.5)**2)/256;s.set([255,255,255,Math.round(106*Math.max(0,1-T)**2)],4*M)}let r=new vn(s,32,32);r.magFilter=Mt,r.needsUpdate=!0;let a=new rn({map:r,color:2237490,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),o=new Ut(new yn().rotateX(-ia/2),a,160);o.name="\u6821\u56ED\u4EBA\u7269 \xB7 \u5730\u9762\u67D4\u5F71",o.frustumCulled=!1,o.count=0,o.instanceMatrix.setUsage(Dn),t.shadow=o,i.add(o);let c=Object.values(t),l=new De,h=new De,d=new Ft,f=new ei,p=new G,x=new G(0,1,0),w=new G;function m(M,T,g){let y=t[M];y.count!==y.instanceMatrix.count&&(y.setMatrixAt(y.count,g),y.instanceColor&&(n.has(T)||n.set(T,new Fe(T)),y.setColorAt(y.count,n.get(T))),y.count++)}function u(M,T,g,y,A,S=0,C=0,P=0,L=1){return M.compose(p.set(g,y,A),d.setFromEuler(f.set(P,S,C,"YZX")),w.setScalar(L)),T&&M.premultiply(T),M}function b(M,T,g,y=0,A=0,S=0,C=1,P=1,L=1,I=0,z=0,k=0){l.compose(p.set(y,A,S),d.setFromEuler(f.set(z,k,I,"YZX")),w.set(C,P,L)),m(T,g,h.multiplyMatrices(M,l))}function _(M,T,g,y,A,S,C,P,L,I="tube"){p.set(C-y,P-A,L-S);let z=p.length();z<1e-4||(d.setFromUnitVectors(x,p.multiplyScalar(1/z)),l.compose(p.set((y+C)/2,(A+P)/2,(S+L)/2),d,w.set(g,z,g)),m(I,T,h.multiplyMatrices(M,l)))}function v(){for(let M of c)if(M.visible=M.count>0,!!M.visible)for(let T of[M.instanceMatrix,M.instanceColor])T&&(T.clearUpdateRanges(),T.addUpdateRange(0,M.count*T.itemSize),T.needsUpdate=!0)}return{frame:u,shape:b,stick:_,end:v,begin(){for(let M of c)M.count=0},dispose(){for(let M of c)i.remove(M),M.dispose(),M.geometry.dispose();r.dispose(),a.dispose(),e.dispose()}}}function M1(i,e,t,n,s,r,a){let{shape:o,stick:c}=i,l=ta[t],h=b1[t],d=[4273466,5388598,3419700,7489594,5126453,3484722,5848375,3682361][t],f=[2,5,7].includes(t),p=t===0||t===4,x=t===1||t===5,w=t===3||t===6,m=t===1||t===3||t===6,u=1-.93*ea((.12-Math.abs((n+s)%4.26-1.1))/.085);o(e,"head",l),o(e,"crown",h),o(e,"oval",h,-.067,-.006,0,.076,.106,.104);for(let v of es){o(e,"oval",h,-.012,.035,v*.091,.081,.062,.026),x&&o(e,"oval",h,-.038,-.054,v*.085,.065,.14,.04,-.08),o(e,"oval",l,-.009,-.025,v*.098,.02,.032,.016),a&&(o(e,"oval",13072739,-.006,-.026,v*.112,.011,.019,.003),(x||w)&&o(e,"oval",_s,-.002,-.051,v*.11,.006,.008,.006),o(e,"oval",h,.05,.012,v*.092,.022,.049,.014,-.08),o(e,"oval",15244163,.087,-.047,v*.06,.006,.009,.014,0,0,-v*.6));let M=v*.039;o(e,"oval",3417642,.104,-.013,M,.006,.012*u,.015,0,0,-v*.34),a&&(o(e,"oval",5781809,.109,-.016,M,.003,.0075*u,.008,0,0,-v*.34),u>.5&&o(e,"oval",zn,.112,-.01,M-.0028,.002,.0031,.0031),c(e,h,.0036,.108,.013,v*.021,.098,.019,v*.048),c(e,h,.0031,.098,.019,v*.048,.089,.015,v*.063)),p&&(o(e,"lens",dn,.113,-.012,M,1,.83,1,0,0,-v*(ia/2+.17)),a&&c(e,dn,.003,.106,-.004,v*.071,-.006,.003,v*.104)),m?(o(e,"oval",h,.08,.084,v*.056,.037,.073,.045,0,-v*.78),o(e,"oval",d,.105,.081,v*.057,.011,.057,.014,0,-v*.78),o(e,"oval",h,.047,-.002,v*.092,.023,.068,.013,-.03)):f||(o(e,"oval",h,.055,.094,v*.056,.068,.048,.054,.4*v),o(e,"oval",d,.102,.069,v*.059,.019,.046,.024,-.48,.46*v))}p&&c(e,dn,.003,.118,-.008,-.011,.118,-.008,.011),o(e,"oval",l,.11,-.04,0,.014,.019,.012,.24);let b=9453370,_=r*(.6+.4*Nt(22*n))*(.6+.4*Nt(8*n));o(e,"oval",b,.108,-.076,0,.0038,.0038+_*.011,.019);for(let v of es)c(e,b,.0026,.108,-.076,v*.01,.104,-.07,v*.027);if(t===6?(o(e,"oval",h,-.086,.136,0,.074,.069,.074),o(e,"oval",9031348,-.085,.107,0,.078,.017,.072)):w&&(o(e,"oval",h,-.14,.051,0,.06,.053,.056),o(e,"oval",_s,-.161,.018,0,.041,.014,.039),o(e,"oval",h,-.17,-.059,0,.047,.13,.052,-.16+.08*Nt(3*n+s))),f){let v=t===2?2507361:zn;o(e,"oval",v,-.012,.095,0,.142,.084,.13),o(e,"oval",v,.121,.063,0,.099,.01,.106,-.09),o(e,"oval",na[t],.12,.102,0,.009,.02,.019),o(e,"oval",na[t],-.022,.178,0,.012,.007,.012)}else m||(o(e,"oval",h,.103,.072,-.015,.023,.052,.045,.23,-.69),o(e,"oval",d,.119,.074,-.012,.009,.038,.018,.26,-.69))}function S1(i,e,t,n,s,r){let{shape:a,stick:o}=i,c=na[t],l=g1[t],h=t%2?zn:dn;if(a(e,"shirt",c),a(e,"tube",h,0,.002,0,.159,.025,.199),a(e,"tube",ta[t],.009,.541,0,.062,.149,.062),a(e,"oval",h,0,.514,0,.093,.033,.114),t===2||t===3||t===6){a(e,"oval",c,-.104,.459,0,.102,.108,.168);for(let d of es)o(e,zn,.004,.087,.504,d*.04,.135,.432,d*.046),o(e,zn,.004,.135,.432,d*.046,.143,.347,d*.049),a(e,"tube",dn,.144,.341,d*.049,.005,.012,.005)}if(r){if(t%2===0){let d=[[.15,.011],[.127,.14],[.142,.28],[.138,.423],[.109,.477],[.082,.514]];for(let f=1;f<d.length;f++){let[p,x]=d[f-1],[w,m]=d[f];o(e,$i,.004,p,x,0,w,m,0)}a(e,"box",_s,.139,.437,0,.015,.031,.011,.39)}for(let d of es)o(e,h,.005,.121,.076,d*.069,.105,.164,d*.096);s||(a(e,"oval",h,.126,.365,-.063,.006,.022,.021,0,0,.26),a(e,"oval",c,.132,.365,-.063,.003,.014,.013,0,0,.26))}if(s){for(let d of es)o(e,1988477,.007,.082,.516,d*.065,.14,.422,d*.041),o(e,1988477,.007,.14,.422,d*.041,.149,.295,0);a(e,"box",zn,.148,.251,0,.012,.099,.078),a(e,"box",2118778,.155,.283,0,.002,.018,.076),a(e,"box",9942980,.155,.25,-.014,.002,.032,.028);for(let d=0;d<2;d++)a(e,"box",dn,.155,.255-.013*d,.018,.002,.004,.021);a(e,"box",_s,.156,.219,0,.002,.005,.062)}if(n){a(e,"pack",l,-.17),a(e,"oval",l,-.253,.167,0,.046,.106,.119),a(e,"box",zn,-.294,.184,0,.012,.023,.128),a(e,"box",_s,-.302,.178,.041,.007,.029,.012);for(let d of es){let f=[[-.17,.119,.117],[-.137,.429,.13],[-.02,.499,.14],[.08,.47,.131],[.115,.351,.119],[.098,.182,.129],[-.16,.123,.126]];for(let p=1;p<f.length;p++){let[x,w,m]=f[p-1],[u,b,_]=f[p];o(e,l,.019,x,w,m*d,u,b,_*d)}r&&a(e,"box",$i,.117,.281,.124*d,.019,.021,.043,-.09)}}}function Zp(i,e,t,n){let{r:s,l:r,sign:a}=e,o=2*r+ia*s,c=(t+r)%(2*o),l=c>=o,h=Math.max(0,(c%o-2*r)/s),d=(l?-1:1)*(Math.min(c%o,2*r)-r+s*Nt(h)),f=a*s*(1+(l?1:-1)*Nn(h));n.x=i[1]+d*Nn(i[4])-f*Nt(i[4]),n.y=i[2]+d*Nt(i[4])+f*Nn(i[4]),n.a=i[4]+a*(h+(l?ia:0))}function w1(i,e,t,n){let s=t?1.27:.47,r={},a=e?.ground?.(i[1],i[2]),o=n.filter(l=>l.mode>Kp&&Math.abs(l.a[1]-i[1])<9&&Math.abs(l.a[2]-i[2])<9),c=(l,h)=>e.isFree(l,h,t?.65:.36)&&!o.some(d=>(l-d.a[1])**2+(h-d.a[2])**2<(t?1.05:.52))&&(a==null||Math.abs(e.ground(l,h)-a)<=.035);for(let l of t?[5.3,3.2]:[3.3,1.65])for(let h of es){let d={l,r:s,sign:h};if(!e)return d;let f=Nn(i[4]),p=Nt(i[4]),x=!1;for(let m=0;m<4*l+vs*s;m+=.32)if(Zp(i,d,m,r),!c(r.x,r.y)){x=!0;break}let w=Math.ceil(2*s/.32);for(let m=1;m<w&&!x;m++){let u=2*s*m/w,b=l+Math.sqrt(u*(2*s-u));for(let _=-b+.16;_<b;_+=.32)if(!c(i[1]+_*f-h*u*p,i[2]+_*p+h*u*f)){x=!0;break}}if(!x)return d}return!1}function T1(i,e,t,n,s,r){let{shape:a,stick:o}=i;for(let c of es){let l=c*.52;a(e,"wheel",vo,l,.326),a(e,"rim",$i,l,.326);for(let f=0;f<(r?8:4);f++){let p=n+f*ia/(r?8:4),x=Nn(p)*.274,w=Nt(p)*.274;o(e,$i,.003,l-x,.326-w,0,l+x,.326+w,0)}o(e,dn,.038,l,.326,-.059,l,.326,.059),o(e,t,.018,.52,.326,c*.061,.398,.785,c*.021),o(e,t,.017,-.52,.326,c*.051,-.26,.737,c*.041),o(e,t,.017,-.52,.326,c*.051,-.081,.294,c*.051),o(e,$i,.015,.35,1.08,0,.29,1.106,c*.247),o(e,vo,.023,.33,1.108,c*.19,.266,1.101,c*.297),o(e,dn,.009,.516,.342,.05*c,.563,.75,.12*c);for(let f of[.78,.97])o(e,dn,.01,.435,f,c*.176,.699,f,c*.176),o(e,dn,.01,.567+c*.132,f,-.176,.567+c*.132,f,.176);for(let f=-2;f<=2;f++)o(e,dn,.006,.567+.066*f,.78,c*.176,.567+.066*f,.97,c*.176),o(e,dn,.006,.567+c*.132,.78,.088*f,.567+c*.132,.97,.088*f);let h=-.081+c*.143*Nn(s),d=.294+c*.143*Nt(s);o(e,$i,.013,-.081,.294,c*.083,h,d,c*.112),a(e,"box",vo,h,d,c*.14,.102,.024,.088),a(e,"box",_s,h,d,c*.185,.068,.011,.006)}a(e,"box",dn,.567,.78,0,.264,.02,.353),a(e,"box",t,.702,.869,0,.015,.082,.139),a(e,"box",zn,.713,.869,0,.009,.026,.087),a(e,"oval",vo,-.285,.871,0,.143,.041,.095),o(e,t,.032,-.081,.294,0,-.26,.737,0),o(e,$i,.023,-.24,.676,0,-.299,.865,0),o(e,t,.037,-.12,.335,0,.106,.386,0),o(e,t,.037,.106,.386,0,.398,.768,0),o(e,t,.019,-.214,.575,0,.081,.475,0),o(e,t,.019,.081,.475,0,.37,.702,0),o(e,t,.034,.42,.69,0,.365,.891,0),o(e,$i,.022,.365,.891,0,.35,1.081,0),o(e,dn,.093,-.081,.294,-.077,-.081,.294,.077)}function Ll(i,e,t=[],n){let s=y1(i),{shape:r,frame:a,stick:o}=s,c=new De,l=new De,h=new De,d=new De,f=new Map;for(let u of e.props)u[8]==="bike"&&u[0]>=4&&f.set(u[1]+","+u[2],[1354939,5748978,15691828,16101145][u[0]-4]);let p=e.props.filter(u=>u[8]==="people").map(u=>{let b=Math.floor((u[0]-12)/8);return{a:u,mode:b,j:h1[b][(u[0]-12)%8],bike:f.get(u[1]+","+u[2])}});for(let u of t){let b=(u.style??0)%8;p.push({a:[0,u.x,u.y,u.z??.135,u.a??0,x1[b]],mode:Xp,id:u.id,j:b})}let x=[],w=0;function m(u,b,_,v,M){s.begin(),x.length=0;let T=Jp(_-w,0,.125);w=_;for(let g of p){let{a:y,j:A,mode:S}=g,C=S===Xp,P=S===f1,L=S===Kp,I=u-y[1],z=b-y[2],k=I*I+z*z;if(C?k>2500:!Tu(y,u,b,v)){g.last=void 0,g.aware=!1;continue}let B=k<(v?72:30),Q=C&&g.id===M,q=S===p1||P&&A%4===0,O=S===m1||P&&A%4===1,Y=Math.abs(y[1]*.4+y[2]*.73)%vs,oe=_+Y,fe=Q||S===d1,Z=Nt(2.45*oe),J=0,te=y[4],he=0,ae=!1,ue=1,Ge=g.pos??={x:y[1],y:y[2],r:L?.61:.28,mode:S,id:g.id};if(x.push(Ge),C){let qe=Q||k<(g.aware?49:30);qe&&!g.aware&&(g.greet=_),g.aware=qe;let dt=qe?Math.atan2(z,I):te;g.facing??=dt,g.facing+=wu(dt-g.facing)*(1-Math.exp(-T*7)),te=g.facing;let nt=_-(g.greet??-100);he=ea(nt/.48)*ea((2.45-nt)/.62)}else if((S===u1||L)&&(g.route??=w1(y,n,L,p),g.route)){let qe=Yp(v)-Math.sqrt(k),dt=v?L?8:6:L?5.8:4.5,nt=ea((qe-.16)/dt);ue=ea(nt/.18),g.last==null&&(g.arc=0,g.gait=0);let vt=L?2.12:1.04+.09*Nt(Y),it=Math.max(0,_-(g.last??_))*vt*ea((nt-.18)/.43);g.last=_,g.arc+=it,g.gait+=it*nt,J=g.gait,Zp(y,g.route,g.arc,Ge),Ge.x=y[1]+(Ge.x-y[1])*nt,Ge.y=y[2]+(Ge.y-y[2])*nt,Ge.a=te=y[4]+wu(Ge.a-y[4])*ue,ae=!L}a(c,null,Ge.x,y[3],-Ge.y,te,0,0,y[5]);let Re=J/(1.18*y[5])+Y,Ie=Nn(Re*vs)*ue+jp[A]/.295*(1-ue),Oe=-.807+wu(-J/.754)*ue,Ne=L?-.285:0,xt=L?.975:P?.564:ae?.922-(.019+.015*Nn(Re*vs*2))*ue:.932,He=ae?-.019*Nt(Re*vs)*ue:L||P?0:.009*Nt(1.52*oe);L&&T1(s,c,g.bike??1354939,-J/.326,Oe,B),r(c,"shadow",0,Ne,.009,0,L?1.93:.91,1,.74),r(c,"oval",xo[A],Ne,xt+.016,He,.135,.118,.166);let Qe=(L?-.338:q||O?-.115:P?-.058:ae?-.074:-.019)+.01*Z;a(l,c,Ne,xt+.004*Z,He,ae?-.092*Ie:.017*Nt(oe),Qe),S1(s,l,A,!P&&![1,6].includes(A),C,B);let ct=(q?-.45:O&&P?-.32:L?.29:ae?.06:0)+(fe?.055:.015)*Nt(4.6*oe);a(h,l,.028,.669,0,(q||O?0:C?.055:.165)*Nt(1.4*oe),ct,.025*Nn(1.7*oe)),M1(s,h,A,_,Y,fe?1:0,B),q?(r(l,"box",dn,.326,.25,.035,.017,.151,.084,-.32),r(l,"box",8828875,.316,.253,.035,.005,.128,.073,-.32),r(l,"oval",vo,.353,.304,.057,.006,.012,.012)):O&&(P?(r(l,"box",na[7],.268,.153,0,.252,.012,.337,.08),r(l,"box",zn,.268,.175,0,.24,.035,.323,.08),r(l,"box",_s,.269,.194,0,.231,.004,.007,.08)):(r(l,"box",zn,.17,.247,0,.048,.304,.216),r(l,"box",dn,.201,.247,0,.015,.312,.224),r(l,"box",zn,.21,.311,0,.005,.022,.139),r(l,"box",_s,.211,.348,0,.006,.031,.139)));for(let qe of es){let dt=.087*qe+He,nt,vt,it,W=0;if(L)nt=-.148+qe*.143*Nn(Oe),vt=.399+qe*.143*Nt(Oe),it=.14*qe;else if(P)nt=.495+qe*.043,vt=.092,it=.119*qe;else if(ae){let le=(Re+(qe<0?.5:0))%1,Me=le>.5?Nt((le-.5)*vs):0;nt=(le<.5?.295-1.18*le:-.295*Nn((le-.5)*vs))*ue+qe*jp[A]*(1-ue),vt=.092+.104*Me*ue,it=.086*qe,W=-.35*Me*ue}else nt=.054*qe*(A%2?1:-1),vt=.092,it=qe*.123;let zt=nt-Ne,pt=vt-xt,_t=v1(zt,pt),we=Math.sqrt(Math.max(2e-4,(P?.423:L?.43:.425)**2-.25*_t*_t)),mt=(Ne+nt)*.5-pt/_t*we,ke=(xt+vt)*.5+zt/_t*we,je=(dt+it)*.5+qe*.009;if(o(c,xo[A],.096,Ne,xt,dt,mt,ke,je,"thigh"),r(c,"oval",xo[A],mt,ke,je,.074,.074,.074),o(c,xo[A],.074,mt,ke,je,nt,vt,it,"shin"),o(c,A%3?xo[A]:7309991,.059,nt,vt,it,nt+(mt-nt)*.087,vt+(ke-vt)*.087,it+(je-it)*.087),a(d,c,nt+.066,vt-.092,it,0,W),r(d,"sole",15526367),r(d,"shoe",A%3?zn:dn),L||r(c,"shadow",0,nt+.06,.012,it,.47,1,.26),B){for(let le=0;le<3;le++)r(d,"box",A%3?$i:zn,.014*le,.098-.007*le,0,.008,.007,.066);r(d,"box",na[A],-.119,.079,0,.015,.035,.081)}let D=0,R=.423,j=.19*qe,me=na[A],re,xe,ve=.225*qe,ee,ie,pe,N=0;if(L)re=.215,xe=.194,ee=.504,ie=.315,pe=.247*qe;else if(q)re=.074,xe=.128,ee=.318,ie=.233,pe=.035+.051*qe;else if(O)re=.052,xe=.122,ee=P?.291:.219,ie=P?.195:.17,pe=(P?.143:.08)*qe;else if(P)re=.092,xe=.132,ee=.346,ie=.086,pe=.114*qe;else{let le=ae?-qe*.39*Ie:.043*Nt(oe*1.84+qe),Me=fe&&qe<0?.66+.21*Nt(oe*3.2):0;N=qe>0?he:0;let Be=-.18+le+N*.97+Me*.39,Ye=.35+le+N*2.66+Me*1.7,ge=.038+N*.204,ze=.021+N*(.081+.119*Nt(10*_)),$e=Math.sqrt(.309**2-ge*ge),Te=Math.sqrt(.302**2-ze*ze);re=$e*Nt(Be),xe=R-$e*Nn(Be),ve=j+qe*ge,ee=re+Te*Nt(Ye),ie=xe-Te*Nn(Ye),pe=ve-qe*ze}let $=re+.827*(ee-re),ne=xe+.827*(ie-xe),Se=ve+.827*(pe-ve);if(r(l,"oval",me,D,R,j,.069,.07,.069),o(l,me,.074,D,R,j,re,xe,ve,"sleeve"),r(l,"oval",me,re,xe,ve,.059,.059,.059),o(l,me,.063,re,xe,ve,$,ne,Se,"sleeve"),o(l,A%2?zn:dn,.048,$,ne,Se,$+.098*(re-$),ne+.098*(xe-ne),Se+.098*(ve-Se)),o(l,ta[A],.032,$,ne,Se,ee,ie,pe),r(l,"oval",ta[A],ee,ie,pe,.041-N*.017,.052,.037),B&&(r(l,"oval",ta[A],ee+.018,ie+.008,pe-qe*.029,.019,.029,.015),N>.6))for(let le=-2;le<=1;le++){let Me=N*(.073-.008*Math.abs(le));o(l,ta[A],.009,ee,ie+.021,pe+(le+.5)*.014,ee+.006,ie+Me,pe+(le+.5)*.024)}}}s.end()}return{update:m,positions:x,dispose:s.dispose}}function A1(){let e=new Uint8Array(262144),t=32497,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:256*256},n),r=(c,l,h)=>c+(l-c)*h*h*(3-2*h);function a(c,l,h){c/=h,l/=h;let d=Math.floor(c),f=Math.floor(l),p=256/h-1,x=f*256,w=(f+1&p)*256,m=d+1&p;return r(r(s[x+d],s[x+m],c-d),r(s[w+d],s[w+m],c-d),l-f)}for(let c=0;c<256;c++)for(let l=0;l<256;l++){let h=(c*256+l)*4;e[h]=255*(.61*a(l,c,32)+.26*a(l,c,16)+.13*a(l,c,8)),e[h+1]=255*(.64*a(l,c,4)+.36*a(l,c,2)),e[h+2]=255*n();let d=n();e[h+3]=d<.054?0:d>.928?255:128}let o=new vn(e,256,256);return o.wrapS=o.wrapT=$n,o.generateMipmaps=!0,o.magFilter=Mt,o.minFilter=Sn,o.needsUpdate=!0,o}var E1=`
uniform sampler2D uGrain;
uniform float uCampusTime;
uniform bool uFine;

int campusKey(vec3 rgb) {
  ivec3 c = ivec3(round(255.0 * rgb));
  return (c.r << 16) | (c.g << 8) | c.b;
}

// Explicit footprint avoids undefined derivatives inside palette branches.
vec4 grain(vec2 p, vec2 footprint, vec2 scale) {
  vec2 span = footprint * scale;
  return textureLod(uGrain, p*scale, log2(max(max(span.x,span.y)*201.0, 1.0))) - 0.5;
}

float slabHash(vec2 id) {
  vec3 q = fract(id.xyx * vec3(.1031, .1030, .0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z) - .5;
}

// Box-filter a thin line in metres. Taper the whole course as it approaches
// the pixel scale, so mortar stays visible without crawling at grazing angles.
vec2 cutCoverage(vec2 dist, vec2 pixel, float radius) {
  return clamp((radius-dist)/pixel+.5, vec2(0.), min(vec2(1.),2.*radius/pixel));
}

vec3 courses(vec3 tint, vec2 p, vec2 pixel, vec2 size, float offset,
             float width, vec4 grainy, float stain, bool facade, bool brick) {
  vec2 uv = p / size;
  uv.x += offset * mod(floor(uv.y),2.);
  vec2 cell = fract(uv);
  vec2 d = min(cell,1.-cell)*size;
  vec2 scale = pixel / size;
  float resolved = 1.-smoothstep(.14,.55,max(scale.x,scale.y));
  if (resolved <= 0.) return tint;
  float lot = slabHash(floor(uv));
  float r = width*(1. + .45*grainy.g + .28*grainy.a);
  vec2 seam = cutCoverage(d,pixel,r);
  vec2 lip = cutCoverage(d,pixel,r+.006) - seam;
  vec2 shoulder = cutCoverage(d,pixel,r+.016);
  float gap = max(seam.x,seam.y);
  float rim = max(shoulder.x,shoulder.y);
  float bevel = dot(lip,sign(.5-cell)*vec2(-.125,.19));
  if (facade) {
    tint *= 1. + resolved*((brick ? .21 : .084)*lot + .55*bevel);
    tint = mix(tint,brick ? vec3(.32,.218,.154) : tint*.59, gap*resolved*.72);
  } else {
    vec3 variation = vec3(.204,.179,.145)*lot;
    float dark = .51*gap + .079*rim;
    tint *= 1. + resolved*(variation+bevel-dark);
    float moss = smoothstep(.155,.365,stain+.35*grainy.g) * resolved * rim;
    tint *= 1. - vec3(.36,.245,.41)*moss;
    // Occasionally chipped edges and fine fractures through a single stone.
    if(uFine && size.x>.4 && abs(lot)>.429){
      vec2 a=cell;
      if(lot<0.)a.x=1.-a.x;
      float line=a.x-a.y*.72-abs(lot)*.28+.024*sin(21.*a.y)+.013*sin(68.*a.y)+.018*grainy.g;
      float hairline=cutCoverage(vec2(abs(line)*size.x),pixel,.0018).x;
      tint*=1.-.45*resolved*hairline;
      tint*=1.-.22*max(0.,grainy.a+.18)*rim;
    }
  }
  return tint;
}
`,R1=`
vec3 pavingSpec(int key) {
  // width, height and alternating course offset
  if (key==0x9d9582) return vec3(.836,.836,.5); // plaza & central avenue
  if (key==0x857c69) return vec3(.465,.24,.5);
  if (key==0x7a3e2d) return vec3(.24,.125,.5);
  if (key==0x7f4d3e) return vec3(.31,.31,0.);
  if (key==0x6d3f29) return vec3(.46,.27,.5);
  if (key==0x8e4429) return vec3(.21,.21,0.);
  if (key==0x797770) return vec3(.79,.38,.5);
  if (key==0x3c3834) return vec3(.836,.52,0.);
  return vec3(0.);
}

void landscape(inout vec3 c, inout vec3 shine, vec3 p, vec3 n, vec3 eye, vec3 px) {
  int key = campusKey(c);
  vec2 uv = p.xz, fw = px.xz;
  float edge = pow4(1.-clamp(dot(n,eye),0.,1.));

  if (key==0x113631) { // Yan Lake
    vec2 current = vec2(.16,-.047)*uCampusTime;
    vec4 a = grain(uv+current,fw,vec2(.104,.376));
    vec4 b = grain(uv-current.yx,fw,vec2(.221,.092));
    float waves = a.r + .65*b.r + .44*a.g + .28*b.g;
    float sheen = clamp(.20 + .42*edge + .43*waves,0.,.88);
    c *= vec3(.74,.89,1.02) * (1.+.28*waves);
    shine += vec3(.25,.41,.55)*sheen;
    shine += vec3(.56,.58,.54)*smoothstep(.41,.64,waves)*(.22+.78*edge);
    return;
  }
  if (key==0x512411 && p.y<.8) { // timber boardwalk
    vec4 fibre = grain(uv,fw,vec2(2.04,.106));
    c *= 1.+.30*fibre.r+.155*fibre.g+.10*fibre.b;
    return;
  }
  if (key==0x777265 || key==0x656c64 || key==0x1f2025) {
    vec4 grit = grain(uv,fw,vec2(.63));
    float lip = smoothstep(.181,.219,p.y);
    c *= .83+.214*lip+.145*grit.r+.23*grit.b+.21*grit.a;
    if (key==0x777265 && p.y<.23) {
      float axis = abs(n.x)>.65 ? uv.y : uv.x;
      float span = abs(n.x)>.65 ? fw.y : fw.x;
      float d = abs(fract(axis+.5)-.5);
      c *= 1.-.41*cutCoverage(vec2(d),vec2(span),.0065).x;
    }
    return;
  }
  if (p.y>.19 || n.y<.88) return;
  if (key==0x3c5f19 || key==0x4f6030 || key==0x39552e) {
    vec4 a = grain(uv,fw,vec2(.043));
    vec4 b = grain(uv,fw,vec2(.48,.268));
    c *= 1. + a.r*vec3(.52,.34,.25) + .18*a.g + .31*b.r + .38*b.g + .34*b.b;
    c += vec3(.069,.047,.009) * smoothstep(.19,.42,b.g+.53*a.r);
    return;
  }
  if (key==0x17181a) {
    vec4 a = grain(uv,fw,vec2(.037));
    vec4 b = grain(uv,fw,vec2(.61));
    c *= 1.+.33*a.r+.21*a.g+.14*b.r+.32*b.g+.48*b.b+.77*b.a;
    shine += vec3(.009,.012,.017)*edge;
    return;
  }
  if (key==0x56170f || key==0x732214 || key==0x43100a || key==0x260b08) {
    // Existing radial granite pieces have physical joints. Darken the wet
    // patches under the four rows of jets without adding a second grid.
    float r = length(uv-vec2(649.,-178.6));
    vec4 dist = abs(vec4(r)-vec4(.53,2.44,5.85,9.07));
    vec4 grit = grain(uv,fw,vec2(.61));
    float wet = 1.-smoothstep(.15,.99,min(min(dist.x,dist.y),min(dist.z,dist.w))+.42*grit.r);
    float ripple = grain(uv+uCampusTime*vec2(.07,-.093),fw,vec2(.75)).r;
    c *= 1.-.21*wet+.22*grit.r+.18*grit.g+.24*grit.a;
    shine += vec3(.18,.22,.26)*(.27+edge)*wet*(.51+ripple);
    return;
  }

  vec3 spec = pavingSpec(key);
  if (spec.x==0.) return;
  // The groove along the promenade rises 17 mm per metre on the site plan.
  // Align its bordering stones, centring seven slabs between the dark bands.
  uv = mat2(.99986,.017,-.017,.99986)*(uv-vec2(649.,-179.));
  fw += .017*fw.yx;
  if (key==0x3c3834) uv.y = abs(uv.y)-2.93;
  else uv.y += spec.y*.5;
  vec4 patina = grain(uv,fw,vec2(.041));
  vec4 dust = grain(uv,fw,vec2(.275));
  vec4 grit = uFine ? grain(uv,fw,vec2(.79)) : dust;
  float stain = patina.r*.77+dust.r*.55+dust.g*.29;
  float wet = smoothstep(.115,.30,stain);
  c *= 1.+.164*patina.r+.114*patina.g+.145*dust.r+.12*dust.g
          +.216*grit.b+.33*grit.a-.11*wet;
  c *= 1. - vec3(.056,.052,.038)*smoothstep(.17,.235,stain);
  float joint = spec.x>.65 ? .0067 : .0046;
  c = courses(c,uv,fw,spec.xy,spec.z,joint,grit,stain,false,false);
  shine += vec3(.024,.032,.043)*wet*edge;
}
`,C1=`
bool glazing(int k) {
  return k==0x0f232d || k==0x091923 || k==0x08131d || k==0x1b303b ||
         k==0x162d39 || k==0x13171b || k==0x071426 || k==0x132933 ||
         k==0x143935 || k==0x050d14 || k==0x133a52 || k==0x2d4d63 ||
         k==0x0c2928 || k==0x09182f || k==0x020508 || k==0x2a6f79;
}
bool cladding(int k) {
  return k==0xb1ad98 || k==0xd0d0c6 || k==0xab926c || k==0x69695f ||
         k==0x4f1e0f || k==0xc8af85 || k==0x909fa1 || k==0x73482e ||
         k==0x8b7454 || k==0x8e5737 || k==0xaf8372 || k==0x51514c ||
         k==0x7d8674 || k==0xb34026 || k==0x9d8e80 || k==0xaf5c3e ||
         k==0xd4ccb3 || k==0xd05c41 || k==0xd27944 || k==0x957a56 ||
         k==0x37352f || k==0x5a311a;
}

void facadeFinish(inout vec3 c, inout vec3 shine, vec3 p, vec3 n, vec3 eye, vec3 px) {
  if (abs(n.y)>.64) return;
  int k = campusKey(c);
  if (glazing(k)) {
    // Approximate a reflected tree line and sky in the viewing direction.
    vec3 r = reflect(-eye,n);
    vec4 trees = grain(p.xz+17.*r.xz,px.xz+vec2(px.y),vec2(.026));
    float sky = smoothstep(3.5,5.6,p.y+17.*r.y+trees.r*8.+trees.g*4.);
    vec3 horizon = mix(vec3(.067,.11,.103),vec3(.46,.59,.68),sky);
    horizon = mix(horizon,vec3(.18,.39,.65),smoothstep(.12,.79,r.y));
    float fresnel = pow4(1.-clamp(dot(n,eye),0.,1.));
    c *= .71 + .20*trees.r;
    shine += horizon*(.235+.38*fresnel+.07*trees.g);
    return;
  }
  bool brick = k==0x370c09 || k==0x4e130d || k==0x501f17;
  if (!brick && !cladding(k)) return;
  vec2 uv = abs(n.x)>abs(n.z) ? p.zy : p.xy;
  vec2 fw = abs(n.x)>abs(n.z) ? px.zy : px.xy;
  vec4 rain = grain(uv,fw,vec2(.19,.024));
  vec4 patina = grain(uv,fw,vec2(.071));
  float foot = 1.-smoothstep(.07,1.43,p.y+.52*rain.r);
  float streak = smoothstep(.12,.34,rain.r+.45*rain.g+.53*patina.r);
  c *= 1.+.135*patina.r+.091*patina.g+.13*rain.g-.136*streak;
  c *= 1.-vec3(.34,.32,.295)*foot;
  if (uFine || !brick)
    c = courses(c,uv,fw,brick ? vec2(.34,.108) : vec2(1.21,.76),
                brick ? .5 : 0.,brick ? .0035 : .005,rain,0.,true,brick);
}
`,Qp=`
void sprayFinish(inout vec3 c, inout vec3 shine, vec3 p, vec3 n, vec3 eye, vec3 px) {
  float crest = .5+.5*sin(dot(p,vec3(2.6,13.7,-4.3))-9.*uCampusTime);
  float rim = pow2(1.-clamp(dot(eye,n),0.,1.));
  c *= .77+.23*crest;
  shine += vec3(.58,.81,.94)*(.093+.34*rim+.135*crest);
}
`;function $p(){let i={value:A1()},e={value:0},t={value:!0};function n(c,l){let h=new Kt({flatShading:!0,vertexColors:!0,side:Ot});return h.shadowSide=Ot,c&&(h.customProgramCacheKey=()=>"campus-"+c,h.onBeforeCompile=d=>{Object.assign(d.uniforms,{uGrain:i,uCampusTime:e,uFine:t}),l===Qp&&(d.vertexShader=`uniform float uCampusTime;
`+d.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vec3 fountain = (modelMatrix * vec4(transformed,1.)).xyz - vec3(649.,.193,-178.6);
          float pulse = .041*sin(3.25*uCampusTime+dot(fountain.xz,vec2(1.1,-.87)))
                      + .025*cos(4.8*uCampusTime+dot(fountain.xz,vec2(-.46,1.15)));
          transformed.y += max(fountain.y,0.) * pulse / modelMatrix[1].y;
        `)),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
`+E1+l).replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          vec3 toEye = vViewPosition * mat3(viewMatrix);
          vec3 metres = max(fwidth(toEye),vec3(.0001));
          ${c}(diffuseColor.rgb,totalEmissiveRadiance,cameraPosition-toEye,
                 normal*mat3(viewMatrix),normalize(toEye),metres);
        `)}),h}let s=n(),r=n("landscape",R1),a=n("facadeFinish",C1),o=n("sprayFinish",Qp);return{material(c){return/^g\d+$/.test(c)||c==="water0"?r:/^[bd]\d+$/.test(c)?a:c==="water1"||c==="foam1"?o:s},update(c,l){if(e.value=c,t.value!==l){t.value=l;for(let h of[s,r,a,o])h.needsUpdate=!0}}}}var P1="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",I1=`
  varying vec2 v;
  uniform sampler2D plate,depths;
  uniform vec2 texel;
  uniform float nearZ,farZ,hour,ink,clock;
  uniform bool high;
  float depth(vec2 uv){
    float z=texture2D(depths,uv).x;
    return nearZ*farZ/(farZ-(farZ-nearZ)*z);
  }
  float gap(float a,float b,float d){
    return abs(a-b)/(d+.21);
  }
  float occ(float diff,float r){
    return smoothstep(.001,.024,diff)*(1.-smoothstep(.08,r,diff));
  }
  void main(){
    vec3 c=texture2D(plate,v).rgb;
    float z=depth(v);
    vec2 u=vec2(texel.x,0.),w=vec2(0.,texel.y);
    float edge=0.,ao=0.;
    if(z<215.){
      float l=depth(v-u),r=depth(v+u),t=depth(v-w),b=depth(v+w);
      float jitter=abs(l+r-2.*z)+abs(t+b-2.*z);
      edge=smoothstep(.012,.12,jitter/(z+.22))*(1.-smoothstep(35.,170.,z));
      if(high && z<65.){
        vec2 a=texel*clamp(100./(1.+z),2.5,19.);
        for(int i=0;i<10;i++){
          float k=float(i)+.5, phi=k*2.399963;
          vec2 h=vec2(cos(phi),sin(phi))*a*k*.105;
          float e=depth(v+h),f=depth(v-h);
          float v1=z-e,v2=z-f;
          ao+=occ(v1,.65)*smoothstep(-.06,.02,v2)+occ(v2,.65)*smoothstep(-.06,.02,v1);
        }
        ao=clamp(ao*.055,0.,.8)*(1.-smoothstep(22.,64.,z));
      }
    }
    c*=1.-edge*ink*.34-ao*.69;
    vec2 u0=v-.5;
    float luma=dot(c,vec3(.2126,.7152,.0722));
    // Deep cool shadows, warm highlights, restrained print contrast.
    c=mix(vec3(luma),c,1.08);
    c=pow(max(c,vec3(0.)),vec3(1.085));
    c+=vec3(.005,.010,.019)*pow(1.-min(luma,1.),2.);
    c*=mix(vec3(.97,1.,1.03),vec3(1.065,1.025,.976),smoothstep(.09,.65,luma));
    c=c*(1.22+.26*c)/(1.+.52*c);
    c*=1.-.21*smoothstep(.11,.58,dot(u0,u0));
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    c+=.009*(grain-.5)*smoothstep(.02,.45,luma);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`,L1=`
  varying vec3 v;
  uniform vec3 c1,c2,sdir;
  uniform float clock,mood;
  float hash(vec2 p){
    vec3 p3=fract(vec3(p.xyx)*.1031);
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  float noise(vec2 v){
    vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
  }
  float cloud(vec2 p){
    float a=.55,b=0.;
    for(int i=0;i<5;i++){b+=a*noise(p);p=mat2(1.7,1.14,-1.14,1.7)*p;a*=.50;}
    return b;
  }
  void main(){
    vec3 d=normalize(v);
    float h=max(0.,d.y),s=max(dot(d,sdir),0.);
    vec3 c=mix(c1,c2,pow(clamp(h*1.4,0.,1.),.68));
    if(h>.014){
      vec2 p=d.xz*2./(.18+h)+vec2(clock*.0053,2.);
      float n=cloud(p);
      c=mix(c,mix(c1*vec3(.9,.94,1.),vec3(1.,.986,.946),smoothstep(.58,.91,n)),smoothstep(.54,.78,n)*.79*smoothstep(.02,.22,h));
    }
    c+=vec3(1.,.71,.33)*(.46*pow(s,9.)+1.03*pow(s,240.)+1.5*smoothstep(.99979,.99993,s));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`,D1=i=>new Fe(i),N1=[[16773335,2.45,14019583,16047813,1.73,14739946,5278670,[-39,59,-44]],[16768170,2.87,13689855,16766901,1.55,16772046,5278410,[-44,39,49]],[16756079,2.43,11848447,16232352,1.21,16762785,6389694,[54,18,38]]],sa=["08:20","16:30","18:10"];function em(i,e,t){let n=new Hs,s=new Ya;n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.bias=-27e-5,n.shadow.normalBias=.021,n.shadow.radius=2,Object.assign(n.shadow.camera,{left:-31,right:31,top:31,bottom:-31,near:1,far:173}),n.shadow.camera.updateProjectionMatrix(),e.add(n,n.target,s);let r=e.fog=new Ia(14476517,.0039),a=new G,o={clock:{value:0},c1:{value:new Fe},c2:{value:new Fe},sdir:{value:a},mood:{value:1}},c=new Pt(new li(240,32,16),new Mn({side:mn,depthWrite:!1,depthTest:!1,uniforms:o,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:L1}));e.add(c),c.renderOrder=-100;let l=!1,h=!1,d=!0,f=1,p=0,x=new pn(1,1,{samples:4,depthTexture:new ci(1,1,qn)}),w={plate:{value:x.texture},depths:{value:x.depthTexture},texel:{value:new Ke},nearZ:{value:t.near},farZ:{value:t.far},clock:o.clock,hour:o.mood,ink:{value:.67},high:{value:!0}},m=new ks,u=new Yi(-1,1,1,-1,0,1),b=new Pt(new yn(2,2),new Mn({uniforms:w,vertexShader:P1,fragmentShader:I1,depthTest:!1,depthWrite:!1}));b.frustumCulled=!1,m.add(b);function _(C){d=C,i.shadowMap.enabled=d&&!l,i.shadowMap.type=Ws,i.shadowMap.autoUpdate=!1;let P=innerWidth,L=innerHeight,I=Math.min(devicePixelRatio,d?1.65:1.3,Math.sqrt((d?245e4:113e4)/(P*L)));i.setPixelRatio(I),i.setSize(P,L),t.aspect=P/L,t.far=d?610:391,t.updateProjectionMatrix(),w.farZ.value=t.far,w.high.value=d,r.density=l?.001:h?d?.0029:.00385:d?.0039:.0062;let z=i.getDrawingBufferSize(new Ke),k=d?Math.min(4,i.capabilities.maxSamples):0;k!==x.samples&&(x.dispose(),x.samples=k),x.setSize(z.x,z.y),w.texel.value.set(1/z.x,1/z.y),e.traverse(B=>{B.material&&(B.material.needsUpdate=!0)})}let v=new Vs(16771526,9,12,1.55);v.visible=!1,e.add(v);function M(C,P){l===C&&h===P||(h=P,l=C,v.visible=C,g.visible=!C,t.near=w.nearZ.value=C?.048:.17,_(d),T(f))}function T(C){f=C;let P=N1[C];n.color.set(P[0]),n.intensity=P[1],s.color.set(P[2]),s.groundColor.set(P[3]),s.intensity=P[4],l&&(s.color.set(16774371),s.groundColor.set(14997966),s.intensity=2.13,n.intensity=.82),o.c1.value.set(P[5]),o.c2.value.set(P[6]),r.color.set(P[5]),o.mood.value=C,a.fromArray(P[7]).normalize(),C===2&&!h&&(a.set(60,12,-13).normalize(),o.c1.value.setHex(16758665),o.c2.value.setHex(3427212)),p=0}let g=new Ut(new Wa(.059,0),new Kt({side:Ot}),[...Array(62)].length);g.frustumCulled=!1,g.receiveShadow=!0;let y=new Et;for(let C=0;C<62;C++)g.setColorAt(C,D1([15972934,10131773,13664048,15783816][C%4]));e.add(g);let A=[];function S(C,P){if(o.clock.value=C,w.ink.value=P?.74:0,c.position.copy(t.position),l&&(v.position.copy(t.position).y+=.9),d&&!l&&!(p++%2)){let z=Math.round(t.position.x*4)/4,k=Math.round(t.position.z*4)/4;n.target.position.set(z,0,k),n.position.copy(a).multiplyScalar(82).add(n.target.position),i.shadowMap.needsUpdate=!0}else(!d||l)&&(n.position.copy(a).multiplyScalar(82),n.target.position.set(0,0,0));(!A.length||Math.hypot(A[0]-t.position.x,A[1]-t.position.z)>15)&&(A=[t.position.x,t.position.z]);for(let z=0;!l&&z<62;z++){let k=C*(.48+.1*Math.sin(z))+.23*z,B=9-(k*1.22+z*6.79)%9;y.position.set(A[0]+Math.sin(z*49.3)*16+Math.cos(k)+.27*(9-B),B+.15,A[1]+Math.cos(32*z)*15+Math.sin(k*1.33)),y.scale.set(.94,.086,.48).multiplyScalar(Math.min(1,B*3,(9-B)*3)),y.rotation.set(k,Math.cos(k),k*2),y.updateMatrix(),g.setMatrixAt(z,y.matrix)}g.instanceMatrix.needsUpdate=!0,i.setRenderTarget(x),i.render(e,t);let L=i.info.render.triangles,I=i.info.render.calls;return i.setRenderTarget(null),i.render(m,u),{tri:L,calls:I}}return{interior:M,resize:_,draw:S,time:T,sky:c,cu:o,sdir:a,refresh:()=>{p=0}}}function tm(i){return i.map(e=>({...e,title:e.name+" "+e.label,rooms:e.rooms.map(t=>({...t,name:t.label}))}))}var Au=new WeakMap;function F1(i){let{rings:e,walls:t,furniture:n,rooms:s,base:r}=i,a=h=>[h.flat()],o=El({trees:[],props:[]},{boundary:e.map(h=>h.flat()),buildings:[],solid:t.map(a),low:n.map(a),ground:[],circles:[]}),c=s.map(h=>{let d=Math.cos(h.angle),f=Math.sin(h.angle);return(p,x)=>{let w=p-h.x,m=x-h.y;return Math.abs(w*d+m*f)<=h.w/2&&Math.abs(m*d-w*f)<=h.d/2}}),l=(h,d)=>c.findIndex(f=>f(h,d));if(i.building===17){let{move:h,isFree:d}=o;o.move=(f,p,x,w,m=.18)=>h(f,p,x,w,m),o.isFree=(f,p,x=.18)=>d(f,p,x)}return o.ground=(h,d)=>r+(l(h,d)<0?.005:.018),{collision:o,rings:e,walls:t,furniture:n,roomAt:l}}function ra(i,e=-1){Au.has(i)||Au.set(i,F1(i));let t=i.rooms,n=i.id==="I01F01"?t.find(r=>r.kind==="hall"):t[0],s=t[e]||n||t[0];return{...Au.get(i),view:s.view}}async function Eu(i,e){let t=i==="exterior",n="cy"+(t?"outside":i.toLowerCase())+".bin",s=new Blob([await e(n)]).stream().pipeThrough(new DecompressionStream("gzip")),r=await new Response(s).arrayBuffer(),a=new DataView(r).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,a)));if(o.v!==1)throw Error("\u671D\u9633\u6821\u533A\u6A21\u578B\u7248\u672C\u4E0D\u5339\u914D");let c=([_,v],M=Float32Array)=>new M(r,4+a+_,v),l=new Gt,h=[],d=k1(),f=nm(!1,d),p=nm(!0,d);l.name="\u671D\u9633\u6821\u533A "+i,l.userData.triangles=o.tri,l.userData.nodes=o.nodes;let x=new De,w=new G,m=new Ft,u=new G;function b(_){return new $t(new G().fromArray(_),new G().fromArray(_,3))}for(let _ of o.sets){let v=new Ct(c(_.p),3),M=new Ct(c(_.n),3),T=new Ct(c(_.i,Uint32Array),1),g=new yt;g.setAttribute("position",v),g.setAttribute("normal",M),g.setIndex(T);let y=_.cells||[_],A=y.reduce((B,Q)=>B+Q.mat[1],0),S=new Uint8Array(A),C=new Float32Array(A*3),P=new $t,L=[],I=_.cells?new Ut(g,f,A):new Pt(g,p),z=0;for(let B of y){let Q=c(B.mat,Uint16Array),q=B.trs&&c(B.trs),O=b(B.box);P.union(O);for(let Y=0;Y<Q.length;Y++){let oe=o.colors[Q[Y]],fe=z+Y,Z=Y*10;C[fe*3]=oe[0],C[fe*3+1]=oe[1],C[fe*3+2]=oe[2],S[fe]=oe[3],q&&(x.compose(w.fromArray(q,Z),m.fromArray(q,Z+3),u.fromArray(q,Z+7)),I.setMatrixAt(fe,x))}t&&q&&L.push({start:z,end:z+Q.length,box:O,sphere:O.getBoundingSphere(new Vt),level:B.level??+!!B.detail,pass:-1}),z+=Q.length}_.cells?(I.instanceColor=new _n(C,3),g.setAttribute("cyKind",new _n(S,1)),t&&h.push(U1(I,L,l))):(g.setAttribute("color",new Ct(C,3)),g.setAttribute("cyKind",new Ct(S,1)));let k=_.cells?I:g;k.boundingBox=P,k.boundingSphere=P.getBoundingSphere(new Vt),I.castShadow=!_.ceiling,I.receiveShadow=!0,I.matrixAutoUpdate=!1,l.add(I)}return l.userData.update=O1(h),l.userData.dispose=()=>{for(let _ of l.children)_.geometry.dispose(),_.dispose?.();h.length=0,l.clear(),f.dispose(),p.dispose(),d.dispose(),delete l.userData.dispose},l}function U1(i,e,t){let n=i.geometry,s=h=>[h.instanceMatrix,h.instanceColor,h.geometry.attributes.cyKind],r=s(i),a=r.map(h=>h.array.slice());for(let h of r)h.setUsage(Dn);let o=new yt;o.setAttribute("position",n.attributes.position),o.setAttribute("normal",n.attributes.normal),o.setIndex(n.index),o.setAttribute("cyKind",new _n(new Uint8Array(i.count),1).setUsage(Dn));let c=new Ut(o,i.material,i.count);c.instanceColor=new _n(new Float32Array(i.count*3),3).setUsage(Dn),c.instanceMatrix.setUsage(Dn),c.count=0,c.visible=!1,c.castShadow=c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.boundingBox=new $t,c.boundingSphere=new Vt,t.add(c);let l=[null,{mesh:i,attrs:r},{mesh:c,attrs:s(c)}];return(h,d,f,p)=>{let x=!1;for(let w of e){let m=w.box.distanceToPoint(h),u=d&&m<48?2:m<p[w.level]&&f(w.sphere,m)?1:0;u!==w.pass&&(w.pass=u,x=!0)}if(x){i.castShadow=!1;for(let w=1;w<=2;w++){let m=l[w],u=m.mesh;u.count=0,u.boundingBox.makeEmpty();for(let b of e)if(b.pass===w){for(let _=0;_<3;_++){let v=m.attrs[_],M=v.itemSize;v.array.set(a[_].subarray(M*b.start,M*b.end),M*u.count)}u.boundingBox.union(b.box),u.count+=b.end-b.start}if(u.visible=u.count>0,!!u.visible){u.boundingBox.getBoundingSphere(u.boundingSphere);for(let b of m.attrs)b.clearUpdateRanges(),b.addUpdateRange(0,u.count*b.itemSize),b.needsUpdate=!0}}}}}function O1(i){let e=new De,t=new Un,n=new G,s=new Ft,r=new De,a=[490,284,168,75],o=[295,178,106,42],c;function l(h,d){let f=h.radius+4+.11*(d+h.radius);for(let p of t.planes)if(p.distanceToPoint(h.center)<-f)return!1;return!0}return(h,d=!0)=>{if(i.length&&!(d===c&&n.distanceToSquared(h.position)<9&&Math.abs(s.dot(h.quaternion))>.999&&r.equals(h.projectionMatrix))){c=d,n.copy(h.position),s.copy(h.quaternion),r.copy(h.projectionMatrix),h.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));for(let f of i)f(n,d,l,d?a:o)}}}function k1(){let e=new Uint8Array(262144),t=73394,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=o=>{let c=Float32Array.from({length:o*o},n),l=(h,d)=>c[d%o*o+h%o];return(h,d)=>{h*=o/256,d*=o/256;let f=Math.floor(h),p=Math.floor(d),x=h-f,w=d-p;return x=x*x*(3-2*x),w=w*w*(3-2*w),(1-w)*((1-x)*l(f,p)+x*l(f+1,p))+w*((1-x)*l(f,p+1)+x*l(f+1,p+1))}},r=[4,8,16,32,64,128].map(s);for(let o=0;o<256;o++)for(let c=0;c<256;c++){let l=4*(o*256+c),[h,d,f,p,x,w]=r.map(m=>m(c,o));e[l]=255*(.36*h+.26*d+.16*f+.105*p+.07*x+.045*w),e[l+1]=255*(.25*f+.31*p+.18*x+.15*w+.11*n()),e[l+2]=255*n(),e[l+3]=255}let a=new vn(e,256,256,Bn);return a.magFilter=Mt,a.minFilter=jh,a.generateMipmaps=!0,a.wrapS=a.wrapT=$n,a.needsUpdate=!0,a}function nm(i,e){let t=new Kt({vertexColors:i,side:Ot});return t.onBeforeCompile=n=>{n.uniforms.cyGrain={value:e};let s=`varying vec3 cyPlace; varying float cyType; varying float cyTint;
`;n.vertexShader=s+`attribute float cyKind;
`+n.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   vec4 cyPoint=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    cyPoint=instanceMatrix*cyPoint;
    cyTint=fract(dot(instanceMatrix[3].xyz,vec3(.3477,.71,.41821)));
   #else
    cyTint=.5;
   #endif
   cyPlace=(modelMatrix*cyPoint).xyz;
   cyType=cyKind;
  `),n.fragmentShader=s+`uniform sampler2D cyGrain;
`+n.fragmentShader.replace("#include <normal_fragment_maps>",`
     #include <normal_fragment_maps>
     vec3 pos=cyPlace;
     int kind=int(cyType+.5);
     if(kind==0) {
       vec2 st=vec2(pos.x+.83*pos.z,pos.y+.27*pos.z);
       vec3 mineral=texture2D(cyGrain,st*.34).rgb-.5;
       float dirt=texture2D(cyGrain,st*.027).r-.5;
       diffuseColor.rgb*=1.+.105*mineral.g+.049*mineral.b+.116*dirt;
       diffuseColor.rgb*=1.-.126*exp(-max(pos.y,0.)*2.);
     }else if(kind==1){
       vec3 leaf=texture2D(cyGrain,vec2(pos.x+.6*pos.y,pos.z+.8*pos.y)*.227).rgb-.5;
       diffuseColor.rgb*=vec3(.861,.887,.773)*(.88+.27*cyTint+.59*leaf.g+.21*leaf.r+.27*leaf.b);
     }else if(kind==3){
       vec3 fib=texture2D(cyGrain,vec2(pos.x*.24+pos.z*.25,pos.y*2.3+pos.z*.175)).rgb-.5;
       diffuseColor.rgb*=.97+dot(fib,vec3(.43,.18,.11));
     }else if(kind==4){
       diffuseColor.rgb*=1.+.23*(texture2D(cyGrain,vec2(pos.x+pos.z,pos.y+.027*pos.z)*.32).r-.5);
     }else if(kind==8){
       vec2 tile=vec2(.99993*pos.x-.0122*pos.z,.0122*pos.x+.99993*pos.z)/vec2(1.02,.68);
       float k=clamp(1.-length(fwidth(tile))*2.6,0.,1.);
       vec2 distEdge=min(fract(tile),1.-fract(tile));
       float grout=1.-smoothstep(.002,.01+min(.28,length(fwidth(tile))*.42),min(distEdge.x,distEdge.y));
       vec3 g=texture2D(cyGrain,pos.xz*.36).rgb-.5;
       diffuseColor.rgb*=.94+.18*g.r+.14*g.b+k*(.13*(fract(dot(floor(tile),vec2(.368,.728)))-.5)-.266*grout);
     }else if(kind==9){
       vec3 turf=texture2D(cyGrain,pos.xz*.074).rgb-.5;
       vec3 tufts=texture2D(cyGrain,pos.xz*.39).rgb-.5;
       diffuseColor.rgb*=vec3(.83,.89,.765)*(.968+dot(turf,vec3(.52,.21,.11))+dot(tufts,vec3(.21,.2,.09)));
     }else if(kind==11){
       vec3 g=texture2D(cyGrain,pos.xz*.264).rgb-.5;
       diffuseColor.rgb*=.79+.22*g.r+.33*g.g+.27*g.b+.14*texture2D(cyGrain,pos.xz*.044).r;
     }
    `).replace("#include <opaque_fragment>",`
     if(kind==2){
       vec3 ray=reflect(-normalize(vViewPosition),normal);
       float sky=smoothstep(-.14,.44,(vec4(ray,0.)*viewMatrix).y+.13*cyTint);
       vec3 skyHue=mix(vec3(.069,.094,.112),vec3(.347,.519,.61),sky);
       float grazing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
       outgoingLight=outgoingLight*(.746+.32*cyTint)+skyHue*(.19+.54*grazing+.11*cyTint);
     }else if(kind==7){
       outgoingLight+=vec3(1.25,.68,.32);
     }else if(kind==10){
       float ripple=texture2D(cyGrain,vec2(pos.x*.071,pos.z*.65)).g;
       outgoingLight=mix(outgoingLight,vec3(.154,.316,.352),.44)*(.66+.72*ripple)+smoothstep(.738,.855,ripple)*vec3(.38,.341,.26);
     }
     #include <opaque_fragment>
    `)},t}function B1(i,e){return[["\u7EAA\u5DDD","\u5730\u5B66\u793E","\u5BA4\u53CB\u8BF4\u5730\u8D28\u535A\u7269\u9986\u91CC\u6709\u4F4D\u201C\u5A07\u5C0F\u957F\u6625\u9F99\u201D\u3002\u6211\u8FD8\u4EE5\u4E3A\u662F\u4ED6\u7ED9\u81EA\u5DF1\u8D77\u7684\u65B0\u7F51\u540D\u3002","\u535A\u7269\u9986\u600E\u4E48\u8D70\uFF1F","\u6253\u5F00\u300C\u697C\u5C42\u5BFC\u89C8\u300D\uFF0C\u9009\u5730\u8D28\u5BAB 2F \u7684\u4E1C\u4FA7\u5730\u8D28\u535A\u7269\u9986\u3002\u5BF9\u4E86\uFF0C\u5A07\u5C0F\u957F\u6625\u9F99\u771F\u662F\u6050\u9F99\u7684\u540D\u5B57\u3002","\u80FD\u4ECE\u6B63\u95E8\u8FDB\u53BB\u5417\uFF1F","\u53EF\u4EE5\u3002\u6CBF\u5E7F\u573A\u8D70\u4E0A\u53F0\u9636\uFF0C\u5230\u95E8\u53E3\u6309 E\uFF0C\u5C31\u5230\u4E00\u697C\u95E8\u5385\u4E86\u3002"],["\u8BED\u6850","\u6821\u56ED\u5FD7\u613F\u8005","\u6211\u548C\u5357\u533A\u7684\u670B\u53CB\u7EA6\u5728\u5E7F\u573A\u89C1\u3002\u4ED6\u53D1\u6765\u4E00\u5F20\u55B7\u6CC9\uFF0C\u6211\u56DE\u4E86\u5F20\u79D1\u6280\u4E4B\u661F\u3002\u73B0\u5728\u6211\u4EEC\u6539\u6210\u4E86\u89C6\u9891\u901A\u8BDD\u3002","\u63A8\u8350\u4E00\u6761\u6563\u6B65\u8DEF\u7EBF","\u4ECE\u79D1\u6280\u4E4B\u661F\u5E7F\u573A\u8D70\u5230\u5730\u8D28\u5BAB\uFF0C\u518D\u53BB\u56FE\u4E66\u9986\u3002\u60F3\u6284\u8FD1\u9053\u5C31\u70B9\u5C0F\u5730\u56FE\uFF0C\u522B\u5B66\u6211\u4FE9\u3002","\u600E\u4E48\u56DE\u5357\u533A\uFF1F","\u70B9\u5DE6\u4E0A\u89D2\u7684\u6821\u533A\u540D\u5C31\u53EF\u4EE5\u6362\u6821\u533A\uFF0C\u6309 R \u8FD8\u80FD\u56DE\u5230\u81EA\u5DF1\u9009\u7684\u51FA\u751F\u70B9\u3002"],["\u5B5F\u5CA9","\u8BFB\u4E66\u4F1A","\u4ECA\u5929\u60F3\u53BB\u9EC4\u5927\u5E74\u697C\u8F6C\u8F6C\u3002\u4F60\u4E5F\u4E00\u8D77\u5417\uFF1F","\u5148\u53BB\u54EA\u91CC\uFF1F","\u6253\u5F00\u697C\u5C42\u5BFC\u89C8\uFF0C\u9EC4\u5927\u5E74\u697C\u4E00\u697C\u80FD\u627E\u5230\u7EAA\u5FF5\u9986\u3002","\u770B\u5B8C\u4E86\u53BB\u54EA\u91CC\uFF1F","\u53BB\u5E7F\u573A\u7B49\u843D\u65E5\u5427\u3002\u8BBE\u7F6E\u91CC\u80FD\u5207\u5230\u9EC4\u660F\uFF0C\u7816\u5899\u5728\u8FD9\u4E2A\u65F6\u5019\u7279\u522B\u597D\u770B\u3002"]].map(([n,s,...r],a)=>{let[,o,c,l,h]=i[a],d=Math.atan2(h-c,l-o);for(let f of[.51,-.51,.39,-.39,.74,-.74]){let p=o+3.65*Math.cos(d+f),x=c+3.65*Math.sin(d+f);if(!(!e.isFree(p,x,.65)||!e.clear(o,c,p,x)))return{name:n,role:s,lines:r,x:p,y:x,z:e.ground(p,x),style:[0,6,3][a],a:d+f+Math.PI,id:"guide"+a,k:"talk",landmark:i[a][0]}}}).filter(Boolean)}async function im(i,e,t){let[n,s,r,a]=await Promise.all([e("cyout"),e("cyin"),Eu("exterior",i),t]),o=tm(s),{buildings:c,views:l,edge:h,lots:d,water:f}=n,p={edge:h,lots:d,water:f,places:n.places||[],buildings:c.map(M=>M.rings),local:!0},x={trees:[],props:[],buildings:c.map(({rings:M,name:T},g)=>{let y=M.flat(),A=y.map(C=>C[0]),S=y.map(C=>C[1]);return[g+1,Math.min(...A),Math.min(...S),Math.max(...A),Math.max(...S),T]})},w=Rl(x,n.polys,a),m=Il(r,a),u=w(),b=B1(l,u);for(let[M,[,T,g,y,A]]of l.entries())for(let S of[-1,1]){let C=Math.atan2(A-g,y-T)+S*.56,P=T+10*Math.cos(C),L=g+10*Math.sin(C);u.isFree(P,L,1.25)&&!c.some(I=>Math.hypot(P-I.door[0],L-I.door[1])<3)&&x.props.push([12+(M*2+S+1)%8,P,L,u.ground(P,L),C+1.4,1,1,1,"people"])}let _=Ll(r,x,b,u),v={id:"chaoyang",root:r,bikes:m,parking:w,levels:o,blocks:c,data:x,places:p,views:l,people:_,hosts:b,collision:u,prepare:async()=>{}};return v.loadLevel=async M=>{let T=ra(M),g=await Eu(M.id,i);return{...v,root:g,inside:T,level:M,collision:T.collision,hosts:[],people:{positions:[]}}},v}function sm([,i,e,t,n,s]){return{x:i,y:e,yaw:Math.atan2(n-e,t-i),pitch:s}}function rm(i){return sm([i.name,...i.door])}function Ru(i,e){return sm(ra(i.level,e).view)}var z1={\u65E5\u65B0\u697C:"\u8BFE\u8868\u5199\u7740\u656C\u4FE1\uFF0C\u80C3\u628A\u6211\u5E26\u5230\u4E86\u65E5\u65B0\u3002",\u4E94\u6708\u82B1\u5E7F\u573A:"\u98CE\u5411\u4E00\u53D8\uFF0C\u55B7\u6CC9\u5C31\u5F00\u59CB\u7ED9\u8DEF\u4EBA\u6D17\u5934\u3002",\u4E2D\u5FC3\u56FE\u4E66\u9986:"\u6765\u8FD8\u4E66\uFF0C\u987A\u4FBF\u628A\u4E0A\u5B66\u671F\u7684\u5FD7\u6C14\u9886\u56DE\u53BB\u3002",\u4E2D\u8F74\u6797\u836B\u9053:"\u5BA4\u53CB\u8BF4\u5728\u6811\u5E95\u4E0B\u7B49\u6211\u3002\u884C\uFF0C\u8303\u56F4\u7F29\u5C0F\u4E86\u3002",\u664F\u6E56\u6808\u9053:"\u5929\u9E45\u4ECA\u5929\u6CA1\u6765\u3002\u53EF\u80FD\u5728\u6821\u5FBD\u4E0A\u503C\u73ED\u3002",\u5510\u6556\u5E86\u697C:"\u521A\u8DDF\u540C\u5B66\u7EA6\u5728\u697C\u4E0B\u3002\u4ED6\u95EE\u6211\uFF0C\u54EA\u4E00\u5934\uFF1F",\u5B8B\u6CBB\u5E73\u4F53\u80B2\u9986:"\u6211\u8BF4\u5728\u4F53\u80B2\u9986\u7B49\u3002\u5BF9\u65B9\u53D1\u6765\u4E86\u524D\u536B\u4F53\u80B2\u9986\u3002",\u5317\u82D1:"\u4ECE\u5317\u82D1\u51FA\u53D1\uFF0C\u5BFC\u822A\u95EE\u6211\u5E26\u5E72\u7CAE\u4E86\u6CA1\u3002",\u524D\u536B\u4F53\u80B2\u9986:"\u6211\u8BF4\u5728\u4F53\u80B2\u9986\u7B49\u3002\u5BF9\u65B9\u53D1\u6765\u4E86\u5B8B\u6CBB\u5E73\u4F53\u80B2\u9986\u3002",\u5730\u8D28\u5BAB:"\u4E8C\u697C\u6709\u4F4D\u8001\u5B66\u957F\uFF0C\u5165\u5B66\u5E74\u4EFD\u5F97\u95EE\u5730\u8D28\u7CFB\u3002",\u79D1\u6280\u4E4B\u661F\u5E7F\u573A:"\u6211\u548C\u79D1\u6280\u4E4B\u661F\u5408\u4E86\u5F71\uFF0C\u7B97\u8054\u5408\u79D1\u7814\u5417\uFF1F",\u9EC4\u5927\u5E74\u697C:"\u5728\u697C\u524D\u7AD9\u4E00\u4F1A\u513F\uFF0C\u7B49\u665A\u971E\u722C\u4E0A\u7A97\u53F0\u3002","\u56FE\u4E66\u9986\uFF08\u5730\u5B66\u9986\uFF09":"\u7EA6\u597D\u4E00\u8D77\u81EA\u4E60\u3002\u4ED6\u5728\u5357\u533A\uFF0C\u6211\u5728\u671D\u9633\u3002",\u5B9E\u9A8C\u697C:"\u5B9E\u9A8C\u505A\u4E86\u4E09\u6B21\uFF0C\u53EA\u6709\u4E0B\u8BFE\u94C3\u51C6\u65F6\u590D\u73B0\u3002",\u8FD0\u52A8\u573A:"\u8BF4\u597D\u6162\u8DD1\u4E24\u5708\uFF0C\u7B2C\u4E00\u5708\u5C31\u5F00\u59CB\u8C08\u5224\u4E86\u3002",\u4F53\u80B2\u9986:"\u786E\u8BA4\u6CA1\u8DD1\u9519\u6821\u533A\uFF0C\u70ED\u8EAB\u5C31\u7B97\u5B8C\u6210\u4E86\u3002"},am=i=>z1[i]||"\u5148\u5BF9\u4E00\u4E0B\u6821\u533A\uFF0C\u518D\u8DDF\u5BA4\u53CB\u8BF4\u4F60\u5230\u4E86\u3002";function om(i,e,t,n){return i!==e?"\u628A\u957F\u6625\u5BF9\u6298\u4E00\u4E0B\u2026\u2026":t==="I01F02"?"\u8BF7\u6050\u9F99\u5B66\u957F\u5F80\u91CC\u8BA9\u8BA9\u2026\u2026":t?"\u697C\u68AF\u66FF\u4F60\u722C\u4E86\u3002":n==="\u65E5\u65B0\u697C"?"\u8DDF\u7740\u996D\u9999\u8D70\u2026\u2026":n==="\u664F\u6E56\u6808\u9053"?"\u6B63\u5728\u5F81\u5F97\u5929\u9E45\u540C\u610F\u2026\u2026":n==="\u5730\u8D28\u5BAB"?"\u6B63\u5728\u8DE8\u8D8A\u5730\u8D28\u5E74\u4EE3\u2026\u2026":n.includes("\u56FE\u4E66\u9986")?"\u811A\u6B65\u5DF2\u8C03\u6210\u9759\u97F3\u3002":"\u66FF\u53CC\u817F\u8BF7\u4E2A\u5047\u3002"}var Cu=i=>i===0?"\u5173\u95ED":i+"%",lm={walk:["\u6B65\u884C\u901F\u5EA6",1,4,.05,2.55,i=>i.toFixed(2)+" \u7C73/\u79D2"],run:["\u8DD1\u6B65\u901F\u5EA6",4.1,10,.1,6.3,i=>i.toFixed(1)+" \u7C73/\u79D2"],bob:["\u955C\u5934\u6643\u52A8",0,100,5,30,Cu],sensitivity:["\u8F6C\u5411\u7075\u654F\u5EA6",40,200,5,100,Cu],fov:["\u89C6\u91CE\u8C03\u6574",-10,15,1,0,i=>i===0?"\u6807\u51C6":(i>0?"+":"")+i+"\xB0"],volume:["\u73AF\u5883\u97F3\u91CF",0,100,5,0,Cu]},cm=["walk","run","bob","sensitivity","fov"];function Pu(i={},e=!1){let t={invert:i?.invert===!0,fps:i?.fps===!0,limit:[2,0].includes(i?.limit)?i.limit:"all"};for(let[n,[,s,r,,a]]of Object.entries(lm)){let o=i?.[n];t[n]=Number.isFinite(o)&&o>=s&&o<=r?o:e&&n==="bob"?0:a}return t}var Iu=i=>i.limit==="all"?1/0:i.limit;function hm(i,e,t,n,s){return e*(t?i.run:i.walk)/Math.max(1,Math.hypot(n,s))}function um(i,e,t,n,s){i+=Math.min(t*4.6,n*17);let r=e*s*.01;return{phase:i,lift:.024*r*Math.sin(i),roll:.0035*r*Math.cos(.5*i)}}function fm({prefs:i,reduced:e,html:t,button:n,times:s,day:r,high:a,ink:o,apply:c,persist:l}){let h=t('<div class="preferenceTabs" role="group" aria-label="\u8BBE\u7F6E\u5206\u7C7B"></div>'),d=t('<div id="preferences"></div>'),f=t('<small id="preferenceNote" role="status"></small>');function p(){let _=l();f.textContent=_?"\u5DF2\u81EA\u52A8\u4FDD\u5B58\u5230\u672C\u673A":"\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u672C\u5730\u5B58\u50A8\uFF0C\u8BBE\u7F6E\u4EC5\u5728\u672C\u6B21\u6709\u6548"}function x(_,v){let M=document.createElement("div");M.className="prefRow";let T=document.createElement("span");T.textContent=_,M.append(T,v),d.append(M)}function w(_){let[v,M,T,g,,y]=lm[_],A=document.createElement("label");A.className="prefRange",A.htmlFor=_,A.innerHTML="<span>"+v+'</span><output for="'+_+'"></output><input type="range" id="'+_+'" min="'+M+'" max="'+T+'" step="'+g+'">';let S=A.querySelector("input"),C=A.querySelector("output");S.setAttribute("aria-label",v);function P(){C.textContent=y(i[_]),S.value=i[_],S.setAttribute("aria-valuetext",C.textContent),S.style.setProperty("--fill",(i[_]-M)/(T-M)*100+"%")}S.oninput=()=>{i[_]=S.valueAsNumber,P(),c(_,i[_]),p()},P(),d.append(A)}function m(_,v,M){let T=n("<i></i>",()=>{M=!M,_ in i&&(i[_]=M),c(_,M),g(),p()},!1,d);function g(){T.setAttribute("aria-checked",String(M))}T.id=_,T.className="prefSwitch",T.setAttribute("role","switch"),T.setAttribute("aria-label",v),g(),x(v,T)}function u(_,v,M,T){let g=document.createElement("div");g.className="prefChoices",g.id=_,g.setAttribute("role","group"),g.setAttribute("aria-label",v);let y=M.map(([S,C])=>n(C,()=>{if(S===T)return;let P=c(_,S);if(P){f.textContent=P;return}T=S,_ in i&&(i[_]=T),_==="day"&&(r=S),_==="quality"&&(a=S),A(),p()},!1,g)),A=()=>y.forEach((S,C)=>S.setAttribute("aria-pressed",String(T===M[C][0])));A(),x(v,g)}function b(_){if(d.replaceChildren(),Array.from(h.children).forEach((v,M)=>v.setAttribute("aria-pressed",String(M===_))),_===0){for(let T of cm)w(T);m("invert","\u53CD\u8F6C\u4E0A\u4E0B\u89C6\u89D2",i.invert);let v=document.createElement("div");v.className="prefReset";let M=n("\u6062\u590D\u79FB\u52A8\u4E0E\u955C\u5934\u9ED8\u8BA4\u503C",()=>{let T=Pu({},e);for(let g of[...cm,"invert"])i[g]=T[g];b(0),p()},!1,v);M.id="resetMotion",d.append(v)}else u("day","\u65F6\u6BB5",s.map((v,M)=>[M,["\u6668\u5149","\u5348\u540E","\u9EC4\u660F"][M]]),r),u("quality","\u753B\u8D28",[[!1,"\u8F7B\u91CF"],[!0,"\u7CBE\u7EC6"]],a),u("limit","\u65B0\u589E\u5355\u8F66",[[0,"\u9690\u85CF"],[2,"\u6BCF\u7EC4 2 \u8F86"],["all","\u5168\u90E8"]],i.limit),m("ink","\u8F6E\u5ED3\u7EBF",o()),m("fps","\u663E\u793A\u5E27\u7387",i.fps),w("volume")}["\u79FB\u52A8\u4E0E\u955C\u5934","\u753B\u9762\u4E0E\u58F0\u97F3"].forEach((_,v)=>n(_,()=>b(v),!1,h)),f.textContent="\u8C03\u6574\u5373\u751F\u6548\uFF0C\u81EA\u52A8\u4FDD\u5B58\u5230\u672C\u673A",b(0)}function dm(i,e,t,n,s){let r=i.getContext("2d"),a=i.width,o=i.height,c=e.rings.flat(),l=c.map(T=>T[0]),h=c.map(T=>T[1]),d=Math.min(...l),f=Math.max(...l),p=Math.min(...h),x=Math.max(...h),w=n?Math.min((a-100)/(f-d),(o-74)/(x-p)):9,m=n?(d+f)/2:t.x,u=n?(x+p)/2:t.y,b=T=>(T-m)*w+a/2,_=T=>(u-T)*w+o/2;function v(T,g,y){r.beginPath();for(let[A,S]of T)r.lineTo(b(A),_(S));r.closePath(),r.fillStyle=g,r.fill(),y&&(r.strokeStyle=y,r.lineWidth=2.5,r.stroke())}r.fillStyle=n?"#dce6d9":"#acc8b8",r.fillRect(0,0,a,o);for(let T of e.rings)v(T,"#fff8e6","#829389");for(let[T,g]of e.rooms.entries()){let y=Math.cos(g.angle),A=Math.sin(g.angle);v([[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,C])=>[g.x+(y*S*g.w-A*C*g.d)/2,g.y+(A*S*g.w+y*C*g.d)/2]),T===s?"#ffda87":"#dae8e0")}for(let T of e.furniture)v(T,"#bda684");for(let T of e.walls)v(T,"#34575a","#34575a");if(t&&(r.save(),r.translate(b(t.x),_(t.y)),r.rotate(-t.yaw),r.beginPath(),r.moveTo(22,0),r.lineTo(-14,-14),r.lineTo(-7,0),r.lineTo(-14,14),r.closePath(),r.fillStyle="#246480",r.strokeStyle="#fff",r.lineWidth=5,r.stroke(),r.fill(),r.restore()),r.fillStyle="#304e4c",r.font="600 25px system-ui",r.textAlign="center",r.textBaseline="middle",r.fillText("N \u2191",n?a-48:a/2,28),!n)return;let M=e.rooms.map((T,g)=>{let y=b(T.x),A=_(T.y);return r.beginPath(),r.arc(y,A,22,0,Math.PI*2),r.fillStyle=g===s?"#af582a":"#1b4c4c",r.fill(),r.strokeStyle="#fff8e4",r.lineWidth=3,r.stroke(),r.fillStyle="#fff8e4",r.fillText(g+1,y,A),{x:y,y:A}});i.onclick=T=>{let g=i.getBoundingClientRect(),y=(T.clientX-g.left)*a/g.width,A=(T.clientY-g.top)*o/g.height,S=-1,C=42;M.forEach((P,L)=>{let I=Math.hypot(y-P.x,A-P.y);I<C&&(S=L,C=I)}),S===-1&&(S=ra(e).roomAt(m+(y-a/2)/w,u-(A-o/2)/w)),S>=0&&n(S)}}function pm(i){let e=document.getElementById("mini");return{small(t,n,s){dm(e,i.level,{x:t,y:n,yaw:s},null,i.inside.roomAt(t,n))}}}var G1={direct:"\u6709\u697C\u5C42\u8D44\u6599",number:"\u636E\u95E8\u724C\u63A8\u5B9A",historic:"\u5386\u53F2\u7528\u9014",study:"\u793A\u610F\u7A7A\u95F4"};function mm({world:i,game:e,block:t,html:n,button:s,panel:r,enter:a,visitDoor:o}){let{levels:c,blocks:l,level:h}=i,d=t,f,p;r("directory","\u671D\u9633\u6821\u533A\u3000 /\u3000 \u5730\u8D28\u5BAB\u4E3B\u533A","\u697C\u5C42\u5BFC\u89C8","","wide directory");let x=n('<select id="buildingSelect" aria-label="\u9009\u62E9\u697C\u680B"></select>');for(let A of l)x.add(new Option(A.name+"\u3000\xB7\u3000"+c.filter(S=>S.building===A.id).length+" \u5C42",A.id));let w=n('<div id="levelTabs" role="group" aria-label="\u9009\u62E9\u697C\u5C42"></div>'),m=n('<canvas id="plan" width="1344" height="324" aria-label="\u697C\u5C42\u793A\u610F\uFF0C\u70B9\u51FB\u7F16\u53F7\u53EF\u9009\u62E9\u7A7A\u95F4"></canvas>'),u=n('<div id="rooms" aria-label="\u9009\u62E9\u7A7A\u95F4"></div>'),b=n('<p id="roomNote"></p>'),_=n('<div class="list" id="doorActions"></div>'),v=s("",()=>o(d),!1,_);v.id="frontDoor";let M=s("",()=>a(f,p),!0,_);M.id="enterRoom",n('<small class="hint">\u5BA4\u5185\u6309\u8D44\u6599\u590D\u539F\uFF0C\u5E03\u5C40\u4E0E\u5BB6\u5177\u4E3A\u793A\u610F\u3002\u7528\u697C\u5C42\u6309\u94AE\u6362\u5C42\uFF0C\u8FDB\u5165\u540E\u6309 M \u53EF\u91CD\u65B0\u9009\u62E9\u3002</small>');function T(A){p=A;let S=f.rooms[A];dm(m,f,h===f?e:null,T,A),Array.from(u.children).forEach((P,L)=>P.setAttribute("aria-pressed",String(A===L))),b.textContent=G1[S.confidence]+"\u3000"+S.note,M.textContent="\u8FDB\u5165 "+f.label+"\u3000\u2192"}function g(A){f=A;for(let P of w.children)P.setAttribute("aria-pressed",String(P.dataset.level===A.id));u.replaceChildren(),A.rooms.forEach((P,L)=>s("<span>"+(L+1)+"</span>"+P.label,()=>T(L),!1,u));let S=A===h?i.inside.roomAt(e.x,e.y):-1,C=ra(A).view;T(S>=0?S:A.rooms.findIndex(P=>P.view===C))}function y(A){d=A,x.value=A.id;let S=c.filter(C=>C.building===A.id);w.replaceChildren();for(let C of S)s(C.label,()=>g(C),!1,w).dataset.level=C.id;v.textContent=A.id===h?.building?"\u8FD4\u56DE\u697C\u5916":"\u5230\u697C\u524D",g(S.includes(h)?h:S.find(C=>C.num===1)||S[0])}x.onchange=()=>y(l.find(A=>A.id===Number(x.value))),y(t)}function gm(i,e,t,n){let s=document.createElement("canvas");s.width=i.local?1620:4200,s.height=i.local?1980:2740;let r=s.getContext("2d"),a=document.getElementById("mini"),o=a.getContext("2d"),c=s.width,l=s.height,h=i.edge.map(y=>y[0]),d=i.edge.map(y=>y[1]),f=Math.min(...h),p=Math.max(...h),x=Math.min(...d),w=Math.max(...d),m=i.local?(f+p)/2:0,u=i.local?(x+w)/2:0,b=i.local?.94*Math.min(c/(p-f),l/(w-x)):2;r.fillStyle="#e7e4cf",r.fillRect(0,0,c,l),r.translate(c/2-m*b,l/2+u*b),r.scale(b,-b);function _(y,A,S){r.beginPath();for(let C of y)if(C.length){r.moveTo(...C[0]);for(let P of C)r.lineTo(...P);r.closePath()}r.fillStyle=A,r.fill("evenodd"),S&&(r.strokeStyle=S,r.lineWidth=.65,r.stroke())}_([i.edge],"#b4c899","#faf4db");for(let y of i.water)_([y],"#69b2c6","#c7e7db");for(let[y,A]of Object.entries(i.lots))for(let S of A)_(S,{grass:"#a1bf8e",track:"#ce9475",sport:"#83b899"}[y]||(y==="road"?"#f7f4e6":y==="path"?"#d9e4be":"#e6d7b4"));function v(y,A,S,C,P,L,I=2){y.beginPath(),y.arc(A,S,C,0,2*Math.PI),y.fillStyle=P,y.fill(),L&&(y.lineWidth=I,y.strokeStyle=L,y.stroke())}for(let y of e.trees)v(r,y[1],y[2],2,"#719977a1");for(let y of i.buildings)_(y,"#b6a491","#8d8176");i.local||v(r,649,178.6,12,"#5bb7ca","#efe4c7");let M=(y,A,S,C,P)=>{y.save(),y.translate(A,S),y.rotate(-C),y.scale(P,P),y.beginPath(),y.moveTo(0,0),y.arc(0,0,58,-.82,.82),y.fillStyle="#22506d40",y.fill(),y.beginPath(),y.moveTo(21,0),y.lineTo(-13,-14),y.lineTo(-7,0),y.lineTo(-13,14),y.closePath(),y.fillStyle="#163d55",y.lineWidth=4,y.lineJoin="round",y.strokeStyle="#fffcee",y.stroke(),y.fill(),y.restore()};function T(y,A,S){let C=(i.local?4.2:2.52)/b;o.fillStyle="#e7e4cf",o.fillRect(0,0,300,300),o.drawImage(s,(y-m)*b+c/2-150/C,l/2-(A-u)*b-150/C,300/C,300/C,0,0,300,300);for(let P of[...i.places,...t]){let L=(P.x-y)*b*C,I=(A-P.y)*b*C;L*L+I*I>19600||(P.name?v(o,150+L,150+I,10,"#feaa39","#fff5db",3):v(o,150+L,150+I,4,P.k==="bin"?"#237781":"#975b43","#fff8e9",1.5))}M(o,150,150,S,1.15),o.textAlign="center",o.fillStyle="#193b49",o.font="bold 26px system-ui",o.fillText("N",150,32)}function g(y,A,S,C,P,L,I,z){i.local&&(y.width=1080,y.height=1320,y.className="localMap");let k=y.getContext("2d"),B=y.width,Q=y.height,q=B*b/c,O=1,Y=m,oe=u,fe=null,Z=null,[J,te,he]=I.querySelectorAll("button"),ae=()=>{let Ie=c/(2*b)*(1-1/O),Oe=l/(2*b)*(1-1/O);Y=Math.max(m-Ie,Math.min(m+Ie,Y)),oe=Math.max(u-Oe,Math.min(u+Oe,oe))};function ue(){let Ie=q*O,Oe=He=>B/2+(He-Y)*Ie,Ne=He=>Q/2-(He-oe)*Ie;if(k.drawImage(s,c/2+(Y-m)*b-c/O/2,l/2-(oe-u)*b-l/O/2,c/O,l/O,0,0,B,Q),k.fillStyle="#24464c",k.font="bold 26px system-ui",k.textAlign="center",k.fillText("N \u2191",B-60,65),i.local||O>1.3){k.save(),k.font="600 25px system-ui",k.textBaseline="middle",k.lineJoin="round",k.strokeStyle="#fffae9",k.lineWidth=6,k.fillStyle="#294449";let He=n.map(([,Qe,ct])=>[Oe(Qe),Ne(ct),27,28]);He.push([Oe(A),Ne(S),55,45]);for(let[Qe,ct,qe,dt,nt,vt]of e.buildings){if(!vt||vt.includes("\u672A\u547D\u540D")||(dt-ct)*(nt-qe)<(i.local?450:2100)&&O<3)continue;let it=Oe((ct+dt)/2),W=Ne((qe+nt)/2),zt=vt.split("\u53CA\u76F8\u90BB")[0],pt=k.measureText(zt).width/2+6;it<pt||it>B-pt||W<24||W>Q-24||He.some(([_t,we,mt,ke])=>Math.abs(_t-it)<mt+pt&&Math.abs(we-W)<ke+18)||(k.strokeText(zt,it,W),k.fillText(zt,it,W),He.push([it,W,pt,18]))}k.restore()}for(let He=0;He<n.length;He++){let[,Qe,ct]=n[He],qe=Oe(Qe),dt=Ne(ct);v(k,qe,dt,21,"#17434b","#fff8e6",4),k.fillStyle="#fff6de",k.fillText(He+1,qe,dt+9)}if(n.some(([,He,Qe])=>Math.hypot(A-He,S-Qe)*Ie<34)?(k.save(),k.translate(Oe(A),Ne(S)),k.rotate(-C),k.beginPath(),k.moveTo(43,0),k.lineTo(25,-11),k.lineTo(25,11),k.closePath(),k.fillStyle="#ffb342",k.fill(),k.lineWidth=3,k.strokeStyle="#214445",k.stroke(),k.restore()):M(k,Oe(A),Ne(S),C,1.14),Z){let He=Oe(Z.x),Qe=Ne(Z.y);v(k,He,Qe,17,"#fbd27788","#173f42",3),v(k,He,Qe,6,"#1e534a","#fff7e6",2)}te.textContent=O.toFixed(O%1?1:0)+"\xD7",J.disabled=O<=1,he.disabled=O>=6,y.style.cursor=fe?.moved?"grabbing":"crosshair"}let Ge=Ie=>Lp(y.getBoundingClientRect(),B,Q,Ie.clientX,Ie.clientY,O,Y,oe,c/b);function Re(Ie,Oe=[A,S]){let Ne=O;O=Math.max(1,Math.min(6,Ie)),Y=Oe[0]+(Y-Oe[0])*Ne/O,oe=Oe[1]+(oe-Oe[1])*Ne/O,O===1&&(Y=m,oe=u),ae(),Z=null,ue()}J.onclick=()=>Re(O/1.65,[Y,oe]),he.onclick=()=>Re(O*1.65,O===1?[A,S]:[Y,oe]),te.onclick=()=>Re(1),y.onwheel=Ie=>{let Oe=Ge(Ie);Oe&&(Ie.preventDefault(),Re(O*(Ie.deltaY<0?1.25:.8),Oe))},y.onpointerdown=Ie=>{!Ie.isPrimary||Ie.button!==0||!Ge(Ie)||(y.setPointerCapture(Ie.pointerId),fe={x:Ie.clientX,y:Ie.clientY,cx:Y,cy:oe,id:Ie.pointerId,moved:!1})},y.onpointermove=Ie=>{if(!fe||fe.id!==Ie.pointerId)return;let Oe=Ie.clientX-fe.x,Ne=Ie.clientY-fe.y;if(!fe.moved&&Math.hypot(Oe,Ne)<5)return;fe.moved=!0;let xt=y.getBoundingClientRect(),He=Math.min(xt.width/B,xt.height/Q)*q*O;Y=fe.cx-Oe/He,oe=fe.cy+Ne/He,Z=null,ae(),ue()},y.onpointercancel=y.onlostpointercapture=()=>{fe&&(fe=null,ue())},y.onpointerup=Ie=>{if(!fe||fe.id!==Ie.pointerId)return;let Oe=fe.moved;fe=null;let Ne=Ge(Ie);if(Oe||!Ne){ue();return}let[xt,He]=Ne,Qe=n.findIndex(([,ct,qe])=>Math.hypot(xt-ct,He-qe)*q*O<=23);if(Qe!==-1){P(Qe);return}Z=L(xt,He),Z||(z.textContent="\u8FD9\u91CC\u6CA1\u6709\u53EF\u7528\u7684\u843D\u811A\u70B9\uFF0C\u8BF7\u70B9\u6821\u56ED\u5185\u7684\u5730\u9762\u3002",z.dataset.warn="yes"),ue()},ue()}return{small:T,big:g}}var{PI:Lu,cos:_o,sin:Dl,hypot:V1}=Math,Du=23.6*Lu/180,bm=_o(Du),xm=Dl(Du),H1=[...xs,"\u6C49\u5821\u738B","\u559C\u8336","\u6768\u56FD\u798F"],vm=2.62,Nl=3.5,ts=[[-10.55,.258,1],[-7.03,.258,1],[7.03,.258,1],[10.55,.258,1],[-12.03,1.27,2],[12.03,1.27,0],[-33.18,27+1.865-41.6,0],[33.95,27+2.7975-41.6,2],[33.95,27-(8.3925-2.41)-41.6,2]].map(([i,e,t],n)=>{let s=-23.2305+bm*(.45-i)-xm*(41.6+e),r=-150.4915+xm*(.45-i)+bm*(41.6+e),a=Du+t*Lu/2,o={x:s+vm*_o(a),y:r+vm*Dl(a),yaw:a-Lu,pitch:n<6?.345:.375};return{id:"shop"+n,k:"shop",index:n,name:H1[n],x:s,y:r,z:2.2,a,landing:o}});function Nu(i,e,t){let n=i.x-e.x,s=i.y-e.y,r=V1(n,s);if(r>Nl||r<.001||n*_o(i.a)+s*Dl(i.a)>=0)return 1/0;let a=(_o(e.yaw)*n+Dl(e.yaw)*s)/r,o=-_o(e.yaw-i.a),c=Math.max(a,o*.81);return c<.46||!t.clear(e.x,e.y,i.x,i.y)?1/0:r+2.6*Math.acos(Math.min(1,c))+1.2*(1-o)}var ni=[["\u6885\u83DC\u6263\u8089\u997C",5,"pie"],["\u53F0\u6E7E\u996D\u56E2",4,"rice"],["\u94C1\u677F\u725B\u8089\u5821",9,"burger"],["\u7389\u7C73\u6C41",4,"corn"],["\u9999\u9165\u9E21\u6392",7,"cutlet"],["\u51B0\u9178\u6885\u6C64",3,"plum"],["\u8106\u76AE\u9E21\u817F",6,"leg"],["\u7EC6\u85AF\u6761",4,"fries"],["\u5976\u6392\u9762\u5305",5,"bread"],["\u5976\u6CB9\u5C0F\u65B9",6,"cake"],["\u7AE0\u9C7C\u70E7",7,"octopus"],["\u7EA2\u8C46\u8C46\u82B1",5,"tofu"],["\u70AD\u70E4\u6C49\u5821",10,"burger"],["\u5927\u4EFD\u85AF\u6761",5,"fries"],["\u591A\u8089\u8461\u8404",8,"tea"],["\u70E4\u9ED1\u7CD6\u5976\u8336",7,"milk"],["\u756A\u8304\u9EBB\u8FA3\u70EB",9,"soup"],["\u9EBB\u9171\u62CC\u9762",8,"noodle"]],ys={idle:{step:0,goal:"\u5230\u65E5\u65B0\u697C\u7684\u4EFB\u610F\u4E00\u5BB6\u5E97",text:"\u6709\u4EBA\u628A\u6BD5\u4E1A\u7167\u843D\u5728\u65E5\u65B0\u697C\u4E86\u3002\u80CC\u540E\u5199\u7740\u300C\u516D\u4E2A\u4EBA\u300D\uFF0C\u53EF\u7167\u7247\u4E0A\u53EA\u6709\u4E94\u5F20\u8138\u3002\u53BB\u4EFB\u610F\u4E00\u5BB6\u5E97\u95EE\u95EE\u5427\u3002"},fountain:{step:1,npc:0,goal:"\u53BB\u4E94\u6708\u82B1\u5E7F\u573A\u627E\u6797\u590F",text:"\u7167\u7247\u80CC\u9762\u8FD8\u6709\u4E24\u884C\u5C0F\u5B57\u3002\u300C\u4E94\u6708\u82B1\u55B7\u6CC9\u3002\u6444\u5F71\u793E\uFF0C\u6797\u590F\u3002\u300D\u516D\u4E2A\u4EBA\u7684\u5408\u7167\u91CC\uFF0C\u8C01\u6CA1\u8D76\u4E0A\u5FEB\u95E8\uFF1F"},shoot:{step:2,npc:0,goal:"\u628A\u6797\u590F\u62CD\u8FDB\u660E\u4FE1\u7247",text:"\u7AD9\u5728\u4E94\u6708\u82B1\u5E7F\u573A\uFF0C\u9760\u8FD1\u6797\u590F\uFF0C\u628A\u5979\u653E\u5728\u753B\u9762\u91CC\u3002\u6253\u5F00\u76F8\u673A\uFF0C\u6309\u7A7A\u683C\u6216\u70B9\u51FB\u5FEB\u95E8\u3002"},lake:{step:3,npc:3,goal:"\u53BB\u664F\u6E56\u628A\u7167\u7247\u4EA4\u7ED9\u5C0F\u6EE1",text:"\u6797\u590F\u7EC8\u4E8E\u51FA\u73B0\u5728\u81EA\u5DF1\u7684\u6BD5\u4E1A\u7167\u91CC\u3002\u5C0F\u6EE1\u5728\u664F\u6E56\u8FB9\u6392\u6BD5\u4E1A\u76F8\u518C\uFF0C\u672B\u9875\u8FD8\u7A7A\u7740\u3002"},meal:{step:2,npc:1,goal:"\u7ED9\u4E2D\u5FC3\u56FE\u4E66\u9986\u7684\u9648\u5C7F\u5E26\u4E00\u4EFD\u5403\u7684",text:"\u6700\u540E\u4E00\u9875\u7559\u7ED9\u955C\u5934\u5916\u7684\u5979\u3002\u628A\u80CC\u5305\u91CC\u7684\u4EFB\u610F\u4E00\u4EFD\u9910\u70B9\u5E26\u7ED9\u9648\u5C7F\uFF0C\u6362\u4E00\u6BB5\u4ED6\u8BB0\u5F97\u7684\u6545\u4E8B\u3002"},letter:{step:3,npc:0,goal:"\u628A\u7EB8\u888B\u4E0A\u7684\u7559\u8A00\u5E26\u7ED9\u6797\u590F",text:"\u9648\u5C7F\u4F0F\u5728\u7EB8\u888B\u80CC\u9762\u5199\u4E86\u51E0\u884C\uFF0C\u53C8\u4ED4\u7EC6\u53E0\u597D\u3002\u53BB\u4E94\u6708\u82B1\u5E7F\u573A\uFF0C\u628A\u5B83\u4EA4\u7ED9\u6797\u590F\u3002"},done:{step:4,goal:"\u6BD5\u4E1A\u76F8\u518C\u5DF2\u6536\u597D",text:"\u6545\u4E8B\u5DF2\u6536\u8FDB\u624B\u8BB0\u3002\u53EF\u4EE5\u7EE7\u7EED\u95F2\u901B\uFF0C\u6216\u518D\u6B21\u7FFB\u5F00\u7167\u7247\uFF0C\u8BD5\u8BD5\u53E6\u4E00\u79CD\u9009\u62E9\u3002"}},yo=[{title:"\u5FEB\u95E8\u8FD9\u8FB9",note:"\u5C0F\u6EE1\u628A\u4E24\u5F20\u7167\u7247\u8D34\u6210\u5BF9\u9875\u3002\u5DE6\u8FB9\u4E94\u4E2A\u4EBA\u5728\u7B11\uFF0C\u53F3\u8FB9\u7684\u6797\u590F\u7B11\u5F97\u6BD4\u4ED6\u4EEC\u90FD\u5927\u3002\u5979\u5728\u4E2D\u95F4\u5199\u4E0B\u300C\u5168\u5458\u5230\u9F50\u300D\u3002",caption:"\u5FEB\u95E8\u8FD9\u8FB9 \xB7 \u5168\u5458\u5230\u9F50",color:"#245456"},{title:"\u7EB8\u888B\u80CC\u9762",note:"\u300C\u6BCF\u6B21\u8BF4\u62CD\u5B8C\u5C31\u8D70\u7684\u4EBA\uFF0C\u603B\u5728\u7B49\u6700\u540E\u4E00\u4E2A\u4EBA\u7CFB\u597D\u978B\u5E26\u3002\u300D\u6797\u590F\u8BFB\u4E86\u4E24\u904D\uFF0C\u628A\u7EB8\u888B\u526A\u6210\u76F8\u6846\u3002\u7B2C\u516D\u4E2A\u4EBA\uFF0C\u539F\u6765\u4E00\u76F4\u90FD\u5728\u3002",caption:"\u7EB8\u888B\u80CC\u9762 \xB7 \u7B49\u4F60\u4E00\u8D77\u8D70",color:"#934633"}],ns=(i,e,t=0)=>Number.isInteger(i)&&i>=0&&i<=e?i:t;function _m(i){let e=i||{},t=ns(e.ending,2),n=ns(e.frame,2),s=ns(e.unlocked,3),r=typeof e.story=="string"&&Object.hasOwn(ys,e.story)?e.story:"idle";return r==="done"&&!(t&&s&1<<t-1)&&(r="idle"),{coins:ns(e.coins,1e9,24),bag:ni.map((a,o)=>ns(e.bag?.[o],99)),stamps:ns(e.stamps,511),runs:ns(e.runs,1e8),parcel:ns(e.parcel,8,-1),story:r,unlocked:s,ending:t,frame:n===0||s&1<<n-1?n:0,energy:ns(e.energy,180),track:e.track==="job"?"job":"story",walked:Number.isFinite(e.walked)?Math.min(120,Math.max(0,e.walked)):0}}var Ms=i=>i.bag.reduce((e,t)=>e+t,0),Fu=i=>i.stamps.toString(2).split("1").length-1;function ym(i,e){let t=ni[e];if(!t||i.coins<t[1]||i.bag[e]>=99)return;let n=1<<Math.floor(e/2),s=!(i.stamps&n);i.coins-=t[1],i.bag[e]++,i.stamps|=n;let r=s&&i.stamps===511?20:0;return i.coins+=r,{fresh:s,bonus:r}}function Mm(i,e){return!i.bag[e]||i.energy>=180?!1:(i.bag[e]--,i.energy=Math.min(180,i.energy+90),!0)}function Sm(i,e){return i.parcel<0||i.walked>=120||!Number.isFinite(e)||e<=0?!1:(i.walked=Math.min(120,i.walked+e),i.walked===120)}function is(i,e=i.parcel){if(!Number.isInteger(e)||e<0||e>8)return;let t=i.parcel===e&&i.walked>=120?4:0;return{shop:e,npc:(e+i.runs*2)%5,item:2*e+(e+i.runs)%2,pay:6+(e+i.runs)%3+t}}function wm(i,e){return i.parcel!==-1||!is(i,e)?!1:(i.parcel=e,i.track="job",i.walked=0,!0)}function Tm(i,e){let t=is(i);return!t||t.npc!==e?0:(i.coins+=t.pay,i.parcel=-1,i.runs++,i.track="story",i.walked=0,t.pay)}function Uu(i,e,t=-1){let n={idle:{counter:"fountain"},fountain:{pose:"shoot",note:"meal"},shoot:{portrait:"lake"},lake:{album:"done"},meal:{share:"letter"},letter:{read:"done"},done:{replay:"idle"}}[i.story][e];if(!n)return;if(e==="share"){if(!i.bag[t])return;i.bag[t]--}let s=0;if(n==="done"){let r=e==="album"?0:1;i.unlocked&1<<r||(s=15),i.unlocked|=1<<r,i.frame=i.ending=r+1,i.coins+=s}return i.track=n==="done"&&i.parcel>=0?"job":"story",i.story=n,{reward:s}}var Ci="#623b2c",Lt="#fff6da",ws="#ffca4c",Am="#df792e",Ss="#d94c39",tr="#60a565",nr="#22625b",ht=(i,e,t=Ci,n=2.15)=>`<path d="${i}" fill="${e}" stroke="${t}" stroke-width="${n}"/>`,jn=(i,e)=>ht(i,e,"none"),Tt=(i,e=Ci,t=2)=>ht(i,"none",e,t),en=(i,e,t,n,s,r="none",a=2)=>`<ellipse cx="${i}" cy="${e}" rx="${t}" ry="${n}" fill="${s}" stroke="${r}" stroke-width="${a}"/>`,aa=(i,e)=>i.map(e).join(""),Em=jn("M19 29l5 -3 2 3 -5 2zM34 21l4 -1 1 3 -4 1zM42 34l4 -2 2 4 -5 1zM32 39l-3 4 -3 -3 2 -3zM51 23l4 3 -2 3 -4 -2z",Lt),Rm=Tt("M24 30l2 -1M34 21l3 1M39 30l1 -2M51 24l2 2M56 33h3M29 36h2",Lt,2.6),W1=ht("M37 26Q30 15 15 17Q17 30 37 26M37 26Q38 10 54 11Q53 24 37 26",tr,nr,1.7),Cm=jn("M26 30l7 -2 2 6 -8 3zM44 36l9 -2 1 7 -8 2z","#fffce6a6"),q1=en(45,48,11,11,Lt,"#da6f34")+en(45,48,8,8,ws)+Tt("M45 39v18M37 44l16 8M37 52l16 -8",Lt,1.5);function X1(i){let[e,t,n]={corn:["#ffcb46","#ffe783",ht("M34 54Q28 37 40 36Q49 36 46 54Z",ws,"#ac5d25",1.5)+Tt("M39 38v14M34 42h11M34 47h10","#d67e21",1.4)+jn("M39 58Q29 56 29 44Q36 46 40 53Q42 47 50 44Q49 56 39 58",nr)],plum:["#963449","#f9895a",Cm+en(36,51,8,8,"#ec6056",Lt,1.5)+en(44,51,7,7,"#b84664",Lt,1.5)+Tt("M35 43q7 -8 13 -5",tr,3)],tea:["#f69142","#b5d46b",Cm+q1+en(31,55,5,5,Ss,Lt,1)],milk:["#e3a46b","#ffdaa3",aa([[30,56],[35,62],[40,54],[46,61],[50,53],[43,45],[31,45]],([s,r])=>en(s,r,3.7,3.7,"#533431")+en(s-1,r-1,1,1,"#af7660"))]}[i];return ht("M41 23L51 5L57 8L48 25Z",nr)+ht("M18 22L24 65Q40 73 56 65L62 22Z",e)+jn("M20 24L60 24L59 31Q42 27 21 35Z",t)+jn("M52 25L49 64L55 63L60 25Z","#71342427")+n+Tt("M24 35l1 7M26 48l1 5","#fffce3bf",2.4)+ht("M16 21Q17 17 39 17Q62 17 64 21V26Q40 29 16 26Z",Lt)+(i==="plum"||i==="tea"?W1:"")}function j1(i){let e=i==="tofu",t=ht("M31 42Q13 43 15 34Q10 26 20 27Q22 20 27 30L36 39Z",tr,nr,1.6)+Tt("M20 31l12 9","#d2e785"),n=e?aa([[32,34],[48,34],[43,41],[26,41]],([s,r])=>en(s,r,11,5,Lt,"#df9b59",1.5))+aa([[24,30],[31,39],[51,39],[56,33]],([s,r])=>en(s,r,3,2.4,"#913e36")):Tt("M43 38L70 11M48 39L75 19",Ci,4)+Tt("M43 38L70 11M48 39L75 19","#ffc276",1.75)+(i==="noodle"?Tt("M19 39Q20 27 42 33T57 27M21 42Q30 28 47 38Q60 44 62 33M28 44Q31 37 47 42M31 28Q37 23 49 30",ws,3.1)+Tt("M45 33Q51 30 58 21L63 19Q55 25 58 38M37 35Q44 27 44 43","#ffdc77",2.5)+jn("M30 27l8 -2 2 4 -9 1zM47 38l6 -2 1 5 -5 1z",Ss):en(46,33,10,9,Lt,Ci,1.6)+en(46,33,5,5,ws)+en(30,35,7,7,"#e4b182",Ci,1.6)+ht("M47 43Q55 36 56 30Q65 37 47 43",Ss,Ci,1.4))+t;return ht("M26 59V66Q40 71 54 66V59Z",Lt)+ht("M9 36Q12 64 40 65Q68 64 71 36Z",e?"#8fcaba":nr)+Tt("M19 49Q24 57 33 58",Lt,2.5)+Tt("M52 59L58 54","#f6bf5c",2.5)+en(40,36,31,13,Lt,Ci)+en(40,37,28,10,e?"#cb8141":i==="noodle"?"#9f4927":"#d94428")+n+Tt("M15 43Q39 54 65 43",Lt,2.7)+(e?ht("M45 33L65 13Q71 10 70 17L50 35Z",Lt):"")}var Mo={pie:()=>ht("M9 35V45C9 68 68 69 71 44V34Z",Am)+en(40,35,31,20,"#ffca5a",Ci)+en(40,35,26,15,"#f69938")+Tt("M19 33Q28 21 44 23M24 43Q44 55 61 35M47 30Q30 26 31 37Q38 42 46 36","#ffdc78",3.1)+Rm+ht("M20 51Q42 57 63 47L61 54Q42 65 22 57Z","#814129")+Tt("M29 56l3 1M43 56h2M54 54l3 -2",tr,2.7),rice:()=>ht("M10 50L25 25Q37 5 52 19L70 44Q77 59 57 63L26 66Q6 67 10 50Z",Lt)+jn("M48 17L69 45Q76 59 55 62L19 64Q9 63 10 55Q57 63 58 46Z","#e6c999")+ht("M29 40L51 39L53 64L29 66Z","#285451")+Tt("M33 44v10M46 48l1 12","#558473",2.2)+en(40,27,6,5,Ss)+Tt("M19 49l2 -2M28 33l2 1M54 34l1 2M58 47h1M33 23l2 -2","#cf995c",2.5),burger:()=>ht("M12 48L68 47Q75 65 47 66H33Q7 65 12 48Z",Am)+ht("M13 40Q36 36 67 40C84 57 54 55 40 56C21 55 0 58 13 40Z","#914328")+ht("M9 41L38 51L47 45L67 47L69 38Z",ws)+ht("M12 30Q-1 43 14 42Q20 38 25 43Q35 48 40 40Q44 37 53 42Q65 40 70 42Q77 40 67 30Z",tr)+ht("M15 30Q22 40 52 38Q68 38 67 28Z",Ss)+ht("M10 31C12 6 62 3 69 30Q72 36 64 36Q32 32 15 36Q8 36 10 31Z","#ef9b41")+Tt("M17 26Q24 16 37 16","#ffce70",3)+'<g transform="translate(0 -5)">'+Rm+"</g>",cutlet:()=>ht("M14 43Q5 38 12 30Q9 24 18 20Q16 12 27 14Q35 6 42 13Q49 8 53 16Q68 14 66 25Q74 28 69 38L60 52L17 50Z","#ed9031")+Em+Tt("M16 35l4 3M30 33l4 -3M43 20l2 2M55 39l5 -5","#ab5027",3)+ht("M10 39Q39 50 69 39L60 62L21 69Z",Lt)+jn("M14 43L33 49L59 43L24 67L22 68Z",nr)+Tt("M49 56l9 -5M52 60l5 -3",Ss,2.3),leg:()=>ht("M46 44L59 56Q66 53 70 59Q72 65 65 65Q66 72 59 71Q53 71 54 62L40 49Z",Lt)+ht("M13 45Q4 38 11 29Q7 17 20 16Q27 6 37 13Q48 10 50 25L55 41Q60 50 49 55Q45 59 35 54L20 51Q13 52 13 45Z","#ed9032")+jn("M12 39Q38 55 50 29L54 44Q56 52 44 55L21 50Q13 51 12 39","#c05928")+Em+Tt("M24 21l6 -3M14 34l2 -3M37 31l3 -3M36 45l1 2",ws,3.5),fries:()=>aa([[-31,16],[-14,10],[0,14],[15,9],[32,20]],([i,e])=>`<g transform="rotate(${i} 40 54)">`+ht("M36 50V"+e+"l8 -1V50Z",ws)+Tt("M39 "+(e+3)+"v12",Lt)+"</g>")+ht("M13 32Q40 47 67 32L59 65Q38 70 21 65Z",Ss)+jn("M54 39L64 36L57 64L50 65Z","#ad372d")+Tt("M20 40l4 17",Lt,1.8)+jn("M40 43l3 6 7 1 -5 5 1 6 -6 -3 -6 3 1 -6 -5 -5 7 -1Z",ws),bread:()=>aa([0,1,2],i=>`<g transform="translate(${17*i} ${-i*3})">`+ht("M7 39L17 28Q26 18 34 25Q39 29 34 41L25 57C21 67 6 66 6 55Z","#ed9a41")+ht("M7 44Q16 41 24 47V58C21 67 6 66 6 55Z",Lt)+Tt("M12 38L23 27M24 38l6 -6","#ffdb81",3)+"</g>"),cake:()=>ht("M9 39L56 23L70 31V60L11 65Z","#fcad67")+jn("M11 49L69 43V51L11 57Z",Lt)+Tt("M12 53L68 47","#ea6554",3)+ht("M9 39L53 21Q70 23 70 32V41Q64 45 61 39Q58 50 53 41L14 46Q9 46 9 39Z",Lt)+ht("M40 27C36 11 61 8 58 22Q55 33 46 34Z",Ss)+jn("M42 20L37 14L46 15L49 9L53 15L61 12L56 19Z",tr)+Tt("M46 25h.4M51 22h.4M51 28h.4",Lt,2.25),octopus:()=>ht("M6 43L60 24L74 41L67 58L24 67L10 58Z","#df944c")+aa([[24,34],[42,29],[58,34],[29,47],[49,44]],([i,e])=>en(i,e,11,10,"#bc5528",Ci)+`<g transform="translate(${i} ${e})">`+Tt("M-8 -1L-2 -6L-3 2L7 -3",Lt,2.5)+Tt("M2 -7l2 2M2 5l3 -1",tr,2.3)+"</g>")+ht("M7 45L25 58L73 43L67 58L24 67L10 58Z","#ffde9b"),parcel:()=>Tt("M30 23C27 2 52 1 50 22",Ci,4)+ht("M17 19L60 17L67 62L54 69L12 64Z","#eeb76b")+ht("M55 24L60 17L67 62L54 69Z","#c88142")+ht("M17 19L60 17L55 27L16 29Z",Lt)+en(34,46,11,11,nr)+Tt("M28 46l4 4 8 -9",Lt,2.4)};for(let i of["tea","milk","corn","plum"])Mo[i]=()=>X1(i);for(let i of["soup","tofu","noodle"])Mo[i]=()=>j1(i);function Fl(i){let e=Object.hasOwn(Mo,i)?Mo[i]:Mo.parcel;return'<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><g stroke-linejoin="round" stroke-linecap="round">'+en(40,66,28,5,"#82472b22")+e()+"</g></svg>"}var Ul=["\u4E94\u6708\u82B1\u5E7F\u573A","\u4E2D\u5FC3\u56FE\u4E66\u9986","\u4E2D\u8F74\u6797\u836B\u9053","\u664F\u6E56\u6808\u9053","\u5510\u6556\u5E86\u697C"],Pm=["\u5317\u95E8\u5DE6\u4FA7","\u5317\u95E8\u5DE6\u4FA7","\u5317\u95E8\u53F3\u4FA7","\u5317\u95E8\u53F3\u4FA7","\u5DE6\u8F6C\u89D2","\u53F3\u8F6C\u89D2","\u4E1C\u4FA7 1 \u53F7\u95E8","\u897F\u4FA7 6 \u53F7\u95E8","\u897F\u4FA7 6 \u53F7\u95E8"],K1=["\u997C\u6CBF\u513F\u8106\uFF0C\u62FF\u7A33\u4E86\u3002\u4ECA\u5929\u7684\u98CE\u4E5F\u60F3\u5206\u4E00\u53E3\u3002","\u94C1\u677F\u521A\u70ED\u3002\u7389\u7C73\u6C41\u559D\u5B8C\uFF0C\u65E9\u516B\u4E5F\u7B97\u5403\u4E86\u7C97\u7CAE\u3002","\u8981\u5207\u5F00\u5417\uFF1F\u65B9\u4FBF\u5BA4\u53CB\u8BF4\u300C\u6211\u5C31\u5C1D\u4E00\u5757\u300D\u3002","\u521A\u51FA\u9505\u3002\u5148\u522B\u54AC\uFF0C\u70EB\u5634\u4E0D\u7B97\u5DE5\u4F24\u3002","\u5976\u6392\u6309\u5757\u5356\uFF0C\u9999\u5473\u6309\u6574\u6761\u8857\u7B97\u3002","\u4E00\u53E3\u4E00\u4E2A\u662F\u7406\u60F3\uFF0C\u5439\u4E09\u5206\u949F\u662F\u73B0\u5B9E\u3002","\u85AF\u6761\u5728\u888B\u5E95\u3002\u522B\u6025\u7740\u628A\u888B\u5B50\u6254\u4E86\u3002","\u53BB\u51B0\u8FD8\u662F\u5C11\u51B0\uFF1F\u957F\u6625\u7684\u51AC\u5929\u53EF\u4EE5\u66FF\u4F60\u52A0\u3002","\u62FF\u4E2A\u7897\u5427\uFF0C\u5939\u7684\u65F6\u5019\u8BB0\u5F97\u7ED9\u9762\u7559\u70B9\u5730\u65B9\u3002"],Y1=["\u6551\u547D\uFF0C\u8E72\u55B7\u6CC9\u8E72\u5230\u5FD8\u4E86\u5403\u996D\u3002\u4E0B\u56DE\u7ED9\u4F60\u7559\u4E2A\u673A\u4F4D\uFF01","\u4E66\u7B7E\u5939\u5728\u7B2C\u516B\u9875\uFF0C\u6211\u5DF2\u7ECF\u997F\u5230\u628A\u5B83\u770B\u6210\u7B2C\u516B\u9053\u83DC\u3002","\u8C22\u5566\uFF01\u6211\u53BB\u627E\u8F86\u80FD\u9A91\u7684\u8F66\uFF0C\u8FD9\u8D9F\u7B97\u4F60\u8D62\u3002","\u5929\u9E45\u76EF\u7740\u5462\u3002\u6211\u53BB\u957F\u6905\u90A3\u513F\u5403\uFF0C\u4FDD\u8BC1\u4E0D\u7ED9\u5B83\u4EEC\u5206\u3002","\u591A\u8C22\uFF01\u6211\u521A\u6307\u4E86\u4E09\u8D9F\u8DEF\uFF0C\u7EC8\u4E8E\u8F6E\u5230\u6709\u4EBA\u6765\u627E\u6211\u4E86\u3002"],So=i=>document.getElementById(i),Ol=i=>'<span class="dish">'+Fl(ni[i][2])+"</span>",Im='<i class="sunCoin" aria-hidden="true">\u2726</i>',J1=i=>'<span class="walletTotal">'+Im+" "+i.coins+" \u6674\u65E5\u5E01</span>",Z1=`<svg class="print" viewBox="0 0 344 100" aria-hidden="true" fill="none" stroke="none">
<rect width="344" height="100" fill="#b5d8d5"/><circle cx="272" cy="32" r="23" fill="#ffde8b"/>
<path fill="#e5c29b" d="M0 42h51V29h13v13h28v28H0zm261-9h43v11h40v24h-83z"/>
<path stroke="#937d6d" stroke-width="11" stroke-dasharray="3 5" d="M0 55h88m183-3h82"/>
<path fill="#467870" d="M0 36q23-23 44 8t37 3q20-22 44 14h94q11-24 31-15t30 6q19-23 34-11t30-6v56H0z"/>
<path fill="#eecda1" d="M0 69h344v31H0z"/><ellipse cx="172" cy="72" rx="101" ry="11" fill="#629d9e"/>
<path stroke="#fffee0" stroke-width="2" d="M171 63V14m-4 49Q138-19 102 66m75-3Q207-19 241 66M169 65Q151 5 121 69m56-4Q193 5 223 69"/>
<path fill="#d2e7db" d="M146 37h52l-9 8h-10v13h38l-12 8h-67l-12-8h38V45h-10z"/>
${["#c6714c","#e7ac3d","#f7eed6","#ba5e40","#508984"].map((i,e)=>'<g transform="translate('+(118+e*27)+" "+[63,56,58,59,63][e]+')"><path d="M-6 20l-2 19h5l3-15 4 15h5L6 20Z" fill="#253c44"/><path d="M-9 26V8q9-8 18 0v18Z" fill="'+i+'"/><circle r="7" fill="#eeb582"/><path d="M-7 1q-2-11 7-9t7 9l-4-4Z" fill="#253c44"/></g>').join("")}
</svg>`;function Lm({l:i,people:e,panel:t,html:n,button:s,close:r,status:a,persist:o,toast:c,chime:l,goShop:h,goNpc:d,startPhoto:f,inSouth:p}){let x=!0,w="",m=()=>i.story!=="idle"&&i.story!=="done",u=()=>i.parcel!==-1&&(i.track==="job"||!m()),b=J=>e[J].name,_=J=>Ul[J]+" \xB7 "+b(J),v=()=>u()?is(i).npc:ys[i.story].npc;function M(){return!u()&&i.story==="meal"&&!Ms(i)?ts[0]:e[v()]}function T(){let J=i.story==="done"&&i.ending===1&&w;n('<div class="yearbook'+(J?" spread":"")+'">'+Z1+(J?'<img src="'+w+'" alt="\u4F60\u62CD\u7684\u6797\u590F">':"")+"</div>")}function g(){So("balance").textContent=i.coins,So("wallet").setAttribute("aria-label","\u80CC\u5305\u4E0E\u6545\u4E8B\uFF0C"+i.coins+" \u6674\u65E5\u5E01\uFF0C\u5FEB\u6377\u952E B"),So("boost").hidden=!i.energy,So("boost").textContent="\u2191 "+i.energy+"s",So("wallet").classList.toggle("carrying",i.parcel>=0)}function y(){g();let J=is(i);if(u())return["\u987A\u8DEF\u5E26\u996D\u3000+"+J.pay+" \u5E01",_(J.npc)];if(m())return["\u7B2C\u516D\u4E2A\u4EBA\u3000"+ys[i.story].step+" / 4",i.story==="meal"&&!Ms(i)?"\u65E5\u65B0\u697C\u4E70\u4E00\u4EFD\u9910\u70B9":ys[i.story].goal]}function A(J=!0){x=o(),a(),J&&l()}function S(J){n('<small class="hint">'+(x?J:"\u672C\u673A\u5B58\u50A8\u4E0D\u53EF\u7528\uFF0C\u79BB\u5F00\u9875\u9762\u4F1A\u4E22\u5931\u672C\u6B21\u8FDB\u5EA6\u3002")+"</small>")}function C(J,te="\u65E5\u65B0\u697C\u3000/\u3000\u6821\u56ED\u751F\u6D3B",he=""){t("life",te,J,"","life "+he),n(J1(i))}function P(J){let te=n('<div class="lifeTabs" role="group" aria-label="\u6821\u56ED\u751F\u6D3B"></div>');for(let[he,ae]of[["\u80CC\u5305",B],["\u6545\u4E8B",Y],["\u901B\u5E97",z]])s(he,()=>ae(),!1,te).setAttribute("aria-pressed",String(J===he))}function L(J,te,he=!1,ae=""){let ue=s(J,()=>{ue.isConnected&&te()},he);return ae&&(ue.id=ae),ue}function I(J,te,he,ae){let ue=n('<div class="lifePair"></div>');return s(J,()=>te(),!1,ue),s(he,()=>ae(),!0,ue)}function z(){C("\u65E5\u65B0\u5BFB\u5473","\u524D\u536B\u5357\u533A\u3000/\u3000\u4E00\u697C\u5546\u94FA"),P("\u901B\u5E97"),n('<div class="ledger"><b>\u5C1D\u9C9C\u5370\u7AE0\u3000'+Fu(i)+" / 9</b><small>"+(i.stamps===511?"\u5DF2\u9886\u9F50\u5E97\u5956\u52B1":"\u6BCF\u5E97\u6D88\u8D39\u4E00\u6B21\uFF0C\u96C6\u9F50\u518D\u5F97 20 \u5E01")+"</small></div>");let J=n('<div class="shopList"></div>');for(let te of[4,0,1,2,3,5,6,7,8]){let he=ts[te],ae=s(Ol(te*2)+"<span>"+he.name+"<small>"+Pm[te]+(i.stamps&1<<te?" \xB7 \u5DF2\u76D6\u7AE0":"")+"</small></span>",()=>h(he),!1,J);ae.dataset.shop=te}S("\u9009\u4E00\u5BB6\u5C31\u80FD\u4F20\u9001\u5230\u67DC\u53F0\u3002\u5E97\u91CC\u7684\u5E26\u996D\u59D4\u6258\u514D\u57AB\u4ED8\uFF0C\u9001\u5230\u540C\u5B66\u624B\u91CC\u5C31\u6709\u62A5\u916C\u3002")}function k(){let J=is(i);J&&(n('<div class="receipt parcel">'+Fl("parcel")+"<div><b>\u7ED9"+b(J.npc)+"\u7684"+ni[J.item][0]+"</b><small>"+Ul[J.npc]+"\u3000\xB7\u3000\u62A5\u916C "+J.pay+" \u5E01</small></div></div>"),n('<div class="footsteps"><b>\u6B65\u884C\u52A0\u5956\u3000'+Math.floor(i.walked)+' / 120 \u7C73</b><progress max="120" value="'+i.walked+'"></progress><small>'+(i.walked>=120?"\u62A5\u916C\u5DF2\u542B\u6B65\u884C\u5956\u52B1 4 \u5E01\u3002":"\u6B65\u884C\u6216\u8DD1\u6B65\u6EE1 120 \u7C73\u989D\u5916\u5F97 4 \u5E01\uFF0C\u4F20\u9001\u4E0D\u8BA1\u91CC\u7A0B\u3002")+"</small></div>"),I("\u6CBF\u8DEF\u8D70\u8D70",()=>{i.track="job",A(!1),r(),c(p()?"\u7BAD\u5934\u6307\u5411\u76EE\u7684\u5730\uFF0C\u9047\u5230\u697C\u8BB0\u5F97\u7ED5\u884C\u3002":"\u5207\u6362\u56DE\u524D\u536B\u5357\u533A\uFF0C\u624B\u8BB0\u4F1A\u663E\u793A\u65B9\u5411\u3002")},"\u4F20\u9001\u5230"+b(J.npc)+"\u8EAB\u8FB9",()=>{i.track="job",A(!1),d(J.npc)}).id="findCustomer",L("\u9000\u56DE\u8FD9\u4EFD\u59D4\u6258",()=>{C("\u9000\u56DE\u9910\u70B9\uFF1F","\u987A\u8DEF\u5E26\u996D\u3000/\u3000"+ts[J.shop].name),n("<p>\u5E97\u91CC\u4F1A\u627E\u4E0B\u4E00\u4F4D\u540C\u5B66\u63A5\u624B\u3002\u4E0D\u4F1A\u6263\u94B1\uFF0C\u4E5F\u4E0D\u4F1A\u52A8\u4F60\u7684\u80CC\u5305\u3002</p>"),I("\u7EE7\u7EED\u9001",B,"\u786E\u8BA4\u9000\u56DE",()=>{i.parcel=-1,i.walked=0,i.track="story",A(!1),B("\u59D4\u6258\u5DF2\u9000\u56DE\u3002")})}))}function B(J=""){C("\u6211\u7684\u80CC\u5305","\u6674\u65E5\u624B\u8BB0\u3000/\u3000\u5DF2\u9001 "+i.runs+" \u5355"),P("\u80CC\u5305"),J&&n('<p class="successMsg" role="status">'+J+"</p>"),k(),n('<div class="ledger"><b>\u968F\u8EAB\u9910\u70B9\u3000'+Ms(i)+" \u4EFD</b><small>"+(i.energy?"\u52A0\u901F\u8FD8\u5269 "+i.energy+" \u79D2":"\u5403\u4E00\u4EFD\uFF0C\u8DD1\u6B65\u5FEB 18%")+"</small></div>"),Ms(i)||n('<div class="emptyBag">'+Fl("parcel")+"<span>\u888B\u5B50\u91CC\u53EA\u6709\u7A7A\u6C14\u3002<small>\u53BB\u65E5\u65B0\u697C\u4E70\u70B9\u5403\u7684\uFF0C\u6216\u5E2E\u540C\u5B66\u5E26\u996D\u8D5A\u5E01\u3002</small></span></div>");for(let te=0;te<ni.length;te++)if(i.bag[te]){let he=L(Ol(te)+"<div>"+ni[te][0]+" \xD7 "+i.bag[te]+"</div><strong>"+(i.energy>=180?"\u5403\u9971\u4E86":"\u5403\u4E00\u4EFD")+"</strong>",()=>Q(te,B));he.className="foodRow",he.disabled=i.energy>=180}L("\u53BB\u65E5\u65B0\u697C\u901B\u5E97",z,!Ms(i)&&i.parcel<0),S("\u52A0\u901F\u53EA\u5728\u8DD1\u52A8\u65F6\u6D88\u8017\uFF0C\u6BCF\u4EFD\u589E\u52A0 90 \u79D2\uFF0C\u6700\u591A 180 \u79D2\u3002\u6674\u65E5\u5E01\u4EC5\u7528\u4E8E\u6E38\u620F\uFF0C\u8FDB\u5EA6\u4FDD\u5B58\u5728\u672C\u673A\u3002")}function Q(J,te){Mm(i,J)&&(A(),te("\u5403\u6389\u4E86"+ni[J][0]+"\u3002\u8DD1\u901F +18%\uFF0C\u8FD8\u53EF\u8DD1 "+i.energy+" \u79D2\u3002"))}function q(J){let te=J.index;C(J.name,"\u65E5\u65B0\u697C\u3000/\u3000"+Pm[te],"counter"),n('<p class="greeting">'+K1[te]+'</p><div class="ledger"><b>\u4ECA\u65E5\u83DC\u5355</b><small>'+(i.stamps&1<<te?"\u672C\u5E97\u5DF2\u76D6\u7AE0 \u2713":"\u9996\u5355\u53EF\u76D6\u7AE0")+"</small></div>");for(let ae of[2*te,2*te+1]){let[ue,Ge]=ni[ae],Re=Ge>i.coins,Ie=i.bag[ae]>=99,Oe=L(Ol(ae)+"<div>"+ue+"<small>"+(Ie?"\u80CC\u5305\u91CC\u5DF2\u6709 99 \u4EFD":Re?"\u8FD8\u5DEE "+(Ge-i.coins)+" \u5E01":"\u8D2D\u4E70\u4E00\u4EFD")+"</small></div><strong>"+Im+" "+Ge+"</strong>",()=>{let Ne=ym(i,ae);Ne&&(A(),C("\u53D6\u9910\u6210\u529F",J.name+"\u3000/\u3000\u5C0F\u7968","counter"),n('<div class="receipt">'+Ol(ae)+"<div><b>"+ue+" \xD7 1</b><small>\u5DF2\u653E\u5165\u80CC\u5305\u3000\u2212"+Ge+" \u5E01</small></div></div>"),Ne.fresh&&n('<p class="successMsg">\u65B0\u5370\u7AE0\u3000'+J.name+"\u3000"+Fu(i)+" / 9"+(Ne.bonus?"\u3000\u96C6\u9F50\u5956\u52B1 +20 \u5E01":"")+"</p>"),i.story==="meal"&&L("\u5E26\u7ED9\u9648\u5C7F\uFF0C\u7EE7\u7EED\u6545\u4E8B",()=>d(1),!0),i.energy<180&&L("\u73B0\u5728\u5403\u3000\xB7\u3000\u8DD1\u6B65\u52A0\u901F 90 \u79D2",()=>Q(ae,xt=>{r(),c(xt)}),i.story!=="meal","eatNow"),I("\u7EE7\u7EED\u70B9\u5355",()=>q(J),"\u6253\u5305\u5E26\u8D70",r),i.story==="idle"&&L("\u770B\u770B\u5C0F\u7968\u91CC\u5939\u7684\u76F8\u7247",()=>Y(J)),S("\u5728\u80CC\u5305\u91CC\u4E5F\u53EF\u4EE5\u968F\u65F6\u4EAB\u7528\u3002"))});Oe.className="foodRow",Oe.dataset.buy=ae,Oe.disabled=Re||Ie}n('<div class="ledger"><b>\u67DC\u53F0\u7559\u8A00</b><small>\u59D4\u6258\u4E0D\u7528\u57AB\u94B1</small></div>');let he=is(i,te);i.parcel<0?L("<div>\u5E2E"+b(he.npc)+"\u5E26\u996D\u3000+"+he.pay+" \u5E01<small>"+ni[he.item][0]+" \xB7 \u9001\u5230"+Ul[he.npc]+"</small></div>",()=>{wm(i,te)&&(A(),B("\u5DF2\u63A5\u5355\u3002\u9910\u70B9\u7531\u5E97\u5BB6\u5907\u597D\uFF0C\u968F\u65F6\u53EF\u4EE5\u9001\u3002"))},!1,"takeOrder"):L("\u67E5\u770B\u6B63\u5728\u9001\u7684\u9910\u70B9",()=>B()),L(i.story==="idle"?"\u62FE\u5230\u4E00\u5F20\u6BD5\u4E1A\u7167\u3000\xB7\u3000\u5F00\u542F\u6545\u4E8B":"\u7B2C\u516D\u4E2A\u4EBA\u3000\xB7\u3000"+ys[i.story].goal,()=>Y(J),!0,"counterStory"),I("\u6211\u7684\u80CC\u5305",B,"\u53BB\u522B\u5BB6\u770B\u770B",z),S("\u83DC\u5355\u548C\u4EF7\u683C\u4E3A\u6E38\u620F\u8BBE\u5B9A\uFF0C\u4EC5\u4F7F\u7528\u6674\u65E5\u5E01\u3002")}function O(J,te){let he=Uu(i,J,te);if(he){if(A(),i.story==="done")return oe(he.reward);Y()}}function Y(J){let te=i.story,he=ys[te];if(C("\u7B2C\u516D\u4E2A\u4EBA","\u6821\u56ED\u6545\u4E8B\u3000/\u3000"+he.step+" / 4","story"),P("\u6545\u4E8B"),(te==="idle"||te==="done")&&T(),n("<p>"+(te==="idle"&&J?.k==="shop"?"\u8001\u677F\u9012\u6765\u4E00\u5F20\u7167\u7247\u3002\u201C\u538B\u5728\u5C0F\u7968\u5E95\u4E0B\u7684\u3002\u4E0A\u9762\u5199\u7740\u516D\u4E2A\u4EBA\u7684\u6BD5\u4E1A\u7167\uFF0C\u4F60\u5E2E\u6211\u6570\u6570\uFF0C\u600E\u4E48\u53EA\u6709\u4E94\u4E2A\uFF1F\u201D":he.text)+"</p>"),te==="idle"?J?.k==="shop"?L("\u6536\u597D\u7167\u7247\uFF0C\u53BB\u627E\u5931\u4E3B",()=>O("counter"),!0,"acceptStory"):L("\u53BB\u65E5\u65B0\u697C\u627E\u7167\u7247",z,!0):te==="done"?(L("\u7FFB\u770B\u8FD9\u6B21\u7684\u7ED3\u5C40",()=>oe(null),!0),L("\u91CD\u8BFB\u6545\u4E8B\u3000\xB7\u3000\u4FDD\u7559\u6536\u85CF",()=>O("replay"))):(n('<div class="ledger"><b>\u4E0B\u4E00\u6B65</b><small>'+Ul[he.npc]+"</small></div>"),te==="meal"&&!Ms(i)?L("\u5230\u65E5\u65B0\u697C\u51C6\u5907\u4E00\u4EFD\u9910\u70B9",z,!0):L(he.goal,()=>{i.track="story",A(!1),d(he.npc)},!0,"storyGo"),te==="shoot"&&L("\u5C31\u5728\u8FD9\u91CC\u6253\u5F00\u76F8\u673A",f),u()&&L("\u4F18\u5148\u8FFD\u8E2A\u6545\u4E8B",()=>{i.track="story",A(!1),r()})),i.unlocked){n('<div class="ledger"><b>\u660E\u4FE1\u7247\u843D\u6B3E</b><small>\u62CD\u7167\u65F6\u81EA\u52A8\u5370\u4E0A</small></div>');let ae=n('<div class="lifeTabs"></div>');for(let[ue,Ge]of["\u539F\u7248",...yo.map(Re=>Re.title)].entries())(!ue||i.unlocked&1<<ue-1)&&s(Ge,()=>{i.frame=ue,A(!1),Y(J)},!1,ae).setAttribute("aria-pressed",String(ue===i.frame))}S("\u4E24\u4E2A\u7ED3\u5C40\u5404\u6709\u4E00\u6B3E\u7EAA\u5FF5\u843D\u6B3E\uFF0C\u9996\u6B21\u8FBE\u6210\u5404\u5F97 15 \u5E01\u3002\u6CA1\u6709\u5012\u8BA1\u65F6\uFF0C\u968F\u65F6\u53EF\u4EE5\u5148\u53BB\u901B\u901B\u3002")}function oe(J){let te=yo[i.ending-1];C(te.title,"\u7B2C\u516D\u4E2A\u4EBA\u3000/\u3000\u7ED3\u5C40 "+i.ending,"story"),T(),n("<p>"+te.note+"</p>"),J!==null&&n('<p class="successMsg">'+(J?"\u65B0\u7ED3\u5C40\u3000+"+J+" \u5E01\u3000\xB7\u3000":"")+"\u5DF2\u542F\u7528\u300C"+te.title+"\u300D\u843D\u6B3E</p>"),L("\u62CD\u4E00\u5F20\u7EAA\u5FF5\u660E\u4FE1\u7247",f,!0),L("\u67E5\u770B\u6545\u4E8B\u4E0E\u6536\u85CF",()=>Y()),L("\u7EE7\u7EED\u6563\u6B65",r)}function fe(J){let te=e.indexOf(J);te<0||(is(i)?.npc===te&&L("\u9001\u5230\u5566\u3000\xB7\u3000\u4EA4\u4ED8"+ni[is(i).item][0],()=>{let he=Tm(i,te);he&&(A(),C("\u6536\u5230 "+he+" \u6674\u65E5\u5E01",J.name+"\u3000/\u3000\u987A\u8DEF\u5E26\u996D"),n("<p>"+Y1[te]+"</p>"),L("\u7EE7\u7EED\u6563\u6B65",r,!0),L("\u518D\u63A5\u4E00\u5355",z),m()&&L("\u7EE7\u7EED\u6821\u56ED\u6545\u4E8B",()=>Y()))},!0,"deliverMeal"),ys[i.story].npc===te&&(i.story==="fountain"?L("\u62FF\u51FA\u7167\u7247\uFF0C\u95EE\u95EE\u7B2C\u516D\u4E2A\u4EBA",()=>{t("life","\u6797\u590F\u3000/\u3000\u6444\u5F71\u793E","\u5FEB\u95E8\u662F\u8C01\u6309\u7684\uFF1F","\u201C\u6211\u5440\uFF01\u62CD\u5B8C\u8FD9\u5F20\uFF0C\u4E09\u811A\u67B6\u521A\u597D\u5230\u8D27\u3002\u660E\u5929\u5927\u5BB6\u5C31\u5404\u5954\u4E1C\u897F\u4E86\uFF0C\u7F3A\u7684\u8FD9\u4E2A\u4F4D\u7F6E\uFF0C\u4F60\u8BF4\u600E\u4E48\u8865\uFF1F\u201D","talk"),L("\u6362\u6211\u6765\u62CD\uFF0C\u4F60\u7AD9\u5230\u55B7\u6CC9\u524D\u3002",()=>O("pose"),!0,"choosePose"),L("\u7559\u4E00\u9875\u7A7A\u767D\uFF0C\u5199\u5199\u955C\u5934\u5916\u7684\u4F60\u3002",()=>O("note"),!1,"chooseNote")},!0,"askPhoto"):i.story==="shoot"?L("\u6797\u590F\uFF0C\u770B\u955C\u5934\uFF01",f,!0):i.story==="lake"?L("\u4EA4\u7ED9\u5C0F\u6EE1\uFF0C\u8865\u9F50\u6BD5\u4E1A\u76F8\u518C",()=>O("album"),!0,"handPhoto"):i.story==="meal"?L("\u8BF7\u9648\u5C7F\u5728\u7EB8\u888B\u4E0A\u7559\u4E2A\u8A00",()=>{C("\u4E00\u8D77\u5403\u70B9\u4EC0\u4E48\uFF1F","\u9648\u5C7F\u3000/\u3000\u8BFB\u4E66\u4F1A"),n("<p>\u201C\u4F60\u5E26\u4E86\u5403\u7684\uFF1F\u884C\uFF0C\u7B14\u6211\u6709\u3002\u8BA9\u6211\u60F3\u60F3\uFF0C\u6797\u590F\u6BCF\u6B21\u62CD\u7167\u90FD\u4F1A\u8BF4\u54EA\u53E5\u8BDD\u6765\u7740\u2026\u2026\u201D</p>"),i.bag.forEach((he,ae)=>{he&&(L("\u9001\u51FA\u4E00\u4EFD"+ni[ae][0],()=>O("share",ae),!0).dataset.share=ae)}),Ms(i)||L("\u53BB\u65E5\u65B0\u697C\u4E70\u4E00\u4EFD\u9910\u70B9",z,!0)},!0,"shareMeal"):i.story==="letter"&&L("\u628A\u7EB8\u888B\u9012\u7ED9\u6797\u590F",()=>O("read"),!0,"giveLetter")))}function Z(J,te){i.story==="shoot"&&(J?(w=te,Uu(i,"portrait"),A(),L("\u5DF2\u62CD\u5230\u6797\u590F\u3000\xB7\u3000\u53BB\u664F\u6E56\u627E\u5C0F\u6EE1",()=>d(3),!0,"toLake")):L("\u6797\u590F\u8FD8\u6CA1\u5165\u955C\u3000\xB7\u3000\u56DE\u5230\u5979\u9762\u524D",()=>d(0)))}return{shop:q,bag:B,directory:z,story:Y,refresh:g,hud:y,active:m,trackingJob:u,talkOptions:fe,photoResult:Z,waypoint:M}}function Dm(){let i,e,t,n,s,r=-100,a=-1,o=!1;function c(){i=new AudioContext,e=i.createGain(),e.gain.value=.32,e.connect(i.destination),t=i.createBuffer(1,3*i.sampleRate,i.sampleRate);let f=t.getChannelData(0);for(let x=0;x<f.length;x++)f[x]=2*Math.random()-1;function p(x,w){let m=i.createBufferSource(),u=i.createBiquadFilter(),b=i.createGain();return m.buffer=t,m.loop=!0,u.type="lowpass",u.frequency.value=x,b.gain.value=w,m.connect(u).connect(b).connect(e),m.start(),b}n=p(520,.08),s=p(4800,.02)}function l(f,p=0,x=.22,w=.53,m=f){if(!o)return;let u=i.createOscillator(),b=i.createGain(),_=i.currentTime+p;u.type="sine",u.frequency.setValueAtTime(f,_),u.frequency.exponentialRampToValueAtTime(m,_+w),b.gain.setValueAtTime(1e-4,_),b.gain.exponentialRampToValueAtTime(x,_+.016),b.gain.exponentialRampToValueAtTime(1e-4,_+w),u.connect(b).connect(e),u.start(_),u.stop(_+w+.01)}function h(f){if(!f){o=!1,i&&i.suspend();return}i||c(),e.gain.setTargetAtTime(.46*f/100,i.currentTime,.025),o||(o=!0,i.resume())}function d(f,p,x){if(o&&(n.gain.value=.064+.012*Math.sin(f*.45),s.gain.value=.15*Math.max(0,1-p/35)**2,f-a>11&&(a=f+Math.random()*3,l(2050,0,.044,.15,3100),l(2550,.16,.03,.18,1840),l(2450,.41,.027,.13,3020)),x>.1&&f-r>(x>3.6?.265:.415))){r=f;let w=i.createBufferSource(),m=i.createBiquadFilter(),u=i.createGain();w.buffer=t,m.type="lowpass",m.frequency.value=520+180*Math.random(),u.gain.value=.46,u.gain.exponentialRampToValueAtTime(.001,i.currentTime+.16),w.connect(m).connect(u).connect(e),w.start(0,Math.random()*2,.17),l(126,0,.11,.11,50)}}return{update:d,volume:h,chime(){l(523),l(659,.085),l(784,.175)}}}var Ae=i=>document.getElementById(i),{sin:Gn,cos:Kn,hypot:Yt,PI:Ts,atan2:Pi}=Math,ir=(i,e)=>Yt(i.x-e.x,i.y-e.y),Q1={bag:'<path d="M5 8h14l2 13H3zM9 10V6a3 3 0 1 1 6 0v4"/>',shop:'<path d="M4 10v10h16V10M3 7l2-4h14l2 4v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V7zm6 13v-5h6v5M3 7h18"/>',horizon:'<path d="M2 15h20M5 18h14M9 21h6M12 2v2M4 6l2 2M20 6l-2 2M6 15a6 6 0 1 1 12 0"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',lock:'<circle cx="12" cy="12" r="7"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/>',book:'<path d="M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm13 14H6a2 2 0 0 0-2 2M9 3v8l3-2 3 2V3"/>',camera:'<path d="M3 6h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',map:'<path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zm7-3v17m6-14v17"/>',settings:'<path d="M3 6h3m5 0h10M3 12h10m5 0h3M3 18h3m5 0h10"/><circle cx="8.5" cy="6" r="2.4"/><circle cx="15.5" cy="12" r="2.4"/><circle cx="8.5" cy="18" r="2.4"/>',flag:'<path d="M5 22V3c6-4 8 4 15 0v11c-7 4-9-4-15 0"/>',x:'<path d="M5 5l14 14M5 19 19 5"/>',next:'<path d="M9 6l6 6-6 6"/>',talk:'<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-6 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M7 11h.3m4.5 0h.3m4.5 0h.3" stroke-width="2.8"/>',bench:'<path d="M4 5h16v6H4zM2 14h20v3H2zM6 11v3m12-3v3M5 17v4m14-4v4"/>',bin:'<path d="M5 7h14l-1 14H6zM3 4h18m-12 0V2h6v2m-5 7v6m4-6v6"/>'};function oa(i){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+Q1[i]+"</svg>"}var $1=[["\u6797\u590F","\u6444\u5F71\u793E",626.55,182.45,.135,7,"\u6211\u5728\u4E94\u6708\u82B1\u8E72\u4E86\u534A\u5C0F\u65F6\uFF0C\u60F3\u62CD\u55B7\u6CC9\u91CC\u7684\u5F69\u8679\u3002\u521A\u624D\u98CE\u4E00\u8F6C\uFF0C\u62CD\u6210\u6C34\u4E0B\u6444\u5F71\u4E86\u3002","\u7ED9\u6211\u63A8\u8350\u4E2A\u62CD\u7167\u5730\u70B9","\u4ECE\u5E7F\u573A\u5F80\u4E1C\u8D70\u5230\u664F\u6E56\uFF0C\u5728\u6808\u9053\u8FB9\u671D\u897F\u770B\u3002\u60F3\u8BD5\u8BD5\u7684\u8BDD\uFF0C\u6253\u5F00\u5730\u56FE\u5C31\u80FD\u8FC7\u53BB\u3002","\u4F60\u5728\u7B49\u4EC0\u4E48\uFF1F","\u7B49\u98CE\u5F80\u90A3\u8FB9\u5439\u3002\u4F60\u5148\u5750\u957F\u6905\u4E0A\uFF0C\u6211\u8FD9\u8FB9\u62E7\u4E00\u4E0B\u8896\u5B50\u3002"],["\u9648\u5C7F","\u8BFB\u4E66\u4F1A",556.16,105.1,.158,0,"\u5BA4\u53CB\u95EE\u6211\u5728\u54EA\u513F\u590D\u4E60\uFF0C\u4E2D\u5FC3\u8FD8\u662F\u9F0E\u65B0\uFF1F\u6211\u6CA1\u597D\u610F\u601D\u8BF4\u65E5\u65B0\u3002","\u5728\u65E5\u65B0\u590D\u4E60\u4EC0\u4E48\uFF1F","\u4E8C\u697C\u7684\u83DC\u5355\u3002\u95ED\u5377\u80FD\u80CC\u51FA\u4E00\u5927\u534A\uFF0C\u4E00\u5230\u996D\u70B9\uFF0C\u5168\u662F\u591A\u9009\u9898\u3002","\u9644\u8FD1\u54EA\u91CC\u5B89\u9759\uFF1F","\u6CBF\u7740\u6797\u836B\u9053\u5F80\u897F\u8D70\uFF0C\u6811\u4E0B\u7684\u6728\u6905\u5F88\u8212\u670D\u3002\u5750\u4E00\u4F1A\u513F\u5C31\u80FD\u542C\u89C1\u98CE\u58F0\u3002"],["\u9646\u9065","\u9A91\u884C\u961F",526,175.18,.135,4,"\u6211\u52A0\u5165\u9A91\u884C\u961F\u4EE5\u540E\uFF0C\u7ECF\u5E38\u6709\u4EBA\u95EE\u6211\uFF0C\u65C1\u8FB9\u8FD9\u4E00\u6392\u8F66\u5230\u5E95\u600E\u4E48\u9A91\u3002","\u6240\u4EE5\u8FD9\u8F66\u600E\u4E48\u9A91\uFF1F","\u8FD9\u6279\u8F66\u53EA\u5171\u4EAB\u89C2\u8D4F\u6743\u3002\u771F\u8D76\u65F6\u95F4\u5C31\u70B9\u5730\u56FE\u4F20\u9001\uFF0C\u6211\u8BD5\u8FC7\uFF0C\u6BD4\u8E6C\u8F66\u5FEB\u3002","\u5E2E\u6211\u627E\u4E2A\u5783\u573E\u6876","\u770B\u6B65\u9053\u4E24\u65C1\uFF0C\u6905\u5B50\u8FB9\u4E0A\u6709\u4E24\u683C\u5206\u7C7B\u7BB1\u3002\u7A7A\u996E\u6599\u74F6\u53EF\u4EE5\u6295\u5230\u53EF\u56DE\u6536\u7269\u90A3\u4E00\u683C\u3002"],["\u5C0F\u6EE1","\u89C2\u9E1F\u5C0F\u7EC4",872,250.18,.25,1,"\u6211\u6765\u664F\u6E56\u8E72\u5929\u9E45\u3002\u81EA\u4ECE\u4E0A\u4E86\u6821\u5FBD\uFF0C\u5B83\u7684\u6863\u671F\u5C31\u5F88\u96BE\u7EA6\u4E86\u3002","\u6709\u4EC0\u4E48\u89C2\u5BDF\u8BC0\u7A8D\uFF1F","\u5148\u770B\u6C34\u9762\u7684\u5012\u5F71\u3002\u6D9F\u6F2A\u5F80\u54EA\u91CC\u6563\u5F00\uFF0C\u9E1F\u5927\u6982\u5C31\u4ECE\u54EA\u513F\u98DE\u8D70\u4E86\u3002","\u4E0A\u56DE\u89C1\u5230\u5B83\u4E86\u5417\uFF1F","\u89C1\u5230\u4E86\u3002\u6211\u95EE\u5B83\u4ECE\u664F\u6E56\u600E\u4E48\u53BB\u6E05\u6E56\uFF0C\u5B83\u7ED9\u6211\u6307\u4E86\u6761\u6C34\u8DEF\u3002"],["\u65B9\u6674","\u6821\u56ED\u5FD7\u613F\u8005",645.5,240.5,.135,3,"\u521A\u624D\u6709\u4EBA\u5728\u5510\u6556\u5E86\u697C\u524D\u95EE\u6211\uFF0C\u53BB\u5409\u5927\u600E\u4E48\u8D70\u3002\u6211\u95EE\u4ED6\u53BB\u54EA\u4E2A\u6821\u533A\u3002","\u4ED6\u8BF4\u54EA\u4E2A\uFF1F","\u4ED6\u8BF4\uFF0C\u5C31\u957F\u6625\u90A3\u4E2A\u3002\u54B1\u4FE9\u5BF9\u7740\u5730\u56FE\u7AD9\u4E86\u4E94\u5206\u949F\uFF0C\u6700\u540E\u51B3\u5B9A\u5148\u53BB\u5403\u996D\u3002","\u600E\u4E48\u7ED9\u6821\u56ED\u62CD\u5F20\u7167\uFF1F","\u6309\u76F8\u673A\u6309\u94AE\uFF0C\u62CD\u5F20\u4F60\u559C\u6B22\u7684\u98CE\u666F\u3002\u9009\u4FDD\u5B58\uFF0C\u5C31\u80FD\u5E26\u8D70\u4E00\u5F20\u6821\u56ED\u660E\u4FE1\u7247\u3002"]],kl=$1.map(([i,e,t,n,s,r,...a],o)=>({x:t,y:n,z:s,style:r,a:Ts,id:"npc"+o,k:"talk",name:i,role:e,lines:a})),Ou=kl,Nm=[["\u559D\u7A7A\u7684\u5851\u6599\u6C34\u74F6",0,"\u7A7A\u5851\u6599\u74F6\u53EF\u4EE5\u56DE\u6536\u518D\u5229\u7528\u3002"],["\u7528\u8FC7\u7684\u7EB8\u5DFE",1,"\u7528\u8FC7\u7684\u7EB8\u5DFE\u4E0D\u9002\u5408\u4F5C\u4E3A\u5E9F\u7EB8\u56DE\u6536\u3002"],["\u6E05\u7A7A\u7684\u6613\u62C9\u7F50",0,"\u94DD\u7F50\u53EF\u4EE5\u56DE\u6536\u518D\u52A0\u5DE5\u3002"],["\u5199\u5B8C\u7684\u65E7\u7B14\u8BB0\u7EB8",0,"\u5E72\u51C0\u7684\u7EB8\u5F20\u53EF\u4EE5\u56DE\u6536\u3002"],["\u6CBE\u4E86\u6CB9\u7684\u5305\u88C5\u7EB8",1,"\u88AB\u6CB9\u6C61\u6D78\u900F\u7684\u7EB8\u5F20\u5E94\u6295\u5165\u5176\u4ED6\u5783\u573E\u3002"]],Fm=["\u8BA4\u8BC6\u4E00\u4F4D\u65B0\u670B\u53CB","\u5728\u957F\u6905\u4E0A\u6B47\u4E00\u4F1A","\u5B8C\u6210\u4E00\u6B21\u5206\u7C7B\u6295\u653E","\u62CD\u4E00\u5F20\u6821\u56ED\u660E\u4FE1\u7247"],ku=["\u521D\u89C1","\u5C0F\u61A9","\u62FE\u5149","\u7559\u5F71"],Um="jlu.sunny.log.v1";function Om(){try{return JSON.parse(localStorage.getItem(Um))||{}}catch{return{}}}var fi={qianwei:"\u524D\u536B\u5357\u533A",chaoyang:"\u671D\u9633\u6821\u533A"};function km(i){let e=i.get("campus");return e==="chaoyang"||!e&&i.has("floor")?"chaoyang":e==="qianwei"||i.has("view")?"qianwei":Om().spawnCampus==="chaoyang"?"chaoyang":"qianwei"}function Bm(i,e){let t=[["\u5B8B\u6CBB\u5E73\u4F53\u80B2\u9986",-500.22,-306.62,-543.22,-303.25,.174],["\u5317\u82D1",-414,345,-430,450,.086],["\u524D\u536B\u4F53\u80B2\u9986",78.12,-58.93,92.34,-92.08,.149]];for(let n of t){let s=null;for(let r=0;!s&&r<44;r+=.5)for(let a=0;a<32;a++){let o=n[1]+r*Kn(a*.19635),c=n[2]+r*Gn(a*.19635);if(e.isFree(o,c,.49)&&e.ground(o,c)>.06){s=[o,c];break}}s&&(n[1]=s[0],n[2]=s[1]),i.push(n)}i.push(Zs)}function zm({ren:i,cam:e,light:t,world:n,quality:s,high:r,getWorld:a,activate:o,overrideQuality:c}){let l=i.domElement,h=new Set,d=Dm(),f=Object.assign({checks:[!1,!1,!1,!1],met:[],visited:[],cyVisited:[],cyLevels:[],bins:0,day:1,ink:!0},Om()),p=matchMedia("(prefers-reduced-motion: reduce)").matches,x=f.preferences=Pu(f.preferences,p);!c&&typeof f.high=="boolean"&&(r=f.high),(!Number.isInteger(f.day)||!sa[f.day])&&(f.day=1);let w,m,u,b,_,v,M,T,g,y,A,S={x:Zs[1],y:Zs[2],yaw:0,pitch:0,active:null,target:null,seat:null,ink:f.ink,bikeLimit:Iu(x),toast:j,start:Be,jump:as,update:Lo},C=new Map,P=new G,L=f.life=_m(f.life),I=Lm({l:L,people:Ou,panel:pe,html:$,button:N,close:ee,status:me,persist:R,toast:j,chime:d.chime,goShop:cr,goNpc:Io,startPhoto:()=>{ee(),lt(!0)},inSouth:()=>!A}),z=0,k=!1,B=null;function Q(F){o(F),n=F,{data:w,places:m,people:u,collision:b,views:_,prepare:v,hosts:M}=n,n.level||(b=n.parking(S.bikeLimit)),A=n.id==="chaoyang",T=n.level?pm(n):n.atlas??=gm(m,w,M,_),g=n.level?[]:[...M,...m.places,...A?[]:ts],y=A?f.cyVisited:f.visited,S.views=_,S.target=null,Re=-10;for(let K of C.values())K.remove();C.clear(),Ae("campusName").textContent=fi[n.id]+"\u3000\u5207\u6362 \u21C4",Ae("directory").hidden=!A,Ae("exitFloor").hidden=!n.level,Ae("mapButton").title=n.level?"\u697C\u5C42\u5BFC\u89C8 M":"\u6821\u56ED\u5730\u56FE M",Ae("mapButton").setAttribute("aria-label",Ae("mapButton").title),Ae("map").title=Ae("mapButton").title,me()}let q=f.day,O="",Y=!1,oe=Jr,fe=.135,Z=0,J=0,te=0,he=0,ae=0,ue=null,Ge=null,Re=0,Ie="",Oe=0,Ne=!1,xt,He=null,Qe=!1,ct=0,qe=0,dt=0,nt=F=>Number.isInteger(F)&&F>=0&&F<_.length,vt=()=>f.spawnCampus==="chaoyang"?"chaoyang":"qianwei",it=()=>A?nt(f.cySpawn)?f.cySpawn:0:nt(f.spawn)?f.spawn:Jr,W=()=>n.id===vt()?_[it()][0]:fi[vt()],zt=()=>En(vt(),null,()=>it());function pt(){if(n.level)return n.blocks.find(K=>K.id===n.level.building);let F=K=>Yt(K.door[0]-S.x,K.door[1]-S.y);return Yt(S.x-_[0][1],S.y-_[0][2])<36?n.blocks[0]:n.blocks.reduce((K,de)=>F(de)<F(K)?de:K)}function _t(F){let K=rm(F);n.level?.building===F.id&&(K.yaw+=Ts,K.pitch=-.045),En("chaoyang",null,()=>K,F.name+" \xB7 \u697C\u524D")}function we(F,K=-1){En("chaoyang",F.id,()=>Ru(n,K),F.title)}function mt(F=pt()){mm({world:n,game:S,block:F,html:$,button:N,panel:pe,enter:we,visitDoor:_t})}function ke(){pe("campuses","\u5409\u6797\u5927\u5B66\u3000 /\u3000 \u6821\u56ED\u6F2B\u6E38","\u5207\u6362\u6821\u533A","\u201C\u6211\u5230\u5409\u5927\u95E8\u53E3\u4E86\u3002\u201D\u3000\u201C\u884C\uFF0C\u54B1\u4FE9\u5148\u5BF9\u4E00\u4E0B\u6821\u533A\u3002\u201D");for(let[F,K]of Object.entries(fi)){let de=n.id===F,ye=F==="chaoyang"?"\u5730\u8D28\u5BAB\u4E3B\u533A \xB7 \u697C\u5C42\u6F2B\u6E38":"\u65E5\u65B0\u697C \xB7 \u4E94\u6708\u82B1\u5E7F\u573A \xB7 \u664F\u6E56";N("<div>"+K+(de?"\u3000\xB7\u3000\u5F53\u524D":"")+"<small>"+ye+"</small></div>",()=>de?ee():En(F,null,()=>it()),de).classList.add("campusCard")}A&&N("\u6253\u5F00\u697C\u5C42\u5BFC\u89C8",()=>mt()),$('<small class="hint">\u5207\u6362\u6821\u533A\u4E0D\u4F1A\u66F4\u6539\u51FA\u751F\u70B9\u3002\u6309 R \u53EF\u56DE\u5230'+W()+"\u3002</small>")}function je(F){let K=$('<div class="campusTabs" role="group" aria-label="\u6821\u533A"></div>');for(let[de,ye]of Object.entries(fi)){let E=N(ye,()=>{de!==n.id&&!Qe&&F(de)},!1,K);E.dataset.campus=de,E.setAttribute("aria-pressed",String(de===n.id))}return K}let D=null;function R(){try{return localStorage.setItem(Um,JSON.stringify(f)),!0}catch{return!1}}function j(F){Ae("toast").hidden=!1,Ae("toast").textContent=F,clearTimeout(xt),xt=setTimeout(()=>Ae("toast").hidden=!0,2600)}function me(){let F=I.hud();if(B=!A&&F?I.waypoint():null,Ae("course").hidden=!B,A){Ae("total").textContent=n.level?n.level.title:"\u671D\u9633\u6821\u533A\u3000\xB7\u3000\u5730\u8D28\u5BAB\u4E3B\u533A",Ae("todo").textContent=n.level?"\u6362\u697C\u5C42\u6216\u623F\u95F4":"\u63A2\u7D22\u624B\u8BB0\u3000"+f.cyLevels.length+" / "+n.levels.length+" \u5C42",Ae("book").classList.remove("dot");return}let K=f.checks.filter(Boolean).length,de=f.checks.indexOf(!1);Ae("total").textContent="\u6674\u65E5\u624B\u8BB0\u3000"+K+" / 4",Ae("todo").textContent=de<0?"\u6536\u96C6\u4E94\u4F4D\u540C\u5B66\u7684\u6545\u4E8B":Fm[de],de<0&&M.every(ye=>f.met.includes(ye.id))&&(Ae("todo").textContent="\u624B\u8BB0\u5DF2\u96C6\u9F50 \xB7 \u81EA\u7531\u6F2B\u6E38"),F&&(Ae("total").textContent=F[0],Ae("todo").textContent=F[1]),Ae("book").classList.toggle("dot",K<4)}function re(F){f.checks[F]||(f.checks[F]=!0,L.coins+=3,d.chime(),j("\u83B7\u5F97\u300C"+ku[F]+"\u300D\u5370\u7AE0\u3000+3 \u6674\u65E5\u5E01"),me()),R()}function xe(F){q=F,f.day=F,t.time(q),Ae("time").textContent=sa[F],R()}function ve(){h.clear(),he=ae=0,ue=null,Ge=null,Ae("stick").firstElementChild.style.transform="none"}function ee(){S.active&&(S.yaw=qe,S.pitch=dt),D=null,Ae("close").hidden=!1,O="",S.active=null,He=null,Ae("shade").hidden=!0,document.body.classList.remove("modal"),Ae("content").innerHTML="",ve()}function ie(){Qe||(O==="spawn"?D?.():ee())}function pe(F,K,de,ye="",E=""){document.pointerLockElement&&document.exitPointerLock(),ve(),O=F,Ae("shade").hidden=!1,Ae("shade").classList.toggle("talking",E==="talk"),document.body.classList.add("modal"),Ae("sheet").className=E,Ae("content").innerHTML="<small>"+K+'</small><h2 id="heading">'+de+"</h2>"+(ye?"<p>"+ye+"</p>":""),Ae("sheet").scrollTop=0}function N(F,K,de=!1,ye=Ae("content")){let E=document.createElement("button");return E.innerHTML=F+(ye===Ae("content")?oa("next"):""),E.onclick=K,de&&E.classList.add("hot"),ye.append(E),E}function $(F){return Ae("content").insertAdjacentHTML("beforeend",F),Ae("content").lastElementChild}function ne(F,K=0){S.active||(qe=S.yaw,dt=S.pitch),S.active=F.id,He=F,pe("talk",F.role+"\u3000\xB7\u3000"+(F.landmark||_[M.indexOf(F)][0]),F.name,F.lines[K],"talk"),f.met.includes(F.id)||f.met.push(F.id),re(0),me(),A||I.talkOptions(F);for(let de of[1,3])de+1!==K&&N(F.lines[de],()=>ne(F,de+1),K===0&&de===1);N("\u56DE\u5934\u89C1",()=>{S.yaw=qe,S.pitch=dt,ee()})}function Se(F=""){let[K,de,ye]=Nm[f.bins%Nm.length];pe("bin","\u6821\u56ED\u5206\u7C7B\u7BB1\u3000 /\u3000 \u5DF2\u6295\u653E "+f.bins+" \u4EF6",K,F||"\u8FD9\u4EF6\u7269\u54C1\u8BE5\u6295\u54EA\u4E00\u683C\uFF1F\u653E\u5FC3\uFF0C\u7B54\u9519\u53EF\u4EE5\u91CD\u6765\uFF0C\u5206\u7C7B\u7BB1\u4E0D\u8BB0\u5E73\u65F6\u5206\u3002"),["\u53EF\u56DE\u6536\u7269","\u5176\u4ED6\u5783\u573E"].forEach((E,U)=>N(E,()=>{if(U!==de)return Se("\u8FD9\u9898\u53EF\u4EE5\u5F53\u573A\u8865\u8003\u3002"+ye);f.bins++,re(2),d.chime(),pe("bin","\u5206\u7C7B\u6B63\u786E\u3000 /\u3000 \u5DF2\u6295\u653E "+f.bins+" \u4EF6","\u5DF2\u653E\u5165"+E,ye),N("\u7EE7\u7EED\u6563\u6B65",ee,!0),N("\u518D\u5206\u4E00\u4EF6",()=>Se())},U===0))}function le(){if(!S.seat)return;let F=S.seat;S.x=F.ox,S.y=F.oy,S.yaw=F.oa,S.pitch=F.op,S.seat=null,S.target=null,He=null,Ae("seatbar").hidden=!0,ve()}function Me(F){if(O||Y||Qe)return;if(S.seat)return le();if(!F)return;if(F.k==="shop")return Po(F);if(F.k==="door")return we(n.levels.find(ye=>ye.building===F.block.id&&ye.num===1)||n.levels.find(ye=>ye.building===F.block.id));if(F.k==="stairs")return mt();if(F.name)return ne(F);if(F.k==="bin")return Se();let K=Kn(F.a),de=Gn(F.a);S.seat={angle:F.a,level:F.z,ox:S.x,oy:S.y,oa:S.yaw,op:S.pitch},S.x=F.x-.01*K-de*F.offset,S.y=F.y-.01*de+K*F.offset,S.yaw=ct=F.a,S.pitch=-.043,fe=F.z,ve(),Ae("seatbar").hidden=!1,f.checks[1]&&j("\u53CC\u817F\u4E0B\u8BFE\u4E86\uFF0C\u5750\u4F1A\u513F\u3002"),re(1)}function Be(F,K){if(Q(n),n.level)return as(Ru(n,K.has("room")?Number(K.get("room")):-1)),-1;let de=nt(F)?F:it(),ye=K.get("shop"),E=!A&&F===Jr&&(/^[0-8]$/.test(ye)?ts[+ye].landing:Wp(K.get("shops"),innerWidth/innerHeight,b));return E?as(E):nt(F)||K.has("campus")||K.has("floor")||nt(A?f.cySpawn:f.spawn)?as(de):Ye(!0),de}function Ye(F=!1,K=null){if(!K){let{x:H,y:ce,yaw:be,pitch:_e,seat:se}=S;if(K={id:n.id,floor:n.level?.id,pose:{x:H,y:ce,yaw:be,pitch:_e,seat:se},previous:O},le(),n.level)return En(n.id,null,null,fi[n.id],()=>Ye(F,K))}pe("spawn","\u6674\u65E5\u624B\u8BB0\u3000 /\u3000 \u5409\u6797\u5927\u5B66",F?"\u4ECA\u5929\u4ECE\u54EA\u513F\u51FA\u53D1\uFF1F":"\u66F4\u6539\u51FA\u751F\u70B9","","spawn"),Ae("close").hidden=F,F||(D=()=>{function H(){ee();let{x:ce,y:be,seat:_e}=K.pose;Object.assign(S,K.pose),fe=_e?_e.level:b.ground(ce,be),Z=_e?1:0,Ae("seatbar").hidden=!_e,Re=-10,t.refresh(),K.previous==="map"?ge():K.previous==="settings"&&Te()}K.id===n.id&&!K.floor?H():En(K.id,K.floor,null,fi[K.id],H)}),je(H=>En(H,null,null,fi[H],()=>Ye(F,K)));let de=$('<div id="spawnOptions" role="group" aria-label="\u51FA\u751F\u70B9\u9884\u89C8"></div>'),ye=it(),E=_.map(([H],ce)=>N('<span aria-hidden="true">'+(ce+1)+"</span>"+H,()=>V(ce),!1,de)),U=$('<p id="spawnAside"></p>'),X=N("",async()=>{if(Qe)return;f.spawnCampus=n.id,A?f.cySpawn=ye:f.spawn=ye;let H=R();await rs(ye),H||j("\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u51FA\u751F\u70B9\uFF0C\u672C\u6B21\u6F2B\u6E38\u4ECD\u53EF\u4F7F\u7528\u3002")},!0);X.id="spawnConfirm",$('<small class="hint">\u51FA\u751F\u70B9\u4FDD\u5B58\u5728\u672C\u673A\u3002\u518D\u6B21\u8FDB\u5165\u6216\u6309 R \u65F6\u56DE\u5230\u8FD9\u91CC\u3002</small>');function V(H){ye=H,E.forEach((ce,be)=>ce.setAttribute("aria-pressed",String(be===H))),U.textContent=am(_[H][0]),X.innerHTML="\u4ECE"+_[H][0]+"\u51FA\u53D1"+oa("next"),da(H)}V(ye),Ae("heading").tabIndex=-1,Ae("heading").focus({preventScroll:!0})}function ge(){if(n.level)return mt();pe("map",fi[n.id]+"\u3000 /\u3000 \u53CC\u817F\u653E\u5047\uFF0C\u81EA\u7531\u4F20\u9001","\u6821\u56ED\u5730\u56FE","","wide");let F=je(X=>En(X,null,()=>it()));A?N("\u697C\u5C42\u5BFC\u89C8 \u2197",()=>mt(),!1,F):N("\u65E5\u65B0\u697C\u901B\u5E97",I.directory,!1,F);let K=$('<div class="zoomBar"><button aria-label="\u7F29\u5C0F\u5730\u56FE">\u2212</button><button aria-label="\u91CD\u7F6E\u5730\u56FE">1\xD7</button><button aria-label="\u653E\u5927\u5730\u56FE">\uFF0B</button></div>'),de=$('<div class="mapTools"><div id="mapHint" role="status">\u70B9\u9009\u4F4D\u7F6E\u4F20\u9001\uFF0C\u653E\u5927\u540E\u53EF\u62D6\u52A8\u5730\u56FE\u3002</div></div>'),ye=Ae("mapHint");N(oa("flag")+" \u66F4\u6539\u51FA\u751F\u70B9",()=>Ye(),!1,de).id="spawnChange";let E=$('<canvas id="atlas" aria-label="\u70B9\u51FB\u5730\u56FE\u9009\u62E9\u4F20\u9001\u4F4D\u7F6E" width="1680" height="1096"></canvas>');T.big(E,S.x,S.y,S.yaw,rs,pi,K,ye);let U=$('<div class="list" id="shortcuts"></div>');_.forEach(([X,V,H],ce)=>N(ce+1+"\u3000"+X,()=>rs(ce),Yt(V-S.x,H-S.y)<13,U)),$('<small class="hint">\u70B9\u5230\u969C\u788D\u7269\u65F6\u4F1A\u5728\u9644\u8FD1\u843D\u811A\u3002\u6570\u5B57 1\u2013'+_.length+" \u4E5F\u53EF\u5FEB\u901F\u524D\u5F80\u5730\u6807\u3002</small>")}function ze(){if(A){let K=new Set(n.levels.filter(de=>f.cyLevels.includes(de.id)).map(de=>de.building));pe("book","\u671D\u9633\u6821\u533A\u3000 /\u3000 \u5730\u8D28\u5BAB\u4E3B\u533A","\u6674\u65E5\u624B\u8BB0","\u5DF2\u8D70\u8BBF "+K.size+" / "+n.blocks.length+" \u680B\u697C\uFF0C\u63A2\u7D22 "+f.cyLevels.length+" / "+n.levels.length+" \u5C42\u3002"),N("\u80CC\u5305\u4E0E\u6821\u56ED\u6545\u4E8B",()=>I.bag());for(let de of n.blocks.filter(ye=>K.has(ye.id))){let ye=n.levels.filter(E=>E.building===de.id&&f.cyLevels.includes(E.id)).map(E=>E.label);N(de.name+"\u3000"+ye.join(" \xB7 "),()=>mt(de))}N("\u6253\u5F00\u697C\u5C42\u5BFC\u89C8",()=>mt(),!0),N("\u5207\u6362\u6821\u533A",ke);return}pe("book","\u6563\u6B65\u8BB0\u5F55\u3000 /\u3000 \u81EA\u52A8\u4FDD\u5B58\u4E8E\u672C\u673A","\u6674\u65E5\u624B\u8BB0",f.checks.every(Boolean)?"\u56DB\u679A\u5370\u7AE0\u90FD\u9F50\u4E86\u3002\u606D\u559C\uFF0C\u4F60\u5728\u5409\u5927\u4FEE\u5B8C\u4E86\u300A\u6563\u6B65\u300B\u8FD9\u95E8\u8BFE\u3002":"\u4ECA\u5929\u5C31\u56DB\u4EF6\u5C0F\u4E8B\uFF0C\u4EFB\u9009\u987A\u5E8F\u3002\u4E0D\u70B9\u540D\uFF0C\u4E0D\u8BA1\u7EE9\u70B9\u3002");let F=$('<div class="lifeTabs"></div>');N("\u80CC\u5305 \xB7 "+L.coins+" \u5E01",()=>I.bag(),!1,F),N("\u6821\u56ED\u6545\u4E8B",()=>I.story(),!1,F),N("\u65E5\u65B0\u901B\u5E97",I.directory,!1,F),$('<div class="list" style="justify-content:space-around;margin:15px 0">'+ku.map((K,de)=>'<span class="stamp '+(f.checks[de]?"":"off")+'">'+K[0]+"</span>").join("")+"</div>"),Fm.forEach((K,de)=>$('<div class="line '+(f.checks[de]?"ok":"")+'"><b>'+K+"</b><span>"+(f.checks[de]?"\u2713 "+ku[de]:["\u627E\u5934\u9876\u5E26\u5BF9\u8BDD\u6846\u7684\u540C\u5B66","\u9760\u8FD1\u6728\u6905\u6309 E","\u9760\u8FD1\u53CC\u8272\u5206\u7C7B\u7BB1","\u70B9\u51FB\u9876\u680F\u76F8\u673A"][de])+"</span></div>")),$("<p>\u5DF2\u7ED3\u8BC6 "+M.filter(K=>f.met.includes(K.id)).length+" / 5 \u4EBA\u3000\xB7\u3000\u5230\u8BBF "+f.visited.length+" / "+_.length+" \u5904\u3000\xB7\u3000\u6295\u653E "+f.bins+" \u4EF6<br>"+M.filter(K=>f.met.includes(K.id)).map(K=>K.name).join("\u3000")+"</p>"),N("\u5C55\u5F00\u6821\u56ED\u5730\u56FE",ge,!0)}function $e(F,K){if(F==="limit"){let de=Iu({limit:K});if(!n.level){let ye=n.parking(de),E=S.seat?.ox??S.x,U=S.seat?.oy??S.y;if(de>S.bikeLimit&&b.isFree(E,U)&&!ye.isFree(E,U))return"\u4F60\u6B63\u7AD9\u5728\u505C\u8F66\u4F4D\u4E0A\uFF0C\u8BF7\u79FB\u5F00\u51E0\u6B65\u518D\u589E\u52A0\u8F66\u8F86\u3002";b=ye}S.bikeLimit=de}else F==="day"?xe(K):F==="quality"?s(f.high=r=K):F==="ink"?f.ink=S.ink=K:F==="fps"?Ae("debug").hidden=!K:F==="volume"&&d.volume(K)}function Te(){pe("settings","\u6674\u65E5\u624B\u8BB0\u3000 /\u3000 \u6E38\u620F\u9009\u9879","\u6F2B\u6E38\u8BBE\u7F6E","","settings"),fm({prefs:x,reduced:p,html:$,button:N,times:sa,day:q,high:r,ink:()=>S.ink,apply:$e,persist:R}),N("\u5207\u6362\u6821\u533A\u3000"+fi[n.id],ke),N("\u56DE\u5230\u51FA\u751F\u70B9\u3000"+W(),zt),N("\u66F4\u6539\u51FA\u751F\u70B9",()=>Ye()),$('<details class="prefHelp"><summary>\u64CD\u4F5C\u8BF4\u660E</summary><small class="hint">\u62D6\u52A8\u6216\u9501\u5B9A\u9F20\u6807\u8F6C\u5411\uFF0CWASD \u79FB\u52A8\uFF0CShift \u8DD1\u6B65\u3002E \u4E92\u52A8\uFF0C\u70B9\u5E97\u62DB\u53EF\u5230\u67DC\u53F0\u70B9\u5355\uFF0CB \u80CC\u5305\u3001\u6545\u4E8B\u4E0E\u901B\u5E97\uFF0CC \u5207\u6362\u6821\u533A\uFF0CF \u697C\u5C42\u5BFC\u89C8\uFF0CM \u5730\u56FE\uFF0CJ \u624B\u8BB0\uFF0CP \u62CD\u7167\uFF0CR \u56DE\u51FA\u751F\u70B9\uFF0CEsc \u9000\u51FA\u3002\u624B\u673A\u7528\u5DE6\u4FA7\u6447\u6746\u79FB\u52A8\uFF0C\u53F3\u4FA7\u6ED1\u52A8\u8F6C\u5411\u3002<br>\u6821\u56ED\u6309\u6A21\u578B\u4F30\u7ED8\uFF0C\u4EBA\u7269\u548C\u6545\u4E8B\u5747\u4E3A\u865A\u6784\u3002</small></details>')}function lt(F){Y=F,ve(),document.body.classList.toggle("photo",F),Ae("snap").hidden=!F,document.pointerLockElement&&document.exitPointerLock()}function Ht(){if(!Y||Ne)return;Ne=!0;let F=document.createElement("canvas"),K=F.getContext("2d");F.width=l.width,F.height=l.height+Math.round(F.width*.085);let de=yo[L.frame-1];K.fillStyle=de?.color||"#fff8e8",K.fillRect(0,0,F.width,F.height),K.drawImage(l,0,0),K.textBaseline="middle",K.fillStyle=de?"#ffe3a1":"#233941",K.font="600 "+F.width*.029+"px system-ui",K.fillText(de?.caption||"\u6674\u65E5\u624B\u8BB0\u3000/\u3000"+Ae("spot").textContent,F.width*.035,l.height+F.width*.042,F.width*.55),K.textAlign="right",K.font=F.width*.02+"px system-ui",K.fillText("\u5409\u6797\u5927\u5B66 \xB7 "+fi[n.id]+"\u3000"+sa[q],F.width*.96,l.height+F.width*.043);let ye=F.toDataURL("image/jpeg",.95);lt(!1),re(3),pe("picture","\u7167\u7247\u3000 /\u3000 "+sa[q],"\u6821\u56ED\u660E\u4FE1\u7247","\u8FD9\u5F20\u53EF\u4EE5\u53D1\u7ED9\u5BA4\u53CB\uFF0C\u8BC1\u660E\u4F60\u771F\u7684\u51FA\u95E8\u4E86\u3002","wide"),$('<img src="'+ye+'" alt="\u4F60\u7684\u6821\u56ED\u660E\u4FE1\u7247">');let E=Ou[0];P.set(E.x,E.z+1.5,-E.y).project(e),I.photoResult(!A&&ir(E,S)<14&&P.z>0&&P.z<1&&Math.abs(P.x)<.89&&Math.abs(P.y)<.87&&b.clear(S.x,S.y,E.x,E.y),ye),$('<a href="'+ye+'" download="\u6674\u65E5\u624B\u8BB0-'+Ae("spot").textContent+'.jpg">\u4FDD\u5B58\u5230\u8BBE\u5907 \u2193</a>'),N("\u518D\u62CD\u4E00\u5F20",()=>{ee(),lt(!0)}),Ne=!1}function pi(F,K){let ye=Dp(b,F,K,(E,U)=>M.some(X=>Yt(X.x-E,X.y-U)<.82)||u.positions.some(X=>Yt(X.x-E,X.y-U)<X.r+.47)||w.props.some(X=>X[8]==="people"&&Yt(X[1]-E,X[2]-U)<.7));return ye&&(ye.yaw=ye.adjusted&&Yt(K-ye.y,F-ye.x)>2?Pi(K-ye.y,F-ye.x):S.yaw,ye.pitch=ye.adjusted?.095:-.018,rs(ye)),ye}function rs(F){let K=Number.isInteger(F)?_[F][0]:"\u6674\u65E5\u624B\u8BB0";return En(n.id,null,()=>F,K)}async function cr(F){Qe||(await En("qianwei",null,()=>F.landing,F.name),!A&&!O&&Nu(F,S,b)<1/0&&I.shop(F))}function Po(F){A||S.seat||O||Y||Qe||(ir(F,S)<=Nl&&b.clear(S.x,S.y,F.x,F.y)?I.shop(F):cr(F))}function Io(F){let K=Ou[F];return En("qianwei",null,()=>{let[,de,ye]=_[F],E=Pi(ye-K.y,de-K.x);for(let U of[2.95,3.6,2.35])for(let X=0;X<24;X++){let V=E+(X%2?-1:1)*Math.ceil(X/2)*Ts/12,H=K.x+U*Kn(V),ce=K.y+U*Gn(V);if(b.isFree(H,ce,.45)&&b.clear(H,ce,K.x,K.y)&&!u.positions.some(be=>Yt(be.x-H,be.y-ce)<be.r+.55))return{x:H,y:ce,yaw:V+Ts,pitch:-.105}}return F},K.name+" \xB7 "+["\u4E94\u6708\u82B1\u5E7F\u573A","\u4E2D\u5FC3\u56FE\u4E66\u9986","\u4E2D\u8F74\u6797\u836B\u9053","\u664F\u6E56\u6808\u9053","\u5510\u6556\u5E86\u697C"][F])}let fa=new eo;function Fi(F,K){if(A||S.seat||O||Y||Qe||document.pointerLockElement)return;fa.setFromCamera({x:2*F/innerWidth-1,y:1-2*K/innerHeight},e);let{direction:de,origin:ye}=fa.ray,E=null,U=46;for(let X of ts){let V=Kn(X.a),H=Gn(X.a),ce=V*de.x-H*de.z;if(ce>=-.07)continue;let be=((X.x-ye.x)*V+(X.y+ye.z)*H)/ce;if(be<=0||be>=U||ye.y+be*de.y<.15||ye.y+be*de.y>4.27)continue;let _e=ye.x+be*de.x,se=-ye.z-be*de.z,Ee=[1.76,1.76,1.76,1.76,1.21,1.21,5.59,4.66,6.5275][X.index],Ue=(se-X.y)*V-(_e-X.x)*H-(X.index===8?2.41:0);Math.abs(Ue)>Ee||!b.clear(S.x,S.y,_e,se)||(E=X,U=be)}E&&Po(E)}async function En(F,K,de,ye=fi[F],E){if(Qe)return;Qe=!0,ve();let U=Ae("veil"),X=ce=>new Promise(be=>setTimeout(be,ce)),V=matchMedia("(prefers-reduced-motion: reduce)").matches,H=async(ce,be,_e)=>{if(V||!U.animate){U.style.opacity=be;return}let se=U.animate([{opacity:ce},{opacity:be}],{duration:_e,easing:"ease-in-out",fill:"forwards"});await se.finished.catch(()=>{}),U.style.opacity=be,se.cancel()};try{document.pointerLockElement&&document.exitPointerLock(),Ae("destination").textContent=ye,Ae("travelAside").textContent=om(n.id,F,K,ye),U.hidden=!1;let[ce]=await Promise.all([a(F,K),H(0,1,155)]);if(ce!==n&&Q(ce),de){let be=de();as(be),await Promise.race([v(S.x,S.y),X(460)]),be.adjusted&&j("\u5DF2\u843D\u5728\u9644\u8FD1\u7684\u53EF\u901A\u884C\u5730\u9762")}else E();await new Promise(be=>requestAnimationFrame(()=>requestAnimationFrame(be))),await H(1,0,290)}catch(ce){console.error(ce),j("\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5"),O&&(Ae("content").querySelector(".loadError")?.remove(),$('<p class="loadError">\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002</p>'))}finally{U.hidden=!0,U.style.opacity=0,Qe=!1,ve()}}function as(F){ee(),le(),lt(!1),da(F),n.level&&!f.cyLevels.includes(n.level.id)&&(f.cyLevels.push(n.level.id),R(),me()),nt(F)&&!y.includes(F)&&(y.push(F),R())}function da(F){let K=Number.isInteger(F),[,de,ye,E,U,X]=K?_[F]:[null,F.x,F.y,F.x+Kn(F.yaw),F.y+Gn(F.yaw),F.pitch];if(S.x=de,S.y=ye,S.pitch=O==="spawn"&&K?Math.max(-.07,X-(innerHeight>innerWidth?.231:.169)):X,S.yaw=Pi(U-ye,E-de),n.level?.id==="I01F02"&&n.inside.roomAt(de,ye)===0&&innerWidth<innerHeight&&(S.yaw+=.19),!A&&K&&F===5&&innerWidth<innerHeight&&(S.yaw=Pi(-299.56-ye,-515.79-de)-.018,S.pitch=O==="spawn"?-.147:.16),K&&innerWidth<innerHeight){let V=Math.min(1,Math.max(0,(.8-innerWidth/innerHeight)/.32));A?(S.yaw+=([0,-.058,.094,0,.053,.034,.077][F]||0)*V,(F===2||F===4)&&(S.pitch=Math.min(S.pitch,.21))):(F===1&&(S.yaw-=.11),F===7&&(S.yaw+=.065*V),F===8&&(S.yaw-=.028*V))}if(!A&&K&&F!==1&&M[F]&&innerWidth/innerHeight<.93){let V=M[F],H=Pi(V.y-ye,V.x-de);S.yaw=H-Math.sign(Pi(Gn(H-S.yaw),Kn(H-S.yaw)))*.096,S.pitch=-.039}fe=b.ground(de,ye),S.target=null,Z=te=Oe=0,Re=-10,t.refresh()}function lr(F){let{x:K,y:de,yaw:ye,pitch:E,seat:U}=S,X=new Set,V=null,H=1e6,ce=B,be=[];for(let se of g){let Ee=ir(se,S),Ue=se.k==="shop";if(Ee>(Ue?25:se.name?40:8.9)||U||Y||O||Qe||Ue&&(K-se.x)*Kn(se.a)+(de-se.y)*Gn(se.a)<.01)continue;let Xe=(Kn(ye)*(se.x-K)+Gn(ye)*(se.y-de))/Math.max(.01,Ee);if(Xe<.14&&Ee>1.5||!b.clear(K,de,se.x,se.y))continue;let Le=Ee<(Ue?Nl:se.name?4.65:2.95),Je=Ue?Nu(se,S,b):Ee+Math.max(0,1-Xe)*2.5;P.set(se.x,Ue?Math.max(1.24,se.z-Ee*.087):se.z+(se.name?2.03:se.k==="bin"?1.29:.95),-se.y).project(e);let ut=Math.abs(P.x)>.96||Math.abs(P.y)>.95||P.z>1||P.z<0;if(Le&&Je<H&&(!A||!ut||Ee<1.5)&&(H=Je,V=se),ut||Ue&&P.y>.79)continue;if(Ue){if(be.some(Dt=>Math.abs(Dt-P.x)*innerWidth<85))continue;be.push(P.x)}let We=C.get(se);We||(We=document.createElement("button"),We.className="marker"+(Ue?" storefront":se.name?"":" prop"),We.innerHTML="<span>"+oa(se.k)+"</span>"+(se.name&&!Ue?"<b>"+se.name+"</b>":""),We.title=Ue?"\u53BB"+se.name+"\u70B9\u5355":se.name||(se.k==="bin"?"\u5206\u7C7B\u7BB1":"\u5750\u4E0B"),Ue&&(We.dataset.counter=se.index,We.setAttribute("aria-label",We.title)),We.onclick=()=>{Ue||ir(se,S)<(se.name?4.65:2.95)?Me(se):j("\u518D\u9760\u8FD1\u4E00\u70B9\uFF0C\u5C31\u53EF\u4EE5"+(se.name?"\u6253\u4E2A\u62DB\u547C":se.k==="bin"?"\u5206\u7C7B\u6295\u653E":"\u5750\u4E0B\u4F11\u606F")+"\u4E86")},C.set(se,We),Ae("markers").append(We)),We.hidden=!1,We.classList.toggle("seen",!!se.name&&f.met.includes(se.id)),We.classList.toggle("important",se===ce||Ue&&Le);let st=Math.max(Ue?.84:.63,Math.min(1,1.15-Ee*.022));We.style.transform="translate("+Math.round((P.x+1)*innerWidth*.5)+"px,"+Math.round((1-P.y)*innerHeight*.5+(se.name&&!Ue&&!p?Gn(F*2.7)*3:0))+"px) translate(-50%,-100%) scale("+st+")",X.add(se)}for(let[se,Ee]of C)X.has(se)||(Ee.hidden=!0);if(A&&!O&&!Y)if(n.level){let se=n.level.stair;se&&Yt(K-se[0],de-se[1])<4.8&&(V={k:"stairs",id:"stairs"})}else{let se=pt();Yt(K-se.door[0],de-se.door[1])<3.4&&(V={k:"door",block:se,id:"door"+se.id})}S.target=V;let _e=V?.k==="shop"?"\u70B9\u5355 \xB7 "+V.name:V?.k==="door"?"\u8FDB\u5165"+V.block.name:V?.k==="stairs"?"\u9009\u62E9\u697C\u5C42":U?"\u8D77\u8EAB":V?V.name?"\u548C"+V.name+"\u804A\u804A":V.k==="bin"?"\u5206\u7C7B\u6295\u653E":"\u5750\u4E0B\u4F11\u606F":"";_e!==Ie&&(Ae("act").hidden=!_e,Ae("label").textContent=Ie=_e),!k&&!A&&!O&&!Qe&&!Y&&!Ae("boot")&&!L.stamps&&L.story==="idle"&&L.parcel<0&&ir(ts[1],S)<45&&(k=!0,j("\u70B9\u62DB\u724C\u6216\u9760\u8FD1\u67DC\u53F0\u70B9\u5355\u3002\u5E97\u91CC\u8FD8\u85CF\u7740\u4E00\u5F20\u6BD5\u4E1A\u7167\u3002"))}function Lo(F,K){let{x:de,y:ye,yaw:E,seat:U}=S,X=+h.has("KeyW")-h.has("KeyS")-ae,V=+h.has("KeyD")-h.has("KeyA")+he,H=h.has("ShiftLeft")||h.has("ShiftRight")||Yt(he,ae)>.95,ce=hm(x,K,H,X,V)*(H&&L.energy?1.18:1);if(!U&&!O&&!Qe&&(X||V)){let Xe=(X*Kn(E)+V*Gn(E))*ce,Le=(X*Gn(E)-V*Kn(E))*ce,[Je,ut]=b.move(de,ye,Xe,Le);for(let We of u.positions){let st=Je-We.x,Dt=ut-We.y,Ce=Yt(st,Dt),Jt=We.r+.25;if(Ce<Jt&&Ce>1e-4&&Ce<Yt(de-We.x,ye-We.y)){let gt=Math.min(Jt-Ce,ce);[Je,ut]=b.move(de,ye,Je+st*gt/Ce-de,ut+Dt*gt/Ce-ye)}}S.x=Je,S.y=ut}let be=Yt(S.x-de,S.y-ye);if(!A&&L.parcel>=0&&be>1e-4){let Xe=L.walked;Sm(L,be)&&(me(),j("\u8D70\u6EE1 120 \u7C73\uFF0C\u9001\u8FBE\u65F6\u591A\u9886 4 \u5E01\u3002"),d.chime()),Math.floor(L.walked/10)!==Math.floor(Xe/10)&&R()}if(L.energy&&H&&be>.001&&(z+=K,z>=1&&(z--,L.energy--,I.refresh(),L.energy%5===0&&R())),te=be/(K||1),Oe+=(Math.min(1,te/2)-Oe)*(1-Math.exp(-K*14)),fe+=((U?fe:b.ground(S.x,S.y))-fe)*(1-Math.exp(-K*17)),Z+=((U?1:0)-Z)*(1-Math.exp(-K*7)),He){let Xe=Pi(He.y-S.y,He.x-S.x)-S.yaw;S.yaw+=Pi(Gn(Xe),Kn(Xe))*(1-Math.exp(-K*10)),S.pitch+=(-.102-S.pitch)*(1-Math.exp(-K*10))}let se=(n.level?innerHeight>innerWidth?78:68:He?Math.min(60,Math.max(37,138/ir(He,S))):U?60:innerWidth<innerHeight?68:Math.min(58,Math.max(47,2*Math.atan(1.005/e.aspect)*180/Ts)))+(He?0:x.fov);Math.abs(e.fov-se)>.01&&(e.fov+=(se-e.fov)*(1-Math.exp(-K*8)),e.updateProjectionMatrix());let Ee=um(J,Oe,be,K,x.bob);J=Ee.phase,e.position.set(S.x,fe+1.605-Z*.444+Ee.lift,-S.y);let Ue=.67*S.pitch*Math.exp(-((S.pitch/.54)**2));if(e.updateProjectionMatrix(),e.projectionMatrix.elements[9]+=Math.tan(Ue)*e.projectionMatrix.elements[5],e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.rotation.set(S.pitch-Ue,S.yaw-Ts/2,Ee.roll,"YXZ"),e.updateMatrixWorld(),d.update(F,A?1e3:Yt(S.x-649,S.y-178.6),te),lr(F),F-Re>.09){if(Re=F,T.small(S.x,S.y,S.yaw),B){let ut=(S.yaw-Pi(B.y-S.y,B.x-S.x))*180/Ts;Ae("courseArrow").style.transform="rotate("+ut+"deg)";let We=Math.round(ir(B,S)),st=I.trackingJob()&&L.walked<120?"\u3000\u6B65\u884C "+Math.floor(L.walked)+"/120":"";Ae("metres").textContent=(We<4?"\u5DF2\u5230\u9644\u8FD1":We+" \u7C73")+st}if(Ae("dir").textContent=["\u4E1C","\u4E1C\u5317","\u5317","\u897F\u5317","\u897F","\u897F\u5357","\u5357","\u4E1C\u5357"][(Math.round(S.yaw*4/Ts)%8+8)%8],n.level){let ut=n.level.rooms[n.inside.roomAt(S.x,S.y)];Ae("spot").textContent=ut?.label||n.level.title;return}let Xe=1/0,Le="\u6821\u56ED\u5C0F\u5F84";_.forEach(([ut,We,st],Dt)=>{let Ce=Yt(S.x-We,S.y-st);Ce<Xe&&(Xe=Ce,oe=Dt,Le=ut)}),O!=="spawn"&&Xe<13&&!y.includes(oe)&&(y.push(oe),R());let Je=!A&&[1,4,5,7,8].includes(oe);if(Xe>(Je?4:13)){let ut=Xe>70||Je?58:Math.min(39,Xe*.84);Xe>70&&(Le="\u6821\u56ED\u5C0F\u5F84");let We=Kn(S.yaw),st=Gn(S.yaw);for(let[Dt,Ce,Jt,gt,Ui,nn]of w.buildings)if(!(nn.includes("\u672A\u547D\u540D")||S.x<Ce-76||S.x>gt+76||S.y<Jt-76||S.y>Ui+76))for(let Cs of m.buildings[Dt-1]){let[Rn,Fn]=Cs.at(-1);for(let[bt,Zt]of Cs){let un=bt-Rn,St=Zt-Fn,Wt=Math.max(0,Math.min(1,((S.x-Rn)*un+(S.y-Fn)*St)/(un*un+St*St||1))),Yn=Rn+un*Wt-S.x,ga=Fn+St*Wt-S.y,Mf=Yt(Yn,ga),Do=Mf+1.1*Math.max(0,Mf-Yn*We-ga*st);if(Je){let Kl=We*St-st*un;if(Math.abs(Kl)>1e-4){let Yl=((Rn-S.x)*St-(Fn-S.y)*un)/Kl,Sf=((Rn-S.x)*st-(Fn-S.y)*We)/Kl;Yl>0&&Yl<76&&Sf>=0&&Sf<=1&&(Do=Math.min(Do,.42*Yl))}}Do<ut&&(ut=Do,Le=nn.split("\u53CA\u76F8\u90BB")[0]),Rn=bt,Fn=Zt}}}Ae("spot").textContent=Le}}function pa(F,K){let de=.0037*x.sensitivity/100;if(S.yaw-=F*de,S.pitch=Math.max(-1.34,Math.min(1.31,S.pitch-K*de*(x.invert?-1:1))),S.seat){let ye=S.yaw-ct;S.yaw=ct+Math.max(-1.85,Math.min(1.85,Pi(Gn(ye),Kn(ye))))}}function os(){xe((q+1)%3),j(["\u516B\u70B9\u4E8C\u5341\u3002\u95F9\u949F\u8BF4\u5B83\u5C3D\u529B\u4E86\u3002","\u56DB\u70B9\u534A\uFF0C\u5BDD\u5BA4\u7FA4\u53C8\u5728\u8868\u51B3\u665A\u996D\u4E86\u3002","\u665A\u971E\u5230\u4E86\u3002\u518D\u5750\u4E94\u5206\u949F\u3002"][q])}Ae("act").onclick=()=>Me(S.target),Ae("seatbar").onclick=os,Ae("loc").onclick=ke,Ae("directory").onclick=()=>mt(),Ae("exitFloor").onclick=()=>_t(pt()),Ae("wallet").onclick=()=>I.bag(),Ae("task").onclick=()=>n.level?mt():!A&&I.trackingJob()?I.bag():!A&&I.active()?I.story():ze(),Ae("mapButton").onclick=ge,Ae("close").onclick=ie,Ae("shade").onclick=F=>{F.target===Ae("shade")&&ie()},Ae("take").onclick=Ht,Ae("stop").onclick=()=>lt(!1),document.querySelectorAll("[data-icon]").forEach(F=>F.innerHTML=oa(F.dataset.icon));let jl=[["map","\u5730\u56FE M",ge],["book","\u624B\u8BB0 J",ze],["camera","\u62CD\u7167 P",()=>lt(!0)],["lock","\u9501\u5B9A\u9F20\u6807",async()=>{try{await l.requestPointerLock()}catch{j("\u53EF\u6309\u4F4F\u5C4F\u5E55\u62D6\u52A8\u8F6C\u5411")}}],["settings","\u8BBE\u7F6E",Te]];for(let[F,K,de]of jl){let ye=document.createElement("button");ye.id=F,ye.className="glass round",ye.title=K,ye.setAttribute("aria-label",K),ye.innerHTML=oa(F),ye.onclick=de,Ae("top").append(ye)}document.addEventListener("pointerlockchange",()=>{document.body.classList.toggle("locked",!!document.pointerLockElement),document.pointerLockElement&&j("\u6309 Esc \u91CA\u653E\u9F20\u6807")}),l.onpointerdown=F=>{!Qe&&!O&&!document.pointerLockElement&&(l.setPointerCapture(F.pointerId),ue={id:F.pointerId,x:F.clientX,y:F.clientY,tap:F.button===0,dx:0,dy:0})},l.onpointerup=F=>{if(ue?.id!==F.pointerId)return;let K=ue.tap&&Yt(F.clientX-ue.x,F.clientY-ue.y)<7;ue=null,K&&Fi(F.clientX,F.clientY)},l.onpointercancel=()=>ue=null,document.addEventListener("pointermove",F=>{if(!(O||Qe)){if(document.pointerLockElement===l)pa(F.movementX,F.movementY);else if(ue&&F.pointerId===ue.id){let K=F.clientX-ue.x,de=F.clientY-ue.y;ue.dx+=K,ue.dy+=de,Yt(ue.dx,ue.dy)>6&&(ue.tap=!1),pa(K,de),ue.x=F.clientX,ue.y=F.clientY}}});let si=Ae("stick");function ma(F){if(Ge!==F.pointerId)return;let K=si.getBoundingClientRect(),de=F.clientX-K.left-K.width/2,ye=F.clientY-K.top-K.height/2,E=Math.max(1,Yt(de,ye)/38);he=de/E/38,ae=ye/E/38,si.firstElementChild.style.transform="translate("+he*30+"px,"+ae*30+"px)"}if(si.onpointerdown=F=>{Ge=F.pointerId,si.setPointerCapture(Ge),ma(F)},si.onpointermove=ma,si.onpointerup=si.onpointercancel=()=>{Ge=null,he=ae=0,si.firstElementChild.style.transform="none"},document.addEventListener("keydown",F=>{if(Ae("boot"))return;if(Qe){F.preventDefault();return}if(F.altKey||F.metaKey||F.ctrlKey||F.repeat)return;let K=F.code;if(O){if(K==="Escape"||K==="KeyB"&&O==="life"||K==="KeyC"&&O==="campuses"||K==="KeyF"&&O==="directory"||K==="KeyM"&&(O==="map"||O==="directory")||K==="KeyJ"&&O==="book")ie();else if(O==="spawn"&&K==="Enter"&&F.target!==Ae("close")&&!F.target.dataset?.campus&&F.target.getAttribute("aria-pressed")!=="false")F.preventDefault(),Ae("spawnConfirm").click();else if(O!=="settings"&&/^Digit[1-9]$/.test(K)){let de=Number(K.slice(5))-1;O==="map"?de<_.length&&rs(de):O==="spawn"?Ae("spawnOptions").children[de]?.click():O==="directory"?Ae("rooms").children[de]?.click():Ae("content").querySelectorAll("button")[de]?.click()}return}if(Y&&(K==="Escape"&&lt(!1),K==="Space"||K==="KeyP")){F.preventDefault(),Ht();return}["KeyA","KeyS","KeyW","KeyD","ShiftLeft","ShiftRight"].includes(K)&&h.add(K),!Y&&(K==="KeyE"&&Me(S.target),K==="KeyB"&&I.bag(),K==="KeyP"&&lt(!0),K==="KeyM"&&ge(),K==="KeyJ"&&ze(),K==="KeyT"&&S.seat&&os(),K==="KeyR"&&zt(),K==="KeyC"&&ke(),K==="KeyF"&&A&&mt())}),document.addEventListener("keyup",F=>h.delete(F.code)),window.addEventListener("blur",ve),window.addEventListener("pagehide",R),Ae("debug").hidden=!x.fps,x.volume){let F=function(){document.removeEventListener("pointerdown",F,!0),document.removeEventListener("keydown",F,!0),d.volume(x.volume)};document.addEventListener("pointerdown",F,!0),document.addEventListener("keydown",F,!0)}return s(r),xe(q),S}function Bu(i,e){if(e===eu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xr||e===oo){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Xr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Gm(i){let e=new Map,t=new Map,n=i.clone();return Vm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Vm(i.children[n],e.children[n],t)}var Bl=class extends _i{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new zl(t,ot.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new zl(t,ot.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new of(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ji.extractUrlBase(e);a=Ji.resolveURL(l,this.path)}else a=Ji.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new kr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===jm){try{a[ot.KHR_BINARY_GLTF]=new cf(e)}catch(d){s&&s(d);return}r=JSON.parse(a[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new mf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(d){case ot.KHR_MATERIALS_UNLIT:a[d]=new Wu;break;case ot.KHR_DRACO_MESH_COMPRESSION:a[d]=new lf(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:a[d]=new hf;break;case ot.KHR_MESH_QUANTIZATION:a[d]=new uf;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function ey(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function kt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hu=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Fe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Pn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Hs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Vs(h),l.distance=d;break;case"spot":l=new Za(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ii(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Wu=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return rn}extendParams(e,t,n){let s=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Pn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,qt))}return Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Xu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(r,r)}return Promise.all(s)}},ju=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Ku=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Yu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Pn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,qt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Qu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(r[0],r[1],r[2],Pn),Promise.all(s)}},$u=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ef=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(r[0],r[1],r[2],Pn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,qt)),Promise.all(s)}},tf=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},sf=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},rf=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},af=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},zl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,d=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(p),h,d,f,s.mode,s.filter),p})})}else return null}},of=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ii.TRIANGLES&&l.mode!==ii.TRIANGLE_STRIP&&l.mode!==ii.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],f=l[0].count,p=[];for(let x of d){let w=new De,m=new G,u=new Ft,b=new G(1,1,1),_=new Ut(x.geometry,x.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&u.fromBufferAttribute(c.ROTATION,M),c.SCALE&&b.fromBufferAttribute(c.SCALE,M),_.setMatrixAt(M,w.compose(m,u,b));let v=null;for(let M in c)if(M==="_COLOR_0"){let T=c[M];_.instanceColor=new _n(T.array,T.itemSize,T.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(v===null){let g=_.geometry;v=new yt,v.name=g.name;for(let y in g.attributes)v.setAttribute(y,g.attributes[y]);for(let y in g.morphAttributes)v.morphAttributes[y]=g.morphAttributes[y];g.index!==null&&v.setIndex(g.index),v.morphTargetsRelative=g.morphTargetsRelative;for(let y of g.groups)v.addGroup(y.start,y.count,y.materialIndex);g.boundingBox!==null&&(v.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(v.boundingSphere=g.boundingSphere.clone()),v.drawRange.start=g.drawRange.start,v.drawRange.count=g.drawRange.count,v.userData=Object.assign({},g.userData),_.geometry=v}let T=c[M];v.setAttribute(M,new _n(T.array,T.itemSize,T.normalized))}Et.prototype.copy.call(_,x),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},jm="glTF",wo=12,Hm={JSON:1313821514,BIN:5130562},cf=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-wo,r=new DataView(e,wo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Hm.JSON){let l=new Uint8Array(e,wo+a,o);this.content=n.decode(l)}else if(c===Hm.BIN){let l=wo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},lf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let d=df[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=df[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],p=ca[f.componentType];l[d]=p.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,f){s.decodeDracoFile(h,function(p){for(let x in p.attributes){let w=p.attributes[x],m=c[x];m!==void 0&&(w.normalized=m)}d(p)},o,l,Pn,f)})})}},hf=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},uf=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},Gl=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,d=(n-t)/h,f=d*d,p=f*d,x=e*l,w=x-l,m=-2*p+3*f,u=p-f,b=1-m,_=u-f+d;for(let v=0;v!==o;v++){let M=a[w+v+o],T=a[w+v+c]*h,g=a[x+v+o],y=a[x+v]*h;r[v]=b*M+_*T+m*g+u*y}return r}},ty=new Ft,ff=class extends Gl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ty.fromArray(r).normalize().toArray(r),r}},ii={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ca={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wm={9728:jt,9729:Mt,9984:Fc,9985:Wr,9986:Ks,9987:Sn},qm={33071:Zn,33648:Ar,10497:$n},zu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},df={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ny={CUBICSPLINE:void 0,LINEAR:Us,STEP:Fs},Gu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new zs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),i.DefaultMaterial}function sr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function sy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(f)}if(s){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function ry(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ay(i){let e,t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vu(t.attributes):e=i.indices+":"+Vu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Vu(i.targets[n]);return e}function Vu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function pf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var cy=new De,mf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ey,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new $a(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new kr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return sr(r,o,s),Ii(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ji.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=zu[s.type],o=ca[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Ct(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=zu[s.type],l=ca[s.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,w,m;if(p&&p!==d){let u=Math.floor(f/p),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+u+":"+s.count,_=t.cache.get(b);_||(w=new l(o,u*p,s.count*p/h),_=new Dr(w,p/h),t.cache.add(b,_)),m=new Nr(_,c,f%p/h,x)}else o===null?w=new l(s.count*c):w=new l(o,f,s.count*c),m=new Ct(w,c,x);if(s.sparse!==void 0){let u=zu.SCALAR,b=ca[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,M=new b(a[1],_,s.sparse.count*u),T=new l(a[2],v,s.sparse.count*c);o!==null&&(m=new Ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,y=M.length;g<y;g++){let A=M[g];if(m.setX(A,T[g*c]),c>=2&&m.setY(A,T[g*c+1]),c>=3&&m.setZ(A,T[g*c+2]),c>=4&&m.setW(A,T[g*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Wm[f.magFilter]||Mt,h.minFilter=Wm[f.minFilter]||Sn,h.wrapS=qm[f.wrapS]||$n,h.wrapT=qm[f.wrapT]||$n,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==jt&&h.minFilter!==Mt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,x){t.parse(f,p,x)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let p=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(p,x){let w=p;t.isImageBitmapLoader===!0&&(w=function(m){let u=new sn(m);u.needsUpdate=!0,p(u)}),t.load(Ji.resolveURL(f,r.path),w,void 0,x)})})}let d=h.then(function(f){return l===!0&&o.revokeObjectURL(c),Ii(f,a),f.userData.mimeType=a.mimeType||oy(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Or,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ur,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return zs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){let d=s[ot.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Fe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Pn),o.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,qt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ot);let h=r.alphaMode||Gu.OPAQUE;if(h===Gu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Gu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==rn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==rn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==rn){let d=r.emissiveFactor;o.emissive=new Fe().setRGB(d[0],d[1],d[2],Pn)}return r.emissiveTexture!==void 0&&a!==rn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,qt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Ii(d,r),t.associations.set(d,{materials:e}),r.extensions&&sr(s,d,r),d})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Xm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=ay(l),d=s[h];if(d)a.push(d.promise);else{let f;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Xm(new yt,l,t),l.mode===ii.TRIANGLE_STRIP?f=f.then(p=>Bu(p,oo)):l.mode===ii.TRIANGLE_FAN&&(f=f.then(p=>Bu(p,Xr))),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?iy(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let p=0,x=h.length;p<x;p++){let w=h[p],m=a[p],u,b=l[p];if(m.mode===ii.TRIANGLES||m.mode===ii.TRIANGLE_STRIP||m.mode===ii.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,v=w.hasAttribute("skinIndex")&&w.hasAttribute("skinWeight");_&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),u=_&&v?new Na(w,b):new Pt(w,b),u.isSkinnedMesh===!0&&u.normalizeSkinWeights()}else if(m.mode===ii.LINES)u=new Ua(w,b);else if(m.mode===ii.LINE_STRIP)u=new Bs(w,b);else if(m.mode===ii.LINE_LOOP)u=new Oa(w,b);else if(m.mode===ii.POINTS)u=new ka(w,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(u.geometry.morphAttributes).length>0&&ry(u,r),u.name=t.createUniqueName(r.name||"mesh_"+e),Ii(u,r),m.extensions&&sr(s,u,m),t.assignFinalMaterial(u),d.push(u)}for(let p=0,x=d.length;p<x;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&sr(s,d[0],r),d[0];let f=new Gt;r.extensions&&sr(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,x=d.length;p<x;p++)f.add(d[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(_l.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Yi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let d=a[l];if(d){o.push(d);let f=new De;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Fa(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,f=s.channels.length;d<f;d++){let p=s.channels[d],x=s.samplers[p.sampler],w=p.target,m=w.node,u=s.parameters!==void 0?s.parameters[x.input]:x.input,b=s.parameters!==void 0?s.parameters[x.output]:x.output;w.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",u)),c.push(this.getDependency("accessor",b)),l.push(x),h.push(w))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let f=d[0],p=d[1],x=d[2],w=d[3],m=d[4],u=[];for(let _=0,v=f.length;_<v;_++){let M=f[_],T=p[_],g=x[_],y=w[_],A=m[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let S=n._createAnimationTracks(M,T,g,y,A);if(S)for(let C=0;C<S.length;C++)u.push(S[C])}let b=new ja(r,void 0,u);return Ii(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],d=l[1],f=l[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,cy)});for(let p=0,x=d.length;p<x;p++)h.add(d[p]);if(h.userData.pivot!==void 0&&d.length>0){let p=h.userData.pivot,x=d[0];h.pivot=new G().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],x.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Fr:l.length>1?h=new Gt:l.length===1?h=l[0]:h=new Et,h!==l[0])for(let d=0,f=l.length;d<f;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=a),Ii(h,r),r.extensions&&sr(n,h,r),r.matrix!==void 0){let d=new De;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Gt;n.name&&(r.name=s.createUniqueName(n.name)),Ii(r,n),n.extensions&&sr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++){let f=c[h];f.parent!==null?r.add(Gm(f)):r.add(f)}let l=h=>{let d=new Map;for(let[f,p]of s.associations)(f instanceof In||f instanceof sn)&&d.set(f,p);return h.traverse(f=>{let p=s.associations.get(f);p!=null&&d.set(f,p)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}As[r.path]===As.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(As[r.path]){case As.weights:h=Xi;break;case As.rotation:h=ji;break;case As.translation:case As.scale:h=gs;break;default:n.itemSize===1?h=Xi:h=gs;break}let d=s.interpolation!==void 0?ny[s.interpolation]:Us,f=this._getArrayFromAccessor(n);for(let p=0,x=c.length;p<x;p++){let w=new h(c[p]+"."+As[r.path],t.array,f,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(w),a.push(w)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=pf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ji?ff:Gl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ly(i,e,t){let n=e.attributes,s=new $t;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new G(c[0],c[1],c[2]),new G(l[0],l[1],l[2])),o.normalized){let h=pf(ca[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new G,c=new G;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],p=f.min,x=f.max;if(p!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),f.normalized){let w=pf(ca[f.componentType]);c.multiplyScalar(w)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Vt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Xm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=df[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return at.workingColorSpace!==Pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Ii(i,e),ly(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?sy(i,e.targets,t):i})}var Km=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(u){r=u.instance,r.exports.__wasm_call_ctors()});function o(u){for(var b=new Uint8Array(u.length),_=0;_<u.length;++_){var v=u.charCodeAt(_);b[_]=v>96?v-97:v>64?v-39:v+4}for(var M=0,_=0;_<u.length;++_)b[M++]=b[_]<60?n[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,M)}function c(u,b,_,v,M,T,g){var y=u.exports.sbrk,A=v+3&-4,S=y(A*M),C=y(T.length),P=new Uint8Array(u.exports.memory.buffer);P.set(T,C);var L=b(S,v,M,C,T.length);if(L==0&&g&&g(S,A,M),_.set(P.subarray(S,S+v*M)),y(S-y(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function p(u){var b={object:new Worker(u),pending:0,requests:{}};return b.object.onmessage=function(_){var v=_.data;b.pending-=v.count,b.requests[v.id][v.action](v.value),delete b.requests[v.id]},b}function x(u){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([b],{type:"text/javascript"}),v=URL.createObjectURL(_),M=d.length;M<u;++M)d[M]=p(v);for(var M=u;M<d.length;++M)d[M].object.postMessage({});d.length=u,URL.revokeObjectURL(v)}function w(u,b,_,v,M){for(var T=d[0],g=1;g<d.length;++g)d[g].pending<T.pending&&(T=d[g]);return new Promise(function(y,A){var S=new Uint8Array(_),C=++f;T.pending+=u,T.requests[C]={resolve:y,reject:A},T.object.postMessage({id:C,count:u,size:b,source:S,mode:v,filter:M},[S.buffer])})}function m(u){var b=u.data;self.ready.then(function(_){if(!b.id)return self.close();try{var v=new Uint8Array(b.count*b.size);c(_,_.exports[b.mode],v,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:v},[v.buffer])}catch(M){self.postMessage({id:b.id,count:b.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(u){x(u)},decodeVertexBuffer:function(u,b,_,v,M){c(r,r.exports.meshopt_decodeVertexBuffer,u,b,_,v,r.exports[l[M]])},decodeIndexBuffer:function(u,b,_,v){c(r,r.exports.meshopt_decodeIndexBuffer,u,b,_,v)},decodeIndexSequence:function(u,b,_,v){c(r,r.exports.meshopt_decodeIndexSequence,u,b,_,v)},decodeGltfBuffer:function(u,b,_,v,M,T){c(r,r.exports[h[M]],u,b,_,v,r.exports[l[T]])},decodeGltfBufferAsync:function(u,b,_,v,M){return d.length>0?w(u,b,_,h[v],l[M]):a.then(function(){var T=new Uint8Array(u*b);return c(r,r.exports[h[v]],T,u,b,_,r.exports[l[M]]),T})}}})();var rr=i=>document.getElementById(i),Rs=new URLSearchParams(location.search),Ym=[["\u4E94\u6708\u82B1\u5E7F\u573A",623,181,649,178.6,.035],["\u4E2D\u5FC3\u56FE\u4E66\u9986",557,109,558,74,.245],["\u4E2D\u8F74\u6797\u836B\u9053",522.43,176.34,541,178.2,.035],["\u664F\u6E56\u6808\u9053",867,249.59,884,251.44,.038],["\u5510\u6556\u5E86\u697C",647,235,646,337,.105]],Bt=Rs.get("quality")?Rs.get("quality")==="high":innerWidth>=800&&!matchMedia("(pointer:coarse)").matches,Tn=Zs[1],An=Zs[2],sg=1e4,rg=1e4,ua=!0,gf=0,Jm=0,bf=0,ag=!1,Wl=new ks,ar=new Xt(62,1,.17,610),og=$p(),Di=new Gt,hn,or={},Li={},Co=new Set,Vl=new Map;var hy=new Bl().setMeshoptDecoder(Km),la,Ni,tn,ss,_f,To,cg,Es,Zm,di=window.stats={ready:!1,first:0,errors:[],current:{},decoded:0};function lg(i){console.error(i),di.errors.push(String(i)),rr("notice")?(rr("boot").stopLines(),rr("notice").textContent="\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u5E76\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u91CD\u8BD5\u3002"+String(i).slice(0,125)):tn?.toast("\u9644\u8FD1\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25\uFF0C\u79FB\u52A8\u540E\u91CD\u8BD5\u3002")}async function yf(i){if(window.embedded){let t=window.embedded[i],n=Uint8Array.from(atob(t),s=>s.charCodeAt(0));return new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let e=await fetch("assets/"+i+(i==="d42.glb"?"?rev=9.0":i==="parking.json"?"?rev=8.0":i.startsWith("cy")?"?rev=7.0":"?rev=6.2"));if(!e.ok)throw Error(i+" "+e.status);return e.arrayBuffer()}async function ha(i){if(Co.has(i))return;if(Vl.has(i))return Vl.get(i);let e=(async()=>{let t=await yf(i+".glb"),n=await hy.parseAsync(t,""),s=new Gt;s.userData.bytes=n.parser.json.buffers[1].byteLength;for(let r of[...n.scene.children]){let a=og.material(r.name);r.material=a,r.updateMatrix(),r.matrixAutoUpdate=!1;let o=r.name;if(or[o]=r,/^[tmlp]\d+$/.test(o)){let c=new Ut(r.geometry,a,o.startsWith("p")?420:2200);c.name=o,c.count=0,c.frustumCulled=!1,c.castShadow=!o.startsWith("l"),c.receiveShadow=!0,c.instanceMatrix.setUsage(Dn),Di.add(c),r.buf=c}else r.castShadow=!o.startsWith("g")&&o!=="water1"&&o!=="foam1",r.receiveShadow=!0,s.add(r)}s.children.length&&(Li[i]=s,Di.add(s)),di.decoded+=n.parser.json.buffers[1].byteLength,Co.add(i),ua=!0,ss.refresh()})().finally(()=>Vl.delete(i));return Vl.set(i,e),e}var Qm=new De,$m=new De,uy=new G,fy=new Ft,dy=new G(0,1,0),py=new G;function eg(i,e){let t=or[i];t&&(Qm.compose(uy.set(e[1],e[3],-e[2]),fy.setFromAxisAngle(dy,e[4]),py.set(e[5],e[7],e[6])),$m.multiplyMatrices(Qm,t.matrix),t.buf.setMatrixAt(t.buf.count++,$m))}function Ao(i){return Math.hypot(Math.max(i[1]-Tn,Tn-i[3],0),Math.max(i[2]-An,An-i[4],0))}async function hg(i,e){let t=Ni.buildings.map(([n,s,r,a,o])=>[Math.hypot(Math.max(s-i,i-a,0),Math.max(r-e,e-o,0)),n]).filter(([n])=>n<78).sort((n,s)=>n[0]-s[0]).slice(0,3);await Promise.allSettled(t.map(([,n])=>ha("d"+n)))}function ql(){return Math.hypot(Tn-649,An-178.6)}var Xl=[1e5,1e5],Eo=0;async function ug(){let i=++Eo;Xl=[Tn,An],di.ready=!1;let e=Ni.buildings.filter(t=>Ao(t)<(Bt?242:158)).sort((t,n)=>Ao(t)-Ao(n)).map(t=>"d"+t[0]);ql()<200&&e.unshift("water"),ql()<80&&Bt&&e.push("foam"),e.unshift("props");try{async function t(){for(;i===Eo&&e.length;){let n=e.shift();await ha(n)}}if(await Promise.all([t(),t(),t()]),i!==Eo)return;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(i===Eo){di.ready=!0;for(let n of Ni.buildings){let s="d"+n[0],r=Li[s];if(!(!r||Ao(n)<(Bt?350:230))){for(let a of r.children)a.geometry.dispose(),delete or[a.name];di.decoded-=r.userData.bytes,Di.remove(r),delete Li[s],Co.delete(s)}}}}))}catch(t){lg(t)}}var fg=0,dg=0,pg=new Un,my=new De,xf=new Vt;function tg(i,e,t){return xf.center.set(i[1],t,-i[2]),xf.radius=e,pg.intersectsSphere(xf)}function gy(){fg=tn.yaw,dg=tn.pitch,ar.updateMatrixWorld(),pg.setFromProjectionMatrix(my.multiplyMatrices(ar.projectionMatrix,ar.matrixWorldInverse));for(let e of Object.values(or))e.buf&&(e.buf.count=0);for(let e of Ni.trees){let t=(e[1]-Tn)**2+(e[2]-An)**2;if(t>(Bt?310:200)**2||t>(Bt?60:10)**2&&!tg(e,11+.08*Math.sqrt(t),5))continue;let n=t<(Bt?30:10)**2&&Co.has("props")?"t":t<(Bt?94:46)**2?"m":"l";eg(n+e[0],e)}if(Co.has("props"))for(let e of Ni.props)Tu(e,Tn,An,Bt)||(e[1]-Tn)**2+(e[2]-An)**2<(Bt?72:42)**2&&(Bt||tg(e,8,1))&&eg("p"+e[0],e);for(let e of Object.values(or))if(e.buf){let t=e.buf;t.visible=t.count>0,t.visible&&(t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,16*t.count),t.instanceMatrix.needsUpdate=!0)}for(let e of Ni.buildings){let t=Ao(e);or["b"+e[0]].visible=t<(Bt?490:350);let n=Li["d"+e[0]];n&&(n.visible=t<(Bt?225:142))}let i=Li.d42?.visible&&Math.hypot(Tn+23.23,An+150.49)<136;i&&!Es&&(Es=qp(),Di.add(Es)),Es&&(Es.visible=!!i,Li.d42||(Di.remove(Es),Es.userData.dispose(),Es=null)),Li.water&&(Li.water.visible=ql()<200),Li.foam&&(Li.foam.visible=Bt&&ql()<77),ua=!1,sg=Tn,rg=An}function by(i){Bt=i,ss.resize(Bt),ua=!0,ss.refresh(),ag&&hn.id==="qianwei"&&ug()}function mg(i){let e=Math.min(.065,(i-Jm)/1e3);Jm=i,tn.update(i/1e3,e),Tn=tn.x,An=tn.y,hn.id==="qianwei"?((Tn-Xl[0])**2+(An-Xl[1])**2>14**2&&ug(),(ua||Math.abs(tn.yaw-fg)+Math.abs(tn.pitch-dg)>.053||(Tn-sg)**2+(An-rg)**2>1e-4)&&gy(),cg(tn),_f.update(Tn,An,i/1e3,Bt,tn.active),og.update(i/1e3,Bt)):(hn.root.userData.update?.(ar,Bt),hn.people.update?.(Tn,An,i/1e3,Bt,tn.active),di.ready=!0);let t=hn.level?null:hn.bikes;t?.update(Tn,An,Bt,tn.bikeLimit),hn.id==="qianwei"&&(Zm??=Ip({ren:la,scene:Wl,root:Di,cam:ar,light:ss,models:or}),Zm(i/1e3,Bt));let n=ss.draw(i/1e3,tn.ink);di.first||(di.first=performance.now(),rr("boot").stopLines(),rr("boot").remove(),ag=!0),di.current={...n,x:Tn,y:An,parked:t?.count||0,campus:hn.id,level:hn.level?.id||null,spot:rr("spot").textContent,geometries:la.info.memory.geometries,interact:tn.target?.id,active:tn.active,seat:!!tn.seat},++bf&&i-gf>=650&&(rr("debug").innerHTML=Math.round(bf*1e3/(i-gf))+" FPS \xB7 "+(n.tri/1e4).toFixed(0)+" \u4E07\u4E09\u89D2\u5F62<br>"+n.calls+" \u6B21\u7ED8\u5236 \xB7 "+(hn.id==="chaoyang"?hn.root.userData.nodes.toLocaleString()+" \u4E2A\u6784\u4EF6":(di.decoded/1e6).toFixed(1)+" MB \u51E0\u4F55"),gf=i,bf=0),requestAnimationFrame(mg)}var Ro=i=>yf(i+".json").then(e=>JSON.parse(new TextDecoder().decode(e)));async function xy(i){let[e,t,n,s]=await Promise.all([Ro("scene"),Ro("places"),Ro("colliders"),i,ha("base"),ha("props"),ha("water")]);Ni=e,Hp(n);let r=Rl(Ni,n,s),a=Il(Di,s);return To=r(),_f=Ll(Di,Ni,kl,To),cg=Np(Di,To,t),Bm(Ym,To),{id:"qianwei",root:Di,parking:r,bikes:a,data:Ni,places:t,people:_f,hosts:kl,collision:To,views:Ym,prepare:hg}}var Hl=new Map,vf;async function vy(i){vf??=Ro("parking").catch(t=>{throw vf=null,t});let e=vf.then(t=>t[i]);return i==="chaoyang"?im(yf,Ro,e):xy(e)}async function ng(i,e){Hl.has(i)||Hl.set(i,vy(i).catch(s=>{throw Hl.delete(i),s}));let t=await Hl.get(i),n=t.levels?.find(s=>s.id===e);return n?hn?.level===n?hn:t.loadLevel(n):t}function ig(i){hn!==i&&(++Eo,hn&&(Wl.remove(hn.root),hn.level&&hn.root.userData.dispose()),hn=i,Wl.add(i.root),ss.interior(!!i.level,i.id==="chaoyang"),di.ready=!1,Xl=[1e5,1e5],ua=!0)}async function _y(){la=new wl({powerPreference:"high-performance",preserveDrawingBuffer:!0}),document.body.prepend(la.domElement),ss=em(la,Wl,ar);let i=km(Rs),e=await ng(i,Rs.get("floor"));ig(e),tn=zm({ren:la,cam:ar,light:ss,world:e,quality:by,high:Bt,getWorld:ng,activate:ig,overrideQuality:Rs.has("quality")});let t=Rs.has("view")?Number(Rs.get("view")):NaN,n=tn.start(t,Rs);i==="qianwei"&&(n===Jr?await ha("d42"):await hg(tn.x,tn.y)),window.onresize=()=>{ss.resize(Bt),ua=!0},requestAnimationFrame(mg)}_y().catch(lg);})();

/*
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

MIT License

Copyright (c) 2016-2026 Arseny Kapoulkine

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/