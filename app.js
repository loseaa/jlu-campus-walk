(()=>{var Ps=["\u65E5\u65B0\u697C",-48.04,-76.22,-43.21,-113.33,.254],cr=8;function vf(i,e,t,n,s,r,a,o,c=2100){let l=Math.min(i.width/e,i.height/t),h=(n-i.left-i.width/2)/l,d=(s-i.top-i.height/2)/l;if(Math.abs(h)>e/2||Math.abs(d)>t/2)return null;let u=e/c*r;return[a+h/u,o-d/u]}function yf(i,e,t,n=()=>!1){if(!Number.isFinite(e)||!Number.isFinite(t)||!i.inCampus(e,t))return null;let s=(r,a)=>i.isFree(r,a,.4)&&!n(r,a);if(s(e,t))return{x:e,y:t,adjusted:!1};for(let r=.6;r<=90;r+=r<4?.42:1.1){let a=Math.min(128,Math.max(12,Math.ceil(r*3.2))),o;for(let c=0;c<a;c++){let l=c*Math.PI*2/a,h=e+r*Math.cos(l),d=t+r*Math.sin(l);if(!s(h,d))continue;let u={x:h,y:d,adjusted:!0};if(i.ground(h,d)>.06)return u;o||(o=u)}if(o)return o}return null}var hd=0,Rh=1,ud=2;var qs=1,fd=2,zr=3,yi=0,pn=1,Wt=2,Xs=0,Gr=1,Ch=2,Ph=3,Ih=4,dd=5;var Ks=100,pd=101,md=102,gd=103,bd=104,xd=200,_d=201,vd=202,yd=203,Lh=204,Dh=205,Md=206,Sd=207,wd=208,Td=209,Ad=210,Ed=211,Rd=212,Cd=213,Pd=214,ic=0,sc=1,rc=2,wr=3,ac=4,oc=5,cc=6,lc=7,Rc=0,Id=1,Ld=2,Mi=0,Nh=1,Fh=2,Uh=3,Oh=4,kh=5,Bh=6,zh=7,mh="attached",Dd="detached",Gh=300,js=301,Vr=302,Cc=303,Pc=304,Zn=1e3,Yn=1001,Tr=1002,Ht=1003,Ic=1004;var Ys=1005;var wt=1006,Hr=1007;var Nn=1008,Vh=1008,Fn=1009,Hh=1010,Wh=1011,Wr=1012,Lc=1013,Hn=1014,Wn=1015,ui=1016,Dc=1017,Nc=1018,Js=1020,qh=35902,Xh=35899,Kh=1021,jh=1022,Un=1023,Vi=1026,Yi=1027,Fc=1028,Uc=1029,gs=1030,Oc=1031;var kc=1033,Ja=33776,Za=33777,Qa=33778,$a=33779,Bc=35840,zc=35841,Gc=35842,Vc=35843,Hc=36196,Wc=37492,qc=37496,Xc=37488,Kc=37489,eo=37490,jc=37491,Yc=37808,Jc=37809,Zc=37810,Qc=37811,$c=37812,el=37813,tl=37814,nl=37815,il=37816,sl=37817,rl=37818,al=37819,ol=37820,cl=37821,ll=36492,hl=36494,ul=36495,fl=36283,dl=36284,to=36285,pl=36286;var Us=2300,Os=2301,tc=2302,gh=2303,bh=2400,xh=2401,_h=2402,Nd=2500;var Yh=0,no=1,qr=2,Fd=3200;var io=0,Ud=1,Ji="",Vt="srgb",Tn="srgb-linear",Aa="linear",Mt="srgb";var nc=7680;var Od=519,kd=512,Bd=513,zd=514,Jh=515,Gd=516,Vd=517,Zh=518,Qh=519,$h=35044,Cn=35048;var eu="300 es",Jn=2e3,Ar=2001;function hg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ug(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){let i=Er("canvas");return i.style.display="block",i}var Mf={},Rr=null;function Ea(...i){let e="THREE."+i.shift();Rr?Rr("log",e,...i):console.log(e,...i)}function Wd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=Wd(i);let e="THREE."+i.shift();if(Rr)Rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=Wd(i);let e="THREE."+i.shift();if(Rr)Rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fs(...i){let e=i.join(" ");e in Mf||(Mf[e]=!0,Ge(...i))}function qd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xd={[ic]:ic,[rc]:cc,[ac]:ac,[wr]:oc,[sc]:sc,[cc]:rc,[lc]:lc,[oc]:wr},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=1234567,wa=Math.PI/180,ks=180/Math.PI;function Si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function tu(i,e){return(i%e+e)%e}function fg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function dg(i,e,t){return i!==e?(t-i)/(e-i):0}function Ta(i,e,t){return(1-t)*i+t*e}function pg(i,e,t,n){return Ta(i,e,1-Math.exp(-t*n))}function mg(i,e=1){return e-Math.abs(tu(i,e*2)-e)}function gg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _g(i,e){return i+Math.random()*(e-i)}function vg(i){return i*(.5-Math.random())}function yg(i){i!==void 0&&(Sf=i);let e=Sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mg(i){return i*wa}function Sg(i){return i*ks}function wg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Tg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ag(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*x,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*x,o*l);break;case"ZYZ":i.set(c*x,c*p,o*h,o*l);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function iu(i,e){if(e.constructor===Float32Array)return i;let t=ml(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function su(i,e){if(e.constructor===Float32Array)return i;let t=ml(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var gl={DEG2RAD:wa,RAD2DEG:ks,generateUUID:Si,clamp:ft,euclideanModulo:tu,mapLinear:fg,inverseLerp:dg,lerp:Ta,damp:pg,pingpong:mg,smoothstep:gg,smootherstep:bg,randInt:xg,randFloat:_g,randFloatSpread:vg,seededRandom:yg,degToRad:Mg,radToDeg:Sg,isPowerOfTwo:wg,ceilPowerOfTwo:Tg,floorPowerOfTwo:nu,setQuaternionFromProperEuler:Ag,normalize:su,denormalize:iu},Ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],x=r[a+2],S=r[a+3];if(d!==S||c!==u||l!==p||h!==x){let m=c*u+l*p+h*x+d*S;m<0&&(u=-u,p=-p,x=-x,S=-S,m=-m);let f=1-o;if(m<.9995){let g=Math.acos(m),v=Math.sin(g);f=Math.sin(f*g)/v,o=Math.sin(o*g)/v,c=c*f+u*o,l=l*f+p*o,h=h*f+x*o,d=d*f+S*o}else{c=c*f+u*o,l=l*f+p*o,h=h*f+x*o,d=d*f+S*o;let g=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=g,l*=g,h*=g,d*=g}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+h*d+c*p-l*u,e[t+1]=c*x+h*u+l*d-o*p,e[t+2]=l*x+h*p+o*u-c*d,e[t+3]=h*x-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*x,this._y=l*p*d-u*h*x,this._z=l*h*x+u*p*d,this._w=l*h*d-u*p*x;break;case"YXZ":this._x=u*h*d+l*p*x,this._y=l*p*d-u*h*x,this._z=l*h*x-u*p*d,this._w=l*h*d+u*p*x;break;case"ZXY":this._x=u*h*d-l*p*x,this._y=l*p*d+u*h*x,this._z=l*h*x+u*p*d,this._w=l*h*d-u*p*x;break;case"ZYX":this._x=u*h*d-l*p*x,this._y=l*p*d+u*h*x,this._z=l*h*x-u*p*d,this._w=l*h*d+u*p*x;break;case"YZX":this._x=u*h*d+l*p*x,this._y=l*p*d+u*h*x,this._z=l*h*x-u*p*d,this._w=l*h*d-u*p*x;break;case"XZY":this._x=u*h*d-l*p*x,this._y=l*p*d-u*h*x,this._z=l*h*x+u*p*d,this._w=l*h*d+u*p*x;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new H,wf=new Ot,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],x=n[8],S=s[0],m=s[3],f=s[6],g=s[1],v=s[4],_=s[7],M=s[2],T=s[5],b=s[8];return r[0]=a*S+o*g+c*M,r[3]=a*m+o*v+c*T,r[6]=a*f+o*_+c*b,r[1]=l*S+h*g+d*M,r[4]=l*m+h*v+d*T,r[7]=l*f+h*_+d*b,r[2]=u*S+p*g+x*M,r[5]=u*m+p*v+x*T,r[8]=u*f+p*_+x*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,x=t*d+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=d*S,e[1]=(s*l-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=p*S,e[7]=(n*c-l*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(e,t)),this}rotate(e){return Fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-e)),this}translate(e,t){return Fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new et,Tf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eg(){let i={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?Aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tn]:{primaries:e,whitePoint:n,transfer:Aa,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var rt=Eg();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,hc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=Er("canvas")),lr.width=e.width,lr.height=e.height;let s=lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rg=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kl(s[a].image)):r.push(Kl(s[a]))}else r=Kl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Cg=0,jl=new H,tn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=wt,a=Nn,o=Un,c=Fn,l=i.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Si(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jl).x}get height(){return this.source.getSize(jl).y}get depth(){return this.source.getSize(jl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Gh;tn.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],x=c[9],S=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(p+1)/2,M=(f+1)/2,T=(h+u)/4,b=(d+S)/4,y=(x+m)/4;return v>_&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=b/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=y/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=b/r,s=y/r),this.set(n,s,r,t),this}let g=Math.sqrt((m-x)*(m-x)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(m-x)/g,this.y=(d-S)/g,this.z=(u-h)/g,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uc=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends uc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ra=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fc=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,d,u,p,x,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,p,x,S,m)}set(e,t,n,s,r,a,o,c,l,h,d,u,p,x,S,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=x,f[11]=S,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,x=o*h,S=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+x*l,t[5]=u-S*l,t[9]=-o*c,t[2]=S-u*l,t[6]=x+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,x=l*h,S=l*d;t[0]=u+S*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-x,t[6]=S+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,x=l*h,S=l*d;t[0]=u-S*o,t[4]=-a*d,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*d,x=o*h,S=o*d;t[0]=c*h,t[4]=x*l-p,t[8]=u*l+S,t[1]=c*d,t[5]=S*l+u,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,x=o*c,S=o*l;t[0]=c*h,t[4]=S-u*d,t[8]=x*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+x,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*c,p=a*l,x=o*c,S=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+S,t[5]=a*h,t[9]=p*d-x,t[2]=x*d-p,t[6]=o*h,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pg,e,Ig)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),os.crossVectors(n,Bn),os.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),os.crossVectors(n,Bn)),os.normalize(),Po.crossVectors(Bn,os),s[0]=os.x,s[4]=Po.x,s[8]=Bn.x,s[1]=os.y,s[5]=Po.y,s[9]=Bn.y,s[2]=os.z,s[6]=Po.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],x=n[2],S=n[6],m=n[10],f=n[14],g=n[3],v=n[7],_=n[11],M=n[15],T=s[0],b=s[4],y=s[8],E=s[12],w=s[1],C=s[5],P=s[9],L=s[13],I=s[2],B=s[6],O=s[10],k=s[14],Z=s[3],X=s[7],z=s[11],Y=s[15];return r[0]=a*T+o*w+c*I+l*Z,r[4]=a*b+o*C+c*B+l*X,r[8]=a*y+o*P+c*O+l*z,r[12]=a*E+o*L+c*k+l*Y,r[1]=h*T+d*w+u*I+p*Z,r[5]=h*b+d*C+u*B+p*X,r[9]=h*y+d*P+u*O+p*z,r[13]=h*E+d*L+u*k+p*Y,r[2]=x*T+S*w+m*I+f*Z,r[6]=x*b+S*C+m*B+f*X,r[10]=x*y+S*P+m*O+f*z,r[14]=x*E+S*L+m*k+f*Y,r[3]=g*T+v*w+_*I+M*Z,r[7]=g*b+v*C+_*B+M*X,r[11]=g*y+v*P+_*O+M*z,r[15]=g*E+v*L+_*k+M*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14],x=e[3],S=e[7],m=e[11],f=e[15],g=c*p-l*u,v=o*p-l*d,_=o*u-c*d,M=a*p-l*h,T=a*u-c*h,b=a*d-o*h;return t*(S*g-m*v+f*_)-n*(x*g-m*M+f*T)+s*(x*v-S*M+f*b)-r*(x*_-S*T+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],x=e[12],S=e[13],m=e[14],f=e[15],g=t*o-n*a,v=t*c-s*a,_=t*l-r*a,M=n*c-s*o,T=n*l-r*o,b=s*l-r*c,y=h*S-d*x,E=h*m-u*x,w=h*f-p*x,C=d*m-u*S,P=d*f-p*S,L=u*f-p*m,I=g*L-v*P+_*C+M*w-T*E+b*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return e[0]=(o*L-c*P+l*C)*B,e[1]=(s*P-n*L-r*C)*B,e[2]=(S*b-m*T+f*M)*B,e[3]=(u*T-d*b-p*M)*B,e[4]=(c*w-a*L-l*E)*B,e[5]=(t*L-s*w+r*E)*B,e[6]=(m*_-x*b-f*v)*B,e[7]=(h*b-u*_+p*v)*B,e[8]=(a*P-o*w+l*y)*B,e[9]=(n*w-t*P-r*y)*B,e[10]=(x*T-S*_+f*g)*B,e[11]=(d*_-h*T-p*g)*B,e[12]=(o*E-a*C-c*y)*B,e[13]=(t*C-n*E+s*y)*B,e[14]=(S*v-x*M-m*g)*B,e[15]=(h*M-d*v+u*g)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,x=r*d,S=a*h,m=a*d,f=o*d,g=c*l,v=c*h,_=c*d,M=n.x,T=n.y,b=n.z;return s[0]=(1-(S+f))*M,s[1]=(p+_)*M,s[2]=(x-v)*M,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(u+f))*T,s[6]=(m+g)*T,s[7]=0,s[8]=(x+v)*b,s[9]=(m-g)*b,s[10]=(1-(u+S))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),c=hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let l=1/a,h=1/o,d=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,t.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Jn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),x,S;if(c)x=r/(a-r),S=a*r/(a-r);else if(o===Jn)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Ar)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Jn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),x,S;if(c)x=1/(a-r),S=a/(a-r);else if(o===Jn)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===Ar)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new H,si=new Fe,Pg=new H(0,0,0),Ig=new H(1,1,1),os=new H,Po=new H,Bn=new H,Ef=new Fe,Rf=new Ot,Qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ef,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lg=0,Cf=new H,ur=new Ot,Fi=new Fe,Io=new H,ma=new H,Dg=new H,Ng=new Ot,Pf=new H(1,0,0),If=new H(0,1,0),Lf=new H(0,0,1),Df={type:"added"},Fg={type:"removed"},fr={type:"childadded",child:null},Yl={type:"childremoved",child:null},Et=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Qn,n=new Ot,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new et}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(Pf,e)}rotateY(e){return this.rotateOnAxis(If,e)}rotateZ(e){return this.rotateOnAxis(Lf,e)}translateOnAxis(e,t){return Cf.copy(e).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pf,e)}translateY(e){return this.translateOnAxis(If,e)}translateZ(e){return this.translateOnAxis(Lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Io.copy(e):Io.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(ma,Io,this.up):Fi.lookAt(Io,ma,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Fi),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Df),fr.child=e,this.dispatchEvent(fr),fr.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fg),Yl.child=e,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Df),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,Dg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Ng,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new H(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ug={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),f=this._getHandJoint(l,S);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,x=.005;l.inputState.pinching&&u>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ug)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function Jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=tu(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jl(a,r,e+1/3),this.g=Jl(a,r,e),this.b=Jl(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Kd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return rt.workingToColorSpace(bn.copy(this),e),Math.round(ft(bn.r*255,0,255))*65536+Math.round(ft(bn.g*255,0,255))*256+Math.round(ft(bn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Vt){rt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(Lo);let n=Ta(cs.h,Lo.h,t),s=Ta(cs.s,Lo.s,t),r=Ta(cs.l,Lo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ne;Ne.NAMES=Kd;var Ca=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Bs=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new H,Ui=new H,Zl=new H,Oi=new H,dr=new H,pr=new H,Nf=new H,Ql=new H,$l=new H,eh=new H,th=new Tt,nh=new Tt,ih=new Tt,ds=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),Ui.subVectors(n,t),Zl.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(Ui),c=ri.dot(Zl),l=Ui.dot(Ui),h=Ui.dot(Zl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,x=(a*h-o*c)*u;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(a,Oi.y),c.addScaledVector(o,Oi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(th,r.x),a.addScaledVector(nh,r.y),a.addScaledVector(ih,r.z),a}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),Ui.subVectors(e,t),ri.cross(Ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ri.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,n),pr.subVectors(r,n),Ql.subVectors(e,n);let c=dr.dot(Ql),l=pr.dot(Ql);if(c<=0&&l<=0)return t.copy(n);$l.subVectors(e,s);let h=dr.dot($l),d=pr.dot($l);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(dr,a);eh.subVectors(e,r);let p=dr.dot(eh),x=pr.dot(eh);if(x>=0&&p<=x)return t.copy(r);let S=p*l-c*x;if(S<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(pr,o);let m=h*x-p*d;if(m<=0&&d-h>=0&&p-x>=0)return Nf.subVectors(r,s),o=(d-h)/(d-h+(p-x)),t.copy(s).addScaledVector(Nf,o);let f=1/(m+S+u);return a=S*f,o=u*f,t.copy(n).addScaledVector(dr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),No.subVectors(this.max,ga),mr.subVectors(e.a,ga),gr.subVectors(e.b,ga),br.subVectors(e.c,ga),ls.subVectors(gr,mr),hs.subVectors(br,gr),Is.subVectors(mr,br);let t=[0,-ls.z,ls.y,0,-hs.z,hs.y,0,-Is.z,Is.y,ls.z,0,-ls.x,hs.z,0,-hs.x,Is.z,0,-Is.x,-ls.y,ls.x,0,-hs.y,hs.x,0,-Is.y,Is.x,0];return!sh(t,mr,gr,br,No)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,mr,gr,br,No))?!1:(Fo.crossVectors(ls,hs),t=[Fo.x,Fo.y,Fo.z],sh(t,mr,gr,br,No))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new H,new H,new H,new H,new H,new H,new H,new H],ai=new H,Do=new dn,mr=new H,gr=new H,br=new H,ls=new H,hs=new H,Is=new H,ga=new H,No=new H,Fo=new H,Ls=new H;function sh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ls.fromArray(i,r);let o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),c=e.dot(Ls),l=t.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var jt=new H,Uo=new Ze,Og=0,Lt=class extends bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Og++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$h,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?ml(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):iu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):su(e,this.array)}};var Pa=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ia=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kg=new dn,ba=new H,rh=new H,Jt=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);let t=ba.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ba,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(rh)),this.expandByPoint(ba.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bg=0,jn=new Fe,ah=new Et,xr=new H,zn=new dn,xa=new dn,hn=new H,At=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hg(e)?Ia:Pa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(zn.min,xa.min),zn.expandByPoint(hn),hn.addVectors(zn.max,xa.max),zn.expandByPoint(hn)):(zn.expandByPoint(xa.min),zn.expandByPoint(xa.max))}zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)hn.fromBufferAttribute(o,l),c&&(xr.fromBufferAttribute(e,l),hn.add(xr)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new H,c[E]=new H;let h=new H,d=new H,u=new H,p=new Ze,x=new Ze,S=new Ze,m=new H,f=new H;function g(E,w,C){l[E]=l[w]=l[C]=1,h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,C),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,w),S.fromBufferAttribute(r,C),d.sub(h),u.sub(h),x.sub(p),S.sub(p);let P=1/(x.x*S.y-S.x*x.y);isFinite(P)&&(m.copy(d).multiplyScalar(S.y).addScaledVector(u,-x.y).multiplyScalar(P),f.copy(u).multiplyScalar(x.x).addScaledVector(d,-S.x).multiplyScalar(P),o[E].add(m),o[w].add(m),o[C].add(m),c[E].add(f),c[w].add(f),c[C].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,w=v.length;E<w;++E){let C=v[E],P=C.start,L=C.count;for(let I=P,B=P+L;I<B;I+=3)g(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new H,M=new H,T=new H,b=new H;function y(E){T.fromBufferAttribute(s,E),b.copy(T);let w=o[E];_.copy(w),_.sub(T.multiplyScalar(T.dot(w))).normalize(),M.crossVectors(b,w);let P=M.dot(c[E])<0?-1:1;a.setXYZW(E,_.x,_.y,_.z,P)}for(let E=0,w=n.count;E<w;++E)l[E]&&y(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,h=new H,d=new H;if(e)for(let u=0,p=e.count;u<p;u+=3){let x=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,x=0;for(let S=0,m=c.length;S<m;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*h;for(let f=0;f<h;f++)u[x++]=l[p++]}return new Lt(u,h,d)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$h,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ff(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var wn=new H,Dr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ml(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):iu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):su(e,this.data.array)}},oh=new H,zg=new H,Gg=new et,oi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=oh.subVectors(n,t).cross(zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gg.getNormalMatrix(e),s=this.coplanarPoint(oh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vg=0,En=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Gr,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Dh,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nc,this.stencilZFail=nc,this.stencilZPass=nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Bi=new H,ch=new H,Oo=new H,ko=new H,ps=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ch.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),ko.copy(this.origin).sub(ch);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Oo),o=ko.dot(this.direction),c=-ko.dot(Oo),l=ko.lengthSq(),h=Math.abs(1-a*a),d,u,p,x;if(h>0)if(d=a*c-o,u=a*o-c,x=r*h,d>=0)if(u>=-x)if(u<=x){let S=1/h;d*=S,u*=S,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=x?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ch).addScaledVector(Oo,u),p}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,x=t.x-a.x,S=t.y-a.y,m=t.z-a.z,f=n.x-a.x,g=n.y-a.y,v=n.z-a.z,_=Math.abs(c),M=Math.abs(l),T=Math.abs(h),b,y,E,w,C,P,L,I,B,O,k,Z;if(_>=M&&_>=T?(E=c,P=d,B=x,Z=f,c>=0?(b=l,y=h,w=u,C=p,L=S,I=m,O=g,k=v):(b=h,y=l,w=p,C=u,L=m,I=S,O=v,k=g)):M>=T?(E=l,P=u,B=S,Z=g,l>=0?(b=h,y=c,w=p,C=d,L=m,I=x,O=v,k=f):(b=c,y=h,w=d,C=p,L=x,I=m,O=f,k=v)):(E=h,P=p,B=m,Z=v,h>=0?(b=c,y=l,w=d,C=u,L=x,I=S,O=f,k=g):(b=l,y=c,w=u,C=d,L=S,I=x,O=g,k=f)),E===0)return null;let X=b/E,z=y/E,Y=1/E,ue=w-X*P,Me=C-z*P,Q=L-X*B,J=I-z*B,ne=O-X*Z,de=k-z*Z,ae=ne*J-de*Q,ge=ue*de-Me*ne,We=Q*Me-J*ue;if(s){if(ae<0||ge<0||We<0)return null}else if((ae<0||ge<0||We<0)&&(ae>0||ge>0||We>0))return null;let Pe=ae+ge+We;if(Pe===0)return null;let Le=Y*(ae*P+ge*B+We*Z);return(Pe>0?Le<0:Le>0)?null:this.at(Le/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uf=new Fe,Ds=new ps,Bo=new Jt,Of=new H,zo=new H,Go=new H,Vo=new H,lh=new H,Ho=new H,kf=new H,Wo=new H,Nt=class extends Et{constructor(e=new At,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(lh.fromBufferAttribute(d,e),a?Ho.addScaledVector(lh,h):Ho.addScaledVector(lh.sub(t),h))}t.add(Ho)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(Bo.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Bo,Of)===null||Ds.origin.distanceToSquared(Of)>(e.far-e.near)**2))&&(Uf.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(Uf),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){let m=u[x],f=a[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=g,M=v;_<M;_+=3){let T=o.getX(_),b=o.getX(_+1),y=o.getX(_+2);s=qo(this,f,e,n,l,h,d,T,b,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=x,f=S;m<f;m+=3){let g=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);s=qo(this,a,e,n,l,h,d,g,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){let m=u[x],f=a[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=g,M=v;_<M;_+=3){let T=_,b=_+1,y=_+2;s=qo(this,f,e,n,l,h,d,T,b,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let m=x,f=S;m<f;m+=3){let g=m,v=m+1,_=m+2;s=qo(this,a,e,n,l,h,d,g,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Hg(i,e,t,n,s,r,a,o){let c;if(e.side===pn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===yi,o),c===null)return null;Wo.copy(o),Wo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Wo);return l<t.near||l>t.far?null:{distance:l,point:Wo.clone(),object:i}}function qo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,zo),i.getVertexPosition(c,Go),i.getVertexPosition(l,Vo);let h=Hg(i,e,t,n,zo,Go,Vo,kf);if(h){let d=new H;ds.getBarycoord(kf,zo,Go,Vo,d),s&&(h.uv=ds.getInterpolatedAttribute(s,o,c,l,d,new Ze)),r&&(h.uv1=ds.getInterpolatedAttribute(r,o,c,l,d,new Ze)),a&&(h.normal=ds.getInterpolatedAttribute(a,o,c,l,d,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new H,materialIndex:0};ds.getNormal(zo,Go,Vo,u.normal),h.face=u,h.barycoord=d}return h}var _a=new Tt,Bf=new Tt,zf=new Tt,Wg=new Tt,Gf=new Fe,Xo=new H,hh=new Jt,Vf=new Fe,uh=new ps,La=class extends Nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mh,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xo),this.boundingBox.expandByPoint(Xo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xo),this.boundingSphere.expandByPoint(Xo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hh.copy(this.boundingSphere),hh.applyMatrix4(s),e.ray.intersectsSphere(hh)!==!1&&(Vf.copy(s).invert(),uh.copy(e.ray).applyMatrix4(Vf),!(this.boundingBox!==null&&uh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,uh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Bf.fromBufferAttribute(s.attributes.skinIndex,e),zf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(_a.copy(t),t.set(0,0,0,0)):(_a.set(t.x,t.y,t.z,1),t.set(0,0,0)),_a.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=zf.getComponent(r);if(a!==0){let o=Bf.getComponent(r);Gf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Wg.copy(_a).applyMatrix4(Gf),a)}}return t.isVector4&&(t.w=_a.w),t.applyMatrix4(this.bindMatrixInverse)}},Nr=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},xn=class extends tn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ht,h=Ht,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hf=new Fe,qg=new Fe,Da=class i{constructor(e=[],t=[]){this.uuid=Si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:qg;Hf.multiplyMatrices(o,t[r]),Hf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new xn(t,e,e,Un,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new Nr),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ln=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new Fe,Wf=new Fe,Ko=[],qf=new dn,Xg=new Fe,va=new Nt,ya=new Jt,kt=class extends Nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ln(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),qf.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(qf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),ya.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),e.ray.intersectsSphere(ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),Wf.multiplyMatrices(n,_r),va.matrixWorld=Wf,va.raycast(e,Ko);for(let a=0,o=Ko.length;a<o;a++){let c=Ko[a];c.instanceId=r,c.object=this,t.push(c)}Ko.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ln(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xn(new Float32Array(s*this.count),s,this.count,Fc,Wn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ns=new Jt,Kg=new Ze(.5,.5),jo=new H,$n=class{constructor(e=new oi,t=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],p=r[7],x=r[8],S=r[9],m=r[10],f=r[11],g=r[12],v=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-a,p-h,f-x,M-g).normalize(),s[1].setComponents(l+a,p+h,f+x,M+g).normalize(),s[2].setComponents(l+o,p+d,f+S,M+v).normalize(),s[3].setComponents(l-o,p-d,f-S,M-v).normalize(),n)s[4].setComponents(c,u,m,_).normalize(),s[5].setComponents(l-c,p-u,f-m,M-_).normalize();else if(s[4].setComponents(l-c,p-u,f-m,M-_).normalize(),t===Jn)s[5].setComponents(l+c,p+u,f+m,M+_).normalize();else if(t===Ar)s[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=Kg.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(jo.x=s.normal.x>0?e.max.x:e.min.x,jo.y=s.normal.y>0?e.max.y:e.min.y,jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xf=new Fe,dc=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $n),n[s].setFromProjectionMatrix(Xf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $n),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fr=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pc=new H,mc=new H,Kf=new Fe,Ma=new ps,Yo=new Jt,fh=new H,jf=new H,zs=class extends Et{constructor(e=new At,t=new Fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)pc.fromBufferAttribute(t,s-1),mc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=pc.distanceTo(mc);e.setAttribute("lineDistance",new lt(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;Kf.copy(s).invert(),Ma.copy(e.ray).applyMatrix4(Kf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let S=p,m=x-1;S<m;S+=l){let f=h.getX(S),g=h.getX(S+1),v=Jo(this,e,Ma,c,f,g,S);v&&t.push(v)}if(this.isLineLoop){let S=h.getX(x-1),m=h.getX(p),f=Jo(this,e,Ma,c,S,m,x-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let S=p,m=x-1;S<m;S+=l){let f=Jo(this,e,Ma,c,S,S+1,S);f&&t.push(f)}if(this.isLineLoop){let S=Jo(this,e,Ma,c,x-1,p,x-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(pc.fromBufferAttribute(o,s),mc.fromBufferAttribute(o,r),t.distanceSqToSegment(pc,mc,fh,jf)>n)return;fh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fh);if(!(l<e.near||l>e.far))return{distance:l,point:jf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Yf=new H,Jf=new H,Na=class extends zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Yf.fromBufferAttribute(t,s),Jf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yf.distanceTo(Jf);e.setAttribute("lineDistance",new lt(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fa=class extends zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ur=class extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zf=new Fe,vh=new ps,Zo=new Jt,Qo=new H,Ua=class extends Et{constructor(e=new At,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;Zf.copy(s).invert(),vh.copy(e.ray).applyMatrix4(Zf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=u,S=p;x<S;x++){let m=l.getX(x);Qo.fromBufferAttribute(d,m),Qf(Qo,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=u,S=p;x<S;x++)Qo.fromBufferAttribute(d,x),Qf(Qo,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qf(i,e,t,n,s,r,a){let o=vh.distanceSqToPoint(i);if(o<t){let c=new H;vh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Oa=class extends tn{constructor(e=[],t=js,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ka=class extends tn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends tn{constructor(e,t,n=Hn,s,r,a,o=Ht,c=Ht,l,h=Vi,d=1){if(h!==Vi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ba=class extends ci{constructor(e,t=Hn,n=js,s,r,a=Ht,o=Ht,c,l=Vi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},za=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ei=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2));function x(S,m,f,g,v,_,M,T,b,y,E){let w=_/b,C=M/y,P=_/2,L=M/2,I=T/2,B=b+1,O=y+1,k=0,Z=0,X=new H;for(let z=0;z<O;z++){let Y=z*C-L;for(let ue=0;ue<B;ue++){let Me=ue*w-P;X[S]=Me*g,X[m]=Y*v,X[f]=I,l.push(X.x,X.y,X.z),X[S]=0,X[m]=0,X[f]=T>0?1:-1,h.push(X.x,X.y,X.z),d.push(ue/b),d.push(1-z/y),k+=1}}for(let z=0;z<y;z++)for(let Y=0;Y<b;Y++){let ue=u+Y+B*z,Me=u+Y+B*(z+1),Q=u+(Y+1)+B*(z+1),J=u+(Y+1)+B*z;c.push(ue,Me,J),c.push(Me,Q,J),Z+=6}o.addGroup(p,Z,E),p+=Z,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xi=class i extends At{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],x=0,S=[],m=n/2,f=0;g(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(p,2));function g(){let _=new H,M=new H,T=0,b=(t-e)/n;for(let y=0;y<=r;y++){let E=[],w=y/r,C=w*(t-e)+e;for(let P=0;P<=s;P++){let L=P/s,I=L*c+o,B=Math.sin(I),O=Math.cos(I);M.x=C*B,M.y=-w*n+m,M.z=C*O,d.push(M.x,M.y,M.z),_.set(B,b,O).normalize(),u.push(_.x,_.y,_.z),p.push(L,1-w),E.push(x++)}S.push(E)}for(let y=0;y<s;y++)for(let E=0;E<r;E++){let w=S[E][y],C=S[E+1][y],P=S[E+1][y+1],L=S[E][y+1];(e>0||E!==0)&&(h.push(w,C,L),T+=3),(t>0||E!==r-1)&&(h.push(C,P,L),T+=3)}l.addGroup(f,T,0),f+=T}function v(_){let M=x,T=new Ze,b=new H,y=0,E=_===!0?e:t,w=_===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,m*w,0),u.push(0,w,0),p.push(.5,.5),x++;let C=x;for(let P=0;P<=s;P++){let I=P/s*c+o,B=Math.cos(I),O=Math.sin(I);b.x=E*O,b.y=m*w,b.z=E*B,d.push(b.x,b.y,b.z),u.push(0,w,0),T.x=B*.5+.5,T.y=O*.5*w+.5,p.push(T.x,T.y),x++}for(let P=0;P<s;P++){let L=M+P,I=C+P;_===!0?h.push(I,I+1,L):h.push(I+1,I,L),y+=3}l.addGroup(f,y,_===!0?1:2),f+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var gc=class i extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(g){let v=new H,_=new H,M=new H;for(let T=0;T<t.length;T+=3)p(t[T+0],v),p(t[T+1],_),p(t[T+2],M),c(v,_,M,g)}function c(g,v,_,M){let T=M+1,b=[];for(let y=0;y<=T;y++){b[y]=[];let E=g.clone().lerp(_,y/T),w=v.clone().lerp(_,y/T),C=T-y;for(let P=0;P<=C;P++)P===0&&y===T?b[y][P]=E:b[y][P]=E.clone().lerp(w,P/C)}for(let y=0;y<T;y++)for(let E=0;E<2*(T-y)-1;E++){let w=Math.floor(E/2);E%2===0?(u(b[y][w+1]),u(b[y+1][w]),u(b[y][w])):(u(b[y][w+1]),u(b[y+1][w+1]),u(b[y+1][w]))}}function l(g){let v=new H;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(g),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let g=new H;for(let v=0;v<r.length;v+=3){g.x=r[v+0],g.y=r[v+1],g.z=r[v+2];let _=m(g)/2/Math.PI+.5,M=f(g)/Math.PI+.5;a.push(_,1-M)}x(),d()}function d(){for(let g=0;g<a.length;g+=6){let v=a[g+0],_=a[g+2],M=a[g+4],T=Math.max(v,_,M),b=Math.min(v,_,M);T>.9&&b<.1&&(v<.2&&(a[g+0]+=1),_<.2&&(a[g+2]+=1),M<.2&&(a[g+4]+=1))}}function u(g){r.push(g.x,g.y,g.z)}function p(g,v){let _=g*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function x(){let g=new H,v=new H,_=new H,M=new H,T=new Ze,b=new Ze,y=new Ze;for(let E=0,w=0;E<r.length;E+=9,w+=6){g.set(r[E+0],r[E+1],r[E+2]),v.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),T.set(a[w+0],a[w+1]),b.set(a[w+2],a[w+3]),y.set(a[w+4],a[w+5]),M.copy(g).add(v).add(_).divideScalar(3);let C=m(M);S(T,w+0,g,C),S(b,w+2,v,C),S(y,w+4,_,C)}}function S(g,v,_,M){M<0&&g.x===1&&(a[v]=g.x-1),_.x===0&&_.z===0&&(a[v]=M/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function f(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ga=class i extends gc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Gn=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,p=[],x=[],S=[],m=[];for(let f=0;f<h;f++){let g=f*u-a;for(let v=0;v<l;v++){let _=v*d-r;x.push(_,-g,0),S.push(0,0,1),m.push(v/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let g=0;g<o;g++){let v=g+l*f,_=g+l*(f+1),M=g+1+l*(f+1),T=g+1+l*f;p.push(v,_,T),p.push(_,M,T)}this.setIndex(p),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(S,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var li=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new H,u=new H,p=[],x=[],S=[],m=[];for(let f=0;f<=n;f++){let g=[],v=f/n,_=a+v*o,M=e*Math.cos(_),T=Math.sqrt(e*e-M*M),b=0;f===0&&a===0?b=.5/t:f===n&&c===Math.PI&&(b=-.5/t);for(let y=0;y<=t;y++){let E=y/t,w=s+E*r;d.x=-T*Math.cos(w),d.y=M,d.z=T*Math.sin(w),x.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),m.push(E+b,1-v),g.push(l++)}h.push(g)}for(let f=0;f<n;f++)for(let g=0;g<t;g++){let v=h[f][g+1],_=h[f][g],M=h[f+1][g],T=h[f+1][g+1];(f!==0||a>0)&&p.push(v,_,T),(f!==n-1||c<Math.PI)&&p.push(_,M,T)}this.setIndex(p),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(S,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hi=class i extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new H,p=new H,x=new H;for(let S=0;S<=n;S++){let m=a+S/n*o;for(let f=0;f<=s;f++){let g=f/s*r;p.x=(e+t*Math.cos(m))*Math.cos(g),p.y=(e+t*Math.cos(m))*Math.sin(g),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),x.subVectors(p,u).normalize(),h.push(x.x,x.y,x.z),d.push(f/s),d.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=s;m++){let f=(s+1)*S+m-1,g=(s+1)*(S-1)+m-1,v=(s+1)*(S-1)+m,_=(s+1)*S+m;c.push(f,g,_),c.push(g,v,_)}this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if($f(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if($f(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=Zs(i[t]);for(let s in n)e[s]=n[s]}return e}function $f(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ru(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var jd={clone:Zs,merge:_n},Yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yg,this.fragmentShader=Jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bc=class extends Vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gs=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rn=class extends Gs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var sn=class extends En{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xc=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_c=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Zg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ed(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Qg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var _i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vc=class extends _i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xh:r=e,o=2*t-n;break;case _h:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xh:a=e,c=2*n-t;break;case _h:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),S=x*x,m=S*x,f=-u*m+2*u*S-u*x,g=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*x+1,v=(-1-p)*m+(1.5+p)*S+.5*x,_=p*m-p*S;for(let M=0;M!==o;++M)r[M]=f*a[h+M]+g*a[l+M]+v*a[c+M]+_*a[d+M];return r}},yc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Mc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sc=class extends _i{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(s-t),S=1-x;for(let m=0;m!==o;++m)r[m]=a[l+m]*S+a[c+m]*x;return r}let u=o*2,p=e-1;for(let x=0;x!==o;++x){let S=a[l+x],m=a[c+x],f=p*u+x*2,g=d[f],v=d[f+1],_=e*u+x*2,M=h[_],T=h[_+1],b=e0(n,t,g,M,s);r[x]=Yd(b,S,v,T,m)}return r}};function Yd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function $g(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function e0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Yd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=$g(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Sa(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case Os:t=this.InterpolantFactoryMethodLinear;break;case tc:t=this.InterpolantFactoryMethodSmooth;break;case gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return tc;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Sa(this.settings)&&(td(this.settings.inTangents,e),td(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Sa(this.settings)&&(nd(this.settings.inTangents,e),nd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ug(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,p=d+n;for(let x=0;x!==n;++x){let S=t[d+x];if(S!==t[u+x]||S!==t[p+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function td(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function nd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Os;var Hi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Us;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="color";var Wi=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Wi.prototype.ValueTypeName="number";var wc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ot.slerpFlat(r,0,a,l-o,a,l,c);return r}},qi=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Us;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};ms.prototype.ValueTypeName="vector";var Ha=class{constructor(e="",t=-1,n=[],s=Nd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(n0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Zg(c);c=ed(c,1,h),l=ed(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Wi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function t0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wi;case"vector":case"vector2":case"vector3":case"vector4":return ms;case"color":return Va;case"quaternion":return qi;case"bool":case"boolean":return Hi;case"string":return Xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function n0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=t0(i.type);if(i.times===void 0){let n=[],s=[];Qg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Sa(i.settings)&&(t.settings={inTangents:fs(i.settings.inTangents,Float32Array),outTangents:fs(i.settings.outTangents,Float32Array)}),t}var gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(id(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!id(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function id(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Tc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],x=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jd=new Tc,vi=class{constructor(e){this.manager=e!==void 0?e:Jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},yh=class extends Error{constructor(e,t){super(e),this.response=t}},Or=class extends vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:s});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=zi[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=u?parseInt(u):0,x=p!==0,S=0,m=new ReadableStream({start(f){g();function g(){d.read().then(({done:v,value:_})=>{if(v)f.close();else{S+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:x,loaded:S,total:p});for(let T=0,b=h.length;T<b;T++){let y=h[T];y.onProgress&&y.onProgress(M)}f.enqueue(_),g()}},v=>{f.error(v)})}}});return new Response(m)}else throw new yh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(u);return l.arrayBuffer().then(x=>p.decode(x))}}}).then(l=>{gi.add(`file:${e}`,l);let h=zi[e];delete zi[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=zi[e];if(h===void 0)throw this.manager.itemError(e),l;delete zi[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=new WeakMap,Ac=class extends vi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=vr.get(a);d===void 0&&(d=[],vr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Er("img");function c(){h(),t&&t(this);let d=vr.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onLoad&&p.onLoad(this)}vr.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),gi.remove(`image:${e}`);let u=vr.get(this)||[];for(let p=0;p<u.length;p++){let x=u[p];x.onError&&x.onError(d)}vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Wa=class extends vi{constructor(e){super(e)}load(e,t,n,s){let r=new tn,a=new Ac(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Vs=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qa=class extends Vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dh=new Fe,sd=new H,rd=new H,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $n,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(sd),rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ar||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$o=new H,ec=new Ot,mi=new H,Xa=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($o,ec,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,ec,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose($o,ec,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,ec,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new H,ad=new Ze,od=new Ze,en=class extends Xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,ad,od),t.subVectors(od,ad)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mh=class extends kr{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ka=class extends Vs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Mh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Sh=class extends kr{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},Hs=class extends Vs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ki=class extends Xa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wh=class extends kr{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ph=new WeakMap,ja=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{ph.has(a)===!0?(s&&s(ph.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return gi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ph.set(c,l),gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yr=-90,Mr=1,Br=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(yr,Mr,e,t);s.layers=this.layers,this.add(s);let r=new en(yr,Mr,e,t);r.layers=this.layers,this.add(r);let a=new en(yr,Mr,e,t);a.layers=this.layers,this.add(a);let o=new en(yr,Mr,e,t);o.layers=this.layers,this.add(o);let c=new en(yr,Mr,e,t);c.layers=this.layers,this.add(c);let l=new en(yr,Mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ec=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var au="\\[\\]\\.:\\/",i0=new RegExp("["+au+"]","g"),ou="[^"+au+"]",s0="[^"+au.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",ou),a0=/(WCOD+)?/.source.replace("WCOD",s0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),c0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),l0=new RegExp("^"+r0+a0+o0+c0+"$"),h0=["material","materials","bones","map"],Th=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(e){let t=l0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Th;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d1=new Float32Array(1);var cd=new Fe,Ya=class{constructor(e,t,n=0,s=1/0){this.ray=new ps(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cd),this}intersectObject(e,t=!0,n=[]){return Ah(e,this,n,t),n.sort(ld),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ah(e[s],this,n,t);return n.sort(ld),n}};function ld(i,e){return i.distance-e.distance}function Ah(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ah(r[a],e,t,!0)}}var Eh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function cu(i,e,t,n){let s=u0(n);switch(t){case Kh:return i*e;case Fc:return i*e/s.components*s.byteLength;case Uc:return i*e/s.components*s.byteLength;case gs:return i*e*2/s.components*s.byteLength;case Oc:return i*e*2/s.components*s.byteLength;case jh:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case kc:return i*e*4/s.components*s.byteLength;case Ja:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:case Vc:return Math.max(i,16)*Math.max(e,8)/4;case Bc:case Gc:return Math.max(i,8)*Math.max(e,8)/2;case Hc:case Wc:case Xc:case Kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qc:case eo:case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ll:case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fl:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case to:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u0(i){switch(i){case Fn:case Hh:return{byteLength:1,components:1};case Wr:case Wh:case ui:return{byteLength:2,components:1};case Dc:case Nc:return{byteLength:2,components:4};case Hn:case Lc:case Wn:return{byteLength:4,components:1};case qh:case Xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function xp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function d0(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<d.length;p++){let x=d[u],S=d[p];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++u,d[u]=S)}d.length=u+1;for(let p=0,x=d.length;p<x;p++){let S=d[p];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eb=`#ifdef USE_GRADIENTMAP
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
}`,tb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rb=`#ifdef USE_ENVMAP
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
#endif`,ab=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hb=`PhysicalMaterial material;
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
#endif`,ub=`uniform sampler2D dfgLUT;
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
}`,fb=`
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
#endif`,db=`#if defined( RE_IndirectDiffuse )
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
#endif`,pb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_b=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sb=`#if defined( USE_POINTS_UV )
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
#endif`,wb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ab=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cb=`#ifdef USE_MORPHTARGETS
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
#endif`,Pb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ib=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Db=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ub=`#ifdef USE_NORMALMAP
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
#endif`,Ob=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qb=`float getShadowMask() {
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
}`,$b=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform float backgroundBlurriness;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,yx=`#define DISTANCE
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#define LAMBERT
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
}`,Px=`#define LAMBERT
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
}`,Ix=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Nx=`#define NORMAL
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
}`,Fx=`#define PHONG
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
}`,Ux=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,Bx=`#define TOON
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
}`,zx=`#define TOON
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
}`,Gx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,qx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:b0,alphatest_fragment:x0,alphatest_pars_fragment:_0,aomap_fragment:v0,aomap_pars_fragment:y0,batching_pars_vertex:M0,batching_vertex:S0,begin_vertex:w0,beginnormal_vertex:T0,bsdfs:A0,iridescence_fragment:E0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:F0,color_vertex:U0,common:O0,defaultnormal_vertex:k0,displacementmap_pars_vertex:B0,displacementmap_vertex:z0,emissivemap_fragment:G0,emissivemap_pars_fragment:V0,colorspace_fragment:H0,colorspace_pars_fragment:W0,envmap_fragment:q0,envmap_common_pars_fragment:X0,envmap_pars_fragment:K0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:rb,envmap_vertex:Y0,fog_vertex:J0,fog_pars_vertex:Z0,fog_fragment:Q0,fog_pars_fragment:$0,gradientmap_pars_fragment:eb,lightmap_pars_fragment:tb,lights_lambert_fragment:nb,lights_lambert_pars_fragment:ib,lights_pars_begin:sb,lights_toon_fragment:ab,lights_toon_pars_fragment:ob,lights_phong_fragment:cb,lights_phong_pars_fragment:lb,lights_physical_fragment:hb,lights_physical_pars_fragment:ub,lights_fragment_begin:fb,lights_fragment_maps:db,lights_fragment_end:pb,lightprobes_pars_fragment:mb,logdepthbuf_fragment:gb,logdepthbuf_pars_fragment:bb,logdepthbuf_pars_vertex:xb,logdepthbuf_vertex:_b,map_fragment:vb,map_pars_fragment:yb,map_particle_fragment:Mb,map_particle_pars_fragment:Sb,metalnessmap_fragment:wb,metalnessmap_pars_fragment:Tb,morphinstance_vertex:Ab,morphcolor_vertex:Eb,morphnormal_vertex:Rb,morphtarget_pars_vertex:Cb,morphtarget_vertex:Pb,normal_fragment_begin:Ib,normal_fragment_maps:Lb,normal_pars_fragment:Db,normal_pars_vertex:Nb,normal_vertex:Fb,normalmap_pars_fragment:Ub,clearcoat_normal_fragment_begin:Ob,clearcoat_normal_fragment_maps:kb,clearcoat_pars_fragment:Bb,iridescence_pars_fragment:zb,opaque_fragment:Gb,packing:Vb,premultiplied_alpha_fragment:Hb,project_vertex:Wb,dithering_fragment:qb,dithering_pars_fragment:Xb,roughnessmap_fragment:Kb,roughnessmap_pars_fragment:jb,shadowmap_pars_fragment:Yb,shadowmap_pars_vertex:Jb,shadowmap_vertex:Zb,shadowmask_pars_fragment:Qb,skinbase_vertex:$b,skinning_pars_vertex:ex,skinning_vertex:tx,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:sx,tonemapping_fragment:rx,tonemapping_pars_fragment:ax,transmission_fragment:ox,transmission_pars_fragment:cx,uv_pars_fragment:lx,uv_pars_vertex:hx,uv_vertex:ux,worldpos_vertex:fx,background_vert:dx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:bx,cube_frag:xx,depth_vert:_x,depth_frag:vx,distance_vert:yx,distance_frag:Mx,equirect_vert:Sx,equirect_frag:wx,linedashed_vert:Tx,linedashed_frag:Ax,meshbasic_vert:Ex,meshbasic_frag:Rx,meshlambert_vert:Cx,meshlambert_frag:Px,meshmatcap_vert:Ix,meshmatcap_frag:Lx,meshnormal_vert:Dx,meshnormal_frag:Nx,meshphong_vert:Fx,meshphong_frag:Ux,meshphysical_vert:Ox,meshphysical_frag:kx,meshtoon_vert:Bx,meshtoon_frag:zx,points_vert:Gx,points_frag:Vx,shadow_vert:Hx,shadow_frag:Wx,sprite_vert:qx,sprite_frag:Xx},Ce={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Ti={basic:{uniforms:_n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:_n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:_n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:_n([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:_n([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ne(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:_n([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:_n([Ce.points,Ce.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:_n([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:_n([Ce.common,Ce.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:_n([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:_n([Ce.sprite,Ce.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:_n([Ce.common,Ce.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:_n([Ce.lights,Ce.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Ti.physical={uniforms:_n([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var bl={r:0,b:0,g:0},Kx=new Fe,_p=new et;_p.set(-1,0,0,0,1,0,0,0,1);function jx(i,e,t,n,s,r){let a=new Ne(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function p(g){let v=g.isScene===!0?g.background:null;if(v&&v.isTexture){let _=g.backgroundBlurriness>0;v=e.get(v,_)}return v}function x(g){let v=!1,_=p(g);_===null?m(a,o):_&&_.isColor&&(m(_,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(g,v){let _=p(v);_&&_.isCubeTexture?(l===void 0&&(l=new Nt(new ei(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Zs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_p),l.material.toneMapped=rt.getTransfer(_.colorSpace)!==Mt,(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Nt(new Gn(2,2),new Vn({name:"BackgroundMaterial",uniforms:Zs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=rt.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function m(g,v){g.getRGB(bl,ru(i)),t.buffers.color.setClear(bl.r,bl.g,bl.b,v,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,v=1){a.set(g),o=v,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,m(a,o)},render:x,addToRenderList:S,dispose:f}}function Yx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,P,L,I,B){let O=!1,k=d(C,I,L,P);r!==k&&(r=k,l(r.object)),O=p(C,I,L,B),O&&x(C,I,L,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,_(C,P,L,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,P,L,I){let B=I.wireframe===!0,O=n[P.id];O===void 0&&(O={},n[P.id]=O);let k=C.isInstancedMesh===!0?C.id:0,Z=O[k];Z===void 0&&(Z={},O[k]=Z);let X=Z[L.id];X===void 0&&(X={},Z[L.id]=X);let z=X[B];return z===void 0&&(z=u(c()),X[B]=z),z}function u(C){let P=[],L=[],I=[];for(let B=0;B<t;B++)P[B]=0,L[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:I,object:C,attributes:{},index:null}}function p(C,P,L,I){let B=r.attributes,O=P.attributes,k=0,Z=L.getAttributes();for(let X in Z)if(Z[X].location>=0){let Y=B[X],ue=O[X];if(ue===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ue=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ue=C.instanceColor)),Y===void 0||Y.attribute!==ue||ue&&Y.data!==ue.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function x(C,P,L,I){let B={},O=P.attributes,k=0,Z=L.getAttributes();for(let X in Z)if(Z[X].location>=0){let Y=O[X];Y===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor));let ue={};ue.attribute=Y,Y&&Y.data&&(ue.data=Y.data),B[X]=ue,k++}r.attributes=B,r.attributesNum=k,r.index=I}function S(){let C=r.newAttributes;for(let P=0,L=C.length;P<L;P++)C[P]=0}function m(C){f(C,0)}function f(C,P){let L=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;L[C]=1,I[C]===0&&(i.enableVertexAttribArray(C),I[C]=1),B[C]!==P&&(i.vertexAttribDivisor(C,P),B[C]=P)}function g(){let C=r.newAttributes,P=r.enabledAttributes;for(let L=0,I=P.length;L<I;L++)P[L]!==C[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function v(C,P,L,I,B,O,k){k===!0?i.vertexAttribIPointer(C,P,L,B,O):i.vertexAttribPointer(C,P,L,I,B,O)}function _(C,P,L,I){S();let B=I.attributes,O=L.getAttributes(),k=P.defaultAttributeValues;for(let Z in O){let X=O[Z];if(X.location>=0){let z=B[Z];if(z===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),z!==void 0){let Y=z.normalized,ue=z.itemSize,Me=e.get(z);if(Me===void 0)continue;let Q=Me.buffer,J=Me.type,ne=Me.bytesPerElement,de=J===i.INT||J===i.UNSIGNED_INT||z.gpuType===Lc;if(z.isInterleavedBufferAttribute){let ae=z.data,ge=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,We=z.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Pe=0;Pe<X.locationSize;Pe++)f(X.location+Pe,ae.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Pe=0;Pe<X.locationSize;Pe++)m(X.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Pe=0;Pe<X.locationSize;Pe++)v(X.location+Pe,ue/X.locationSize,J,Y,ge*ne,(We+ue/X.locationSize*Pe)*ne,de)}else{if(z.isInstancedBufferAttribute){for(let ae=0;ae<X.locationSize;ae++)f(X.location+ae,z.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ae=0;ae<X.locationSize;ae++)m(X.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ae=0;ae<X.locationSize;ae++)v(X.location+ae,ue/X.locationSize,J,Y,ue*ne,ue/X.locationSize*ae*ne,de)}}else if(k!==void 0){let Y=k[Z];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(X.location,Y);break;case 3:i.vertexAttrib3fv(X.location,Y);break;case 4:i.vertexAttrib4fv(X.location,Y);break;default:i.vertexAttrib1fv(X.location,Y)}}}}g()}function M(){E();for(let C in n){let P=n[C];for(let L in P){let I=P[L];for(let B in I){let O=I[B];for(let k in O)h(O[k].object),delete O[k];delete I[B]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let L in P){let I=P[L];for(let B in I){let O=I[B];for(let k in O)h(O[k].object),delete O[k];delete I[B]}}delete n[C.id]}function b(C){for(let P in n){let L=n[P];for(let I in L){let B=L[I];if(B[C.id]===void 0)continue;let O=B[C.id];for(let k in O)h(O[k].object),delete O[k];delete B[C.id]}}}function y(C){for(let P in n){let L=n[P],I=C.isInstancedMesh===!0?C.id:0,B=L[I];if(B!==void 0){for(let O in B){let k=B[O];for(let Z in k)h(k[Z].object),delete k[Z];delete B[O]}delete L[I],Object.keys(L).length===0&&delete n[P]}}}function E(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:b,initAttributes:S,enableAttribute:m,disableUnusedAttributes:g}}function Jx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Un&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let y=b===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Fn&&b!==Wn&&!y&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ge("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:g,maxVaryings:v,maxFragmentUniforms:_,maxSamples:M,samples:T}}function Qx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new oi,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let x=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let g=r?0:n,v=g*4,_=f.clippingState||null;c.value=_,_=h(x,u,v,p);for(let M=0;M!==v;++M)_[M]=t[M];f.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,x){let S=d!==null?d.length:0,m=null;if(S!==0){if(m=c.value,x!==!0||m===null){let f=p+S*4,g=u.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,_=p;v!==S;++v,_+=4)a.copy(d[v]).applyMatrix4(g,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var ao=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Xs});r.uniforms.tEquirect.value=t;let a=new Nt(s,r),o=t.minFilter;return t.minFilter===Nn&&(t.minFilter=wt),new Br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Zd=256,$x=3,e_=20,vp=256,yp=16,t_=3,n_=new H,i_=new Ne,_l=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Br(1,10,null),this._boxMesh=new Nt(new ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=n_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,x=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(i_));let m=new Br(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=x,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zd,nu(e))}_fromTexture(e,t){e.mapping===js||e.mapping===Vr?this._setSize(e.image.length===0?Zd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qd(e,!1,!1),n=Math.log2(e)-$x;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===js||e.mapping===Vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$d()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=s_(),this._integrationMaterial=r_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/yp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-t_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(vp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Qd(i,e,t){return new ao(i,{minFilter:Nn,generateMipmaps:e,type:ui,colorSpace:Tn,depthBuffer:t})}function oo(i,e,t){return new Vn({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:pn,blending:Xs,depthTest:!1,depthWrite:!1})}function s_(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vp}u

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
	`)}function r_(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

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
	`)}function a_(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e_}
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
	`)}function $d(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ep(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function o_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Cc||p===Pc)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let S=new ao(x.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",l),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===Cc||p===Pc,S=p===js||p===Vr;if(x||S){let m=t.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new _l(i)),m=x?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let g=u.image;return x&&g&&g.height>0||S&&g&&c(g)?(n===null&&(n=new _l(i)),m=x?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Cc?u.mapping=js:p===Pc&&(u.mapping=Vr),u}function c(u){let p=0,x=6;for(let S=0;S<x;S++)u[S]!==void 0&&p++;return p===x}function l(u){let p=u.target;p.removeEventListener("dispose",l);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function c_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fs("WebGLRenderer: "+n+" extension not supported."),s}}}function l_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(e.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(x){let S=x.attributes;for(let m in S)e.update(S[m],i.ARRAY_BUFFER)}function d(x){let S=x.index,m=x.attributes.position,f=0;if(m===void 0)return;let g=S!==null?S.array.length:m.array.length/3-1,v=m.count>=65535?Ia:Pa,_=new v(Math.ceil(g/3)*6,1),M=_.array;if(S!==null){let b=S.array;f=S.version;for(let y=0,E=0;y<g;y+=3){let w=b[y+0],C=b[y+1],P=b[y+2];M[E++]=w,M[E++]=C,M[E++]=C,M[E++]=P,M[E++]=P,M[E++]=w}}else{f=m.version;for(let b=0,y=0;b<g;b+=3){let E=b+0,w=b+1,C=b+2;M[y++]=E,M[y++]=w,M[y++]=w,M[y++]=C,M[y++]=C,M[y++]=E}}_.version=f;let T=r.get(x);T&&e.remove(T),r.set(x,_)}function u(x){let S=r.get(x);if(S){let m=x.index;m!==null&&S.version<m.version&&d(x)}else d(x);return r.get(x)}function p(){for(let x in s){let S=s[x].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function h_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let S=0;for(let m=0;m<p;m++)S+=u[m];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function u_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function f_(i,e,t){let n=new WeakMap,s=new Tt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let E=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),S===!0&&(v=3);let _=o.attributes.position.count*v,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*M*4*d),b=new Ra(T,_,M,d);b.type=Wn,b.needsUpdate=!0;let y=v*4;for(let w=0;w<d;w++){let C=m[w],P=f[w],L=g[w],I=_*M*4*w;for(let B=0;B<C.count;B++){let O=B*y;p===!0&&(s.fromBufferAttribute(C,B),T[I+O+0]=s.x,T[I+O+1]=s.y,T[I+O+2]=s.z,T[I+O+3]=0),x===!0&&(s.fromBufferAttribute(P,B),T[I+O+4]=s.x,T[I+O+5]=s.y,T[I+O+6]=s.z,T[I+O+7]=0),S===!0&&(s.fromBufferAttribute(L,B),T[I+O+8]=s.x,T[I+O+9]=s.y,T[I+O+10]=s.z,T[I+O+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:b,size:new Ze(_,M)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function d_(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var p_={[Nh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Oh]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[zh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function m_(i,e,t,n,s,r){let a=new An(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new At;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let d=new bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Nt(h,d),p=new Ki(-1,1,1,-1,0,1),x=null,S=null,m=!1,f,g=null,v=[],_=!1;this.setSize=function(M,T){a.setSize(M,T),o!==null&&o.setSize(M,T),c!==null&&c.setSize(M,T);for(let b=0;b<v.length;b++){let y=v[b];y.setSize&&y.setSize(M,T)}},this.setEffects=function(M){v=M,_=v.length>0&&v[0].isRenderPass===!0;let T=a.width,b=a.height;v.length>0&&o===null&&(o=new An(T,b,{type:ui,depthBuffer:!1,stencilBuffer:!1}),c=new An(T,b,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&v.some(E=>E.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&l===null&&(l=new ci(T,b),r===!0&&(l.format=Yi,l.type=Js)),a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let E=0;E<v.length;E++){let w=v[E];w.setSize&&w.setSize(T,b),y&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(M,T){if(m||M.toneMapping===Mi&&v.length===0)return!1;if(g=T,T!==null){let b=T.width,y=T.height;(a.width!==b||a.height!==y)&&this.setSize(b,y)}return _===!1&&M.setRenderTarget(a),f=M.toneMapping,M.toneMapping=Mi,!0},this.hasRenderPass=function(){return _},this.end=function(M,T){M.toneMapping=f,m=!0;let b=a,y=o;for(let E=0;E<v.length;E++){let w=v[E];w.enabled!==!1&&(w.render(M,y,b,T),w.needsSwap!==!1&&(b=y,y=y===o?c:o))}if(x!==M.outputColorSpace||S!==M.toneMapping){x=M.outputColorSpace,S=M.toneMapping,d.defines={},rt.getTransfer(x)===Mt&&(d.defines.SRGB_TRANSFER="");let E=p_[S];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(g),M.render(u,p),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Mp=new tn,Sp=new ci(1,1),wp=new Ba(1),Tp=new Ra,Ap=new fc,Ep=new Oa,tp=[],np=[],ip=new Float32Array(16),sp=new Float32Array(9),rp=new Float32Array(4);function Kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=tp[s];if(r===void 0&&(r=new Float32Array(s),tp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yl(i,e){let t=np[e];t===void 0&&(t=new Int32Array(e),np[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function g_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function v_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;rp.set(n),i.uniformMatrix2fv(this.addr,!1,rp),an(t,n)}}function y_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;sp.set(n),i.uniformMatrix3fv(this.addr,!1,sp),an(t,n)}}function M_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;ip.set(n),i.uniformMatrix4fv(this.addr,!1,ip),an(t,n)}}function S_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function E_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Ml(i){return i.version===0&&(i.compareFunction=Qh,i.needsUpdate=!0),i}function I_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ml(Sp):r=Mp,t.setTexture2D(e||r,s)}function L_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ap,s)}function D_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ml(wp):r=Ep,t.setTextureCube(e||r,s)}function N_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tp,s)}function F_(i){switch(i){case 5126:return g_;case 35664:return b_;case 35665:return x_;case 35666:return __;case 35674:return v_;case 35675:return y_;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return E_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return N_}}function U_(i,e){i.uniform1fv(this.addr,e)}function O_(i,e){let t=Kr(e,this.size,2);i.uniform2fv(this.addr,t)}function k_(i,e){let t=Kr(e,this.size,3);i.uniform3fv(this.addr,t)}function B_(i,e){let t=Kr(e,this.size,4);i.uniform4fv(this.addr,t)}function z_(i,e){let t=Kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function G_(i,e){let t=Kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function V_(i,e){let t=Kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function H_(i,e){i.uniform1iv(this.addr,e)}function W_(i,e){i.uniform2iv(this.addr,e)}function q_(i,e){i.uniform3iv(this.addr,e)}function X_(i,e){i.uniform4iv(this.addr,e)}function K_(i,e){i.uniform1uiv(this.addr,e)}function j_(i,e){i.uniform2uiv(this.addr,e)}function Y_(i,e){i.uniform3uiv(this.addr,e)}function J_(i,e){i.uniform4uiv(this.addr,e)}function Z_(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ml(Sp):a=Mp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Q_(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ap,r[a])}function $_(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ml(wp):a=Ep;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ev(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tp,r[a])}function tv(i){switch(i){case 5126:return U_;case 35664:return O_;case 35665:return k_;case 35666:return B_;case 35674:return z_;case 35675:return G_;case 35676:return V_;case 5124:case 35670:return H_;case 35667:case 35671:return W_;case 35668:case 35672:return q_;case 35669:case 35673:return X_;case 5125:return K_;case 36294:return j_;case 36295:return Y_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return ev}}var uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F_(t.type)}},fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tv(t.type)}},du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},lu=/(\w+)(\])?(\[|\.)?/g;function ap(i,e){i.seq.push(e),i.map[e.id]=e}function nv(i,e,t){let n=i.name,s=n.length;for(lu.lastIndex=0;;){let r=lu.exec(n),a=lu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ap(t,l===void 0?new uu(o,i,e):new fu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new du(o),ap(t,d)),t=d}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);nv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var iv=37297,sv=0;function rv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var cp=new et;function av(i){rt._getMatrix(cp,rt.workingColorSpace,i);let e=`mat3( ${cp.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Aa:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+rv(i.getShaderSource(e),o)}else return r}function ov(i,e){let t=av(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cv={[Nh]:"Linear",[Fh]:"Reinhard",[Uh]:"Cineon",[Oh]:"ACESFilmic",[Bh]:"AgX",[zh]:"Neutral",[kh]:"Custom"};function lv(i,e){let t=cv[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new H;function hv(){rt.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function fv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ro(i){return i!==""}function hp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function up(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(pv,mv)}function mv(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pu(t)}var gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(i){return i.replace(gv,bv)}function bv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var xv={[qs]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function _v(i){return xv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vv={[Vr]:"ENVMAP_MODE_REFRACTION"};function yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mv={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[Id]:"ENVMAP_BLENDING_MIX",[Ld]:"ENVMAP_BLENDING_ADD"};function Sv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mv[i.combine]||"ENVMAP_BLENDING_NONE"}function wv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=_v(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yv(t),d=Sv(t),u=uv(t),p=fv(r),x=s.createProgram(),S,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(S=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?st.tonemapping_pars_fragment:"",t.toneMapping!==Mi?lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,ov("linearToOutputTexel",t.outputColorSpace),hv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=pu(a),a=hp(a,t),a=up(a,t),o=pu(o),o=hp(o,t),o=up(o,t),a=fp(a),o=fp(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let g=f+S+a,v=f+m+o,_=op(s,s.VERTEX_SHADER,g),M=op(s,s.FRAGMENT_SHADER,v);s.attachShader(x,_),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(w){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(M)||"",I=C.trim(),B=P.trim(),O=L.trim(),k=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,M);else{let X=lp(s,_,"vertex"),z=lp(s,M,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+X+`
`+z)}else I!==""?Ge("WebGLProgram: Program Info Log:",I):(B===""||O==="")&&(Z=!1);Z&&(w.diagnostics={runnable:k,programLog:I,vertexShader:{log:B,prefix:S},fragmentShader:{log:O,prefix:m}})}s.deleteShader(_),s.deleteShader(M),b=new Xr(s,x),y=dv(s,x)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,iv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=M,this}var Tv=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gu(e),t.set(e,n)),n}},gu=class{constructor(e){this.id=Tv++,this.code=e,this.usedTimes=0}};function Av(i){return i===gs||i===eo||i===to}function Ev(i,e,t,n,s,r){let a=new Pr,o=new mu,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function x(b,y,E,w,C,P){let L=w.fog,I=C.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?w.environment:null,O=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,k=e.get(b.envMap||B,O),Z=u[b.type],X=n.precision;b.precision!==null&&(X=n.getMaxPrecision(b.precision),X!==b.precision&&Ge("WebGLProgram.getParameters:",b.precision,"not supported, using",X,"instead."));let z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Y=z!==void 0?z.length:0,ue=0;I.morphAttributes.position!==void 0&&(ue=1),I.morphAttributes.normal!==void 0&&(ue=2),I.morphAttributes.color!==void 0&&(ue=3);let Me,Q,J,ne;if(Z){let Te=Ti[Z];Me=Te.vertexShader,Q=Te.fragmentShader}else{Me=b.vertexShader,Q=b.fragmentShader;let Te=o.getVertexShaderStage(b),ct=o.getFragmentShaderStage(b);o.update(b,Te,ct),J=Te.id,ne=ct.id}let de=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),ge=C.isInstancedMesh===!0,We=C.isBatchedMesh===!0,Pe=!!b.map,Le=!!b.matcap,Oe=!!k,De=Oe&&k.isPMREMTexture===!0,xt=!!b.aoMap,Ve=!!b.lightMap,Qe=!!b.bumpMap&&b.wireframe===!1,ot=!!b.normalMap,qe=!!b.displacementMap,dt=!!b.emissiveMap,tt=!!b.metalnessMap,_t=!!b.roughnessMap,nt=b.anisotropy>0,W=b.clearcoat>0,Ut=b.diffuseRoughness>0,pt=b.dispersion>0,vt=b.retroreflectivity>0,we=b.iridescence>0,mt=b.sheen>0,ke=b.transmission>0,Ke=nt&&!!b.anisotropyMap,D=W&&!!b.clearcoatMap,R=W&&!!b.clearcoatNormalMap,K=W&&!!b.clearcoatRoughnessMap,fe=Ut&&!!b.diffuseRoughnessMap,re=we&&!!b.iridescenceMap,be=we&&!!b.iridescenceThicknessMap,xe=mt&&!!b.sheenColorMap,ee=mt&&!!b.sheenRoughnessMap,ie=!!b.specularMap,he=!!b.specularColorMap,N=!!b.specularIntensityMap,$=ke&&!!b.transmissionMap,te=ke&&!!b.thicknessMap,Se=!!b.gradientMap,ce=!!b.alphaMap,ye=b.alphaTest>0,Be=!!b.alphaHash,je=!!b.extensions,pe=Mi;b.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(pe=i.toneMapping);let ze=De?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,$e={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:Me,fragmentShader:Q,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:ne,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:X,batching:We,batchingColor:We&&C._colorsTexture!==null,instancing:ge,instancingColor:ge&&C.instanceColor!==null,instancingMorph:ge&&C.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Pe,matcap:Le,envMap:Oe,envMapMode:Oe&&k.mapping,envMapPMREM:De,envMapMaxLod:De?ze.length-1:null,envMapSize:De?ze[0].width:null,aoMap:xt,lightMap:Ve,bumpMap:Qe,normalMap:ot,displacementMap:qe,emissiveMap:dt,normalMapObjectSpace:ot&&b.normalMapType===Ud,normalMapTangentSpace:ot&&b.normalMapType===io,packedNormalMap:ot&&b.normalMapType===io&&Av(b.normalMap.format),metalnessMap:tt,roughnessMap:_t,anisotropy:nt,anisotropyMap:Ke,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:K,diffuseRoughness:Ut,diffuseRoughnessMap:fe,dispersion:pt,retroreflection:vt,iridescence:we,iridescenceMap:re,iridescenceThicknessMap:be,sheen:mt,sheenColorMap:xe,sheenRoughnessMap:ee,specularMap:ie,specularColorMap:he,specularIntensityMap:N,transmission:ke,transmissionMap:$,thicknessMap:te,gradientMap:Se,opaque:b.transparent===!1&&b.blending===Gr&&b.alphaToCoverage===!1,alphaMap:ce,alphaTest:ye,alphaHash:Be,combine:b.combine,mapUv:Pe&&p(b.map.channel),aoMapUv:xt&&p(b.aoMap.channel),lightMapUv:Ve&&p(b.lightMap.channel),bumpMapUv:Qe&&p(b.bumpMap.channel),normalMapUv:ot&&p(b.normalMap.channel),displacementMapUv:qe&&p(b.displacementMap.channel),emissiveMapUv:dt&&p(b.emissiveMap.channel),metalnessMapUv:tt&&p(b.metalnessMap.channel),roughnessMapUv:_t&&p(b.roughnessMap.channel),anisotropyMapUv:Ke&&p(b.anisotropyMap.channel),clearcoatMapUv:D&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(b.sheenRoughnessMap.channel),specularMapUv:ie&&p(b.specularMap.channel),specularColorMapUv:he&&p(b.specularColorMap.channel),specularIntensityMapUv:N&&p(b.specularIntensityMap.channel),transmissionMapUv:$&&p(b.transmissionMap.channel),thicknessMapUv:te&&p(b.thicknessMap.channel),alphaMapUv:ce&&p(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ot||nt),vertexNormals:!!I.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Pe||ce),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||I.attributes.normal===void 0&&ot===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ue,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:P.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Pe&&b.map.isVideoTexture===!0&&rt.getTransfer(b.map.colorSpace)===Mt,decodeVideoTextureEmissive:dt&&b.emissiveMap.isVideoTexture===!0&&rt.getTransfer(b.emissiveMap.colorSpace)===Mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wt,flipSided:b.side===pn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:je&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&b.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function S(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)y.push(E),y.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(m(y,b),f(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function m(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapPMREM),b.push(y.envMapMaxLod),b.push(y.envMapSize),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.diffuseRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.numSunLights),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numSunLightShadows),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.numLightProbeGrids),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function f(b,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function g(b){let y=u[b.type],E;if(y){let w=Ti[y];E=jd.clone(w.uniforms)}else E=b.uniforms;return E}function v(b,y){let E=h.get(y);return E!==void 0?++E.usedTimes:(E=new wv(i,y,b,s),l.push(E),h.set(y,E)),E}function _(b){if(--b.usedTimes===0){let y=l.indexOf(b);l[y]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function M(b){o.remove(b)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:g,acquireProgram:v,releaseProgram:_,releaseShaderCache:M,programs:l,dispose:T}}function Rv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Cv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function pp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,S,m,f){let g=i[e];return g===void 0?(g={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:f},i[e]=g):(g.id=u.id,g.object=u,g.geometry=p,g.material=x,g.materialVariant=a(u),g.groupOrder=S,g.renderOrder=u.renderOrder,g.z=m,g.group=f),e++,g}function c(u,p,x,S,m,f,g){g.reversedDepth===!0&&(m=-m);let v=o(u,p,x,S,m,f);x.transmission>0?n.push(v):x.transparent===!0?s.push(v):t.push(v)}function l(u,p,x,S,m,f){let g=o(u,p,x,S,m,f);x.transmission>0?n.unshift(g):x.transparent===!0?s.unshift(g):t.unshift(g)}function h(u,p){t.length>1&&t.sort(u||Cv),n.length>1&&n.sort(p||pp),s.length>1&&s.sort(p||pp)}function d(){for(let u=e,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Pv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new mp,i.set(n,[a])):s>=r.length?(a=new mp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Iv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Ne};break;case"SpotLight":t={position:new H,direction:new H,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Lv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Dv=0;function Nv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fv(i){let e=new Iv,t=Lv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new Fe,a=new Fe;function o(l){let h=0,d=0,u=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let p=0,x=0,S=0,m=0,f=0,g=0,v=0,_=0,M=0,T=0,b=0,y=0,E=0,w=0;l.sort(Nv);for(let P=0,L=l.length;P<L;P++){let I=l[P],B=I.color,O=I.intensity,k=I.distance,Z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===gs?Z=I.shadow.map.texture:Z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*O,d+=B.g*O,u+=B.b*O;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],O);w++}else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,Y=t.get(I);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[x]=Y,n.sunShadowMap[x]=Z;let ue=z.getViewportCount();for(let Me=0;Me<ue;Me++)n.sunShadowMatrix[S+Me]=z.getMatrix(Me),n.sunShadowCascade[S+Me]=z._cascadeData[Me];S+=ue,x++}n.sun[p]=X,p++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,Y=t.get(I);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=I.shadow.matrix,M++}n.directional[m]=X,m++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(B).multiplyScalar(O),X.distance=k,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[g]=X;let z=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,z.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[g]=z.matrix,I.castShadow){let Y=t.get(I);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.spotShadow[g]=Y,n.spotShadowMap[g]=Z,b++}g++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(B).multiplyScalar(O),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[v]=X,v++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let z=I.shadow,Y=t.get(I);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,Y.shadowCameraNear=z.camera.near,Y.shadowCameraFar=z.camera.far,n.pointShadow[f]=Y,n.pointShadowMap[f]=Z,n.pointShadowMatrix[f]=I.shadow.matrix,T++}n.point[f]=X,f++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(O),X.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[_]=X,_++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==f||C.spotLength!==g||C.rectAreaLength!==v||C.hemiLength!==_||C.numSunShadows!==x||C.numDirectionalShadows!==M||C.numPointShadows!==T||C.numSpotShadows!==b||C.numSpotMaps!==y||C.numLightProbes!==w)&&(n.sun.length=p,n.directional.length=m,n.spot.length=g,n.rectArea.length=v,n.point.length=f,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+y-E,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,C.sunLength=p,C.directionalLength=m,C.pointLength=f,C.spotLength=g,C.rectAreaLength=v,C.hemiLength=_,C.numSunShadows=x,C.numDirectionalShadows=M,C.numPointShadows=T,C.numSpotShadows=b,C.numSpotMaps=y,C.numLightProbes=w,n.version=Dv++)}function c(l,h){let d=0,u=0,p=0,x=0,S=0,m=0,f=h.matrixWorldInverse;for(let g=0,v=l.length;g<v;g++){let _=l[g];if(_.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(f),d++}else if(_.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),u++}else if(_.isSpotLight){let M=n.spot[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),x++}else if(_.isRectAreaLight){let M=n.rectArea[S];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(f),a.identity(),r.copy(_.matrixWorld),r.premultiply(f),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),S++}else if(_.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(f),m++}}}return{setup:o,setupView:c,state:n}}function gp(i){let e=new Fv(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Uv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new gp(i),e.set(s,[o])):r>=a.length?(o=new gp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
}`,Bv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],zv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],bp=new Fe,so=new H,hu=new H;function Gv(i,e,t){let n=new $n,s=new Ze,r=new Ze,a=new Tt,o=new xc,c=new _c,l={},h=t.maxTextureSize,d={[yi]:pn,[pn]:yi,[Wt]:Wt},u=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:Ov,fragmentShader:kv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new At;x.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Nt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let f=this.type;this.render=function(T,b,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===fd&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let E=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Xs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=f!==this.type;L&&b.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=T.length;I<B;I++){let O=T[I],k=O.shadow;if(k===void 0){Ge("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Z=k.getFrameExtents();s.multiply(Z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===zr){if(O.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new An(s.x,s.y,{format:gs,type:ui,minFilter:wt,magFilter:wt,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new ci(s.x,s.y,Wn),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=Vi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ht,k.map.depthTexture.magFilter=Ht}else O.isPointLight?(k.map=new ao(s.x),k.map.depthTexture=new Ba(s.x,Hn)):(k.map=new An(s.x,s.y),k.map.depthTexture=new ci(s.x,s.y,Hn)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=Vi,this.type===qs?(k.map.depthTexture.compareFunction=X?Zh:Jh,k.map.depthTexture.minFilter=wt,k.map.depthTexture.magFilter=wt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ht,k.map.depthTexture.magFilter=Ht);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,y);let Y=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let ue=0;ue<z;ue++){let Me=k.getCamera(ue);if(O.isPointLight){let Q=k.camera,J=k.matrix,ne=O.distance||Q.far;ne!==Q.far&&(Q.far=ne,Q.updateProjectionMatrix()),so.setFromMatrixPosition(O.matrixWorld),Q.position.copy(so),hu.copy(Q.position),hu.add(Bv[ue]),Q.up.copy(zv[ue]),Q.lookAt(hu),Q.updateMatrixWorld(),J.makeTranslation(-so.x,-so.y,-so.z),bp.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(bp,Q.coordinateSystem,Q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(k.map),i.clear());let Q=k.getViewport(ue);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),P.viewport(a)}n=k.getFrustum(ue),_(b,y,Me,O,Y,this.type)}k.isPointLightShadow!==!0&&this.type===zr&&g(k,y),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,w,C)};function g(T,b){let y=e.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new An(s.x,s.y,{format:gs,type:ui}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,y,u,S,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,y,p,S,null)}function v(T,b,y,E){let w=null,C=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)w=C;else if(w=y.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let P=w.uuid,L=b.uuid,I=l[P];I===void 0&&(I={},l[P]=I);let B=I[L];B===void 0&&(B=w.clone(),I[L]=B,b.addEventListener("dispose",M)),w=B}if(w.visible=b.visible,w.wireframe=b.wireframe,E===zr?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:d[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=i.properties.get(w);P.light=y}return w}function _(T,b,y,E,w,C){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===zr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let I=e.update(T),B=T.material;if(Array.isArray(B)){let O=I.groups;for(let k=0,Z=O.length;k<Z;k++){let X=O[k],z=B[X.materialIndex];if(z&&z.visible){let Y=v(T,z,E,C);T.onBeforeShadow(i,T,b,y,I,Y,X),i.renderBufferDirect(y,null,I,Y,T,X),T.onAfterShadow(i,T,b,y,I,Y,X)}}}else if(B.visible){let O=v(T,B,E,C);T.onBeforeShadow(i,T,b,y,I,O,null),i.renderBufferDirect(y,null,I,O,T,null),T.onAfterShadow(i,T,b,y,I,O,null)}}let L=T.children;for(let I=0,B=L.length;I<B;I++)_(L[I],b,y,E,w,C)}function M(T){T.target.removeEventListener("dispose",M);for(let y in l){let E=l[y],w=T.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function Vv(i,e){function t(){let N=!1,$=new Tt,te=null,Se=new Tt(0,0,0,0);return{setMask:function(ce){te!==ce&&!N&&(i.colorMask(ce,ce,ce,ce),te=ce)},setLocked:function(ce){N=ce},setClear:function(ce,ye,Be,je,pe){pe===!0&&(ce*=je,ye*=je,Be*=je),$.set(ce,ye,Be,je),Se.equals($)===!1&&(i.clearColor(ce,ye,Be,je),Se.copy($))},reset:function(){N=!1,te=null,Se.set(-1,0,0,0)}}}function n(){let N=!1,$=!1,te=null,Se=null,ce=null;return{setReversed:function(ye){if($!==ye){let Be=e.get("EXT_clip_control");ye?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),$=ye;let je=ce;ce=null,this.setClear(je)}},getReversed:function(){return $},setTest:function(ye){ye?ae(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(ye){te!==ye&&!N&&(i.depthMask(ye),te=ye)},setFunc:function(ye){if($&&(ye=Xd[ye]),Se!==ye){switch(ye){case ic:i.depthFunc(i.NEVER);break;case sc:i.depthFunc(i.ALWAYS);break;case rc:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case ac:i.depthFunc(i.EQUAL);break;case oc:i.depthFunc(i.GEQUAL);break;case cc:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=ye}},setLocked:function(ye){N=ye},setClear:function(ye){ce!==ye&&(ce=ye,$&&(ye=1-ye),i.clearDepth(ye))},reset:function(){N=!1,te=null,Se=null,ce=null,$=!1}}}function s(){let N=!1,$=null,te=null,Se=null,ce=null,ye=null,Be=null,je=null,pe=null;return{setTest:function(ze){N||(ze?ae(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(ze){$!==ze&&!N&&(i.stencilMask(ze),$=ze)},setFunc:function(ze,$e,Te){(te!==ze||Se!==$e||ce!==Te)&&(i.stencilFunc(ze,$e,Te),te=ze,Se=$e,ce=Te)},setOp:function(ze,$e,Te){(ye!==ze||Be!==$e||je!==Te)&&(i.stencilOp(ze,$e,Te),ye=ze,Be=$e,je=Te)},setLocked:function(ze){N=ze},setClear:function(ze){pe!==ze&&(i.clearStencil(ze),pe=ze)},reset:function(){N=!1,$=null,te=null,Se=null,ce=null,ye=null,Be=null,je=null,pe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},p=new WeakMap,x=[],S=null,m=!1,f=null,g=null,v=null,_=null,M=null,T=null,b=null,y=new Ne(0,0,0),E=0,w=!1,C=null,P=null,L=null,I=null,B=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=Z>=2);let z=null,Y={},ue=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),Q=new Tt().fromArray(ue),J=new Tt().fromArray(Me);function ne(N,$,te,Se){let ce=new Uint8Array(4),ye=i.createTexture();i.bindTexture(N,ye),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<te;Be++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D($+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return ye}let de={};de[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(wr),Qe(!1),ot(Rh),ae(i.CULL_FACE),xt(Xs);function ae(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ge(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function We(N,$){return u[N]!==$?(i.bindFramebuffer(N,$),u[N]=$,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=$),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Pe(N,$){let te=x,Se=!1;if(N){te=p.get($),te===void 0&&(te=[],p.set($,te));let ce=N.textures;if(te.length!==ce.length||te[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Be=ce.length;ye<Be;ye++)te[ye]=i.COLOR_ATTACHMENT0+ye;te.length=ce.length,Se=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,Se=!0);Se&&i.drawBuffers(te)}function Le(N){return S!==N?(i.useProgram(N),S=N,!0):!1}let Oe={[Ks]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};Oe[gd]=i.MIN,Oe[bd]=i.MAX;let De={[xd]:i.ZERO,[_d]:i.ONE,[vd]:i.SRC_COLOR,[Lh]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[wd]:i.DST_COLOR,[Md]:i.DST_ALPHA,[yd]:i.ONE_MINUS_SRC_COLOR,[Dh]:i.ONE_MINUS_SRC_ALPHA,[Td]:i.ONE_MINUS_DST_COLOR,[Sd]:i.ONE_MINUS_DST_ALPHA,[Ed]:i.CONSTANT_COLOR,[Rd]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Pd]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(N,$,te,Se,ce,ye,Be,je,pe,ze){if(N===Xs){m===!0&&(ge(i.BLEND),m=!1);return}if(m===!1&&(ae(i.BLEND),m=!0),N!==dd){if(N!==f||ze!==w){if((g!==Ks||M!==Ks)&&(i.blendEquation(i.FUNC_ADD),g=Ks,M=Ks),ze)switch(N){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",N);break}else switch(N){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ph:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",N);break}v=null,_=null,T=null,b=null,y.set(0,0,0),E=0,f=N,w=ze}return}ce=ce||$,ye=ye||te,Be=Be||Se,($!==g||ce!==M)&&(i.blendEquationSeparate(Oe[$],Oe[ce]),g=$,M=ce),(te!==v||Se!==_||ye!==T||Be!==b)&&(i.blendFuncSeparate(De[te],De[Se],De[ye],De[Be]),v=te,_=Se,T=ye,b=Be),(je.equals(y)===!1||pe!==E)&&(i.blendColor(je.r,je.g,je.b,pe),y.copy(je),E=pe),f=N,w=!1}function Ve(N,$){N.side===Wt?ge(i.CULL_FACE):ae(i.CULL_FACE);let te=N.side===pn;$&&(te=!te),Qe(te),N.blending===Gr&&N.transparent===!1?xt(Xs):xt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Se=N.stencilWrite;o.setTest(Se),Se&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function ot(N){N!==hd?(ae(i.CULL_FACE),N!==P&&(N===Rh?i.cullFace(i.BACK):N===ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),P=N}function qe(N){N!==L&&(k&&i.lineWidth(N),L=N)}function dt(N,$,te){N?(ae(i.POLYGON_OFFSET_FILL),(I!==$||B!==te)&&(I=$,B=te,a.getReversed()&&($=-$,te=-te),i.polygonOffset($,te))):ge(i.POLYGON_OFFSET_FILL)}function tt(N){N?ae(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function _t(N){N===void 0&&(N=i.TEXTURE0+O-1),z!==N&&(i.activeTexture(N),z=N)}function nt(N,$,te){te===void 0&&(z===null?te=i.TEXTURE0+O-1:te=z);let Se=Y[te];Se===void 0&&(Se={type:void 0,texture:void 0},Y[te]=Se),(Se.type!==N||Se.texture!==$)&&(z!==te&&(i.activeTexture(te),z=te),i.bindTexture(N,$||de[N]),Se.type=N,Se.texture=$)}function W(){let N=Y[z];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ut(){try{i.compressedTexImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function vt(){try{i.texSubImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function we(){try{i.texSubImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function Ke(){try{i.texStorage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function D(){try{i.texStorage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function R(){try{i.texImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function K(){try{i.texImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function fe(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function re(N,$){d[N]!==$&&(i.pixelStorei(N,$),d[N]=$)}function be(N){Q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function xe(N){J.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function ee(N,$){let te=l.get($);te===void 0&&(te=new WeakMap,l.set($,te));let Se=te.get(N);Se===void 0&&(Se=i.getUniformBlockIndex($,N.name),i.uniformBlockBinding($,Se,Se),te.set(N,Se))}function ie(N,$,te){let ce=l.get($).get(N);c[ce]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,te),c[ce]=te)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},z=null,Y={},u={},c={},p=new WeakMap,x=[],S=null,m=!1,f=null,g=null,v=null,_=null,M=null,T=null,b=null,y=new Ne(0,0,0),E=0,w=!1,C=null,P=null,L=null,I=null,B=null,Q.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:ge,bindFramebuffer:We,drawBuffers:Pe,useProgram:Le,setBlending:xt,setMaterial:Ve,setFlipSided:Qe,setCullFace:ot,setLineWidth:qe,setPolygonOffset:dt,setScissorTest:tt,activeTexture:_t,bindTexture:nt,unbindTexture:W,compressedTexImage2D:Ut,compressedTexImage3D:pt,texImage2D:R,texImage3D:K,pixelStorei:re,getParameter:fe,updateUBOMapping:ee,uniformBlockBinding:ie,texStorage2D:Ke,texStorage3D:D,texSubImage2D:vt,texSubImage3D:we,compressedTexSubImage2D:mt,compressedTexSubImage3D:ke,scissor:be,viewport:xe,reset:he}}function Hv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ze,h=new WeakMap,d=new Set,u,p=new WeakMap,x=new Set,S=new FinalizationRegistry(D=>x.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(D,R){return m?new OffscreenCanvas(D,R):Er("canvas")}function g(D,R,K){let fe=1,re=Ke(D);if((re.width>K||re.height>K)&&(fe=K/Math.max(re.width,re.height)),fe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let be=Math.floor(fe*re.width),xe=Math.floor(fe*re.height);u===void 0&&(u=f(be,xe));let ee=R?f(be,xe):u;return ee.width=be,ee.height=xe,ee.getContext("2d").drawImage(D,0,0,be,xe),Ge("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+be+"x"+xe+")."),ee}else return"data"in D&&Ge("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function v(D){return D.generateMipmaps}function _(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(D,R,K,fe,re,be=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let xe;fe&&(xe=e.get("EXT_texture_norm16"),xe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=R;if(R===i.RED&&(K===i.FLOAT&&(ee=i.R32F),K===i.HALF_FLOAT&&(ee=i.R16F),K===i.UNSIGNED_BYTE&&(ee=i.R8),K===i.UNSIGNED_SHORT&&xe&&(ee=xe.R16_EXT),K===i.SHORT&&xe&&(ee=xe.R16_SNORM_EXT)),R===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ee=i.R8UI),K===i.UNSIGNED_SHORT&&(ee=i.R16UI),K===i.UNSIGNED_INT&&(ee=i.R32UI),K===i.BYTE&&(ee=i.R8I),K===i.SHORT&&(ee=i.R16I),K===i.INT&&(ee=i.R32I)),R===i.RG&&(K===i.FLOAT&&(ee=i.RG32F),K===i.HALF_FLOAT&&(ee=i.RG16F),K===i.UNSIGNED_BYTE&&(ee=i.RG8),K===i.UNSIGNED_SHORT&&xe&&(ee=xe.RG16_EXT),K===i.SHORT&&xe&&(ee=xe.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ee=i.RG8UI),K===i.UNSIGNED_SHORT&&(ee=i.RG16UI),K===i.UNSIGNED_INT&&(ee=i.RG32UI),K===i.BYTE&&(ee=i.RG8I),K===i.SHORT&&(ee=i.RG16I),K===i.INT&&(ee=i.RG32I)),R===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),K===i.UNSIGNED_INT&&(ee=i.RGB32UI),K===i.BYTE&&(ee=i.RGB8I),K===i.SHORT&&(ee=i.RGB16I),K===i.INT&&(ee=i.RGB32I)),R===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),K===i.UNSIGNED_INT&&(ee=i.RGBA32UI),K===i.BYTE&&(ee=i.RGBA8I),K===i.SHORT&&(ee=i.RGBA16I),K===i.INT&&(ee=i.RGBA32I)),R===i.RGB&&(K===i.UNSIGNED_SHORT&&xe&&(ee=xe.RGB16_EXT),K===i.SHORT&&xe&&(ee=xe.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),R===i.RGBA){let ie=be?Aa:rt.getTransfer(re);K===i.FLOAT&&(ee=i.RGBA32F),K===i.HALF_FLOAT&&(ee=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ee=ie===Mt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&xe&&(ee=xe.RGBA16_EXT),K===i.SHORT&&xe&&(ee=xe.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function b(D,R){let K;return D?R===null||R===Hn||R===Js?K=i.DEPTH24_STENCIL8:R===Wn?K=i.DEPTH32F_STENCIL8:R===Wr&&(K=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Hn||R===Js?K=i.DEPTH_COMPONENT24:R===Wn?K=i.DEPTH_COMPONENT32F:R===Wr&&(K=i.DEPTH_COMPONENT16),K}function y(D,R){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ht&&D.minFilter!==wt?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function E(D){let R=new WeakRef(D);n.get(D).__ref=R,x.add(R),S.register(D,R,R)}function w(D){let R=n.get(D).__ref;R!==void 0&&(x.delete(R),S.unregister(R))}function C(D){L(D.target)}function P(D){I(D.target)}function L(D){D.removeEventListener("dispose",C),w(D),O(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function I(D){D.removeEventListener("dispose",P),w(D),Z(D)}function B(){for(let D of x){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?I(R):L(R))}x.clear(),d.clear()}function O(D){let R=n.get(D);if(R.__webglInit===void 0)return;let K=D.source,fe=p.get(K);if(fe){let re=fe[R.__cacheKey];re.usedTimes--,re.usedTimes===0&&k(D),Object.keys(fe).length===0&&p.delete(K)}n.remove(D)}function k(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let K=D.source,fe=p.get(K);delete fe[R.__cacheKey],a.memory.textures--}function Z(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let K=D.depthTexture;if(K&&K.renderTarget===D&&L(K),D.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(R.__webglFramebuffer[re]))for(let be=0;be<R.__webglFramebuffer[re].length;be++)i.deleteFramebuffer(R.__webglFramebuffer[re][be]);else i.deleteFramebuffer(R.__webglFramebuffer[re]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[re])}else{if(Array.isArray(R.__webglFramebuffer))for(let re=0;re<R.__webglFramebuffer.length;re++)i.deleteFramebuffer(R.__webglFramebuffer[re]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let re=0;re<R.__webglColorRenderbuffer.length;re++)R.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[re]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let fe=D.textures;for(let re=0,be=fe.length;re<be;re++){let xe=n.get(fe[re]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(fe[re])}n.remove(D)}let X=0;function z(){X=0}function Y(){return X}function ue(D){X=D}function Me(){let D=X;return D>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,D}function Q(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function J(D,R){let K=n.get(D);if(D.isVideoTexture&&mt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){let fe=D.image;if(fe===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(K,D,R);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+R)}function ne(D,R){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){Ve(K,D,R);return}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+R)}function de(D,R){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){Ve(K,D,R);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+R)}function ae(D,R){let K=n.get(D);if(D.version>0&&K.__version!==D.version){Qe(K,D,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+R)}let ge={[Zn]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Tr]:i.MIRRORED_REPEAT},We={[Ht]:i.NEAREST,[Ic]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[wt]:i.LINEAR,[Hr]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},Pe={[kd]:i.NEVER,[Qh]:i.ALWAYS,[Bd]:i.LESS,[Jh]:i.LEQUAL,[zd]:i.EQUAL,[Zh]:i.GEQUAL,[Gd]:i.GREATER,[Vd]:i.NOTEQUAL};function Le(D,R){if(R.type===Wn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===wt||R.magFilter===Hr||R.magFilter===Ys||R.magFilter===Nn||R.minFilter===wt||R.minFilter===Hr||R.minFilter===Ys||R.minFilter===Nn)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ge[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ge[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ge[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,We[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,We[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Pe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ht||R.minFilter!==Ys&&R.minFilter!==Nn||R.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Oe(D,R){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",C),E(R));let fe=R.source,re=p.get(fe);re===void 0&&(re={},p.set(fe,re));let be=Q(R);if(be!==D.__cacheKey){re[be]===void 0&&(re[be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),re[be].usedTimes++;let xe=re[D.__cacheKey];xe!==void 0&&(re[D.__cacheKey].usedTimes--,xe.usedTimes===0&&k(R)),D.__cacheKey=be,D.__webglTexture=re[be].texture}return K}function De(D,R,K){return Math.floor(Math.floor(D/K)/R)}function xt(D,R,K,fe){let be=D.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,K,fe,R.data);else{be.sort((N,$)=>N.start-$.start);let xe=0;for(let N=1;N<be.length;N++){let $=be[xe],te=be[N],Se=$.start+$.count,ce=De(te.start,R.width,4),ye=De($.start,R.width,4);te.start<=Se+1&&ce===ye&&De(te.start+te.count-1,R.width,4)===ce?$.count=Math.max($.count,te.start+te.count-$.start):(++xe,be[xe]=te)}be.length=xe+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let N=0,$=be.length;N<$;N++){let te=be[N],Se=Math.floor(te.start/4),ce=Math.ceil(te.count/4),ye=Se%R.width,Be=Math.floor(Se/R.width),je=ce,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,ye,Be,je,pe,K,fe,R.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function Ve(D,R,K){let fe=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(fe=i.TEXTURE_3D);let re=Oe(D,R),be=R.source;t.bindTexture(fe,D.__webglTexture,i.TEXTURE0+K);let xe=n.get(be);if(be.version!==xe.__version||re===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let pe=rt.getPrimaries(rt.workingColorSpace),ze=R.colorSpace===Ji?null:rt.getPrimaries(R.colorSpace),$e=R.colorSpace===Ji||pe===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let ie=g(R.image,!1,s.maxTextureSize);ie=ke(R,ie);let he=r.convert(R.format,R.colorSpace),N=r.convert(R.type),$=T(R.internalFormat,he,N,R.normalized,R.colorSpace,R.isVideoTexture);Le(fe,R);let te,Se=R.mipmaps,ce=R.isVideoTexture!==!0,ye=xe.__version===void 0||re===!0,Be=be.dataReady,je=y(R,ie);if(R.isDepthTexture)$=b(R.format===Yi,R.type),ye&&(ce?t.texStorage2D(i.TEXTURE_2D,1,$,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,$,ie.width,ie.height,0,he,N,null));else if(R.isDataTexture)if(Se.length>0){ce&&ye&&t.texStorage2D(i.TEXTURE_2D,je,$,Se[0].width,Se[0].height);for(let pe=0,ze=Se.length;pe<ze;pe++)te=Se[pe],ce?Be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,he,N,te.data):t.texImage2D(i.TEXTURE_2D,pe,$,te.width,te.height,0,he,N,te.data);R.generateMipmaps=!1}else ce?(ye&&t.texStorage2D(i.TEXTURE_2D,je,$,ie.width,ie.height),Be&&xt(R,ie,he,N)):t.texImage2D(i.TEXTURE_2D,0,$,ie.width,ie.height,0,he,N,ie.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ce&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,$,Se[0].width,Se[0].height,ie.depth);for(let pe=0,ze=Se.length;pe<ze;pe++)if(te=Se[pe],R.format!==Un)if(he!==null)if(ce){if(Be)if(R.layerUpdates.size>0){let $e=cu(te.width,te.height,R.format,R.type);for(let Te of R.layerUpdates){let ct=te.data.subarray(Te*$e/te.data.BYTES_PER_ELEMENT,(Te+1)*$e/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Te,te.width,te.height,1,he,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,ie.depth,he,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,$,te.width,te.height,ie.depth,0,te.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,ie.depth,he,N,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,$,te.width,te.height,ie.depth,0,he,N,te.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{ce&&ye&&t.texStorage2D(i.TEXTURE_2D,je,$,Se[0].width,Se[0].height);for(let pe=0,ze=Se.length;pe<ze;pe++)te=Se[pe],R.format!==Un?he!==null?ce?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,he,te.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,$,te.width,te.height,0,te.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,he,N,te.data):t.texImage2D(i.TEXTURE_2D,pe,$,te.width,te.height,0,he,N,te.data)}else if(R.isDataArrayTexture)if(ce){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,$,ie.width,ie.height,ie.depth),Be)if(R.layerUpdates.size>0){let pe=cu(ie.width,ie.height,R.format,R.type);for(let ze of R.layerUpdates){let $e=ie.data.subarray(ze*pe/ie.data.BYTES_PER_ELEMENT,(ze+1)*pe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,ie.width,ie.height,1,he,N,$e)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,he,N,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,ie.width,ie.height,ie.depth,0,he,N,ie.data);else if(R.isData3DTexture)ce?(ye&&t.texStorage3D(i.TEXTURE_3D,je,$,ie.width,ie.height,ie.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,he,N,ie.data)):t.texImage3D(i.TEXTURE_3D,0,$,ie.width,ie.height,ie.depth,0,he,N,ie.data);else if(R.isFramebufferTexture){if(ye)if(ce)t.texStorage2D(i.TEXTURE_2D,je,$,ie.width,ie.height);else{let pe=ie.width,ze=ie.height;for(let $e=0;$e<je;$e++)t.texImage2D(i.TEXTURE_2D,$e,$,pe,ze,0,he,N,null),pe>>=1,ze>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),ie.parentNode!==pe){pe.appendChild(ie),d.add(R),pe.onpaint=ze=>{let $e=ze.changedElements;for(let Te of d)$e.includes(Te.image)&&(Te.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let $e=i.RGBA,Te=i.RGBA,ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$e,Te,ct,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(ce&&ye){let pe=Ke(Se[0]);t.texStorage2D(i.TEXTURE_2D,je,$,pe.width,pe.height)}for(let pe=0,ze=Se.length;pe<ze;pe++)te=Se[pe],ce?Be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,he,N,te):t.texImage2D(i.TEXTURE_2D,pe,$,he,N,te);R.generateMipmaps=!1}else if(ce){if(ye){let pe=Ke(ie);t.texStorage2D(i.TEXTURE_2D,je,$,pe.width,pe.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,N,ie)}else t.texImage2D(i.TEXTURE_2D,0,$,he,N,ie);v(R)&&R.mipmapsAutoUpdate===!0&&_(fe),xe.__version=be.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Qe(D,R,K){if(R.image.length!==6)return;let fe=Oe(D,R),re=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+K);let be=n.get(re);if(re.version!==be.__version||fe===!0){t.activeTexture(i.TEXTURE0+K);let xe=rt.getPrimaries(rt.workingColorSpace),ee=R.colorSpace===Ji?null:rt.getPrimaries(R.colorSpace),ie=R.colorSpace===Ji||xe===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let he=R.isCompressedTexture||R.image[0].isCompressedTexture,N=R.image[0]&&R.image[0].isDataTexture,$=[];for(let Te=0;Te<6;Te++)!he&&!N?$[Te]=g(R.image[Te],!0,s.maxCubemapSize):$[Te]=N?R.image[Te].image:R.image[Te],$[Te]=ke(R,$[Te]);let te=$[0],Se=r.convert(R.format,R.colorSpace),ce=r.convert(R.type),ye=T(R.internalFormat,Se,ce,R.normalized,R.colorSpace),Be=R.isVideoTexture!==!0,je=be.__version===void 0||fe===!0,pe=re.dataReady,ze=y(R,te);Le(i.TEXTURE_CUBE_MAP,R);let $e;if(R.isDepthTexture){if(ye=b(R.format===Yi,R.type),je)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,te.width,te.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ye,te.width,te.height,0,Se,ce,null)}else if(he){Be&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ye,te.width,te.height);for(let Te=0;Te<6;Te++){$e=$[Te].mipmaps;for(let ct=0;ct<$e.length;ct++){let zt=$e[ct];R.format!==Un?Se!==null?Be?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,0,0,zt.width,zt.height,Se,zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,ye,zt.width,zt.height,0,zt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,0,0,zt.width,zt.height,Se,ce,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,ye,zt.width,zt.height,0,Se,ce,zt.data)}}}else{if($e=R.mipmaps,Be&&je){$e.length>0&&ze++;let Te=Ke($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ye,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(N){Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,$[Te].width,$[Te].height,Se,ce,$[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ye,$[Te].width,$[Te].height,0,Se,ce,$[Te].data);for(let ct=0;ct<$e.length;ct++){let pi=$e[ct].image[Te].image;Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,0,0,pi.width,pi.height,Se,ce,pi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,ye,pi.width,pi.height,0,Se,ce,pi.data)}}else{Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Se,ce,$[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ye,Se,ce,$[Te]);for(let ct=0;ct<$e.length;ct++){let zt=$e[ct];Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,0,0,Se,ce,zt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,ye,Se,ce,zt.image[Te])}}}v(R)&&R.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),be.__version=re.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ot(D,R,K,fe,re,be){let xe=r.convert(K.format,K.colorSpace),ee=r.convert(K.type),ie=T(K.internalFormat,xe,ee,K.normalized,K.colorSpace),he=n.get(R),N=n.get(K);if(N.__renderTarget=R,!he.__hasExternalTextures){let $=Math.max(1,R.width>>be),te=Math.max(1,R.height>>be);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,be,ie,$,te,R.depth,0,xe,ee,null):t.texImage2D(re,be,ie,$,te,0,xe,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),we(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,re,N.__webglTexture,0,vt(R)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,re,N.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(D,R,K){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let fe=R.depthTexture,re=fe&&fe.isDepthTexture?fe.type:null,be=b(R.stencilBuffer,re),xe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(R),be,R.width,R.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(R),be,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,be,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,D)}else{let fe=R.textures;for(let re=0;re<fe.length;re++){let be=fe[re],xe=r.convert(be.format,be.colorSpace),ee=r.convert(be.type),ie=T(be.internalFormat,xe,ee,be.normalized,be.colorSpace);we(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(R),ie,R.width,R.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(R),ie,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ie,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(D,R,K){let fe=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(R.depthTexture);re.__renderTarget=R;let be=fe?R.depthTexture.image[0]:R.depthTexture.image;(!re.__webglTexture||be.width!==R.width||be.height!==R.height)&&(be.width=R.width,be.height=R.height,R.depthTexture.needsUpdate=!0),fe?ae(R.depthTexture,0):J(R.depthTexture,0);let xe=re.__webglTexture,ee=vt(R),ie=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,he=R.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Vi)we(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ie,xe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,he,ie,xe,0);else if(R.depthTexture.format===Yi)we(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ie,xe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,he,ie,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(D){let R=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let fe=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),fe){let re=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,fe.removeEventListener("dispose",re)};fe.addEventListener("dispose",re),R.__depthDisposeCallback=re}R.__boundDepthTexture=fe}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(K)for(let fe=0;fe<6;fe++)dt(R.__webglFramebuffer[fe],D,fe);else D.texture.mipmaps.length>0?dt(R.__webglFramebuffer[0],D,0):dt(R.__webglFramebuffer,D,0);else if(K){R.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[fe]),R.__webglDepthbuffer[fe]===void 0)R.__webglDepthbuffer[fe]=i.createRenderbuffer(),qe(R.__webglDepthbuffer[fe],D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=R.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,be)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),qe(R.__webglDepthbuffer,D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(D,R,K){let fe=n.get(D);R!==void 0&&ot(fe.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&tt(D)}function nt(D){let R=D.texture,K=n.get(D),fe=n.get(R);D.addEventListener("dispose",P),E(D);let re=D.textures,be=D.isWebGLCubeRenderTarget===!0,xe=re.length>1;if(xe||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=R.version,a.memory.textures++),be){K.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(R.mipmaps.length>0){K.__webglFramebuffer[ee]=[];for(let ie=0;ie<R.mipmaps.length;ie++)K.__webglFramebuffer[ee][ie]=i.createFramebuffer()}else K.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(R.mipmaps.length>0){K.__webglFramebuffer=[];for(let ee=0;ee<R.mipmaps.length;ee++)K.__webglFramebuffer[ee]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(xe)for(let ee=0,ie=re.length;ee<ie;ee++){let he=n.get(re[ee]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&we(D)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ee=0;ee<re.length;ee++){let ie=re[ee];K.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ee]);let he=r.convert(ie.format,ie.colorSpace),N=r.convert(ie.type),$=T(ie.internalFormat,he,N,ie.normalized,ie.colorSpace,D.isXRRenderTarget===!0),te=vt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,$,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,K.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(K.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),Le(i.TEXTURE_CUBE_MAP,R);for(let ee=0;ee<6;ee++)if(R.mipmaps.length>0)for(let ie=0;ie<R.mipmaps.length;ie++)ot(K.__webglFramebuffer[ee][ie],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else ot(K.__webglFramebuffer[ee],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);v(R)?_(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let ee=0,ie=re.length;ee<ie;ee++){let he=re[ee],N=n.get(he),$=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&($=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,N.__webglTexture),Le($,he),ot(K.__webglFramebuffer,D,he,i.COLOR_ATTACHMENT0+ee,$,0),v(he)&&_($)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ee=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,fe.__webglTexture),Le(ee,R),R.mipmaps.length>0)for(let ie=0;ie<R.mipmaps.length;ie++)ot(K.__webglFramebuffer[ie],D,R,i.COLOR_ATTACHMENT0,ee,ie);else ot(K.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,ee,0);v(R)?_(ee):R.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&tt(D)}function W(D){let R=D.textures;for(let K=0,fe=R.length;K<fe;K++){let re=R[K];if(v(re)&&re.mipmapsAutoUpdate===!0){let be=M(D),xe=n.get(re).__webglTexture;t.bindTexture(be,xe),_(be),t.unbindTexture()}}}let Ut=[];function pt(D){if(D.samples>0){if(we(D)===!1){let R=D.textures,K=D.width,fe=D.height,re=i.COLOR_BUFFER_BIT,be=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(D),ee=R.length>1;if(ee)for(let he=0;he<R.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let he=0;he<R.length;he++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[he]);let N=n.get(R[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,K,fe,0,0,K,fe,re,i.NEAREST),c===!0&&(Ut.length=0,Ut.push(i.COLOR_ATTACHMENT0+he),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ut.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let he=0;he<R.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,xe.__webglColorRenderbuffer[he]);let N=n.get(R[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function vt(D){return Math.min(s.maxSamples,D.samples)}function we(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function mt(D){let R=a.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function ke(D,R){let K=D.colorSpace,fe=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==Tn&&K!==Ji&&(rt.getTransfer(K)===Mt?(fe!==Un||re!==Fn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",K)),R}function Ke(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=Me,this.resetTextureUnits=z,this.getTextureUnits=Y,this.setTextureUnits=ue,this.setTexture2D=J,this.setTexture2DArray=ne,this.setTexture3D=de,this.setTextureCube=ae,this.rebindTextures=_t,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=we,this.dispose=B}function Wv(i,e){function t(n,s=Ji){let r,a=rt.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===jh)return i.RGB;if(n===Un)return i.RGBA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===gs)return i.RG;if(n===Oc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===Ja||n===Za||n===Qa||n===$a)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===zc||n===Gc||n===Vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Wc||n===qc||n===Xc||n===Kc||n===eo||n===jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===Wc)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xc)return r.COMPRESSED_R11_EAC;if(n===Kc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===eo)return r.COMPRESSED_RG11_EAC;if(n===jc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yc||n===Jc||n===Zc||n===Qc||n===$c||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===hl||n===ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===dl||n===to||n===pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xv=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vn({vertexShader:qv,fragmentShader:Xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,x=null,S=typeof XRWebGLBinding<"u",m=new bu,f={},g=t.getContextAttributes(),v=null,_=null,M=[],T=[],b=new Ze,y=null,E=null,w=new en;w.viewport=new Tt;let C=new en;C.viewport=new Tt;let P=[w,C],L=new Ec,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let J=M[Q];return J===void 0&&(J=new Ir,M[Q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Q){let J=M[Q];return J===void 0&&(J=new Ir,M[Q]=J),J.getGripSpace()},this.getHand=function(Q){let J=M[Q];return J===void 0&&(J=new Ir,M[Q]=J),J.getHandSpace()};function O(Q){let J=T.indexOf(Q.inputSource);if(J===-1)return;let ne=M[J];ne!==void 0&&(ne.update(Q.inputSource,Q.frame,l||a),ne.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Z);for(let Q=0;Q<M.length;Q++){let J=T[Q];J!==null&&(T[Q]=null,M[Q].disconnect(J))}I=null,B=null,m.reset();for(let Q in f)delete f[Q];if(e.setRenderTarget(v),p=null,u=null,d=null,s=null,_=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(b.width,b.height,!1),E!==null){let Q=E.camera;Q.fov=E.fov,Q.zoom=E.zoom,Q.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(b),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,de=null,ae=null;g.depth&&(ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?Yi:Vi,de=g.stencil?Js:Hn);let ge={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ge),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new An(u.textureWidth,u.textureHeight,{format:Un,type:Fn,depthTexture:new ci(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new An(p.framebufferWidth,p.framebufferHeight,{format:Un,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(Q){for(let J=0;J<Q.removed.length;J++){let ne=Q.removed[J],de=T.indexOf(ne);de>=0&&(T[de]=null,M[de].disconnect(ne))}for(let J=0;J<Q.added.length;J++){let ne=Q.added[J],de=T.indexOf(ne);if(de===-1){for(let ge=0;ge<M.length;ge++)if(ge>=T.length){T.push(ne),de=ge;break}else if(T[ge]===null){T[ge]=ne,de=ge;break}if(de===-1)break}let ae=M[de];ae&&ae.connect(ne)}}function X(Q,J){J===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(J.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let J=Q.near,ne=Q.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),L.near=C.near=w.near=J,L.far=C.far=w.far=ne,(I!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,B=L.far),L.layers.mask=Q.layers.mask|6,w.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let de=Q.parent,ae=L.cameras;X(L,de);for(let ge=0;ge<ae.length;ge++)X(ae[ge],de);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),E===null&&Q.isPerspectiveCamera&&(E={camera:Q,fov:Q.fov,zoom:Q.zoom}),z(Q,L,de)};function z(Q,J,ne){ne===null?Q.matrix.copy(J.matrixWorld):(Q.matrix.copy(ne.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(J.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(J.projectionMatrix),Q.projectionMatrixInverse.copy(J.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ks*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Q){return f[Q]};let Y=null;function ue(Q,J){if(h=J.getViewerPose(l||a),x=J,h!==null){let ne=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let de=!1;ne.length!==L.cameras.length&&(L.cameras.length=0,de=!0);for(let Pe=0;Pe<ne.length;Pe++){let Le=ne[Pe],Oe=null;if(p!==null)Oe=p.getViewport(Le);else{let xt=d.getViewSubImage(u,Le);Oe=xt.viewport,Pe===0&&(e.setRenderTargetTextures(_,xt.colorTexture,xt.depthStencilTexture),e.setRenderTarget(_))}let De=P[Pe];De===void 0&&(De=new en,De.layers.enable(Pe),De.viewport=new Tt,P[Pe]=De),De.matrix.fromArray(Le.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Le.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Pe===0&&(L.matrix.copy(De.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),de===!0&&L.cameras.push(De)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let Pe=d.getDepthInformation(ne[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,s.renderState)}if(ae&&ae.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let Pe=0;Pe<ne.length;Pe++){let Le=ne[Pe].camera;if(Le){let Oe=f[Le];Oe||(Oe=new za,f[Le]=Oe);let De=d.getCameraImage(Le);Oe.sourceTexture=De}}}}for(let ne=0;ne<M.length;ne++){let de=T[ne],ae=M[ne];de!==null&&ae!==void 0&&ae.update(de,J,l||a)}Y&&Y(Q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),x=null}let Me=new xp;Me.setAnimationLoop(ue),this.setAnimationLoop=function(Q){Y=Q},this.dispose=function(){}}},Kv=new Fe,Rp=new et;Rp.set(-1,0,0,0,1,0,0,0,1);function jv(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ru(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,g,v,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),S(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,g,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===pn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===pn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let g=e.get(f),v=g.envMap,_=g.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rp),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,g,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*g,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,g){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===pn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function S(m,f){let g=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yv(i,e,t,n){let s={},r={};function a(g,v){let _=v.program;n.uniformBlockBinding(g,_,s[g.id])}function o(g,v){let _=s[g.id];_===void 0&&(x(g),_=c(g),s[g.id]=_,g.addEventListener("dispose",m));let M=v.program;n.updateUBOMapping(g,M);let T=e.render.frame;r[g.id]!==T&&(l(g),r[g.id]=T)}function c(g){let v=i.createBuffer(),_=g.__size,M=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,M),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(g){let v=s[g.id],_=g.uniforms,M=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,b=_.length;T<b;T++){let y=_[T];if(Array.isArray(y))for(let E=0,w=y.length;E<w;E++)h(y[E],T,E,M);else h(y,T,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(g,v,_,M){if(u(g,v,_,M)===!0){let T=g.__offset,b=g.value;if(Array.isArray(b)){let y=0;for(let E=0;E<b.length;E++){let w=b[E],C=S(w,!0);d(w,g.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,g.__data)}}function d(g,v,_){typeof g=="number"||typeof g=="boolean"?v[_]=g:g.isMatrix3?(v[_]=g.elements[0],v[_+1]=g.elements[1],v[_+2]=g.elements[2],v[_+3]=0,v[_+4]=g.elements[3],v[_+5]=g.elements[4],v[_+6]=g.elements[5],v[_+7]=0,v[_+8]=g.elements[6],v[_+9]=g.elements[7],v[_+10]=g.elements[8],v[_+11]=0):ArrayBuffer.isView(g)?v.set(g.subarray(0,v.length-_),_):g.toArray(v,_)}function u(g,v,_,M){let T=g.value,b=v+"_"+_;if(Array.isArray(T)){M[b]===void 0&&(M[b]=[]);let y=M[b],E=!1;for(let w=0;w<T.length;w++)p(T[w],y,w)===!0&&(E=!0);return E}return p(T,M,b)}function p(g,v,_){if(v[_]===void 0)return typeof g=="number"||typeof g=="boolean"?v[_]=g:ArrayBuffer.isView(g)?v[_]=g.slice():v[_]=g.clone(),!0;{let M=v[_];if(typeof g=="number"||typeof g=="boolean"){if(M!==g)return v[_]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(M.equals(g)===!1)return M.copy(g),!0}}return!1}function x(g){let v=g.uniforms,_=0,M=16;for(let b=0,y=v.length;b<y;b++){let E=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,C=E.length;w<C;w++){let P=E[w],L=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(v[b])||Array.isArray(P.value),B=_;for(let k=0,Z=L.length;k<Z;k++){let X=L[k],z=S(X,I),Y=_%M,ue=Y%z.boundary,Me=Y+ue;_+=ue,Me!==0&&M-Me<z.storage&&(_+=M-Me),k===0&&(B=_),_+=z.storage}let O=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new O((_-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let T=_%M;return T>0&&(_+=M-T),g.__size=_,g.__cache={},this}function S(g,v){let _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=16,_.storage=48):g.isMatrix4?(_.boundary=16,_.storage=64):g.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(_.boundary=16,_.storage=g.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",g),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(g){let v=g.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:a,update:o,dispose:f}}var Jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function Zv(){return wi===null&&(wi=new xn(Jv,16,16,gs,ui),wi.name="DFG_LUT",wi.minFilter=wt,wi.magFilter=wt,wi.wrapS=Yn,wi.wrapT=Yn,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var vl=class{constructor(e={}){let{canvas:t=Hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Fn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let S=p,m=new Set([kc,Oc,Uc]),f=new Set([Fn,Hn,Wr,Js,Dc,Nc]),g=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,T=null,b=[],y=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,P=null,L=null,I=null,B=null;this._outputColorSpace=Vt;let O=0,k=0,Z=null,X=-1,z=null,Y=new Tt,ue=new Tt,Me=null,Q=new Ne(0),J=0,ne=t.width,de=t.height,ae=1,ge=null,We=null,Pe=new Tt(0,0,ne,de),Le=new Tt(0,0,ne,de),Oe=!1,De=new $n,xt=new dc,Ve=!1,Qe=!1,ot=new Fe,qe=new H,dt=new Tt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function nt(){return Z===null?ae:1}let W=n;function Ut(A,U){return t.getContext(A,U)}let pt,vt,we,mt,ke,Ke,D,R,K,fe,re,be,xe,ee,ie,he,N,$,te,Se,ce,ye,Be;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Te,!1),W===null){let U="webgl2";if(W=Ut(U,A),W===null)throw Ut(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(A){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Je("WebGLRenderer: "+A.message),A}function je(){pt=new c_(W),pt.init(),ce=new Wv(W,pt),vt=new Zx(W,pt,e,ce),we=new Vv(W,pt),vt.reversedDepthBuffer&&u&&we.buffers.depth.setReversed(!0),L=W.createFramebuffer(),I=W.createFramebuffer(),B=W.createFramebuffer(),mt=new u_(W),ke=new Rv,Ke=new Hv(W,pt,we,ke,vt,ce,mt),D=new o_(w),R=new d0(W),ye=new Yx(W,R),K=new l_(W,R,mt,ye),fe=new d_(W,K,R,ye,mt),$=new f_(W,vt,Ke),ie=new Qx(ke),re=new Ev(w,D,pt,vt,ye,ie),be=new jv(w,ke),xe=new Pv,ee=new Uv(pt),N=new jx(w,D,we,fe,x,c),he=new Gv(w,fe,vt),Be=new Yv(W,mt,vt,we),te=new Jx(W,pt,mt),Se=new h_(W,pt,mt),mt.programs=re.programs,w.capabilities=vt,w.extensions=pt,w.properties=ke,w.renderLists=xe,w.shadowMap=he,w.state=we,w.info=mt}S!==Fn&&(E=new m_(S,t.width,t.height,o,s,r));let pe=new xu(w,W);this.xr=pe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let A=pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(A){A!==void 0&&(ae=A,this.setSize(ne,de,!1))},this.getSize=function(A){return A.set(ne,de)},this.setSize=function(A,U,q=!0){if(pe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=A,de=U,t.width=Math.floor(A*ae),t.height=Math.floor(U*ae),q===!0&&(t.style.width=A+"px",t.style.height=U+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(ne*ae,de*ae).floor()},this.setDrawingBufferSize=function(A,U,q){ne=A,de=U,ae=q,t.width=Math.floor(A*q),t.height=Math.floor(U*q),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(S===Fn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(Pe)},this.setViewport=function(A,U,q,G){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,U,q,G),we.viewport(Y.copy(Pe).multiplyScalar(nt()).round())},this.getScissor=function(A){return A.copy(Le)},this.setScissor=function(A,U,q,G){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,U,q,G),we.scissor(ue.copy(Le).multiplyScalar(nt()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(A){we.setScissorTest(Oe=A)},this.setOpaqueSort=function(A){ge=A},this.setTransparentSort=function(A){We=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,q=!0){let G=0;if(A){let V=!1;if(Z!==null){let oe=Z.texture.format;V=m.has(oe)}if(V){let oe=Z.texture.type,me=f.has(oe),_e=N.getClearColor(),se=N.getClearAlpha(),Ee=_e.r,Ue=_e.g,Xe=_e.b;me?(g[0]=Ee,g[1]=Ue,g[2]=Xe,g[3]=se,W.clearBufferuiv(W.COLOR,0,g)):(v[0]=Ee,v[1]=Ue,v[2]=Xe,v[3]=se,W.clearBufferiv(W.COLOR,0,v))}else G|=W.COLOR_BUFFER_BIT}U&&(G|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&W.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),P=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),N.dispose(),xe.dispose(),ee.dispose(),Ke.dispose(),ke.dispose(),D.dispose(),fe.dispose(),K.dispose(),ye.dispose(),Be.dispose(),re.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Eo),pe.removeEventListener("sessionend",ha),Di.stop()};function ze(A){A.preventDefault(),Ea("WebGLRenderer: Context Lost."),C=!0}function $e(){Ea("WebGLRenderer: Context Restored."),C=!1;let A=mt.autoReset,U=he.enabled,q=he.autoUpdate,G=he.needsUpdate,V=he.type;je(),mt.autoReset=A,he.enabled=U,he.autoUpdate=q,he.needsUpdate=G,he.type=V}function Te(A){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ct(A){let U=A.target;U.removeEventListener("dispose",ct),zt(U)}function zt(A){pi(A),ke.remove(A)}function pi(A){let U=ke.get(A).programs;U!==void 0&&(U.forEach(function(q){re.releaseProgram(q)}),A.isShaderMaterial&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,q,G,V,oe){U===null&&(U=tt);let me=V.isMesh&&V.matrixWorld.determinantAffine()<0,_e=F(A,U,q,G,V);we.setMaterial(G,me);let se=q.index,Ee=1;if(G.wireframe===!0){if(se=K.getWireframeAttribute(q),se===void 0)return;Ee=2}let Ue=q.drawRange,Xe=q.attributes.position,Ie=Ue.start*Ee,Ye=(Ue.start+Ue.count)*Ee;oe!==null&&(Ie=Math.max(Ie,oe.start*Ee),Ye=Math.min(Ye,(oe.start+oe.count)*Ee)),se!==null?(Ie=Math.max(Ie,0),Ye=Math.min(Ye,se.count)):Xe!=null&&(Ie=Math.max(Ie,0),Ye=Math.min(Ye,Xe.count));let ut=Ye-Ie;if(ut<0||ut===1/0)return;ye.setup(V,G,_e,q,se);let He,it=te;if(se!==null&&(He=R.get(se),it=Se,it.setIndex(He)),V.isMesh)G.wireframe===!0?(we.setLineWidth(G.wireframeLinewidth*nt()),it.setMode(W.LINES)):it.setMode(W.TRIANGLES);else if(V.isLine){let It=G.linewidth;It===void 0&&(It=1),we.setLineWidth(It*nt()),V.isLineSegments?it.setMode(W.LINES):V.isLineLoop?it.setMode(W.LINE_LOOP):it.setMode(W.LINE_STRIP)}else V.isPoints?it.setMode(W.POINTS):V.isSprite&&it.setMode(W.TRIANGLES);if(V.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))it.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let It=V._multiDrawStarts,Re=V._multiDrawCounts,Xt=V._multiDrawCount,gt=se?R.get(se).bytesPerElement:1,Ni=ke.get(G).currentProgram.getUniforms();for(let $t=0;$t<Xt;$t++)Ni.setValue(W,"_gl_DrawID",$t),it.render(It[$t]/gt,Re[$t])}else if(V.isInstancedMesh)it.renderInstances(Ie,ut,V.count);else if(q.isInstancedBufferGeometry){let It=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Re=Math.min(q.instanceCount,It);it.renderInstances(Ie,ut,Re)}else it.render(Ie,ut)};function ss(A,U,q,G){P!==null&&A.isNodeMaterial&&P.setObject(G,A),Ve===!0&&ie.setState(A,q,!1),A.transparent===!0&&A.side===Wt&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,as(A,U,G),A.side=yi,A.needsUpdate=!0,as(A,U,G),A.side=Wt):as(A,U,G)}this.compile=function(A,U,q=null){q===null&&(q=A),P!==null&&P.renderStart(A,U,q),T=ee.get(q),T.init(U),y.push(T),q.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),A!==q&&A.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),Qe=this.localClippingEnabled,Ve=ie.init(this.clippingPlanes,Qe),Ve===!0&&ie.setGlobalState(this.clippingPlanes,U),P!==null&&he.render(T.state.shadowsArray,q,U);let G=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let oe=V.material;if(oe)if(Array.isArray(oe))for(let me=0;me<oe.length;me++){let _e=oe[me];ss(_e,q,U,V),G.add(_e)}else ss(oe,q,U,V),G.add(oe)}),T=y.pop(),P!==null&&P.renderEnd(),G},this.compileAsync=function(A,U,q=null){let G=this.compile(A,U,q);return new Promise(V=>{function oe(){if(G.forEach(function(me){let se=ke.get(me).currentProgram;(se===void 0||se.isReady())&&G.delete(me)}),G.size===0){V(A);return}setTimeout(oe,10)}pt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ar=null;function Ao(A){ar&&ar(A)}function Eo(){Di.stop()}function ha(){Di.start()}let Di=new xp;Di.setAnimationLoop(Ao),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(A){ar=A,pe.setAnimationLoop(A),A===null?Di.stop():Di.start()},pe.addEventListener("sessionstart",Eo),pe.addEventListener("sessionend",ha),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(A,U);let q=pe.enabled===!0&&pe.isPresenting===!0,G=E!==null&&(Z===null||q)&&E.begin(w,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(U),U=pe.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,U,Z),T=ee.get(A,y.length),T.init(U),T.state.textureUnits=Ke.getTextureUnits(),y.push(T),ot.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?xt.setFromArrayCamera(U):De.setFromProjectionMatrix(ot,Jn,U.reversedDepth),Qe=this.localClippingEnabled,Ve=ie.init(this.clippingPlanes,Qe),M=xe.get(A,b.length),M.init(),b.push(M),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let me=w.xr.getDepthSensingMesh();me!==null&&Mn(me,U,-1/0,w.sortObjects)}Mn(A,U,0,w.sortObjects),M.finish(),P!==null&&P.updateLights(T.state.lightsArray),w.sortObjects===!0&&M.sort(ge,We),_t=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,_t&&N.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),Ve===!0&&ie.beginShadows();let V=T.state.shadowsArray;if(he.render(V,A,U),Ve===!0&&ie.endShadows(),(G&&E.hasRenderPass())===!1){let me=M.opaque,_e=M.transmissive;if(T.setupLights(),U.isArrayCamera){let se=U.cameras;if(_e.length>0)for(let Ee=0,Ue=se.length;Ee<Ue;Ee++){let Xe=se[Ee];ua(me,_e,A,Xe)}_t&&N.render(A);for(let Ee=0,Ue=se.length;Ee<Ue;Ee++){let Xe=se[Ee];rs(M,A,Xe,Xe.viewport)}}else _e.length>0&&ua(me,_e,A,U),_t&&N.render(A),rs(M,A,U)}Z!==null&&k===0&&(Ke.updateMultisampleRenderTarget(Z),Ke.updateRenderTargetMipmap(Z)),G&&E.end(w),A.isScene===!0&&A.onAfterRender(w,A,U),ye.resetDefaultState(),X=-1,z=null,y.pop(),y.length>0?(T=y[y.length-1],Ke.setTextureUnits(T.state.textureUnits),Ve===!0&&ie.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,P!==null&&P.renderEnd()};function Mn(A,U,q,G){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let me=U.isArrayCamera?xt:De;if(!A.frustumCulled||A.intersectsFrustum(me)){G&&dt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ot);let _e=fe.update(A),se=A.material;se.visible&&M.push(A,_e,se,q,dt.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let me=U.isArrayCamera?xt:De;if(!A.frustumCulled||A.intersectsFrustum(me)){let _e=fe.update(A),se=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),dt.copy(A.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),dt.copy(_e.boundingSphere.center)),dt.applyMatrix4(A.matrixWorld).applyMatrix4(ot)),Array.isArray(se)){let Ee=_e.groups;for(let Ue=0,Xe=Ee.length;Ue<Xe;Ue++){let Ie=Ee[Ue],Ye=se[Ie.materialIndex];Ye&&Ye.visible&&M.push(A,_e,Ye,q,dt.z,Ie,U)}}else se.visible&&M.push(A,_e,se,q,dt.z,null,U)}}}let oe=A.children;for(let me=0,_e=oe.length;me<_e;me++)Mn(oe[me],U,q,G)}function rs(A,U,q,G){let{opaque:V,transmissive:oe,transparent:me}=A;T.setupLightsView(q),Ve===!0&&ie.setGlobalState(w.clippingPlanes,q),G&&we.viewport(Y.copy(G)),V.length>0&&or(V,U,q),oe.length>0&&or(oe,U,q),me.length>0&&or(me,U,q),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function ua(A,U,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Ie=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new An(1,1,{generateMipmaps:!0,type:Ie?ui:Fn,minFilter:Nn,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let oe=T.state.transmissionRenderTarget[G.id],me=G.viewport||Y;oe.setSize(me.z*w.transmissionResolutionScale,me.w*w.transmissionResolutionScale);let _e=w.getRenderTarget(),se=w.getActiveCubeFace(),Ee=w.getActiveMipmapLevel();w.setRenderTarget(oe),w.getClearColor(Q),J=w.getClearAlpha(),J<1&&w.setClearColor(16777215,.5),w.clear(),_t&&N.render(q);let Ue=w.toneMapping;w.toneMapping=Mi;let Xe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),Ve===!0&&ie.setGlobalState(w.clippingPlanes,G),or(A,q,G),Ke.updateMultisampleRenderTarget(oe),Ke.updateRenderTargetMipmap(oe),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Ye=0,ut=U.length;Ye<ut;Ye++){let He=U[Ye],{object:it,geometry:It,material:Re,group:Xt}=He;if(Re.side===Wt&&it.layers.test(G.layers)){let gt=Re.side;Re.side=pn,Re.needsUpdate=!0,Ro(it,q,G,It,Re,Xt),Re.side=gt,Re.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ke.updateMultisampleRenderTarget(oe),Ke.updateRenderTargetMipmap(oe))}w.setRenderTarget(_e,se,Ee),w.setClearColor(Q,J),Xe!==void 0&&(G.viewport=Xe),w.toneMapping=Ue}function or(A,U,q){let G=U.isScene===!0?U.overrideMaterial:null;for(let V=0,oe=A.length;V<oe;V++){let me=A[V],{object:_e,geometry:se,group:Ee}=me,Ue=me.material;Ue.allowOverride===!0&&G!==null&&(Ue=G),_e.layers.test(q.layers)&&Ro(_e,U,q,se,Ue,Ee)}}function Ro(A,U,q,G,V,oe){P!==null&&V.isNodeMaterial&&P.setObject(A,V),A.onBeforeRender(w,U,q,G,V,oe),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(w,U,q,G,A,oe),V.transparent===!0&&V.side===Wt&&V.forceSinglePass===!1?(V.side=pn,V.needsUpdate=!0,w.renderBufferDirect(q,U,G,V,A,oe),V.side=yi,V.needsUpdate=!0,w.renderBufferDirect(q,U,G,V,A,oe),V.side=Wt):w.renderBufferDirect(q,U,G,V,A,oe),A.onAfterRender(w,U,q,G,V,oe)}function fa(A){let U=0;for(let q of A)q.texture!==null&&U++;return U}function as(A,U,q){U.isScene!==!0&&(U=tt);let G=ke.get(A),V=T.state.lights,oe=T.state.shadowsArray,me=V.state.version,_e=re.getParameters(A,V.state,oe,U,q,T.state.lightProbeGridArray),se=re.getProgramCacheKey(_e),Ee=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Ue=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=D.get(A.envMap||G.environment,Ue),G.envMapRotation=G.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Ee===void 0&&(A.addEventListener("dispose",ct),Ee=new Map,G.programs=Ee,G.programVariants=new Map);let Xe=Ee.get(se);if(Xe!==void 0){if(G.currentProgram===Xe&&G.lightsStateVersion===me)return da(A,_e),Xe}else _e.uniforms=re.getUniforms(A),P!==null&&A.isNodeMaterial&&P.build(A,q,_e),A.onBeforeCompile(_e,w),Xe=re.acquireProgram(_e,se),Ee.set(se,Xe),G.uniforms=_e.uniforms;let Ie=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=ie.uniform),da(A,_e),G.needsLights=le(A),G.lightsStateVersion=me,G.needsLights&&(Ie.ambientLightColor.value=V.state.ambient,Ie.lightProbe.value=V.state.probe,Ie.sunLights.value=V.state.sun,Ie.sunLightShadows.value=V.state.sunShadow,Ie.directionalLights.value=V.state.directional,Ie.directionalLightShadows.value=V.state.directionalShadow,Ie.spotLights.value=V.state.spot,Ie.spotLightShadows.value=V.state.spotShadow,Ie.rectAreaLights.value=V.state.rectArea,Ie.ltc_1.value=V.state.rectAreaLTC1,Ie.ltc_2.value=V.state.rectAreaLTC2,Ie.pointLights.value=V.state.point,Ie.pointLightShadows.value=V.state.pointShadow,Ie.hemisphereLights.value=V.state.hemi,Ie.sunShadowMatrix.value=V.state.sunShadowMatrix,Ie.sunShadowCascade.value=V.state.sunShadowCascade,Ie.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ie.spotLightMatrix.value=V.state.spotLightMatrix,Ie.spotLightMap.value=V.state.spotLightMap,Ie.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=fa(T.state.lightProbeGridArray),G.currentProgram=Xe,G.uniformsList=null,Xe}function Vl(A,U,q,G,V){let oe=ke.get(A),me=oe.currentProgram.id+","+G+","+V,_e=oe.programVariants.get(me);return _e===void 0?(_e=as(A,U,q),oe.programVariants.set(me,_e)):(oe.currentProgram=_e,oe.uniformsList=null,oe.outputColorSpace=G,oe.toneMapping=V),_e}function ii(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Xr.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function da(A,U){let q=ke.get(A);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function F(A,U,q,G,V){U.isScene!==!0&&(U=tt),Ke.resetTextureUnits();let oe=U.fog,me=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,_e=Z===null?w.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:rt.workingColorSpace,se=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ee=D.get(G.envMap||me,se),Ue=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xe=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!q.morphAttributes.position,Ye=!!q.morphAttributes.normal,ut=!!q.morphAttributes.color,He=Mi;G.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(He=w.toneMapping);let it=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,It=it!==void 0?it.length:0,Re=ke.get(G),Xt=T.state.lights;if(Ve===!0&&(Qe===!0||A!==z)){let yt=A===z&&G.id===X;ie.setState(G,A,yt)}let gt=!1,Ni=!1;G.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Xt.state.version||V.isBatchedMesh&&Re.batching===!1||!V.isBatchedMesh&&Re.batching===!0||V.isBatchedMesh&&Re.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Re.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Re.instancing===!1||!V.isInstancedMesh&&Re.instancing===!0||V.isSkinnedMesh&&Re.skinning===!1||!V.isSkinnedMesh&&Re.skinning===!0||V.isInstancedMesh&&Re.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Re.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Re.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Re.instancingMorph===!1&&V.morphTexture!==null||Re.envMap!==Ee||G.fog===!0&&Re.fog!==oe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ie.numPlanes||Re.numIntersection!==ie.numIntersection)||Re.vertexAlphas!==Ue||Re.vertexTangents!==Xe||Re.morphTargets!==Ie||Re.morphNormals!==Ye||Re.morphColors!==ut||Re.morphTargetsCount!==It||Re.numLightProbeGrids!==fa(T.state.lightProbeGridArray)?gt=!0:(Re.outputColorSpace!==_e||Re.toneMapping!==He)&&(Ni=!0):(gt=!0,Re.__version=G.version);let $t=Re.currentProgram;(gt===!0||Ni===!0)&&($t=Ni===!0?Vl(G,U,V,_e,He):as(G,U,V),P&&G.isNodeMaterial&&P.onUpdateProgram(G,$t,Re));let Cs=!1,Sn=!1,In=!1,bt=$t.getUniforms(),Kt=Re.uniforms;if(we.useProgram($t.program)&&(Cs=!0,Sn=!0,In=!0),G.id!==X&&(X=G.id,Sn=!0),Cs||z!==A){we.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),bt.setValue(W,"projectionMatrix",A.projectionMatrix),bt.setValue(W,"viewMatrix",A.matrixWorldInverse);let Gt=bt.map.cameraPosition;Gt!==void 0&&Gt.setValue(W,qe.setFromMatrixPosition(A.matrixWorld)),vt.logarithmicDepthBuffer&&bt.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&bt.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,Sn=!0,In=!0)}if(Re.needsLights&&(Xt.state.sunShadowMap.length>0&&bt.setValue(W,"sunShadowMap",Xt.state.sunShadowMap,Ke),Xt.state.directionalShadowMap.length>0&&bt.setValue(W,"directionalShadowMap",Xt.state.directionalShadowMap,Ke),Xt.state.spotShadowMap.length>0&&bt.setValue(W,"spotShadowMap",Xt.state.spotShadowMap,Ke),Xt.state.pointShadowMap.length>0&&bt.setValue(W,"pointShadowMap",Xt.state.pointShadowMap,Ke)),V.isSkinnedMesh){bt.setOptional(W,V,"bindMatrix"),bt.setOptional(W,V,"bindMatrixInverse");let yt=V.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),bt.setValue(W,"boneTexture",yt.boneTexture,Ke))}V.isBatchedMesh&&(bt.setOptional(W,V,"batchingTexture"),bt.setValue(W,"batchingTexture",V._matricesTexture,Ke),bt.setOptional(W,V,"batchingIdTexture"),bt.setValue(W,"batchingIdTexture",V._indirectTexture,Ke),bt.setOptional(W,V,"batchingColorTexture"),V._colorsTexture!==null&&bt.setValue(W,"batchingColorTexture",V._colorsTexture,Ke));let ln=q.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&$.update(V,q,$t),(Sn||Re.receiveShadow!==V.receiveShadow)&&(Re.receiveShadow=V.receiveShadow,bt.setValue(W,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Kt.envMapIntensity.value=U.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=Zv()),Sn){if(bt.setValue(W,"toneMappingExposure",w.toneMappingExposure),Re.needsLights&&j(Kt,In),oe&&G.fog===!0&&be.refreshFogUniforms(Kt,oe),be.refreshMaterialUniforms(Kt,G,ae,de,T.state.transmissionRenderTarget[A.id]),Re.needsLights&&Re.numLightProbeGrids>0){let yt=_,Gt=0;for(let Kn of T.state.lightProbeGridArray)Kn.texture!==null&&(yt.textures[Gt]=Kn.texture,yt.min[Gt]=Kn.boundingBox.min,yt.max[Gt]=Kn.boundingBox.max,yt.resolution[Gt]=Kn.resolution,Gt++);for(let Kn in yt)yt[Kn].length=Gt;Kt.probesSH.value=yt.textures,Kt.probesMin.value=yt.min,Kt.probesMax.value=yt.max,Kt.probesResolution.value=yt.resolution}Xr.upload(W,ii(Re),Kt,Ke)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Xr.upload(W,ii(Re),Kt,Ke),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&bt.setValue(W,"center",V.center),bt.setValue(W,"modelViewMatrix",V.modelViewMatrix),bt.setValue(W,"normalMatrix",V.normalMatrix),bt.setValue(W,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let yt=G.uniformsGroups;for(let Gt=0,Kn=yt.length;Gt<Kn;Gt++){let pa=yt[Gt];Be.update(pa,$t),Be.bind(pa,$t)}}return $t}function j(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function le(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,U,q){let G=ke.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ke.get(A.texture).__webglTexture=U,ke.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let q=ke.get(A);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,q=0){Z=A,O=U,k=q;let G=null,V=!1,oe=!1;if(A){let _e=ke.get(A);if(_e.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(W.FRAMEBUFFER,_e.__webglFramebuffer),Y.copy(A.viewport),ue.copy(A.scissor),Me=A.scissorTest,we.viewport(Y),we.scissor(ue),we.setScissorTest(Me),X=-1;return}else if(_e.__webglFramebuffer===void 0)Ke.setupRenderTarget(A);else if(_e.__hasExternalTextures)Ke.rebindTextures(A,ke.get(A.texture).__webglTexture,ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ue=A.depthTexture;if(_e.__boundDepthTexture!==Ue){if(Ue!==null&&ke.has(Ue)&&(A.width!==Ue.image.width||A.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(A)}}let se=A.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(oe=!0);let Ee=ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ee[U])?G=Ee[U][q]:G=Ee[U],V=!0):A.samples>0&&Ke.useMultisampledRTT(A)===!1?G=ke.get(A).__webglMultisampledFramebuffer:Array.isArray(Ee)?G=Ee[q]:G=Ee,Y.copy(A.viewport),ue.copy(A.scissor),Me=A.scissorTest}else Y.copy(Pe).multiplyScalar(ae).floor(),ue.copy(Le).multiplyScalar(ae).floor(),Me=Oe;if(q!==0&&(G=L),we.bindFramebuffer(W.FRAMEBUFFER,G)&&we.drawBuffers(A,G),we.viewport(Y),we.scissor(ue),we.setScissorTest(Me),V){let _e=ke.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,q)}else if(oe){let _e=U;for(let se=0;se<A.textures.length;se++){let Ee=ke.get(A.textures[se]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+se,Ee.__webglTexture,q,_e)}}else if(A!==null&&q!==0){let _e=ke.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,_e.__webglTexture,q)}X=-1};function ve(A){let U=ke.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=vt.textureFormatReadable(A.format),U.__typeReadable=vt.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,q,G,V,oe,me,_e=0){if(!(A&&A.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(se=se[me],Array.isArray(se)&&(se=se[0])),se){we.bindFramebuffer(W.FRAMEBUFFER,se);try{let Ee=A.textures[_e],Ue=Ee.format,Xe=Ee.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+_e);let Ie=ve(Ee);if(Ie.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-G&&q>=0&&q<=A.height-V&&W.readPixels(U,q,G,V,ce.convert(Ue),ce.convert(Xe),oe)}finally{let Ee=Z!==null?ke.get(Z).__webglFramebuffer:null;we.bindFramebuffer(W.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(A,U,q,G,V,oe,me,_e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(se=se[me],Array.isArray(se)&&(se=se[0])),se)if(U>=0&&U<=A.width-G&&q>=0&&q<=A.height-V){we.bindFramebuffer(W.FRAMEBUFFER,se);let Ee=A.textures[_e],Ue=Ee.format,Xe=Ee.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+_e);let Ie=ve(Ee);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ye),W.bufferData(W.PIXEL_PACK_BUFFER,oe.byteLength,W.STREAM_READ),W.readPixels(U,q,G,V,ce.convert(Ue),ce.convert(Xe),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let ut=Z!==null?ke.get(Z).__webglFramebuffer:null;we.bindFramebuffer(W.FRAMEBUFFER,ut);let He=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await qd(W,He,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ye),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,oe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ye),W.deleteSync(He),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,q=0){let G=Math.pow(2,-q),V=Math.floor(A.image.width*G),oe=Math.floor(A.image.height*G),me=U!==null?U.x:0,_e=U!==null?U.y:0;Ke.setTexture2D(A,0),W.copyTexSubImage2D(W.TEXTURE_2D,q,0,0,me,_e,V,oe),we.unbindTexture()},this.copyTextureToTexture=function(A,U,q=null,G=null,V=0,oe=0){let me,_e,se,Ee,Ue,Xe,Ie,Ye,ut,He=A.isCompressedTexture?A.mipmaps[oe]:A.image;if(q!==null)me=q.max.x-q.min.x,_e=q.max.y-q.min.y,se=q.isBox3?q.max.z-q.min.z:1,Ee=q.min.x,Ue=q.min.y,Xe=q.isBox3?q.min.z:0;else{let bt=Math.pow(2,-V);me=Math.floor(He.width*bt),_e=Math.floor(He.height*bt),A.isDataArrayTexture?se=He.depth:A.isData3DTexture?se=Math.floor(He.depth*bt):se=1,Ee=0,Ue=0,Xe=0}G!==null?(Ie=G.x,Ye=G.y,ut=G.z):(Ie=0,Ye=0,ut=0);let it=ce.convert(U.format),It=ce.convert(U.type),Re;U.isData3DTexture?(Ke.setTexture3D(U,0),Re=W.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ke.setTexture2DArray(U,0),Re=W.TEXTURE_2D_ARRAY):(Ke.setTexture2D(U,0),Re=W.TEXTURE_2D),we.activeTexture(W.TEXTURE0),we.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,U.flipY),we.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),we.pixelStorei(W.UNPACK_ALIGNMENT,U.unpackAlignment);let Xt=we.getParameter(W.UNPACK_ROW_LENGTH),gt=we.getParameter(W.UNPACK_IMAGE_HEIGHT),Ni=we.getParameter(W.UNPACK_SKIP_PIXELS),$t=we.getParameter(W.UNPACK_SKIP_ROWS),Cs=we.getParameter(W.UNPACK_SKIP_IMAGES);we.pixelStorei(W.UNPACK_ROW_LENGTH,He.width),we.pixelStorei(W.UNPACK_IMAGE_HEIGHT,He.height),we.pixelStorei(W.UNPACK_SKIP_PIXELS,Ee),we.pixelStorei(W.UNPACK_SKIP_ROWS,Ue),we.pixelStorei(W.UNPACK_SKIP_IMAGES,Xe);let Sn=A.isDataArrayTexture||A.isData3DTexture,In=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let bt=ke.get(A),Kt=ke.get(U),ln=ke.get(bt.__renderTarget),yt=ke.get(Kt.__renderTarget);we.bindFramebuffer(W.READ_FRAMEBUFFER,ln.__webglFramebuffer),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Gt=0;Gt<se;Gt++)Sn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ke.get(A).__webglTexture,V,Xe+Gt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ke.get(U).__webglTexture,oe,ut+Gt)),W.blitFramebuffer(Ee,Ue,Ee+me,Ue+_e,Ie,Ye,Ie+me,Ye+_e,W.DEPTH_BUFFER_BIT,W.NEAREST);we.bindFramebuffer(W.READ_FRAMEBUFFER,null),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||ke.has(A)){let bt=ke.get(A),Kt=ke.get(U);we.bindFramebuffer(W.READ_FRAMEBUFFER,I),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,B);for(let ln=0;ln<se;ln++)Sn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,bt.__webglTexture,V,Xe+ln):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,bt.__webglTexture,V),In?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Kt.__webglTexture,oe,ut+ln):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Kt.__webglTexture,oe),V!==0?W.blitFramebuffer(Ee,Ue,Ee+me,Ue+_e,Ie,Ye,Ie+me,Ye+_e,W.COLOR_BUFFER_BIT,W.NEAREST):In?W.copyTexSubImage3D(Re,oe,Ie,Ye,ut+ln,Ee,Ue,me,_e):W.copyTexSubImage2D(Re,oe,Ie,Ye,Ee,Ue,me,_e);we.bindFramebuffer(W.READ_FRAMEBUFFER,null),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else In?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(Re,oe,Ie,Ye,ut,me,_e,se,it,It,He.data):U.isCompressedArrayTexture?W.compressedTexSubImage3D(Re,oe,Ie,Ye,ut,me,_e,se,it,He.data):W.texSubImage3D(Re,oe,Ie,Ye,ut,me,_e,se,it,It,He):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,oe,Ie,Ye,me,_e,it,It,He.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,oe,Ie,Ye,He.width,He.height,it,He.data):W.texSubImage2D(W.TEXTURE_2D,oe,Ie,Ye,me,_e,it,It,He);we.pixelStorei(W.UNPACK_ROW_LENGTH,Xt),we.pixelStorei(W.UNPACK_IMAGE_HEIGHT,gt),we.pixelStorei(W.UNPACK_SKIP_PIXELS,Ni),we.pixelStorei(W.UNPACK_SKIP_ROWS,$t),we.pixelStorei(W.UNPACK_SKIP_IMAGES,Cs),oe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&W.generateMipmap(Re),we.unbindTexture()},this.initRenderTarget=function(A){ke.get(A).__webglFramebuffer===void 0&&Ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ke.setTextureCube(A,0):A.isData3DTexture?Ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ke.setTexture2DArray(A,0):Ke.setTexture2D(A,0),we.unbindTexture()},this.resetState=function(){O=0,k=0,Z=null,we.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};function Cp(i,e,t){let{sin:n,cos:s,PI:r}=Math,a=new sn({color:16777215,flatShading:!0,side:Wt}),o=new At;o.setAttribute("position",new lt([-.059,.006,0,-.015,.002,-.029,.041,.006,-.023,.078,.017,0,.018,0,.027,-.027,.005,.02,0,.014,0,.02,.019,0],3)),o.setIndex([0,1,6,1,2,6,6,2,7,7,2,3,3,4,7,7,4,6,6,4,5,0,6,5]),o.computeVertexNormals();let c=new kt(o,a,760);c.frustumCulled=!1,c.receiveShadow=!0,i.add(c);let l=new Et,h=new Ne,d=[11958313,13539898,14068282,9601080,10112279,10056001],u=(P,L,I)=>{let B=n(P*89.1+L*173.65+733.71*I)*18829.715;return B-Math.floor(B)},p=1e7,x=1e7;function S(P,L){let I=Math.floor(P/6),B=Math.floor(L/6);if(p===I&&x===B)return;p=I,x=B;let O=0;for(let k=I-4;k<=I+4;k++)for(let Z=B-4;Z<=B+4;Z++){let X=6*(k+u(k,Z,0)),z=6*(Z+u(k,Z,1)),Y=u(k,Z,2),ue=Y<.2?12:Y<.6?4:2;for(let Me=0;Me<ue&&O<760;Me++){let Q=X+(u(k,Z,Me*5+3)-.5)*4.3,J=z+(u(k,Z,Me*5+4)-.5)*3.5,ne=e.ground(Q,J);ne<.024||ne>.26||Math.hypot(Q-649,J-178.6)<14||(l.position.set(Q,ne+.006,-J),l.rotation.set(0,u(k,Z,Me*5+5)*r*2,0),l.scale.setScalar(.53+u(k,Z,Me*5+6)*.62),l.updateMatrix(),c.setMatrixAt(O,l.matrix),c.setColorAt(O++,h.set(d[Math.floor(u(k,Z,Me*5+7)*6)])))}}c.count=O,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)}let m=new Yt;i.add(m);let f=new sn({color:3558500,flatShading:!0}),g=new sn({color:15656398,flatShading:!0});function v(P,L,I,B,O,k,Z,X){let z=new Nt(P,L);return z.position.set(I,B,O),z.scale.set(k,Z,X),z.castShadow=z.receiveShadow=!0,m.add(z),z}let _=new li(1,10,8),M=new xi(.088,.066,.398,10);for(let P of[-1,1]){let L=.128*P;v(_,f,.24,.537,L,.292,.111,.101),v(M,f,.47,.319,L,1,1,1).rotation.z=.13,v(_,f,.438,.512,L,.127,.122,.1),v(_,g,.577,.09,L,.155,.086,.081),v(_,g,.59,.041,L,.166,.038,.087);for(let I=0;I<3;I++)v(_,f,.561+I*.024,.168,L,.007,.006,.046)}let T=64,b=new Uint8Array(T*T*4);for(let P=0;P<T*T;P++){let L=(P%T+.5)/32-1,I=(Math.floor(P/T)+.5)/32-1;b[4*P+3]=Math.floor(Math.max(0,1-L*L-I*I)**2*101)}let y=new xn(b,T,T);y.magFilter=wt,y.needsUpdate=!0;let E=new kt(new Gn(1,1),new nn({map:y,transparent:!0,depthWrite:!1,color:1513762}),t.places.length);E.frustumCulled=!1,i.add(E);let w=-1e5,C=0;return P=>{let{x:L,y:I}=P;if(S(L,I),m.visible=!!P.seat,P.seat&&(m.rotation.y=P.seat.angle,m.position.set(L,P.seat.level,-I)),Math.hypot(w-L,C-I)>4){let B=0;w=L,C=I;for(let O of t.places)Math.hypot(O.x-L,O.y-I)>70||(l.position.set(O.x,O.z+.008,-O.y),l.scale.set(O.k==="bin"?1.05:1.35,O.k==="bin"?1.8:3.25,1),l.rotation.set(-r*.5,O.a,0,"YXZ"),l.updateMatrix(),E.setMatrixAt(B++,l.matrix));E.count=B,E.instanceMatrix.needsUpdate=!0}}}var on=i=>Math.floor(i/12),co=(i,e)=>i*4096+e;function Sl(i,e){let t=new Map,n=new Map,s=new Map;function r(f,g,v,_){let M=co(g,v),T=f.get(M);T?T.push(_):f.set(M,[_])}function a(f,g,v,_,M,T){for(let b=on(v);b<=on(M);++b)for(let y=on(_);y<=on(T);++y)r(f,b,y,g)}function o(f,g=!1,v=0,_=!1){let M=new Map,T=1/0,b=1/0,y=-1/0,E=-1/0;for(let C of f)for(let P=0,L=C.length-2;P<C.length;L=P,P+=2){let I=C[L],B=C[L+1],O=C[P],k=C[P+1];T=Math.min(T,I),y=Math.max(y,I),b=Math.min(b,B),E=Math.max(E,B);let Z=O-I,X=k-B,z=Math.hypot(Z,X);if(!z)continue;let Y={x:I,y:B,u:O,v:k,dx:Z,dy:X,length:z,sight:g,r:0};if(X)for(let ue=on(Math.min(B,k));ue<=on(Math.max(B,k));ue++)M.has(ue)||M.set(ue,[]),M.get(ue).push(Y);v||a(t,Y,Math.min(I,O),Math.min(B,k),Math.max(I,O),Math.max(B,k))}let w={rows:M,minX:T,maxX:y,minY:b,maxY:E,sight:g,height:v};return _||a(v?s:n,w,T,b,y,E),w}function c(f,g,v){if(g<f.minX||g>f.maxX||v<f.minY||v>f.maxY)return!1;let _=f.rows.get(on(v)),M=!1;if(_)for(let T of _)T.y>v!=T.v>v&&T.x+(v-T.y)*T.dx/T.dy>g&&(M=!M);return M}function l(f,g,v,_=!1){a(t,{x:f,y:g,r:v,sight:_,length:0},f-v,g-v,f+v,g+v)}let h=o(e.boundary,!0,0,!0);for(let f of e.buildings)for(let g of f)o(g,!0);for(let f of e.solid)o(f,!0);for(let f of e.low)o(f);for(let[f,g]of e.ground)o(g,!1,f);for(let[f,g,v]of e.circles)l(f,g,v);for(let[f,g,v,,,_,M]of i.trees)l(g,v,e.trunks[f]*Math.max(_,M),!0);for(let[f,g,v,,_,M,T,,b]of i.props){if(b==="people"||b==="bike"&&f>=4&&f<=7)continue;let y=e.props[f],E=[],w=Math.cos(_),C=Math.sin(_);if(y){for(let P=0;P<y.length;P+=2){let L=y[P]*M,I=y[P+1]*T;E.push(g+L*w-I*C,v+L*C+I*w)}o([E])}}function d(f,g){let v=0,_=s.get(co(on(f),on(g)));if(_)for(let M of _)M.height>v&&c(M,f,g)&&(v=M.height);return v}function u(f,g,v){if(!c(h,f,g))return!1;let _=n.get(co(on(f),on(g)));if(_){for(let M of _)if((!v||M.sight)&&c(M,f,g))return!1}return!0}function p(f,g,v=.29){if(!u(f,g,!1))return!1;for(let _=on(f-v);_<=on(f+v);_++)for(let M=on(g-v);M<=on(g+v);M++){let T=t.get(co(_,M));if(T)for(let b of T){let y=f-b.x,E=g-b.y;if(b.length){let w=Math.max(0,Math.min(1,(y*b.dx+E*b.dy)/(b.length*b.length)));y-=w*b.dx,E-=w*b.dy}if(y*y+E*E<(v+b.r)**2)return!1}}return!0}function x(f,g,v,_,M,T){let b=v*v+_*_,y=1,E=0,w=0,C=on(Math.min(f,f+v)-M),P=on(Math.max(f,f+v)+M),L=on(Math.min(g,g+_)-M),I=on(Math.max(g,g+_)+M);for(let B=C;B<=P;B++)for(let O=L;O<=I;O++){let k=t.get(co(B,O));if(k)for(let Z of k){if(T&&!Z.sight)continue;let X=f-Z.x,z=g-Z.y,Y=M+Z.r;if(Z.length){let ne=X*Z.dy-z*Z.dx>=0?1:-1,de=ne*Z.dy/Z.length,ae=-ne*Z.dx/Z.length,ge=-(de*v+ae*_);if(ge>1e-12){let We=(X*de+z*ae-Y)/ge;if(We>=-1e-8&&We<y){let Pe=(X+We*v)*Z.dx+(z+We*_)*Z.dy;Pe>=0&&Pe<=Z.length*Z.length&&(y=Math.max(0,We),E=de,w=ae)}}}let ue=X*X+z*z-Y*Y;if(T&&ue<=0)return{time:0};let Me=-(X*v+z*_);if(Me<=0)continue;let Q=Me*Me-b*ue;if(Q<=0)continue;let J=Math.max(0,ue/(Me+Math.sqrt(Q)));if(J<y){y=J;let ne=X+J*v,de=z+J*_,ae=Math.hypot(ne,de);ae&&(E=ne/ae,w=de/ae)}}}return{time:y,nx:E,ny:w}}function S(f,g,v,_,M=.29){for(let T=0;T<6;T++){let b=Math.hypot(v,_);if(b<=1e-8)break;let{time:y,nx:E,ny:w}=x(f,g,v,_,M,!1),C=y<1?Math.max(0,y-1e-5/b):1;if(f+=C*v,g+=C*_,y===1)break;let P=v*E+_*w;v=(v-P*E)*(1-y),_=(_-P*w)*(1-y)}return[f,g]}function m(f,g,v,_){return u(f,g,!0)&&u(v,_,!0)&&x(f,g,v-f,_-g,.001,!0).time===1}return{move:S,isFree:p,ground:d,clear:m,inCampus:(f,g)=>c(h,f,g)}}function Qv([i,e,,t]){let n=Math.cos(t),s=Math.sin(t);return[[[-.91,-.1],[-.56,-.24],[.53,-.29],[.91,-.1],[.91,.1],[.53,.29],[-.56,.24],[-.91,.1]].flatMap(([a,o])=>[i+a*n-o*s,e+a*s+o*n])]}function wl(i,e,t){let n=t.map(c=>c.bikes.map(Qv));function s(c){let l=e.low.concat(n.flatMap(h=>h.slice(0,c)));return Sl(i,{...e,low:l})}let r=s(1/0),a,o;return c=>c!==2&&c!==0?r:(c!==o&&(a=s(c),o=c),a)}var cn=2503749,jr=2369587,Ai=4740968,Qs=10596535,Tl=16775137,Pp=[16758807,2730475,2277281],Yr=[-1,1],{PI:Al,sin:Ip,cos:Lp}=Math,mn=null;function Dp(i){let e=[[],[]],t=new H(0,1,0);function n(o,c,l,h,d){o.translate(l,h,d);let u=new Ne(c??16777215),p=new Float32Array(o.attributes.position.count*3);for(let x=0;x<p.length;x+=3)u.toArray(p,x);o.setAttribute("color",new Lt(p,3)),e[+(c===mn)].push(o)}function s(o,c,l,h,d,u,p,x=0){n(new ei(d,u,p).rotateZ(x),o,c,l,h)}function r(o,c,l,h,d,u,p,x,S=i?7:4){let m=new H(u-l,p-h,x-d),f=new xi(c,c,m.length(),S,1,!0);f.applyQuaternion(new Ot().setFromUnitVectors(t,m.normalize())),n(f,o,(l+u)/2,(h+p)/2,(d+x)/2)}function a(o,c,l,h,d,u){n(new xi(d,d,u,i?12:6).rotateX(Al/2),o,c,l,h)}for(let o of Yr){let c=.559*o,l=.328;if(n(new hi(.301,.027,i?6:4,i?32:12),jr,c,l,0),i){n(new hi(.274,.009,4,32),Qs,c,l,0);for(let p=0;p<16;p++){let x=(p+.32*o)*Al/8;r(Qs,.0028,c,l,p%2?.026:-.026,c+.274*Lp(x),l+.274*Ip(x),0,3)}a(cn,c,l,0,.043,.13),a(Qs,c,l,0,.02,.155),s(16759881,c-.18*o,l+.045,0,.039,.071,.015,.2*o)}else for(let p=0;p<4;p++){let x=(p+.31*o)*Al/4,S=.288*Lp(x),m=.288*Ip(x);r(Ai,.005,c-S,l-m,0,c+S,l+m,0,3)}let h=o<0?.52:.66,d=o<0?2.47:2.26,u=new hi(.342,.014,4,i?17:7,d);n(u.scale(1,1,2.95).rotateZ(h),mn,c,l,0),i&&(r(Ai,.0055,c,l,.05*o,c-.324,.444,.034*o,4),r(Ai,.0055,c,l,-.05*o,c-.324,.444,-.034*o,4))}r(mn,.037,-.091,.303,0,-.248,.733,0),r(mn,.04,-.097,.316,0,.116,.397,0),r(mn,.04,.101,.385,0,.407,.748,0),r(mn,.021,-.185,.562,0,.072,.468,0),r(mn,.021,.056,.464,0,.396,.746,0),r(mn,.036,.421,.694,0,.379,.888,0),r(Qs,.022,.379,.88,0,.34,1.056,0),r(Qs,.021,-.246,.716,0,-.306,.879,0);for(let o of Yr)o<0&&!i||(r(mn,.019,-.56,.328,o*.055,-.244,.724,o*.03),r(mn,.017,-.56,.328,o*.055,-.091,.303,o*.055),r(mn,.021,.559,.328,o*.055,.418,.708,o*.023));if(i){for(let o of[.36,.48,.6]){let c=.101+.306*o,l=.385+.363*o;r(Tl,.041,c,l,0,c+.014,l+.0166,0)}r(cn,.038,-.241,.704,0,-.253,.743,0),r(cn,.035,.38,.882,0,.375,.911,0)}if(s(cn,-.357,.596,0,.114,.12,.126,-.57),s(mn,-.361,.636,0,.125,.052,.138,-.57),s(Ai,-.882,.455,0,.046,.088,.071,-.36),s(14761025,-.903,.457,0,.016,.056,.059,-.36),a(mn,-.091,.303,.081,.107,.037),s(mn,-.335,.32,.081,.455,.129,.035,-.05),i){a(mn,-.557,.327,.081,.067,.036),s(Tl,-.365,.331,.101,.196,.021,.005,-.05),a(cn,-.091,.303,0,.069,.218),a(Qs,-.09,.303,0,.029,.238);for(let o of Yr){let c=-.091+o*.121,l=.303-o*.087;r(Ai,.016,-.091,.303,o*.109,c,l,o*.122),s(cn,c,l,o*.161,.094,.029,.105),s(16759085,c,l,o*.214,.064,.017,.005)}}r(cn,.013,-.277,.31,.064,-.408,.017,.245),s(jr,-.407,.018,.245,.055,.023,.04),n(new li(1,i?12:6,i?6:3).scale(.111,.046,.102),jr,-.342,.895,0),i&&n(new li(1,10,5).scale(.109,.032,.047),jr,-.245,.903,0),s(cn,.335,1.06,0,.104,.061,.105,.26),i&&(s(Tl,.331,1.091,0,.077,.005,.075,.26),s(cn,.33,1.095,0,.051,.006,.051,.26));for(let o of Yr)r(Qs,.016,.34,1.056,0,.302,1.11,o*.195),r(jr,.024,.31,1.106,o*.166,.251,1.11,o*.284),i&&(r(Ai,.008,.31,1.084,o*.166,.316,1.057,o*.26),r(cn,.005,.31,1.084,o*.166,.41,.866,o*.102,4),r(Ai,.011,.559,.328,o*.066,.58,.742,o*.115),r(mn,.0245,.258,1.11,o*.274,.25,1.11,o*.284),n(new li(.023,7,4),jr,.25,1.11,o*.284));if(s(cn,.424,.772,0,.116,.055,.084),i){s(cn,.586,.751,0,.275,.021,.316);for(let o of Yr){s(cn,.586,.966,o*.185,.321,.022,.019),s(cn,.586+o*.157,.966,0,.019,.022,.379);for(let c=-3;c<=3;c++){let l=c/3;r(Ai,.0055,.586+.134*l,.75,o*.154,.586+.157*l,.966,o*.184,4),r(Ai,.0055,.586+o*.134,.75,l*.154,.586+o*.157,.966,l*.184,4)}s(cn,.586,.842,o*.167,.29,.01,.009),s(cn,.586+o*.145,.842,0,.009,.01,.34)}}else{s(cn,.586,.751,0,.275,.027,.316);for(let o of Yr){s(cn,.586,.966,o*.185,.321,.027,.021),s(cn,.586+o*.157,.966,0,.021,.027,.379);for(let c of[-1,0,1])r(Ai,.01,.586+c*.134,.75,o*.154,.586+c*.157,.966,o*.184,3)}}return s(mn,.741,.859,0,.024,.129,.191,-.105),s(Tl,.755,.867,0,.006,.034,.119,-.105),e.map(o=>{let c=[],l=[],h=[],d=[];for(let p of o){let x=c.length/3;for(let S of p.index.array)d.push(x+S);c.push(...p.attributes.position.array),l.push(...p.attributes.normal.array),h.push(...p.attributes.color.array),p.dispose()}let u=new At;return u.setIndex(d),u.setAttribute("position",new lt(c,3)),u.setAttribute("normal",new lt(l,3)),u.setAttribute("color",new lt(h,3)),u})}function $v(){let t=new Uint8Array(12288);for(let r=0;r<32;r++)for(let a=0;a<96;a++){let o=((a+.5)/96-.5)*2.24,c=(.5-(r+.5)/32)*.75,l=(d,u,p,x)=>Math.max(0,1-(d/p)**2-(u/x)**2)**2,h=62*l(o,c,1.11,.36)+145*l(Math.abs(o)-.559,c,.232,.096)+85*l(o+.407,c-.245,.11,.084);t.set([255,255,255,Math.round(h)],4*(r*96+a))}let n=new xn(t,96,32);n.minFilter=n.magFilter=wt,n.needsUpdate=!0;let s=new nn({map:n,color:1581108,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return[new Gn(2.24,.75).rotateX(-Al/2),s]}var $s;function El(i,e){$s??={near:Dp(!0),far:Dp(!1),shade:$v(),material:new sn({vertexColors:!0})};let t=[];for(let x of e)x.bikes.forEach(([S,m,f,g],v)=>{let _=new Fe().makeRotationY(g).setPosition(S,f+.009,-m),M=new Fe().makeRotationY(g).multiply(new Fe().makeRotationX(.043+.006*(v%3))).setPosition(S,f,-m);t.push({x:S,y:m,body:M,m:_,i:v,color:new Ne(Pp[(v+Number(x.id))%Pp.length])})});function n(x,S,m,f=$s.material){let g=new kt(x,f,t.length);return g.name="\u505C\u653E\u7684\u5171\u4EAB\u5355\u8F66",g.castShadow=m,g.receiveShadow=f===$s.material,g.frustumCulled=!1,g.instanceMatrix.setUsage(Cn),S&&t.length&&(g.setColorAt(0,t[0].color),g.instanceColor.setUsage(Cn)),g.visible=!1,g.count=0,i.add(g),g}let s=$s.near.map((x,S)=>n(x,S,!0)),r=$s.far.map((x,S)=>n(x,S,!1)),a=n($s.shade[0],!1,!1,$s.shade[1]),o=[...s,...r,a],c=1/0,l=1/0,h,d,u=0;function p(x,S,m,f=1/0){if(h===m&&d===f&&(x-c)**2+(S-l)**2<.36)return;c=x,l=S,h=m,d=f,u=0;for(let _ of o)_.count=0;let g=(m?21:10)**2,v=(m?100:59)**2;for(let _ of t){if(_.i>=f)continue;let M=(_.x-x)**2+(_.y-S)**2;if(M>v)continue;let[T,b]=M<=g?s:r;T.setMatrixAt(T.count++,_.body),b.setColorAt(b.count,_.color),b.setMatrixAt(b.count++,_.body),M<45**2&&a.setMatrixAt(a.count++,_.m),u++}for(let _ of o)if(_.visible=_.count>0,!!_.visible)for(let M of[_.instanceMatrix,_.instanceColor])M&&(M.clearUpdateRanges(),M.addUpdateRange(0,_.count*M.itemSize),M.needsUpdate=!0)}return{update:p,get count(){return u}}}var bs=["\u6885\u83DC\u6263\u8089\u997C","\u94C1\u677F\u725B\u8089\u6C49\u5821","\u6B63\u65B0\u9E21\u6392","\u4E34\u6986\u70B8\u9E21\u817F","\u5BCC\u5229\u6765","\u53E4\u65E9\u96C6"];var Jr="#25262c",Ct="#fff7e1",Np="#ffce75",lo="#e4f5ff",ho="#aa2530";function Fp(i){let e=document.createElement("canvas");e.width=i,e.height=i*2560/2048;let t=e.getContext("2d");t.scale(i/2048,i/2048);let n=(p,x,S,m,f)=>{t.fillStyle=f,t.fillRect(p,x,S,m)},s=(p,x,S,m,f=S)=>{t.beginPath(),t.ellipse(p,x,S,f,0,0,Math.PI*2),t.fillStyle=m,t.fill()};function r(p,x,S,m,f,g=1024,v=800,_="sans-serif"){t.fillStyle=f,t.font=v+" "+m+'px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",'+_,t.textBaseline="middle",t.textAlign="center",t.fillText(p,x,S,g)}function a(p,x,S,m,f,g,v){t.save(),t.shadowColor="#0f1013",t.shadowOffsetY=5,r(p,x,S,m,f,g),t.shadowOffsetY=0,t.shadowBlur=9*i/2048,t.shadowColor=v,r(p,x,S,m,f,g),t.restore()}function o(p,x,S,m,f,g){let v=t.createLinearGradient(p,x,p,x+m);v.addColorStop(0,f),v.addColorStop(1,g),n(p,x,S,m,v)}function c(p,x,S,m){if(t.save(),t.translate(x,S),t.scale(m/50,m/50),s(0,34,46,"#3b131539",8),p===0||p===4){s(0,6,46,"#99441e",32),s(0,-3,46,"#ffb451",32),s(0,-5,41,"#ffdd91",26);for(let f=0;f<32;f++){let g=f*2.4,v=6+f;s(v*Math.cos(g),.61*v*Math.sin(g)-6,1.4+f%4,["#b65b30","#de9141","#ffecc3"][f%3],1+f%3)}}else if(p===1){s(0,21,45,"#d77a26",15),n(-44,11,88,10,"#ffbf56");for(let f=-3;f<=3;f++)s(f*12,12+Math.sin(f*3)*5,12,"#7ea140",7);s(0,6,47,"#532d20",12),s(0,-4,46,"#f8ab30",8),s(0,-9,44,"#ab3220",6),s(0,-16,44,"#ffb54d",18);for(let f=0;f<13;f++)s(Math.cos(f*2.4)*Math.sqrt(f)*10,-16+Math.sin(f*2.4)*Math.sqrt(f)*4,2.6,Ct,1.4)}else if(p===6)n(-27,-29,54,67,"#efaa22"),n(-25,-28,50,66,"#ffdb68"),n(-23,-6,46,25,Ct),r("\u7389\u7C73",0,7,16,"#6f4b26"),n(5,-46,5,22,"#69b697"),n(-30,-32,60,9,"#fff9eb"),n(-22,-22,3,52,"#ffffff7a");else if(p===7){s(0,7,40,"#b29776",31),s(0,2,40,"#fffcf0",31),s(0,3,25,"#754525",18),s(0,1,19,"#edab3c",13);for(let f=-1;f<2;f++)s(f*10,4-f*5,5,"#729349",4);n(-38,18,76,10,"#313929")}else if(p===5){s(0,-5,32,"#e4525a");for(let f=-2;f<=2;f++)s(f*13,23+Math.cos(f*4)*4,6,"#e4525a",10);for(let f of[-1,1])s(f*13,-7,3,Ct);s(0,5,7,Ct,6),s(0,5,4,ho,3)}else{p===2?(t.translate(0,9),t.scale(1.32,1.05)):(t.rotate(.48),n(-6,4,12,36,Ct),s(-5,37,8,Ct),s(5,37,8,Ct)),s(0,-10,32,"#a7421d",35),s(-3,-14,31,"#ef8a26",33);for(let f=0;f<28;f++){let g=f*2.4,v=Math.sqrt(f)*5.5;s(-3+Math.cos(g)*v,-14+Math.sin(g)*v,2+f%3,[Np,"#ffc348","#d65e1d"][f%3])}}t.restore()}let l=[["\u6885\u83DC\u6263\u8089\u997C","\u53F0\u6E7E\u996D\u56E2","\u73B0\u70E4\u51FA\u7089"],["\u94C1\u677F\u725B\u8089\u6C49\u5821","\u7389\u7C73\u6C41","\u70B8\u9E21\u817F"],["\u6B63\u65B0\u9E21\u6392","\u9E21\u6392","\u73B0\u70B8\u9E21\u6392"],["\u4E34\u6986\u70B8\u9E21\u817F","\u70B8\u9E21\u817F","\u73B0\u70B8\u51FA\u9505"]],h=["\u53F0\u6E7E\u996D\u56E2\u3000\u9999\u9165\u6885\u83DC\u6263\u8089\u997C","\u94C1\u677F\u725B\u8089\u6C49\u5821\u3000 \u9E21\u6392\u3000 \u7389\u7C73\u6C41","\u6B63\u65B0\u9E21\u6392\u3000\u73B0\u70B9\u73B0\u70B8","\u672C\u5E97\u652F\u6301\u5C0F\u7A0B\u5E8F\u4E0B\u5355"],d=[[0,7,0],[1,6,3],[2,2,2],[3,3,3]],u=[[["#e3b544",ho],["#ffebb2",ho],["#ddf4ff","#275071"]],[["#e8f5ea","#315038"],["#294e44","#ffd339"],["#f8bb39","#c03520"]],[["#dfefef","#9d3023"],["#fff4d9",ho],["#c62c34",Ct]],[["#fce890",ho],["#f6de62","#94242b"],["#c73632",Ct]]];for(let p=0;p<4;p++){if(t.save(),t.translate(p%2*1024,Math.floor(p/2)*800),o(0,0,1024,272,"#35353c","#20212a"),p===0)n(37,44,155,181,Ct),s(114,113,63,"#e9ac35"),c(0,113,116,60),r("\u6885 \u83DC",114,197,33,Jr),a(bs[p],598,122,146,Np,758,"#fac26248"),r("\u73B0 \u70E4 \u51FA \u7089",764,228,36,Ct);else if(p===1){for(let m=0;m<2;m++)s(70,76+m*118,52,lo),r("\u997C\u9762"[m],70,79+m*118,60,"#3763a3");a(bs[p],571,117,139,lo,832,"#80bdff77"),r("\u9E21\u6392  |  \u7389\u7C73\u6C41",754,225,42,Ct)}else p===2?(a(bs[p],483,145,204,"#f4faff",880,"#cfebff40"),r("\xAE",932,67,51,lo)):(s(102,117,78,"#c66376"),s(102,117,65,Ct),c(3,102,122,55),a(bs[p],551,119,140,lo,708,"#95bfff68"),r("\u73B0 \u70B8 \u9E21 \u817F",658,225,35,Ct),c(3,952,132,78));let x=p>1;n(0,272,1024,120,x?"#350e17":"#131c24"),a(h[p],512,335,x?79:71,x?"#ff534d":"#cdedff",970,x?"#ff1212":"#91dbff");for(let m=275;m<390;m+=6)n(0,m,1024,1,"#110c154a");for(let m=1;m<1024;m+=6)n(m,272,1,120,"#110c1535");if(x)for(let m=6;m<1024;m+=20)for(let f of[280,384])n(m,f,10,3,"#f7574b");let S=l[p];n(0,392,1024,142,"#282729");for(let m=0;m<3;m++){let[f,g]=u[p][m],v=342*m;if(n(v+7,399,326,128,m===0?"#ffeebe":"#e7f6fa"),c(d[p][m],v+72,466,55),r(S[m],v+221,443,32,"#663822",182),n(v+143,471,153,3,"#ce8c50"),r(m===1?"\u53D6 \u9910":"\u73B0 \u5236",v+222,498,20,"#68514b"),n(v+5,535,330,264,Jr),n(v+11,541,318,251,f),p===1&&m===2)r("\u70B8\u9E21\u817F",v+170,672,96,g,295);else{r(S[m],v+170,595,51,g,294),p>1&&m===1?(c(p,v+114,696,67),c(p,v+214,714,69)):c(d[p][m],v+170,703,89);for(let _ of[-1,1])for(let M=0;M<3;M++)n(v+170+_*118-12,681+M*14,24,4,g)}}t.restore()}for(let p=0;p<2;p++){if(t.save(),t.translate(p*1024,1600),n(0,0,1024,448,Jr),!p)s(118,94,80,Ct),c(4,118,95,67),a(bs[4],471,95,136,Ct,478,"#fff8de50"),r("BAKERY",858,67,51,Ct,252),n(731,106,254,45,Ct),r("\u70D8 \u7119",856,130,34,Jr),r("\u9C9C \u70E4 \u9762 \u5305",512,233,61,lo);else{for(let x=0;x<10;x++)n(33+31*x,0,15,180,"#f5f2e3");n(348,4,660,172,"#fffef5"),r(bs[5],662,95,146,"#34333c",596,650),Array.from("\u624B\u4F5C\u8C46\u82B1\u751C\u54C1").forEach((x,S)=>{s(202+S*124,231,52,"#ffbf39",47),r(x,202+S*124,233,65,Jr)})}for(let x=0;x<2;x++)n(2+x*512,290,508,156,x?"#2e3839":p?"#ad4120":"#844924"),c(p?5:4,x*512+92,371,70),r((p?["\u7AE0\u9C7C\u70E7","\u624B\u4F5C\u8C46\u82B1"]:["\u73B0\u70E4\u9762\u5305","\u7CD5\u70B9"])[x],x*512+328,370,70,Ct,326);t.restore()}t.save(),t.translate(0,2048),n(0,0,2048,512,Jr),n(0,0,1024,256,"#342924"),r("BURGER KING",512,90,134,Ct,968),n(0,171,1024,85,"#8b3425"),r("\u6C49  \u5821  \u738B",512,214,58,Ct);for(let p=0;p<2;p++){let x=1024+512*p;r(p?"6":"1",x+110,128,156,Ct),r("\u53F7\u95E8",x+210,150,44,Ct),r("\u65E5\u65B0\u697C",x+374,145,58,Ct)}return n(0,256,1024,256,"#95918a"),a("H E Y T E A",388,389,122,"#fffefb",690,"#fff4d480"),r("\u559C \u8336",869,390,84,"#fffefb",234),n(1024,256,1024,256,"#be1526"),r("\u6768 \u56FD \u798F",1328,383,120,Ct,542),r("\u9EBB\u8FA3\u70EB",1812,357,74,Ct),r("YANGGUOFU",1812,439,38,Ct),t.restore(),e}var uo=23.6*Math.PI/180,Up=Math.cos(uo),Op=Math.sin(uo),er=(i,e)=>[-23.2305+Up*(.45-i)-Op*(41.6+e),-150.4915+Op*(.45-i)+Up*(41.6+e)];function kp(i){let e=(t,n,s,r)=>[[...er(t,s),...er(n,s),...er(n,r),...er(t,r)]];for(let t of[-32.68,33.45]){let n=Math.sign(t);i.solid.push(e(t-.1*n,t+.41*n,-29.58,.32))}i.ground.push([.151,e(-37.18,-32.68,-29.6,.4)]);for(let t of[-1,1])i.low.push(e(5.29*t,12.37*t,-.21,.168)),i.solid.push(e(12.12*t,12.38*t,.06,2.47))}function Bp(i,e,t){if(i==="east"||i==="west"){let c=i==="east"?1:-1,[l,h]=er(.45-c*(e<1?45:48.5),(e<1?c===1?28.9:29.8:c===1?34:27)-41.6);return t.isFree(l,h,.46)?{x:l,y:h,yaw:uo+(c===1?Math.PI:0),pitch:.129}:void 0}i==="1"&&e<1&&(i="left");let n=i==="left"?-1:i==="right"?1:0;if(!n&&i!=="1")return;let s=n*6.82,r=n?Math.min(17,Math.max(6,7.36/e)):Math.min(23,Math.max(15,24.8/e)),[a,o]=er(s,r);if(t.isFree(a,o,.46))return{x:a,y:o,yaw:uo-Math.PI/2-n*Math.atan(2.76/r),pitch:Math.atan((n?.66:1.66)/r)}}function zp(){let[i,e]=er(0,0),t=new Yt;t.name="\u65E5\u65B0\u697C \xB7 \u5317\u95E8\u4E00\u5C42",t.position.set(i,0,-e),t.rotation.y=uo+Math.PI;let n=[],s=[],r=[],a=[],o=[],c=9343635,l=3420985,h=2303017;function d(m,f,g){let v=new Fe().makeRotationY(g).setPosition(m,0,f);function _(T,b,y,E,w,C,P,L=!1){let I=new Fe().makeScale(E,w,C).setPosition(T,b,y).premultiply(v);(L?s:n).push([I,P])}function M(T,b,y,E,w,C,P,L,I=0,B=1024){let O=C%2*1024,k=C<6?Math.floor(C/2)*800:2048+(C>=8?256:0),Z=r.length/3;for(let[X,z]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Y=new H(T+X*E/2,b+z*w/2,y).applyMatrix4(v);r.push(Y.x,Y.y,Y.z),a.push((O+(X===1?B-2:I+2))/2048,1-(k+(z===1?P+2:L-2))/2560)}o.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}return{box:_,panel:M}}for(let m=0;m<4;m++){let{box:f,panel:g}=d([-10.55,-7.03,7.03,10.55][m],0,0),v=m===1?-.295:m===2?.295:0;f(0,3.61,-.025,3.52,1.01,.22,l),g(v,3.61,.092,3.49-2*Math.abs(v),.89,m,0,272);for(let M of[3.13,4.09])f(0,M,.028,3.52,.078,.22,14145225);f(0,2.871,-.06,3.52,.453,.23,h),g(v,2.87,.061,3.517-2*Math.abs(v),.402,m,272,392),f(0,1.85,-.398,3.51,1.77,.058,[5258546,4206892,6695465,4205097][m]);for(let M=0;M<4;M++)f(-.26+M*.162,1.735,-.343,.102,.219,.071,[10112313,10913626,7898226,9851715][(M+m)%4]),f(-.26+M*.162,1.868,-.343,.063,.052,.048,13942947);f(0,1.601,-.335,.981,.043,.141,c);for(let M=0;M<3;M++){let T=(M-1)*1.12;f(T,2.394,-.18,1.088,.433,.15,l),g(T,2.394,-.096,1.057,.4,m,392,534,M*342,M*342+340),f(T,2.164,-.225,.91,.018,.14,16768672),g(T,2.144,-.114,.886,.026,0,54,67,42,58)}f(0,.621,-.18,3.52,.912,.447,l),f(0,.227,.055,3.5,.118,.047,h),g(0,.644,.052,3.36,.758,m,534,800),f(0,1.064,-.1,3.49,.095,.534,c),f(0,1.029,.16,3.49,.025,.034,12961466);for(let M of[-1.718,1.718])f(M,1.896,-.167,.085,1.595,.39,l);for(let M of[-.56,.56])f(M,1.645,-.025,.059,1.115,.092,l);for(let M of[-1.122,1.122])f(M,1.637,-.038,1.065,1.066,.012,9291478,!0);let _=(m%2?1:-1)*1.11;for(let M of[1.164,1.397,1.63]){f(_,M,-.188,.958,.034,.316,c);for(let T=-2;T<=2;T++)f(_+.174*T,M+.063,-.174,.141,.085,.19,(T+m+Math.round(M*2))%3?15179851:11824689)}for(let M of[-1,1])f(_+M*.458,1.408,-.073,.035,.564,.03,c);if(f(_,1.694,-.181,.966,.083,.32,6968656),f(_,1.642,-.058,.862,.028,.034,16764532),m<2)for(let M=-1;M<=1;M++){let T=-_+M*.286;f(T,1.23,-.207,.241,.259,.257,12170923),f(T,1.499,-.207,.209,.308,.219,[16766042,16181195,10669777][M+1]),f(T,1.668,-.207,.233,.049,.225,c),f(T,1.346,-.056,.043,.093,.088,h)}else for(let M=-2;M<=2;M++){let T=-_+M*.17;f(T,1.24,-.204,.113,.275,.127,M%2?11348276:14725442),f(T,1.405,-.204,.069,.07,.079,16774093)}f(.334,1.205,-.088,.294,.19,.095,h),f(.334,1.207,-.033,.255,.147,.015,9028288),f(-.31,1.164,-.134,.296,.14,.23,m<2?14995617:11350579);for(let M=0;M<4;M++)f(-.31,1.237+M*.019,-.131,.28-M*.006,.013,.213,16772288)}for(let m of[-1,1]){let f=m<0?4:5,{box:g,panel:v}=d(m*12.375,1.27,-m*Math.PI/2);g(0,2.119,.048,2.42,3.914,.125,h),v(0,3.65,.12,2.34,.696,f,0,180),g(0,3.196,.17,2.425,.089,.357,l),v(0,2.958,.131,2.32,.35,f,180,287);for(let _ of[-1,1]){g(_*.559,1.484,.118,1.068,2.478,.024,3491147);for(let M of[-1,1])g(_*.559+M*.53,1.484,.155,.057,2.501,.096,l);g(_*.147,1.395,.214,.034,.76,.065,c),g(_*.56,.341,.158,1.067,.187,.08,c)}v(0,2.345,.225,1.94,.47,f,288,448,512,1024);for(let _ of[-1,1])g(_*.819,1.38,.148,.36,1.19,.044,f===4?8998452:10961445);v(0,.735,.226,1.94,.526,f,288,448,0,512)}for(let m of[!0,!1]){let M=function(b,y){for(let E of[-1,1])g(b+.546*E,1.716,.243,1.09,2.992,.071,4083797),g(b+1.078*E,1.727,.301,.081,3.079,.082,y),g(b+.149*E,1.523,.347,.038,.72,.079,14866368);g(b,1.718,.289,.079,3.006,.062,y),g(b,3.186,.285,2.24,.111,.138,y),g(b,.278,.277,2.22,.177,.112,y)},f=m?1:-1,{box:g,panel:v}=d(m?-32.68:33.45,27-41.6,-f*Math.PI/2);if(m){g(0,.07,2.25,30,.15,4.5,9273718);for(let b=0;b<40;b++)for(let y=0;y<6;y++){let E=[12431777,13088423,12891555,12168863][(b*17+y*7+b*y)%4];g((b-19.5)*.75,.147,(y+.5)*.75,.737,.008,.737,y===5?11051929:E)}}g(0,.11,.064,30,.21,.21,7632242);let _=f*11.19;g(_,2.3,.136,7.46,4.42,.149,h);for(let b of[-1,1])g(_+b*3.66,2.343,.237,.136,4.44,.238,13947848),g(_+b*2.18,1.85,.242,2.25,3.31,.083,2568251);g(_,4.512,.217,7.46,.128,.269,14343123),v(_,3.953,.24,2.82,.98,7,0,256,m?0:512,m?512:1024),g(_+f*2.72,2.041,.324,.46,1.418,.073,12724276),g(_+f*2.72,1.831,.368,.422,.673,.027,15985370),M(_,l);let T=m?[[1.865,11.19,6,8603960]]:[[-2.7975,9.325,8,12170667],[8.3925,13.055,9,12066855]];for(let[b,y,E,w]of T){g(b,3.766,.186,y,1.025,.274,w),g(b,3.249,.18,y,.068,.36,h);for(let P of[-1,1])g(b+P*(y/2-.14),1.724,.172,.252,3.129,.239,w);E===9?(v(b-2.42,3.76,.34,7.84,.875,E,0,256),g(b+4,1.806,.16,4.66,3.36,.15,w),v(b+4,1.92,.257,3.77,1.78,E,5,251,540,1024)):v(b,3.76,.34,E===6?5.34:5.107,.927,E,0,256);for(let P=-2;P<=2;P++)g(b+P*1.45,3.193,.197,.74,.027,.171,16770986),v(b+P*1.45,3.175,.25,.704,.026,0,54,67,42,58);let C=b+(E===9?-2.41:0);M(C,w);for(let P of[-1,1]){let L=C+P*1.745;if(g(L,1.406,.16,.861,1.378,.095,l),E===6)g(L,1.407,.214,.786,1.291,.015,9775902),v(L,1.407,.225,.783,.686,1,610,800,0,338),v(L,1.886,.225,.783,.246,6,146,254,246,778);else{g(L,1.409,.216,.775,1.25,.03,15721681);for(let I=0;I<7;I++)g(L,1.865-.15*I,.239,I%3?.418:.56,.043,.022,I%3?l:w)}}}}let{box:u}=d(0,0,0);u(4.776,2.286,1.628,.593,1.73,.078,13683384),u(4.776,2.846,1.675,.601,.656,.049,11740199);for(let m=0;m<4;m++)u(4.776,2.371-.165*m,1.676,.408,.04,.016,l);u(-4.789,1.722,1.628,.501,.905,.066,14933710);for(let m=0;m<6;m++)u(-4.789,2.052-.11*m,1.669,.382,.034,.015,m%3?c:10823730);for(let m=-2;m<=2;m++)u(m*1.8,3.722,.484,.216,.033,.183,16771776);let p=new ka(Fp(innerWidth<800?1280:2048));p.colorSpace=Vt,p.anisotropy=4;let x=new At;x.setAttribute("position",new lt(r,3)),x.setAttribute("uv",new lt(a,2)),x.setIndex(o),t.add(new Nt(x,new nn({map:p})));function S(m,f){let g=new kt(new ei,f,m.length);m.forEach(([v,_],M)=>{g.setMatrixAt(M,v),g.setColorAt(M,new Ne(_))}),g.receiveShadow=!f.transparent,t.add(g)}return S(n,new sn),S(s,new nn({transparent:!0,opacity:.15,depthWrite:!1})),t.userData.dispose=()=>{for(let m of t.children)m.dispose?.(),m.material.dispose(),m.geometry.dispose();p.dispose()},t}var ty=[[0,3,1,7,5,2,4,6],[6,0,4,7,1,5,3,2],[4,2,5,3,1,6,7,0],[7,3,1,2,5,6,0,4],[4,6,0,1,2,5,3,7],[4,1,7,0,6,2,3,5]],[ny,Hp,iy,sy,ry,ay,Gp]=[0,1,2,3,4,5,6],$r=[3165816,12901599,7502933,11354180,7905721,15918280,6333585,13856333],fo=[4350850,3489877,12164473,7639726,3424596,4548233,3295336,3555400],oy=[7437402,4277851,3490377,12034688,2835814,10827068,11901047,2500661],cy=[2630444,3877420,2433322,5781295,3353130,2367786,4337455,2433834],Qr=[14985342,16304035,15907207,16237472,14261110,15907987,15579019,15908506],ly=[.996,.978,1.043,.957,1.032,.938,.988,1.012],Vp=[.273,.192,.236,-.291,.197,-.224,.235,-.262],Wp=i=>i?19:11,On=16774364,un=2437188,_s=15971399,po=2435122,Qi=10793146,$i=[-1,1],{sin:Dt,cos:Pn,PI:ea,hypot:hy}=Math,xs=ea*2,qp=(i,e=0,t=1)=>Math.max(e,Math.min(t,i));function Zr(i){return i=qp(i),i*i*(3-2*i)}function _u(i){return Math.atan2(Dt(i),Pn(i))}function vu(i,e,t,n){return(i[8]==="people"||i[8]==="bike"&&i[0]>=4&&i[0]<=7)&&(i[1]-e)**2+(i[2]-t)**2<Wp(n)**2}function Ei(i,e=10){let t=[],n=[];i.forEach(([a,o,c=o,l=0],h)=>{for(let d=0;d<e;d++){let u=d*xs/e;if(t.push(l+o*Pn(u),a,c*Dt(u)),h){let p=(h-1)*e+d,x=(h-1)*e+(d+1)%e;n.push(p,p+e,x,x,p+e,x+e)}}});let s=(i.length-1)*e;for(let a=1;a<e-1;a++)n.push(0,a,a+1,s,s+a+1,s+a);let r=new At;return r.setAttribute("position",new lt(t,3)),r.setIndex(n),r.computeVertexNormals(),r}function uy(){return{oval:Ei([[-1,.13],[-.72,.704],[0,1],[.72,.704],[1,.13]],8),box:new ei,tube:new xi(1,1,1,7),thigh:Ei([[-.5,.82],[-.39,1],[.17,.87],[.5,.76]]),shin:Ei([[-.5,.95],[-.25,1],[.28,.74],[.5,.78]]),sleeve:Ei([[-.5,.84],[-.31,1],[.28,.83],[.5,.76]]),shirt:Ei([[-.035,.14,.18],[.025,.149,.184],[.137,.126,.159],[.28,.14,.19],[.423,.136,.204],[.474,.11,.187],[.52,.077,.092]],14),pack:Ei([[.038,.049,.102],[.081,.092,.145],[.31,.095,.15],[.416,.066,.131],[.455,.024,.076]],12),shoe:Ei([[.029,.132,.053],[.065,.127,.055],[.09,.093,.053,-.03],[.126,.061,.047,-.063]]),sole:Ei([[.002,.124,.05],[.013,.134,.055],[.036,.133,.054]]),head:Ei([[-.125,.039,.04,.043],[-.097,.08,.075,.023],[-.055,.098,.095,.013],[-.02,.104,.101,.008],[.044,.108,.1],[.095,.088,.083,-.008],[.125,.06,.052,-.013]],18),crown:Ei([[.031,.118,.111,-.013],[.085,.12,.114,-.016],[.126,.091,.093,-.021],[.15,.048,.053,-.017]],14),wheel:new hi(.301,.024,6,28),rim:new hi(.275,.008,4,28),lens:new hi(.031,.0032,5,14)}}function fy(i){let e=new sn({flatShading:!0}),t={},n=new Map;for(let[M,T]of Object.entries(uy())){let b={oval:2048,tube:2048,box:1024,thigh:96,shin:96,sleeve:192,sole:96,shoe:96}[M]||64,y=new kt(T,e,b);y.name="\u6821\u56ED\u4EBA\u7269 \xB7 "+M,y.frustumCulled=!1,y.count=0,y.receiveShadow=!0,y.castShadow=!0,y.instanceMatrix.setUsage(Cn),y.setColorAt(0,new Ne),y.instanceColor.setUsage(Cn),t[M]=y,i.add(y)}let s=new Uint8Array(1024*4);for(let M=0;M<1024;M++){let T=((M%32-15.5)**2+(Math.floor(M/32)-15.5)**2)/256;s.set([255,255,255,Math.round(106*Math.max(0,1-T)**2)],4*M)}let r=new xn(s,32,32);r.magFilter=wt,r.needsUpdate=!0;let a=new nn({map:r,color:2237490,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),o=new kt(new Gn().rotateX(-ea/2),a,160);o.name="\u6821\u56ED\u4EBA\u7269 \xB7 \u5730\u9762\u67D4\u5F71",o.frustumCulled=!1,o.count=0,o.instanceMatrix.setUsage(Cn),t.shadow=o,i.add(o);let c=Object.values(t),l=new Fe,h=new Fe,d=new Ot,u=new Qn,p=new H,x=new H(0,1,0),S=new H;function m(M,T,b){let y=t[M];y.count!==y.instanceMatrix.count&&(y.setMatrixAt(y.count,b),y.instanceColor&&(n.has(T)||n.set(T,new Ne(T)),y.setColorAt(y.count,n.get(T))),y.count++)}function f(M,T,b,y,E,w=0,C=0,P=0,L=1){return M.compose(p.set(b,y,E),d.setFromEuler(u.set(P,w,C,"YZX")),S.setScalar(L)),T&&M.premultiply(T),M}function g(M,T,b,y=0,E=0,w=0,C=1,P=1,L=1,I=0,B=0,O=0){l.compose(p.set(y,E,w),d.setFromEuler(u.set(B,O,I,"YZX")),S.set(C,P,L)),m(T,b,h.multiplyMatrices(M,l))}function v(M,T,b,y,E,w,C,P,L,I="tube"){p.set(C-y,P-E,L-w);let B=p.length();B<1e-4||(d.setFromUnitVectors(x,p.multiplyScalar(1/B)),l.compose(p.set((y+C)/2,(E+P)/2,(w+L)/2),d,S.set(b,B,b)),m(I,T,h.multiplyMatrices(M,l)))}function _(){for(let M of c)if(M.visible=M.count>0,!!M.visible)for(let T of[M.instanceMatrix,M.instanceColor])T&&(T.clearUpdateRanges(),T.addUpdateRange(0,M.count*T.itemSize),T.needsUpdate=!0)}return{frame:f,shape:g,stick:v,end:_,begin(){for(let M of c)M.count=0},dispose(){for(let M of c)i.remove(M),M.dispose(),M.geometry.dispose();r.dispose(),a.dispose(),e.dispose()}}}function dy(i,e,t,n,s,r,a){let{shape:o,stick:c}=i,l=Qr[t],h=cy[t],d=[4273466,5388598,3419700,7489594,5126453,3484722,5848375,3682361][t],u=[2,5,7].includes(t),p=t===0||t===4,x=t===1||t===5,S=t===3||t===6,m=t===1||t===3||t===6,f=1-.93*Zr((.12-Math.abs((n+s)%4.26-1.1))/.085);o(e,"head",l),o(e,"crown",h),o(e,"oval",h,-.067,-.006,0,.076,.106,.104);for(let _ of $i){o(e,"oval",h,-.012,.035,_*.091,.081,.062,.026),x&&o(e,"oval",h,-.038,-.054,_*.085,.065,.14,.04,-.08),o(e,"oval",l,-.009,-.025,_*.098,.02,.032,.016),a&&(o(e,"oval",13072739,-.006,-.026,_*.112,.011,.019,.003),(x||S)&&o(e,"oval",_s,-.002,-.051,_*.11,.006,.008,.006),o(e,"oval",h,.05,.012,_*.092,.022,.049,.014,-.08),o(e,"oval",15244163,.087,-.047,_*.06,.006,.009,.014,0,0,-_*.6));let M=_*.039;o(e,"oval",3417642,.104,-.013,M,.006,.012*f,.015,0,0,-_*.34),a&&(o(e,"oval",5781809,.109,-.016,M,.003,.0075*f,.008,0,0,-_*.34),f>.5&&o(e,"oval",On,.112,-.01,M-.0028,.002,.0031,.0031),c(e,h,.0036,.108,.013,_*.021,.098,.019,_*.048),c(e,h,.0031,.098,.019,_*.048,.089,.015,_*.063)),p&&(o(e,"lens",un,.113,-.012,M,1,.83,1,0,0,-_*(ea/2+.17)),a&&c(e,un,.003,.106,-.004,_*.071,-.006,.003,_*.104)),m?(o(e,"oval",h,.08,.084,_*.056,.037,.073,.045,0,-_*.78),o(e,"oval",d,.105,.081,_*.057,.011,.057,.014,0,-_*.78),o(e,"oval",h,.047,-.002,_*.092,.023,.068,.013,-.03)):u||(o(e,"oval",h,.055,.094,_*.056,.068,.048,.054,.4*_),o(e,"oval",d,.102,.069,_*.059,.019,.046,.024,-.48,.46*_))}p&&c(e,un,.003,.118,-.008,-.011,.118,-.008,.011),o(e,"oval",l,.11,-.04,0,.014,.019,.012,.24);let g=9453370,v=r*(.6+.4*Dt(22*n))*(.6+.4*Dt(8*n));o(e,"oval",g,.108,-.076,0,.0038,.0038+v*.011,.019);for(let _ of $i)c(e,g,.0026,.108,-.076,_*.01,.104,-.07,_*.027);if(t===6?(o(e,"oval",h,-.086,.136,0,.074,.069,.074),o(e,"oval",9031348,-.085,.107,0,.078,.017,.072)):S&&(o(e,"oval",h,-.14,.051,0,.06,.053,.056),o(e,"oval",_s,-.161,.018,0,.041,.014,.039),o(e,"oval",h,-.17,-.059,0,.047,.13,.052,-.16+.08*Dt(3*n+s))),u){let _=t===2?2507361:On;o(e,"oval",_,-.012,.095,0,.142,.084,.13),o(e,"oval",_,.121,.063,0,.099,.01,.106,-.09),o(e,"oval",$r[t],.12,.102,0,.009,.02,.019),o(e,"oval",$r[t],-.022,.178,0,.012,.007,.012)}else m||(o(e,"oval",h,.103,.072,-.015,.023,.052,.045,.23,-.69),o(e,"oval",d,.119,.074,-.012,.009,.038,.018,.26,-.69))}function py(i,e,t,n,s,r){let{shape:a,stick:o}=i,c=$r[t],l=oy[t],h=t%2?On:un;if(a(e,"shirt",c),a(e,"tube",h,0,.002,0,.159,.025,.199),a(e,"tube",Qr[t],.009,.541,0,.062,.149,.062),a(e,"oval",h,0,.514,0,.093,.033,.114),t===2||t===3||t===6){a(e,"oval",c,-.104,.459,0,.102,.108,.168);for(let d of $i)o(e,On,.004,.087,.504,d*.04,.135,.432,d*.046),o(e,On,.004,.135,.432,d*.046,.143,.347,d*.049),a(e,"tube",un,.144,.341,d*.049,.005,.012,.005)}if(r){if(t%2===0){let d=[[.15,.011],[.127,.14],[.142,.28],[.138,.423],[.109,.477],[.082,.514]];for(let u=1;u<d.length;u++){let[p,x]=d[u-1],[S,m]=d[u];o(e,Qi,.004,p,x,0,S,m,0)}a(e,"box",_s,.139,.437,0,.015,.031,.011,.39)}for(let d of $i)o(e,h,.005,.121,.076,d*.069,.105,.164,d*.096);s||(a(e,"oval",h,.126,.365,-.063,.006,.022,.021,0,0,.26),a(e,"oval",c,.132,.365,-.063,.003,.014,.013,0,0,.26))}if(s){for(let d of $i)o(e,1988477,.007,.082,.516,d*.065,.14,.422,d*.041),o(e,1988477,.007,.14,.422,d*.041,.149,.295,0);a(e,"box",On,.148,.251,0,.012,.099,.078),a(e,"box",2118778,.155,.283,0,.002,.018,.076),a(e,"box",9942980,.155,.25,-.014,.002,.032,.028);for(let d=0;d<2;d++)a(e,"box",un,.155,.255-.013*d,.018,.002,.004,.021);a(e,"box",_s,.156,.219,0,.002,.005,.062)}if(n){a(e,"pack",l,-.17),a(e,"oval",l,-.253,.167,0,.046,.106,.119),a(e,"box",On,-.294,.184,0,.012,.023,.128),a(e,"box",_s,-.302,.178,.041,.007,.029,.012);for(let d of $i){let u=[[-.17,.119,.117],[-.137,.429,.13],[-.02,.499,.14],[.08,.47,.131],[.115,.351,.119],[.098,.182,.129],[-.16,.123,.126]];for(let p=1;p<u.length;p++){let[x,S,m]=u[p-1],[f,g,v]=u[p];o(e,l,.019,x,S,m*d,f,g,v*d)}r&&a(e,"box",Qi,.117,.281,.124*d,.019,.021,.043,-.09)}}}function Xp(i,e,t,n){let{r:s,l:r,sign:a}=e,o=2*r+ea*s,c=(t+r)%(2*o),l=c>=o,h=Math.max(0,(c%o-2*r)/s),d=(l?-1:1)*(Math.min(c%o,2*r)-r+s*Dt(h)),u=a*s*(1+(l?1:-1)*Pn(h));n.x=i[1]+d*Pn(i[4])-u*Dt(i[4]),n.y=i[2]+d*Dt(i[4])+u*Pn(i[4]),n.a=i[4]+a*(h+(l?ea:0))}function my(i,e,t,n){let s=t?1.27:.47,r={},a=e?.ground?.(i[1],i[2]),o=n.filter(l=>l.mode>Hp&&Math.abs(l.a[1]-i[1])<9&&Math.abs(l.a[2]-i[2])<9),c=(l,h)=>e.isFree(l,h,t?.65:.36)&&!o.some(d=>(l-d.a[1])**2+(h-d.a[2])**2<(t?1.05:.52))&&(a==null||Math.abs(e.ground(l,h)-a)<=.035);for(let l of t?[5.3,3.2]:[3.3,1.65])for(let h of $i){let d={l,r:s,sign:h};if(!e)return d;let u=Pn(i[4]),p=Dt(i[4]),x=!1;for(let m=0;m<4*l+xs*s;m+=.32)if(Xp(i,d,m,r),!c(r.x,r.y)){x=!0;break}let S=Math.ceil(2*s/.32);for(let m=1;m<S&&!x;m++){let f=2*s*m/S,g=l+Math.sqrt(f*(2*s-f));for(let v=-g+.16;v<g;v+=.32)if(!c(i[1]+v*u-h*f*p,i[2]+v*p+h*f*u)){x=!0;break}}if(!x)return d}return!1}function gy(i,e,t,n,s,r){let{shape:a,stick:o}=i;for(let c of $i){let l=c*.52;a(e,"wheel",po,l,.326),a(e,"rim",Qi,l,.326);for(let u=0;u<(r?8:4);u++){let p=n+u*ea/(r?8:4),x=Pn(p)*.274,S=Dt(p)*.274;o(e,Qi,.003,l-x,.326-S,0,l+x,.326+S,0)}o(e,un,.038,l,.326,-.059,l,.326,.059),o(e,t,.018,.52,.326,c*.061,.398,.785,c*.021),o(e,t,.017,-.52,.326,c*.051,-.26,.737,c*.041),o(e,t,.017,-.52,.326,c*.051,-.081,.294,c*.051),o(e,Qi,.015,.35,1.08,0,.29,1.106,c*.247),o(e,po,.023,.33,1.108,c*.19,.266,1.101,c*.297),o(e,un,.009,.516,.342,.05*c,.563,.75,.12*c);for(let u of[.78,.97])o(e,un,.01,.435,u,c*.176,.699,u,c*.176),o(e,un,.01,.567+c*.132,u,-.176,.567+c*.132,u,.176);for(let u=-2;u<=2;u++)o(e,un,.006,.567+.066*u,.78,c*.176,.567+.066*u,.97,c*.176),o(e,un,.006,.567+c*.132,.78,.088*u,.567+c*.132,.97,.088*u);let h=-.081+c*.143*Pn(s),d=.294+c*.143*Dt(s);o(e,Qi,.013,-.081,.294,c*.083,h,d,c*.112),a(e,"box",po,h,d,c*.14,.102,.024,.088),a(e,"box",_s,h,d,c*.185,.068,.011,.006)}a(e,"box",un,.567,.78,0,.264,.02,.353),a(e,"box",t,.702,.869,0,.015,.082,.139),a(e,"box",On,.713,.869,0,.009,.026,.087),a(e,"oval",po,-.285,.871,0,.143,.041,.095),o(e,t,.032,-.081,.294,0,-.26,.737,0),o(e,Qi,.023,-.24,.676,0,-.299,.865,0),o(e,t,.037,-.12,.335,0,.106,.386,0),o(e,t,.037,.106,.386,0,.398,.768,0),o(e,t,.019,-.214,.575,0,.081,.475,0),o(e,t,.019,.081,.475,0,.37,.702,0),o(e,t,.034,.42,.69,0,.365,.891,0),o(e,Qi,.022,.365,.891,0,.35,1.081,0),o(e,un,.093,-.081,.294,-.077,-.081,.294,.077)}function Rl(i,e,t=[],n){let s=fy(i),{shape:r,frame:a,stick:o}=s,c=new Fe,l=new Fe,h=new Fe,d=new Fe,u=new Map;for(let f of e.props)f[8]==="bike"&&f[0]>=4&&u.set(f[1]+","+f[2],[1354939,5748978,15691828,16101145][f[0]-4]);let p=e.props.filter(f=>f[8]==="people").map(f=>{let g=Math.floor((f[0]-12)/8);return{a:f,mode:g,j:ty[g][(f[0]-12)%8],bike:u.get(f[1]+","+f[2])}});for(let f of t){let g=(f.style??0)%8;p.push({a:[0,f.x,f.y,f.z??.135,f.a??0,ly[g]],mode:Gp,id:f.id,j:g})}let x=[],S=0;function m(f,g,v,_,M){s.begin(),x.length=0;let T=qp(v-S,0,.125);S=v;for(let b of p){let{a:y,j:E,mode:w}=b,C=w===Gp,P=w===iy,L=w===Hp,I=f-y[1],B=g-y[2],O=I*I+B*B;if(C?O>2500:!vu(y,f,g,_)){b.last=void 0,b.aware=!1;continue}let k=O<(_?72:30),Z=C&&b.id===M,X=w===ry||P&&E%4===0,z=w===ay||P&&E%4===1,Y=Math.abs(y[1]*.4+y[2]*.73)%xs,ue=v+Y,Me=Z||w===sy,Q=Dt(2.45*ue),J=0,ne=y[4],de=0,ae=!1,ge=1,We=b.pos??={x:y[1],y:y[2],r:L?.61:.28,mode:w,id:b.id};if(x.push(We),C){let qe=Z||O<(b.aware?49:30);qe&&!b.aware&&(b.greet=v),b.aware=qe;let dt=qe?Math.atan2(B,I):ne;b.facing??=dt,b.facing+=_u(dt-b.facing)*(1-Math.exp(-T*7)),ne=b.facing;let tt=v-(b.greet??-100);de=Zr(tt/.48)*Zr((2.45-tt)/.62)}else if((w===ny||L)&&(b.route??=my(y,n,L,p),b.route)){let qe=Wp(_)-Math.sqrt(O),dt=_?L?8:6:L?5.8:4.5,tt=Zr((qe-.16)/dt);ge=Zr(tt/.18),b.last==null&&(b.arc=0,b.gait=0);let _t=L?2.12:1.04+.09*Dt(Y),nt=Math.max(0,v-(b.last??v))*_t*Zr((tt-.18)/.43);b.last=v,b.arc+=nt,b.gait+=nt*tt,J=b.gait,Xp(y,b.route,b.arc,We),We.x=y[1]+(We.x-y[1])*tt,We.y=y[2]+(We.y-y[2])*tt,We.a=ne=y[4]+_u(We.a-y[4])*ge,ae=!L}a(c,null,We.x,y[3],-We.y,ne,0,0,y[5]);let Pe=J/(1.18*y[5])+Y,Le=Pn(Pe*xs)*ge+Vp[E]/.295*(1-ge),Oe=-.807+_u(-J/.754)*ge,De=L?-.285:0,xt=L?.975:P?.564:ae?.922-(.019+.015*Pn(Pe*xs*2))*ge:.932,Ve=ae?-.019*Dt(Pe*xs)*ge:L||P?0:.009*Dt(1.52*ue);L&&gy(s,c,b.bike??1354939,-J/.326,Oe,k),r(c,"shadow",0,De,.009,0,L?1.93:.91,1,.74),r(c,"oval",fo[E],De,xt+.016,Ve,.135,.118,.166);let Qe=(L?-.338:X||z?-.115:P?-.058:ae?-.074:-.019)+.01*Q;a(l,c,De,xt+.004*Q,Ve,ae?-.092*Le:.017*Dt(ue),Qe),py(s,l,E,!P&&![1,6].includes(E),C,k);let ot=(X?-.45:z&&P?-.32:L?.29:ae?.06:0)+(Me?.055:.015)*Dt(4.6*ue);a(h,l,.028,.669,0,(X||z?0:C?.055:.165)*Dt(1.4*ue),ot,.025*Pn(1.7*ue)),dy(s,h,E,v,Y,Me?1:0,k),X?(r(l,"box",un,.326,.25,.035,.017,.151,.084,-.32),r(l,"box",8828875,.316,.253,.035,.005,.128,.073,-.32),r(l,"oval",po,.353,.304,.057,.006,.012,.012)):z&&(P?(r(l,"box",$r[7],.268,.153,0,.252,.012,.337,.08),r(l,"box",On,.268,.175,0,.24,.035,.323,.08),r(l,"box",_s,.269,.194,0,.231,.004,.007,.08)):(r(l,"box",On,.17,.247,0,.048,.304,.216),r(l,"box",un,.201,.247,0,.015,.312,.224),r(l,"box",On,.21,.311,0,.005,.022,.139),r(l,"box",_s,.211,.348,0,.006,.031,.139)));for(let qe of $i){let dt=.087*qe+Ve,tt,_t,nt,W=0;if(L)tt=-.148+qe*.143*Pn(Oe),_t=.399+qe*.143*Dt(Oe),nt=.14*qe;else if(P)tt=.495+qe*.043,_t=.092,nt=.119*qe;else if(ae){let ce=(Pe+(qe<0?.5:0))%1,ye=ce>.5?Dt((ce-.5)*xs):0;tt=(ce<.5?.295-1.18*ce:-.295*Pn((ce-.5)*xs))*ge+qe*Vp[E]*(1-ge),_t=.092+.104*ye*ge,nt=.086*qe,W=-.35*ye*ge}else tt=.054*qe*(E%2?1:-1),_t=.092,nt=qe*.123;let Ut=tt-De,pt=_t-xt,vt=hy(Ut,pt),we=Math.sqrt(Math.max(2e-4,(P?.423:L?.43:.425)**2-.25*vt*vt)),mt=(De+tt)*.5-pt/vt*we,ke=(xt+_t)*.5+Ut/vt*we,Ke=(dt+nt)*.5+qe*.009;if(o(c,fo[E],.096,De,xt,dt,mt,ke,Ke,"thigh"),r(c,"oval",fo[E],mt,ke,Ke,.074,.074,.074),o(c,fo[E],.074,mt,ke,Ke,tt,_t,nt,"shin"),o(c,E%3?fo[E]:7309991,.059,tt,_t,nt,tt+(mt-tt)*.087,_t+(ke-_t)*.087,nt+(Ke-nt)*.087),a(d,c,tt+.066,_t-.092,nt,0,W),r(d,"sole",15526367),r(d,"shoe",E%3?On:un),L||r(c,"shadow",0,tt+.06,.012,nt,.47,1,.26),k){for(let ce=0;ce<3;ce++)r(d,"box",E%3?Qi:On,.014*ce,.098-.007*ce,0,.008,.007,.066);r(d,"box",$r[E],-.119,.079,0,.015,.035,.081)}let D=0,R=.423,K=.19*qe,fe=$r[E],re,be,xe=.225*qe,ee,ie,he,N=0;if(L)re=.215,be=.194,ee=.504,ie=.315,he=.247*qe;else if(X)re=.074,be=.128,ee=.318,ie=.233,he=.035+.051*qe;else if(z)re=.052,be=.122,ee=P?.291:.219,ie=P?.195:.17,he=(P?.143:.08)*qe;else if(P)re=.092,be=.132,ee=.346,ie=.086,he=.114*qe;else{let ce=ae?-qe*.39*Le:.043*Dt(ue*1.84+qe),ye=Me&&qe<0?.66+.21*Dt(ue*3.2):0;N=qe>0?de:0;let Be=-.18+ce+N*.97+ye*.39,je=.35+ce+N*2.66+ye*1.7,pe=.038+N*.204,ze=.021+N*(.081+.119*Dt(10*v)),$e=Math.sqrt(.309**2-pe*pe),Te=Math.sqrt(.302**2-ze*ze);re=$e*Dt(Be),be=R-$e*Pn(Be),xe=K+qe*pe,ee=re+Te*Dt(je),ie=be-Te*Pn(je),he=xe-qe*ze}let $=re+.827*(ee-re),te=be+.827*(ie-be),Se=xe+.827*(he-xe);if(r(l,"oval",fe,D,R,K,.069,.07,.069),o(l,fe,.074,D,R,K,re,be,xe,"sleeve"),r(l,"oval",fe,re,be,xe,.059,.059,.059),o(l,fe,.063,re,be,xe,$,te,Se,"sleeve"),o(l,E%2?On:un,.048,$,te,Se,$+.098*(re-$),te+.098*(be-te),Se+.098*(xe-Se)),o(l,Qr[E],.032,$,te,Se,ee,ie,he),r(l,"oval",Qr[E],ee,ie,he,.041-N*.017,.052,.037),k&&(r(l,"oval",Qr[E],ee+.018,ie+.008,he-qe*.029,.019,.029,.015),N>.6))for(let ce=-2;ce<=1;ce++){let ye=N*(.073-.008*Math.abs(ce));o(l,Qr[E],.009,ee,ie+.021,he+(ce+.5)*.014,ee+.006,ie+ye,he+(ce+.5)*.024)}}}s.end()}return{update:m,positions:x,dispose:s.dispose}}function by(){let e=new Uint8Array(262144),t=32497,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:256*256},n),r=(c,l,h)=>c+(l-c)*h*h*(3-2*h);function a(c,l,h){c/=h,l/=h;let d=Math.floor(c),u=Math.floor(l),p=256/h-1,x=u*256,S=(u+1&p)*256,m=d+1&p;return r(r(s[x+d],s[x+m],c-d),r(s[S+d],s[S+m],c-d),l-u)}for(let c=0;c<256;c++)for(let l=0;l<256;l++){let h=(c*256+l)*4;e[h]=255*(.61*a(l,c,32)+.26*a(l,c,16)+.13*a(l,c,8)),e[h+1]=255*(.64*a(l,c,4)+.36*a(l,c,2)),e[h+2]=255*n();let d=n();e[h+3]=d<.054?0:d>.928?255:128}let o=new xn(e,256,256);return o.wrapS=o.wrapT=Zn,o.generateMipmaps=!0,o.magFilter=wt,o.minFilter=Nn,o.needsUpdate=!0,o}var xy=`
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
`,_y=`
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
`,vy=`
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
`,Kp=`
void sprayFinish(inout vec3 c, inout vec3 shine, vec3 p, vec3 n, vec3 eye, vec3 px) {
  float crest = .5+.5*sin(dot(p,vec3(2.6,13.7,-4.3))-9.*uCampusTime);
  float rim = pow2(1.-clamp(dot(eye,n),0.,1.));
  c *= .77+.23*crest;
  shine += vec3(.58,.81,.94)*(.093+.34*rim+.135*crest);
}
`;function jp(){let i={value:by()},e={value:0},t={value:!0};function n(c,l){let h=new sn({flatShading:!0,vertexColors:!0,side:Wt});return h.shadowSide=Wt,c&&(h.customProgramCacheKey=()=>"campus-"+c,h.onBeforeCompile=d=>{Object.assign(d.uniforms,{uGrain:i,uCampusTime:e,uFine:t}),l===Kp&&(d.vertexShader=`uniform float uCampusTime;
`+d.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vec3 fountain = (modelMatrix * vec4(transformed,1.)).xyz - vec3(649.,.193,-178.6);
          float pulse = .041*sin(3.25*uCampusTime+dot(fountain.xz,vec2(1.1,-.87)))
                      + .025*cos(4.8*uCampusTime+dot(fountain.xz,vec2(-.46,1.15)));
          transformed.y += max(fountain.y,0.) * pulse / modelMatrix[1].y;
        `)),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
`+xy+l).replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          vec3 toEye = vViewPosition * mat3(viewMatrix);
          vec3 metres = max(fwidth(toEye),vec3(.0001));
          ${c}(diffuseColor.rgb,totalEmissiveRadiance,cameraPosition-toEye,
                 normal*mat3(viewMatrix),normalize(toEye),metres);
        `)}),h}let s=n(),r=n("landscape",_y),a=n("facadeFinish",vy),o=n("sprayFinish",Kp);return{material(c){return/^g\d+$/.test(c)||c==="water0"?r:/^[bd]\d+$/.test(c)?a:c==="water1"||c==="foam1"?o:s},update(c,l){if(e.value=c,t.value!==l){t.value=l;for(let h of[s,r,a,o])h.needsUpdate=!0}}}}var yy="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",My=`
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
  }`,Sy=`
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
  }`,wy=i=>new Ne(i),Ty=[[16773335,2.45,14019583,16047813,1.73,14739946,5278670,[-39,59,-44]],[16768170,2.87,13689855,16766901,1.55,16772046,5278410,[-44,39,49]],[16756079,2.43,11848447,16232352,1.21,16762785,6389694,[54,18,38]]],ta=["08:20","16:30","18:10"];function Yp(i,e,t){let n=new Ws,s=new qa;n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.bias=-27e-5,n.shadow.normalBias=.021,n.shadow.radius=2,Object.assign(n.shadow.camera,{left:-31,right:31,top:31,bottom:-31,near:1,far:173}),n.shadow.camera.updateProjectionMatrix(),e.add(n,n.target,s);let r=e.fog=new Ca(14476517,.0039),a=new H,o={clock:{value:0},c1:{value:new Ne},c2:{value:new Ne},sdir:{value:a},mood:{value:1}},c=new Nt(new li(240,32,16),new Vn({side:pn,depthWrite:!1,depthTest:!1,uniforms:o,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:Sy}));e.add(c),c.renderOrder=-100;let l=!1,h=!1,d=!0,u=1,p=0,x=new An(1,1,{samples:4,depthTexture:new ci(1,1,Hn)}),S={plate:{value:x.texture},depths:{value:x.depthTexture},texel:{value:new Ze},nearZ:{value:t.near},farZ:{value:t.far},clock:o.clock,hour:o.mood,ink:{value:.67},high:{value:!0}},m=new Bs,f=new Ki(-1,1,1,-1,0,1),g=new Nt(new Gn(2,2),new Vn({uniforms:S,vertexShader:yy,fragmentShader:My,depthTest:!1,depthWrite:!1}));g.frustumCulled=!1,m.add(g);function v(C){d=C,i.shadowMap.enabled=d&&!l,i.shadowMap.type=qs,i.shadowMap.autoUpdate=!1;let P=innerWidth,L=innerHeight,I=Math.min(devicePixelRatio,d?1.65:1.3,Math.sqrt((d?245e4:113e4)/(P*L)));i.setPixelRatio(I),i.setSize(P,L),t.aspect=P/L,t.far=d?610:391,t.updateProjectionMatrix(),S.farZ.value=t.far,S.high.value=d,r.density=l?.001:h?d?.0029:.00385:d?.0039:.0062;let B=i.getDrawingBufferSize(new Ze),O=d?Math.min(4,i.capabilities.maxSamples):0;O!==x.samples&&(x.dispose(),x.samples=O),x.setSize(B.x,B.y),S.texel.value.set(1/B.x,1/B.y),e.traverse(k=>{k.material&&(k.material.needsUpdate=!0)})}let _=new Hs(16771526,9,12,1.55);_.visible=!1,e.add(_);function M(C,P){l===C&&h===P||(h=P,l=C,_.visible=C,b.visible=!C,t.near=S.nearZ.value=C?.048:.17,v(d),T(u))}function T(C){u=C;let P=Ty[C];n.color.set(P[0]),n.intensity=P[1],s.color.set(P[2]),s.groundColor.set(P[3]),s.intensity=P[4],l&&(s.color.set(16774371),s.groundColor.set(14997966),s.intensity=2.13,n.intensity=.82),o.c1.value.set(P[5]),o.c2.value.set(P[6]),r.color.set(P[5]),o.mood.value=C,a.fromArray(P[7]).normalize(),p=0}let b=new kt(new Ga(.059,0),new sn({side:Wt}),[...Array(62)].length);b.frustumCulled=!1,b.receiveShadow=!0;let y=new Et;for(let C=0;C<62;C++)b.setColorAt(C,wy([15972934,10131773,13664048,15783816][C%4]));e.add(b);let E=[];function w(C,P){if(o.clock.value=C,S.ink.value=P?.74:0,c.position.copy(t.position),l&&(_.position.copy(t.position).y+=.9),d&&!l&&!(p++%2)){let B=Math.round(t.position.x*4)/4,O=Math.round(t.position.z*4)/4;n.target.position.set(B,0,O),n.position.copy(a).multiplyScalar(82).add(n.target.position),i.shadowMap.needsUpdate=!0}else(!d||l)&&(n.position.copy(a).multiplyScalar(82),n.target.position.set(0,0,0));(!E.length||Math.hypot(E[0]-t.position.x,E[1]-t.position.z)>15)&&(E=[t.position.x,t.position.z]);for(let B=0;!l&&B<62;B++){let O=C*(.48+.1*Math.sin(B))+.23*B,k=9-(O*1.22+B*6.79)%9;y.position.set(E[0]+Math.sin(B*49.3)*16+Math.cos(O)+.27*(9-k),k+.15,E[1]+Math.cos(32*B)*15+Math.sin(O*1.33)),y.scale.set(.94,.086,.48).multiplyScalar(Math.min(1,k*3,(9-k)*3)),y.rotation.set(O,Math.cos(O),O*2),y.updateMatrix(),b.setMatrixAt(B,y.matrix)}b.instanceMatrix.needsUpdate=!0,i.setRenderTarget(x),i.render(e,t);let L=i.info.render.triangles,I=i.info.render.calls;return i.setRenderTarget(null),i.render(m,f),{tri:L,calls:I}}return{interior:M,resize:v,draw:w,time:T,refresh:()=>{p=0}}}function Jp(i){return i.map(e=>({...e,title:e.name+" "+e.label,rooms:e.rooms.map(t=>({...t,name:t.label}))}))}var yu=new WeakMap;function Ay(i){let{rings:e,walls:t,furniture:n,rooms:s,base:r}=i,a=h=>[h.flat()],o=Sl({trees:[],props:[]},{boundary:e.map(h=>h.flat()),buildings:[],solid:t.map(a),low:n.map(a),ground:[],circles:[]}),c=s.map(h=>{let d=Math.cos(h.angle),u=Math.sin(h.angle);return(p,x)=>{let S=p-h.x,m=x-h.y;return Math.abs(S*d+m*u)<=h.w/2&&Math.abs(m*d-S*u)<=h.d/2}}),l=(h,d)=>c.findIndex(u=>u(h,d));if(i.building===17){let{move:h,isFree:d}=o;o.move=(u,p,x,S,m=.18)=>h(u,p,x,S,m),o.isFree=(u,p,x=.18)=>d(u,p,x)}return o.ground=(h,d)=>r+(l(h,d)<0?.005:.018),{collision:o,rings:e,walls:t,furniture:n,roomAt:l}}function na(i,e=-1){yu.has(i)||yu.set(i,Ay(i));let t=i.rooms,n=i.id==="I01F01"?t.find(r=>r.kind==="hall"):t[0],s=t[e]||n||t[0];return{...yu.get(i),view:s.view}}async function Mu(i,e){let t=i==="exterior",n="cy"+(t?"outside":i.toLowerCase())+".bin",s=new Blob([await e(n)]).stream().pipeThrough(new DecompressionStream("gzip")),r=await new Response(s).arrayBuffer(),a=new DataView(r).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,a)));if(o.v!==1)throw Error("\u671D\u9633\u6821\u533A\u6A21\u578B\u7248\u672C\u4E0D\u5339\u914D");let c=([v,_],M=Float32Array)=>new M(r,4+a+v,_),l=new Yt,h=[],d=Cy(),u=Zp(!1,d),p=Zp(!0,d);l.name="\u671D\u9633\u6821\u533A "+i,l.userData.triangles=o.tri,l.userData.nodes=o.nodes;let x=new Fe,S=new H,m=new Ot,f=new H;function g(v){return new dn(new H().fromArray(v),new H().fromArray(v,3))}for(let v of o.sets){let _=new Lt(c(v.p),3),M=new Lt(c(v.n),3),T=new Lt(c(v.i,Uint32Array),1),b=new At;b.setAttribute("position",_),b.setAttribute("normal",M),b.setIndex(T);let y=v.cells||[v],E=y.reduce((k,Z)=>k+Z.mat[1],0),w=new Uint8Array(E),C=new Float32Array(E*3),P=new dn,L=[],I=v.cells?new kt(b,u,E):new Nt(b,p),B=0;for(let k of y){let Z=c(k.mat,Uint16Array),X=k.trs&&c(k.trs),z=g(k.box);P.union(z);for(let Y=0;Y<Z.length;Y++){let ue=o.colors[Z[Y]],Me=B+Y,Q=Y*10;C[Me*3]=ue[0],C[Me*3+1]=ue[1],C[Me*3+2]=ue[2],w[Me]=ue[3],X&&(x.compose(S.fromArray(X,Q),m.fromArray(X,Q+3),f.fromArray(X,Q+7)),I.setMatrixAt(Me,x))}t&&X&&L.push({start:B,end:B+Z.length,box:z,sphere:z.getBoundingSphere(new Jt),level:k.level??+!!k.detail,pass:-1}),B+=Z.length}v.cells?(I.instanceColor=new Ln(C,3),b.setAttribute("cyKind",new Ln(w,1)),t&&h.push(Ey(I,L,l))):(b.setAttribute("color",new Lt(C,3)),b.setAttribute("cyKind",new Lt(w,1)));let O=v.cells?I:b;O.boundingBox=P,O.boundingSphere=P.getBoundingSphere(new Jt),I.castShadow=!v.ceiling,I.receiveShadow=!0,I.matrixAutoUpdate=!1,l.add(I)}return l.userData.update=Ry(h),l.userData.dispose=()=>{for(let v of l.children)v.geometry.dispose(),v.dispose?.();h.length=0,l.clear(),u.dispose(),p.dispose(),d.dispose(),delete l.userData.dispose},l}function Ey(i,e,t){let n=i.geometry,s=h=>[h.instanceMatrix,h.instanceColor,h.geometry.attributes.cyKind],r=s(i),a=r.map(h=>h.array.slice());for(let h of r)h.setUsage(Cn);let o=new At;o.setAttribute("position",n.attributes.position),o.setAttribute("normal",n.attributes.normal),o.setIndex(n.index),o.setAttribute("cyKind",new Ln(new Uint8Array(i.count),1).setUsage(Cn));let c=new kt(o,i.material,i.count);c.instanceColor=new Ln(new Float32Array(i.count*3),3).setUsage(Cn),c.instanceMatrix.setUsage(Cn),c.count=0,c.visible=!1,c.castShadow=c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.boundingBox=new dn,c.boundingSphere=new Jt,t.add(c);let l=[null,{mesh:i,attrs:r},{mesh:c,attrs:s(c)}];return(h,d,u,p)=>{let x=!1;for(let S of e){let m=S.box.distanceToPoint(h),f=d&&m<48?2:m<p[S.level]&&u(S.sphere,m)?1:0;f!==S.pass&&(S.pass=f,x=!0)}if(x){i.castShadow=!1;for(let S=1;S<=2;S++){let m=l[S],f=m.mesh;f.count=0,f.boundingBox.makeEmpty();for(let g of e)if(g.pass===S){for(let v=0;v<3;v++){let _=m.attrs[v],M=_.itemSize;_.array.set(a[v].subarray(M*g.start,M*g.end),M*f.count)}f.boundingBox.union(g.box),f.count+=g.end-g.start}if(f.visible=f.count>0,!!f.visible){f.boundingBox.getBoundingSphere(f.boundingSphere);for(let g of m.attrs)g.clearUpdateRanges(),g.addUpdateRange(0,f.count*g.itemSize),g.needsUpdate=!0}}}}}function Ry(i){let e=new Fe,t=new $n,n=new H,s=new Ot,r=new Fe,a=[490,284,168,75],o=[295,178,106,42],c;function l(h,d){let u=h.radius+4+.11*(d+h.radius);for(let p of t.planes)if(p.distanceToPoint(h.center)<-u)return!1;return!0}return(h,d=!0)=>{if(i.length&&!(d===c&&n.distanceToSquared(h.position)<9&&Math.abs(s.dot(h.quaternion))>.999&&r.equals(h.projectionMatrix))){c=d,n.copy(h.position),s.copy(h.quaternion),r.copy(h.projectionMatrix),h.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));for(let u of i)u(n,d,l,d?a:o)}}}function Cy(){let e=new Uint8Array(262144),t=73394,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=o=>{let c=Float32Array.from({length:o*o},n),l=(h,d)=>c[d%o*o+h%o];return(h,d)=>{h*=o/256,d*=o/256;let u=Math.floor(h),p=Math.floor(d),x=h-u,S=d-p;return x=x*x*(3-2*x),S=S*S*(3-2*S),(1-S)*((1-x)*l(u,p)+x*l(u+1,p))+S*((1-x)*l(u,p+1)+x*l(u+1,p+1))}},r=[4,8,16,32,64,128].map(s);for(let o=0;o<256;o++)for(let c=0;c<256;c++){let l=4*(o*256+c),[h,d,u,p,x,S]=r.map(m=>m(c,o));e[l]=255*(.36*h+.26*d+.16*u+.105*p+.07*x+.045*S),e[l+1]=255*(.25*u+.31*p+.18*x+.15*S+.11*n()),e[l+2]=255*n(),e[l+3]=255}let a=new xn(e,256,256,Un);return a.magFilter=wt,a.minFilter=Vh,a.generateMipmaps=!0,a.wrapS=a.wrapT=Zn,a.needsUpdate=!0,a}function Zp(i,e){let t=new sn({vertexColors:i,side:Wt});return t.onBeforeCompile=n=>{n.uniforms.cyGrain={value:e};let s=`varying vec3 cyPlace; varying float cyType; varying float cyTint;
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
    `)},t}function Py(i,e){return[["\u7EAA\u5DDD","\u5730\u5B66\u793E","\u5BA4\u53CB\u8BF4\u5730\u8D28\u535A\u7269\u9986\u91CC\u6709\u4F4D\u201C\u5A07\u5C0F\u957F\u6625\u9F99\u201D\u3002\u6211\u8FD8\u4EE5\u4E3A\u662F\u4ED6\u7ED9\u81EA\u5DF1\u8D77\u7684\u65B0\u7F51\u540D\u3002","\u535A\u7269\u9986\u600E\u4E48\u8D70\uFF1F","\u6253\u5F00\u300C\u697C\u5C42\u5BFC\u89C8\u300D\uFF0C\u9009\u5730\u8D28\u5BAB 2F \u7684\u4E1C\u4FA7\u5730\u8D28\u535A\u7269\u9986\u3002\u5BF9\u4E86\uFF0C\u5A07\u5C0F\u957F\u6625\u9F99\u771F\u662F\u6050\u9F99\u7684\u540D\u5B57\u3002","\u80FD\u4ECE\u6B63\u95E8\u8FDB\u53BB\u5417\uFF1F","\u53EF\u4EE5\u3002\u6CBF\u5E7F\u573A\u8D70\u4E0A\u53F0\u9636\uFF0C\u5230\u95E8\u53E3\u6309 E\uFF0C\u5C31\u5230\u4E00\u697C\u95E8\u5385\u4E86\u3002"],["\u8BED\u6850","\u6821\u56ED\u5FD7\u613F\u8005","\u6211\u548C\u5357\u533A\u7684\u670B\u53CB\u7EA6\u5728\u5E7F\u573A\u89C1\u3002\u4ED6\u53D1\u6765\u4E00\u5F20\u55B7\u6CC9\uFF0C\u6211\u56DE\u4E86\u5F20\u79D1\u6280\u4E4B\u661F\u3002\u73B0\u5728\u6211\u4EEC\u6539\u6210\u4E86\u89C6\u9891\u901A\u8BDD\u3002","\u63A8\u8350\u4E00\u6761\u6563\u6B65\u8DEF\u7EBF","\u4ECE\u79D1\u6280\u4E4B\u661F\u5E7F\u573A\u8D70\u5230\u5730\u8D28\u5BAB\uFF0C\u518D\u53BB\u56FE\u4E66\u9986\u3002\u60F3\u6284\u8FD1\u9053\u5C31\u70B9\u5C0F\u5730\u56FE\uFF0C\u522B\u5B66\u6211\u4FE9\u3002","\u600E\u4E48\u56DE\u5357\u533A\uFF1F","\u70B9\u5DE6\u4E0A\u89D2\u7684\u6821\u533A\u540D\u5C31\u53EF\u4EE5\u6362\u6821\u533A\uFF0C\u6309 R \u8FD8\u80FD\u56DE\u5230\u81EA\u5DF1\u9009\u7684\u51FA\u751F\u70B9\u3002"],["\u5B5F\u5CA9","\u8BFB\u4E66\u4F1A","\u4ECA\u5929\u60F3\u53BB\u9EC4\u5927\u5E74\u697C\u8F6C\u8F6C\u3002\u4F60\u4E5F\u4E00\u8D77\u5417\uFF1F","\u5148\u53BB\u54EA\u91CC\uFF1F","\u6253\u5F00\u697C\u5C42\u5BFC\u89C8\uFF0C\u9EC4\u5927\u5E74\u697C\u4E00\u697C\u80FD\u627E\u5230\u7EAA\u5FF5\u9986\u3002","\u770B\u5B8C\u4E86\u53BB\u54EA\u91CC\uFF1F","\u53BB\u5E7F\u573A\u7B49\u843D\u65E5\u5427\u3002\u8BBE\u7F6E\u91CC\u80FD\u5207\u5230\u9EC4\u660F\uFF0C\u7816\u5899\u5728\u8FD9\u4E2A\u65F6\u5019\u7279\u522B\u597D\u770B\u3002"]].map(([n,s,...r],a)=>{let[,o,c,l,h]=i[a],d=Math.atan2(h-c,l-o);for(let u of[.51,-.51,.39,-.39,.74,-.74]){let p=o+3.65*Math.cos(d+u),x=c+3.65*Math.sin(d+u);if(!(!e.isFree(p,x,.65)||!e.clear(o,c,p,x)))return{name:n,role:s,lines:r,x:p,y:x,z:e.ground(p,x),style:[0,6,3][a],a:d+u+Math.PI,id:"guide"+a,k:"talk",landmark:i[a][0]}}}).filter(Boolean)}async function Qp(i,e,t){let[n,s,r,a]=await Promise.all([e("cyout"),e("cyin"),Mu("exterior",i),t]),o=Jp(s),{buildings:c,views:l,edge:h,lots:d,water:u}=n,p={edge:h,lots:d,water:u,places:n.places||[],buildings:c.map(M=>M.rings),local:!0},x={trees:[],props:[],buildings:c.map(({rings:M,name:T},b)=>{let y=M.flat(),E=y.map(C=>C[0]),w=y.map(C=>C[1]);return[b+1,Math.min(...E),Math.min(...w),Math.max(...E),Math.max(...w),T]})},S=wl(x,n.polys,a),m=El(r,a),f=S(),g=Py(l,f);for(let[M,[,T,b,y,E]]of l.entries())for(let w of[-1,1]){let C=Math.atan2(E-b,y-T)+w*.56,P=T+10*Math.cos(C),L=b+10*Math.sin(C);f.isFree(P,L,1.25)&&!c.some(I=>Math.hypot(P-I.door[0],L-I.door[1])<3)&&x.props.push([12+(M*2+w+1)%8,P,L,f.ground(P,L),C+1.4,1,1,1,"people"])}let v=Rl(r,x,g,f),_={id:"chaoyang",root:r,bikes:m,parking:S,levels:o,blocks:c,data:x,places:p,views:l,people:v,hosts:g,collision:f,prepare:async()=>{}};return _.loadLevel=async M=>{let T=na(M),b=await Mu(M.id,i);return{..._,root:b,inside:T,level:M,collision:T.collision,hosts:[],people:{positions:[]}}},_}function $p([,i,e,t,n,s]){return{x:i,y:e,yaw:Math.atan2(n-e,t-i),pitch:s}}function em(i){return $p([i.name,...i.door])}function Su(i,e){return $p(na(i.level,e).view)}var Iy={\u65E5\u65B0\u697C:"\u8BFE\u8868\u5199\u7740\u656C\u4FE1\uFF0C\u80C3\u628A\u6211\u5E26\u5230\u4E86\u65E5\u65B0\u3002",\u4E94\u6708\u82B1\u5E7F\u573A:"\u98CE\u5411\u4E00\u53D8\uFF0C\u55B7\u6CC9\u5C31\u5F00\u59CB\u7ED9\u8DEF\u4EBA\u6D17\u5934\u3002",\u4E2D\u5FC3\u56FE\u4E66\u9986:"\u6765\u8FD8\u4E66\uFF0C\u987A\u4FBF\u628A\u4E0A\u5B66\u671F\u7684\u5FD7\u6C14\u9886\u56DE\u53BB\u3002",\u4E2D\u8F74\u6797\u836B\u9053:"\u5BA4\u53CB\u8BF4\u5728\u6811\u5E95\u4E0B\u7B49\u6211\u3002\u884C\uFF0C\u8303\u56F4\u7F29\u5C0F\u4E86\u3002",\u664F\u6E56\u6808\u9053:"\u5929\u9E45\u4ECA\u5929\u6CA1\u6765\u3002\u53EF\u80FD\u5728\u6821\u5FBD\u4E0A\u503C\u73ED\u3002",\u5510\u6556\u5E86\u697C:"\u521A\u8DDF\u540C\u5B66\u7EA6\u5728\u697C\u4E0B\u3002\u4ED6\u95EE\u6211\uFF0C\u54EA\u4E00\u5934\uFF1F",\u5B8B\u6CBB\u5E73\u4F53\u80B2\u9986:"\u6211\u8BF4\u5728\u4F53\u80B2\u9986\u7B49\u3002\u5BF9\u65B9\u53D1\u6765\u4E86\u524D\u536B\u4F53\u80B2\u9986\u3002",\u5317\u82D1:"\u4ECE\u5317\u82D1\u51FA\u53D1\uFF0C\u5BFC\u822A\u95EE\u6211\u5E26\u5E72\u7CAE\u4E86\u6CA1\u3002",\u524D\u536B\u4F53\u80B2\u9986:"\u6211\u8BF4\u5728\u4F53\u80B2\u9986\u7B49\u3002\u5BF9\u65B9\u53D1\u6765\u4E86\u5B8B\u6CBB\u5E73\u4F53\u80B2\u9986\u3002",\u5730\u8D28\u5BAB:"\u4E8C\u697C\u6709\u4F4D\u8001\u5B66\u957F\uFF0C\u5165\u5B66\u5E74\u4EFD\u5F97\u95EE\u5730\u8D28\u7CFB\u3002",\u79D1\u6280\u4E4B\u661F\u5E7F\u573A:"\u6211\u548C\u79D1\u6280\u4E4B\u661F\u5408\u4E86\u5F71\uFF0C\u7B97\u8054\u5408\u79D1\u7814\u5417\uFF1F",\u9EC4\u5927\u5E74\u697C:"\u5728\u697C\u524D\u7AD9\u4E00\u4F1A\u513F\uFF0C\u7B49\u665A\u971E\u722C\u4E0A\u7A97\u53F0\u3002","\u56FE\u4E66\u9986\uFF08\u5730\u5B66\u9986\uFF09":"\u7EA6\u597D\u4E00\u8D77\u81EA\u4E60\u3002\u4ED6\u5728\u5357\u533A\uFF0C\u6211\u5728\u671D\u9633\u3002",\u5B9E\u9A8C\u697C:"\u5B9E\u9A8C\u505A\u4E86\u4E09\u6B21\uFF0C\u53EA\u6709\u4E0B\u8BFE\u94C3\u51C6\u65F6\u590D\u73B0\u3002",\u8FD0\u52A8\u573A:"\u8BF4\u597D\u6162\u8DD1\u4E24\u5708\uFF0C\u7B2C\u4E00\u5708\u5C31\u5F00\u59CB\u8C08\u5224\u4E86\u3002",\u4F53\u80B2\u9986:"\u786E\u8BA4\u6CA1\u8DD1\u9519\u6821\u533A\uFF0C\u70ED\u8EAB\u5C31\u7B97\u5B8C\u6210\u4E86\u3002"},tm=i=>Iy[i]||"\u5148\u5BF9\u4E00\u4E0B\u6821\u533A\uFF0C\u518D\u8DDF\u5BA4\u53CB\u8BF4\u4F60\u5230\u4E86\u3002";function nm(i,e,t,n){return i!==e?"\u628A\u957F\u6625\u5BF9\u6298\u4E00\u4E0B\u2026\u2026":t==="I01F02"?"\u8BF7\u6050\u9F99\u5B66\u957F\u5F80\u91CC\u8BA9\u8BA9\u2026\u2026":t?"\u697C\u68AF\u66FF\u4F60\u722C\u4E86\u3002":n==="\u65E5\u65B0\u697C"?"\u8DDF\u7740\u996D\u9999\u8D70\u2026\u2026":n==="\u664F\u6E56\u6808\u9053"?"\u6B63\u5728\u5F81\u5F97\u5929\u9E45\u540C\u610F\u2026\u2026":n==="\u5730\u8D28\u5BAB"?"\u6B63\u5728\u8DE8\u8D8A\u5730\u8D28\u5E74\u4EE3\u2026\u2026":n.includes("\u56FE\u4E66\u9986")?"\u811A\u6B65\u5DF2\u8C03\u6210\u9759\u97F3\u3002":"\u66FF\u53CC\u817F\u8BF7\u4E2A\u5047\u3002"}var wu=i=>i===0?"\u5173\u95ED":i+"%",sm={walk:["\u6B65\u884C\u901F\u5EA6",1,4,.05,2.55,i=>i.toFixed(2)+" \u7C73/\u79D2"],run:["\u8DD1\u6B65\u901F\u5EA6",4.1,10,.1,6.3,i=>i.toFixed(1)+" \u7C73/\u79D2"],bob:["\u955C\u5934\u6643\u52A8",0,100,5,30,wu],sensitivity:["\u8F6C\u5411\u7075\u654F\u5EA6",40,200,5,100,wu],fov:["\u89C6\u91CE\u8C03\u6574",-10,15,1,0,i=>i===0?"\u6807\u51C6":(i>0?"+":"")+i+"\xB0"],volume:["\u73AF\u5883\u97F3\u91CF",0,100,5,0,wu]},im=["walk","run","bob","sensitivity","fov"];function Tu(i={},e=!1){let t={invert:i?.invert===!0,fps:i?.fps===!0,limit:[2,0].includes(i?.limit)?i.limit:"all"};for(let[n,[,s,r,,a]]of Object.entries(sm)){let o=i?.[n];t[n]=Number.isFinite(o)&&o>=s&&o<=r?o:e&&n==="bob"?0:a}return t}var Au=i=>i.limit==="all"?1/0:i.limit;function rm(i,e,t,n,s){return e*(t?i.run:i.walk)/Math.max(1,Math.hypot(n,s))}function am(i,e,t,n,s){i+=Math.min(t*4.6,n*17);let r=e*s*.01;return{phase:i,lift:.024*r*Math.sin(i),roll:.0035*r*Math.cos(.5*i)}}function om({prefs:i,reduced:e,html:t,button:n,times:s,day:r,high:a,ink:o,apply:c,persist:l}){let h=t('<div class="preferenceTabs" role="group" aria-label="\u8BBE\u7F6E\u5206\u7C7B"></div>'),d=t('<div id="preferences"></div>'),u=t('<small id="preferenceNote" role="status"></small>');function p(){let v=l();u.textContent=v?"\u5DF2\u81EA\u52A8\u4FDD\u5B58\u5230\u672C\u673A":"\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u672C\u5730\u5B58\u50A8\uFF0C\u8BBE\u7F6E\u4EC5\u5728\u672C\u6B21\u6709\u6548"}function x(v,_){let M=document.createElement("div");M.className="prefRow";let T=document.createElement("span");T.textContent=v,M.append(T,_),d.append(M)}function S(v){let[_,M,T,b,,y]=sm[v],E=document.createElement("label");E.className="prefRange",E.htmlFor=v,E.innerHTML="<span>"+_+'</span><output for="'+v+'"></output><input type="range" id="'+v+'" min="'+M+'" max="'+T+'" step="'+b+'">';let w=E.querySelector("input"),C=E.querySelector("output");w.setAttribute("aria-label",_);function P(){C.textContent=y(i[v]),w.value=i[v],w.setAttribute("aria-valuetext",C.textContent),w.style.setProperty("--fill",(i[v]-M)/(T-M)*100+"%")}w.oninput=()=>{i[v]=w.valueAsNumber,P(),c(v,i[v]),p()},P(),d.append(E)}function m(v,_,M){let T=n("<i></i>",()=>{M=!M,v in i&&(i[v]=M),c(v,M),b(),p()},!1,d);function b(){T.setAttribute("aria-checked",String(M))}T.id=v,T.className="prefSwitch",T.setAttribute("role","switch"),T.setAttribute("aria-label",_),b(),x(_,T)}function f(v,_,M,T){let b=document.createElement("div");b.className="prefChoices",b.id=v,b.setAttribute("role","group"),b.setAttribute("aria-label",_);let y=M.map(([w,C])=>n(C,()=>{if(w===T)return;let P=c(v,w);if(P){u.textContent=P;return}T=w,v in i&&(i[v]=T),v==="day"&&(r=w),v==="quality"&&(a=w),E(),p()},!1,b)),E=()=>y.forEach((w,C)=>w.setAttribute("aria-pressed",String(T===M[C][0])));E(),x(_,b)}function g(v){if(d.replaceChildren(),Array.from(h.children).forEach((_,M)=>_.setAttribute("aria-pressed",String(M===v))),v===0){for(let T of im)S(T);m("invert","\u53CD\u8F6C\u4E0A\u4E0B\u89C6\u89D2",i.invert);let _=document.createElement("div");_.className="prefReset";let M=n("\u6062\u590D\u79FB\u52A8\u4E0E\u955C\u5934\u9ED8\u8BA4\u503C",()=>{let T=Tu({},e);for(let b of[...im,"invert"])i[b]=T[b];g(0),p()},!1,_);M.id="resetMotion",d.append(_)}else f("day","\u65F6\u6BB5",s.map((_,M)=>[M,["\u6668\u5149","\u5348\u540E","\u9EC4\u660F"][M]]),r),f("quality","\u753B\u8D28",[[!1,"\u8F7B\u91CF"],[!0,"\u7CBE\u7EC6"]],a),f("limit","\u65B0\u589E\u5355\u8F66",[[0,"\u9690\u85CF"],[2,"\u6BCF\u7EC4 2 \u8F86"],["all","\u5168\u90E8"]],i.limit),m("ink","\u8F6E\u5ED3\u7EBF",o()),m("fps","\u663E\u793A\u5E27\u7387",i.fps),S("volume")}["\u79FB\u52A8\u4E0E\u955C\u5934","\u753B\u9762\u4E0E\u58F0\u97F3"].forEach((v,_)=>n(v,()=>g(_),!1,h)),u.textContent="\u8C03\u6574\u5373\u751F\u6548\uFF0C\u81EA\u52A8\u4FDD\u5B58\u5230\u672C\u673A",g(0)}function cm(i,e,t,n,s){let r=i.getContext("2d"),a=i.width,o=i.height,c=e.rings.flat(),l=c.map(T=>T[0]),h=c.map(T=>T[1]),d=Math.min(...l),u=Math.max(...l),p=Math.min(...h),x=Math.max(...h),S=n?Math.min((a-100)/(u-d),(o-74)/(x-p)):9,m=n?(d+u)/2:t.x,f=n?(x+p)/2:t.y,g=T=>(T-m)*S+a/2,v=T=>(f-T)*S+o/2;function _(T,b,y){r.beginPath();for(let[E,w]of T)r.lineTo(g(E),v(w));r.closePath(),r.fillStyle=b,r.fill(),y&&(r.strokeStyle=y,r.lineWidth=2.5,r.stroke())}r.fillStyle=n?"#dce6d9":"#acc8b8",r.fillRect(0,0,a,o);for(let T of e.rings)_(T,"#fff8e6","#829389");for(let[T,b]of e.rooms.entries()){let y=Math.cos(b.angle),E=Math.sin(b.angle);_([[-1,-1],[1,-1],[1,1],[-1,1]].map(([w,C])=>[b.x+(y*w*b.w-E*C*b.d)/2,b.y+(E*w*b.w+y*C*b.d)/2]),T===s?"#ffda87":"#dae8e0")}for(let T of e.furniture)_(T,"#bda684");for(let T of e.walls)_(T,"#34575a","#34575a");if(t&&(r.save(),r.translate(g(t.x),v(t.y)),r.rotate(-t.yaw),r.beginPath(),r.moveTo(22,0),r.lineTo(-14,-14),r.lineTo(-7,0),r.lineTo(-14,14),r.closePath(),r.fillStyle="#246480",r.strokeStyle="#fff",r.lineWidth=5,r.stroke(),r.fill(),r.restore()),r.fillStyle="#304e4c",r.font="600 25px system-ui",r.textAlign="center",r.textBaseline="middle",r.fillText("N \u2191",n?a-48:a/2,28),!n)return;let M=e.rooms.map((T,b)=>{let y=g(T.x),E=v(T.y);return r.beginPath(),r.arc(y,E,22,0,Math.PI*2),r.fillStyle=b===s?"#af582a":"#1b4c4c",r.fill(),r.strokeStyle="#fff8e4",r.lineWidth=3,r.stroke(),r.fillStyle="#fff8e4",r.fillText(b+1,y,E),{x:y,y:E}});i.onclick=T=>{let b=i.getBoundingClientRect(),y=(T.clientX-b.left)*a/b.width,E=(T.clientY-b.top)*o/b.height,w=-1,C=42;M.forEach((P,L)=>{let I=Math.hypot(y-P.x,E-P.y);I<C&&(w=L,C=I)}),w===-1&&(w=na(e).roomAt(m+(y-a/2)/S,f-(E-o/2)/S)),w>=0&&n(w)}}function lm(i){let e=document.getElementById("mini");return{small(t,n,s){cm(e,i.level,{x:t,y:n,yaw:s},null,i.inside.roomAt(t,n))}}}var Ly={direct:"\u6709\u697C\u5C42\u8D44\u6599",number:"\u636E\u95E8\u724C\u63A8\u5B9A",historic:"\u5386\u53F2\u7528\u9014",study:"\u793A\u610F\u7A7A\u95F4"};function hm({world:i,game:e,block:t,html:n,button:s,panel:r,enter:a,visitDoor:o}){let{levels:c,blocks:l,level:h}=i,d=t,u,p;r("directory","\u671D\u9633\u6821\u533A\u3000 /\u3000 \u5730\u8D28\u5BAB\u4E3B\u533A","\u697C\u5C42\u5BFC\u89C8","","wide directory");let x=n('<select id="buildingSelect" aria-label="\u9009\u62E9\u697C\u680B"></select>');for(let E of l)x.add(new Option(E.name+"\u3000\xB7\u3000"+c.filter(w=>w.building===E.id).length+" \u5C42",E.id));let S=n('<div id="levelTabs" role="group" aria-label="\u9009\u62E9\u697C\u5C42"></div>'),m=n('<canvas id="plan" width="1344" height="324" aria-label="\u697C\u5C42\u793A\u610F\uFF0C\u70B9\u51FB\u7F16\u53F7\u53EF\u9009\u62E9\u7A7A\u95F4"></canvas>'),f=n('<div id="rooms" aria-label="\u9009\u62E9\u7A7A\u95F4"></div>'),g=n('<p id="roomNote"></p>'),v=n('<div class="list" id="doorActions"></div>'),_=s("",()=>o(d),!1,v);_.id="frontDoor";let M=s("",()=>a(u,p),!0,v);M.id="enterRoom",n('<small class="hint">\u5BA4\u5185\u6309\u8D44\u6599\u590D\u539F\uFF0C\u5E03\u5C40\u4E0E\u5BB6\u5177\u4E3A\u793A\u610F\u3002\u7528\u697C\u5C42\u6309\u94AE\u6362\u5C42\uFF0C\u8FDB\u5165\u540E\u6309 M \u53EF\u91CD\u65B0\u9009\u62E9\u3002</small>');function T(E){p=E;let w=u.rooms[E];cm(m,u,h===u?e:null,T,E),Array.from(f.children).forEach((P,L)=>P.setAttribute("aria-pressed",String(E===L))),g.textContent=Ly[w.confidence]+"\u3000"+w.note,M.textContent="\u8FDB\u5165 "+u.label+"\u3000\u2192"}function b(E){u=E;for(let P of S.children)P.setAttribute("aria-pressed",String(P.dataset.level===E.id));f.replaceChildren(),E.rooms.forEach((P,L)=>s("<span>"+(L+1)+"</span>"+P.label,()=>T(L),!1,f));let w=E===h?i.inside.roomAt(e.x,e.y):-1,C=na(E).view;T(w>=0?w:E.rooms.findIndex(P=>P.view===C))}function y(E){d=E,x.value=E.id;let w=c.filter(C=>C.building===E.id);S.replaceChildren();for(let C of w)s(C.label,()=>b(C),!1,S).dataset.level=C.id;_.textContent=E.id===h?.building?"\u8FD4\u56DE\u697C\u5916":"\u5230\u697C\u524D",b(w.includes(h)?h:w.find(C=>C.num===1)||w[0])}x.onchange=()=>y(l.find(E=>E.id===Number(x.value))),y(t)}function um(i,e,t,n){let s=document.createElement("canvas");s.width=i.local?1620:4200,s.height=i.local?1980:2740;let r=s.getContext("2d"),a=document.getElementById("mini"),o=a.getContext("2d"),c=s.width,l=s.height,h=i.edge.map(y=>y[0]),d=i.edge.map(y=>y[1]),u=Math.min(...h),p=Math.max(...h),x=Math.min(...d),S=Math.max(...d),m=i.local?(u+p)/2:0,f=i.local?(x+S)/2:0,g=i.local?.94*Math.min(c/(p-u),l/(S-x)):2;r.fillStyle="#e7e4cf",r.fillRect(0,0,c,l),r.translate(c/2-m*g,l/2+f*g),r.scale(g,-g);function v(y,E,w){r.beginPath();for(let C of y)if(C.length){r.moveTo(...C[0]);for(let P of C)r.lineTo(...P);r.closePath()}r.fillStyle=E,r.fill("evenodd"),w&&(r.strokeStyle=w,r.lineWidth=.65,r.stroke())}v([i.edge],"#b4c899","#faf4db");for(let y of i.water)v([y],"#69b2c6","#c7e7db");for(let[y,E]of Object.entries(i.lots))for(let w of E)v(w,{grass:"#a1bf8e",track:"#ce9475",sport:"#83b899"}[y]||(y==="road"?"#f7f4e6":y==="path"?"#d9e4be":"#e6d7b4"));function _(y,E,w,C,P,L,I=2){y.beginPath(),y.arc(E,w,C,0,2*Math.PI),y.fillStyle=P,y.fill(),L&&(y.lineWidth=I,y.strokeStyle=L,y.stroke())}for(let y of e.trees)_(r,y[1],y[2],2,"#719977a1");for(let y of i.buildings)v(y,"#b6a491","#8d8176");i.local||_(r,649,178.6,12,"#5bb7ca","#efe4c7");let M=(y,E,w,C,P)=>{y.save(),y.translate(E,w),y.rotate(-C),y.scale(P,P),y.beginPath(),y.moveTo(0,0),y.arc(0,0,58,-.82,.82),y.fillStyle="#22506d40",y.fill(),y.beginPath(),y.moveTo(21,0),y.lineTo(-13,-14),y.lineTo(-7,0),y.lineTo(-13,14),y.closePath(),y.fillStyle="#163d55",y.lineWidth=4,y.lineJoin="round",y.strokeStyle="#fffcee",y.stroke(),y.fill(),y.restore()};function T(y,E,w){let C=(i.local?4.2:2.52)/g;o.fillStyle="#e7e4cf",o.fillRect(0,0,300,300),o.drawImage(s,(y-m)*g+c/2-150/C,l/2-(E-f)*g-150/C,300/C,300/C,0,0,300,300);for(let P of[...i.places,...t]){let L=(P.x-y)*g*C,I=(E-P.y)*g*C;L*L+I*I>19600||(P.name?_(o,150+L,150+I,10,"#feaa39","#fff5db",3):_(o,150+L,150+I,4,P.k==="bin"?"#237781":"#975b43","#fff8e9",1.5))}M(o,150,150,w,1.15),o.textAlign="center",o.fillStyle="#193b49",o.font="bold 26px system-ui",o.fillText("N",150,32)}function b(y,E,w,C,P,L,I,B){i.local&&(y.width=1080,y.height=1320,y.className="localMap");let O=y.getContext("2d"),k=y.width,Z=y.height,X=k*g/c,z=1,Y=m,ue=f,Me=null,Q=null,[J,ne,de]=I.querySelectorAll("button"),ae=()=>{let Le=c/(2*g)*(1-1/z),Oe=l/(2*g)*(1-1/z);Y=Math.max(m-Le,Math.min(m+Le,Y)),ue=Math.max(f-Oe,Math.min(f+Oe,ue))};function ge(){let Le=X*z,Oe=Ve=>k/2+(Ve-Y)*Le,De=Ve=>Z/2-(Ve-ue)*Le;if(O.drawImage(s,c/2+(Y-m)*g-c/z/2,l/2-(ue-f)*g-l/z/2,c/z,l/z,0,0,k,Z),O.fillStyle="#24464c",O.font="bold 26px system-ui",O.textAlign="center",O.fillText("N \u2191",k-60,65),i.local||z>1.3){O.save(),O.font="600 25px system-ui",O.textBaseline="middle",O.lineJoin="round",O.strokeStyle="#fffae9",O.lineWidth=6,O.fillStyle="#294449";let Ve=n.map(([,Qe,ot])=>[Oe(Qe),De(ot),27,28]);Ve.push([Oe(E),De(w),55,45]);for(let[Qe,ot,qe,dt,tt,_t]of e.buildings){if(!_t||_t.includes("\u672A\u547D\u540D")||(dt-ot)*(tt-qe)<(i.local?450:2100)&&z<3)continue;let nt=Oe((ot+dt)/2),W=De((qe+tt)/2),Ut=_t.split("\u53CA\u76F8\u90BB")[0],pt=O.measureText(Ut).width/2+6;nt<pt||nt>k-pt||W<24||W>Z-24||Ve.some(([vt,we,mt,ke])=>Math.abs(vt-nt)<mt+pt&&Math.abs(we-W)<ke+18)||(O.strokeText(Ut,nt,W),O.fillText(Ut,nt,W),Ve.push([nt,W,pt,18]))}O.restore()}for(let Ve=0;Ve<n.length;Ve++){let[,Qe,ot]=n[Ve],qe=Oe(Qe),dt=De(ot);_(O,qe,dt,21,"#17434b","#fff8e6",4),O.fillStyle="#fff6de",O.fillText(Ve+1,qe,dt+9)}if(n.some(([,Ve,Qe])=>Math.hypot(E-Ve,w-Qe)*Le<34)?(O.save(),O.translate(Oe(E),De(w)),O.rotate(-C),O.beginPath(),O.moveTo(43,0),O.lineTo(25,-11),O.lineTo(25,11),O.closePath(),O.fillStyle="#ffb342",O.fill(),O.lineWidth=3,O.strokeStyle="#214445",O.stroke(),O.restore()):M(O,Oe(E),De(w),C,1.14),Q){let Ve=Oe(Q.x),Qe=De(Q.y);_(O,Ve,Qe,17,"#fbd27788","#173f42",3),_(O,Ve,Qe,6,"#1e534a","#fff7e6",2)}ne.textContent=z.toFixed(z%1?1:0)+"\xD7",J.disabled=z<=1,de.disabled=z>=6,y.style.cursor=Me?.moved?"grabbing":"crosshair"}let We=Le=>vf(y.getBoundingClientRect(),k,Z,Le.clientX,Le.clientY,z,Y,ue,c/g);function Pe(Le,Oe=[E,w]){let De=z;z=Math.max(1,Math.min(6,Le)),Y=Oe[0]+(Y-Oe[0])*De/z,ue=Oe[1]+(ue-Oe[1])*De/z,z===1&&(Y=m,ue=f),ae(),Q=null,ge()}J.onclick=()=>Pe(z/1.65,[Y,ue]),de.onclick=()=>Pe(z*1.65,z===1?[E,w]:[Y,ue]),ne.onclick=()=>Pe(1),y.onwheel=Le=>{let Oe=We(Le);Oe&&(Le.preventDefault(),Pe(z*(Le.deltaY<0?1.25:.8),Oe))},y.onpointerdown=Le=>{!Le.isPrimary||Le.button!==0||!We(Le)||(y.setPointerCapture(Le.pointerId),Me={x:Le.clientX,y:Le.clientY,cx:Y,cy:ue,id:Le.pointerId,moved:!1})},y.onpointermove=Le=>{if(!Me||Me.id!==Le.pointerId)return;let Oe=Le.clientX-Me.x,De=Le.clientY-Me.y;if(!Me.moved&&Math.hypot(Oe,De)<5)return;Me.moved=!0;let xt=y.getBoundingClientRect(),Ve=Math.min(xt.width/k,xt.height/Z)*X*z;Y=Me.cx-Oe/Ve,ue=Me.cy+De/Ve,Q=null,ae(),ge()},y.onpointercancel=y.onlostpointercapture=()=>{Me&&(Me=null,ge())},y.onpointerup=Le=>{if(!Me||Me.id!==Le.pointerId)return;let Oe=Me.moved;Me=null;let De=We(Le);if(Oe||!De){ge();return}let[xt,Ve]=De,Qe=n.findIndex(([,ot,qe])=>Math.hypot(xt-ot,Ve-qe)*X*z<=23);if(Qe!==-1){P(Qe);return}Q=L(xt,Ve),Q||(B.textContent="\u8FD9\u91CC\u6CA1\u6709\u53EF\u7528\u7684\u843D\u811A\u70B9\uFF0C\u8BF7\u70B9\u6821\u56ED\u5185\u7684\u5730\u9762\u3002",B.dataset.warn="yes"),ge()},ge()}return{small:T,big:b}}var{PI:Eu,cos:mo,sin:Cl,hypot:Dy}=Math,Ru=23.6*Eu/180,fm=mo(Ru),dm=Cl(Ru),Ny=[...bs,"\u6C49\u5821\u738B","\u559C\u8336","\u6768\u56FD\u798F"],pm=2.62,Pl=3.5,es=[[-10.55,.258,1],[-7.03,.258,1],[7.03,.258,1],[10.55,.258,1],[-12.03,1.27,2],[12.03,1.27,0],[-33.18,27+1.865-41.6,0],[33.95,27+2.7975-41.6,2],[33.95,27-(8.3925-2.41)-41.6,2]].map(([i,e,t],n)=>{let s=-23.2305+fm*(.45-i)-dm*(41.6+e),r=-150.4915+dm*(.45-i)+fm*(41.6+e),a=Ru+t*Eu/2,o={x:s+pm*mo(a),y:r+pm*Cl(a),yaw:a-Eu,pitch:n<6?.345:.375};return{id:"shop"+n,k:"shop",index:n,name:Ny[n],x:s,y:r,z:2.2,a,landing:o}});function Cu(i,e,t){let n=i.x-e.x,s=i.y-e.y,r=Dy(n,s);if(r>Pl||r<.001||n*mo(i.a)+s*Cl(i.a)>=0)return 1/0;let a=(mo(e.yaw)*n+Cl(e.yaw)*s)/r,o=-mo(e.yaw-i.a),c=Math.max(a,o*.81);return c<.46||!t.clear(e.x,e.y,i.x,i.y)?1/0:r+2.6*Math.acos(Math.min(1,c))+1.2*(1-o)}var ti=[["\u6885\u83DC\u6263\u8089\u997C",5,"pie"],["\u53F0\u6E7E\u996D\u56E2",4,"rice"],["\u94C1\u677F\u725B\u8089\u5821",9,"burger"],["\u7389\u7C73\u6C41",4,"corn"],["\u9999\u9165\u9E21\u6392",7,"cutlet"],["\u51B0\u9178\u6885\u6C64",3,"plum"],["\u8106\u76AE\u9E21\u817F",6,"leg"],["\u7EC6\u85AF\u6761",4,"fries"],["\u5976\u6392\u9762\u5305",5,"bread"],["\u5976\u6CB9\u5C0F\u65B9",6,"cake"],["\u7AE0\u9C7C\u70E7",7,"octopus"],["\u7EA2\u8C46\u8C46\u82B1",5,"tofu"],["\u70AD\u70E4\u6C49\u5821",10,"burger"],["\u5927\u4EFD\u85AF\u6761",5,"fries"],["\u591A\u8089\u8461\u8404",8,"tea"],["\u70E4\u9ED1\u7CD6\u5976\u8336",7,"milk"],["\u756A\u8304\u9EBB\u8FA3\u70EB",9,"soup"],["\u9EBB\u9171\u62CC\u9762",8,"noodle"]],vs={idle:{step:0,goal:"\u5230\u65E5\u65B0\u697C\u7684\u4EFB\u610F\u4E00\u5BB6\u5E97",text:"\u6709\u4EBA\u628A\u6BD5\u4E1A\u7167\u843D\u5728\u65E5\u65B0\u697C\u4E86\u3002\u80CC\u540E\u5199\u7740\u300C\u516D\u4E2A\u4EBA\u300D\uFF0C\u53EF\u7167\u7247\u4E0A\u53EA\u6709\u4E94\u5F20\u8138\u3002\u53BB\u4EFB\u610F\u4E00\u5BB6\u5E97\u95EE\u95EE\u5427\u3002"},fountain:{step:1,npc:0,goal:"\u53BB\u4E94\u6708\u82B1\u5E7F\u573A\u627E\u6797\u590F",text:"\u7167\u7247\u80CC\u9762\u8FD8\u6709\u4E24\u884C\u5C0F\u5B57\u3002\u300C\u4E94\u6708\u82B1\u55B7\u6CC9\u3002\u6444\u5F71\u793E\uFF0C\u6797\u590F\u3002\u300D\u516D\u4E2A\u4EBA\u7684\u5408\u7167\u91CC\uFF0C\u8C01\u6CA1\u8D76\u4E0A\u5FEB\u95E8\uFF1F"},shoot:{step:2,npc:0,goal:"\u628A\u6797\u590F\u62CD\u8FDB\u660E\u4FE1\u7247",text:"\u7AD9\u5728\u4E94\u6708\u82B1\u5E7F\u573A\uFF0C\u9760\u8FD1\u6797\u590F\uFF0C\u628A\u5979\u653E\u5728\u753B\u9762\u91CC\u3002\u6253\u5F00\u76F8\u673A\uFF0C\u6309\u7A7A\u683C\u6216\u70B9\u51FB\u5FEB\u95E8\u3002"},lake:{step:3,npc:3,goal:"\u53BB\u664F\u6E56\u628A\u7167\u7247\u4EA4\u7ED9\u5C0F\u6EE1",text:"\u6797\u590F\u7EC8\u4E8E\u51FA\u73B0\u5728\u81EA\u5DF1\u7684\u6BD5\u4E1A\u7167\u91CC\u3002\u5C0F\u6EE1\u5728\u664F\u6E56\u8FB9\u6392\u6BD5\u4E1A\u76F8\u518C\uFF0C\u672B\u9875\u8FD8\u7A7A\u7740\u3002"},meal:{step:2,npc:1,goal:"\u7ED9\u4E2D\u5FC3\u56FE\u4E66\u9986\u7684\u9648\u5C7F\u5E26\u4E00\u4EFD\u5403\u7684",text:"\u6700\u540E\u4E00\u9875\u7559\u7ED9\u955C\u5934\u5916\u7684\u5979\u3002\u628A\u80CC\u5305\u91CC\u7684\u4EFB\u610F\u4E00\u4EFD\u9910\u70B9\u5E26\u7ED9\u9648\u5C7F\uFF0C\u6362\u4E00\u6BB5\u4ED6\u8BB0\u5F97\u7684\u6545\u4E8B\u3002"},letter:{step:3,npc:0,goal:"\u628A\u7EB8\u888B\u4E0A\u7684\u7559\u8A00\u5E26\u7ED9\u6797\u590F",text:"\u9648\u5C7F\u4F0F\u5728\u7EB8\u888B\u80CC\u9762\u5199\u4E86\u51E0\u884C\uFF0C\u53C8\u4ED4\u7EC6\u53E0\u597D\u3002\u53BB\u4E94\u6708\u82B1\u5E7F\u573A\uFF0C\u628A\u5B83\u4EA4\u7ED9\u6797\u590F\u3002"},done:{step:4,goal:"\u6BD5\u4E1A\u76F8\u518C\u5DF2\u6536\u597D",text:"\u6545\u4E8B\u5DF2\u6536\u8FDB\u624B\u8BB0\u3002\u53EF\u4EE5\u7EE7\u7EED\u95F2\u901B\uFF0C\u6216\u518D\u6B21\u7FFB\u5F00\u7167\u7247\uFF0C\u8BD5\u8BD5\u53E6\u4E00\u79CD\u9009\u62E9\u3002"}},go=[{title:"\u5FEB\u95E8\u8FD9\u8FB9",note:"\u5C0F\u6EE1\u628A\u4E24\u5F20\u7167\u7247\u8D34\u6210\u5BF9\u9875\u3002\u5DE6\u8FB9\u4E94\u4E2A\u4EBA\u5728\u7B11\uFF0C\u53F3\u8FB9\u7684\u6797\u590F\u7B11\u5F97\u6BD4\u4ED6\u4EEC\u90FD\u5927\u3002\u5979\u5728\u4E2D\u95F4\u5199\u4E0B\u300C\u5168\u5458\u5230\u9F50\u300D\u3002",caption:"\u5FEB\u95E8\u8FD9\u8FB9 \xB7 \u5168\u5458\u5230\u9F50",color:"#245456"},{title:"\u7EB8\u888B\u80CC\u9762",note:"\u300C\u6BCF\u6B21\u8BF4\u62CD\u5B8C\u5C31\u8D70\u7684\u4EBA\uFF0C\u603B\u5728\u7B49\u6700\u540E\u4E00\u4E2A\u4EBA\u7CFB\u597D\u978B\u5E26\u3002\u300D\u6797\u590F\u8BFB\u4E86\u4E24\u904D\uFF0C\u628A\u7EB8\u888B\u526A\u6210\u76F8\u6846\u3002\u7B2C\u516D\u4E2A\u4EBA\uFF0C\u539F\u6765\u4E00\u76F4\u90FD\u5728\u3002",caption:"\u7EB8\u888B\u80CC\u9762 \xB7 \u7B49\u4F60\u4E00\u8D77\u8D70",color:"#934633"}],ts=(i,e,t=0)=>Number.isInteger(i)&&i>=0&&i<=e?i:t;function mm(i){let e=i||{},t=ts(e.ending,2),n=ts(e.frame,2),s=ts(e.unlocked,3),r=typeof e.story=="string"&&Object.hasOwn(vs,e.story)?e.story:"idle";return r==="done"&&!(t&&s&1<<t-1)&&(r="idle"),{coins:ts(e.coins,1e9,24),bag:ti.map((a,o)=>ts(e.bag?.[o],99)),stamps:ts(e.stamps,511),runs:ts(e.runs,1e8),parcel:ts(e.parcel,8,-1),story:r,unlocked:s,ending:t,frame:n===0||s&1<<n-1?n:0,energy:ts(e.energy,180),track:e.track==="job"?"job":"story",walked:Number.isFinite(e.walked)?Math.min(120,Math.max(0,e.walked)):0}}var ys=i=>i.bag.reduce((e,t)=>e+t,0),Pu=i=>i.stamps.toString(2).split("1").length-1;function gm(i,e){let t=ti[e];if(!t||i.coins<t[1]||i.bag[e]>=99)return;let n=1<<Math.floor(e/2),s=!(i.stamps&n);i.coins-=t[1],i.bag[e]++,i.stamps|=n;let r=s&&i.stamps===511?20:0;return i.coins+=r,{fresh:s,bonus:r}}function bm(i,e){return!i.bag[e]||i.energy>=180?!1:(i.bag[e]--,i.energy=Math.min(180,i.energy+90),!0)}function xm(i,e){return i.parcel<0||i.walked>=120||!Number.isFinite(e)||e<=0?!1:(i.walked=Math.min(120,i.walked+e),i.walked===120)}function ns(i,e=i.parcel){if(!Number.isInteger(e)||e<0||e>8)return;let t=i.parcel===e&&i.walked>=120?4:0;return{shop:e,npc:(e+i.runs*2)%5,item:2*e+(e+i.runs)%2,pay:6+(e+i.runs)%3+t}}function _m(i,e){return i.parcel!==-1||!ns(i,e)?!1:(i.parcel=e,i.track="job",i.walked=0,!0)}function vm(i,e){let t=ns(i);return!t||t.npc!==e?0:(i.coins+=t.pay,i.parcel=-1,i.runs++,i.track="story",i.walked=0,t.pay)}function Iu(i,e,t=-1){let n={idle:{counter:"fountain"},fountain:{pose:"shoot",note:"meal"},shoot:{portrait:"lake"},lake:{album:"done"},meal:{share:"letter"},letter:{read:"done"},done:{replay:"idle"}}[i.story][e];if(!n)return;if(e==="share"){if(!i.bag[t])return;i.bag[t]--}let s=0;if(n==="done"){let r=e==="album"?0:1;i.unlocked&1<<r||(s=15),i.unlocked|=1<<r,i.frame=i.ending=r+1,i.coins+=s}return i.track=n==="done"&&i.parcel>=0?"job":"story",i.story=n,{reward:s}}var Ri="#623b2c",Pt="#fff6da",Ss="#ffca4c",ym="#df792e",Ms="#d94c39",tr="#60a565",nr="#22625b",ht=(i,e,t=Ri,n=2.15)=>`<path d="${i}" fill="${e}" stroke="${t}" stroke-width="${n}"/>`,qn=(i,e)=>ht(i,e,"none"),St=(i,e=Ri,t=2)=>ht(i,"none",e,t),Zt=(i,e,t,n,s,r="none",a=2)=>`<ellipse cx="${i}" cy="${e}" rx="${t}" ry="${n}" fill="${s}" stroke="${r}" stroke-width="${a}"/>`,ia=(i,e)=>i.map(e).join(""),Mm=qn("M19 29l5 -3 2 3 -5 2zM34 21l4 -1 1 3 -4 1zM42 34l4 -2 2 4 -5 1zM32 39l-3 4 -3 -3 2 -3zM51 23l4 3 -2 3 -4 -2z",Pt),Sm=St("M24 30l2 -1M34 21l3 1M39 30l1 -2M51 24l2 2M56 33h3M29 36h2",Pt,2.6),Fy=ht("M37 26Q30 15 15 17Q17 30 37 26M37 26Q38 10 54 11Q53 24 37 26",tr,nr,1.7),wm=qn("M26 30l7 -2 2 6 -8 3zM44 36l9 -2 1 7 -8 2z","#fffce6a6"),Uy=Zt(45,48,11,11,Pt,"#da6f34")+Zt(45,48,8,8,Ss)+St("M45 39v18M37 44l16 8M37 52l16 -8",Pt,1.5);function Oy(i){let[e,t,n]={corn:["#ffcb46","#ffe783",ht("M34 54Q28 37 40 36Q49 36 46 54Z",Ss,"#ac5d25",1.5)+St("M39 38v14M34 42h11M34 47h10","#d67e21",1.4)+qn("M39 58Q29 56 29 44Q36 46 40 53Q42 47 50 44Q49 56 39 58",nr)],plum:["#963449","#f9895a",wm+Zt(36,51,8,8,"#ec6056",Pt,1.5)+Zt(44,51,7,7,"#b84664",Pt,1.5)+St("M35 43q7 -8 13 -5",tr,3)],tea:["#f69142","#b5d46b",wm+Uy+Zt(31,55,5,5,Ms,Pt,1)],milk:["#e3a46b","#ffdaa3",ia([[30,56],[35,62],[40,54],[46,61],[50,53],[43,45],[31,45]],([s,r])=>Zt(s,r,3.7,3.7,"#533431")+Zt(s-1,r-1,1,1,"#af7660"))]}[i];return ht("M41 23L51 5L57 8L48 25Z",nr)+ht("M18 22L24 65Q40 73 56 65L62 22Z",e)+qn("M20 24L60 24L59 31Q42 27 21 35Z",t)+qn("M52 25L49 64L55 63L60 25Z","#71342427")+n+St("M24 35l1 7M26 48l1 5","#fffce3bf",2.4)+ht("M16 21Q17 17 39 17Q62 17 64 21V26Q40 29 16 26Z",Pt)+(i==="plum"||i==="tea"?Fy:"")}function ky(i){let e=i==="tofu",t=ht("M31 42Q13 43 15 34Q10 26 20 27Q22 20 27 30L36 39Z",tr,nr,1.6)+St("M20 31l12 9","#d2e785"),n=e?ia([[32,34],[48,34],[43,41],[26,41]],([s,r])=>Zt(s,r,11,5,Pt,"#df9b59",1.5))+ia([[24,30],[31,39],[51,39],[56,33]],([s,r])=>Zt(s,r,3,2.4,"#913e36")):St("M43 38L70 11M48 39L75 19",Ri,4)+St("M43 38L70 11M48 39L75 19","#ffc276",1.75)+(i==="noodle"?St("M19 39Q20 27 42 33T57 27M21 42Q30 28 47 38Q60 44 62 33M28 44Q31 37 47 42M31 28Q37 23 49 30",Ss,3.1)+St("M45 33Q51 30 58 21L63 19Q55 25 58 38M37 35Q44 27 44 43","#ffdc77",2.5)+qn("M30 27l8 -2 2 4 -9 1zM47 38l6 -2 1 5 -5 1z",Ms):Zt(46,33,10,9,Pt,Ri,1.6)+Zt(46,33,5,5,Ss)+Zt(30,35,7,7,"#e4b182",Ri,1.6)+ht("M47 43Q55 36 56 30Q65 37 47 43",Ms,Ri,1.4))+t;return ht("M26 59V66Q40 71 54 66V59Z",Pt)+ht("M9 36Q12 64 40 65Q68 64 71 36Z",e?"#8fcaba":nr)+St("M19 49Q24 57 33 58",Pt,2.5)+St("M52 59L58 54","#f6bf5c",2.5)+Zt(40,36,31,13,Pt,Ri)+Zt(40,37,28,10,e?"#cb8141":i==="noodle"?"#9f4927":"#d94428")+n+St("M15 43Q39 54 65 43",Pt,2.7)+(e?ht("M45 33L65 13Q71 10 70 17L50 35Z",Pt):"")}var bo={pie:()=>ht("M9 35V45C9 68 68 69 71 44V34Z",ym)+Zt(40,35,31,20,"#ffca5a",Ri)+Zt(40,35,26,15,"#f69938")+St("M19 33Q28 21 44 23M24 43Q44 55 61 35M47 30Q30 26 31 37Q38 42 46 36","#ffdc78",3.1)+Sm+ht("M20 51Q42 57 63 47L61 54Q42 65 22 57Z","#814129")+St("M29 56l3 1M43 56h2M54 54l3 -2",tr,2.7),rice:()=>ht("M10 50L25 25Q37 5 52 19L70 44Q77 59 57 63L26 66Q6 67 10 50Z",Pt)+qn("M48 17L69 45Q76 59 55 62L19 64Q9 63 10 55Q57 63 58 46Z","#e6c999")+ht("M29 40L51 39L53 64L29 66Z","#285451")+St("M33 44v10M46 48l1 12","#558473",2.2)+Zt(40,27,6,5,Ms)+St("M19 49l2 -2M28 33l2 1M54 34l1 2M58 47h1M33 23l2 -2","#cf995c",2.5),burger:()=>ht("M12 48L68 47Q75 65 47 66H33Q7 65 12 48Z",ym)+ht("M13 40Q36 36 67 40C84 57 54 55 40 56C21 55 0 58 13 40Z","#914328")+ht("M9 41L38 51L47 45L67 47L69 38Z",Ss)+ht("M12 30Q-1 43 14 42Q20 38 25 43Q35 48 40 40Q44 37 53 42Q65 40 70 42Q77 40 67 30Z",tr)+ht("M15 30Q22 40 52 38Q68 38 67 28Z",Ms)+ht("M10 31C12 6 62 3 69 30Q72 36 64 36Q32 32 15 36Q8 36 10 31Z","#ef9b41")+St("M17 26Q24 16 37 16","#ffce70",3)+'<g transform="translate(0 -5)">'+Sm+"</g>",cutlet:()=>ht("M14 43Q5 38 12 30Q9 24 18 20Q16 12 27 14Q35 6 42 13Q49 8 53 16Q68 14 66 25Q74 28 69 38L60 52L17 50Z","#ed9031")+Mm+St("M16 35l4 3M30 33l4 -3M43 20l2 2M55 39l5 -5","#ab5027",3)+ht("M10 39Q39 50 69 39L60 62L21 69Z",Pt)+qn("M14 43L33 49L59 43L24 67L22 68Z",nr)+St("M49 56l9 -5M52 60l5 -3",Ms,2.3),leg:()=>ht("M46 44L59 56Q66 53 70 59Q72 65 65 65Q66 72 59 71Q53 71 54 62L40 49Z",Pt)+ht("M13 45Q4 38 11 29Q7 17 20 16Q27 6 37 13Q48 10 50 25L55 41Q60 50 49 55Q45 59 35 54L20 51Q13 52 13 45Z","#ed9032")+qn("M12 39Q38 55 50 29L54 44Q56 52 44 55L21 50Q13 51 12 39","#c05928")+Mm+St("M24 21l6 -3M14 34l2 -3M37 31l3 -3M36 45l1 2",Ss,3.5),fries:()=>ia([[-31,16],[-14,10],[0,14],[15,9],[32,20]],([i,e])=>`<g transform="rotate(${i} 40 54)">`+ht("M36 50V"+e+"l8 -1V50Z",Ss)+St("M39 "+(e+3)+"v12",Pt)+"</g>")+ht("M13 32Q40 47 67 32L59 65Q38 70 21 65Z",Ms)+qn("M54 39L64 36L57 64L50 65Z","#ad372d")+St("M20 40l4 17",Pt,1.8)+qn("M40 43l3 6 7 1 -5 5 1 6 -6 -3 -6 3 1 -6 -5 -5 7 -1Z",Ss),bread:()=>ia([0,1,2],i=>`<g transform="translate(${17*i} ${-i*3})">`+ht("M7 39L17 28Q26 18 34 25Q39 29 34 41L25 57C21 67 6 66 6 55Z","#ed9a41")+ht("M7 44Q16 41 24 47V58C21 67 6 66 6 55Z",Pt)+St("M12 38L23 27M24 38l6 -6","#ffdb81",3)+"</g>"),cake:()=>ht("M9 39L56 23L70 31V60L11 65Z","#fcad67")+qn("M11 49L69 43V51L11 57Z",Pt)+St("M12 53L68 47","#ea6554",3)+ht("M9 39L53 21Q70 23 70 32V41Q64 45 61 39Q58 50 53 41L14 46Q9 46 9 39Z",Pt)+ht("M40 27C36 11 61 8 58 22Q55 33 46 34Z",Ms)+qn("M42 20L37 14L46 15L49 9L53 15L61 12L56 19Z",tr)+St("M46 25h.4M51 22h.4M51 28h.4",Pt,2.25),octopus:()=>ht("M6 43L60 24L74 41L67 58L24 67L10 58Z","#df944c")+ia([[24,34],[42,29],[58,34],[29,47],[49,44]],([i,e])=>Zt(i,e,11,10,"#bc5528",Ri)+`<g transform="translate(${i} ${e})">`+St("M-8 -1L-2 -6L-3 2L7 -3",Pt,2.5)+St("M2 -7l2 2M2 5l3 -1",tr,2.3)+"</g>")+ht("M7 45L25 58L73 43L67 58L24 67L10 58Z","#ffde9b"),parcel:()=>St("M30 23C27 2 52 1 50 22",Ri,4)+ht("M17 19L60 17L67 62L54 69L12 64Z","#eeb76b")+ht("M55 24L60 17L67 62L54 69Z","#c88142")+ht("M17 19L60 17L55 27L16 29Z",Pt)+Zt(34,46,11,11,nr)+St("M28 46l4 4 8 -9",Pt,2.4)};for(let i of["tea","milk","corn","plum"])bo[i]=()=>Oy(i);for(let i of["soup","tofu","noodle"])bo[i]=()=>ky(i);function Il(i){let e=Object.hasOwn(bo,i)?bo[i]:bo.parcel;return'<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><g stroke-linejoin="round" stroke-linecap="round">'+Zt(40,66,28,5,"#82472b22")+e()+"</g></svg>"}var Ll=["\u4E94\u6708\u82B1\u5E7F\u573A","\u4E2D\u5FC3\u56FE\u4E66\u9986","\u4E2D\u8F74\u6797\u836B\u9053","\u664F\u6E56\u6808\u9053","\u5510\u6556\u5E86\u697C"],Tm=["\u5317\u95E8\u5DE6\u4FA7","\u5317\u95E8\u5DE6\u4FA7","\u5317\u95E8\u53F3\u4FA7","\u5317\u95E8\u53F3\u4FA7","\u5DE6\u8F6C\u89D2","\u53F3\u8F6C\u89D2","\u4E1C\u4FA7 1 \u53F7\u95E8","\u897F\u4FA7 6 \u53F7\u95E8","\u897F\u4FA7 6 \u53F7\u95E8"],By=["\u997C\u6CBF\u513F\u8106\uFF0C\u62FF\u7A33\u4E86\u3002\u4ECA\u5929\u7684\u98CE\u4E5F\u60F3\u5206\u4E00\u53E3\u3002","\u94C1\u677F\u521A\u70ED\u3002\u7389\u7C73\u6C41\u559D\u5B8C\uFF0C\u65E9\u516B\u4E5F\u7B97\u5403\u4E86\u7C97\u7CAE\u3002","\u8981\u5207\u5F00\u5417\uFF1F\u65B9\u4FBF\u5BA4\u53CB\u8BF4\u300C\u6211\u5C31\u5C1D\u4E00\u5757\u300D\u3002","\u521A\u51FA\u9505\u3002\u5148\u522B\u54AC\uFF0C\u70EB\u5634\u4E0D\u7B97\u5DE5\u4F24\u3002","\u5976\u6392\u6309\u5757\u5356\uFF0C\u9999\u5473\u6309\u6574\u6761\u8857\u7B97\u3002","\u4E00\u53E3\u4E00\u4E2A\u662F\u7406\u60F3\uFF0C\u5439\u4E09\u5206\u949F\u662F\u73B0\u5B9E\u3002","\u85AF\u6761\u5728\u888B\u5E95\u3002\u522B\u6025\u7740\u628A\u888B\u5B50\u6254\u4E86\u3002","\u53BB\u51B0\u8FD8\u662F\u5C11\u51B0\uFF1F\u957F\u6625\u7684\u51AC\u5929\u53EF\u4EE5\u66FF\u4F60\u52A0\u3002","\u62FF\u4E2A\u7897\u5427\uFF0C\u5939\u7684\u65F6\u5019\u8BB0\u5F97\u7ED9\u9762\u7559\u70B9\u5730\u65B9\u3002"],zy=["\u6551\u547D\uFF0C\u8E72\u55B7\u6CC9\u8E72\u5230\u5FD8\u4E86\u5403\u996D\u3002\u4E0B\u56DE\u7ED9\u4F60\u7559\u4E2A\u673A\u4F4D\uFF01","\u4E66\u7B7E\u5939\u5728\u7B2C\u516B\u9875\uFF0C\u6211\u5DF2\u7ECF\u997F\u5230\u628A\u5B83\u770B\u6210\u7B2C\u516B\u9053\u83DC\u3002","\u8C22\u5566\uFF01\u6211\u53BB\u627E\u8F86\u80FD\u9A91\u7684\u8F66\uFF0C\u8FD9\u8D9F\u7B97\u4F60\u8D62\u3002","\u5929\u9E45\u76EF\u7740\u5462\u3002\u6211\u53BB\u957F\u6905\u90A3\u513F\u5403\uFF0C\u4FDD\u8BC1\u4E0D\u7ED9\u5B83\u4EEC\u5206\u3002","\u591A\u8C22\uFF01\u6211\u521A\u6307\u4E86\u4E09\u8D9F\u8DEF\uFF0C\u7EC8\u4E8E\u8F6E\u5230\u6709\u4EBA\u6765\u627E\u6211\u4E86\u3002"],xo=i=>document.getElementById(i),Dl=i=>'<span class="dish">'+Il(ti[i][2])+"</span>",Am='<i class="sunCoin" aria-hidden="true">\u2726</i>',Gy=i=>'<span class="walletTotal">'+Am+" "+i.coins+" \u6674\u65E5\u5E01</span>",Vy=`<svg class="print" viewBox="0 0 344 100" aria-hidden="true" fill="none" stroke="none">
<rect width="344" height="100" fill="#b5d8d5"/><circle cx="272" cy="32" r="23" fill="#ffde8b"/>
<path fill="#e5c29b" d="M0 42h51V29h13v13h28v28H0zm261-9h43v11h40v24h-83z"/>
<path stroke="#937d6d" stroke-width="11" stroke-dasharray="3 5" d="M0 55h88m183-3h82"/>
<path fill="#467870" d="M0 36q23-23 44 8t37 3q20-22 44 14h94q11-24 31-15t30 6q19-23 34-11t30-6v56H0z"/>
<path fill="#eecda1" d="M0 69h344v31H0z"/><ellipse cx="172" cy="72" rx="101" ry="11" fill="#629d9e"/>
<path stroke="#fffee0" stroke-width="2" d="M171 63V14m-4 49Q138-19 102 66m75-3Q207-19 241 66M169 65Q151 5 121 69m56-4Q193 5 223 69"/>
<path fill="#d2e7db" d="M146 37h52l-9 8h-10v13h38l-12 8h-67l-12-8h38V45h-10z"/>
${["#c6714c","#e7ac3d","#f7eed6","#ba5e40","#508984"].map((i,e)=>'<g transform="translate('+(118+e*27)+" "+[63,56,58,59,63][e]+')"><path d="M-6 20l-2 19h5l3-15 4 15h5L6 20Z" fill="#253c44"/><path d="M-9 26V8q9-8 18 0v18Z" fill="'+i+'"/><circle r="7" fill="#eeb582"/><path d="M-7 1q-2-11 7-9t7 9l-4-4Z" fill="#253c44"/></g>').join("")}
</svg>`;function Em({l:i,people:e,panel:t,html:n,button:s,close:r,status:a,persist:o,toast:c,chime:l,goShop:h,goNpc:d,startPhoto:u,inSouth:p}){let x=!0,S="",m=()=>i.story!=="idle"&&i.story!=="done",f=()=>i.parcel!==-1&&(i.track==="job"||!m()),g=J=>e[J].name,v=J=>Ll[J]+" \xB7 "+g(J),_=()=>f()?ns(i).npc:vs[i.story].npc;function M(){return!f()&&i.story==="meal"&&!ys(i)?es[0]:e[_()]}function T(){let J=i.story==="done"&&i.ending===1&&S;n('<div class="yearbook'+(J?" spread":"")+'">'+Vy+(J?'<img src="'+S+'" alt="\u4F60\u62CD\u7684\u6797\u590F">':"")+"</div>")}function b(){xo("balance").textContent=i.coins,xo("wallet").setAttribute("aria-label","\u80CC\u5305\u4E0E\u6545\u4E8B\uFF0C"+i.coins+" \u6674\u65E5\u5E01\uFF0C\u5FEB\u6377\u952E B"),xo("boost").hidden=!i.energy,xo("boost").textContent="\u2191 "+i.energy+"s",xo("wallet").classList.toggle("carrying",i.parcel>=0)}function y(){b();let J=ns(i);if(f())return["\u987A\u8DEF\u5E26\u996D\u3000+"+J.pay+" \u5E01",v(J.npc)];if(m())return["\u7B2C\u516D\u4E2A\u4EBA\u3000"+vs[i.story].step+" / 4",i.story==="meal"&&!ys(i)?"\u65E5\u65B0\u697C\u4E70\u4E00\u4EFD\u9910\u70B9":vs[i.story].goal]}function E(J=!0){x=o(),a(),J&&l()}function w(J){n('<small class="hint">'+(x?J:"\u672C\u673A\u5B58\u50A8\u4E0D\u53EF\u7528\uFF0C\u79BB\u5F00\u9875\u9762\u4F1A\u4E22\u5931\u672C\u6B21\u8FDB\u5EA6\u3002")+"</small>")}function C(J,ne="\u65E5\u65B0\u697C\u3000/\u3000\u6821\u56ED\u751F\u6D3B",de=""){t("life",ne,J,"","life "+de),n(Gy(i))}function P(J){let ne=n('<div class="lifeTabs" role="group" aria-label="\u6821\u56ED\u751F\u6D3B"></div>');for(let[de,ae]of[["\u80CC\u5305",k],["\u6545\u4E8B",Y],["\u901B\u5E97",B]])s(de,()=>ae(),!1,ne).setAttribute("aria-pressed",String(J===de))}function L(J,ne,de=!1,ae=""){let ge=s(J,()=>{ge.isConnected&&ne()},de);return ae&&(ge.id=ae),ge}function I(J,ne,de,ae){let ge=n('<div class="lifePair"></div>');return s(J,()=>ne(),!1,ge),s(de,()=>ae(),!0,ge)}function B(){C("\u65E5\u65B0\u5BFB\u5473","\u524D\u536B\u5357\u533A\u3000/\u3000\u4E00\u697C\u5546\u94FA"),P("\u901B\u5E97"),n('<div class="ledger"><b>\u5C1D\u9C9C\u5370\u7AE0\u3000'+Pu(i)+" / 9</b><small>"+(i.stamps===511?"\u5DF2\u9886\u9F50\u5E97\u5956\u52B1":"\u6BCF\u5E97\u6D88\u8D39\u4E00\u6B21\uFF0C\u96C6\u9F50\u518D\u5F97 20 \u5E01")+"</small></div>");let J=n('<div class="shopList"></div>');for(let ne of[4,0,1,2,3,5,6,7,8]){let de=es[ne],ae=s(Dl(ne*2)+"<span>"+de.name+"<small>"+Tm[ne]+(i.stamps&1<<ne?" \xB7 \u5DF2\u76D6\u7AE0":"")+"</small></span>",()=>h(de),!1,J);ae.dataset.shop=ne}w("\u9009\u4E00\u5BB6\u5C31\u80FD\u4F20\u9001\u5230\u67DC\u53F0\u3002\u5E97\u91CC\u7684\u5E26\u996D\u59D4\u6258\u514D\u57AB\u4ED8\uFF0C\u9001\u5230\u540C\u5B66\u624B\u91CC\u5C31\u6709\u62A5\u916C\u3002")}function O(){let J=ns(i);J&&(n('<div class="receipt parcel">'+Il("parcel")+"<div><b>\u7ED9"+g(J.npc)+"\u7684"+ti[J.item][0]+"</b><small>"+Ll[J.npc]+"\u3000\xB7\u3000\u62A5\u916C "+J.pay+" \u5E01</small></div></div>"),n('<div class="footsteps"><b>\u6B65\u884C\u52A0\u5956\u3000'+Math.floor(i.walked)+' / 120 \u7C73</b><progress max="120" value="'+i.walked+'"></progress><small>'+(i.walked>=120?"\u62A5\u916C\u5DF2\u542B\u6B65\u884C\u5956\u52B1 4 \u5E01\u3002":"\u6B65\u884C\u6216\u8DD1\u6B65\u6EE1 120 \u7C73\u989D\u5916\u5F97 4 \u5E01\uFF0C\u4F20\u9001\u4E0D\u8BA1\u91CC\u7A0B\u3002")+"</small></div>"),I("\u6CBF\u8DEF\u8D70\u8D70",()=>{i.track="job",E(!1),r(),c(p()?"\u7BAD\u5934\u6307\u5411\u76EE\u7684\u5730\uFF0C\u9047\u5230\u697C\u8BB0\u5F97\u7ED5\u884C\u3002":"\u5207\u6362\u56DE\u524D\u536B\u5357\u533A\uFF0C\u624B\u8BB0\u4F1A\u663E\u793A\u65B9\u5411\u3002")},"\u4F20\u9001\u5230"+g(J.npc)+"\u8EAB\u8FB9",()=>{i.track="job",E(!1),d(J.npc)}).id="findCustomer",L("\u9000\u56DE\u8FD9\u4EFD\u59D4\u6258",()=>{C("\u9000\u56DE\u9910\u70B9\uFF1F","\u987A\u8DEF\u5E26\u996D\u3000/\u3000"+es[J.shop].name),n("<p>\u5E97\u91CC\u4F1A\u627E\u4E0B\u4E00\u4F4D\u540C\u5B66\u63A5\u624B\u3002\u4E0D\u4F1A\u6263\u94B1\uFF0C\u4E5F\u4E0D\u4F1A\u52A8\u4F60\u7684\u80CC\u5305\u3002</p>"),I("\u7EE7\u7EED\u9001",k,"\u786E\u8BA4\u9000\u56DE",()=>{i.parcel=-1,i.walked=0,i.track="story",E(!1),k("\u59D4\u6258\u5DF2\u9000\u56DE\u3002")})}))}function k(J=""){C("\u6211\u7684\u80CC\u5305","\u6674\u65E5\u624B\u8BB0\u3000/\u3000\u5DF2\u9001 "+i.runs+" \u5355"),P("\u80CC\u5305"),J&&n('<p class="successMsg" role="status">'+J+"</p>"),O(),n('<div class="ledger"><b>\u968F\u8EAB\u9910\u70B9\u3000'+ys(i)+" \u4EFD</b><small>"+(i.energy?"\u52A0\u901F\u8FD8\u5269 "+i.energy+" \u79D2":"\u5403\u4E00\u4EFD\uFF0C\u8DD1\u6B65\u5FEB 18%")+"</small></div>"),ys(i)||n('<div class="emptyBag">'+Il("parcel")+"<span>\u888B\u5B50\u91CC\u53EA\u6709\u7A7A\u6C14\u3002<small>\u53BB\u65E5\u65B0\u697C\u4E70\u70B9\u5403\u7684\uFF0C\u6216\u5E2E\u540C\u5B66\u5E26\u996D\u8D5A\u5E01\u3002</small></span></div>");for(let ne=0;ne<ti.length;ne++)if(i.bag[ne]){let de=L(Dl(ne)+"<div>"+ti[ne][0]+" \xD7 "+i.bag[ne]+"</div><strong>"+(i.energy>=180?"\u5403\u9971\u4E86":"\u5403\u4E00\u4EFD")+"</strong>",()=>Z(ne,k));de.className="foodRow",de.disabled=i.energy>=180}L("\u53BB\u65E5\u65B0\u697C\u901B\u5E97",B,!ys(i)&&i.parcel<0),w("\u52A0\u901F\u53EA\u5728\u8DD1\u52A8\u65F6\u6D88\u8017\uFF0C\u6BCF\u4EFD\u589E\u52A0 90 \u79D2\uFF0C\u6700\u591A 180 \u79D2\u3002\u6674\u65E5\u5E01\u4EC5\u7528\u4E8E\u6E38\u620F\uFF0C\u8FDB\u5EA6\u4FDD\u5B58\u5728\u672C\u673A\u3002")}function Z(J,ne){bm(i,J)&&(E(),ne("\u5403\u6389\u4E86"+ti[J][0]+"\u3002\u8DD1\u901F +18%\uFF0C\u8FD8\u53EF\u8DD1 "+i.energy+" \u79D2\u3002"))}function X(J){let ne=J.index;C(J.name,"\u65E5\u65B0\u697C\u3000/\u3000"+Tm[ne],"counter"),n('<p class="greeting">'+By[ne]+'</p><div class="ledger"><b>\u4ECA\u65E5\u83DC\u5355</b><small>'+(i.stamps&1<<ne?"\u672C\u5E97\u5DF2\u76D6\u7AE0 \u2713":"\u9996\u5355\u53EF\u76D6\u7AE0")+"</small></div>");for(let ae of[2*ne,2*ne+1]){let[ge,We]=ti[ae],Pe=We>i.coins,Le=i.bag[ae]>=99,Oe=L(Dl(ae)+"<div>"+ge+"<small>"+(Le?"\u80CC\u5305\u91CC\u5DF2\u6709 99 \u4EFD":Pe?"\u8FD8\u5DEE "+(We-i.coins)+" \u5E01":"\u8D2D\u4E70\u4E00\u4EFD")+"</small></div><strong>"+Am+" "+We+"</strong>",()=>{let De=gm(i,ae);De&&(E(),C("\u53D6\u9910\u6210\u529F",J.name+"\u3000/\u3000\u5C0F\u7968","counter"),n('<div class="receipt">'+Dl(ae)+"<div><b>"+ge+" \xD7 1</b><small>\u5DF2\u653E\u5165\u80CC\u5305\u3000\u2212"+We+" \u5E01</small></div></div>"),De.fresh&&n('<p class="successMsg">\u65B0\u5370\u7AE0\u3000'+J.name+"\u3000"+Pu(i)+" / 9"+(De.bonus?"\u3000\u96C6\u9F50\u5956\u52B1 +20 \u5E01":"")+"</p>"),i.story==="meal"&&L("\u5E26\u7ED9\u9648\u5C7F\uFF0C\u7EE7\u7EED\u6545\u4E8B",()=>d(1),!0),i.energy<180&&L("\u73B0\u5728\u5403\u3000\xB7\u3000\u8DD1\u6B65\u52A0\u901F 90 \u79D2",()=>Z(ae,xt=>{r(),c(xt)}),i.story!=="meal","eatNow"),I("\u7EE7\u7EED\u70B9\u5355",()=>X(J),"\u6253\u5305\u5E26\u8D70",r),i.story==="idle"&&L("\u770B\u770B\u5C0F\u7968\u91CC\u5939\u7684\u76F8\u7247",()=>Y(J)),w("\u5728\u80CC\u5305\u91CC\u4E5F\u53EF\u4EE5\u968F\u65F6\u4EAB\u7528\u3002"))});Oe.className="foodRow",Oe.dataset.buy=ae,Oe.disabled=Pe||Le}n('<div class="ledger"><b>\u67DC\u53F0\u7559\u8A00</b><small>\u59D4\u6258\u4E0D\u7528\u57AB\u94B1</small></div>');let de=ns(i,ne);i.parcel<0?L("<div>\u5E2E"+g(de.npc)+"\u5E26\u996D\u3000+"+de.pay+" \u5E01<small>"+ti[de.item][0]+" \xB7 \u9001\u5230"+Ll[de.npc]+"</small></div>",()=>{_m(i,ne)&&(E(),k("\u5DF2\u63A5\u5355\u3002\u9910\u70B9\u7531\u5E97\u5BB6\u5907\u597D\uFF0C\u968F\u65F6\u53EF\u4EE5\u9001\u3002"))},!1,"takeOrder"):L("\u67E5\u770B\u6B63\u5728\u9001\u7684\u9910\u70B9",()=>k()),L(i.story==="idle"?"\u62FE\u5230\u4E00\u5F20\u6BD5\u4E1A\u7167\u3000\xB7\u3000\u5F00\u542F\u6545\u4E8B":"\u7B2C\u516D\u4E2A\u4EBA\u3000\xB7\u3000"+vs[i.story].goal,()=>Y(J),!0,"counterStory"),I("\u6211\u7684\u80CC\u5305",k,"\u53BB\u522B\u5BB6\u770B\u770B",B),w("\u83DC\u5355\u548C\u4EF7\u683C\u4E3A\u6E38\u620F\u8BBE\u5B9A\uFF0C\u4EC5\u4F7F\u7528\u6674\u65E5\u5E01\u3002")}function z(J,ne){let de=Iu(i,J,ne);if(de){if(E(),i.story==="done")return ue(de.reward);Y()}}function Y(J){let ne=i.story,de=vs[ne];if(C("\u7B2C\u516D\u4E2A\u4EBA","\u6821\u56ED\u6545\u4E8B\u3000/\u3000"+de.step+" / 4","story"),P("\u6545\u4E8B"),(ne==="idle"||ne==="done")&&T(),n("<p>"+(ne==="idle"&&J?.k==="shop"?"\u8001\u677F\u9012\u6765\u4E00\u5F20\u7167\u7247\u3002\u201C\u538B\u5728\u5C0F\u7968\u5E95\u4E0B\u7684\u3002\u4E0A\u9762\u5199\u7740\u516D\u4E2A\u4EBA\u7684\u6BD5\u4E1A\u7167\uFF0C\u4F60\u5E2E\u6211\u6570\u6570\uFF0C\u600E\u4E48\u53EA\u6709\u4E94\u4E2A\uFF1F\u201D":de.text)+"</p>"),ne==="idle"?J?.k==="shop"?L("\u6536\u597D\u7167\u7247\uFF0C\u53BB\u627E\u5931\u4E3B",()=>z("counter"),!0,"acceptStory"):L("\u53BB\u65E5\u65B0\u697C\u627E\u7167\u7247",B,!0):ne==="done"?(L("\u7FFB\u770B\u8FD9\u6B21\u7684\u7ED3\u5C40",()=>ue(null),!0),L("\u91CD\u8BFB\u6545\u4E8B\u3000\xB7\u3000\u4FDD\u7559\u6536\u85CF",()=>z("replay"))):(n('<div class="ledger"><b>\u4E0B\u4E00\u6B65</b><small>'+Ll[de.npc]+"</small></div>"),ne==="meal"&&!ys(i)?L("\u5230\u65E5\u65B0\u697C\u51C6\u5907\u4E00\u4EFD\u9910\u70B9",B,!0):L(de.goal,()=>{i.track="story",E(!1),d(de.npc)},!0,"storyGo"),ne==="shoot"&&L("\u5C31\u5728\u8FD9\u91CC\u6253\u5F00\u76F8\u673A",u),f()&&L("\u4F18\u5148\u8FFD\u8E2A\u6545\u4E8B",()=>{i.track="story",E(!1),r()})),i.unlocked){n('<div class="ledger"><b>\u660E\u4FE1\u7247\u843D\u6B3E</b><small>\u62CD\u7167\u65F6\u81EA\u52A8\u5370\u4E0A</small></div>');let ae=n('<div class="lifeTabs"></div>');for(let[ge,We]of["\u539F\u7248",...go.map(Pe=>Pe.title)].entries())(!ge||i.unlocked&1<<ge-1)&&s(We,()=>{i.frame=ge,E(!1),Y(J)},!1,ae).setAttribute("aria-pressed",String(ge===i.frame))}w("\u4E24\u4E2A\u7ED3\u5C40\u5404\u6709\u4E00\u6B3E\u7EAA\u5FF5\u843D\u6B3E\uFF0C\u9996\u6B21\u8FBE\u6210\u5404\u5F97 15 \u5E01\u3002\u6CA1\u6709\u5012\u8BA1\u65F6\uFF0C\u968F\u65F6\u53EF\u4EE5\u5148\u53BB\u901B\u901B\u3002")}function ue(J){let ne=go[i.ending-1];C(ne.title,"\u7B2C\u516D\u4E2A\u4EBA\u3000/\u3000\u7ED3\u5C40 "+i.ending,"story"),T(),n("<p>"+ne.note+"</p>"),J!==null&&n('<p class="successMsg">'+(J?"\u65B0\u7ED3\u5C40\u3000+"+J+" \u5E01\u3000\xB7\u3000":"")+"\u5DF2\u542F\u7528\u300C"+ne.title+"\u300D\u843D\u6B3E</p>"),L("\u62CD\u4E00\u5F20\u7EAA\u5FF5\u660E\u4FE1\u7247",u,!0),L("\u67E5\u770B\u6545\u4E8B\u4E0E\u6536\u85CF",()=>Y()),L("\u7EE7\u7EED\u6563\u6B65",r)}function Me(J){let ne=e.indexOf(J);ne<0||(ns(i)?.npc===ne&&L("\u9001\u5230\u5566\u3000\xB7\u3000\u4EA4\u4ED8"+ti[ns(i).item][0],()=>{let de=vm(i,ne);de&&(E(),C("\u6536\u5230 "+de+" \u6674\u65E5\u5E01",J.name+"\u3000/\u3000\u987A\u8DEF\u5E26\u996D"),n("<p>"+zy[ne]+"</p>"),L("\u7EE7\u7EED\u6563\u6B65",r,!0),L("\u518D\u63A5\u4E00\u5355",B),m()&&L("\u7EE7\u7EED\u6821\u56ED\u6545\u4E8B",()=>Y()))},!0,"deliverMeal"),vs[i.story].npc===ne&&(i.story==="fountain"?L("\u62FF\u51FA\u7167\u7247\uFF0C\u95EE\u95EE\u7B2C\u516D\u4E2A\u4EBA",()=>{t("life","\u6797\u590F\u3000/\u3000\u6444\u5F71\u793E","\u5FEB\u95E8\u662F\u8C01\u6309\u7684\uFF1F","\u201C\u6211\u5440\uFF01\u62CD\u5B8C\u8FD9\u5F20\uFF0C\u4E09\u811A\u67B6\u521A\u597D\u5230\u8D27\u3002\u660E\u5929\u5927\u5BB6\u5C31\u5404\u5954\u4E1C\u897F\u4E86\uFF0C\u7F3A\u7684\u8FD9\u4E2A\u4F4D\u7F6E\uFF0C\u4F60\u8BF4\u600E\u4E48\u8865\uFF1F\u201D","talk"),L("\u6362\u6211\u6765\u62CD\uFF0C\u4F60\u7AD9\u5230\u55B7\u6CC9\u524D\u3002",()=>z("pose"),!0,"choosePose"),L("\u7559\u4E00\u9875\u7A7A\u767D\uFF0C\u5199\u5199\u955C\u5934\u5916\u7684\u4F60\u3002",()=>z("note"),!1,"chooseNote")},!0,"askPhoto"):i.story==="shoot"?L("\u6797\u590F\uFF0C\u770B\u955C\u5934\uFF01",u,!0):i.story==="lake"?L("\u4EA4\u7ED9\u5C0F\u6EE1\uFF0C\u8865\u9F50\u6BD5\u4E1A\u76F8\u518C",()=>z("album"),!0,"handPhoto"):i.story==="meal"?L("\u8BF7\u9648\u5C7F\u5728\u7EB8\u888B\u4E0A\u7559\u4E2A\u8A00",()=>{C("\u4E00\u8D77\u5403\u70B9\u4EC0\u4E48\uFF1F","\u9648\u5C7F\u3000/\u3000\u8BFB\u4E66\u4F1A"),n("<p>\u201C\u4F60\u5E26\u4E86\u5403\u7684\uFF1F\u884C\uFF0C\u7B14\u6211\u6709\u3002\u8BA9\u6211\u60F3\u60F3\uFF0C\u6797\u590F\u6BCF\u6B21\u62CD\u7167\u90FD\u4F1A\u8BF4\u54EA\u53E5\u8BDD\u6765\u7740\u2026\u2026\u201D</p>"),i.bag.forEach((de,ae)=>{de&&(L("\u9001\u51FA\u4E00\u4EFD"+ti[ae][0],()=>z("share",ae),!0).dataset.share=ae)}),ys(i)||L("\u53BB\u65E5\u65B0\u697C\u4E70\u4E00\u4EFD\u9910\u70B9",B,!0)},!0,"shareMeal"):i.story==="letter"&&L("\u628A\u7EB8\u888B\u9012\u7ED9\u6797\u590F",()=>z("read"),!0,"giveLetter")))}function Q(J,ne){i.story==="shoot"&&(J?(S=ne,Iu(i,"portrait"),E(),L("\u5DF2\u62CD\u5230\u6797\u590F\u3000\xB7\u3000\u53BB\u664F\u6E56\u627E\u5C0F\u6EE1",()=>d(3),!0,"toLake")):L("\u6797\u590F\u8FD8\u6CA1\u5165\u955C\u3000\xB7\u3000\u56DE\u5230\u5979\u9762\u524D",()=>d(0)))}return{shop:X,bag:k,directory:B,story:Y,refresh:b,hud:y,active:m,trackingJob:f,talkOptions:Me,photoResult:Q,waypoint:M}}function Rm(){let i,e,t,n,s,r=-100,a=-1,o=!1;function c(){i=new AudioContext,e=i.createGain(),e.gain.value=.32,e.connect(i.destination),t=i.createBuffer(1,3*i.sampleRate,i.sampleRate);let u=t.getChannelData(0);for(let x=0;x<u.length;x++)u[x]=2*Math.random()-1;function p(x,S){let m=i.createBufferSource(),f=i.createBiquadFilter(),g=i.createGain();return m.buffer=t,m.loop=!0,f.type="lowpass",f.frequency.value=x,g.gain.value=S,m.connect(f).connect(g).connect(e),m.start(),g}n=p(520,.08),s=p(4800,.02)}function l(u,p=0,x=.22,S=.53,m=u){if(!o)return;let f=i.createOscillator(),g=i.createGain(),v=i.currentTime+p;f.type="sine",f.frequency.setValueAtTime(u,v),f.frequency.exponentialRampToValueAtTime(m,v+S),g.gain.setValueAtTime(1e-4,v),g.gain.exponentialRampToValueAtTime(x,v+.016),g.gain.exponentialRampToValueAtTime(1e-4,v+S),f.connect(g).connect(e),f.start(v),f.stop(v+S+.01)}function h(u){if(!u){o=!1,i&&i.suspend();return}i||c(),e.gain.setTargetAtTime(.46*u/100,i.currentTime,.025),o||(o=!0,i.resume())}function d(u,p,x){if(o&&(n.gain.value=.064+.012*Math.sin(u*.45),s.gain.value=.15*Math.max(0,1-p/35)**2,u-a>11&&(a=u+Math.random()*3,l(2050,0,.044,.15,3100),l(2550,.16,.03,.18,1840),l(2450,.41,.027,.13,3020)),x>.1&&u-r>(x>3.6?.265:.415))){r=u;let S=i.createBufferSource(),m=i.createBiquadFilter(),f=i.createGain();S.buffer=t,m.type="lowpass",m.frequency.value=520+180*Math.random(),f.gain.value=.46,f.gain.exponentialRampToValueAtTime(.001,i.currentTime+.16),S.connect(m).connect(f).connect(e),S.start(0,Math.random()*2,.17),l(126,0,.11,.11,50)}}return{update:d,volume:h,chime(){l(523),l(659,.085),l(784,.175)}}}var Ae=i=>document.getElementById(i),{sin:kn,cos:Xn,hypot:qt,PI:ws,atan2:Ci}=Math,ir=(i,e)=>qt(i.x-e.x,i.y-e.y),Hy={bag:'<path d="M5 8h14l2 13H3zM9 10V6a3 3 0 1 1 6 0v4"/>',shop:'<path d="M4 10v10h16V10M3 7l2-4h14l2 4v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V7zm6 13v-5h6v5M3 7h18"/>',horizon:'<path d="M2 15h20M5 18h14M9 21h6M12 2v2M4 6l2 2M20 6l-2 2M6 15a6 6 0 1 1 12 0"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',lock:'<circle cx="12" cy="12" r="7"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/>',book:'<path d="M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm13 14H6a2 2 0 0 0-2 2M9 3v8l3-2 3 2V3"/>',camera:'<path d="M3 6h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',map:'<path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zm7-3v17m6-14v17"/>',settings:'<path d="M3 6h3m5 0h10M3 12h10m5 0h3M3 18h3m5 0h10"/><circle cx="8.5" cy="6" r="2.4"/><circle cx="15.5" cy="12" r="2.4"/><circle cx="8.5" cy="18" r="2.4"/>',flag:'<path d="M5 22V3c6-4 8 4 15 0v11c-7 4-9-4-15 0"/>',x:'<path d="M5 5l14 14M5 19 19 5"/>',next:'<path d="M9 6l6 6-6 6"/>',talk:'<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-6 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M7 11h.3m4.5 0h.3m4.5 0h.3" stroke-width="2.8"/>',bench:'<path d="M4 5h16v6H4zM2 14h20v3H2zM6 11v3m12-3v3M5 17v4m14-4v4"/>',bin:'<path d="M5 7h14l-1 14H6zM3 4h18m-12 0V2h6v2m-5 7v6m4-6v6"/>'};function sa(i){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+Hy[i]+"</svg>"}var Wy=[["\u6797\u590F","\u6444\u5F71\u793E",626.55,182.45,.135,7,"\u6211\u5728\u4E94\u6708\u82B1\u8E72\u4E86\u534A\u5C0F\u65F6\uFF0C\u60F3\u62CD\u55B7\u6CC9\u91CC\u7684\u5F69\u8679\u3002\u521A\u624D\u98CE\u4E00\u8F6C\uFF0C\u62CD\u6210\u6C34\u4E0B\u6444\u5F71\u4E86\u3002","\u7ED9\u6211\u63A8\u8350\u4E2A\u62CD\u7167\u5730\u70B9","\u4ECE\u5E7F\u573A\u5F80\u4E1C\u8D70\u5230\u664F\u6E56\uFF0C\u5728\u6808\u9053\u8FB9\u671D\u897F\u770B\u3002\u60F3\u8BD5\u8BD5\u7684\u8BDD\uFF0C\u6253\u5F00\u5730\u56FE\u5C31\u80FD\u8FC7\u53BB\u3002","\u4F60\u5728\u7B49\u4EC0\u4E48\uFF1F","\u7B49\u98CE\u5F80\u90A3\u8FB9\u5439\u3002\u4F60\u5148\u5750\u957F\u6905\u4E0A\uFF0C\u6211\u8FD9\u8FB9\u62E7\u4E00\u4E0B\u8896\u5B50\u3002"],["\u9648\u5C7F","\u8BFB\u4E66\u4F1A",556.16,105.1,.158,0,"\u5BA4\u53CB\u95EE\u6211\u5728\u54EA\u513F\u590D\u4E60\uFF0C\u4E2D\u5FC3\u8FD8\u662F\u9F0E\u65B0\uFF1F\u6211\u6CA1\u597D\u610F\u601D\u8BF4\u65E5\u65B0\u3002","\u5728\u65E5\u65B0\u590D\u4E60\u4EC0\u4E48\uFF1F","\u4E8C\u697C\u7684\u83DC\u5355\u3002\u95ED\u5377\u80FD\u80CC\u51FA\u4E00\u5927\u534A\uFF0C\u4E00\u5230\u996D\u70B9\uFF0C\u5168\u662F\u591A\u9009\u9898\u3002","\u9644\u8FD1\u54EA\u91CC\u5B89\u9759\uFF1F","\u6CBF\u7740\u6797\u836B\u9053\u5F80\u897F\u8D70\uFF0C\u6811\u4E0B\u7684\u6728\u6905\u5F88\u8212\u670D\u3002\u5750\u4E00\u4F1A\u513F\u5C31\u80FD\u542C\u89C1\u98CE\u58F0\u3002"],["\u9646\u9065","\u9A91\u884C\u961F",526,175.18,.135,4,"\u6211\u52A0\u5165\u9A91\u884C\u961F\u4EE5\u540E\uFF0C\u7ECF\u5E38\u6709\u4EBA\u95EE\u6211\uFF0C\u65C1\u8FB9\u8FD9\u4E00\u6392\u8F66\u5230\u5E95\u600E\u4E48\u9A91\u3002","\u6240\u4EE5\u8FD9\u8F66\u600E\u4E48\u9A91\uFF1F","\u8FD9\u6279\u8F66\u53EA\u5171\u4EAB\u89C2\u8D4F\u6743\u3002\u771F\u8D76\u65F6\u95F4\u5C31\u70B9\u5730\u56FE\u4F20\u9001\uFF0C\u6211\u8BD5\u8FC7\uFF0C\u6BD4\u8E6C\u8F66\u5FEB\u3002","\u5E2E\u6211\u627E\u4E2A\u5783\u573E\u6876","\u770B\u6B65\u9053\u4E24\u65C1\uFF0C\u6905\u5B50\u8FB9\u4E0A\u6709\u4E24\u683C\u5206\u7C7B\u7BB1\u3002\u7A7A\u996E\u6599\u74F6\u53EF\u4EE5\u6295\u5230\u53EF\u56DE\u6536\u7269\u90A3\u4E00\u683C\u3002"],["\u5C0F\u6EE1","\u89C2\u9E1F\u5C0F\u7EC4",872,250.18,.25,1,"\u6211\u6765\u664F\u6E56\u8E72\u5929\u9E45\u3002\u81EA\u4ECE\u4E0A\u4E86\u6821\u5FBD\uFF0C\u5B83\u7684\u6863\u671F\u5C31\u5F88\u96BE\u7EA6\u4E86\u3002","\u6709\u4EC0\u4E48\u89C2\u5BDF\u8BC0\u7A8D\uFF1F","\u5148\u770B\u6C34\u9762\u7684\u5012\u5F71\u3002\u6D9F\u6F2A\u5F80\u54EA\u91CC\u6563\u5F00\uFF0C\u9E1F\u5927\u6982\u5C31\u4ECE\u54EA\u513F\u98DE\u8D70\u4E86\u3002","\u4E0A\u56DE\u89C1\u5230\u5B83\u4E86\u5417\uFF1F","\u89C1\u5230\u4E86\u3002\u6211\u95EE\u5B83\u4ECE\u664F\u6E56\u600E\u4E48\u53BB\u6E05\u6E56\uFF0C\u5B83\u7ED9\u6211\u6307\u4E86\u6761\u6C34\u8DEF\u3002"],["\u65B9\u6674","\u6821\u56ED\u5FD7\u613F\u8005",645.5,240.5,.135,3,"\u521A\u624D\u6709\u4EBA\u5728\u5510\u6556\u5E86\u697C\u524D\u95EE\u6211\uFF0C\u53BB\u5409\u5927\u600E\u4E48\u8D70\u3002\u6211\u95EE\u4ED6\u53BB\u54EA\u4E2A\u6821\u533A\u3002","\u4ED6\u8BF4\u54EA\u4E2A\uFF1F","\u4ED6\u8BF4\uFF0C\u5C31\u957F\u6625\u90A3\u4E2A\u3002\u54B1\u4FE9\u5BF9\u7740\u5730\u56FE\u7AD9\u4E86\u4E94\u5206\u949F\uFF0C\u6700\u540E\u51B3\u5B9A\u5148\u53BB\u5403\u996D\u3002","\u600E\u4E48\u7ED9\u6821\u56ED\u62CD\u5F20\u7167\uFF1F","\u6309\u76F8\u673A\u6309\u94AE\uFF0C\u62CD\u5F20\u4F60\u559C\u6B22\u7684\u98CE\u666F\u3002\u9009\u4FDD\u5B58\uFF0C\u5C31\u80FD\u5E26\u8D70\u4E00\u5F20\u6821\u56ED\u660E\u4FE1\u7247\u3002"]],Nl=Wy.map(([i,e,t,n,s,r,...a],o)=>({x:t,y:n,z:s,style:r,a:ws,id:"npc"+o,k:"talk",name:i,role:e,lines:a})),Lu=Nl,Cm=[["\u559D\u7A7A\u7684\u5851\u6599\u6C34\u74F6",0,"\u7A7A\u5851\u6599\u74F6\u53EF\u4EE5\u56DE\u6536\u518D\u5229\u7528\u3002"],["\u7528\u8FC7\u7684\u7EB8\u5DFE",1,"\u7528\u8FC7\u7684\u7EB8\u5DFE\u4E0D\u9002\u5408\u4F5C\u4E3A\u5E9F\u7EB8\u56DE\u6536\u3002"],["\u6E05\u7A7A\u7684\u6613\u62C9\u7F50",0,"\u94DD\u7F50\u53EF\u4EE5\u56DE\u6536\u518D\u52A0\u5DE5\u3002"],["\u5199\u5B8C\u7684\u65E7\u7B14\u8BB0\u7EB8",0,"\u5E72\u51C0\u7684\u7EB8\u5F20\u53EF\u4EE5\u56DE\u6536\u3002"],["\u6CBE\u4E86\u6CB9\u7684\u5305\u88C5\u7EB8",1,"\u88AB\u6CB9\u6C61\u6D78\u900F\u7684\u7EB8\u5F20\u5E94\u6295\u5165\u5176\u4ED6\u5783\u573E\u3002"]],Pm=["\u8BA4\u8BC6\u4E00\u4F4D\u65B0\u670B\u53CB","\u5728\u957F\u6905\u4E0A\u6B47\u4E00\u4F1A","\u5B8C\u6210\u4E00\u6B21\u5206\u7C7B\u6295\u653E","\u62CD\u4E00\u5F20\u6821\u56ED\u660E\u4FE1\u7247"],Du=["\u521D\u89C1","\u5C0F\u61A9","\u62FE\u5149","\u7559\u5F71"],Im="jlu.sunny.log.v1";function Lm(){try{return JSON.parse(localStorage.getItem(Im))||{}}catch{return{}}}var fi={qianwei:"\u524D\u536B\u5357\u533A",chaoyang:"\u671D\u9633\u6821\u533A"};function Dm(i){let e=i.get("campus");return e==="chaoyang"||!e&&i.has("floor")?"chaoyang":e==="qianwei"||i.has("view")?"qianwei":Lm().spawnCampus==="chaoyang"?"chaoyang":"qianwei"}function Nm(i,e){let t=[["\u5B8B\u6CBB\u5E73\u4F53\u80B2\u9986",-500.22,-306.62,-543.22,-303.25,.174],["\u5317\u82D1",-414,345,-430,450,.086],["\u524D\u536B\u4F53\u80B2\u9986",78.12,-58.93,92.34,-92.08,.149]];for(let n of t){let s=null;for(let r=0;!s&&r<44;r+=.5)for(let a=0;a<32;a++){let o=n[1]+r*Xn(a*.19635),c=n[2]+r*kn(a*.19635);if(e.isFree(o,c,.49)&&e.ground(o,c)>.06){s=[o,c];break}}s&&(n[1]=s[0],n[2]=s[1]),i.push(n)}i.push(Ps)}function Fm({ren:i,cam:e,light:t,world:n,quality:s,high:r,getWorld:a,activate:o,overrideQuality:c}){let l=i.domElement,h=new Set,d=Rm(),u=Object.assign({checks:[!1,!1,!1,!1],met:[],visited:[],cyVisited:[],cyLevels:[],bins:0,day:1,ink:!0},Lm()),p=matchMedia("(prefers-reduced-motion: reduce)").matches,x=u.preferences=Tu(u.preferences,p);!c&&typeof u.high=="boolean"&&(r=u.high),(!Number.isInteger(u.day)||!ta[u.day])&&(u.day=1);let S,m,f,g,v,_,M,T,b,y,E,w={x:Ps[1],y:Ps[2],yaw:0,pitch:0,active:null,target:null,seat:null,ink:u.ink,bikeLimit:Au(x),toast:K,start:Be,jump:rs,update:Ro},C=new Map,P=new H,L=u.life=mm(u.life),I=Em({l:L,people:Lu,panel:he,html:$,button:N,close:ee,status:fe,persist:R,toast:K,chime:d.chime,goShop:ar,goNpc:Eo,startPhoto:()=>{ee(),ct(!0)},inSouth:()=>!E}),B=0,O=!1,k=null;function Z(F){o(F),n=F,{data:S,places:m,people:f,collision:g,views:v,prepare:_,hosts:M}=n,n.level||(g=n.parking(w.bikeLimit)),E=n.id==="chaoyang",T=n.level?lm(n):n.atlas??=um(m,S,M,v),b=n.level?[]:[...M,...m.places,...E?[]:es],y=E?u.cyVisited:u.visited,w.views=v,w.target=null,Pe=-10;for(let j of C.values())j.remove();C.clear(),Ae("campusName").textContent=fi[n.id]+"\u3000\u5207\u6362 \u21C4",Ae("directory").hidden=!E,Ae("exitFloor").hidden=!n.level,Ae("mapButton").title=n.level?"\u697C\u5C42\u5BFC\u89C8 M":"\u6821\u56ED\u5730\u56FE M",Ae("mapButton").setAttribute("aria-label",Ae("mapButton").title),Ae("map").title=Ae("mapButton").title,fe()}let X=u.day,z="",Y=!1,ue=cr,Me=.135,Q=0,J=0,ne=0,de=0,ae=0,ge=null,We=null,Pe=0,Le="",Oe=0,De=!1,xt,Ve=null,Qe=!1,ot=0,qe=0,dt=0,tt=F=>Number.isInteger(F)&&F>=0&&F<v.length,_t=()=>u.spawnCampus==="chaoyang"?"chaoyang":"qianwei",nt=()=>E?tt(u.cySpawn)?u.cySpawn:0:tt(u.spawn)?u.spawn:cr,W=()=>n.id===_t()?v[nt()][0]:fi[_t()],Ut=()=>Mn(_t(),null,()=>nt());function pt(){if(n.level)return n.blocks.find(j=>j.id===n.level.building);let F=j=>qt(j.door[0]-w.x,j.door[1]-w.y);return qt(w.x-v[0][1],w.y-v[0][2])<36?n.blocks[0]:n.blocks.reduce((j,le)=>F(le)<F(j)?le:j)}function vt(F){let j=em(F);n.level?.building===F.id&&(j.yaw+=ws,j.pitch=-.045),Mn("chaoyang",null,()=>j,F.name+" \xB7 \u697C\u524D")}function we(F,j=-1){Mn("chaoyang",F.id,()=>Su(n,j),F.title)}function mt(F=pt()){hm({world:n,game:w,block:F,html:$,button:N,panel:he,enter:we,visitDoor:vt})}function ke(){he("campuses","\u5409\u6797\u5927\u5B66\u3000 /\u3000 \u6821\u56ED\u6F2B\u6E38","\u5207\u6362\u6821\u533A","\u201C\u6211\u5230\u5409\u5927\u95E8\u53E3\u4E86\u3002\u201D\u3000\u201C\u884C\uFF0C\u54B1\u4FE9\u5148\u5BF9\u4E00\u4E0B\u6821\u533A\u3002\u201D");for(let[F,j]of Object.entries(fi)){let le=n.id===F,ve=F==="chaoyang"?"\u5730\u8D28\u5BAB\u4E3B\u533A \xB7 \u697C\u5C42\u6F2B\u6E38":"\u65E5\u65B0\u697C \xB7 \u4E94\u6708\u82B1\u5E7F\u573A \xB7 \u664F\u6E56";N("<div>"+j+(le?"\u3000\xB7\u3000\u5F53\u524D":"")+"<small>"+ve+"</small></div>",()=>le?ee():Mn(F,null,()=>nt()),le).classList.add("campusCard")}E&&N("\u6253\u5F00\u697C\u5C42\u5BFC\u89C8",()=>mt()),$('<small class="hint">\u5207\u6362\u6821\u533A\u4E0D\u4F1A\u66F4\u6539\u51FA\u751F\u70B9\u3002\u6309 R \u53EF\u56DE\u5230'+W()+"\u3002</small>")}function Ke(F){let j=$('<div class="campusTabs" role="group" aria-label="\u6821\u533A"></div>');for(let[le,ve]of Object.entries(fi)){let A=N(ve,()=>{le!==n.id&&!Qe&&F(le)},!1,j);A.dataset.campus=le,A.setAttribute("aria-pressed",String(le===n.id))}return j}let D=null;function R(){try{return localStorage.setItem(Im,JSON.stringify(u)),!0}catch{return!1}}function K(F){Ae("toast").hidden=!1,Ae("toast").textContent=F,clearTimeout(xt),xt=setTimeout(()=>Ae("toast").hidden=!0,2600)}function fe(){let F=I.hud();if(k=!E&&F?I.waypoint():null,Ae("course").hidden=!k,E){Ae("total").textContent=n.level?n.level.title:"\u671D\u9633\u6821\u533A\u3000\xB7\u3000\u5730\u8D28\u5BAB\u4E3B\u533A",Ae("todo").textContent=n.level?"\u6362\u697C\u5C42\u6216\u623F\u95F4":"\u63A2\u7D22\u624B\u8BB0\u3000"+u.cyLevels.length+" / "+n.levels.length+" \u5C42",Ae("book").classList.remove("dot");return}let j=u.checks.filter(Boolean).length,le=u.checks.indexOf(!1);Ae("total").textContent="\u6674\u65E5\u624B\u8BB0\u3000"+j+" / 4",Ae("todo").textContent=le<0?"\u6536\u96C6\u4E94\u4F4D\u540C\u5B66\u7684\u6545\u4E8B":Pm[le],le<0&&M.every(ve=>u.met.includes(ve.id))&&(Ae("todo").textContent="\u624B\u8BB0\u5DF2\u96C6\u9F50 \xB7 \u81EA\u7531\u6F2B\u6E38"),F&&(Ae("total").textContent=F[0],Ae("todo").textContent=F[1]),Ae("book").classList.toggle("dot",j<4)}function re(F){u.checks[F]||(u.checks[F]=!0,L.coins+=3,d.chime(),K("\u83B7\u5F97\u300C"+Du[F]+"\u300D\u5370\u7AE0\u3000+3 \u6674\u65E5\u5E01"),fe()),R()}function be(F){X=F,u.day=F,t.time(X),Ae("time").textContent=ta[F],R()}function xe(){h.clear(),de=ae=0,ge=null,We=null,Ae("stick").firstElementChild.style.transform="none"}function ee(){w.active&&(w.yaw=qe,w.pitch=dt),D=null,Ae("close").hidden=!1,z="",w.active=null,Ve=null,Ae("shade").hidden=!0,document.body.classList.remove("modal"),Ae("content").innerHTML="",xe()}function ie(){Qe||(z==="spawn"?D?.():ee())}function he(F,j,le,ve="",A=""){document.pointerLockElement&&document.exitPointerLock(),xe(),z=F,Ae("shade").hidden=!1,Ae("shade").classList.toggle("talking",A==="talk"),document.body.classList.add("modal"),Ae("sheet").className=A,Ae("content").innerHTML="<small>"+j+'</small><h2 id="heading">'+le+"</h2>"+(ve?"<p>"+ve+"</p>":""),Ae("sheet").scrollTop=0}function N(F,j,le=!1,ve=Ae("content")){let A=document.createElement("button");return A.innerHTML=F+(ve===Ae("content")?sa("next"):""),A.onclick=j,le&&A.classList.add("hot"),ve.append(A),A}function $(F){return Ae("content").insertAdjacentHTML("beforeend",F),Ae("content").lastElementChild}function te(F,j=0){w.active||(qe=w.yaw,dt=w.pitch),w.active=F.id,Ve=F,he("talk",F.role+"\u3000\xB7\u3000"+(F.landmark||v[M.indexOf(F)][0]),F.name,F.lines[j],"talk"),u.met.includes(F.id)||u.met.push(F.id),re(0),fe(),E||I.talkOptions(F);for(let le of[1,3])le+1!==j&&N(F.lines[le],()=>te(F,le+1),j===0&&le===1);N("\u56DE\u5934\u89C1",()=>{w.yaw=qe,w.pitch=dt,ee()})}function Se(F=""){let[j,le,ve]=Cm[u.bins%Cm.length];he("bin","\u6821\u56ED\u5206\u7C7B\u7BB1\u3000 /\u3000 \u5DF2\u6295\u653E "+u.bins+" \u4EF6",j,F||"\u8FD9\u4EF6\u7269\u54C1\u8BE5\u6295\u54EA\u4E00\u683C\uFF1F\u653E\u5FC3\uFF0C\u7B54\u9519\u53EF\u4EE5\u91CD\u6765\uFF0C\u5206\u7C7B\u7BB1\u4E0D\u8BB0\u5E73\u65F6\u5206\u3002"),["\u53EF\u56DE\u6536\u7269","\u5176\u4ED6\u5783\u573E"].forEach((A,U)=>N(A,()=>{if(U!==le)return Se("\u8FD9\u9898\u53EF\u4EE5\u5F53\u573A\u8865\u8003\u3002"+ve);u.bins++,re(2),d.chime(),he("bin","\u5206\u7C7B\u6B63\u786E\u3000 /\u3000 \u5DF2\u6295\u653E "+u.bins+" \u4EF6","\u5DF2\u653E\u5165"+A,ve),N("\u7EE7\u7EED\u6563\u6B65",ee,!0),N("\u518D\u5206\u4E00\u4EF6",()=>Se())},U===0))}function ce(){if(!w.seat)return;let F=w.seat;w.x=F.ox,w.y=F.oy,w.yaw=F.oa,w.pitch=F.op,w.seat=null,w.target=null,Ve=null,Ae("seatbar").hidden=!0,xe()}function ye(F){if(z||Y||Qe)return;if(w.seat)return ce();if(!F)return;if(F.k==="shop")return Ao(F);if(F.k==="door")return we(n.levels.find(ve=>ve.building===F.block.id&&ve.num===1)||n.levels.find(ve=>ve.building===F.block.id));if(F.k==="stairs")return mt();if(F.name)return te(F);if(F.k==="bin")return Se();let j=Xn(F.a),le=kn(F.a);w.seat={angle:F.a,level:F.z,ox:w.x,oy:w.y,oa:w.yaw,op:w.pitch},w.x=F.x-.01*j-le*F.offset,w.y=F.y-.01*le+j*F.offset,w.yaw=ot=F.a,w.pitch=-.043,Me=F.z,xe(),Ae("seatbar").hidden=!1,u.checks[1]&&K("\u53CC\u817F\u4E0B\u8BFE\u4E86\uFF0C\u5750\u4F1A\u513F\u3002"),re(1)}function Be(F,j){if(Z(n),n.level)return rs(Su(n,j.has("room")?Number(j.get("room")):-1)),-1;let le=tt(F)?F:nt(),ve=j.get("shop"),A=!E&&F===cr&&(/^[0-8]$/.test(ve)?es[+ve].landing:Bp(j.get("shops"),innerWidth/innerHeight,g));return A?rs(A):tt(F)||j.has("campus")||j.has("floor")||tt(E?u.cySpawn:u.spawn)?rs(le):je(!0),le}function je(F=!1,j=null){if(!j){let{x:V,y:oe,yaw:me,pitch:_e,seat:se}=w;if(j={id:n.id,floor:n.level?.id,pose:{x:V,y:oe,yaw:me,pitch:_e,seat:se},previous:z},ce(),n.level)return Mn(n.id,null,null,fi[n.id],()=>je(F,j))}he("spawn","\u6674\u65E5\u624B\u8BB0\u3000 /\u3000 \u5409\u6797\u5927\u5B66",F?"\u4ECA\u5929\u4ECE\u54EA\u513F\u51FA\u53D1\uFF1F":"\u66F4\u6539\u51FA\u751F\u70B9","","spawn"),Ae("close").hidden=F,F||(D=()=>{function V(){ee();let{x:oe,y:me,seat:_e}=j.pose;Object.assign(w,j.pose),Me=_e?_e.level:g.ground(oe,me),Q=_e?1:0,Ae("seatbar").hidden=!_e,Pe=-10,t.refresh(),j.previous==="map"?pe():j.previous==="settings"&&Te()}j.id===n.id&&!j.floor?V():Mn(j.id,j.floor,null,fi[j.id],V)}),Ke(V=>Mn(V,null,null,fi[V],()=>je(F,j)));let le=$('<div id="spawnOptions" role="group" aria-label="\u51FA\u751F\u70B9\u9884\u89C8"></div>'),ve=nt(),A=v.map(([V],oe)=>N('<span aria-hidden="true">'+(oe+1)+"</span>"+V,()=>G(oe),!1,le)),U=$('<p id="spawnAside"></p>'),q=N("",async()=>{if(Qe)return;u.spawnCampus=n.id,E?u.cySpawn=ve:u.spawn=ve;let V=R();await ss(ve),V||K("\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u51FA\u751F\u70B9\uFF0C\u672C\u6B21\u6F2B\u6E38\u4ECD\u53EF\u4F7F\u7528\u3002")},!0);q.id="spawnConfirm",$('<small class="hint">\u51FA\u751F\u70B9\u4FDD\u5B58\u5728\u672C\u673A\u3002\u518D\u6B21\u8FDB\u5165\u6216\u6309 R \u65F6\u56DE\u5230\u8FD9\u91CC\u3002</small>');function G(V){ve=V,A.forEach((oe,me)=>oe.setAttribute("aria-pressed",String(me===V))),U.textContent=tm(v[V][0]),q.innerHTML="\u4ECE"+v[V][0]+"\u51FA\u53D1"+sa("next"),ua(V)}G(ve),Ae("heading").tabIndex=-1,Ae("heading").focus({preventScroll:!0})}function pe(){if(n.level)return mt();he("map",fi[n.id]+"\u3000 /\u3000 \u53CC\u817F\u653E\u5047\uFF0C\u81EA\u7531\u4F20\u9001","\u6821\u56ED\u5730\u56FE","","wide");let F=Ke(q=>Mn(q,null,()=>nt()));E?N("\u697C\u5C42\u5BFC\u89C8 \u2197",()=>mt(),!1,F):N("\u65E5\u65B0\u697C\u901B\u5E97",I.directory,!1,F);let j=$('<div class="zoomBar"><button aria-label="\u7F29\u5C0F\u5730\u56FE">\u2212</button><button aria-label="\u91CD\u7F6E\u5730\u56FE">1\xD7</button><button aria-label="\u653E\u5927\u5730\u56FE">\uFF0B</button></div>'),le=$('<div class="mapTools"><div id="mapHint" role="status">\u70B9\u9009\u4F4D\u7F6E\u4F20\u9001\uFF0C\u653E\u5927\u540E\u53EF\u62D6\u52A8\u5730\u56FE\u3002</div></div>'),ve=Ae("mapHint");N(sa("flag")+" \u66F4\u6539\u51FA\u751F\u70B9",()=>je(),!1,le).id="spawnChange";let A=$('<canvas id="atlas" aria-label="\u70B9\u51FB\u5730\u56FE\u9009\u62E9\u4F20\u9001\u4F4D\u7F6E" width="1680" height="1096"></canvas>');T.big(A,w.x,w.y,w.yaw,ss,pi,j,ve);let U=$('<div class="list" id="shortcuts"></div>');v.forEach(([q,G,V],oe)=>N(oe+1+"\u3000"+q,()=>ss(oe),qt(G-w.x,V-w.y)<13,U)),$('<small class="hint">\u70B9\u5230\u969C\u788D\u7269\u65F6\u4F1A\u5728\u9644\u8FD1\u843D\u811A\u3002\u6570\u5B57 1\u2013'+v.length+" \u4E5F\u53EF\u5FEB\u901F\u524D\u5F80\u5730\u6807\u3002</small>")}function ze(){if(E){let j=new Set(n.levels.filter(le=>u.cyLevels.includes(le.id)).map(le=>le.building));he("book","\u671D\u9633\u6821\u533A\u3000 /\u3000 \u5730\u8D28\u5BAB\u4E3B\u533A","\u6674\u65E5\u624B\u8BB0","\u5DF2\u8D70\u8BBF "+j.size+" / "+n.blocks.length+" \u680B\u697C\uFF0C\u63A2\u7D22 "+u.cyLevels.length+" / "+n.levels.length+" \u5C42\u3002"),N("\u80CC\u5305\u4E0E\u6821\u56ED\u6545\u4E8B",()=>I.bag());for(let le of n.blocks.filter(ve=>j.has(ve.id))){let ve=n.levels.filter(A=>A.building===le.id&&u.cyLevels.includes(A.id)).map(A=>A.label);N(le.name+"\u3000"+ve.join(" \xB7 "),()=>mt(le))}N("\u6253\u5F00\u697C\u5C42\u5BFC\u89C8",()=>mt(),!0),N("\u5207\u6362\u6821\u533A",ke);return}he("book","\u6563\u6B65\u8BB0\u5F55\u3000 /\u3000 \u81EA\u52A8\u4FDD\u5B58\u4E8E\u672C\u673A","\u6674\u65E5\u624B\u8BB0",u.checks.every(Boolean)?"\u56DB\u679A\u5370\u7AE0\u90FD\u9F50\u4E86\u3002\u606D\u559C\uFF0C\u4F60\u5728\u5409\u5927\u4FEE\u5B8C\u4E86\u300A\u6563\u6B65\u300B\u8FD9\u95E8\u8BFE\u3002":"\u4ECA\u5929\u5C31\u56DB\u4EF6\u5C0F\u4E8B\uFF0C\u4EFB\u9009\u987A\u5E8F\u3002\u4E0D\u70B9\u540D\uFF0C\u4E0D\u8BA1\u7EE9\u70B9\u3002");let F=$('<div class="lifeTabs"></div>');N("\u80CC\u5305 \xB7 "+L.coins+" \u5E01",()=>I.bag(),!1,F),N("\u6821\u56ED\u6545\u4E8B",()=>I.story(),!1,F),N("\u65E5\u65B0\u901B\u5E97",I.directory,!1,F),$('<div class="list" style="justify-content:space-around;margin:15px 0">'+Du.map((j,le)=>'<span class="stamp '+(u.checks[le]?"":"off")+'">'+j[0]+"</span>").join("")+"</div>"),Pm.forEach((j,le)=>$('<div class="line '+(u.checks[le]?"ok":"")+'"><b>'+j+"</b><span>"+(u.checks[le]?"\u2713 "+Du[le]:["\u627E\u5934\u9876\u5E26\u5BF9\u8BDD\u6846\u7684\u540C\u5B66","\u9760\u8FD1\u6728\u6905\u6309 E","\u9760\u8FD1\u53CC\u8272\u5206\u7C7B\u7BB1","\u70B9\u51FB\u9876\u680F\u76F8\u673A"][le])+"</span></div>")),$("<p>\u5DF2\u7ED3\u8BC6 "+M.filter(j=>u.met.includes(j.id)).length+" / 5 \u4EBA\u3000\xB7\u3000\u5230\u8BBF "+u.visited.length+" / "+v.length+" \u5904\u3000\xB7\u3000\u6295\u653E "+u.bins+" \u4EF6<br>"+M.filter(j=>u.met.includes(j.id)).map(j=>j.name).join("\u3000")+"</p>"),N("\u5C55\u5F00\u6821\u56ED\u5730\u56FE",pe,!0)}function $e(F,j){if(F==="limit"){let le=Au({limit:j});if(!n.level){let ve=n.parking(le),A=w.seat?.ox??w.x,U=w.seat?.oy??w.y;if(le>w.bikeLimit&&g.isFree(A,U)&&!ve.isFree(A,U))return"\u4F60\u6B63\u7AD9\u5728\u505C\u8F66\u4F4D\u4E0A\uFF0C\u8BF7\u79FB\u5F00\u51E0\u6B65\u518D\u589E\u52A0\u8F66\u8F86\u3002";g=ve}w.bikeLimit=le}else F==="day"?be(j):F==="quality"?s(u.high=r=j):F==="ink"?u.ink=w.ink=j:F==="fps"?Ae("debug").hidden=!j:F==="volume"&&d.volume(j)}function Te(){he("settings","\u6674\u65E5\u624B\u8BB0\u3000 /\u3000 \u6E38\u620F\u9009\u9879","\u6F2B\u6E38\u8BBE\u7F6E","","settings"),om({prefs:x,reduced:p,html:$,button:N,times:ta,day:X,high:r,ink:()=>w.ink,apply:$e,persist:R}),N("\u5207\u6362\u6821\u533A\u3000"+fi[n.id],ke),N("\u56DE\u5230\u51FA\u751F\u70B9\u3000"+W(),Ut),N("\u66F4\u6539\u51FA\u751F\u70B9",()=>je()),$('<details class="prefHelp"><summary>\u64CD\u4F5C\u8BF4\u660E</summary><small class="hint">\u62D6\u52A8\u6216\u9501\u5B9A\u9F20\u6807\u8F6C\u5411\uFF0CWASD \u79FB\u52A8\uFF0CShift \u8DD1\u6B65\u3002E \u4E92\u52A8\uFF0C\u70B9\u5E97\u62DB\u53EF\u5230\u67DC\u53F0\u70B9\u5355\uFF0CB \u80CC\u5305\u3001\u6545\u4E8B\u4E0E\u901B\u5E97\uFF0CC \u5207\u6362\u6821\u533A\uFF0CF \u697C\u5C42\u5BFC\u89C8\uFF0CM \u5730\u56FE\uFF0CJ \u624B\u8BB0\uFF0CP \u62CD\u7167\uFF0CR \u56DE\u51FA\u751F\u70B9\uFF0CEsc \u9000\u51FA\u3002\u624B\u673A\u7528\u5DE6\u4FA7\u6447\u6746\u79FB\u52A8\uFF0C\u53F3\u4FA7\u6ED1\u52A8\u8F6C\u5411\u3002<br>\u6821\u56ED\u6309\u6A21\u578B\u4F30\u7ED8\uFF0C\u4EBA\u7269\u548C\u6545\u4E8B\u5747\u4E3A\u865A\u6784\u3002</small></details>')}function ct(F){Y=F,xe(),document.body.classList.toggle("photo",F),Ae("snap").hidden=!F,document.pointerLockElement&&document.exitPointerLock()}function zt(){if(!Y||De)return;De=!0;let F=document.createElement("canvas"),j=F.getContext("2d");F.width=l.width,F.height=l.height+Math.round(F.width*.085);let le=go[L.frame-1];j.fillStyle=le?.color||"#fff8e8",j.fillRect(0,0,F.width,F.height),j.drawImage(l,0,0),j.textBaseline="middle",j.fillStyle=le?"#ffe3a1":"#233941",j.font="600 "+F.width*.029+"px system-ui",j.fillText(le?.caption||"\u6674\u65E5\u624B\u8BB0\u3000/\u3000"+Ae("spot").textContent,F.width*.035,l.height+F.width*.042,F.width*.55),j.textAlign="right",j.font=F.width*.02+"px system-ui",j.fillText("\u5409\u6797\u5927\u5B66 \xB7 "+fi[n.id]+"\u3000"+ta[X],F.width*.96,l.height+F.width*.043);let ve=F.toDataURL("image/jpeg",.95);ct(!1),re(3),he("picture","\u7167\u7247\u3000 /\u3000 "+ta[X],"\u6821\u56ED\u660E\u4FE1\u7247","\u8FD9\u5F20\u53EF\u4EE5\u53D1\u7ED9\u5BA4\u53CB\uFF0C\u8BC1\u660E\u4F60\u771F\u7684\u51FA\u95E8\u4E86\u3002","wide"),$('<img src="'+ve+'" alt="\u4F60\u7684\u6821\u56ED\u660E\u4FE1\u7247">');let A=Lu[0];P.set(A.x,A.z+1.5,-A.y).project(e),I.photoResult(!E&&ir(A,w)<14&&P.z>0&&P.z<1&&Math.abs(P.x)<.89&&Math.abs(P.y)<.87&&g.clear(w.x,w.y,A.x,A.y),ve),$('<a href="'+ve+'" download="\u6674\u65E5\u624B\u8BB0-'+Ae("spot").textContent+'.jpg">\u4FDD\u5B58\u5230\u8BBE\u5907 \u2193</a>'),N("\u518D\u62CD\u4E00\u5F20",()=>{ee(),ct(!0)}),De=!1}function pi(F,j){let ve=yf(g,F,j,(A,U)=>M.some(q=>qt(q.x-A,q.y-U)<.82)||f.positions.some(q=>qt(q.x-A,q.y-U)<q.r+.47)||S.props.some(q=>q[8]==="people"&&qt(q[1]-A,q[2]-U)<.7));return ve&&(ve.yaw=ve.adjusted&&qt(j-ve.y,F-ve.x)>2?Ci(j-ve.y,F-ve.x):w.yaw,ve.pitch=ve.adjusted?.095:-.018,ss(ve)),ve}function ss(F){let j=Number.isInteger(F)?v[F][0]:"\u6674\u65E5\u624B\u8BB0";return Mn(n.id,null,()=>F,j)}async function ar(F){Qe||(await Mn("qianwei",null,()=>F.landing,F.name),!E&&!z&&Cu(F,w,g)<1/0&&I.shop(F))}function Ao(F){E||w.seat||z||Y||Qe||(ir(F,w)<=Pl&&g.clear(w.x,w.y,F.x,F.y)?I.shop(F):ar(F))}function Eo(F){let j=Lu[F];return Mn("qianwei",null,()=>{let[,le,ve]=v[F],A=Ci(ve-j.y,le-j.x);for(let U of[2.95,3.6,2.35])for(let q=0;q<24;q++){let G=A+(q%2?-1:1)*Math.ceil(q/2)*ws/12,V=j.x+U*Xn(G),oe=j.y+U*kn(G);if(g.isFree(V,oe,.45)&&g.clear(V,oe,j.x,j.y)&&!f.positions.some(me=>qt(me.x-V,me.y-oe)<me.r+.55))return{x:V,y:oe,yaw:G+ws,pitch:-.105}}return F},j.name+" \xB7 "+["\u4E94\u6708\u82B1\u5E7F\u573A","\u4E2D\u5FC3\u56FE\u4E66\u9986","\u4E2D\u8F74\u6797\u836B\u9053","\u664F\u6E56\u6808\u9053","\u5510\u6556\u5E86\u697C"][F])}let ha=new Ya;function Di(F,j){if(E||w.seat||z||Y||Qe||document.pointerLockElement)return;ha.setFromCamera({x:2*F/innerWidth-1,y:1-2*j/innerHeight},e);let{direction:le,origin:ve}=ha.ray,A=null,U=46;for(let q of es){let G=Xn(q.a),V=kn(q.a),oe=G*le.x-V*le.z;if(oe>=-.07)continue;let me=((q.x-ve.x)*G+(q.y+ve.z)*V)/oe;if(me<=0||me>=U||ve.y+me*le.y<.15||ve.y+me*le.y>4.27)continue;let _e=ve.x+me*le.x,se=-ve.z-me*le.z,Ee=[1.76,1.76,1.76,1.76,1.21,1.21,5.59,4.66,6.5275][q.index],Ue=(se-q.y)*G-(_e-q.x)*V-(q.index===8?2.41:0);Math.abs(Ue)>Ee||!g.clear(w.x,w.y,_e,se)||(A=q,U=me)}A&&Ao(A)}async function Mn(F,j,le,ve=fi[F],A){if(Qe)return;Qe=!0,xe();let U=Ae("veil"),q=oe=>new Promise(me=>setTimeout(me,oe)),G=matchMedia("(prefers-reduced-motion: reduce)").matches,V=async(oe,me,_e)=>{if(G||!U.animate){U.style.opacity=me;return}let se=U.animate([{opacity:oe},{opacity:me}],{duration:_e,easing:"ease-in-out",fill:"forwards"});await se.finished.catch(()=>{}),U.style.opacity=me,se.cancel()};try{document.pointerLockElement&&document.exitPointerLock(),Ae("destination").textContent=ve,Ae("travelAside").textContent=nm(n.id,F,j,ve),U.hidden=!1;let[oe]=await Promise.all([a(F,j),V(0,1,155)]);if(oe!==n&&Z(oe),le){let me=le();rs(me),await Promise.race([_(w.x,w.y),q(460)]),me.adjusted&&K("\u5DF2\u843D\u5728\u9644\u8FD1\u7684\u53EF\u901A\u884C\u5730\u9762")}else A();await new Promise(me=>requestAnimationFrame(()=>requestAnimationFrame(me))),await V(1,0,290)}catch(oe){console.error(oe),K("\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5"),z&&(Ae("content").querySelector(".loadError")?.remove(),$('<p class="loadError">\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002</p>'))}finally{U.hidden=!0,U.style.opacity=0,Qe=!1,xe()}}function rs(F){ee(),ce(),ct(!1),ua(F),n.level&&!u.cyLevels.includes(n.level.id)&&(u.cyLevels.push(n.level.id),R(),fe()),tt(F)&&!y.includes(F)&&(y.push(F),R())}function ua(F){let j=Number.isInteger(F),[,le,ve,A,U,q]=j?v[F]:[null,F.x,F.y,F.x+Xn(F.yaw),F.y+kn(F.yaw),F.pitch];if(w.x=le,w.y=ve,w.pitch=z==="spawn"&&j?Math.max(-.07,q-(innerHeight>innerWidth?.231:.169)):q,w.yaw=Ci(U-ve,A-le),n.level?.id==="I01F02"&&n.inside.roomAt(le,ve)===0&&innerWidth<innerHeight&&(w.yaw+=.19),!E&&j&&F===5&&innerWidth<innerHeight&&(w.yaw=Ci(-299.56-ve,-515.79-le)-.018,w.pitch=z==="spawn"?-.147:.16),j&&innerWidth<innerHeight){let G=Math.min(1,Math.max(0,(.8-innerWidth/innerHeight)/.32));E?(w.yaw+=([0,-.058,.094,0,.053,.034,.077][F]||0)*G,(F===2||F===4)&&(w.pitch=Math.min(w.pitch,.21))):(F===1&&(w.yaw-=.11),F===7&&(w.yaw+=.065*G),F===8&&(w.yaw-=.028*G))}if(!E&&j&&F!==1&&M[F]&&innerWidth/innerHeight<.93){let G=M[F],V=Ci(G.y-ve,G.x-le);w.yaw=V-Math.sign(Ci(kn(V-w.yaw),Xn(V-w.yaw)))*.096,w.pitch=-.039}Me=g.ground(le,ve),w.target=null,Q=ne=Oe=0,Pe=-10,t.refresh()}function or(F){let{x:j,y:le,yaw:ve,pitch:A,seat:U}=w,q=new Set,G=null,V=1e6,oe=k,me=[];for(let se of b){let Ee=ir(se,w),Ue=se.k==="shop";if(Ee>(Ue?25:se.name?40:8.9)||U||Y||z||Qe||Ue&&(j-se.x)*Xn(se.a)+(le-se.y)*kn(se.a)<.01)continue;let Xe=(Xn(ve)*(se.x-j)+kn(ve)*(se.y-le))/Math.max(.01,Ee);if(Xe<.14&&Ee>1.5||!g.clear(j,le,se.x,se.y))continue;let Ie=Ee<(Ue?Pl:se.name?4.65:2.95),Ye=Ue?Cu(se,w,g):Ee+Math.max(0,1-Xe)*2.5;P.set(se.x,Ue?Math.max(1.24,se.z-Ee*.087):se.z+(se.name?2.03:se.k==="bin"?1.29:.95),-se.y).project(e);let ut=Math.abs(P.x)>.96||Math.abs(P.y)>.95||P.z>1||P.z<0;if(Ie&&Ye<V&&(!E||!ut||Ee<1.5)&&(V=Ye,G=se),ut||Ue&&P.y>.79)continue;if(Ue){if(me.some(It=>Math.abs(It-P.x)*innerWidth<85))continue;me.push(P.x)}let He=C.get(se);He||(He=document.createElement("button"),He.className="marker"+(Ue?" storefront":se.name?"":" prop"),He.innerHTML="<span>"+sa(se.k)+"</span>"+(se.name&&!Ue?"<b>"+se.name+"</b>":""),He.title=Ue?"\u53BB"+se.name+"\u70B9\u5355":se.name||(se.k==="bin"?"\u5206\u7C7B\u7BB1":"\u5750\u4E0B"),Ue&&(He.dataset.counter=se.index,He.setAttribute("aria-label",He.title)),He.onclick=()=>{Ue||ir(se,w)<(se.name?4.65:2.95)?ye(se):K("\u518D\u9760\u8FD1\u4E00\u70B9\uFF0C\u5C31\u53EF\u4EE5"+(se.name?"\u6253\u4E2A\u62DB\u547C":se.k==="bin"?"\u5206\u7C7B\u6295\u653E":"\u5750\u4E0B\u4F11\u606F")+"\u4E86")},C.set(se,He),Ae("markers").append(He)),He.hidden=!1,He.classList.toggle("seen",!!se.name&&u.met.includes(se.id)),He.classList.toggle("important",se===oe||Ue&&Ie);let it=Math.max(Ue?.84:.63,Math.min(1,1.15-Ee*.022));He.style.transform="translate("+Math.round((P.x+1)*innerWidth*.5)+"px,"+Math.round((1-P.y)*innerHeight*.5+(se.name&&!Ue&&!p?kn(F*2.7)*3:0))+"px) translate(-50%,-100%) scale("+it+")",q.add(se)}for(let[se,Ee]of C)q.has(se)||(Ee.hidden=!0);if(E&&!z&&!Y)if(n.level){let se=n.level.stair;se&&qt(j-se[0],le-se[1])<4.8&&(G={k:"stairs",id:"stairs"})}else{let se=pt();qt(j-se.door[0],le-se.door[1])<3.4&&(G={k:"door",block:se,id:"door"+se.id})}w.target=G;let _e=G?.k==="shop"?"\u70B9\u5355 \xB7 "+G.name:G?.k==="door"?"\u8FDB\u5165"+G.block.name:G?.k==="stairs"?"\u9009\u62E9\u697C\u5C42":U?"\u8D77\u8EAB":G?G.name?"\u548C"+G.name+"\u804A\u804A":G.k==="bin"?"\u5206\u7C7B\u6295\u653E":"\u5750\u4E0B\u4F11\u606F":"";_e!==Le&&(Ae("act").hidden=!_e,Ae("label").textContent=Le=_e),!O&&!E&&!z&&!Qe&&!Y&&!Ae("boot")&&!L.stamps&&L.story==="idle"&&L.parcel<0&&ir(es[1],w)<45&&(O=!0,K("\u70B9\u62DB\u724C\u6216\u9760\u8FD1\u67DC\u53F0\u70B9\u5355\u3002\u5E97\u91CC\u8FD8\u85CF\u7740\u4E00\u5F20\u6BD5\u4E1A\u7167\u3002"))}function Ro(F,j){let{x:le,y:ve,yaw:A,seat:U}=w,q=+h.has("KeyW")-h.has("KeyS")-ae,G=+h.has("KeyD")-h.has("KeyA")+de,V=h.has("ShiftLeft")||h.has("ShiftRight")||qt(de,ae)>.95,oe=rm(x,j,V,q,G)*(V&&L.energy?1.18:1);if(!U&&!z&&!Qe&&(q||G)){let Xe=(q*Xn(A)+G*kn(A))*oe,Ie=(q*kn(A)-G*Xn(A))*oe,[Ye,ut]=g.move(le,ve,Xe,Ie);for(let He of f.positions){let it=Ye-He.x,It=ut-He.y,Re=qt(it,It),Xt=He.r+.25;if(Re<Xt&&Re>1e-4&&Re<qt(le-He.x,ve-He.y)){let gt=Math.min(Xt-Re,oe);[Ye,ut]=g.move(le,ve,Ye+it*gt/Re-le,ut+It*gt/Re-ve)}}w.x=Ye,w.y=ut}let me=qt(w.x-le,w.y-ve);if(!E&&L.parcel>=0&&me>1e-4){let Xe=L.walked;xm(L,me)&&(fe(),K("\u8D70\u6EE1 120 \u7C73\uFF0C\u9001\u8FBE\u65F6\u591A\u9886 4 \u5E01\u3002"),d.chime()),Math.floor(L.walked/10)!==Math.floor(Xe/10)&&R()}if(L.energy&&V&&me>.001&&(B+=j,B>=1&&(B--,L.energy--,I.refresh(),L.energy%5===0&&R())),ne=me/(j||1),Oe+=(Math.min(1,ne/2)-Oe)*(1-Math.exp(-j*14)),Me+=((U?Me:g.ground(w.x,w.y))-Me)*(1-Math.exp(-j*17)),Q+=((U?1:0)-Q)*(1-Math.exp(-j*7)),Ve){let Xe=Ci(Ve.y-w.y,Ve.x-w.x)-w.yaw;w.yaw+=Ci(kn(Xe),Xn(Xe))*(1-Math.exp(-j*10)),w.pitch+=(-.102-w.pitch)*(1-Math.exp(-j*10))}let se=(n.level?innerHeight>innerWidth?78:68:Ve?Math.min(60,Math.max(37,138/ir(Ve,w))):U?60:innerWidth<innerHeight?68:Math.min(58,Math.max(47,2*Math.atan(1.005/e.aspect)*180/ws)))+(Ve?0:x.fov);Math.abs(e.fov-se)>.01&&(e.fov+=(se-e.fov)*(1-Math.exp(-j*8)),e.updateProjectionMatrix());let Ee=am(J,Oe,me,j,x.bob);J=Ee.phase,e.position.set(w.x,Me+1.605-Q*.444+Ee.lift,-w.y);let Ue=.67*w.pitch*Math.exp(-((w.pitch/.54)**2));if(e.updateProjectionMatrix(),e.projectionMatrix.elements[9]+=Math.tan(Ue)*e.projectionMatrix.elements[5],e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.rotation.set(w.pitch-Ue,w.yaw-ws/2,Ee.roll,"YXZ"),e.updateMatrixWorld(),d.update(F,E?1e3:qt(w.x-649,w.y-178.6),ne),or(F),F-Pe>.09){if(Pe=F,T.small(w.x,w.y,w.yaw),k){let ut=(w.yaw-Ci(k.y-w.y,k.x-w.x))*180/ws;Ae("courseArrow").style.transform="rotate("+ut+"deg)";let He=Math.round(ir(k,w)),it=I.trackingJob()&&L.walked<120?"\u3000\u6B65\u884C "+Math.floor(L.walked)+"/120":"";Ae("metres").textContent=(He<4?"\u5DF2\u5230\u9644\u8FD1":He+" \u7C73")+it}if(Ae("dir").textContent=["\u4E1C","\u4E1C\u5317","\u5317","\u897F\u5317","\u897F","\u897F\u5357","\u5357","\u4E1C\u5357"][(Math.round(w.yaw*4/ws)%8+8)%8],n.level){let ut=n.level.rooms[n.inside.roomAt(w.x,w.y)];Ae("spot").textContent=ut?.label||n.level.title;return}let Xe=1/0,Ie="\u6821\u56ED\u5C0F\u5F84";v.forEach(([ut,He,it],It)=>{let Re=qt(w.x-He,w.y-it);Re<Xe&&(Xe=Re,ue=It,Ie=ut)}),z!=="spawn"&&Xe<13&&!y.includes(ue)&&(y.push(ue),R());let Ye=!E&&[1,4,5,7,8].includes(ue);if(Xe>(Ye?4:13)){let ut=Xe>70||Ye?58:Math.min(39,Xe*.84);Xe>70&&(Ie="\u6821\u56ED\u5C0F\u5F84");let He=Xn(w.yaw),it=kn(w.yaw);for(let[It,Re,Xt,gt,Ni,$t]of S.buildings)if(!($t.includes("\u672A\u547D\u540D")||w.x<Re-76||w.x>gt+76||w.y<Xt-76||w.y>Ni+76))for(let Cs of m.buildings[It-1]){let[Sn,In]=Cs.at(-1);for(let[bt,Kt]of Cs){let ln=bt-Sn,yt=Kt-In,Gt=Math.max(0,Math.min(1,((w.x-Sn)*ln+(w.y-In)*yt)/(ln*ln+yt*yt||1))),Kn=Sn+ln*Gt-w.x,pa=In+yt*Gt-w.y,xf=qt(Kn,pa),Co=xf+1.1*Math.max(0,xf-Kn*He-pa*it);if(Ye){let Hl=He*yt-it*ln;if(Math.abs(Hl)>1e-4){let Wl=((Sn-w.x)*yt-(In-w.y)*ln)/Hl,_f=((Sn-w.x)*it-(In-w.y)*He)/Hl;Wl>0&&Wl<76&&_f>=0&&_f<=1&&(Co=Math.min(Co,.42*Wl))}}Co<ut&&(ut=Co,Ie=$t.split("\u53CA\u76F8\u90BB")[0]),Sn=bt,In=Kt}}}Ae("spot").textContent=Ie}}function fa(F,j){let le=.0037*x.sensitivity/100;if(w.yaw-=F*le,w.pitch=Math.max(-1.34,Math.min(1.31,w.pitch-j*le*(x.invert?-1:1))),w.seat){let ve=w.yaw-ot;w.yaw=ot+Math.max(-1.85,Math.min(1.85,Ci(kn(ve),Xn(ve))))}}function as(){be((X+1)%3),K(["\u516B\u70B9\u4E8C\u5341\u3002\u95F9\u949F\u8BF4\u5B83\u5C3D\u529B\u4E86\u3002","\u56DB\u70B9\u534A\uFF0C\u5BDD\u5BA4\u7FA4\u53C8\u5728\u8868\u51B3\u665A\u996D\u4E86\u3002","\u665A\u971E\u5230\u4E86\u3002\u518D\u5750\u4E94\u5206\u949F\u3002"][X])}Ae("act").onclick=()=>ye(w.target),Ae("seatbar").onclick=as,Ae("loc").onclick=ke,Ae("directory").onclick=()=>mt(),Ae("exitFloor").onclick=()=>vt(pt()),Ae("wallet").onclick=()=>I.bag(),Ae("task").onclick=()=>n.level?mt():!E&&I.trackingJob()?I.bag():!E&&I.active()?I.story():ze(),Ae("mapButton").onclick=pe,Ae("close").onclick=ie,Ae("shade").onclick=F=>{F.target===Ae("shade")&&ie()},Ae("take").onclick=zt,Ae("stop").onclick=()=>ct(!1),document.querySelectorAll("[data-icon]").forEach(F=>F.innerHTML=sa(F.dataset.icon));let Vl=[["map","\u5730\u56FE M",pe],["book","\u624B\u8BB0 J",ze],["camera","\u62CD\u7167 P",()=>ct(!0)],["lock","\u9501\u5B9A\u9F20\u6807",async()=>{try{await l.requestPointerLock()}catch{K("\u53EF\u6309\u4F4F\u5C4F\u5E55\u62D6\u52A8\u8F6C\u5411")}}],["settings","\u8BBE\u7F6E",Te]];for(let[F,j,le]of Vl){let ve=document.createElement("button");ve.id=F,ve.className="glass round",ve.title=j,ve.setAttribute("aria-label",j),ve.innerHTML=sa(F),ve.onclick=le,Ae("top").append(ve)}document.addEventListener("pointerlockchange",()=>{document.body.classList.toggle("locked",!!document.pointerLockElement),document.pointerLockElement&&K("\u6309 Esc \u91CA\u653E\u9F20\u6807")}),l.onpointerdown=F=>{!Qe&&!z&&!document.pointerLockElement&&(l.setPointerCapture(F.pointerId),ge={id:F.pointerId,x:F.clientX,y:F.clientY,tap:F.button===0,dx:0,dy:0})},l.onpointerup=F=>{if(ge?.id!==F.pointerId)return;let j=ge.tap&&qt(F.clientX-ge.x,F.clientY-ge.y)<7;ge=null,j&&Di(F.clientX,F.clientY)},l.onpointercancel=()=>ge=null,document.addEventListener("pointermove",F=>{if(!(z||Qe)){if(document.pointerLockElement===l)fa(F.movementX,F.movementY);else if(ge&&F.pointerId===ge.id){let j=F.clientX-ge.x,le=F.clientY-ge.y;ge.dx+=j,ge.dy+=le,qt(ge.dx,ge.dy)>6&&(ge.tap=!1),fa(j,le),ge.x=F.clientX,ge.y=F.clientY}}});let ii=Ae("stick");function da(F){if(We!==F.pointerId)return;let j=ii.getBoundingClientRect(),le=F.clientX-j.left-j.width/2,ve=F.clientY-j.top-j.height/2,A=Math.max(1,qt(le,ve)/38);de=le/A/38,ae=ve/A/38,ii.firstElementChild.style.transform="translate("+de*30+"px,"+ae*30+"px)"}if(ii.onpointerdown=F=>{We=F.pointerId,ii.setPointerCapture(We),da(F)},ii.onpointermove=da,ii.onpointerup=ii.onpointercancel=()=>{We=null,de=ae=0,ii.firstElementChild.style.transform="none"},document.addEventListener("keydown",F=>{if(Ae("boot"))return;if(Qe){F.preventDefault();return}if(F.altKey||F.metaKey||F.ctrlKey||F.repeat)return;let j=F.code;if(z){if(j==="Escape"||j==="KeyB"&&z==="life"||j==="KeyC"&&z==="campuses"||j==="KeyF"&&z==="directory"||j==="KeyM"&&(z==="map"||z==="directory")||j==="KeyJ"&&z==="book")ie();else if(z==="spawn"&&j==="Enter"&&F.target!==Ae("close")&&!F.target.dataset?.campus&&F.target.getAttribute("aria-pressed")!=="false")F.preventDefault(),Ae("spawnConfirm").click();else if(z!=="settings"&&/^Digit[1-9]$/.test(j)){let le=Number(j.slice(5))-1;z==="map"?le<v.length&&ss(le):z==="spawn"?Ae("spawnOptions").children[le]?.click():z==="directory"?Ae("rooms").children[le]?.click():Ae("content").querySelectorAll("button")[le]?.click()}return}if(Y&&(j==="Escape"&&ct(!1),j==="Space"||j==="KeyP")){F.preventDefault(),zt();return}["KeyA","KeyS","KeyW","KeyD","ShiftLeft","ShiftRight"].includes(j)&&h.add(j),!Y&&(j==="KeyE"&&ye(w.target),j==="KeyB"&&I.bag(),j==="KeyP"&&ct(!0),j==="KeyM"&&pe(),j==="KeyJ"&&ze(),j==="KeyT"&&w.seat&&as(),j==="KeyR"&&Ut(),j==="KeyC"&&ke(),j==="KeyF"&&E&&mt())}),document.addEventListener("keyup",F=>h.delete(F.code)),window.addEventListener("blur",xe),window.addEventListener("pagehide",R),Ae("debug").hidden=!x.fps,x.volume){let F=function(){document.removeEventListener("pointerdown",F,!0),document.removeEventListener("keydown",F,!0),d.volume(x.volume)};document.addEventListener("pointerdown",F,!0),document.addEventListener("keydown",F,!0)}return s(r),be(X),w}function Nu(i,e){if(e===Yh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===qr||e===no){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===qr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Um(i){let e=new Map,t=new Map,n=i.clone();return Om(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Om(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Om(i.children[n],e.children[n],t)}var Fl=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Ul(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ul(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new tf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ji.extractUrlBase(e);a=ji.resolveURL(l,this.path)}else a=ji.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Or(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Vm){try{a[at.KHR_BINARY_GLTF]=new nf(e)}catch(d){s&&s(d);return}r=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new hf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case at.KHR_MATERIALS_UNLIT:a[d]=new Bu;break;case at.KHR_DRACO_MESH_COMPRESSION:a[d]=new sf(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[d]=new rf;break;case at.KHR_MESH_QUANTIZATION:a[d]=new af;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function qy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ft(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ku=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ne(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Tn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ws(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Hs(h),l.distance=d;break;case"spot":l=new Ka(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Pi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Bu=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(e,t,n){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(s)}},zu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ze(r,r)}return Promise.all(s)}},Vu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Hu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Wu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Vt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ku=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(r[0],r[1],r[2],Tn),Promise.all(s)}},ju=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Yu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(r[0],r[1],r[2],Tn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Vt)),Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Qu=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},$u=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ef=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Ul=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(p),h,d,u,s.mode,s.filter),p})})}else return null}},tf=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ni.TRIANGLES&&l.mode!==ni.TRIANGLE_STRIP&&l.mode!==ni.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,p=[];for(let x of d){let S=new Fe,m=new H,f=new Ot,g=new H(1,1,1),v=new kt(x.geometry,x.material,u);for(let M=0;M<u;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,M),c.SCALE&&g.fromBufferAttribute(c.SCALE,M),v.setMatrixAt(M,S.compose(m,f,g));let _=null;for(let M in c)if(M==="_COLOR_0"){let T=c[M];v.instanceColor=new Ln(T.array,T.itemSize,T.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){let b=v.geometry;_=new At,_.name=b.name;for(let y in b.attributes)_.setAttribute(y,b.attributes[y]);for(let y in b.morphAttributes)_.morphAttributes[y]=b.morphAttributes[y];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let y of b.groups)_.addGroup(y.start,y.count,y.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),v.geometry=_}let T=c[M];_.setAttribute(M,new Ln(T.array,T.itemSize,T.normalized))}Et.prototype.copy.call(v,x),this.parser.assignFinalMaterial(v),p.push(v)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Vm="glTF",_o=12,km={JSON:1313821514,BIN:5130562},nf=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_o),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-_o,r=new DataView(e,_o),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===km.JSON){let l=new Uint8Array(e,_o+a,o);this.content=n.decode(l)}else if(c===km.BIN){let l=_o+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let d=cf[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=cf[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],p=ra[u.componentType];l[d]=p.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(p){for(let x in p.attributes){let S=p.attributes[x],m=c[x];m!==void 0&&(S.normalized=m)}d(p)},o,l,Tn,u)})})}},rf=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},af=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Ol=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,d=(n-t)/h,u=d*d,p=u*d,x=e*l,S=x-l,m=-2*p+3*u,f=p-u,g=1-m,v=f-u+d;for(let _=0;_!==o;_++){let M=a[S+_+o],T=a[S+_+c]*h,b=a[x+_+o],y=a[x+_]*h;r[_]=g*M+v*T+m*b+f*y}return r}},Xy=new Ot,of=class extends Ol{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Xy.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ra={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bm={9728:Ht,9729:wt,9984:Ic,9985:Hr,9986:Ys,9987:Nn},zm={33071:Yn,33648:Tr,10497:Zn},Fu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ky={CUBICSPLINE:void 0,LINEAR:Os,STEP:Us},Uu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Gs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),i.DefaultMaterial}function sr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Yy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(s){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Jy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Zy(i){let e,t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ou(t.attributes):e=i.indices+":"+Ou(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ou(i.targets[n]);return e}function Ou(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function lf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $y=new Fe,hf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Wa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ja(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Or(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return sr(r,o,s),Pi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ji.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Fu[s.type],o=ra[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Lt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Fu[s.type],l=ra[s.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,S,m;if(p&&p!==d){let f=Math.floor(u/p),g="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,v=t.cache.get(g);v||(S=new l(o,f*p,s.count*p/h),v=new Lr(S,p/h),t.cache.add(g,v)),m=new Dr(v,c,u%p/h,x)}else o===null?S=new l(s.count*c):S=new l(o,u,s.count*c),m=new Lt(S,c,x);if(s.sparse!==void 0){let f=Fu.SCALAR,g=ra[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,M=new g(a[1],v,s.sparse.count*f),T=new l(a[2],_,s.sparse.count*c);o!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,y=M.length;b<y;b++){let E=M[b];if(m.setX(E,T[b*c]),c>=2&&m.setY(E,T[b*c+1]),c>=3&&m.setZ(E,T[b*c+2]),c>=4&&m.setW(E,T[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=Bm[u.magFilter]||wt,h.minFilter=Bm[u.minFilter]||Nn,h.wrapS=zm[u.wrapS]||Zn,h.wrapT=zm[u.wrapT]||Zn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==wt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(p,x){t.parse(u,p,x)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let p=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(u){return new Promise(function(p,x){let S=p;t.isImageBitmapLoader===!0&&(S=function(m){let f=new tn(m);f.needsUpdate=!0,p(f)}),t.load(ji.resolveURL(u,r.path),S,void 0,x)})})}let d=h.then(function(u){return l===!0&&o.revokeObjectURL(c),Pi(u,a),u.userData.mimeType=a.mimeType||Qy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ur,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Fr,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Gs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let d=s[at.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Tn),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Vt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Wt);let h=r.alphaMode||Uu.OPAQUE;if(h===Uu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Uu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==nn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ze(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==nn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==nn){let d=r.emissiveFactor;o.emissive=new Ne().setRGB(d[0],d[1],d[2],Tn)}return r.emissiveTexture!==void 0&&a!==nn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Pi(d,r),t.associations.set(d,{materials:e}),r.extensions&&sr(s,d,r),d})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Gm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Zy(l),d=s[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Gm(new At,l,t),l.mode===ni.TRIANGLE_STRIP?u=u.then(p=>Nu(p,no)):l.mode===ni.TRIANGLE_FAN&&(u=u.then(p=>Nu(p,qr))),s[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?jy(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let p=0,x=h.length;p<x;p++){let S=h[p],m=a[p],f,g=l[p];if(m.mode===ni.TRIANGLES||m.mode===ni.TRIANGLE_STRIP||m.mode===ni.TRIANGLE_FAN||m.mode===void 0){let v=r.isSkinnedMesh===!0,_=S.hasAttribute("skinIndex")&&S.hasAttribute("skinWeight");v&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=v&&_?new La(S,g):new Nt(S,g),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(m.mode===ni.LINES)f=new Na(S,g);else if(m.mode===ni.LINE_STRIP)f=new zs(S,g);else if(m.mode===ni.LINE_LOOP)f=new Fa(S,g);else if(m.mode===ni.POINTS)f=new Ua(S,g);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Jy(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Pi(f,r),m.extensions&&sr(s,f,m),t.assignFinalMaterial(f),d.push(f)}for(let p=0,x=d.length;p<x;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&sr(s,d[0],r),d[0];let u=new Yt;r.extensions&&sr(s,u,r),t.associations.set(u,{meshes:e});for(let p=0,x=d.length;p<x;p++)u.add(d[p]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new en(gl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ki(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let d=a[l];if(d){o.push(d);let u=new Fe;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Da(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){let p=s.channels[d],x=s.samplers[p.sampler],S=p.target,m=S.node,f=s.parameters!==void 0?s.parameters[x.input]:x.input,g=s.parameters!==void 0?s.parameters[x.output]:x.output;S.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",g)),l.push(x),h.push(S))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],p=d[1],x=d[2],S=d[3],m=d[4],f=[];for(let v=0,_=u.length;v<_;v++){let M=u[v],T=p[v],b=x[v],y=S[v],E=m[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let w=n._createAnimationTracks(M,T,b,y,E);if(w)for(let C=0;C<w.length;C++)f.push(w[C])}let g=new Ha(r,void 0,f);return Pi(g,s),g})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,$y)});for(let p=0,x=d.length;p<x;p++)h.add(d[p]);if(h.userData.pivot!==void 0&&d.length>0){let p=h.userData.pivot,x=d[0];h.pivot=new H().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],x.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Nr:l.length>1?h=new Yt:l.length===1?h=l[0]:h=new Et,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=a),Pi(h,r),r.extensions&&sr(n,h,r),r.matrix!==void 0){let d=new Fe;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Yt;n.name&&(r.name=s.createUniqueName(n.name)),Pi(r,n),n.extensions&&sr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?r.add(Um(u)):r.add(u)}let l=h=>{let d=new Map;for(let[u,p]of s.associations)(u instanceof En||u instanceof tn)&&d.set(u,p);return h.traverse(u=>{let p=s.associations.get(u);p!=null&&d.set(u,p)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Ts[r.path]===Ts.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Ts[r.path]){case Ts.weights:h=Wi;break;case Ts.rotation:h=qi;break;case Ts.translation:case Ts.scale:h=ms;break;default:n.itemSize===1?h=Wi:h=ms;break}let d=s.interpolation!==void 0?Ky[s.interpolation]:Os,u=this._getArrayFromAccessor(n);for(let p=0,x=c.length;p<x;p++){let S=new h(c[p]+"."+Ts[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),a.push(S)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof qi?of:Ol;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function e1(i,e,t){let n=e.attributes,s=new dn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new H(c[0],c[1],c[2]),new H(l[0],l[1],l[2])),o.normalized){let h=lf(ra[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new H,c=new H;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],p=u.min,x=u.max;if(p!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),u.normalized){let S=lf(ra[u.componentType]);c.multiplyScalar(S)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Jt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Gm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=cf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return rt.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Pi(i,e),e1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Yy(i,e.targets,t):i})}var Hm=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var g=new Uint8Array(f.length),v=0;v<f.length;++v){var _=f.charCodeAt(v);g[v]=_>96?_-97:_>64?_-39:_+4}for(var M=0,v=0;v<f.length;++v)g[M++]=g[v]<60?n[g[v]]:(g[v]-60)*64+g[++v];return g.buffer.slice(0,M)}function c(f,g,v,_,M,T,b){var y=f.exports.sbrk,E=_+3&-4,w=y(E*M),C=y(T.length),P=new Uint8Array(f.exports.memory.buffer);P.set(T,C);var L=g(w,_,M,C,T.length);if(L==0&&b&&b(w,E,M),v.set(P.subarray(w,w+_*M)),y(w-y(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function p(f){var g={object:new Worker(f),pending:0,requests:{}};return g.object.onmessage=function(v){var _=v.data;g.pending-=_.count,g.requests[_.id][_.action](_.value),delete g.requests[_.id]},g}function x(f){for(var g="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),v=new Blob([g],{type:"text/javascript"}),_=URL.createObjectURL(v),M=d.length;M<f;++M)d[M]=p(_);for(var M=f;M<d.length;++M)d[M].object.postMessage({});d.length=f,URL.revokeObjectURL(_)}function S(f,g,v,_,M){for(var T=d[0],b=1;b<d.length;++b)d[b].pending<T.pending&&(T=d[b]);return new Promise(function(y,E){var w=new Uint8Array(v),C=++u;T.pending+=f,T.requests[C]={resolve:y,reject:E},T.object.postMessage({id:C,count:f,size:g,source:w,mode:_,filter:M},[w.buffer])})}function m(f){var g=f.data;self.ready.then(function(v){if(!g.id)return self.close();try{var _=new Uint8Array(g.count*g.size);c(v,v.exports[g.mode],_,g.count,g.size,g.source,v.exports[g.filter]),self.postMessage({id:g.id,count:g.count,action:"resolve",value:_},[_.buffer])}catch(M){self.postMessage({id:g.id,count:g.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(f){x(f)},decodeVertexBuffer:function(f,g,v,_,M){c(r,r.exports.meshopt_decodeVertexBuffer,f,g,v,_,r.exports[l[M]])},decodeIndexBuffer:function(f,g,v,_){c(r,r.exports.meshopt_decodeIndexBuffer,f,g,v,_)},decodeIndexSequence:function(f,g,v,_){c(r,r.exports.meshopt_decodeIndexSequence,f,g,v,_)},decodeGltfBuffer:function(f,g,v,_,M,T){c(r,r.exports[h[M]],f,g,v,_,r.exports[l[T]])},decodeGltfBufferAsync:function(f,g,v,_,M){return d.length>0?S(f,g,v,h[_],l[M]):a.then(function(){var T=new Uint8Array(f*g);return c(r,r.exports[h[_]],T,f,g,v,r.exports[l[M]]),T})}}})();var rr=i=>document.getElementById(i),Es=new URLSearchParams(location.search),Wm=[["\u4E94\u6708\u82B1\u5E7F\u573A",623,181,649,178.6,.035],["\u4E2D\u5FC3\u56FE\u4E66\u9986",557,109,558,74,.245],["\u4E2D\u8F74\u6797\u836B\u9053",522.43,176.34,541,178.2,.035],["\u664F\u6E56\u6808\u9053",867,249.59,884,251.44,.038],["\u5510\u6556\u5E86\u697C",647,235,646,337,.105]],Bt=Es.get("quality")?Es.get("quality")==="high":innerWidth>=800&&!matchMedia("(pointer:coarse)").matches,vn=Ps[1],yn=Ps[2],Qm=1e4,$m=1e4,la=!0,uf=0,qm=0,ff=0,eg=!1,mf=new Bs,aa=new en(62,1,.17,610),tg=jp(),is=new Yt,fn,oa={},Ii={},To=new Set,kl=new Map;var t1=new Fl().setMeshoptDecoder(Hm),yo,Li,Qt,Rs,gf,vo,ng,As,di=window.stats={ready:!1,first:0,errors:[],current:{},decoded:0};function ig(i){console.error(i),di.errors.push(String(i)),rr("notice")?(rr("boot").stopLines(),rr("notice").textContent="\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u5E76\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u91CD\u8BD5\u3002"+String(i).slice(0,125)):Qt?.toast("\u9644\u8FD1\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25\uFF0C\u79FB\u52A8\u540E\u91CD\u8BD5\u3002")}async function bf(i){if(window.embedded){let t=window.embedded[i],n=Uint8Array.from(atob(t),s=>s.charCodeAt(0));return new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let e=await fetch("assets/"+i+(i==="d42.glb"?"?rev=9.0":i==="parking.json"?"?rev=8.0":i.startsWith("cy")?"?rev=7.0":"?rev=6.2"));if(!e.ok)throw Error(i+" "+e.status);return e.arrayBuffer()}async function ca(i){if(To.has(i))return;if(kl.has(i))return kl.get(i);let e=(async()=>{let t=await bf(i+".glb"),n=await t1.parseAsync(t,""),s=new Yt;s.userData.bytes=n.parser.json.buffers[1].byteLength;for(let r of[...n.scene.children]){let a=tg.material(r.name);r.material=a,r.updateMatrix(),r.matrixAutoUpdate=!1;let o=r.name;if(oa[o]=r,/^[tmlp]\d+$/.test(o)){let c=new kt(r.geometry,a,o.startsWith("p")?420:2200);c.name=o,c.count=0,c.frustumCulled=!1,c.castShadow=!o.startsWith("l"),c.receiveShadow=!0,c.instanceMatrix.setUsage(Cn),is.add(c),r.buf=c}else r.castShadow=!o.startsWith("g")&&o!=="water1"&&o!=="foam1",r.receiveShadow=!0,s.add(r)}s.children.length&&(Ii[i]=s,is.add(s)),di.decoded+=n.parser.json.buffers[1].byteLength,To.add(i),la=!0,Rs.refresh()})().finally(()=>kl.delete(i));return kl.set(i,e),e}var Xm=new Fe,Km=new Fe,n1=new H,i1=new Ot,s1=new H(0,1,0),r1=new H;function jm(i,e){let t=oa[i];t&&(Xm.compose(n1.set(e[1],e[3],-e[2]),i1.setFromAxisAngle(s1,e[4]),r1.set(e[5],e[7],e[6])),Km.multiplyMatrices(Xm,t.matrix),t.buf.setMatrixAt(t.buf.count++,Km))}function Mo(i){return Math.hypot(Math.max(i[1]-vn,vn-i[3],0),Math.max(i[2]-yn,yn-i[4],0))}async function sg(i,e){let t=Li.buildings.map(([n,s,r,a,o])=>[Math.hypot(Math.max(s-i,i-a,0),Math.max(r-e,e-o,0)),n]).filter(([n])=>n<78).sort((n,s)=>n[0]-s[0]).slice(0,3);await Promise.allSettled(t.map(([,n])=>ca("d"+n)))}function zl(){return Math.hypot(vn-649,yn-178.6)}var Gl=[1e5,1e5],So=0;async function rg(){let i=++So;Gl=[vn,yn],di.ready=!1;let e=Li.buildings.filter(t=>Mo(t)<(Bt?242:158)).sort((t,n)=>Mo(t)-Mo(n)).map(t=>"d"+t[0]);zl()<200&&e.unshift("water"),zl()<80&&Bt&&e.push("foam"),e.unshift("props");try{async function t(){for(;i===So&&e.length;){let n=e.shift();await ca(n)}}if(await Promise.all([t(),t(),t()]),i!==So)return;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(i===So){di.ready=!0;for(let n of Li.buildings){let s="d"+n[0],r=Ii[s];if(!(!r||Mo(n)<(Bt?350:230))){for(let a of r.children)a.geometry.dispose(),delete oa[a.name];di.decoded-=r.userData.bytes,is.remove(r),delete Ii[s],To.delete(s)}}}}))}catch(t){ig(t)}}var ag=0,og=0,cg=new $n,a1=new Fe,df=new Jt;function Ym(i,e,t){return df.center.set(i[1],t,-i[2]),df.radius=e,cg.intersectsSphere(df)}function o1(){ag=Qt.yaw,og=Qt.pitch,aa.updateMatrixWorld(),cg.setFromProjectionMatrix(a1.multiplyMatrices(aa.projectionMatrix,aa.matrixWorldInverse));for(let e of Object.values(oa))e.buf&&(e.buf.count=0);for(let e of Li.trees){let t=(e[1]-vn)**2+(e[2]-yn)**2;if(t>(Bt?310:200)**2||t>(Bt?60:10)**2&&!Ym(e,11+.08*Math.sqrt(t),5))continue;let n=t<(Bt?30:10)**2&&To.has("props")?"t":t<(Bt?94:46)**2?"m":"l";jm(n+e[0],e)}if(To.has("props"))for(let e of Li.props)vu(e,vn,yn,Bt)||(e[1]-vn)**2+(e[2]-yn)**2<(Bt?72:42)**2&&(Bt||Ym(e,8,1))&&jm("p"+e[0],e);for(let e of Object.values(oa))if(e.buf){let t=e.buf;t.visible=t.count>0,t.visible&&(t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,16*t.count),t.instanceMatrix.needsUpdate=!0)}for(let e of Li.buildings){let t=Mo(e);oa["b"+e[0]].visible=t<(Bt?490:350);let n=Ii["d"+e[0]];n&&(n.visible=t<(Bt?225:142))}let i=Ii.d42?.visible&&Math.hypot(vn+23.23,yn+150.49)<136;i&&!As&&(As=zp(),is.add(As)),As&&(As.visible=!!i,Ii.d42||(is.remove(As),As.userData.dispose(),As=null)),Ii.water&&(Ii.water.visible=zl()<200),Ii.foam&&(Ii.foam.visible=Bt&&zl()<77),la=!1,Qm=vn,$m=yn}function c1(i){Bt=i,Rs.resize(Bt),la=!0,Rs.refresh(),eg&&fn.id==="qianwei"&&rg()}function lg(i){let e=Math.min(.065,(i-qm)/1e3);qm=i,Qt.update(i/1e3,e),vn=Qt.x,yn=Qt.y,fn.id==="qianwei"?((vn-Gl[0])**2+(yn-Gl[1])**2>14**2&&rg(),(la||Math.abs(Qt.yaw-ag)+Math.abs(Qt.pitch-og)>.053||(vn-Qm)**2+(yn-$m)**2>1e-4)&&o1(),ng(Qt),gf.update(vn,yn,i/1e3,Bt,Qt.active),tg.update(i/1e3,Bt)):(fn.root.userData.update?.(aa,Bt),fn.people.update?.(vn,yn,i/1e3,Bt,Qt.active),di.ready=!0);let t=fn.level?null:fn.bikes;t?.update(vn,yn,Bt,Qt.bikeLimit);let n=Rs.draw(i/1e3,Qt.ink);di.first||(di.first=performance.now(),rr("boot").stopLines(),rr("boot").remove(),eg=!0),di.current={...n,x:vn,y:yn,parked:t?.count||0,campus:fn.id,level:fn.level?.id||null,spot:rr("spot").textContent,geometries:yo.info.memory.geometries,interact:Qt.target?.id,active:Qt.active,seat:!!Qt.seat},++ff&&i-uf>=650&&(rr("debug").innerHTML=Math.round(ff*1e3/(i-uf))+" FPS \xB7 "+(n.tri/1e4).toFixed(0)+" \u4E07\u4E09\u89D2\u5F62<br>"+n.calls+" \u6B21\u7ED8\u5236 \xB7 "+(fn.id==="chaoyang"?fn.root.userData.nodes.toLocaleString()+" \u4E2A\u6784\u4EF6":(di.decoded/1e6).toFixed(1)+" MB \u51E0\u4F55"),uf=i,ff=0),requestAnimationFrame(lg)}var wo=i=>bf(i+".json").then(e=>JSON.parse(new TextDecoder().decode(e)));async function l1(i){let[e,t,n,s]=await Promise.all([wo("scene"),wo("places"),wo("colliders"),i,ca("base"),ca("props"),ca("water")]);Li=e,kp(n);let r=wl(Li,n,s),a=El(is,s);return vo=r(),gf=Rl(is,Li,Nl,vo),ng=Cp(is,vo,t),Nm(Wm,vo),{id:"qianwei",root:is,parking:r,bikes:a,data:Li,places:t,people:gf,hosts:Nl,collision:vo,views:Wm,prepare:sg}}var Bl=new Map,pf;async function h1(i){pf??=wo("parking").catch(t=>{throw pf=null,t});let e=pf.then(t=>t[i]);return i==="chaoyang"?Qp(bf,wo,e):l1(e)}async function Jm(i,e){Bl.has(i)||Bl.set(i,h1(i).catch(s=>{throw Bl.delete(i),s}));let t=await Bl.get(i),n=t.levels?.find(s=>s.id===e);return n?fn?.level===n?fn:t.loadLevel(n):t}function Zm(i){fn!==i&&(++So,fn&&(mf.remove(fn.root),fn.level&&fn.root.userData.dispose()),fn=i,mf.add(i.root),Rs.interior(!!i.level,i.id==="chaoyang"),di.ready=!1,Gl=[1e5,1e5],la=!0)}async function u1(){yo=new vl({powerPreference:"high-performance",preserveDrawingBuffer:!0}),document.body.prepend(yo.domElement),Rs=Yp(yo,mf,aa);let i=Dm(Es),e=await Jm(i,Es.get("floor"));Zm(e),Qt=Fm({ren:yo,cam:aa,light:Rs,world:e,quality:c1,high:Bt,getWorld:Jm,activate:Zm,overrideQuality:Es.has("quality")});let t=Es.has("view")?Number(Es.get("view")):NaN,n=Qt.start(t,Es);i==="qianwei"&&(n===cr?await ca("d42"):await sg(Qt.x,Qt.y)),window.onresize=()=>{Rs.resize(Bt),la=!0},requestAnimationFrame(lg)}u1().catch(ig);})();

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