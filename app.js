(()=>{var ub={9:[30],10:[4,6],11:[23],12:[26],17:[2,4],18:[1,3],20:[5,7],21:[5,7],22:[23],23:[4],43:[0],45:[4],46:[0],47:[4],48:[8],49:[4],50:[8],51:[6,8],68:[26],69:[26],70:[26],75:[23]},{PI:Lf,hypot:fb,atan2:Fp,cos:Mo,sin:So}=Math;function If(i,e,t,n,s,r,a,o){let{collision:c}=i,l=Mo(a),u=So(a);for(let f of[0,.6,-.6,1.3,-1.3,2,-2,3,-3,5,-5,7,-7])for(let d=0;d<60;d++){let h=n+d*.22,m=s-l*h-u*f,y=r-u*h+l*f;if(c.isFree(m,y,.19))for(let g of[4.46,3.98,3.44,2.6,2,1.5,1,.55,0]){let p=m-l*g,x=y-u*g;if(!(!c.isFree(p,x,.48)||!c.clear(p,x,m,y)))return{id:o+e,building:e,label:o==="tailor"?"\u8FDB\u5165\u6674\u65E5\u8863\u820D":"\u56DE\u5BDD\u5BA4 \xB7 "+t,title:t,k:o,x:m,y,z:c.ground(m,y),radius:4.9,height:1.94,range:o==="tailor"?42:32,landing:{x:p,y:x,yaw:a,pitch:.088},exit:{x:p,y:x,yaw:a+Lf,pitch:-.068}}}}}function kp(i){let e=[];for(let[t,,,,,n]of i.data.buildings)if(n.endsWith("\u516C\u5BD3"))if(i.id==="chaoyang"){let[s,r,a,o]=i.blocks.find(c=>c.id===t).door;e.push(If(i,t,n,0,s,r,Fp(o-r,a-s),"dorm"))}else{let s=i.places.buildings[t-1][0],a=s.reduce((x,[v,_],w)=>x+v*s[(w+1)%s.length][1]-_*s[(w+1)%s.length][0],0)<0?s.slice().reverse():s,[o,c=o+1]=ub[t],[l,u]=a[o],[f,d]=a[c%a.length],h=Fp(f-l,u-d),m=t===10?1.34:0,y=(l+f)*.5+m*So(h),g=(u+d)*.5-m*Mo(h),p=If(i,t,n,1.13,y,g,h,"dorm");p&&(p.facade={x:y,y:g}),e.push(p)}if(i.id==="qianwei"){let t=23.6*Lf/180;e.push(If(i,42,"\u6674\u65E5\u8863\u820D",.55,-23.2305+.45*Mo(t)-41.6*So(t),-150.4915+.45*So(t)+41.6*Mo(t),t-Lf/2,"tailor"))}return e.filter(Boolean)}function Up(i,e,t,n){let s,r=3.6;for(let a of i.entries){if(a.k!=="dorm")continue;let[,o,c,l,u]=i.data.buildings[a.building-1];if(e<o-4||e>l+4||t<c-4||t>u+4)continue;let f=i.places.buildings[a.building-1][0],[d,h]=f.at(-1);for(let[m,y]of f){let g=m-d,p=y-h,x=Math.max(0,Math.min(1,((e-d)*g+(t-h)*p)/(g*g+p*p||1))),v=d+g*x-e,_=h+p*x-t,w=fb(v,_);w<r&&(v*Mo(n)+_*So(n)>.29*w||w<1.25)&&i.collision.clear(e,t,e+v*.6,t+_*.6)&&(s=a,r=w),d=m,h=y}}return s}var C0=0,vh=1,P0=2;var Pr=1,I0=2,Ba=3,$i=0,Dn=1,Wt=2,Ir=0,za=1,yh=2,_h=3,Mh=4,L0=5;var Lr=100,D0=101,N0=102,F0=103,k0=104,U0=200,O0=201,B0=202,z0=203,Sh=204,wh=205,G0=206,V0=207,H0=208,W0=209,q0=210,X0=211,j0=212,K0=213,Y0=214,Tl=0,Al=1,El=2,Ma=3,Rl=4,Cl=5,Pl=6,Il=7,iu=0,J0=1,Z0=2,es=0,Th=1,Ah=2,Eh=3,Rh=4,Ch=5,Ph=6,Ih=7,ah="attached",Q0="detached",Lh=300,Dr=301,Ga=302,su=303,ru=304,Ti=1e3,Si=1001,Sa=1002,hn=1003,au=1004;var Nr=1005;var At=1006,Va=1007;var Vn=1008,Dh=1008,ai=1009,Nh=1010,Fh=1011,Ha=1012,ou=1013,mi=1014,gi=1015,Ui=1016,cu=1017,lu=1018,Fr=1020,kh=35902,Uh=35899,Oh=1021,Bh=1022,oi=1023,vs=1026,Cs=1027,uu=1028,fu=1029,Js=1030,hu=1031;var du=1033,uc=33776,fc=33777,hc=33778,dc=33779,pu=35840,mu=35841,gu=35842,bu=35843,xu=36196,vu=37492,yu=37496,_u=37488,Mu=37489,pc=37490,Su=37491,wu=37808,Tu=37809,Au=37810,Eu=37811,Ru=37812,Cu=37813,Pu=37814,Iu=37815,Lu=37816,Du=37817,Nu=37818,Fu=37819,ku=37820,Uu=37821,Ou=36492,Bu=36494,zu=36495,Gu=36283,Vu=36284,mc=36285,Hu=36286;var Mr=2300,Sr=2301,Sl=2302,oh=2303,ch=2400,lh=2401,uh=2402,$0=2500;var zh=0,gc=1,Wa=2,em=3200;var bc=0,tm=1,Ps="",jt="srgb",Yn="srgb-linear",Uo="linear",Rt="srgb";var wl=7680;var nm=519,im=512,sm=513,rm=514,Gh=515,am=516,om=517,Vh=518,Hh=519,Wh=35044,ei=35048;var qh="300 es",wi=2e3,wa=2001;function hb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function db(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cm(){let i=Ta("canvas");return i.style.display="block",i}var Op={},Aa=null;function Oo(...i){let e="THREE."+i.shift();Aa?Aa("log",e,...i):console.log(e,...i)}function lm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=lm(i);let e="THREE."+i.shift();if(Aa)Aa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=lm(i);let e="THREE."+i.shift();if(Aa)Aa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _r(...i){let e=i.join(" ");e in Op||(Op[e]=!0,Ze(...i))}function um(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fm={[Tl]:Tl,[El]:Pl,[Rl]:Rl,[Ma]:Cl,[Al]:Al,[Pl]:El,[Il]:Il,[Cl]:Ma},Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bp=1234567,Do=Math.PI/180,wr=180/Math.PI;function ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function Xh(i,e){return(i%e+e)%e}function pb(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function mb(i,e,t){return i!==e?(t-i)/(e-i):0}function No(i,e,t){return(1-t)*i+t*e}function gb(i,e,t,n){return No(i,e,1-Math.exp(-t*n))}function bb(i,e=1){return e-Math.abs(Xh(i,e*2)-e)}function xb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _b(i,e){return i+Math.random()*(e-i)}function Mb(i){return i*(.5-Math.random())}function Sb(i){i!==void 0&&(Bp=i);let e=Bp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wb(i){return i*Do}function Tb(i){return i*wr}function Ab(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Eb(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rb(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),h=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*f,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*f,o*l);break;case"ZXZ":i.set(c*f,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*m,c*h,o*l);break;case"YXY":i.set(c*h,o*u,c*m,o*l);break;case"ZYZ":i.set(c*m,c*h,o*u,o*l);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kh(i,e){if(e.constructor===Float32Array)return i;let t=Wu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yh(i,e){if(e.constructor===Float32Array)return i;let t=Wu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var qu={DEG2RAD:Do,RAD2DEG:wr,generateUUID:ts,clamp:gt,euclideanModulo:Xh,mapLinear:pb,inverseLerp:mb,lerp:No,damp:gb,pingpong:bb,smoothstep:xb,smootherstep:vb,randInt:yb,randFloat:_b,randFloatSpread:Mb,seededRandom:Sb,degToRad:wb,radToDeg:Tb,isPowerOfTwo:Ab,ceilPowerOfTwo:Eb,floorPowerOfTwo:jh,setQuaternionFromProperEuler:Rb,normalize:Yh,denormalize:Kh},He=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],h=r[a+1],m=r[a+2],y=r[a+3];if(f!==y||c!==d||l!==h||u!==m){let g=c*d+l*h+u*m+f*y;g<0&&(d=-d,h=-h,m=-m,y=-y,g=-g);let p=1-o;if(g<.9995){let x=Math.acos(g),v=Math.sin(x);p=Math.sin(p*x)/v,o=Math.sin(o*x)/v,c=c*p+d*o,l=l*p+h*o,u=u*p+m*o,f=f*p+y*o}else{c=c*p+d*o,l=l*p+h*o,u=u*p+m*o,f=f*p+y*o;let x=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=x,l*=x,u*=x,f*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a],d=r[a+1],h=r[a+2],m=r[a+3];return e[t]=o*m+u*f+c*h-l*d,e[t+1]=c*m+u*d+l*f-o*h,e[t+2]=l*m+u*h+o*d-c*f,e[t+3]=u*m-o*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),f=o(r/2),d=c(n/2),h=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*u*f+l*h*m,this._y=l*h*f-d*u*m,this._z=l*u*m+d*h*f,this._w=l*u*f-d*h*m;break;case"YXZ":this._x=d*u*f+l*h*m,this._y=l*h*f-d*u*m,this._z=l*u*m-d*h*f,this._w=l*u*f+d*h*m;break;case"ZXY":this._x=d*u*f-l*h*m,this._y=l*h*f+d*u*m,this._z=l*u*m+d*h*f,this._w=l*u*f-d*h*m;break;case"ZYX":this._x=d*u*f-l*h*m,this._y=l*h*f+d*u*m,this._z=l*u*m-d*h*f,this._w=l*u*f+d*h*m;break;case"YZX":this._x=d*u*f+l*h*m,this._y=l*h*f+d*u*m,this._z=l*u*m-d*h*f,this._w=l*u*f-d*h*m;break;case"XZY":this._x=d*u*f-l*h*m,this._y=l*h*f-d*u*m,this._z=l*u*m+d*h*f,this._w=l*u*f+d*h*m;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=n+o+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(a-s)*h}else if(n>o&&n>f){let h=2*Math.sqrt(1+n-o-f);this._w=(u-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+l)/h}else if(o>f){let h=2*Math.sqrt(1+o-n-f);this._w=(r-l)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-n-o);this._w=(a-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*u,this.y=n+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Df.copy(this).projectOnVector(e),this.sub(Df)}reflect(e){return this.sub(Df.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Df=new G,zp=new Gt,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],h=n[5],m=n[8],y=s[0],g=s[3],p=s[6],x=s[1],v=s[4],_=s[7],w=s[2],M=s[5],b=s[8];return r[0]=a*y+o*x+c*w,r[3]=a*g+o*v+c*M,r[6]=a*p+o*_+c*b,r[1]=l*y+u*x+f*w,r[4]=l*g+u*v+f*M,r[7]=l*p+u*_+f*b,r[2]=d*y+h*x+m*w,r[5]=d*g+h*v+m*M,r[8]=d*p+h*_+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,d=o*c-u*r,h=l*r-a*c,m=t*f+n*d+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(s*l-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=h*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return _r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nf.makeScale(e,t)),this}rotate(e){return _r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nf.makeRotation(-e)),this}translate(e,t){return _r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nf=new rt,Gp=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vp=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cb(){let i={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=_a(s.r),s.g=_a(s.g),s.b=_a(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yn]:{primaries:e,whitePoint:n,transfer:Uo,toXYZ:Gp,fromXYZ:Vp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Gp,fromXYZ:Vp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var mt=Cb();function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _a(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var oa,Ll=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{oa===void 0&&(oa=Ta("canvas")),oa.width=e.width,oa.height=e.height;let s=oa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=oa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ta("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xs(t[n]/255)*255):t[n]=xs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pb=0,Ea=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ff(s[a].image)):r.push(Ff(s[a]))}else r=Ff(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ff(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Ib=0,kf=new G,yn=class i extends Yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Si,s=Si,r=At,a=Vn,o=oi,c=ai,l=i.DEFAULT_ANISOTROPY,u=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=ts(),this.name="",this.source=new Ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kf).x}get height(){return this.source.getSize(kf).y}get depth(){return this.source.getSize(kf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Lh;yn.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],m=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(h+1)/2,w=(p+1)/2,M=(u+d)/4,b=(f+y)/4,S=(m+g)/4;return v>_&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=b/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=b/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-y)/x,this.z=(d-u)/x,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dl=class extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ea(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bo=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,f,d,h,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,f,d,h,m,y,g)}set(e,t,n,s,r,a,o,c,l,u,f,d,h,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ca.setFromMatrixColumn(e,0).length(),r=1/ca.setFromMatrixColumn(e,1).length(),a=1/ca.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,h=a*f,m=o*u,y=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+m*l,t[5]=d-y*l,t[9]=-o*c,t[2]=y-d*l,t[6]=m+h*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,h=c*f,m=l*u,y=l*f;t[0]=d+y*o,t[4]=m*o-h,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=h*o-m,t[6]=y+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,h=c*f,m=l*u,y=l*f;t[0]=d-y*o,t[4]=-a*f,t[8]=m+h*o,t[1]=h+m*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,h=a*f,m=o*u,y=o*f;t[0]=c*u,t[4]=m*l-h,t[8]=d*l+y,t[1]=c*f,t[5]=y*l+d,t[9]=h*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,h=a*l,m=o*c,y=o*l;t[0]=c*u,t[4]=y-d*f,t[8]=m*f+h,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=h*f+m,t[10]=d-y*f}else if(e.order==="XZY"){let d=a*c,h=a*l,m=o*c,y=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+y,t[5]=a*u,t[9]=h*f-m,t[2]=m*f-h,t[6]=o*u,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lb,e,Db)}lookAt(e,t,n){let s=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Gs.crossVectors(n,fi),Gs.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Gs.crossVectors(n,fi)),Gs.normalize(),Qc.crossVectors(fi,Gs),s[0]=Gs.x,s[4]=Qc.x,s[8]=fi.x,s[1]=Gs.y,s[5]=Qc.y,s[9]=fi.y,s[2]=Gs.z,s[6]=Qc.z,s[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],h=n[13],m=n[2],y=n[6],g=n[10],p=n[14],x=n[3],v=n[7],_=n[11],w=n[15],M=s[0],b=s[4],S=s[8],A=s[12],E=s[1],T=s[5],P=s[9],F=s[13],C=s[2],k=s[6],V=s[10],N=s[14],O=s[3],B=s[7],z=s[11],W=s[15];return r[0]=a*M+o*E+c*C+l*O,r[4]=a*b+o*T+c*k+l*B,r[8]=a*S+o*P+c*V+l*z,r[12]=a*A+o*F+c*N+l*W,r[1]=u*M+f*E+d*C+h*O,r[5]=u*b+f*T+d*k+h*B,r[9]=u*S+f*P+d*V+h*z,r[13]=u*A+f*F+d*N+h*W,r[2]=m*M+y*E+g*C+p*O,r[6]=m*b+y*T+g*k+p*B,r[10]=m*S+y*P+g*V+p*z,r[14]=m*A+y*F+g*N+p*W,r[3]=x*M+v*E+_*C+w*O,r[7]=x*b+v*T+_*k+w*B,r[11]=x*S+v*P+_*V+w*z,r[15]=x*A+v*F+_*N+w*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],m=e[3],y=e[7],g=e[11],p=e[15],x=c*h-l*d,v=o*h-l*f,_=o*d-c*f,w=a*h-l*u,M=a*d-c*u,b=a*f-o*u;return t*(y*x-g*v+p*_)-n*(m*x-g*w+p*M)+s*(m*v-y*w+p*b)-r*(m*_-y*M+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],m=e[12],y=e[13],g=e[14],p=e[15],x=t*o-n*a,v=t*c-s*a,_=t*l-r*a,w=n*c-s*o,M=n*l-r*o,b=s*l-r*c,S=u*y-f*m,A=u*g-d*m,E=u*p-h*m,T=f*g-d*y,P=f*p-h*y,F=d*p-h*g,C=x*F-v*P+_*T+w*E-M*A+b*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/C;return e[0]=(o*F-c*P+l*T)*k,e[1]=(s*P-n*F-r*T)*k,e[2]=(y*b-g*M+p*w)*k,e[3]=(d*M-f*b-h*w)*k,e[4]=(c*E-a*F-l*A)*k,e[5]=(t*F-s*E+r*A)*k,e[6]=(g*_-m*b-p*v)*k,e[7]=(u*b-d*_+h*v)*k,e[8]=(a*P-o*E+l*S)*k,e[9]=(n*E-t*P-r*S)*k,e[10]=(m*M-y*_+p*x)*k,e[11]=(f*_-u*M-h*x)*k,e[12]=(o*A-a*T-c*S)*k,e[13]=(t*T-n*A+s*S)*k,e[14]=(y*v-m*w-g*x)*k,e[15]=(u*w-f*v+d*x)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,f=o+o,d=r*l,h=r*u,m=r*f,y=a*u,g=a*f,p=o*f,x=c*l,v=c*u,_=c*f,w=n.x,M=n.y,b=n.z;return s[0]=(1-(y+p))*w,s[1]=(h+_)*w,s[2]=(m-v)*w,s[3]=0,s[4]=(h-_)*M,s[5]=(1-(d+p))*M,s[6]=(g+x)*M,s[7]=0,s[8]=(m+v)*b,s[9]=(g-x)*b,s[10]=(1-(d+y))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ca.set(s[0],s[1],s[2]).length(),o=ca.set(s[4],s[5],s[6]).length(),c=ca.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Di.copy(this);let l=1/a,u=1/o,f=1/c;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=u,Di.elements[5]*=u,Di.elements[6]*=u,Di.elements[8]*=f,Di.elements[9]*=f,Di.elements[10]*=f,t.setFromRotationMatrix(Di),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=wi,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),m,y;if(c)m=r/(a-r),y=a*r/(a-r);else if(o===wi)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===wa)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=wi,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s),m,y;if(c)m=1/(a-r),y=a/(a-r);else if(o===wi)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===wa)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ca=new G,Di=new Be,Lb=new G(0,0,0),Db=new G(1,1,1),Gs=new G,Qc=new G,fi=new G,Hp=new Be,Wp=new Gt,ii=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wp.setFromEuler(this),this.setFromQuaternion(Wp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nb=0,qp=new G,la=new Gt,hs=new Be,$c=new G,wo=new G,Fb=new G,kb=new Gt,Xp=new G(1,0,0),jp=new G(0,1,0),Kp=new G(0,0,1),Yp={type:"added"},Ub={type:"removed"},ua={type:"childadded",child:null},Uf={type:"childremoved",child:null},Ut=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nb++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new ii,n=new Gt,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new rt}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.multiply(la),this}rotateOnWorldAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.premultiply(la),this}rotateX(e){return this.rotateOnAxis(Xp,e)}rotateY(e){return this.rotateOnAxis(jp,e)}rotateZ(e){return this.rotateOnAxis(Kp,e)}translateOnAxis(e,t){return qp.copy(e).applyQuaternion(this.quaternion),this.position.add(qp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xp,e)}translateY(e){return this.translateOnAxis(jp,e)}translateZ(e){return this.translateOnAxis(Kp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$c.copy(e):$c.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(wo,$c,this.up):hs.lookAt($c,wo,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),la.setFromRotationMatrix(hs),this.quaternion.premultiply(la.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yp),ua.child=e,this.dispatchEvent(ua),ua.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ub),Uf.child=e,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yp),ua.child=e,this.dispatchEvent(ua),ua.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,Fb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,kb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ut.DEFAULT_UP=new G(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Lt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ob={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,m=.005;l.inputState.pinching&&d>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ob)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},el={h:0,s:0,l:0};function Of(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Xh(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Of(a,r,e+1/3),this.g=Of(a,r,e),this.b=Of(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=hm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return mt.workingToColorSpace(On.copy(this),e),Math.round(gt(On.r*255,0,255))*65536+Math.round(gt(On.g*255,0,255))*256+Math.round(gt(On.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(On.copy(this),t);let n=On.r,s=On.g,r=On.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=jt){mt.workingToColorSpace(On.copy(this),e);let t=On.r,n=On.g,s=On.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vs),this.setHSL(Vs.h+e,Vs.s+t,Vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vs),e.getHSL(el);let n=No(Vs.h,el.h,t),s=No(Vs.s,el.s,t),r=No(Vs.l,el.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Ge;Ge.NAMES=hm;var zo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ys=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new G,ds=new G,Bf=new G,ps=new G,fa=new G,ha=new G,Jp=new G,zf=new G,Gf=new G,Vf=new G,Hf=new Dt,Wf=new Dt,qf=new Dt,js=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ni.subVectors(s,t),ds.subVectors(n,t),Bf.subVectors(e,t);let a=Ni.dot(Ni),o=Ni.dot(ds),c=Ni.dot(Bf),l=ds.dot(ds),u=ds.dot(Bf),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(l*c-o*u)*d,m=(a*u-o*c)*d;return r.set(1-h-m,m,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ps.x),c.addScaledVector(a,ps.y),c.addScaledVector(o,ps.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Hf.setScalar(0),Wf.setScalar(0),qf.setScalar(0),Hf.fromBufferAttribute(e,t),Wf.fromBufferAttribute(e,n),qf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Hf,r.x),a.addScaledVector(Wf,r.y),a.addScaledVector(qf,r.z),a}static isFrontFacing(e,t,n,s){return Ni.subVectors(n,t),ds.subVectors(e,t),Ni.cross(ds).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Ni.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;fa.subVectors(s,n),ha.subVectors(r,n),zf.subVectors(e,n);let c=fa.dot(zf),l=ha.dot(zf);if(c<=0&&l<=0)return t.copy(n);Gf.subVectors(e,s);let u=fa.dot(Gf),f=ha.dot(Gf);if(u>=0&&f<=u)return t.copy(s);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(fa,a);Vf.subVectors(e,r);let h=fa.dot(Vf),m=ha.dot(Vf);if(m>=0&&h<=m)return t.copy(r);let y=h*l-c*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(ha,o);let g=u*m-h*f;if(g<=0&&f-u>=0&&h-m>=0)return Jp.subVectors(r,s),o=(f-u)/(f-u+(h-m)),t.copy(s).addScaledVector(Jp,o);let p=1/(g+y+d);return a=y*p,o=d*p,t.copy(n).addScaledVector(fa,a).addScaledVector(ha,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)),tl.applyMatrix4(e.matrixWorld),this.union(tl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),nl.subVectors(this.max,To),da.subVectors(e.a,To),pa.subVectors(e.b,To),ma.subVectors(e.c,To),Hs.subVectors(pa,da),Ws.subVectors(ma,pa),br.subVectors(da,ma);let t=[0,-Hs.z,Hs.y,0,-Ws.z,Ws.y,0,-br.z,br.y,Hs.z,0,-Hs.x,Ws.z,0,-Ws.x,br.z,0,-br.x,-Hs.y,Hs.x,0,-Ws.y,Ws.x,0,-br.y,br.x,0];return!Xf(t,da,pa,ma,nl)||(t=[1,0,0,0,1,0,0,0,1],!Xf(t,da,pa,ma,nl))?!1:(il.crossVectors(Hs,Ws),t=[il.x,il.y,il.z],Xf(t,da,pa,ma,nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new G,new G,new G,new G,new G,new G,new G,new G],Fi=new G,tl=new pn,da=new G,pa=new G,ma=new G,Hs=new G,Ws=new G,br=new G,To=new G,nl=new G,il=new G,xr=new G;function Xf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xr.fromArray(i,r);let o=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),c=e.dot(xr),l=t.dot(xr),u=n.dot(xr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var dn=new G,sl=new He,Bb=0,zt=class extends Yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wh,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=e!==void 0?Wu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sl.fromBufferAttribute(this,t),sl.applyMatrix3(e),this.setXY(t,sl.x,sl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yh(e,this.array)}};var Go=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vo=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},zb=new pn,Ao=new G,jf=new G,on=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(jf)),this.expandByPoint(Ao.copy(e.center).sub(jf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gb=0,Mi=new Be,Kf=new Ut,ga=new G,hi=new pn,Eo=new pn,En=new G,bt=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gb++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hb(e)?Vo:Go)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return Kf.lookAt(e),Kf.updateMatrix(),this.applyMatrix4(Kf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Eo.setFromBufferAttribute(o),this.morphTargetsRelative?(En.addVectors(hi.min,Eo.min),hi.expandByPoint(En),En.addVectors(hi.max,Eo.max),hi.expandByPoint(En)):(hi.expandByPoint(Eo.min),hi.expandByPoint(Eo.max))}hi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)En.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(En));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)En.fromBufferAttribute(o,l),c&&(ga.fromBufferAttribute(e,l),En.add(ga)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new G,c[A]=new G;let u=new G,f=new G,d=new G,h=new He,m=new He,y=new He,g=new G,p=new G;function x(A,E,T){l[A]=l[E]=l[T]=1,u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,T),h.fromBufferAttribute(r,A),m.fromBufferAttribute(r,E),y.fromBufferAttribute(r,T),f.sub(u),d.sub(u),m.sub(h),y.sub(h);let P=1/(m.x*y.y-y.x*m.y);isFinite(P)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(P),p.copy(d).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(P),o[A].add(g),o[E].add(g),o[T].add(g),c[A].add(p),c[E].add(p),c[T].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,E=v.length;A<E;++A){let T=v[A],P=T.start,F=T.count;for(let C=P,k=P+F;C<k;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new G,w=new G,M=new G,b=new G;function S(A){M.fromBufferAttribute(s,A),b.copy(M);let E=o[A];_.copy(E),_.sub(M.multiplyScalar(M.dot(E))).normalize(),w.crossVectors(b,E);let P=w.dot(c[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,P)}for(let A=0,E=n.count;A<E;++A)l[A]&&S(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,u=new G,f=new G;if(e)for(let d=0,h=e.count;d<h;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,d=new l.constructor(c.length*u),h=0,m=0;for(let y=0,g=c.length;y<g;y++){o.isInterleavedBufferAttribute?h=c[y]*o.data.stride+o.offset:h=c[y]*u;for(let p=0;p<u;p++)d[m++]=l[h++]}return new zt(d,u,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=e(d,n);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wh,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ts()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Kn=new G,Ia=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Wu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yh(e,this.data.array)}},Yf=new G,Vb=new G,Hb=new rt,di=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yf.subVectors(n,t).cross(Vb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Yf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hb.getNormalMatrix(e),s=this.coplanarPoint(Yf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wb=0,Jn=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wb++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=za,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=wh,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wl,this.stencilZFail=wl,this.stencilZPass=wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gs=new G,Jf=new G,rl=new G,al=new G,Ks=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jf.copy(e).add(t).multiplyScalar(.5),rl.copy(t).sub(e).normalize(),al.copy(this.origin).sub(Jf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(rl),o=al.dot(this.direction),c=-al.dot(rl),l=al.lengthSq(),u=Math.abs(1-a*a),f,d,h,m;if(u>0)if(f=a*c-o,d=a*o-c,m=r*u,f>=0)if(d>=-m)if(d<=m){let y=1/u;f*=y,d*=y,h=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jf).addScaledVector(rl,d),h}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),s=gs.dot(gs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-a.x,d=e.y-a.y,h=e.z-a.z,m=t.x-a.x,y=t.y-a.y,g=t.z-a.z,p=n.x-a.x,x=n.y-a.y,v=n.z-a.z,_=Math.abs(c),w=Math.abs(l),M=Math.abs(u),b,S,A,E,T,P,F,C,k,V,N,O;if(_>=w&&_>=M?(A=c,P=f,k=m,O=p,c>=0?(b=l,S=u,E=d,T=h,F=y,C=g,V=x,N=v):(b=u,S=l,E=h,T=d,F=g,C=y,V=v,N=x)):w>=M?(A=l,P=d,k=y,O=x,l>=0?(b=u,S=c,E=h,T=f,F=g,C=m,V=v,N=p):(b=c,S=u,E=f,T=h,F=m,C=g,V=p,N=v)):(A=u,P=h,k=g,O=v,u>=0?(b=c,S=l,E=f,T=d,F=m,C=y,V=p,N=x):(b=l,S=c,E=d,T=f,F=y,C=m,V=x,N=p)),A===0)return null;let B=b/A,z=S/A,W=1/A,$=E-B*P,oe=T-z*P,Y=F-B*k,J=C-z*k,X=V-B*O,he=N-z*O,ee=X*J-he*Y,ge=$*he-oe*X,de=Y*oe-J*$;if(s){if(ee<0||ge<0||de<0)return null}else if((ee<0||ge<0||de<0)&&(ee>0||ge>0||de>0))return null;let ie=ee+ge+de;if(ie===0)return null;let Ee=W*(ee*P+ge*k+de*O);return(ie>0?Ee<0:Ee>0)?null:this.at(Ee/ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qp=new Be,vr=new Ks,ol=new on,$p=new G,cl=new G,ll=new G,ul=new G,Zf=new G,fl=new G,e0=new G,hl=new G,_t=class extends Ut{constructor(e=new bt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){fl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],f=r[c];u!==0&&(Zf.fromBufferAttribute(f,e),a?fl.addScaledVector(Zf,u):fl.addScaledVector(Zf.sub(t),u))}t.add(fl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),vr.copy(e.ray).recast(e.near),!(ol.containsPoint(vr.origin)===!1&&(vr.intersectSphere(ol,$p)===null||vr.origin.distanceToSquared($p)>(e.far-e.near)**2))&&(Qp.copy(r).invert(),vr.copy(e.ray).applyMatrix4(Qp),!(n.boundingBox!==null&&vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=a[g.materialIndex],x=Math.max(g.start,h.start),v=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let _=x,w=v;_<w;_+=3){let M=o.getX(_),b=o.getX(_+1),S=o.getX(_+2);s=dl(this,p,e,n,l,u,f,M,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let g=m,p=y;g<p;g+=3){let x=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);s=dl(this,a,e,n,l,u,f,x,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=a[g.materialIndex],x=Math.max(g.start,h.start),v=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let _=x,w=v;_<w;_+=3){let M=_,b=_+1,S=_+2;s=dl(this,p,e,n,l,u,f,M,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,h.start),y=Math.min(c.count,h.start+h.count);for(let g=m,p=y;g<p;g+=3){let x=g,v=g+1,_=g+2;s=dl(this,a,e,n,l,u,f,x,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function qb(i,e,t,n,s,r,a,o){let c;if(e.side===Dn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===$i,o),c===null)return null;hl.copy(o),hl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(hl);return l<t.near||l>t.far?null:{distance:l,point:hl.clone(),object:i}}function dl(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,cl),i.getVertexPosition(c,ll),i.getVertexPosition(l,ul);let u=qb(i,e,t,n,cl,ll,ul,e0);if(u){let f=new G;js.getBarycoord(e0,cl,ll,ul,f),s&&(u.uv=js.getInterpolatedAttribute(s,o,c,l,f,new He)),r&&(u.uv1=js.getInterpolatedAttribute(r,o,c,l,f,new He)),a&&(u.normal=js.getInterpolatedAttribute(a,o,c,l,f,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new G,materialIndex:0};js.getNormal(cl,ll,ul,d.normal),u.face=d,u.barycoord=f}return u}var Ro=new Dt,t0=new Dt,n0=new Dt,Xb=new Dt,i0=new Be,pl=new G,Qf=new on,s0=new Be,$f=new Ks,Ho=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pl),this.boundingBox.expandByPoint(pl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new on),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pl),this.boundingSphere.expandByPoint(pl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qf.copy(this.boundingSphere),Qf.applyMatrix4(s),e.ray.intersectsSphere(Qf)!==!1&&(s0.copy(s).invert(),$f.copy(e.ray).applyMatrix4(s0),!(this.boundingBox!==null&&$f.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$f)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Q0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;t0.fromBufferAttribute(s.attributes.skinIndex,e),n0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ro.copy(t),t.set(0,0,0,0)):(Ro.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ro.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=n0.getComponent(r);if(a!==0){let o=t0.getComponent(r);i0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Xb.copy(Ro).applyMatrix4(i0),a)}}return t.isVector4&&(t.w=Ro.w),t.applyMatrix4(this.bindMatrixInverse)}},La=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bn=class extends yn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=hn,u=hn,f,d){super(null,a,o,c,l,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},r0=new Be,jb=new Be,Wo=class i{constructor(e=[],t=[]){this.uuid=ts(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:jb;r0.multiplyMatrices(o,t[r]),r0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Bn(t,e,e,oi,gi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ze("Skeleton: No bone found with UUID:",r),a=new La),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},zn=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ba=new Be,a0=new Be,ml=[],o0=new pn,Kb=new Be,Co=new _t,Po=new on,Qt=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ba),o0.copy(e.boundingBox).applyMatrix4(ba),this.boundingBox.union(o0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new on),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ba),Po.copy(e.boundingSphere).applyMatrix4(ba),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ba),a0.multiplyMatrices(n,ba),Co.matrixWorld=a0,Co.raycast(e,ml);for(let a=0,o=ml.length;a<o;a++){let c=ml[a];c.instanceId=r,c.object=this,t.push(c)}ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bn(new Float32Array(s*this.count),s,this.count,uu,gi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yr=new on,Yb=new He(.5,.5),gl=new G,si=class{constructor(e=new di,t=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],d=r[6],h=r[7],m=r[8],y=r[9],g=r[10],p=r[11],x=r[12],v=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-a,h-u,p-m,w-x).normalize(),s[1].setComponents(l+a,h+u,p+m,w+x).normalize(),s[2].setComponents(l+o,h+f,p+y,w+v).normalize(),s[3].setComponents(l-o,h-f,p-y,w-v).normalize(),n)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(l-c,h-d,p-g,w-_).normalize();else if(s[4].setComponents(l-c,h-d,p-g,w-_).normalize(),t===wi)s[5].setComponents(l+c,h+d,p+g,w+_).normalize();else if(t===wa)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){yr.center.set(0,0,0);let t=Yb.distanceTo(e.center);return yr.radius=.7071067811865476+t,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(gl.x=s.normal.x>0?e.max.x:e.min.x,gl.y=s.normal.y>0?e.max.y:e.min.y,gl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},c0=new Be,Fl=class i{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];c0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new si),n[s].setFromProjectionMatrix(c0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new si),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Da=class extends Jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},kl=new G,Ul=new G,l0=new Be,Io=new Ks,bl=new on,eh=new G,u0=new G,Tr=class extends Ut{constructor(e=new bt,t=new Da){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)kl.fromBufferAttribute(t,s-1),Ul.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=kl.distanceTo(Ul);e.setAttribute("lineDistance",new tt(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,e.ray.intersectsSphere(bl)===!1)return;l0.copy(s).invert(),Io.copy(e.ray).applyMatrix4(l0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let y=h,g=m-1;y<g;y+=l){let p=u.getX(y),x=u.getX(y+1),v=xl(this,e,Io,c,p,x,y);v&&t.push(v)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(h),p=xl(this,e,Io,c,y,g,m-1);p&&t.push(p)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let y=h,g=m-1;y<g;y+=l){let p=xl(this,e,Io,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=xl(this,e,Io,c,m-1,h,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(kl.fromBufferAttribute(o,s),Ul.fromBufferAttribute(o,r),t.distanceSqToSegment(kl,Ul,eh,u0)>n)return;eh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(eh);if(!(l<e.near||l>e.far))return{distance:l,point:u0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var f0=new G,h0=new G,qo=class extends Tr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)f0.fromBufferAttribute(t,s),h0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+f0.distanceTo(h0);e.setAttribute("lineDistance",new tt(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xo=class extends Tr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Na=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},d0=new Be,fh=new Ks,vl=new on,yl=new G,jo=class extends Ut{constructor(e=new bt,t=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(s),vl.radius+=r,e.ray.intersectsSphere(vl)===!1)return;d0.copy(s).invert(),fh.copy(e.ray).applyMatrix4(d0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),h=Math.min(l.count,a.start+a.count);for(let m=d,y=h;m<y;m++){let g=l.getX(m);yl.fromBufferAttribute(f,g),p0(yl,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let m=d,y=h;m<y;m++)yl.fromBufferAttribute(f,m),p0(yl,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function p0(i,e,t,n,s,r,a){let o=fh.distanceSqToPoint(i);if(o<t){let c=new G;fh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ko=class extends yn{constructor(e=[],t=Dr,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_s=class extends yn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends yn{constructor(e,t,n=mi,s,r,a,o=hn,c=hn,l,u=vs,f=1){if(u!==vs&&u!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Yo=class extends ki{constructor(e,t=mi,n=Dr,s,r,a=hn,o=hn,c,l=vs){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jo=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rn=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],d=0,h=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(f,2));function m(y,g,p,x,v,_,w,M,b,S,A){let E=_/b,T=w/S,P=_/2,F=w/2,C=M/2,k=b+1,V=S+1,N=0,O=0,B=new G;for(let z=0;z<V;z++){let W=z*T-F;for(let $=0;$<k;$++){let oe=$*E-P;B[y]=oe*x,B[g]=W*v,B[p]=C,l.push(B.x,B.y,B.z),B[y]=0,B[g]=0,B[p]=M>0?1:-1,u.push(B.x,B.y,B.z),f.push($/b),f.push(1-z/S),N+=1}}for(let z=0;z<S;z++)for(let W=0;W<b;W++){let $=d+W+k*z,oe=d+W+k*(z+1),Y=d+(W+1)+k*(z+1),J=d+(W+1)+k*z;c.push($,oe,J),c.push(oe,Y,J),O+=6}o.addGroup(h,O,A),h+=O,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Zo=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new G,u=new He;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let h=n+f/t*s;l.x=e*Math.cos(h),l.y=e*Math.sin(h),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zn=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],m=0,y=[],g=n/2,p=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(h,2));function x(){let _=new G,w=new G,M=0,b=(t-e)/n;for(let S=0;S<=r;S++){let A=[],E=S/r,T=E*(t-e)+e;for(let P=0;P<=s;P++){let F=P/s,C=F*c+o,k=Math.sin(C),V=Math.cos(C);w.x=T*k,w.y=-E*n+g,w.z=T*V,f.push(w.x,w.y,w.z),_.set(k,b,V).normalize(),d.push(_.x,_.y,_.z),h.push(F,1-E),A.push(m++)}y.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let E=y[A][S],T=y[A+1][S],P=y[A+1][S+1],F=y[A][S+1];(e>0||A!==0)&&(u.push(E,T,F),M+=3),(t>0||A!==r-1)&&(u.push(T,P,F),M+=3)}l.addGroup(p,M,0),p+=M}function v(_){let w=m,M=new He,b=new G,S=0,A=_===!0?e:t,E=_===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,g*E,0),d.push(0,E,0),h.push(.5,.5),m++;let T=m;for(let P=0;P<=s;P++){let C=P/s*c+o,k=Math.cos(C),V=Math.sin(C);b.x=A*V,b.y=g*E,b.z=A*k,f.push(b.x,b.y,b.z),d.push(0,E,0),M.x=k*.5+.5,M.y=V*.5*E+.5,h.push(M.x,M.y),m++}for(let P=0;P<s;P++){let F=w+P,C=T+P;_===!0?u.push(C,C+1,F):u.push(C+1,C,F),S+=3}l.addGroup(p,S,_===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ol=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let v=new G,_=new G,w=new G;for(let M=0;M<t.length;M+=3)h(t[M+0],v),h(t[M+1],_),h(t[M+2],w),c(v,_,w,x)}function c(x,v,_,w){let M=w+1,b=[];for(let S=0;S<=M;S++){b[S]=[];let A=x.clone().lerp(_,S/M),E=v.clone().lerp(_,S/M),T=M-S;for(let P=0;P<=T;P++)P===0&&S===M?b[S][P]=A:b[S][P]=A.clone().lerp(E,P/T)}for(let S=0;S<M;S++)for(let A=0;A<2*(M-S)-1;A++){let E=Math.floor(A/2);A%2===0?(d(b[S][E+1]),d(b[S+1][E]),d(b[S][E])):(d(b[S][E+1]),d(b[S+1][E+1]),d(b[S+1][E]))}}function l(x){let v=new G;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(x),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let x=new G;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let _=g(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;a.push(_,1-w)}m(),f()}function f(){for(let x=0;x<a.length;x+=6){let v=a[x+0],_=a[x+2],w=a[x+4],M=Math.max(v,_,w),b=Math.min(v,_,w);M>.9&&b<.1&&(v<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function h(x,v){let _=x*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function m(){let x=new G,v=new G,_=new G,w=new G,M=new He,b=new He,S=new He;for(let A=0,E=0;A<r.length;A+=9,E+=6){x.set(r[A+0],r[A+1],r[A+2]),v.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),M.set(a[E+0],a[E+1]),b.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),w.copy(x).add(v).add(_).divideScalar(3);let T=g(w);y(M,E+0,x,T),y(b,E+2,v,T),y(S,E+4,_,T)}}function y(x,v,_,w){w<0&&x.x===1&&(a[v]=x.x-1),_.x===0&&_.z===0&&(a[v]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,h=(a-u)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new He:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],o=new G,c=new Be;for(let h=0;h<=e;h++){let m=h/e;s[h]=this.getTangentAt(m,new G)}r[0]=new G,a[0]=new G;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(gt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(o,m))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(gt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],h*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qo=class extends Ai{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new He){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bl=class extends Qo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,f){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,h=(o-a)/u-(c-a)/(u+f)+(c-o)/f;d*=u,h*=u,s(a,o,d,h)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var m0=new G,g0=new G,th=new Jh,nh=new Jh,ih=new Jh,Fa=class extends Ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(g0.subVectors(s[0],s[1]).add(s[0]),l=g0);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(m0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=m0),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),h),y=Math.pow(f.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(u),h);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),th.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,m,y,g),nh.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,m,y,g),ih.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(th.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),nh.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),ih.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(th.calc(c),nh.calc(c),ih.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function b0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Jb(i,e){let t=1-i;return t*t*e}function Zb(i,e){return 2*(1-i)*i*e}function Qb(i,e){return i*i*e}function Fo(i,e,t,n){return Jb(i,e)+Zb(i,t)+Qb(i,n)}function $b(i,e){let t=1-i;return t*t*t*e}function ex(i,e){let t=1-i;return 3*t*t*i*e}function tx(i,e){return 3*(1-i)*i*i*e}function nx(i,e){return i*i*i*e}function ko(i,e,t,n,s){return $b(i,e)+ex(i,t)+tx(i,n)+nx(i,s)}var zl=class extends Ai{constructor(e=new He,t=new He,n=new He,s=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ko(e,s.x,r.x,a.x,o.x),ko(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gl=class extends Ai{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ko(e,s.x,r.x,a.x,o.x),ko(e,s.y,r.y,a.y,o.y),ko(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vl=class extends Ai{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hl=class extends Ai{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends Ai{constructor(e=new He,t=new He,n=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fo(e,s.x,r.x,a.x),Fo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends Ai{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fo(e,s.x,r.x,a.x),Fo(e,s.y,r.y,a.y),Fo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends Ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(b0(o,c.x,l.x,u.x,f.x),b0(o,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new He().fromArray(s))}return this}},ix=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:Fa,CubicBezierCurve:zl,CubicBezierCurve3:Gl,EllipseCurve:Qo,LineCurve:Vl,LineCurve3:Hl,QuadraticBezierCurve:Wl,QuadraticBezierCurve3:$o,SplineCurve:ql});var ec=class i extends Ol{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},mn=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,f=e/o,d=t/c,h=[],m=[],y=[],g=[];for(let p=0;p<u;p++){let x=p*d-a;for(let v=0;v<l;v++){let _=v*f-r;m.push(_,-x,0),y.push(0,0,1),g.push(v/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let v=x+l*p,_=x+l*(p+1),w=x+1+l*(p+1),M=x+1+l*p;h.push(v,_,M),h.push(_,w,M)}this.setIndex(h),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(y,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},tc=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],f=e,d=(t-e)/s,h=new G,m=new He;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let p=r+g/n*a;h.x=f*Math.cos(p),h.y=f*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),m.x=(h.x/t+1)/2,m.y=(h.y/t+1)/2,u.push(m.x,m.y)}f+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let p=0;p<n;p++){let x=p+g,v=x,_=x+n+1,w=x+n+2,M=x+1;o.push(v,_,M),o.push(_,w,M)}}this.setIndex(o),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qn=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new G,d=new G,h=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let x=[],v=p/n,_=a+v*o,w=e*Math.cos(_),M=Math.sqrt(e*e-w*w),b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let A=S/t,E=s+A*r;f.x=-M*Math.cos(E),f.y=w,f.z=M*Math.sin(E),m.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),g.push(A+b,1-v),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let v=u[p][x+1],_=u[p][x],w=u[p+1][x],M=u[p+1][x+1];(p!==0||a>0)&&h.push(v,_,M),(p!==n-1||c<Math.PI)&&h.push(_,w,M)}this.setIndex(h),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(y,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pi=class i extends bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],f=[],d=new G,h=new G,m=new G;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let p=0;p<=s;p++){let x=p/s*r;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),l.push(h.x,h.y,h.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(h,d).normalize(),u.push(m.x,m.y,m.z),f.push(p/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let p=(s+1)*y+g-1,x=(s+1)*(y-1)+g-1,v=(s+1)*(y-1)+g,_=(s+1)*y+g;c.push(p,x,_),c.push(x,v,_)}this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var nc=class i extends bt{constructor(e=new $o(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,c=new G,l=new He,u=new G,f=[],d=[],h=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(h,2));function y(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),x(),p()}function g(v){u=e.getPointAt(v/t,u);let _=a.normals[v],w=a.binormals[v];for(let M=0;M<=s;M++){let b=M/s*Math.PI*2,S=Math.sin(b),A=-Math.cos(b);c.x=A*_.x+S*w.x,c.y=A*_.y+S*w.y,c.z=A*_.z+S*w.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,f.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){let w=(s+1)*(v-1)+(_-1),M=(s+1)*v+(_-1),b=(s+1)*v+_,S=(s+1)*(v-1)+_;m.push(w,M,S),m.push(M,b,S)}}function x(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)l.x=v/t,l.y=_/s,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ix[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function kr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(x0(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(x0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=kr(i[t]);for(let s in n)e[s]=n[s]}return e}function x0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var dm={clone:kr,merge:Hn},rx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rx,this.fragmentShader=ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kr(e.uniforms),this.uniformsGroups=sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xl=class extends Gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ar=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$n=class extends Ar{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _r('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_r('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nt=class extends Jn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=iu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jl=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ox(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function v0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function cx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends Ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lh:r=e,o=2*t-n;break;case uh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lh:a=e,c=2*n-t;break;case uh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,p=-d*g+2*d*y-d*m,x=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,v=(-1-h)*g+(1.5+h)*y+.5*m,_=h*g-h*y;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+x*a[l+w]+v*a[c+w]+_*a[f+w];return r}},Jl=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),f=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*u;return r}},Zl=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ql=class extends Ji{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),y=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*y+a[c+g]*m;return r}let d=o*2,h=e-1;for(let m=0;m!==o;++m){let y=a[l+m],g=a[c+m],p=h*d+m*2,x=f[p],v=f[p+1],_=e*d+m*2,w=u[_],M=u[_+1],b=ux(n,t,x,w,s);r[m]=pm(b,y,v,M,g)}return r}};function pm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function lx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ux(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=pm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=lx(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ri=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xs(t,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xs(e.times,Array),values:Xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Lo(e.settings)&&(n.settings={inTangents:Xs(e.settings.inTangents,Array),outTangents:Xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ql(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case Sr:t=this.InterpolantFactoryMethodLinear;break;case Sl:t=this.InterpolantFactoryMethodSmooth;break;case oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return Sr;case this.InterpolantFactoryMethodSmooth:return Sl;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Lo(this.settings)&&(y0(this.settings.inTangents,e),y0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Lo(this.settings)&&(_0(this.settings.inTangents,e),_0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){st("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){st("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&db(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){st("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,d=f-n,h=f+n;for(let m=0;m!==n;++m){let y=t[f+m];if(y!==t[d+m]||y!==t[h+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let h=0;h!==n;++h)t[d+h]=t[f+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function y0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Sr;var Ms=class extends ri{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Mr;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};ic.prototype.ValueTypeName="color";var Ss=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Ss.prototype.ValueTypeName="number";var $l=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Gt.slerpFlat(r,0,a,l-o,a,l,c);return r}},ws=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}};ws.prototype.ValueTypeName="quaternion";ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends ri{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Mr;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Ys.prototype.ValueTypeName="vector";var sc=class{constructor(e="",t=-1,n=[],s=$0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ts(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(hx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ri.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=ox(c);c=v0(c,1,u),l=v0(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ss(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let f=u[1],d=s[f];d||(s[f]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function fx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ss;case"vector":case"vector2":case"vector3":case"vector4":return Ys;case"color":return ic;case"quaternion":return ws;case"bool":case"boolean":return Ms;case"string":return Ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function hx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=fx(i.type);if(i.times===void 0){let n=[],s=[];cx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Lo(i.settings)&&(t.settings={inTangents:Xs(i.settings.inTangents,Float32Array),outTangents:Xs(i.settings.outTangents,Float32Array)}),t}var Ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(M0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!M0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function M0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var eu=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],m=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new eu,Zi=class{constructor(e){this.manager=e!==void 0?e:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs={},hh=class extends Error{constructor(e,t){super(e),this.response=t}},ka=class extends Zi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ki.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(bs[e]!==void 0){bs[e].push({onLoad:t,onProgress:n,onError:s});return}bs[e]=[],bs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=bs[e],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),h=d?parseInt(d):0,m=h!==0,y=0,g=new ReadableStream({start(p){x();function x(){f.read().then(({done:v,value:_})=>{if(v)p.close();else{y+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:h});for(let M=0,b=u.length;M<b;M++){let S=u[M];S.onProgress&&S.onProgress(w)}p.enqueue(_),x()}},v=>{p.error(v)})}}});return new Response(g)}else throw new hh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,h=new TextDecoder(d);return l.arrayBuffer().then(m=>h.decode(m))}}}).then(l=>{Ki.add(`file:${e}`,l);let u=bs[e];delete bs[e];for(let f=0,d=u.length;f<d;f++){let h=u[f];h.onLoad&&h.onLoad(l)}}).catch(l=>{let u=bs[e];if(u===void 0)throw this.manager.itemError(e),l;delete bs[e];for(let f=0,d=u.length;f<d;f++){let h=u[f];h.onError&&h.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xa=new WeakMap,tu=class extends Zi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ki.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=xa.get(a);f===void 0&&(f=[],xa.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Ta("img");function c(){u(),t&&t(this);let f=xa.get(this)||[];for(let d=0;d<f.length;d++){let h=f[d];h.onLoad&&h.onLoad(this)}xa.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),Ki.remove(`image:${e}`);let d=xa.get(this)||[];for(let h=0;h<d.length;h++){let m=d[h];m.onError&&m.onError(f)}xa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ki.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var rc=class extends Zi{constructor(e){super(e)}load(e,t,n,s){let r=new yn,a=new tu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Er=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rr=class extends Er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sh=new Be,S0=new G,w0=new G,Ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new si,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;S0.setFromMatrixPosition(e.matrixWorld),t.position.copy(S0),w0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(w0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===wa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_l=new G,Ml=new Gt,ji=new G,ac=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_l,Ml,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,Ml,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(_l,Ml,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,Ml,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qs=new G,T0=new He,A0=new He,$t=class extends ac{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qs.x,qs.y).multiplyScalar(-e/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qs.x,qs.y).multiplyScalar(-e/qs.z)}getViewSize(e,t){return this.getViewBounds(e,T0,A0),t.subVectors(A0,T0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Do*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dh=class extends Ua{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=wr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Cr=class extends Er{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ph=class extends Ua{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},As=class extends Er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Es=class extends ac{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends Ua{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},oc=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var rh=new WeakMap,cc=class extends Zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ki.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{rh.has(a)===!0?(s&&s(rh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ki.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),rh.set(c,l),Ki.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ki.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var va=-90,ya=1,Oa=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(va,ya,e,t);s.layers=this.layers,this.add(s);let r=new $t(va,ya,e,t);r.layers=this.layers,this.add(r);let a=new $t(va,ya,e,t);a.layers=this.layers,this.add(a);let o=new $t(va,ya,e,t);o.layers=this.layers,this.add(o);let c=new $t(va,ya,e,t);c.layers=this.layers,this.add(c);let l=new $t(va,ya,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nu=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Qh="\\[\\]\\.:\\/",dx=new RegExp("["+Qh+"]","g"),$h="[^"+Qh+"]",px="[^"+Qh.replace("\\.","")+"]",mx=/((?:WC+[\/:])*)/.source.replace("WC",$h),gx=/(WCOD+)?/.source.replace("WCOD",px),bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),vx=new RegExp("^"+mx+gx+bx+xx+"$"),yx=["material","materials","bones","map"],gh=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dx,"")}static parseTrackName(e){let t=vx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;st("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=gh;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q3=new Float32Array(1);var E0=new Be,lc=class{constructor(e,t,n=0,s=1/0){this.ray=new Ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return E0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(E0),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(R0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bh(e[s],this,n,t);return n.sort(R0),n}};function R0(i,e){return i.distance-e.distance}function bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)bh(r[a],e,t,!0)}}var xh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ed(i,e,t,n){let s=_x(n);switch(t){case Oh:return i*e;case uu:return i*e/s.components*s.byteLength;case fu:return i*e/s.components*s.byteLength;case Js:return i*e*2/s.components*s.byteLength;case hu:return i*e*2/s.components*s.byteLength;case Bh:return i*e*3/s.components*s.byteLength;case oi:return i*e*4/s.components*s.byteLength;case du:return i*e*4/s.components*s.byteLength;case uc:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hc:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mu:case bu:return Math.max(i,16)*Math.max(e,8)/4;case pu:case gu:return Math.max(i,8)*Math.max(e,8)/2;case xu:case vu:case _u:case Mu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yu:case pc:case Su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Au:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Du:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ku:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ou:case Bu:case zu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gu:case Vu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case mc:case Hu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _x(i){switch(i){case ai:case Nh:return{byteLength:1,components:1};case Ha:case Fh:case Ui:return{byteLength:2,components:1};case cu:case lu:return{byteLength:2,components:4};case mi:case ou:case gi:return{byteLength:4,components:1};case kh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Um(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sx(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<f.length;h++){let m=f[d],y=f[h];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,f[d]=y)}f.length=d+1;for(let h=0,m=f.length;h<m;h++){let y=f[h];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tx=`#ifdef USE_ALPHAHASH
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
#endif`,Ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Px=`#ifdef USE_AOMAP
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
#endif`,Ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lx=`#ifdef USE_BATCHING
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
#endif`,Dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ux=`#ifdef USE_IRIDESCENCE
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
#endif`,Ox=`#ifdef USE_BUMPMAP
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
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jx=`#define PI 3.141592653589793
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
} // validated`,Kx=`vec3 transformedNormal = objectNormal;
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
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$x="gl_FragColor = linearToOutputTexel( gl_FragColor );",ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tv=`#ifdef USE_ENVMAP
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
#endif`,nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,iv=`#ifdef USE_ENVMAP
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
#endif`,sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uv=`#ifdef USE_GRADIENTMAP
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
}`,fv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yv=`PhysicalMaterial material;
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
#endif`,_v=`uniform sampler2D dfgLUT;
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
}`,Mv=`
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
#endif`,Sv=`#if defined( RE_IndirectDiffuse )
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
#endif`,wv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dv=`#if defined( USE_POINTS_UV )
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
#endif`,Nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`#ifdef USE_MORPHTARGETS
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
#endif`,zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xv=`#ifdef USE_NORMALMAP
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
#endif`,jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cy=`float getShadowMask() {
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
}`,ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hy=`#ifdef USE_SKINNING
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
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,py=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,my=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,by=`#ifdef USE_TRANSMISSION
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
#endif`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wy=`uniform sampler2D t2D;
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`uniform float backgroundBlurriness;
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`#include <common>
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
}`,Py=`#if DEPTH_PACKING == 3200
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
}`,Iy=`#define DISTANCE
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
}`,Ly=`#define DISTANCE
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ny=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`uniform float scale;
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
}`,ky=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Oy=`uniform vec3 diffuse;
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
}`,By=`#define LAMBERT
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
}`,zy=`#define LAMBERT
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
}`,Gy=`#define MATCAP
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
}`,Vy=`#define MATCAP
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
}`,Hy=`#define NORMAL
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
}`,Wy=`#define NORMAL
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
}`,qy=`#define PHONG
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
}`,Xy=`#define PHONG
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
}`,jy=`#define STANDARD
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
}`,Ky=`#define STANDARD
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
}`,Yy=`#define TOON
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
}`,Jy=`#define TOON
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
}`,Zy=`uniform float size;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,e2=`uniform vec3 color;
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
}`,t2=`uniform float rotation;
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
}`,n2=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:wx,alphahash_pars_fragment:Tx,alphamap_fragment:Ax,alphamap_pars_fragment:Ex,alphatest_fragment:Rx,alphatest_pars_fragment:Cx,aomap_fragment:Px,aomap_pars_fragment:Ix,batching_pars_vertex:Lx,batching_vertex:Dx,begin_vertex:Nx,beginnormal_vertex:Fx,bsdfs:kx,iridescence_fragment:Ux,bumpmap_pars_fragment:Ox,clipping_planes_fragment:Bx,clipping_planes_pars_fragment:zx,clipping_planes_pars_vertex:Gx,clipping_planes_vertex:Vx,color_fragment:Hx,color_pars_fragment:Wx,color_pars_vertex:qx,color_vertex:Xx,common:jx,defaultnormal_vertex:Kx,displacementmap_pars_vertex:Yx,displacementmap_vertex:Jx,emissivemap_fragment:Zx,emissivemap_pars_fragment:Qx,colorspace_fragment:$x,colorspace_pars_fragment:ev,envmap_fragment:tv,envmap_common_pars_fragment:nv,envmap_pars_fragment:iv,envmap_pars_vertex:sv,envmap_physical_pars_fragment:mv,envmap_vertex:rv,fog_vertex:av,fog_pars_vertex:ov,fog_fragment:cv,fog_pars_fragment:lv,gradientmap_pars_fragment:uv,lightmap_pars_fragment:fv,lights_lambert_fragment:hv,lights_lambert_pars_fragment:dv,lights_pars_begin:pv,lights_toon_fragment:gv,lights_toon_pars_fragment:bv,lights_phong_fragment:xv,lights_phong_pars_fragment:vv,lights_physical_fragment:yv,lights_physical_pars_fragment:_v,lights_fragment_begin:Mv,lights_fragment_maps:Sv,lights_fragment_end:wv,lightprobes_pars_fragment:Tv,logdepthbuf_fragment:Av,logdepthbuf_pars_fragment:Ev,logdepthbuf_pars_vertex:Rv,logdepthbuf_vertex:Cv,map_fragment:Pv,map_pars_fragment:Iv,map_particle_fragment:Lv,map_particle_pars_fragment:Dv,metalnessmap_fragment:Nv,metalnessmap_pars_fragment:Fv,morphinstance_vertex:kv,morphcolor_vertex:Uv,morphnormal_vertex:Ov,morphtarget_pars_vertex:Bv,morphtarget_vertex:zv,normal_fragment_begin:Gv,normal_fragment_maps:Vv,normal_pars_fragment:Hv,normal_pars_vertex:Wv,normal_vertex:qv,normalmap_pars_fragment:Xv,clearcoat_normal_fragment_begin:jv,clearcoat_normal_fragment_maps:Kv,clearcoat_pars_fragment:Yv,iridescence_pars_fragment:Jv,opaque_fragment:Zv,packing:Qv,premultiplied_alpha_fragment:$v,project_vertex:ey,dithering_fragment:ty,dithering_pars_fragment:ny,roughnessmap_fragment:iy,roughnessmap_pars_fragment:sy,shadowmap_pars_fragment:ry,shadowmap_pars_vertex:ay,shadowmap_vertex:oy,shadowmask_pars_fragment:cy,skinbase_vertex:ly,skinning_pars_vertex:uy,skinning_vertex:fy,skinnormal_vertex:hy,specularmap_fragment:dy,specularmap_pars_fragment:py,tonemapping_fragment:my,tonemapping_pars_fragment:gy,transmission_fragment:by,transmission_pars_fragment:xy,uv_pars_fragment:vy,uv_pars_vertex:yy,uv_vertex:_y,worldpos_vertex:My,background_vert:Sy,background_frag:wy,backgroundCube_vert:Ty,backgroundCube_frag:Ay,cube_vert:Ey,cube_frag:Ry,depth_vert:Cy,depth_frag:Py,distance_vert:Iy,distance_frag:Ly,equirect_vert:Dy,equirect_frag:Ny,linedashed_vert:Fy,linedashed_frag:ky,meshbasic_vert:Uy,meshbasic_frag:Oy,meshlambert_vert:By,meshlambert_frag:zy,meshmatcap_vert:Gy,meshmatcap_frag:Vy,meshnormal_vert:Hy,meshnormal_frag:Wy,meshphong_vert:qy,meshphong_frag:Xy,meshphysical_vert:jy,meshphysical_frag:Ky,meshtoon_vert:Yy,meshtoon_frag:Jy,points_vert:Zy,points_frag:Qy,shadow_vert:$y,shadow_frag:e2,sprite_vert:t2,sprite_frag:n2},Oe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},is={basic:{uniforms:Hn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Hn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Hn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Hn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Hn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Hn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Hn([Oe.points,Oe.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Hn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Hn([Oe.common,Oe.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Hn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Hn([Oe.sprite,Oe.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Hn([Oe.common,Oe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Hn([Oe.lights,Oe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};is.physical={uniforms:Hn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Xu={r:0,b:0,g:0},i2=new Be,Om=new rt;Om.set(-1,0,0,0,1,0,0,0,1);function s2(i,e,t,n,s,r){let a=new Ge(0),o=s===!0?0:1,c,l,u=null,f=0,d=null;function h(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let _=x.backgroundBlurriness>0;v=e.get(v,_)}return v}function m(x){let v=!1,_=h(x);_===null?g(a,o):_&&_.isColor&&(g(_,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,v){let _=h(v);_&&_.isCubeTexture?(l===void 0&&(l=new _t(new Rn(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:kr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(i2.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Om),l.material.toneMapped=mt.getTransfer(_.colorSpace)!==Rt,(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new _t(new mn(2,2),new Gn({name:"BackgroundMaterial",uniforms:kr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=mt.getTransfer(_.colorSpace)!==Rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,v){x.getRGB(Xu,Zh(i)),t.buffers.color.setClear(Xu.r,Xu.g,Xu.b,v,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:m,addToRenderList:y,dispose:p}}function r2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(T,P,F,C,k){let V=!1,N=f(T,C,F,P);r!==N&&(r=N,l(r.object)),V=h(T,C,F,k),V&&m(T,C,F,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(T,P,F,C),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function f(T,P,F,C){let k=C.wireframe===!0,V=n[P.id];V===void 0&&(V={},n[P.id]=V);let N=T.isInstancedMesh===!0?T.id:0,O=V[N];O===void 0&&(O={},V[N]=O);let B=O[F.id];B===void 0&&(B={},O[F.id]=B);let z=B[k];return z===void 0&&(z=d(c()),B[k]=z),z}function d(T){let P=[],F=[],C=[];for(let k=0;k<t;k++)P[k]=0,F[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:C,object:T,attributes:{},index:null}}function h(T,P,F,C){let k=r.attributes,V=P.attributes,N=0,O=F.getAttributes();for(let B in O)if(O[B].location>=0){let W=k[B],$=V[B];if($===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),W===void 0||W.attribute!==$||$&&W.data!==$.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function m(T,P,F,C){let k={},V=P.attributes,N=0,O=F.getAttributes();for(let B in O)if(O[B].location>=0){let W=V[B];W===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(W=T.instanceColor));let $={};$.attribute=W,W&&W.data&&($.data=W.data),k[B]=$,N++}r.attributes=k,r.attributesNum=N,r.index=C}function y(){let T=r.newAttributes;for(let P=0,F=T.length;P<F;P++)T[P]=0}function g(T){p(T,0)}function p(T,P){let F=r.newAttributes,C=r.enabledAttributes,k=r.attributeDivisors;F[T]=1,C[T]===0&&(i.enableVertexAttribArray(T),C[T]=1),k[T]!==P&&(i.vertexAttribDivisor(T,P),k[T]=P)}function x(){let T=r.newAttributes,P=r.enabledAttributes;for(let F=0,C=P.length;F<C;F++)P[F]!==T[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function v(T,P,F,C,k,V,N){N===!0?i.vertexAttribIPointer(T,P,F,k,V):i.vertexAttribPointer(T,P,F,C,k,V)}function _(T,P,F,C){y();let k=C.attributes,V=F.getAttributes(),N=P.defaultAttributeValues;for(let O in V){let B=V[O];if(B.location>=0){let z=k[O];if(z===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(z=T.instanceColor)),z!==void 0){let W=z.normalized,$=z.itemSize,oe=e.get(z);if(oe===void 0)continue;let Y=oe.buffer,J=oe.type,X=oe.bytesPerElement,he=J===i.INT||J===i.UNSIGNED_INT||z.gpuType===ou;if(z.isInterleavedBufferAttribute){let ee=z.data,ge=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,de=z.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let ie=0;ie<B.locationSize;ie++)p(B.location+ie,ee.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ie=0;ie<B.locationSize;ie++)g(B.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ie=0;ie<B.locationSize;ie++)v(B.location+ie,$/B.locationSize,J,W,ge*X,(de+$/B.locationSize*ie)*X,he)}else{if(z.isInstancedBufferAttribute){for(let ee=0;ee<B.locationSize;ee++)p(B.location+ee,z.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ee=0;ee<B.locationSize;ee++)g(B.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ee=0;ee<B.locationSize;ee++)v(B.location+ee,$/B.locationSize,J,W,$*X,$/B.locationSize*ee*X,he)}}else if(N!==void 0){let W=N[O];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(B.location,W);break;case 3:i.vertexAttrib3fv(B.location,W);break;case 4:i.vertexAttrib4fv(B.location,W);break;default:i.vertexAttrib1fv(B.location,W)}}}}x()}function w(){A();for(let T in n){let P=n[T];for(let F in P){let C=P[F];for(let k in C){let V=C[k];for(let N in V)u(V[N].object),delete V[N];delete C[k]}}delete n[T]}}function M(T){if(n[T.id]===void 0)return;let P=n[T.id];for(let F in P){let C=P[F];for(let k in C){let V=C[k];for(let N in V)u(V[N].object),delete V[N];delete C[k]}}delete n[T.id]}function b(T){for(let P in n){let F=n[P];for(let C in F){let k=F[C];if(k[T.id]===void 0)continue;let V=k[T.id];for(let N in V)u(V[N].object),delete V[N];delete k[T.id]}}}function S(T){for(let P in n){let F=n[P],C=T.isInstancedMesh===!0?T.id:0,k=F[C];if(k!==void 0){for(let V in k){let N=k[V];for(let O in N)u(N[O].object),delete N[O];delete k[V]}delete F[C],Object.keys(F).length===0&&delete n[P]}}}function A(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function a2(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let h=0;h<u;h++)d+=l[h];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function o2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==oi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ai&&b!==gi&&!S&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ze("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,maxSamples:w,samples:M}}function c2(i){let e=this,t=null,n=0,s=!1,r=!1,a=new di,o=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let x=r?0:n,v=x*4,_=p.clippingState||null;c.value=_,_=u(m,d,v,h);for(let w=0;w!==v;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let p=h+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=h;v!==y;++v,_+=4)a.copy(f[v]).applyMatrix4(x,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var yc=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ko(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Ir});r.uniforms.tEquirect.value=t;let a=new _t(s,r),o=t.minFilter;return t.minFilter===Vn&&(t.minFilter=At),new Oa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},gm=256,l2=3,u2=20,Bm=256,zm=16,f2=3,h2=new G,d2=new Ge,Ku=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Oa(1,10,null),this._boxMesh=new _t(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=h2}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,h=c.autoClearDepth,m=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(d2));let g=new Oa(n,s,u);return g.position.copy(o),g.update(c,e),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=h,c.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gm,jh(e))}_fromTexture(e,t){e.mapping===Dr||e.mapping===Ga?this._setSize(e.image.length===0?gm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bm(e,!1,!1),n=Math.log2(e)-l2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Dr||e.mapping===Ga?(this._cubemapMaterial===null&&(this._cubemapMaterial=vm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=p2(),this._integrationMaterial=m2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-f2)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Bm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=g2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function bm(i,e,t){return new yc(i,{minFilter:Vn,generateMipmaps:e,type:Ui,colorSpace:Yn,depthBuffer:t})}function _c(i,e,t){return new Gn({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:Dn,blending:Ir,depthTest:!1,depthWrite:!1})}function p2(){return _c("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bm}u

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
	`)}function m2(){return _c("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zm}},`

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
	`)}function g2(){return _c("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u2}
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
	`)}function xm(){return _c("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vm(){return _c("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function b2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===su||h===ru)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new yc(m.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",l),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,m=h===su||h===ru,y=h===Dr||h===Ga;if(m||y){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Ku(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||y&&x&&c(x)?(n===null&&(n=new Ku(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,h){return h===su?d.mapping=Dr:h===ru&&(d.mapping=Ga),d}function c(d){let h=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&h++;return h===m}function l(d){let h=d.target;h.removeEventListener("dispose",l);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function x2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_r("WebGLRenderer: "+n+" extension not supported."),s}}}function v2(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let x=y!==null?y.array.length:g.array.length/3-1,v=g.count>=65535?Vo:Go,_=new v(Math.ceil(x/3)*6,1),w=_.array;if(y!==null){let b=y.array;p=y.version;for(let S=0,A=0;S<x;S+=3){let E=b[S+0],T=b[S+1],P=b[S+2];w[A++]=E,w[A++]=T,w[A++]=T,w[A++]=P,w[A++]=P,w[A++]=E}}else{p=g.version;for(let b=0,S=0;b<x;b+=3){let A=b+0,E=b+1,T=b+2;w[S++]=A,w[S++]=E,w[S++]=E,w[S++]=T,w[S++]=T,w[S++]=A}}_.version=p;let M=r.get(m);M&&e.remove(M),r.set(m,_)}function d(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}function h(){for(let m in s){let y=s[m].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:d,dispose:h}}function y2(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,f*a,h),t.update(d,n,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,h);let y=0;for(let g=0;g<h;g++)y+=d[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function _2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function M2(i,e,t){let n=new WeakMap,s=new Dt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let A=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;h===!0&&(v=1),m===!0&&(v=2),y===!0&&(v=3);let _=o.attributes.position.count*v,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*w*4*f),b=new Bo(M,_,w,f);b.type=gi,b.needsUpdate=!0;let S=v*4;for(let E=0;E<f;E++){let T=g[E],P=p[E],F=x[E],C=_*w*4*E;for(let k=0;k<T.count;k++){let V=k*S;h===!0&&(s.fromBufferAttribute(T,k),M[C+V+0]=s.x,M[C+V+1]=s.y,M[C+V+2]=s.z,M[C+V+3]=0),m===!0&&(s.fromBufferAttribute(P,k),M[C+V+4]=s.x,M[C+V+5]=s.y,M[C+V+6]=s.z,M[C+V+7]=0),y===!0&&(s.fromBufferAttribute(F,k),M[C+V+8]=s.x,M[C+V+9]=s.y,M[C+V+10]=s.z,M[C+V+11]=F.itemSize===4?s.w:1)}}d={count:f,texture:b,size:new He(_,w)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let y=0;y<l.length;y++)h+=l[y];let m=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function S2(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,f=l.geometry,d=e.get(l,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var w2={[Th]:"LINEAR_TONE_MAPPING",[Ah]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[Ph]:"AGX_TONE_MAPPING",[Ih]:"NEUTRAL_TONE_MAPPING",[Ch]:"CUSTOM_TONE_MAPPING"};function T2(i,e,t,n,s,r){let a=new Ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new bt;u.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new tt([0,2,0,0,2,0],2));let f=new Xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _t(u,f),h=new Es(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,x=null,v=[],_=!1;this.setSize=function(w,M){a.setSize(w,M),o!==null&&o.setSize(w,M),c!==null&&c.setSize(w,M);for(let b=0;b<v.length;b++){let S=v[b];S.setSize&&S.setSize(w,M)}},this.setEffects=function(w){v=w,_=v.length>0&&v[0].isRenderPass===!0;let M=a.width,b=a.height;v.length>0&&o===null&&(o=new Ln(M,b,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(M,b,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(A=>A.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new ki(M,b),r===!0&&(l.format=Cs,l.type=Fr)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let A=0;A<v.length;A++){let E=v[A];E.setSize&&E.setSize(M,b),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(w,M){if(g||w.toneMapping===es&&v.length===0)return!1;if(x=M,M!==null){let b=M.width,S=M.height;(a.width!==b||a.height!==S)&&this.setSize(b,S)}return _===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=es,!0},this.hasRenderPass=function(){return _},this.end=function(w,M){w.toneMapping=p,g=!0;let b=a,S=o;for(let A=0;A<v.length;A++){let E=v[A];E.enabled!==!1&&(E.render(w,S,b,M),E.needsSwap!==!1&&(b=S,S=S===o?c:o))}if(m!==w.outputColorSpace||y!==w.toneMapping){m=w.outputColorSpace,y=w.toneMapping,f.defines={},mt.getTransfer(m)===Rt&&(f.defines.SRGB_TRANSFER="");let A=w2[y];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=b.texture,w.setRenderTarget(x),w.render(d,h),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Gm=new yn,Vm=new ki(1,1),Hm=new Yo(1),Wm=new Bo,qm=new Nl,Xm=new Ko,ym=[],_m=[],Mm=new Float32Array(16),Sm=new Float32Array(9),wm=new Float32Array(4);function ja(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ym[s];if(r===void 0&&(r=new Float32Array(s),ym[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yu(i,e){let t=_m[e];t===void 0&&(t=new Int32Array(e),_m[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function A2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function E2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function R2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function C2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function P2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;wm.set(n),i.uniformMatrix2fv(this.addr,!1,wm),Mn(t,n)}}function I2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;Sm.set(n),i.uniformMatrix3fv(this.addr,!1,Sm),Mn(t,n)}}function L2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;Mm.set(n),i.uniformMatrix4fv(this.addr,!1,Mm),Mn(t,n)}}function D2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function N2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function F2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function k2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function U2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function O2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function B2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function z2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function Ju(i){return i.version===0&&(i.compareFunction=Hh,i.needsUpdate=!0),i}function G2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ju(Vm):r=Gm,t.setTexture2D(e||r,s)}function V2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qm,s)}function H2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ju(Hm):r=Xm,t.setTextureCube(e||r,s)}function W2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wm,s)}function q2(i){switch(i){case 5126:return A2;case 35664:return E2;case 35665:return R2;case 35666:return C2;case 35674:return P2;case 35675:return I2;case 35676:return L2;case 5124:case 35670:return D2;case 35667:case 35671:return N2;case 35668:case 35672:return F2;case 35669:case 35673:return k2;case 5125:return U2;case 36294:return O2;case 36295:return B2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return G2;case 35679:case 36299:case 36307:return V2;case 35680:case 36300:case 36308:case 36293:return H2;case 36289:case 36303:case 36311:case 36292:return W2}}function X2(i,e){i.uniform1fv(this.addr,e)}function j2(i,e){let t=ja(e,this.size,2);i.uniform2fv(this.addr,t)}function K2(i,e){let t=ja(e,this.size,3);i.uniform3fv(this.addr,t)}function Y2(i,e){let t=ja(e,this.size,4);i.uniform4fv(this.addr,t)}function J2(i,e){let t=ja(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Z2(i,e){let t=ja(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Q2(i,e){let t=ja(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $2(i,e){i.uniform1iv(this.addr,e)}function e_(i,e){i.uniform2iv(this.addr,e)}function t_(i,e){i.uniform3iv(this.addr,e)}function n_(i,e){i.uniform4iv(this.addr,e)}function i_(i,e){i.uniform1uiv(this.addr,e)}function s_(i,e){i.uniform2uiv(this.addr,e)}function r_(i,e){i.uniform3uiv(this.addr,e)}function a_(i,e){i.uniform4uiv(this.addr,e)}function o_(i,e,t){let n=this.cache,s=e.length,r=Yu(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ju(Vm):a=Gm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function c_(i,e,t){let n=this.cache,s=e.length,r=Yu(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||qm,r[a])}function l_(i,e,t){let n=this.cache,s=e.length,r=Yu(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ju(Hm):a=Xm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function u_(i,e,t){let n=this.cache,s=e.length,r=Yu(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wm,r[a])}function f_(i){switch(i){case 5126:return X2;case 35664:return j2;case 35665:return K2;case 35666:return Y2;case 35674:return J2;case 35675:return Z2;case 35676:return Q2;case 5124:case 35670:return $2;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return u_}}var id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=q2(t.type)}},sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f_(t.type)}},rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},td=/(\w+)(\])?(\[|\.)?/g;function Tm(i,e){i.seq.push(e),i.map[e.id]=e}function h_(i,e,t){let n=i.name,s=n.length;for(td.lastIndex=0;;){let r=td.exec(n),a=td.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Tm(t,l===void 0?new id(o,i,e):new sd(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new rd(o),Tm(t,f)),t=f}}}var qa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);h_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Am(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var d_=37297,p_=0;function m_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Em=new rt;function g_(i){mt._getMatrix(Em,mt.workingColorSpace,i);let e=`mat3( ${Em.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Uo:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+m_(i.getShaderSource(e),o)}else return r}function b_(i,e){let t=g_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var x_={[Th]:"Linear",[Ah]:"Reinhard",[Eh]:"Cineon",[Rh]:"ACESFilmic",[Ph]:"AgX",[Ih]:"Neutral",[Ch]:"Custom"};function v_(i,e){let t=x_[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ju=new G;function y_(){mt.getLuminanceCoefficients(ju);let i=ju.x.toFixed(4),e=ju.y.toFixed(4),t=ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vc).join(`
`)}function M_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function S_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function vc(i){return i!==""}function Cm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(i){return i.replace(w_,T_)}function T_(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ad(t)}var A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Im(i){return i.replace(A_,E_)}function E_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var R_={[Pr]:"SHADOWMAP_TYPE_PCF",[Ba]:"SHADOWMAP_TYPE_VSM"};function C_(i){return R_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P_={[Ga]:"ENVMAP_MODE_REFRACTION"};function I_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":P_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var L_={[iu]:"ENVMAP_BLENDING_MULTIPLY",[J0]:"ENVMAP_BLENDING_MIX",[Z0]:"ENVMAP_BLENDING_ADD"};function D_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":L_[i.combine]||"ENVMAP_BLENDING_NONE"}function N_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=C_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=I_(t),f=D_(t),d=__(t),h=M_(r),m=s.createProgram(),y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(vc).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(vc).join(`
`),g.length>0&&(g+=`
`)):(y=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vc).join(`
`),g=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?pt.tonemapping_pars_fragment:"",t.toneMapping!==es?v_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,b_("linearToOutputTexel",t.outputColorSpace),y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vc).join(`
`)),a=ad(a),a=Cm(a,t),a=Pm(a,t),o=ad(o),o=Cm(o,t),o=Pm(o,t),a=Im(a),o=Im(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+y+a,v=p+g+o,_=Am(s,s.VERTEX_SHADER,x),w=Am(s,s.FRAGMENT_SHADER,v);s.attachShader(m,_),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(E){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(w)||"",C=T.trim(),k=P.trim(),V=F.trim(),N=!0,O=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,w);else{let B=Rm(s,_,"vertex"),z=Rm(s,w,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+B+`
`+z)}else C!==""?Ze("WebGLProgram: Program Info Log:",C):(k===""||V==="")&&(O=!1);O&&(E.diagnostics={runnable:N,programLog:C,vertexShader:{log:k,prefix:y},fragmentShader:{log:V,prefix:g}})}s.deleteShader(_),s.deleteShader(w),b=new qa(s,m),S=S_(s,m)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,d_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=w,this}var F_=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cd(e),t.set(e,n)),n}},cd=class{constructor(e){this.id=F_++,this.code=e,this.usedTimes=0}};function k_(i){return i===Js||i===pc||i===mc}function U_(i,e,t,n,s,r){let a=new Ra,o=new od,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,A,E,T,P){let F=E.fog,C=T.geometry,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?E.environment:null,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,N=e.get(b.envMap||k,V),O=d[b.type],B=n.precision;b.precision!==null&&(B=n.getMaxPrecision(b.precision),B!==b.precision&&Ze("WebGLProgram.getParameters:",b.precision,"not supported, using",B,"instead."));let z=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,W=z!==void 0?z.length:0,$=0;C.morphAttributes.position!==void 0&&($=1),C.morphAttributes.normal!==void 0&&($=2),C.morphAttributes.color!==void 0&&($=3);let oe,Y,J,X;if(O){let Fe=is[O];oe=Fe.vertexShader,Y=Fe.fragmentShader}else{oe=b.vertexShader,Y=b.fragmentShader;let Fe=o.getVertexShaderStage(b),Tt=o.getFragmentShaderStage(b);o.update(b,Fe,Tt),J=Fe.id,X=Tt.id}let he=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),ge=T.isInstancedMesh===!0,de=T.isBatchedMesh===!0,ie=!!b.map,Ee=!!b.matcap,De=!!N,fe=De&&N.isPMREMTexture===!0,Me=!!b.aoMap,Xe=!!b.lightMap,ut=!!b.bumpMap&&b.wireframe===!1,ze=!!b.normalMap,Ue=!!b.displacementMap,Qe=!!b.emissiveMap,je=!!b.metalnessMap,Ye=!!b.roughnessMap,We=b.anisotropy>0,K=b.clearcoat>0,Pt=b.diffuseRoughness>0,ft=b.dispersion>0,ht=b.retroreflectivity>0,Le=b.iridescence>0,St=b.sheen>0,Je=b.transmission>0,et=We&&!!b.anisotropyMap,U=K&&!!b.clearcoatMap,I=K&&!!b.clearcoatNormalMap,Z=K&&!!b.clearcoatRoughnessMap,ve=Pt&&!!b.diffuseRoughnessMap,ce=Le&&!!b.iridescenceMap,Te=Le&&!!b.iridescenceThicknessMap,Pe=St&&!!b.sheenColorMap,te=St&&!!b.sheenRoughnessMap,ne=!!b.specularMap,Se=!!b.specularColorMap,H=!!b.specularIntensityMap,le=Je&&!!b.transmissionMap,se=Je&&!!b.thicknessMap,we=!!b.gradientMap,xe=!!b.alphaMap,_e=b.alphaTest>0,Re=!!b.alphaHash,qe=!!b.extensions,Ae=es;b.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let Ke=fe?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,it={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:oe,fragmentShader:Y,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:X,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:B,batching:de,batchingColor:de&&T._colorsTexture!==null,instancing:ge,instancingColor:ge&&T.instanceColor!==null,instancingMorph:ge&&T.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ie,matcap:Ee,envMap:De,envMapMode:De&&N.mapping,envMapPMREM:fe,envMapMaxLod:fe?Ke.length-1:null,envMapSize:fe?Ke[0].width:null,aoMap:Me,lightMap:Xe,bumpMap:ut,normalMap:ze,displacementMap:Ue,emissiveMap:Qe,normalMapObjectSpace:ze&&b.normalMapType===tm,normalMapTangentSpace:ze&&b.normalMapType===bc,packedNormalMap:ze&&b.normalMapType===bc&&k_(b.normalMap.format),metalnessMap:je,roughnessMap:Ye,anisotropy:We,anisotropyMap:et,clearcoat:K,clearcoatMap:U,clearcoatNormalMap:I,clearcoatRoughnessMap:Z,diffuseRoughness:Pt,diffuseRoughnessMap:ve,dispersion:ft,retroreflection:ht,iridescence:Le,iridescenceMap:ce,iridescenceThicknessMap:Te,sheen:St,sheenColorMap:Pe,sheenRoughnessMap:te,specularMap:ne,specularColorMap:Se,specularIntensityMap:H,transmission:Je,transmissionMap:le,thicknessMap:se,gradientMap:we,opaque:b.transparent===!1&&b.blending===za&&b.alphaToCoverage===!1,alphaMap:xe,alphaTest:_e,alphaHash:Re,combine:b.combine,mapUv:ie&&h(b.map.channel),aoMapUv:Me&&h(b.aoMap.channel),lightMapUv:Xe&&h(b.lightMap.channel),bumpMapUv:ut&&h(b.bumpMap.channel),normalMapUv:ze&&h(b.normalMap.channel),displacementMapUv:Ue&&h(b.displacementMap.channel),emissiveMapUv:Qe&&h(b.emissiveMap.channel),metalnessMapUv:je&&h(b.metalnessMap.channel),roughnessMapUv:Ye&&h(b.roughnessMap.channel),anisotropyMapUv:et&&h(b.anisotropyMap.channel),clearcoatMapUv:U&&h(b.clearcoatMap.channel),clearcoatNormalMapUv:I&&h(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&h(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&h(b.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&h(b.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&h(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&h(b.sheenColorMap.channel),sheenRoughnessMapUv:te&&h(b.sheenRoughnessMap.channel),specularMapUv:ne&&h(b.specularMap.channel),specularColorMapUv:Se&&h(b.specularColorMap.channel),specularIntensityMapUv:H&&h(b.specularIntensityMap.channel),transmissionMapUv:le&&h(b.transmissionMap.channel),thicknessMapUv:se&&h(b.thicknessMap.channel),alphaMapUv:xe&&h(b.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ze||We),vertexNormals:!!C.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!C.attributes.uv&&(ie||xe),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||C.attributes.normal===void 0&&ze===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ee,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:$,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:ie&&b.map.isVideoTexture===!0&&mt.getTransfer(b.map.colorSpace)===Rt,decodeVideoTextureEmissive:Qe&&b.emissiveMap.isVideoTexture===!0&&mt.getTransfer(b.emissiveMap.colorSpace)===Rt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wt,flipSided:b.side===Dn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qe&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&b.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function y(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)S.push(A),S.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(g(S,b),p(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function p(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let S=d[b.type],A;if(S){let E=is[S];A=dm.clone(E.uniforms)}else A=b.uniforms;return A}function v(b,S){let A=u.get(S);return A!==void 0?++A.usedTimes:(A=new N_(i,S,b,s),l.push(A),u.set(S,A)),A}function _(b){if(--b.usedTimes===0){let S=l.indexOf(b);l[S]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:x,acquireProgram:v,releaseProgram:_,releaseShaderCache:w,programs:l,dispose:M}}function O_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function B_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,m,y,g,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:h,material:m,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=h,x.material=m,x.materialVariant=a(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=g,x.group=p),e++,x}function c(d,h,m,y,g,p,x){x.reversedDepth===!0&&(g=-g);let v=o(d,h,m,y,g,p);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):t.push(v)}function l(d,h,m,y,g,p){let x=o(d,h,m,y,g,p);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function u(d,h){t.length>1&&t.sort(d||B_),n.length>1&&n.sort(h||Dm),s.length>1&&s.sort(h||Dm)}function f(){for(let d=e,h=i.length;d<h;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function z_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Nm,i.set(n,[a])):s>=r.length?(a=new Nm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function G_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ge};break;case"SpotLight":t={position:new G,direction:new G,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function V_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var H_=0;function W_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function q_(i){let e=new G_,t=V_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new Be,a=new Be;function o(l){let u=0,f=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let h=0,m=0,y=0,g=0,p=0,x=0,v=0,_=0,w=0,M=0,b=0,S=0,A=0,E=0;l.sort(W_);for(let P=0,F=l.length;P<F;P++){let C=l[P],k=C.color,V=C.intensity,N=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Js?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=k.r*V,f+=k.g*V,d+=k.b*V;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],V);E++}else if(C.isSunLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,W=t.get(C);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=W,n.sunShadowMap[m]=O;let $=z.getViewportCount();for(let oe=0;oe<$;oe++)n.sunShadowMatrix[y+oe]=z.getMatrix(oe),n.sunShadowCascade[y+oe]=z._cascadeData[oe];y+=$,m++}n.sun[h]=B,h++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,W=t.get(C);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=C.shadow.matrix,w++}n.directional[g]=B,g++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(k).multiplyScalar(V),B.distance=N,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[x]=B;let z=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,z.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=z.matrix,C.castShadow){let W=t.get(C);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=O,b++}x++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(k).multiplyScalar(V),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[v]=B,v++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let z=C.shadow,W=t.get(C);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,W.shadowCameraNear=z.camera.near,W.shadowCameraFar=z.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=C.shadow.matrix,M++}n.point[p]=B,p++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(V),B.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[_]=B,_++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let T=n.hash;(T.sunLength!==h||T.directionalLength!==g||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==v||T.hemiLength!==_||T.numSunShadows!==m||T.numDirectionalShadows!==w||T.numPointShadows!==M||T.numSpotShadows!==b||T.numSpotMaps!==S||T.numLightProbes!==E)&&(n.sun.length=h,n.directional.length=g,n.spot.length=x,n.rectArea.length=v,n.point.length=p,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,T.sunLength=h,T.directionalLength=g,T.pointLength=p,T.spotLength=x,T.rectAreaLength=v,T.hemiLength=_,T.numSunShadows=m,T.numDirectionalShadows=w,T.numPointShadows=M,T.numSpotShadows=b,T.numSpotMaps=S,T.numLightProbes=E,n.version=H_++)}function c(l,u){let f=0,d=0,h=0,m=0,y=0,g=0,p=u.matrixWorldInverse;for(let x=0,v=l.length;x<v;x++){let _=l[x];if(_.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),f++}else if(_.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(_.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let w=n.point[h];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),h++}else if(_.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function Fm(i){let e=new q_(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function X_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Fm(i),e.set(s,[o])):r>=a.length?(o=new Fm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`,Y_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],J_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],km=new Be,xc=new G,nd=new G;function Z_(i,e,t){let n=new si,s=new He,r=new He,a=new Dt,o=new jl,c=new Kl,l={},u=t.maxTextureSize,f={[$i]:Dn,[Dn]:$i,[Wt]:Wt},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:j_,fragmentShader:K_}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let m=new bt;m.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _t(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let p=this.type;this.render=function(M,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===I0&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ir),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=p!==this.type;F&&b.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(k=>k.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,k=M.length;C<k;C++){let V=M[C],N=V.shadow;if(N===void 0){Ze("WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let O=N.getFrameExtents();s.multiply(O),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,N.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=B,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ba){if(V.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Ln(s.x,s.y,{format:Js,type:Ui,minFilter:At,magFilter:At,generateMipmaps:!1}),N.map.texture.name=V.name+".shadowMap",N.map.depthTexture=new ki(s.x,s.y,gi),N.map.depthTexture.name=V.name+".shadowMapDepth",N.map.depthTexture.format=vs,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=hn,N.map.depthTexture.magFilter=hn}else V.isPointLight?(N.map=new yc(s.x),N.map.depthTexture=new Yo(s.x,mi)):(N.map=new Ln(s.x,s.y),N.map.depthTexture=new ki(s.x,s.y,mi)),N.map.depthTexture.name=V.name+".shadowMap",N.map.depthTexture.format=vs,this.type===Pr?(N.map.depthTexture.compareFunction=B?Vh:Gh,N.map.depthTexture.minFilter=At,N.map.depthTexture.magFilter=At):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=hn,N.map.depthTexture.magFilter=hn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();V.isPointLight!==!0&&N.updateMatrices(V,S);let W=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let $=0;$<z;$++){let oe=N.getCamera($);if(V.isPointLight){let Y=N.camera,J=N.matrix,X=V.distance||Y.far;X!==Y.far&&(Y.far=X,Y.updateProjectionMatrix()),xc.setFromMatrixPosition(V.matrixWorld),Y.position.copy(xc),nd.copy(Y.position),nd.add(Y_[$]),Y.up.copy(J_[$]),Y.lookAt(nd),Y.updateMatrixWorld(),J.makeTranslation(-xc.x,-xc.y,-xc.z),km.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),N._frustum.setFromProjectionMatrix(km,Y.coordinateSystem,Y.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,$),i.clear();else{$===0&&(i.setRenderTarget(N.map),i.clear());let Y=N.getViewport($);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),P.viewport(a)}n=N.getFrustum($),_(b,S,oe,V,W,this.type)}N.isPointLightShadow!==!0&&this.type===Ba&&x(N,S),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(A,E,T)};function x(M,b){let S=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ln(s.x,s.y,{format:Js,type:Ui}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(b,null,S,d,y,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(b,null,S,h,y,null)}function v(M,b,S,A){let E=null,T=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)E=T;else if(E=S.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let P=E.uuid,F=b.uuid,C=l[P];C===void 0&&(C={},l[P]=C);let k=C[F];k===void 0&&(k=E.clone(),C[F]=k,b.addEventListener("dispose",w)),E=k}if(E.visible=b.visible,E.wireframe=b.wireframe,A===Ba?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:f[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=i.properties.get(E);P.light=S}return E}function _(M,b,S,A,E,T){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===Ba)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let C=e.update(M),k=M.material;if(Array.isArray(k)){let V=C.groups;for(let N=0,O=V.length;N<O;N++){let B=V[N],z=k[B.materialIndex];if(z&&z.visible){let W=v(M,z,A,T);M.onBeforeShadow(i,M,b,S,C,W,B),i.renderBufferDirect(S,null,C,W,M,B),M.onAfterShadow(i,M,b,S,C,W,B)}}}else if(k.visible){let V=v(M,k,A,T);M.onBeforeShadow(i,M,b,S,C,V,null),i.renderBufferDirect(S,null,C,V,M,null),M.onAfterShadow(i,M,b,S,C,V,null)}}let F=M.children;for(let C=0,k=F.length;C<k;C++)_(F[C],b,S,A,E,T)}function w(M){M.target.removeEventListener("dispose",w);for(let S in l){let A=l[S],E=M.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function Q_(i,e){function t(){let H=!1,le=new Dt,se=null,we=new Dt(0,0,0,0);return{setMask:function(xe){se!==xe&&!H&&(i.colorMask(xe,xe,xe,xe),se=xe)},setLocked:function(xe){H=xe},setClear:function(xe,_e,Re,qe,Ae){Ae===!0&&(xe*=qe,_e*=qe,Re*=qe),le.set(xe,_e,Re,qe),we.equals(le)===!1&&(i.clearColor(xe,_e,Re,qe),we.copy(le))},reset:function(){H=!1,se=null,we.set(-1,0,0,0)}}}function n(){let H=!1,le=!1,se=null,we=null,xe=null;return{setReversed:function(_e){if(le!==_e){let Re=e.get("EXT_clip_control");_e?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),le=_e;let qe=xe;xe=null,this.setClear(qe)}},getReversed:function(){return le},setTest:function(_e){_e?ee(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(_e){se!==_e&&!H&&(i.depthMask(_e),se=_e)},setFunc:function(_e){if(le&&(_e=fm[_e]),we!==_e){switch(_e){case Tl:i.depthFunc(i.NEVER);break;case Al:i.depthFunc(i.ALWAYS);break;case El:i.depthFunc(i.LESS);break;case Ma:i.depthFunc(i.LEQUAL);break;case Rl:i.depthFunc(i.EQUAL);break;case Cl:i.depthFunc(i.GEQUAL);break;case Pl:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=_e}},setLocked:function(_e){H=_e},setClear:function(_e){xe!==_e&&(xe=_e,le&&(_e=1-_e),i.clearDepth(_e))},reset:function(){H=!1,se=null,we=null,xe=null,le=!1}}}function s(){let H=!1,le=null,se=null,we=null,xe=null,_e=null,Re=null,qe=null,Ae=null;return{setTest:function(Ke){H||(Ke?ee(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(Ke){le!==Ke&&!H&&(i.stencilMask(Ke),le=Ke)},setFunc:function(Ke,it,Fe){(se!==Ke||we!==it||xe!==Fe)&&(i.stencilFunc(Ke,it,Fe),se=Ke,we=it,xe=Fe)},setOp:function(Ke,it,Fe){(_e!==Ke||Re!==it||qe!==Fe)&&(i.stencilOp(Ke,it,Fe),_e=Ke,Re=it,qe=Fe)},setLocked:function(Ke){H=Ke},setClear:function(Ke){Ae!==Ke&&(i.clearStencil(Ke),Ae=Ke)},reset:function(){H=!1,le=null,se=null,we=null,xe=null,_e=null,Re=null,qe=null,Ae=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},f={},d={},h=new WeakMap,m=[],y=null,g=!1,p=null,x=null,v=null,_=null,w=null,M=null,b=null,S=new Ge(0,0,0),A=0,E=!1,T=null,P=null,F=null,C=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=O>=2);let z=null,W={},$=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),Y=new Dt().fromArray($),J=new Dt().fromArray(oe);function X(H,le,se,we){let xe=new Uint8Array(4),_e=i.createTexture();i.bindTexture(H,_e),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<se;Re++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(le+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return _e}let he={};he[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(Ma),ut(!1),ze(vh),ee(i.CULL_FACE),Me(Ir);function ee(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function ge(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function de(H,le){return d[H]!==le?(i.bindFramebuffer(H,le),d[H]=le,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=le),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=le),!0):!1}function ie(H,le){let se=m,we=!1;if(H){se=h.get(le),se===void 0&&(se=[],h.set(le,se));let xe=H.textures;if(se.length!==xe.length||se[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Re=xe.length;_e<Re;_e++)se[_e]=i.COLOR_ATTACHMENT0+_e;se.length=xe.length,we=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,we=!0);we&&i.drawBuffers(se)}function Ee(H){return y!==H?(i.useProgram(H),y=H,!0):!1}let De={[Lr]:i.FUNC_ADD,[D0]:i.FUNC_SUBTRACT,[N0]:i.FUNC_REVERSE_SUBTRACT};De[F0]=i.MIN,De[k0]=i.MAX;let fe={[U0]:i.ZERO,[O0]:i.ONE,[B0]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[q0]:i.SRC_ALPHA_SATURATE,[H0]:i.DST_COLOR,[G0]:i.DST_ALPHA,[z0]:i.ONE_MINUS_SRC_COLOR,[wh]:i.ONE_MINUS_SRC_ALPHA,[W0]:i.ONE_MINUS_DST_COLOR,[V0]:i.ONE_MINUS_DST_ALPHA,[X0]:i.CONSTANT_COLOR,[j0]:i.ONE_MINUS_CONSTANT_COLOR,[K0]:i.CONSTANT_ALPHA,[Y0]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(H,le,se,we,xe,_e,Re,qe,Ae,Ke){if(H===Ir){g===!0&&(ge(i.BLEND),g=!1);return}if(g===!1&&(ee(i.BLEND),g=!0),H!==L0){if(H!==p||Ke!==E){if((x!==Lr||w!==Lr)&&(i.blendEquation(i.FUNC_ADD),x=Lr,w=Lr),Ke)switch(H){case za:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yh:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",H);break}else switch(H){case za:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _h:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",H);break}v=null,_=null,M=null,b=null,S.set(0,0,0),A=0,p=H,E=Ke}return}xe=xe||le,_e=_e||se,Re=Re||we,(le!==x||xe!==w)&&(i.blendEquationSeparate(De[le],De[xe]),x=le,w=xe),(se!==v||we!==_||_e!==M||Re!==b)&&(i.blendFuncSeparate(fe[se],fe[we],fe[_e],fe[Re]),v=se,_=we,M=_e,b=Re),(qe.equals(S)===!1||Ae!==A)&&(i.blendColor(qe.r,qe.g,qe.b,Ae),S.copy(qe),A=Ae),p=H,E=!1}function Xe(H,le){H.side===Wt?ge(i.CULL_FACE):ee(i.CULL_FACE);let se=H.side===Dn;le&&(se=!se),ut(se),H.blending===za&&H.transparent===!1?Me(Ir):Me(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let we=H.stencilWrite;o.setTest(we),we&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Qe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(H){T!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),T=H)}function ze(H){H!==C0?(ee(i.CULL_FACE),H!==P&&(H===vh?i.cullFace(i.BACK):H===P0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),P=H}function Ue(H){H!==F&&(N&&i.lineWidth(H),F=H)}function Qe(H,le,se){H?(ee(i.POLYGON_OFFSET_FILL),(C!==le||k!==se)&&(C=le,k=se,a.getReversed()&&(le=-le,se=-se),i.polygonOffset(le,se))):ge(i.POLYGON_OFFSET_FILL)}function je(H){H?ee(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function Ye(H){H===void 0&&(H=i.TEXTURE0+V-1),z!==H&&(i.activeTexture(H),z=H)}function We(H,le,se){se===void 0&&(z===null?se=i.TEXTURE0+V-1:se=z);let we=W[se];we===void 0&&(we={type:void 0,texture:void 0},W[se]=we),(we.type!==H||we.texture!==le)&&(z!==se&&(i.activeTexture(se),z=se),i.bindTexture(H,le||he[H]),we.type=H,we.texture=le)}function K(){let H=W[z];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function ht(){try{i.texSubImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function Le(){try{i.texSubImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function et(){try{i.texStorage2D(...arguments)}catch(H){st("WebGLState:",H)}}function U(){try{i.texStorage3D(...arguments)}catch(H){st("WebGLState:",H)}}function I(){try{i.texImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function Z(){try{i.texImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function ve(H){return f[H]!==void 0?f[H]:i.getParameter(H)}function ce(H,le){f[H]!==le&&(i.pixelStorei(H,le),f[H]=le)}function Te(H){Y.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Y.copy(H))}function Pe(H){J.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),J.copy(H))}function te(H,le){let se=l.get(le);se===void 0&&(se=new WeakMap,l.set(le,se));let we=se.get(H);we===void 0&&(we=i.getUniformBlockIndex(le,H.name),i.uniformBlockBinding(le,we,we),se.set(H,we))}function ne(H,le,se){let xe=l.get(le).get(H);c[xe]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,se),c[xe]=se)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},z=null,W={},d={},c={},h=new WeakMap,m=[],y=null,g=!1,p=null,x=null,v=null,_=null,w=null,M=null,b=null,S=new Ge(0,0,0),A=0,E=!1,T=null,P=null,F=null,C=null,k=null,Y.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:ge,bindFramebuffer:de,drawBuffers:ie,useProgram:Ee,setBlending:Me,setMaterial:Xe,setFlipSided:ut,setCullFace:ze,setLineWidth:Ue,setPolygonOffset:Qe,setScissorTest:je,activeTexture:Ye,bindTexture:We,unbindTexture:K,compressedTexImage2D:Pt,compressedTexImage3D:ft,texImage2D:I,texImage3D:Z,pixelStorei:ce,getParameter:ve,updateUBOMapping:te,uniformBlockBinding:ne,texStorage2D:et,texStorage3D:U,texSubImage2D:ht,texSubImage3D:Le,compressedTexSubImage2D:St,compressedTexSubImage3D:Je,scissor:Te,viewport:Pe,reset:Se}}function $_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,u=new WeakMap,f=new Set,d,h=new WeakMap,m=new Set,y=new FinalizationRegistry(U=>m.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,I){return g?new OffscreenCanvas(U,I):Ta("canvas")}function x(U,I,Z){let ve=1,ce=et(U);if((ce.width>Z||ce.height>Z)&&(ve=Z/Math.max(ce.width,ce.height)),ve<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Te=Math.floor(ve*ce.width),Pe=Math.floor(ve*ce.height);d===void 0&&(d=p(Te,Pe));let te=I?p(Te,Pe):d;return te.width=Te,te.height=Pe,te.getContext("2d").drawImage(U,0,0,Te,Pe),Ze("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Te+"x"+Pe+")."),te}else return"data"in U&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),U;return U}function v(U){return U.generateMipmaps}function _(U){i.generateMipmap(U)}function w(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(U,I,Z,ve,ce,Te=!1){if(U!==null){if(i[U]!==void 0)return i[U];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Pe;ve&&(Pe=e.get("EXT_texture_norm16"),Pe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=I;if(I===i.RED&&(Z===i.FLOAT&&(te=i.R32F),Z===i.HALF_FLOAT&&(te=i.R16F),Z===i.UNSIGNED_BYTE&&(te=i.R8),Z===i.UNSIGNED_SHORT&&Pe&&(te=Pe.R16_EXT),Z===i.SHORT&&Pe&&(te=Pe.R16_SNORM_EXT)),I===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(te=i.R8UI),Z===i.UNSIGNED_SHORT&&(te=i.R16UI),Z===i.UNSIGNED_INT&&(te=i.R32UI),Z===i.BYTE&&(te=i.R8I),Z===i.SHORT&&(te=i.R16I),Z===i.INT&&(te=i.R32I)),I===i.RG&&(Z===i.FLOAT&&(te=i.RG32F),Z===i.HALF_FLOAT&&(te=i.RG16F),Z===i.UNSIGNED_BYTE&&(te=i.RG8),Z===i.UNSIGNED_SHORT&&Pe&&(te=Pe.RG16_EXT),Z===i.SHORT&&Pe&&(te=Pe.RG16_SNORM_EXT)),I===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(te=i.RG8UI),Z===i.UNSIGNED_SHORT&&(te=i.RG16UI),Z===i.UNSIGNED_INT&&(te=i.RG32UI),Z===i.BYTE&&(te=i.RG8I),Z===i.SHORT&&(te=i.RG16I),Z===i.INT&&(te=i.RG32I)),I===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(te=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(te=i.RGB16UI),Z===i.UNSIGNED_INT&&(te=i.RGB32UI),Z===i.BYTE&&(te=i.RGB8I),Z===i.SHORT&&(te=i.RGB16I),Z===i.INT&&(te=i.RGB32I)),I===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),Z===i.UNSIGNED_INT&&(te=i.RGBA32UI),Z===i.BYTE&&(te=i.RGBA8I),Z===i.SHORT&&(te=i.RGBA16I),Z===i.INT&&(te=i.RGBA32I)),I===i.RGB&&(Z===i.UNSIGNED_SHORT&&Pe&&(te=Pe.RGB16_EXT),Z===i.SHORT&&Pe&&(te=Pe.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),I===i.RGBA){let ne=Te?Uo:mt.getTransfer(ce);Z===i.FLOAT&&(te=i.RGBA32F),Z===i.HALF_FLOAT&&(te=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(te=ne===Rt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Pe&&(te=Pe.RGBA16_EXT),Z===i.SHORT&&Pe&&(te=Pe.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function b(U,I){let Z;return U?I===null||I===mi||I===Fr?Z=i.DEPTH24_STENCIL8:I===gi?Z=i.DEPTH32F_STENCIL8:I===Ha&&(Z=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===mi||I===Fr?Z=i.DEPTH_COMPONENT24:I===gi?Z=i.DEPTH_COMPONENT32F:I===Ha&&(Z=i.DEPTH_COMPONENT16),Z}function S(U,I){return v(U)===!0||U.isFramebufferTexture&&U.minFilter!==hn&&U.minFilter!==At?Math.log2(Math.max(I.width,I.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?I.mipmaps.length:1}function A(U){let I=new WeakRef(U);n.get(U).__ref=I,m.add(I),y.register(U,I,I)}function E(U){let I=n.get(U).__ref;I!==void 0&&(m.delete(I),y.unregister(I))}function T(U){F(U.target)}function P(U){C(U.target)}function F(U){U.removeEventListener("dispose",T),E(U),V(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&f.delete(U)}function C(U){U.removeEventListener("dispose",P),E(U),O(U)}function k(){for(let U of m){let I=U.deref();I!==void 0&&(I.isRenderTarget===!0?C(I):F(I))}m.clear(),f.clear()}function V(U){let I=n.get(U);if(I.__webglInit===void 0)return;let Z=U.source,ve=h.get(Z);if(ve){let ce=ve[I.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&N(U),Object.keys(ve).length===0&&h.delete(Z)}n.remove(U)}function N(U){let I=n.get(U);i.deleteTexture(I.__webglTexture);let Z=U.source,ve=h.get(Z);delete ve[I.__cacheKey],a.memory.textures--}function O(U){let I=n.get(U);I.__depthDisposeCallback&&I.__depthDisposeCallback();let Z=U.depthTexture;if(Z&&Z.renderTarget===U&&F(Z),U.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(I.__webglFramebuffer[ce]))for(let Te=0;Te<I.__webglFramebuffer[ce].length;Te++)i.deleteFramebuffer(I.__webglFramebuffer[ce][Te]);else i.deleteFramebuffer(I.__webglFramebuffer[ce]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[ce])}else{if(Array.isArray(I.__webglFramebuffer))for(let ce=0;ce<I.__webglFramebuffer.length;ce++)i.deleteFramebuffer(I.__webglFramebuffer[ce]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ce=0;ce<I.__webglColorRenderbuffer.length;ce++)I.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[ce]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let ve=U.textures;for(let ce=0,Te=ve.length;ce<Te;ce++){let Pe=n.get(ve[ce]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),a.memory.textures--),n.remove(ve[ce])}n.remove(U)}let B=0;function z(){B=0}function W(){return B}function $(U){B=U}function oe(){let U=B;return U>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,U}function Y(U){let I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.mipmapsAutoUpdate),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()}function J(U,I){let Z=n.get(U);if(U.isVideoTexture&&St(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){let ve=U.image;if(ve===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Xe(Z,U,I);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+I)}function X(U,I){let Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){Xe(Z,U,I);return}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+I)}function he(U,I){let Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){Xe(Z,U,I);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+I)}function ee(U,I){let Z=n.get(U);if(U.version>0&&Z.__version!==U.version){ut(Z,U,I);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+I)}let ge={[Ti]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},de={[hn]:i.NEAREST,[au]:i.NEAREST_MIPMAP_NEAREST,[Nr]:i.NEAREST_MIPMAP_LINEAR,[At]:i.LINEAR,[Va]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},ie={[im]:i.NEVER,[Hh]:i.ALWAYS,[sm]:i.LESS,[Gh]:i.LEQUAL,[rm]:i.EQUAL,[Vh]:i.GEQUAL,[am]:i.GREATER,[om]:i.NOTEQUAL};function Ee(U,I){if(I.type===gi&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===At||I.magFilter===Va||I.magFilter===Nr||I.magFilter===Vn||I.minFilter===At||I.minFilter===Va||I.minFilter===Nr||I.minFilter===Vn)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,ge[I.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,ge[I.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,ge[I.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,de[I.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,de[I.minFilter]),I.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,ie[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===hn||I.minFilter!==Nr&&I.minFilter!==Vn||I.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function De(U,I){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,I.addEventListener("dispose",T),A(I));let ve=I.source,ce=h.get(ve);ce===void 0&&(ce={},h.set(ve,ce));let Te=Y(I);if(Te!==U.__cacheKey){ce[Te]===void 0&&(ce[Te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ce[Te].usedTimes++;let Pe=ce[U.__cacheKey];Pe!==void 0&&(ce[U.__cacheKey].usedTimes--,Pe.usedTimes===0&&N(I)),U.__cacheKey=Te,U.__webglTexture=ce[Te].texture}return Z}function fe(U,I,Z){return Math.floor(Math.floor(U/Z)/I)}function Me(U,I,Z,ve){let Te=U.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,Z,ve,I.data);else{Te.sort((H,le)=>H.start-le.start);let Pe=0;for(let H=1;H<Te.length;H++){let le=Te[Pe],se=Te[H],we=le.start+le.count,xe=fe(se.start,I.width,4),_e=fe(le.start,I.width,4);se.start<=we+1&&xe===_e&&fe(se.start+se.count-1,I.width,4)===xe?le.count=Math.max(le.count,se.start+se.count-le.start):(++Pe,Te[Pe]=se)}Te.length=Pe+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let H=0,le=Te.length;H<le;H++){let se=Te[H],we=Math.floor(se.start/4),xe=Math.ceil(se.count/4),_e=we%I.width,Re=Math.floor(we/I.width),qe=xe,Ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,_e,Re,qe,Ae,Z,ve,I.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Xe(U,I,Z){let ve=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ve=i.TEXTURE_3D);let ce=De(U,I),Te=I.source;t.bindTexture(ve,U.__webglTexture,i.TEXTURE0+Z);let Pe=n.get(Te);if(Te.version!==Pe.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let Ae=mt.getPrimaries(mt.workingColorSpace),Ke=I.colorSpace===Ps?null:mt.getPrimaries(I.colorSpace),it=I.colorSpace===Ps||Ae===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment);let ne=x(I.image,!1,s.maxTextureSize);ne=Je(I,ne);let Se=r.convert(I.format,I.colorSpace),H=r.convert(I.type),le=M(I.internalFormat,Se,H,I.normalized,I.colorSpace,I.isVideoTexture);Ee(ve,I);let se,we=I.mipmaps,xe=I.isVideoTexture!==!0,_e=Pe.__version===void 0||ce===!0,Re=Te.dataReady,qe=S(I,ne);if(I.isDepthTexture)le=b(I.format===Cs,I.type),_e&&(xe?t.texStorage2D(i.TEXTURE_2D,1,le,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,le,ne.width,ne.height,0,Se,H,null));else if(I.isDataTexture)if(we.length>0){xe&&_e&&t.texStorage2D(i.TEXTURE_2D,qe,le,we[0].width,we[0].height);for(let Ae=0,Ke=we.length;Ae<Ke;Ae++)se=we[Ae],xe?Re&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,se.width,se.height,Se,H,se.data):t.texImage2D(i.TEXTURE_2D,Ae,le,se.width,se.height,0,Se,H,se.data);I.generateMipmaps=!1}else xe?(_e&&t.texStorage2D(i.TEXTURE_2D,qe,le,ne.width,ne.height),Re&&Me(I,ne,Se,H)):t.texImage2D(i.TEXTURE_2D,0,le,ne.width,ne.height,0,Se,H,ne.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){xe&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,le,we[0].width,we[0].height,ne.depth);for(let Ae=0,Ke=we.length;Ae<Ke;Ae++)if(se=we[Ae],I.format!==oi)if(Se!==null)if(xe){if(Re)if(I.layerUpdates.size>0){let it=ed(se.width,se.height,I.format,I.type);for(let Fe of I.layerUpdates){let Tt=se.data.subarray(Fe*it/se.data.BYTES_PER_ELEMENT,(Fe+1)*it/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,Fe,se.width,se.height,1,Se,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,se.width,se.height,ne.depth,Se,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,le,se.width,se.height,ne.depth,0,se.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,se.width,se.height,ne.depth,Se,H,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,le,se.width,se.height,ne.depth,0,Se,H,se.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{xe&&_e&&t.texStorage2D(i.TEXTURE_2D,qe,le,we[0].width,we[0].height);for(let Ae=0,Ke=we.length;Ae<Ke;Ae++)se=we[Ae],I.format!==oi?Se!==null?xe?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,se.width,se.height,Se,se.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,le,se.width,se.height,0,se.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Re&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,se.width,se.height,Se,H,se.data):t.texImage2D(i.TEXTURE_2D,Ae,le,se.width,se.height,0,Se,H,se.data)}else if(I.isDataArrayTexture)if(xe){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,le,ne.width,ne.height,ne.depth),Re)if(I.layerUpdates.size>0){let Ae=ed(ne.width,ne.height,I.format,I.type);for(let Ke of I.layerUpdates){let it=ne.data.subarray(Ke*Ae/ne.data.BYTES_PER_ELEMENT,(Ke+1)*Ae/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,ne.width,ne.height,1,Se,H,it)}I.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Se,H,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,ne.width,ne.height,ne.depth,0,Se,H,ne.data);else if(I.isData3DTexture)xe?(_e&&t.texStorage3D(i.TEXTURE_3D,qe,le,ne.width,ne.height,ne.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Se,H,ne.data)):t.texImage3D(i.TEXTURE_3D,0,le,ne.width,ne.height,ne.depth,0,Se,H,ne.data);else if(I.isFramebufferTexture){if(_e)if(xe)t.texStorage2D(i.TEXTURE_2D,qe,le,ne.width,ne.height);else{let Ae=ne.width,Ke=ne.height;for(let it=0;it<qe;it++)t.texImage2D(i.TEXTURE_2D,it,le,Ae,Ke,0,Se,H,null),Ae>>=1,Ke>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in i){let Ae=i.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),ne.parentNode!==Ae){Ae.appendChild(ne),f.add(I),Ae.onpaint=Ke=>{let it=Ke.changedElements;for(let Fe of f)it.includes(Fe.image)&&(Fe.needsUpdate=!0)},Ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{let it=i.RGBA,Fe=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,Fe,Tt,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(xe&&_e){let Ae=et(we[0]);t.texStorage2D(i.TEXTURE_2D,qe,le,Ae.width,Ae.height)}for(let Ae=0,Ke=we.length;Ae<Ke;Ae++)se=we[Ae],xe?Re&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,Se,H,se):t.texImage2D(i.TEXTURE_2D,Ae,le,Se,H,se);I.generateMipmaps=!1}else if(xe){if(_e){let Ae=et(ne);t.texStorage2D(i.TEXTURE_2D,qe,le,Ae.width,Ae.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,H,ne)}else t.texImage2D(i.TEXTURE_2D,0,le,Se,H,ne);v(I)&&I.mipmapsAutoUpdate===!0&&_(ve),Pe.__version=Te.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function ut(U,I,Z){if(I.image.length!==6)return;let ve=De(U,I),ce=I.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Z);let Te=n.get(ce);if(ce.version!==Te.__version||ve===!0){t.activeTexture(i.TEXTURE0+Z);let Pe=mt.getPrimaries(mt.workingColorSpace),te=I.colorSpace===Ps?null:mt.getPrimaries(I.colorSpace),ne=I.colorSpace===Ps||Pe===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Se=I.isCompressedTexture||I.image[0].isCompressedTexture,H=I.image[0]&&I.image[0].isDataTexture,le=[];for(let Fe=0;Fe<6;Fe++)!Se&&!H?le[Fe]=x(I.image[Fe],!0,s.maxCubemapSize):le[Fe]=H?I.image[Fe].image:I.image[Fe],le[Fe]=Je(I,le[Fe]);let se=le[0],we=r.convert(I.format,I.colorSpace),xe=r.convert(I.type),_e=M(I.internalFormat,we,xe,I.normalized,I.colorSpace),Re=I.isVideoTexture!==!0,qe=Te.__version===void 0||ve===!0,Ae=ce.dataReady,Ke=S(I,se);Ee(i.TEXTURE_CUBE_MAP,I);let it;if(I.isDepthTexture){if(_e=b(I.format===Cs,I.type),qe)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,se.width,se.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,_e,se.width,se.height,0,we,xe,null)}else if(Se){Re&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,_e,se.width,se.height);for(let Fe=0;Fe<6;Fe++){it=le[Fe].mipmaps;for(let Tt=0;Tt<it.length;Tt++){let Yt=it[Tt];I.format!==oi?we!==null?Re?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Tt,0,0,Yt.width,Yt.height,we,Yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Tt,_e,Yt.width,Yt.height,0,Yt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Tt,0,0,Yt.width,Yt.height,we,xe,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Tt,_e,Yt.width,Yt.height,0,we,xe,Yt.data)}}}else{if(it=I.mipmaps,Re&&qe){it.length>0&&Ke++;let Fe=et(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,_e,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(H){Re?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,le[Fe].width,le[Fe].height,we,xe,le[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,_e,le[Fe].width,le[Fe].height,0,we,xe,le[Fe].data);for(let Tt=0;Tt<it.length;Tt++){let Xn=it[Tt].image[Fe].image;Re?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Tt+1,0,0,Xn.width,Xn.height,we,xe,Xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Tt+1,_e,Xn.width,Xn.height,0,we,xe,Xn.data)}}else{Re?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,we,xe,le[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,_e,we,xe,le[Fe]);for(let Tt=0;Tt<it.length;Tt++){let Yt=it[Tt];Re?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Tt+1,0,0,we,xe,Yt.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Tt+1,_e,we,xe,Yt.image[Fe])}}}v(I)&&I.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Te.__version=ce.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function ze(U,I,Z,ve,ce,Te){let Pe=r.convert(Z.format,Z.colorSpace),te=r.convert(Z.type),ne=M(Z.internalFormat,Pe,te,Z.normalized,Z.colorSpace),Se=n.get(I),H=n.get(Z);if(H.__renderTarget=I,!Se.__hasExternalTextures){let le=Math.max(1,I.width>>Te),se=Math.max(1,I.height>>Te);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Te,ne,le,se,I.depth,0,Pe,te,null):t.texImage2D(ce,Te,ne,le,se,0,Pe,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Le(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ce,H.__webglTexture,0,ht(I)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,ce,H.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(U,I,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,U),I.depthBuffer){let ve=I.depthTexture,ce=ve&&ve.isDepthTexture?ve.type:null,Te=b(I.stencilBuffer,ce),Pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Le(I)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(I),Te,I.width,I.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(I),Te,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Te,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,U)}else{let ve=I.textures;for(let ce=0;ce<ve.length;ce++){let Te=ve[ce],Pe=r.convert(Te.format,Te.colorSpace),te=r.convert(Te.type),ne=M(Te.internalFormat,Pe,te,Te.normalized,Te.colorSpace);Le(I)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(I),ne,I.width,I.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(I),ne,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,ne,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(U,I,Z){let ve=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(I.depthTexture);ce.__renderTarget=I;let Te=ve?I.depthTexture.image[0]:I.depthTexture.image;(!ce.__webglTexture||Te.width!==I.width||Te.height!==I.height)&&(Te.width=I.width,Te.height=I.height,I.depthTexture.needsUpdate=!0),ve?ee(I.depthTexture,0):J(I.depthTexture,0);let Pe=ce.__webglTexture,te=ht(I),ne=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Se=I.depthTexture.format===Cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===vs)Le(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ne,Pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ne,Pe,0);else if(I.depthTexture.format===Cs)Le(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ne,Pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ne,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(U){let I=n.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==U.depthTexture){let ve=U.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ve){let ce=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ve.removeEventListener("dispose",ce)};ve.addEventListener("dispose",ce),I.__depthDisposeCallback=ce}I.__boundDepthTexture=ve}if(U.depthTexture&&!I.__autoAllocateDepthBuffer)if(Z)for(let ve=0;ve<6;ve++)Qe(I.__webglFramebuffer[ve],U,ve);else U.texture.mipmaps.length>0?Qe(I.__webglFramebuffer[0],U,0):Qe(I.__webglFramebuffer,U,0);else if(Z){I.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[ve]),I.__webglDepthbuffer[ve]===void 0)I.__webglDepthbuffer[ve]=i.createRenderbuffer(),Ue(I.__webglDepthbuffer[ve],U,!1);else{let ce=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=I.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Te)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),Ue(I.__webglDepthbuffer,U,!1);else{let ce=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(U,I,Z){let ve=n.get(U);I!==void 0&&ze(ve.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&je(U)}function We(U){let I=U.texture,Z=n.get(U),ve=n.get(I);U.addEventListener("dispose",P),A(U);let ce=U.textures,Te=U.isWebGLCubeRenderTarget===!0,Pe=ce.length>1;if(Pe||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=I.version,a.memory.textures++),Te){Z.__webglFramebuffer=[];for(let te=0;te<6;te++)if(I.mipmaps.length>0){Z.__webglFramebuffer[te]=[];for(let ne=0;ne<I.mipmaps.length;ne++)Z.__webglFramebuffer[te][ne]=i.createFramebuffer()}else Z.__webglFramebuffer[te]=i.createFramebuffer()}else{if(I.mipmaps.length>0){Z.__webglFramebuffer=[];for(let te=0;te<I.mipmaps.length;te++)Z.__webglFramebuffer[te]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let te=0,ne=ce.length;te<ne;te++){let Se=n.get(ce[te]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&Le(U)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let te=0;te<ce.length;te++){let ne=ce[te];Z.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[te]);let Se=r.convert(ne.format,ne.colorSpace),H=r.convert(ne.type),le=M(ne.internalFormat,Se,H,ne.normalized,ne.colorSpace,U.isXRRenderTarget===!0),se=ht(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,le,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,Z.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(Z.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,I);for(let te=0;te<6;te++)if(I.mipmaps.length>0)for(let ne=0;ne<I.mipmaps.length;ne++)ze(Z.__webglFramebuffer[te][ne],U,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else ze(Z.__webglFramebuffer[te],U,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);v(I)?_(i.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let te=0,ne=ce.length;te<ne;te++){let Se=ce[te],H=n.get(Se),le=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(le=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,H.__webglTexture),Ee(le,Se),ze(Z.__webglFramebuffer,U,Se,i.COLOR_ATTACHMENT0+te,le,0),v(Se)&&_(le)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(te=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ve.__webglTexture),Ee(te,I),I.mipmaps.length>0)for(let ne=0;ne<I.mipmaps.length;ne++)ze(Z.__webglFramebuffer[ne],U,I,i.COLOR_ATTACHMENT0,te,ne);else ze(Z.__webglFramebuffer,U,I,i.COLOR_ATTACHMENT0,te,0);v(I)?_(te):I.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&je(U)}function K(U){let I=U.textures;for(let Z=0,ve=I.length;Z<ve;Z++){let ce=I[Z];if(v(ce)&&ce.mipmapsAutoUpdate===!0){let Te=w(U),Pe=n.get(ce).__webglTexture;t.bindTexture(Te,Pe),_(Te),t.unbindTexture()}}}let Pt=[];function ft(U){if(U.samples>0){if(Le(U)===!1){let I=U.textures,Z=U.width,ve=U.height,ce=i.COLOR_BUFFER_BIT,Te=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(U),te=I.length>1;if(te)for(let Se=0;Se<I.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Se=0;Se<I.length;Se++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let H=n.get(I[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,Z,ve,0,0,Z,ve,ce,i.NEAREST),c===!0&&(Pt.length=0,Pt.push(i.COLOR_ATTACHMENT0+Se),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Pt.push(Te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let Se=0;Se<I.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let H=n.get(I[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,H,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let I=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function ht(U){return Math.min(s.maxSamples,U.samples)}function Le(U){let I=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function St(U){let I=a.render.frame;u.get(U)!==I&&(u.set(U,I),U.update())}function Je(U,I){let Z=U.colorSpace,ve=U.format,ce=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==Yn&&Z!==Ps&&(mt.getTransfer(Z)===Rt?(ve!==oi||ce!==ai)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",Z)),I}function et(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=oe,this.resetTextureUnits=z,this.getTextureUnits=W,this.setTextureUnits=$,this.setTexture2D=J,this.setTexture2DArray=X,this.setTexture3D=he,this.setTextureCube=ee,this.rebindTextures=Ye,this.setupRenderTarget=We,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Le,this.dispose=k}function eM(i,e){function t(n,s=Ps){let r,a=mt.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===cu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return i.BYTE;if(n===Fh)return i.SHORT;if(n===Ha)return i.UNSIGNED_SHORT;if(n===ou)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===Oh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===oi)return i.RGBA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===uu)return i.RED;if(n===fu)return i.RED_INTEGER;if(n===Js)return i.RG;if(n===hu)return i.RG_INTEGER;if(n===du)return i.RGBA_INTEGER;if(n===uc||n===fc||n===hc||n===dc)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pu||n===mu||n===gu||n===bu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xu||n===vu||n===yu||n===_u||n===Mu||n===pc||n===Su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xu||n===vu)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_u)return r.COMPRESSED_R11_EAC;if(n===Mu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pc)return r.COMPRESSED_RG11_EAC;if(n===Su)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wu||n===Tu||n===Au||n===Eu||n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Nu||n===Fu||n===ku||n===Uu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Au)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ru)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Iu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Du)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ku)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ou||n===Bu||n===zu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ou)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gu||n===Vu||n===mc||n===Hu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var tM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nM=`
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

}`,ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gn({vertexShader:tM,fragmentShader:nM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends Yi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,m=null,y=typeof XRWebGLBinding<"u",g=new ld,p={},x=t.getContextAttributes(),v=null,_=null,w=[],M=[],b=new He,S=null,A=null,E=new $t;E.viewport=new Dt;let T=new $t;T.viewport=new Dt;let P=[E,T],F=new nu,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=w[Y];return J===void 0&&(J=new Ca,w[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=w[Y];return J===void 0&&(J=new Ca,w[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=w[Y];return J===void 0&&(J=new Ca,w[Y]=J),J.getHandSpace()};function V(Y){let J=M.indexOf(Y.inputSource);if(J===-1)return;let X=w[J];X!==void 0&&(X.update(Y.inputSource,Y.frame,l||a),X.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",O);for(let Y=0;Y<w.length;Y++){let J=M[Y];J!==null&&(M[Y]=null,w[Y].disconnect(J))}C=null,k=null,g.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(v),h=null,d=null,f=null,s=null,_=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",N),s.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,he=null,ee=null;x.depth&&(ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=x.stencil?Cs:vs,he=x.stencil?Fr:mi);let ge={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Ln(d.textureWidth,d.textureHeight,{format:oi,type:ai,depthTexture:new ki(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let X={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new Ln(h.framebufferWidth,h.framebufferHeight,{format:oi,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(Y){for(let J=0;J<Y.removed.length;J++){let X=Y.removed[J],he=M.indexOf(X);he>=0&&(M[he]=null,w[he].disconnect(X))}for(let J=0;J<Y.added.length;J++){let X=Y.added[J],he=M.indexOf(X);if(he===-1){for(let ge=0;ge<w.length;ge++)if(ge>=M.length){M.push(X),he=ge;break}else if(M[ge]===null){M[ge]=X,he=ge;break}if(he===-1)break}let ee=w[he];ee&&ee.connect(X)}}function B(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,X=Y.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(X=g.depthFar)),F.near=T.near=E.near=J,F.far=T.far=E.far=X,(C!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,k=F.far),F.layers.mask=Y.layers.mask|6,E.layers.mask=F.layers.mask&-5,T.layers.mask=F.layers.mask&-3;let he=Y.parent,ee=F.cameras;B(F,he);for(let ge=0;ge<ee.length;ge++)B(ee[ge],he);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),z(Y,F,he)};function z(Y,J,X){X===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(X.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=wr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let W=null;function $(Y,J){if(u=J.getViewerPose(l||a),m=J,u!==null){let X=u.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let he=!1;X.length!==F.cameras.length&&(F.cameras.length=0,he=!0);for(let ie=0;ie<X.length;ie++){let Ee=X[ie],De=null;if(h!==null)De=h.getViewport(Ee);else{let Me=f.getViewSubImage(d,Ee);De=Me.viewport,ie===0&&(e.setRenderTargetTextures(_,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(_))}let fe=P[ie];fe===void 0&&(fe=new $t,fe.layers.enable(ie),fe.viewport=new Dt,P[ie]=fe),fe.matrix.fromArray(Ee.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Ee.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(De.x,De.y,De.width,De.height),ie===0&&(F.matrix.copy(fe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),he===!0&&F.cameras.push(fe)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let ie=f.getDepthInformation(X[0]);ie&&ie.isValid&&ie.texture&&g.init(ie,s.renderState)}if(ee&&ee.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let ie=0;ie<X.length;ie++){let Ee=X[ie].camera;if(Ee){let De=p[Ee];De||(De=new Jo,p[Ee]=De);let fe=f.getCameraImage(Ee);De.sourceTexture=fe}}}}for(let X=0;X<w.length;X++){let he=M[X],ee=w[X];he!==null&&ee!==void 0&&ee.update(he,J,l||a)}W&&W(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let oe=new Um;oe.setAnimationLoop($),this.setAnimationLoop=function(Y){W=Y},this.dispose=function(){}}},iM=new Be,jm=new rt;jm.set(-1,0,0,0,1,0,0,0,1);function sM(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,v,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&h(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),v=x.envMap,_=x.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(iM.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(jm),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rM(i,e,t,n){let s={},r={};function a(x,v){let _=v.program;n.uniformBlockBinding(x,_,s[x.id])}function o(x,v){let _=s[x.id];_===void 0&&(m(x),_=c(x),s[x.id]=_,x.addEventListener("dispose",g));let w=v.program;n.updateUBOMapping(x,w);let M=e.render.frame;r[x.id]!==M&&(l(x),r[x.id]=M)}function c(x){let v=i.createBuffer(),_=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(x){let v=s[x.id],_=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,b=_.length;M<b;M++){let S=_[M];if(Array.isArray(S))for(let A=0,E=S.length;A<E;A++)u(S[A],M,A,w);else u(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,v,_,w){if(d(x,v,_,w)===!0){let M=x.__offset,b=x.value;if(Array.isArray(b)){let S=0;for(let A=0;A<b.length;A++){let E=b[A],T=y(E,!0);f(E,x.__data,S),S+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function f(x,v,_){typeof x=="number"||typeof x=="boolean"?v[_]=x:x.isMatrix3?(v[_]=x.elements[0],v[_+1]=x.elements[1],v[_+2]=x.elements[2],v[_+3]=0,v[_+4]=x.elements[3],v[_+5]=x.elements[4],v[_+6]=x.elements[5],v[_+7]=0,v[_+8]=x.elements[6],v[_+9]=x.elements[7],v[_+10]=x.elements[8],v[_+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-_),_):x.toArray(v,_)}function d(x,v,_,w){let M=x.value,b=v+"_"+_;if(Array.isArray(M)){w[b]===void 0&&(w[b]=[]);let S=w[b],A=!1;for(let E=0;E<M.length;E++)h(M[E],S,E)===!0&&(A=!0);return A}return h(M,w,b)}function h(x,v,_){if(v[_]===void 0)return typeof x=="number"||typeof x=="boolean"?v[_]=x:ArrayBuffer.isView(x)?v[_]=x.slice():v[_]=x.clone(),!0;{let w=v[_];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return v[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function m(x){let v=x.uniforms,_=0,w=16;for(let b=0,S=v.length;b<S;b++){let A=Array.isArray(v[b])?v[b]:[v[b]];for(let E=0,T=A.length;E<T;E++){let P=A[E],F=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(v[b])||Array.isArray(P.value),k=_;for(let N=0,O=F.length;N<O;N++){let B=F[N],z=y(B,C),W=_%w,$=W%z.boundary,oe=W+$;_+=$,oe!==0&&w-oe<z.storage&&(_+=w-oe),N===0&&(k=_),_+=z.storage}let V=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new V((_-k)/Float32Array.BYTES_PER_ELEMENT),P.__offset=k}}let M=_%w;return M>0&&(_+=w-M),x.__size=_,x.__cache={},this}function y(x,v){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(x){let v=x.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var aM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function oM(){return ns===null&&(ns=new Bn(aM,16,16,Js,Ui),ns.name="DFG_LUT",ns.minFilter=At,ns.magFilter=At,ns.wrapS=Si,ns.wrapT=Si,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var Xa=class{constructor(e={}){let{canvas:t=cm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=ai}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=h,g=new Set([du,hu,fu]),p=new Set([ai,mi,Ha,Fr,cu,lu]),x=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,M=null,b=[],S=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,P=null,F=null,C=null,k=null;this._outputColorSpace=jt;let V=0,N=0,O=null,B=-1,z=null,W=new Dt,$=new Dt,oe=null,Y=new Ge(0),J=0,X=t.width,he=t.height,ee=1,ge=null,de=null,ie=new Dt(0,0,X,he),Ee=new Dt(0,0,X,he),De=!1,fe=new si,Me=new Fl,Xe=!1,ut=!1,ze=new Be,Ue=new G,Qe=new Dt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function We(){return O===null?ee:1}let K=n;function Pt(L,q){return t.getContext(L,q)}let ft,ht,Le,St,Je,et,U,I,Z,ve,ce,Te,Pe,te,ne,Se,H,le,se,we,xe,_e,Re;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),K===null){let q="webgl2";if(K=Pt(q,L),K===null)throw Pt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(L){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),st("WebGLRenderer: "+L.message),L}function qe(){ft=new x2(K),ft.init(),xe=new eM(K,ft),ht=new o2(K,ft,e,xe),Le=new Q_(K,ft),ht.reversedDepthBuffer&&d&&Le.buffers.depth.setReversed(!0),F=K.createFramebuffer(),C=K.createFramebuffer(),k=K.createFramebuffer(),St=new _2(K),Je=new O_,et=new $_(K,ft,Le,Je,ht,xe,St),U=new b2(E),I=new Sx(K),_e=new r2(K,I),Z=new v2(K,I,St,_e),ve=new S2(K,Z,I,_e,St),le=new M2(K,ht,et),ne=new c2(Je),ce=new U_(E,U,ft,ht,_e,ne),Te=new sM(E,Je),Pe=new z_,te=new X_(ft),H=new s2(E,U,Le,ve,m,c),Se=new Z_(E,ve,ht),Re=new rM(K,St,ht,Le),se=new a2(K,ft,St),we=new y2(K,ft,St),St.programs=ce.programs,E.capabilities=ht,E.extensions=ft,E.properties=Je,E.renderLists=Pe,E.shadowMap=Se,E.state=Le,E.info=St}y!==ai&&(A=new T2(y,t.width,t.height,o,s,r));let Ae=new ud(E,K);this.xr=Ae,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let L=ft.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ft.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(L){L!==void 0&&(ee=L,this.setSize(X,he,!1))},this.getSize=function(L){return L.set(X,he)},this.setSize=function(L,q,ae=!0){if(Ae.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}X=L,he=q,t.width=Math.floor(L*ee),t.height=Math.floor(q*ee),ae===!0&&(t.style.width=L+"px",t.style.height=q+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(X*ee,he*ee).floor()},this.setDrawingBufferSize=function(L,q,ae){X=L,he=q,ee=ae,t.width=Math.floor(L*ae),t.height=Math.floor(q*ae),this.setViewport(0,0,L,q)},this.setEffects=function(L){if(y===ai){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let q=0;q<L.length;q++)if(L[q].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(W)},this.getViewport=function(L){return L.copy(ie)},this.setViewport=function(L,q,ae,R){L.isVector4?ie.set(L.x,L.y,L.z,L.w):ie.set(L,q,ae,R),Le.viewport(W.copy(ie).multiplyScalar(We()).round())},this.getScissor=function(L){return L.copy(Ee)},this.setScissor=function(L,q,ae,R){L.isVector4?Ee.set(L.x,L.y,L.z,L.w):Ee.set(L,q,ae,R),Le.scissor($.copy(Ee).multiplyScalar(We()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(L){Le.setScissorTest(De=L)},this.setOpaqueSort=function(L){ge=L},this.setTransparentSort=function(L){de=L},this.getClearColor=function(L){return L.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(L=!0,q=!0,ae=!0){let R=0;if(L){let D=!1;if(O!==null){let j=O.texture.format;D=g.has(j)}if(D){let j=O.texture.type,Q=p.has(j),re=H.getClearColor(),me=H.getClearAlpha(),ye=re.r,pe=re.g,Ce=re.b;Q?(x[0]=ye,x[1]=pe,x[2]=Ce,x[3]=me,K.clearBufferuiv(K.COLOR,0,x)):(v[0]=ye,v[1]=pe,v[2]=Ce,v[3]=me,K.clearBufferiv(K.COLOR,0,v))}else R|=K.COLOR_BUFFER_BIT}q&&(R|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(R|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R!==0&&K.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),P=L},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),H.dispose(),Pe.dispose(),te.dispose(),et.dispose(),Je.dispose(),U.dispose(),ve.dispose(),Z.dispose(),_e.dispose(),Re.dispose(),ce.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",bo),Ae.removeEventListener("sessionend",_i),Xi.stop()};function Ke(L){L.preventDefault(),Oo("WebGLRenderer: Context Lost."),T=!0}function it(){Oo("WebGLRenderer: Context Restored."),T=!1;let L=St.autoReset,q=Se.enabled,ae=Se.autoUpdate,R=Se.needsUpdate,D=Se.type;qe(),St.autoReset=L,Se.enabled=q,Se.autoUpdate=ae,Se.needsUpdate=R,Se.type=D}function Fe(L){st("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Tt(L){let q=L.target;q.removeEventListener("dispose",Tt),Yt(q)}function Yt(L){Xn(L),Je.remove(L)}function Xn(L){let q=Je.get(L).programs;q!==void 0&&(q.forEach(function(ae){ce.releaseProgram(ae)}),L.isShaderMaterial&&ce.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,ae,R,D,j){q===null&&(q=je);let Q=D.isMesh&&D.matrixWorld.determinantAffine()<0,re=Ef(L,q,ae,R,D);Le.setMaterial(R,Q);let me=ae.index,ye=1;if(R.wireframe===!0){if(me=Z.getWireframeAttribute(ae),me===void 0)return;ye=2}let pe=ae.drawRange,Ce=ae.attributes.position,ue=pe.start*ye,ke=(pe.start+pe.count)*ye;j!==null&&(ue=Math.max(ue,j.start*ye),ke=Math.min(ke,(j.start+j.count)*ye)),me!==null?(ue=Math.max(ue,0),ke=Math.min(ke,me.count)):Ce!=null&&(ue=Math.max(ue,0),ke=Math.min(ke,Ce.count));let nt=ke-ue;if(nt<0||nt===1/0)return;_e.setup(D,R,re,ae,me);let at,ct=se;if(me!==null&&(at=I.get(me),ct=we,ct.setIndex(at)),D.isMesh)R.wireframe===!0?(Le.setLineWidth(R.wireframeLinewidth*We()),ct.setMode(K.LINES)):ct.setMode(K.TRIANGLES);else if(D.isLine){let Et=R.linewidth;Et===void 0&&(Et=1),Le.setLineWidth(Et*We()),D.isLineSegments?ct.setMode(K.LINES):D.isLineLoop?ct.setMode(K.LINE_LOOP):ct.setMode(K.LINE_STRIP)}else D.isPoints?ct.setMode(K.POINTS):D.isSprite&&ct.setMode(K.TRIANGLES);if(D.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))ct.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Et=D._multiDrawStarts,Ne=D._multiDrawCounts,be=D._multiDrawCount,Ve=me?I.get(me).bytesPerElement:1,vt=Je.get(R).currentProgram.getUniforms();for(let dt=0;dt<be;dt++)vt.setValue(K,"_gl_DrawID",dt),ct.render(Et[dt]/Ve,Ne[dt])}else if(D.isInstancedMesh)ct.renderInstances(ue,nt,D.count);else if(ae.isInstancedBufferGeometry){let Et=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ne=Math.min(ae.instanceCount,Et);ct.renderInstances(ue,nt,Ne)}else ct.render(ue,nt)};function ia(L,q,ae,R){P!==null&&L.isNodeMaterial&&P.setObject(R,L),Xe===!0&&ne.setState(L,ae,!1),L.transparent===!0&&L.side===Wt&&L.forceSinglePass===!1?(L.side=Dn,L.needsUpdate=!0,gr(L,q,R),L.side=$i,L.needsUpdate=!0,gr(L,q,R),L.side=Wt):gr(L,q,R)}this.compile=function(L,q,ae=null){ae===null&&(ae=L),P!==null&&P.renderStart(L,q,ae),M=te.get(ae),M.init(q),S.push(M),ae.traverseVisible(function(D){D.isLight&&D.layers.test(q.layers)&&(M.pushLight(D),D.castShadow&&M.pushShadow(D))}),L!==ae&&L.traverseVisible(function(D){D.isLight&&D.layers.test(q.layers)&&(M.pushLight(D),D.castShadow&&M.pushShadow(D))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),ut=this.localClippingEnabled,Xe=ne.init(this.clippingPlanes,ut),Xe===!0&&ne.setGlobalState(this.clippingPlanes,q),P!==null&&Se.render(M.state.shadowsArray,ae,q);let R=new Set;return L.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let j=D.material;if(j)if(Array.isArray(j))for(let Q=0;Q<j.length;Q++){let re=j[Q];ia(re,ae,q,D),R.add(re)}else ia(j,ae,q,D),R.add(j)}),M=S.pop(),P!==null&&P.renderEnd(),R},this.compileAsync=function(L,q,ae=null){let R=this.compile(L,q,ae);return new Promise(D=>{function j(){if(R.forEach(function(Q){let me=Je.get(Q).currentProgram;(me===void 0||me.isReady())&&R.delete(Q)}),R.size===0){D(L);return}setTimeout(j,10)}ft.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let go=null;function Kc(L){go&&go(L)}function bo(){Xi.stop()}function _i(){Xi.start()}let Xi=new Um;Xi.setAnimationLoop(Kc),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(L){go=L,Ae.setAnimationLoop(L),L===null?Xi.stop():Xi.start()},Ae.addEventListener("sessionstart",bo),Ae.addEventListener("sessionend",_i),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;P!==null&&P.renderStart(L,q);let ae=Ae.enabled===!0&&Ae.isPresenting===!0,R=A!==null&&(O===null||ae)&&A.begin(E,O);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(q),q=Ae.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,q,O),M=te.get(L,S.length),M.init(q),M.state.textureUnits=et.getTextureUnits(),S.push(M),ze.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Me.setFromArrayCamera(q):fe.setFromProjectionMatrix(ze,wi,q.reversedDepth),ut=this.localClippingEnabled,Xe=ne.init(this.clippingPlanes,ut),w=Pe.get(L,b.length),w.init(),b.push(w),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let Q=E.xr.getDepthSensingMesh();Q!==null&&xo(Q,q,-1/0,E.sortObjects)}xo(L,q,0,E.sortObjects),w.finish(),P!==null&&P.updateLights(M.state.lightsArray),E.sortObjects===!0&&w.sort(ge,de),Ye=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,Ye&&H.addToRenderList(w,L),this.info.autoReset===!0&&this.info.reset(),Xe===!0&&ne.beginShadows();let D=M.state.shadowsArray;if(Se.render(D,L,q),Xe===!0&&ne.endShadows(),(R&&A.hasRenderPass())===!1){let Q=w.opaque,re=w.transmissive;if(M.setupLights(),q.isArrayCamera){let me=q.cameras;if(re.length>0)for(let ye=0,pe=me.length;ye<pe;ye++){let Ce=me[ye];vo(Q,re,L,Ce)}Ye&&H.render(L);for(let ye=0,pe=me.length;ye<pe;ye++){let Ce=me[ye];Bs(w,L,Ce,Ce.viewport)}}else re.length>0&&vo(Q,re,L,q),Ye&&H.render(L),Bs(w,L,q)}O!==null&&N===0&&(et.updateMultisampleRenderTarget(O),et.updateRenderTargetMipmap(O)),R&&A.end(E),L.isScene===!0&&L.onAfterRender(E,L,q),_e.resetDefaultState(),B=-1,z=null,S.pop(),S.length>0?(M=S[S.length-1],et.setTextureUnits(M.state.textureUnits),Xe===!0&&ne.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,P!==null&&P.renderEnd()};function xo(L,q,ae,R){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)ae=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){let Q=q.isArrayCamera?Me:fe;if(!L.frustumCulled||L.intersectsFrustum(Q)){R&&Qe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ze);let re=ve.update(L),me=L.material;me.visible&&w.push(L,re,me,ae,Qe.z,null,q)}}else if(L.isMesh||L.isLine||L.isPoints){let Q=q.isArrayCamera?Me:fe;if(!L.frustumCulled||L.intersectsFrustum(Q)){let re=ve.update(L),me=L.material;if(R&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Qe.copy(L.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),Qe.copy(re.boundingSphere.center)),Qe.applyMatrix4(L.matrixWorld).applyMatrix4(ze)),Array.isArray(me)){let ye=re.groups;for(let pe=0,Ce=ye.length;pe<Ce;pe++){let ue=ye[pe],ke=me[ue.materialIndex];ke&&ke.visible&&w.push(L,re,ke,ae,Qe.z,ue,q)}}else me.visible&&w.push(L,re,me,ae,Qe.z,null,q)}}}let j=L.children;for(let Q=0,re=j.length;Q<re;Q++)xo(j[Q],q,ae,R)}function Bs(L,q,ae,R){let{opaque:D,transmissive:j,transparent:Q}=L;M.setupLightsView(ae),Xe===!0&&ne.setGlobalState(E.clippingPlanes,ae),R&&Le.viewport(W.copy(R)),D.length>0&&mr(D,q,ae),j.length>0&&mr(j,q,ae),Q.length>0&&mr(Q,q,ae),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function vo(L,q,ae,R){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[R.id]===void 0){let ue=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[R.id]=new Ln(1,1,{generateMipmaps:!0,type:ue?Ui:ai,minFilter:Vn,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let j=M.state.transmissionRenderTarget[R.id],Q=R.viewport||W;j.setSize(Q.z*E.transmissionResolutionScale,Q.w*E.transmissionResolutionScale);let re=E.getRenderTarget(),me=E.getActiveCubeFace(),ye=E.getActiveMipmapLevel();E.setRenderTarget(j),E.getClearColor(Y),J=E.getClearAlpha(),J<1&&E.setClearColor(16777215,.5),E.clear(),Ye&&H.render(ae);let pe=E.toneMapping;E.toneMapping=es;let Ce=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),M.setupLightsView(R),Xe===!0&&ne.setGlobalState(E.clippingPlanes,R),mr(L,ae,R),et.updateMultisampleRenderTarget(j),et.updateRenderTargetMipmap(j),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let ke=0,nt=q.length;ke<nt;ke++){let at=q[ke],{object:ct,geometry:Et,material:Ne,group:be}=at;if(Ne.side===Wt&&ct.layers.test(R.layers)){let Ve=Ne.side;Ne.side=Dn,Ne.needsUpdate=!0,Yc(ct,ae,R,Et,Ne,be),Ne.side=Ve,Ne.needsUpdate=!0,ue=!0}}ue===!0&&(et.updateMultisampleRenderTarget(j),et.updateRenderTargetMipmap(j))}E.setRenderTarget(re,me,ye),E.setClearColor(Y,J),Ce!==void 0&&(R.viewport=Ce),E.toneMapping=pe}function mr(L,q,ae){let R=q.isScene===!0?q.overrideMaterial:null;for(let D=0,j=L.length;D<j;D++){let Q=L[D],{object:re,geometry:me,group:ye}=Q,pe=Q.material;pe.allowOverride===!0&&R!==null&&(pe=R),re.layers.test(ae.layers)&&Yc(re,q,ae,me,pe,ye)}}function Yc(L,q,ae,R,D,j){P!==null&&D.isNodeMaterial&&P.setObject(L,D),L.onBeforeRender(E,q,ae,R,D,j),L.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),D.onBeforeRender(E,q,ae,R,L,j),D.transparent===!0&&D.side===Wt&&D.forceSinglePass===!1?(D.side=Dn,D.needsUpdate=!0,E.renderBufferDirect(ae,q,R,D,L,j),D.side=$i,D.needsUpdate=!0,E.renderBufferDirect(ae,q,R,D,L,j),D.side=Wt):E.renderBufferDirect(ae,q,R,D,L,j),L.onAfterRender(E,q,ae,R,D,j)}function yo(L){let q=0;for(let ae of L)ae.texture!==null&&q++;return q}function gr(L,q,ae){q.isScene!==!0&&(q=je);let R=Je.get(L),D=M.state.lights,j=M.state.shadowsArray,Q=D.state.version,re=ce.getParameters(L,D.state,j,q,ae,M.state.lightProbeGridArray),me=ce.getProgramCacheKey(re),ye=R.programs;R.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?q.environment:null,R.fog=q.fog;let pe=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;R.envMap=U.get(L.envMap||R.environment,pe),R.envMapRotation=R.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,ye===void 0&&(L.addEventListener("dispose",Tt),ye=new Map,R.programs=ye,R.programVariants=new Map);let Ce=ye.get(me);if(Ce!==void 0){if(R.currentProgram===Ce&&R.lightsStateVersion===Q)return sa(L,re),Ce}else re.uniforms=ce.getUniforms(L),P!==null&&L.isNodeMaterial&&P.build(L,ae,re),L.onBeforeCompile(re,E),Ce=ce.acquireProgram(re,me),ye.set(me,Ce),R.uniforms=re.uniforms;let ue=R.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ue.clippingPlanes=ne.uniform),sa(L,re),R.needsLights=Jc(L),R.lightsStateVersion=Q,R.needsLights&&(ue.ambientLightColor.value=D.state.ambient,ue.lightProbe.value=D.state.probe,ue.sunLights.value=D.state.sun,ue.sunLightShadows.value=D.state.sunShadow,ue.directionalLights.value=D.state.directional,ue.directionalLightShadows.value=D.state.directionalShadow,ue.spotLights.value=D.state.spot,ue.spotLightShadows.value=D.state.spotShadow,ue.rectAreaLights.value=D.state.rectArea,ue.ltc_1.value=D.state.rectAreaLTC1,ue.ltc_2.value=D.state.rectAreaLTC2,ue.pointLights.value=D.state.point,ue.pointLightShadows.value=D.state.pointShadow,ue.hemisphereLights.value=D.state.hemi,ue.sunShadowMatrix.value=D.state.sunShadowMatrix,ue.sunShadowCascade.value=D.state.sunShadowCascade,ue.directionalShadowMatrix.value=D.state.directionalShadowMatrix,ue.spotLightMatrix.value=D.state.spotLightMatrix,ue.spotLightMap.value=D.state.spotLightMap,ue.pointShadowMatrix.value=D.state.pointShadowMatrix),R.numLightProbeGrids=yo(M.state.lightProbeGridArray),R.currentProgram=Ce,R.uniformsList=null,Ce}function In(L,q,ae,R,D){let j=Je.get(L),Q=j.currentProgram.id+","+R+","+D,re=j.programVariants.get(Q);return re===void 0?(re=gr(L,q,ae),j.programVariants.set(Q,re)):(j.currentProgram=re,j.uniformsList=null,j.outputColorSpace=R,j.toneMapping=D),re}function ui(L){if(L.uniformsList===null){let q=L.currentProgram.getUniforms();L.uniformsList=qa.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function sa(L,q){let ae=Je.get(L);ae.outputColorSpace=q.outputColorSpace,ae.batching=q.batching,ae.batchingColor=q.batchingColor,ae.instancing=q.instancing,ae.instancingColor=q.instancingColor,ae.instancingMorph=q.instancingMorph,ae.skinning=q.skinning,ae.morphTargets=q.morphTargets,ae.morphNormals=q.morphNormals,ae.morphColors=q.morphColors,ae.morphTargetsCount=q.morphTargetsCount,ae.numClippingPlanes=q.numClippingPlanes,ae.numIntersection=q.numClipIntersection,ae.vertexAlphas=q.vertexAlphas,ae.vertexTangents=q.vertexTangents,ae.toneMapping=q.toneMapping}function Ef(L,q,ae,R,D){q.isScene!==!0&&(q=je),et.resetTextureUnits();let j=q.fog,Q=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?q.environment:null,re=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:mt.workingColorSpace,me=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,ye=U.get(R.envMap||Q,me),pe=R.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Ce=!!ae.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),ue=!!ae.morphAttributes.position,ke=!!ae.morphAttributes.normal,nt=!!ae.morphAttributes.color,at=es;R.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(at=E.toneMapping);let ct=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Et=ct!==void 0?ct.length:0,Ne=Je.get(R),be=M.state.lights;if(Xe===!0&&(ut===!0||L!==z)){let It=L===z&&R.id===B;ne.setState(R,L,It)}let Ve=!1,vt=!1;R.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==be.state.version||D.isBatchedMesh&&Ne.batching===!1||!D.isBatchedMesh&&Ne.batching===!0||D.isBatchedMesh&&Ne.batchingColor===!0&&D._colorsTexture===null||D.isBatchedMesh&&Ne.batchingColor===!1&&D._colorsTexture!==null||D.isInstancedMesh&&Ne.instancing===!1||!D.isInstancedMesh&&Ne.instancing===!0||D.isSkinnedMesh&&Ne.skinning===!1||!D.isSkinnedMesh&&Ne.skinning===!0||D.isInstancedMesh&&Ne.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Ne.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Ne.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Ne.instancingMorph===!1&&D.morphTexture!==null||Ne.envMap!==ye||R.fog===!0&&Ne.fog!==j||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ne.numPlanes||Ne.numIntersection!==ne.numIntersection)||Ne.vertexAlphas!==pe||Ne.vertexTangents!==Ce||Ne.morphTargets!==ue||Ne.morphNormals!==ke||Ne.morphColors!==nt||Ne.morphTargetsCount!==Et||Ne.numLightProbeGrids!==yo(M.state.lightProbeGridArray)?Ve=!0:(Ne.outputColorSpace!==re||Ne.toneMapping!==at)&&(vt=!0):(Ve=!0,Ne.__version=R.version);let dt=Ne.currentProgram;(Ve===!0||vt===!0)&&(dt=vt===!0?In(R,q,D,re,at):gr(R,q,D),P&&R.isNodeMaterial&&P.onUpdateProgram(R,dt,Ne));let xn=!1,an=!1,fn=!1,$e=dt.getUniforms(),Jt=Ne.uniforms;if(Le.useProgram(dt.program)&&(xn=!0,an=!0,fn=!0),R.id!==B&&(B=R.id,an=!0),xn||z!==L){Le.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),$e.setValue(K,"projectionMatrix",L.projectionMatrix),$e.setValue(K,"viewMatrix",L.matrixWorldInverse);let Zt=$e.map.cameraPosition;Zt!==void 0&&Zt.setValue(K,Ue.setFromMatrixPosition(L.matrixWorld)),ht.logarithmicDepthBuffer&&$e.setValue(K,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&$e.setValue(K,"isOrthographic",L.isOrthographicCamera===!0),z!==L&&(z=L,an=!0,fn=!0)}if(Ne.needsLights&&(be.state.sunShadowMap.length>0&&$e.setValue(K,"sunShadowMap",be.state.sunShadowMap,et),be.state.directionalShadowMap.length>0&&$e.setValue(K,"directionalShadowMap",be.state.directionalShadowMap,et),be.state.spotShadowMap.length>0&&$e.setValue(K,"spotShadowMap",be.state.spotShadowMap,et),be.state.pointShadowMap.length>0&&$e.setValue(K,"pointShadowMap",be.state.pointShadowMap,et)),D.isSkinnedMesh){$e.setOptional(K,D,"bindMatrix"),$e.setOptional(K,D,"bindMatrixInverse");let It=D.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),$e.setValue(K,"boneTexture",It.boneTexture,et))}D.isBatchedMesh&&($e.setOptional(K,D,"batchingTexture"),$e.setValue(K,"batchingTexture",D._matricesTexture,et),$e.setOptional(K,D,"batchingIdTexture"),$e.setValue(K,"batchingIdTexture",D._indirectTexture,et),$e.setOptional(K,D,"batchingColorTexture"),D._colorsTexture!==null&&$e.setValue(K,"batchingColorTexture",D._colorsTexture,et));let vn=ae.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&le.update(D,ae,dt),(an||Ne.receiveShadow!==D.receiveShadow)&&(Ne.receiveShadow=D.receiveShadow,$e.setValue(K,"receiveShadow",D.receiveShadow)),(R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial)&&R.envMap===null&&q.environment!==null&&(Jt.envMapIntensity.value=q.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=oM()),an){if($e.setValue(K,"toneMappingExposure",E.toneMappingExposure),Ne.needsLights&&Rf(Jt,fn),j&&R.fog===!0&&Te.refreshFogUniforms(Jt,j),Te.refreshMaterialUniforms(Jt,R,ee,he,M.state.transmissionRenderTarget[L.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let It=_,Zt=0;for(let jn of M.state.lightProbeGridArray)jn.texture!==null&&(It.textures[Zt]=jn.texture,It.min[Zt]=jn.boundingBox.min,It.max[Zt]=jn.boundingBox.max,It.resolution[Zt]=jn.resolution,Zt++);for(let jn in It)It[jn].length=Zt;Jt.probesSH.value=It.textures,Jt.probesMin.value=It.min,Jt.probesMax.value=It.max,Jt.probesResolution.value=It.resolution}qa.upload(K,ui(Ne),Jt,et)}if(R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(qa.upload(K,ui(Ne),Jt,et),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&$e.setValue(K,"center",D.center),$e.setValue(K,"modelViewMatrix",D.modelViewMatrix),$e.setValue(K,"normalMatrix",D.normalMatrix),$e.setValue(K,"modelMatrix",D.matrixWorld),R.uniformsGroups!==void 0){let It=R.uniformsGroups;for(let Zt=0,jn=It.length;Zt<jn;Zt++){let Xt=It[Zt];Re.update(Xt,dt),Re.bind(Xt,dt)}}return dt}function Rf(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.sunLights.needsUpdate=q,L.sunLightShadows.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function Jc(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(L,q,ae){let R=Je.get(L);R.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),Je.get(L.texture).__webglTexture=q,Je.get(L.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:ae,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,q){let ae=Je.get(L);ae.__webglFramebuffer=q,ae.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,ae=0){O=L,V=q,N=ae;let R=null,D=!1,j=!1;if(L){let re=Je.get(L);if(re.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(K.FRAMEBUFFER,re.__webglFramebuffer),W.copy(L.viewport),$.copy(L.scissor),oe=L.scissorTest,Le.viewport(W),Le.scissor($),Le.setScissorTest(oe),B=-1;return}else if(re.__webglFramebuffer===void 0)et.setupRenderTarget(L);else if(re.__hasExternalTextures)et.rebindTextures(L,Je.get(L.texture).__webglTexture,Je.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let pe=L.depthTexture;if(re.__boundDepthTexture!==pe){if(pe!==null&&Je.has(pe)&&(L.width!==pe.image.width||L.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(L)}}let me=L.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(j=!0);let ye=Je.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ye[q])?R=ye[q][ae]:R=ye[q],D=!0):L.samples>0&&et.useMultisampledRTT(L)===!1?R=Je.get(L).__webglMultisampledFramebuffer:Array.isArray(ye)?R=ye[ae]:R=ye,W.copy(L.viewport),$.copy(L.scissor),oe=L.scissorTest}else W.copy(ie).multiplyScalar(ee).floor(),$.copy(Ee).multiplyScalar(ee).floor(),oe=De;if(ae!==0&&(R=F),Le.bindFramebuffer(K.FRAMEBUFFER,R)&&Le.drawBuffers(L,R),Le.viewport(W),Le.scissor($),Le.setScissorTest(oe),D){let re=Je.get(L.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+q,re.__webglTexture,ae)}else if(j){let re=q;for(let me=0;me<L.textures.length;me++){let ye=Je.get(L.textures[me]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+me,ye.__webglTexture,ae,re)}}else if(L!==null&&ae!==0){let re=Je.get(L.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,re.__webglTexture,ae)}B=-1};function _o(L){let q=Je.get(L);return(q.__readFormat!==L.format||q.__readType!==L.type)&&(q.__readFormat=L.format,q.__readType=L.type,q.__formatReadable=ht.textureFormatReadable(L.format),q.__typeReadable=ht.textureTypeReadable(L.type)),q}this.readRenderTargetPixels=function(L,q,ae,R,D,j,Q,re=0){if(!(L&&L.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Je.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Q!==void 0&&(me=me[Q],Array.isArray(me)&&(me=me[0])),me){Le.bindFramebuffer(K.FRAMEBUFFER,me);try{let ye=L.textures[re],pe=ye.format,Ce=ye.type;L.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+re);let ue=_o(ye);if(ue.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-R&&ae>=0&&ae<=L.height-D&&K.readPixels(q,ae,R,D,xe.convert(pe),xe.convert(Ce),j)}finally{let ye=O!==null?Je.get(O).__webglFramebuffer:null;Le.bindFramebuffer(K.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(L,q,ae,R,D,j,Q,re=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Je.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Q!==void 0&&(me=me[Q],Array.isArray(me)&&(me=me[0])),me)if(q>=0&&q<=L.width-R&&ae>=0&&ae<=L.height-D){Le.bindFramebuffer(K.FRAMEBUFFER,me);let ye=L.textures[re],pe=ye.format,Ce=ye.type;L.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+re);let ue=_o(ye);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,ke),K.bufferData(K.PIXEL_PACK_BUFFER,j.byteLength,K.STREAM_READ),K.readPixels(q,ae,R,D,xe.convert(pe),xe.convert(Ce),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let nt=O!==null?Je.get(O).__webglFramebuffer:null;Le.bindFramebuffer(K.FRAMEBUFFER,nt);let at=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await um(K,at,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,ke),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,j),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(ke),K.deleteSync(at),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,q=null,ae=0){let R=Math.pow(2,-ae),D=Math.floor(L.image.width*R),j=Math.floor(L.image.height*R),Q=q!==null?q.x:0,re=q!==null?q.y:0;et.setTexture2D(L,0),K.copyTexSubImage2D(K.TEXTURE_2D,ae,0,0,Q,re,D,j),Le.unbindTexture()},this.copyTextureToTexture=function(L,q,ae=null,R=null,D=0,j=0){let Q,re,me,ye,pe,Ce,ue,ke,nt,at=L.isCompressedTexture?L.mipmaps[j]:L.image;if(ae!==null)Q=ae.max.x-ae.min.x,re=ae.max.y-ae.min.y,me=ae.isBox3?ae.max.z-ae.min.z:1,ye=ae.min.x,pe=ae.min.y,Ce=ae.isBox3?ae.min.z:0;else{let $e=Math.pow(2,-D);Q=Math.floor(at.width*$e),re=Math.floor(at.height*$e),L.isDataArrayTexture?me=at.depth:L.isData3DTexture?me=Math.floor(at.depth*$e):me=1,ye=0,pe=0,Ce=0}R!==null?(ue=R.x,ke=R.y,nt=R.z):(ue=0,ke=0,nt=0);let ct=xe.convert(q.format),Et=xe.convert(q.type),Ne;q.isData3DTexture?(et.setTexture3D(q,0),Ne=K.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(et.setTexture2DArray(q,0),Ne=K.TEXTURE_2D_ARRAY):(et.setTexture2D(q,0),Ne=K.TEXTURE_2D),Le.activeTexture(K.TEXTURE0),Le.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,q.flipY),Le.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Le.pixelStorei(K.UNPACK_ALIGNMENT,q.unpackAlignment);let be=Le.getParameter(K.UNPACK_ROW_LENGTH),Ve=Le.getParameter(K.UNPACK_IMAGE_HEIGHT),vt=Le.getParameter(K.UNPACK_SKIP_PIXELS),dt=Le.getParameter(K.UNPACK_SKIP_ROWS),xn=Le.getParameter(K.UNPACK_SKIP_IMAGES);Le.pixelStorei(K.UNPACK_ROW_LENGTH,at.width),Le.pixelStorei(K.UNPACK_IMAGE_HEIGHT,at.height),Le.pixelStorei(K.UNPACK_SKIP_PIXELS,ye),Le.pixelStorei(K.UNPACK_SKIP_ROWS,pe),Le.pixelStorei(K.UNPACK_SKIP_IMAGES,Ce);let an=L.isDataArrayTexture||L.isData3DTexture,fn=q.isDataArrayTexture||q.isData3DTexture;if(L.isDepthTexture){let $e=Je.get(L),Jt=Je.get(q),vn=Je.get($e.__renderTarget),It=Je.get(Jt.__renderTarget);Le.bindFramebuffer(K.READ_FRAMEBUFFER,vn.__webglFramebuffer),Le.bindFramebuffer(K.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Zt=0;Zt<me;Zt++)an&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Je.get(L).__webglTexture,D,Ce+Zt),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Je.get(q).__webglTexture,j,nt+Zt)),K.blitFramebuffer(ye,pe,ye+Q,pe+re,ue,ke,ue+Q,ke+re,K.DEPTH_BUFFER_BIT,K.NEAREST);Le.bindFramebuffer(K.READ_FRAMEBUFFER,null),Le.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(D!==0||L.isRenderTargetTexture||Je.has(L)){let $e=Je.get(L),Jt=Je.get(q);Le.bindFramebuffer(K.READ_FRAMEBUFFER,C),Le.bindFramebuffer(K.DRAW_FRAMEBUFFER,k);for(let vn=0;vn<me;vn++)an?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,$e.__webglTexture,D,Ce+vn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,$e.__webglTexture,D),fn?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Jt.__webglTexture,j,nt+vn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Jt.__webglTexture,j),D!==0?K.blitFramebuffer(ye,pe,ye+Q,pe+re,ue,ke,ue+Q,ke+re,K.COLOR_BUFFER_BIT,K.NEAREST):fn?K.copyTexSubImage3D(Ne,j,ue,ke,nt+vn,ye,pe,Q,re):K.copyTexSubImage2D(Ne,j,ue,ke,ye,pe,Q,re);Le.bindFramebuffer(K.READ_FRAMEBUFFER,null),Le.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else fn?L.isDataTexture||L.isData3DTexture?K.texSubImage3D(Ne,j,ue,ke,nt,Q,re,me,ct,Et,at.data):q.isCompressedArrayTexture?K.compressedTexSubImage3D(Ne,j,ue,ke,nt,Q,re,me,ct,at.data):K.texSubImage3D(Ne,j,ue,ke,nt,Q,re,me,ct,Et,at):L.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,j,ue,ke,Q,re,ct,Et,at.data):L.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,j,ue,ke,at.width,at.height,ct,at.data):K.texSubImage2D(K.TEXTURE_2D,j,ue,ke,Q,re,ct,Et,at);Le.pixelStorei(K.UNPACK_ROW_LENGTH,be),Le.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ve),Le.pixelStorei(K.UNPACK_SKIP_PIXELS,vt),Le.pixelStorei(K.UNPACK_SKIP_ROWS,dt),Le.pixelStorei(K.UNPACK_SKIP_IMAGES,xn),j===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&K.generateMipmap(Ne),Le.unbindTexture()},this.initRenderTarget=function(L){Je.get(L).__webglFramebuffer===void 0&&et.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?et.setTextureCube(L,0):L.isData3DTexture?et.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?et.setTexture2DArray(L,0):et.setTexture2D(L,0),Le.unbindTexture()},this.resetState=function(){V=0,N=0,O=null,Le.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Mc=new G;function Ei(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Mc.copy(e),Mc[n]=0,Mc.normalize();let l=.5*a/(a+o),u=1-Mc.angleTo(i)/c;return Math.sign(Mc[t])===1?u*l:o/(a+o)+l+l*(1-u)}var Zu=class i extends Rn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new G,l=new G,u=new G(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,m=f.length/6,y=new G,g=.5/a;for(let p=0,x=0;p<f.length;p+=3,x+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[p+0]=u.x*Math.sign(c.x)+l.x*r,f[p+1]=u.y*Math.sign(c.y)+l.y*r,f[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:y.set(1,0,0),h[x+0]=Ei(y,l,"z","y",r,n),h[x+1]=1-Ei(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),h[x+0]=1-Ei(y,l,"z","y",r,n),h[x+1]=1-Ei(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),h[x+0]=1-Ei(y,l,"x","z",r,e),h[x+1]=Ei(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),h[x+0]=1-Ei(y,l,"x","z",r,e),h[x+1]=1-Ei(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),h[x+0]=1-Ei(y,l,"x","y",r,e),h[x+1]=1-Ei(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),h[x+0]=Ei(y,l,"x","y",r,e),h[x+1]=1-Ei(y,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var{PI:lt,sin:Mt,cos:Ot}=Math,ot=[-1,1],bi=(i=0,e=0,t=0)=>new G(i,e,t);function tn(i,e=0,t=0,n=0,s=0){let r=new Lt;return r.position.set(e,t,n),r.rotation.y=s,i?.add(r),r}var cM=new Rn,lM=new Qn(1,12,8),fd=new Map;function Km(i,e){return fd.has(i)||fd.set(i,e()),fd.get(i)}var uM=bi(0,1,0),Qu=new Ge,dd=new Gt,Sc=bi(),Zs=bi(),hd=new Be,Ym=new rt,Jm=new ii,Zm=new Gt,OT=bi(1,1,1);function $u(i,e,t){return i||e||t?dd.setFromEuler(Jm.set(i||0,e||0,t||0,"YXZ")):Zm}function cn(i,e){let t=[],n=[],s=[],r=[],a=new Be,o=0;function c(v=0,_=0,w=0,M=0,b=0,S=0){a.makeRotationFromEuler(Jm.set(b,M,S,"YXZ")).setPosition(v,_,w)}function l(v,_,w=0,M=0,b=0,S=1,A=1,E=1,T=Zm){o++;let P=t.length/3,F=v.attributes;hd.compose(Sc.set(w,M,b),T,Zs.set(S,A,E)).premultiply(a),Ym.getNormalMatrix(hd),Qu.set(_);for(let C=0;C<F.position.count;C++)Sc.fromBufferAttribute(F.position,C).applyMatrix4(hd),Zs.fromBufferAttribute(F.normal,C).applyNormalMatrix(Ym),t.push(Sc.x,Sc.y,Sc.z),n.push(Zs.x,Zs.y,Zs.z),s.push(Qu.r,Qu.g,Qu.b);if(v.index)for(let C of v.index.array)r.push(P+C);else for(let C=0;C<F.position.count;C++)r.push(P+C)}function u(v,_,w,M,b,S,A,E=0,T=0,P=0,F=0){if(!(b>0&&S>0&&A>0))return;let C=E?new Zu(b,S,A,1,Math.min(E,b/2,S/2,A/2)):cM;l(C,v,_,w,M,E?1:b,E?1:S,E?1:A,$u(T,P,F))}function f(v,_,w,M,b,S,A,E=0,T=0,P=0){l(lM,v,_,w,M,b,S,A,$u(E,T,P))}function d(v,_,w,M,b,S,A,E=16,T=0,P=0,F=0){let C=S===b,k=C?Km("c"+E,()=>new Zn(1,1,1,E)):new Zn(b,S,A,E);l(k,v,_,w,M,C?b:1,C?A:1,C?b:1,$u(T,P,F))}function h(v,_,w,M,b,S,A,E,T=_,P=8){let F=_===T?Km("c"+P,()=>new Zn(1,1,1,P)):new Zn(T/_,1,1,P);Zs.set(S-w,A-M,E-b);let C=Zs.length();C&&(dd.setFromUnitVectors(uM,Zs.normalize()),l(F,v,(w+S)/2,(M+A)/2,(b+E)/2,_,C,_,dd))}function m(v,_,w,M,b,S,A=0,E=0,T=0,P=lt*2,F=24){l(new pi(b,S,6,F,P),v,_,w,M,1,1,1,$u(A,E,T))}function y(v,_,w,M=12){l(new nc(new Fa(w.map(b=>bi(...b))),M,_,6,!1),v)}function g(v,_,w=20,M=1){let b=[],S=[],A=new bt,E=P=>Math.sign(P)*Math.pow(Math.abs(P),M);for(let[P,[F,C,k,V=0,N=0]]of _.entries())for(let O=0;O<w;O++){let B=2*lt*O/w;if(b.push(N+C*E(Mt(B)),F,V+k*E(Ot(B))),P){let z=(P-1)*w+O,W=(P-1)*w+(O+1)%w;S.push(z,W,W+w,z,W+w,z+w)}}let T=(_.length-1)*w;for(let P=1;P<w-1;P++)S.push(0,P+1,P,T,T+P,T+P+1);A.setAttribute("position",new tt(b,3)),A.setIndex(S),A.computeVertexNormals(),l(A,v)}function p(v,_){let w=new bt,M=[];for(let b=1;b<_.length-1;b++)M.push(0,b,b+1);w.setAttribute("position",new tt(_.flat(),3)),w.setIndex(M),w.computeVertexNormals(),w.attributes.normal.getZ(0)<0&&(w.setIndex(M.reverse()),w.computeVertexNormals()),l(w,v)}function x(v="\u7EC6\u8282",_=!0){if(!t.length)return;let w=new bt;w.setAttribute("position",new tt(t,3)),w.setAttribute("normal",new tt(n,3)),w.setAttribute("color",new tt(s,3)),w.setIndex(r);let M=new _t(w,e||new Nt({vertexColors:!0}));return M.name=v,M.userData.pieces=o,M.castShadow=_,M.receiveShadow=!0,i.add(M),M}return{box:u,oval:f,tube:d,rod:h,hoop:m,path:y,loft:g,place:l,patch:p,bake:x,local:c}}function Oi(i,e,t,n,s,r,a,o=0,c=0,l=!1,u=!1){let f=e.isTexture?e:new _s(e);f.colorSpace=jt,f.anisotropy=4;let d=l?en:Nt,h=new _t(new mn(r,a),new d({map:f,transparent:u,depthWrite:!u}));return h.position.set(t,n,s),h.rotation.set(c,o,0,"YXZ"),i.add(h),h}function Ri(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n}function ss(i,e,t,n,s,r,a=.34){let o=Ri(64,64,l=>{let u=l.createRadialGradient(32,32,1,32,32,32);u.addColorStop(0,"#191423"),u.addColorStop(.57,"#241c2f97"),u.addColorStop(1,"#281b3300"),l.fillStyle=u,l.fillRect(0,0,64,64)}),c=Oi(i,o,e,t,n,s,r,0,-lt/2,!0,!0);return c.material.opacity=a,c}function Qs(i){let e=new Set;i.traverse(t=>{if(t.geometry&&e.add(t.geometry),t.material)for(let n of Array.isArray(t.material)?t.material:[t.material])e.add(n),n.map&&e.add(n.map);t.isLight&&t.shadow&&e.add(t.shadow)});for(let t of e)t.dispose?.();i.removeFromParent()}function fM(i,e){let{facade:t,building:n,title:s,landing:r,z:a}=e,o=n===50||n===47?1.126:.988,c=r.yaw,l=tn(i,t.x-o*Ot(c),a,-t.y+o*Mt(c),c+1.5*lt),u=cn(l),{box:f,rod:d}=u,h=3491415,m=12831164,y=15850929,g=s.startsWith("\u5357\u82D1")?"#235c58":s.startsWith("\u6587\u82D1")?"#973e31":"#244568",p=Ri(432,516,(x,v,_)=>{let w=x.createLinearGradient(0,0,0,_);w.addColorStop(0,"#52758b"),w.addColorStop(.36,"#7c9baa"),w.addColorStop(.52,"#516b78"),w.addColorStop(1,"#263c4a"),x.fillStyle=w,x.fillRect(0,0,v,_),x.fillStyle="#1d344441";for(let M=-1;M<14;M++){let b=37*M,S=166+77*Mt(M*5.16);x.fillRect(b-4,S+42,9,244);for(let A=0;A<5;A++)x.beginPath(),x.ellipse(b+18*Ot(1.6*A),S+22*Mt(A),32,53,0,0,2*lt),x.fill()}x.beginPath(),x.fillStyle="#fff9e912",x.moveTo(v*.31,0),x.lineTo(v*.94,0),x.lineTo(v*.18,_),x.lineTo(-153,_),x.fill(),x.fillStyle=g,x.fillRect(0,264,v,36),x.fillStyle="#efcd85",x.fillRect(0,260,v,4),x.fillRect(0,302,v,3),x.textAlign="center",x.font="bold 19px system-ui",x.fillStyle="#fff6d6";for(let M of[112,320])x.fillText(s,M,289),x.fillStyle="#fcf1d3",x.fillRect(M<216?151:250,142,32,44),x.fillStyle=g,x.font="bold 22px system-ui",x.fillText("\u62C9",M<216?167:266,172),x.font="bold 19px system-ui",x.fillStyle="#fff6d6"});f(h,0,1.16,-.074,2.017,2.32,.224),Oi(l,p,0,1.16,.047,1.92,2.29);for(let x of[-1,1]){f(m,x*.969,1.16,.075,.068,2.32,.093),f(m,x*.023,1.136,.072,.038,2.27,.053),f(11581099,x*.489,.11,.061,.893,.157,.032),f(y,.491*x,.18,.082,.865,.013,.014);for(let v of[.296,1.93])f(h,x*.92,v,.092,.061,.136,.062);for(let v of[.704,1.374])d(h,.026,x*.126,v,.042,x*.126,v,.144);d(y,.019,.126*x,.608,.145,.126*x,1.47,.145)}for(let x of[.032,2.288])f(m,0,x,.073,2.005,.064,.079);return f(h,.97,1.205,.145,.144,.253,.107,.012),f(10158009,.97,1.282,.202,.097,.018,.008),f(y,.97,1.187,.202,.067,.045,.008),f(h,.97,1.192,.208,.065,.01,.006),u.bake(s+" \xB7 \u73BB\u7483\u95E8",!1),l}function Qm(i,e,t){let n=new Map;return(s,r)=>{for(let a of e){if(!a.facade)continue;let o=(s-a.x)**2+(r-a.y)**2,c=n.get(a);!c&&o<2025&&t(a.building)&&n.set(a,fM(i,a)),c&&o>3844&&(Qs(c),i.remove(c),n.delete(a))}}}var nn=16773589,Bi=13605989,xi=15121795,Sn=5464952,qt=2371651,ln=12025411;var Ur=[[3501182,8239295,16763766,16773851,"01","\u4E91\u6735\u6536\u96C6\u5904"],[9652794,13994858,16306058,16508611,"02","\u4E09\u5206\u7EBF\u4EE5\u5916"],[4221272,8823924,15976044,15986647,"03","\u690D\u7269\u89C2\u5BDF\u7AD9"],[6838144,10984134,16365735,16772311,"04","\u5B87\u5B99\u653E\u6620\u5BA4"]],ef=i=>"#"+i.toString(16).padStart(6,"0");function Ka(i=739){return()=>(i=1664525*i+1013904223>>>0,i/4294967296)}function Is(i,e,t,n=512,s=128,r=68,a="sans-serif"){return Ri(n,s,(o,c,l)=>{o.fillStyle=ef(e),o.fillRect(0,0,c,l),o.fillStyle=ef(t),o.font="bold "+r+"px "+a,o.textAlign="center",o.textBaseline="middle",o.fillText(i,c*.5,l*.52,c*.93)})}function ci(i,e,t,n,s,r,a,o=!1,c=0){return Oi(i,e,t,n,s,r,a,c,0,o)}function Or(i,e=!1){let[t,n,s,r,a,o]=Ur[i].map((c,l)=>l<4?ef(c):c);return Ri(512,e?300:648,(c,l,u)=>{let f=Ka(i+35),d=(y,g,p,x,v)=>{c.fillStyle=y,c.fillRect(g,p,x,v)};function h(y,g,p,x){c.fillStyle=y,c.beginPath(),c.arc(g,p,x,0,2*lt),c.fill()}let m=c.createLinearGradient(0,0,0,u);if(m.addColorStop(0,t),m.addColorStop(.6,n),m.addColorStop(1,s),d(m,0,0,l,u),i===3){for(let y=0;y<80;y++)h(r,f()*l,f()*u,f()*2.3+.8);h(s,332,u*.33,81),c.lineWidth=13,c.strokeStyle=r,c.beginPath(),c.ellipse(332,u*.33,132,19,-.35,0,2*lt),c.stroke()}else if(i===1){h(s,292,.39*u,105),c.lineWidth=7,c.strokeStyle=t;for(let y of[0,1.57])c.beginPath(),c.ellipse(292,.39*u,104,37,y-.5,0,2*lt),c.stroke()}else{h(s,351,u*.328,u*.135);for(let y=0;y<7;y++){let g=f()*l,p=f()*.34*u+.11*u;for(let x=0;x<5;x++)h(r,g+x*11,p,Math.min(x+1,5-x)*4)}}for(let y=0;y<3;y++){let g=.47+y*.13;c.beginPath(),c.moveTo(-30,u);for(let p=-1;p<=15;p++)c.lineTo(p*42,u*(g+f()*.077+Mt(.71*p+y*2)*.081));c.lineTo(l+5,u+1),c.closePath(),c.fillStyle=[n,t,"#223846"][y],c.fill()}if(i===0||i===2)for(let y=0;y<44;y++){let g=f()*l,p=u*(.66+f()*.34),x=12+f()*.12*u;c.fillStyle=y%2?t:"#243e40",c.beginPath(),c.moveTo(g-x*.31,p),c.lineTo(g,p-x),c.lineTo(g+x*.31,p),c.closePath(),c.fill()}if(e){for(let y=0;y<4;y++)d(r,14,16+y*47,23,18),d(s,14,12+y*47,9,5),d(n,14,40+y*47,22,2);d("#152231ce",0,u-24,l,24);for(let y=0;y<10;y++)d([n,r,s,t][y%4],146+y*22,u-19,14,14);if(c.fillStyle="#fff",c.font="bold 28px sans-serif",c.fillText("16:30",411,41),c.font="13px sans-serif",c.fillText("\u6674  /  \u661F\u671F\u4E94",416,61),i===2){d("#112832e0",80,33,360,220),d("#819798",80,33,360,17);for(let y=0;y<11;y++)d([s,n,r,"#9abbcc"][y%4],97+22*(y%3),64+y*16,92+f()*141,6)}}else c.fillStyle=r,c.font="bold 42px sans-serif",c.fillText(o,34,u-70),c.font="25px monospace",c.fillText("SUNNY DAYS   /   NO. "+a,36,u-30),c.strokeStyle=r,c.lineWidth=13,c.strokeRect(4,4,l-8,u-8)})}function $m(i,e,t,n){let s=Ka(628),r=Ri(768,1024,(o,c,l)=>{let u=n?19:14,f=c/u;o.fillStyle="#7a5e49",o.fillRect(0,0,c,l);for(let m=0;m<u;m++)for(let y=-s()*230;y<l;){let g=m*f,p=180+85*s(),x=(n?73:66)+s()*8;o.fillStyle="hsl("+(28+s()*7)+",48%,"+x+"%)",o.fillRect(g,y,f-1.1,p-1.5);for(let v=0;v<72;v++){let _=g+s()*f*.91,w=y+s()*p,M=s()*(p-(w-y));o.beginPath(),o.moveTo(_,w),o.bezierCurveTo(_-1,w+M*.34,_+3,w+M*.64,_,w+M),o.lineWidth=.31+s()*1.43,o.strokeStyle=s()>.5?"#77584b18":"#ffe6bc4d",o.stroke()}o.fillStyle="#ffffcc6d",o.fillRect(g+1,y,1,p),y+=p}let d=o.createLinearGradient(0,0,c,0);for(let[m,y]of[[0,.57],[.17,.21],[.33,.03],[.5,0],[.67,.03],[.83,.21],[1,.57]])d.addColorStop(m,"rgba(35,29,38,"+y+")");o.fillStyle=d,o.fillRect(0,0,c,l);let h=o.createLinearGradient(0,0,0,l*.57);h.addColorStop(0,"#fff0aa75"),h.addColorStop(1,"#fff0aa00"),o.fillStyle=h;for(let m=0;m<3;m++){let y=c*(.21+.2*m);o.beginPath(),o.moveTo(y,30),o.lineTo(y+c*.18,30),o.lineTo(y+c*.36,l*.6),o.lineTo(y+c*.18,l*.6),o.closePath(),o.fill()}}),a=Oi(i,r,0,0,0,e,t,0,-lt/2);a.receiveShadow=!0}function eg(i,e){let[t,n,s,r]=Ur[e].slice(0,4).map(ef),a=Ri(512,352,(f,d,h)=>{if(f.fillStyle=n,f.fillRect(0,0,d,h),e)if(e===1||e===2)for(let m=0;m<14;m++){let y=m*46;f.fillStyle=t+"50",f.fillRect(y,0,18,h),f.fillRect(0,y,d,18),f.fillStyle=r+"99",f.fillRect(y+4,0,2,h),f.fillRect(0,y+4,d,2)}else for(let m=0;m<9;m++)for(let y=0;y<7;y++){f.fillStyle=(m+y)%2?s:r,f.beginPath();for(let g=0;g<10;g++){let p=g*lt/5,x=g%2?5:11;f.lineTo(m*60+x*Ot(p)+25,y*58+x*Mt(p),x)}f.closePath(),f.fill()}else for(let m=0;m<9;m++)for(let y=0;y<7;y++){let g=m*70+(y%2?28:0),p=y*63;f.fillStyle=r;for(let x=0;x<3;x++)f.beginPath(),f.arc(g+x*9,p+(x===1?-4:0),x===1?10:7,0,lt*2),f.fill()}f.fillStyle=t+"b0",f.fillRect(0,0,42,h),f.fillRect(d-14,0,14,h),f.fillStyle=r,f.fillRect(46,0,4,h),f.fillRect(15,0,3,h)}),o=new _s(a);o.colorSpace=jt,o.anisotropy=4;let c=new mn(1.44,1.13,44,38),l=c.attributes.position;for(let f=0;f<l.count;f++){let d=l.getX(f),h=-l.getY(f),m=Math.max(0,h-.353),y=d+.233+.016*Mt(h*14+e),g=2.014+.013*Ot(d*10-h*1.2)+.013*Mt(h*25+y*3)+.004*Ot(h*48+d*3);l.setXYZ(f,y,g-.18*(m/.212)**1.7-.021*(d/.72)**8,Math.min(h,.353)+Math.sin(m*7.3)*.096-.02)}c.computeVertexNormals();let u=new _t(c,new Nt({map:o,side:Wt}));i.add(u)}function wc(i,e,t,n,s=1,r=13136971){i.tube(r,e,t+.072*s,n,.083*s,.065*s,.145*s,14),i.tube(4797231,e,t+.146*s,n,.076*s,.076*s,.009*s);for(let a=0;a<9;a++){let o=2.4*a,c=.065*s,l=(.23+.037*(a%4))*s;i.rod(4221247,.003*s,e,t+.145*s,n,e+c*Ot(o),t+l,n+c*Mt(o)),i.oval([5014864,9416279,3698257][a%3],e+c*Ot(o),t+l,n+c*Mt(o),.034*s,.091*s,.02*s,.7,-o+lt/2,.32)}}function hM(i,e,t){let[n,s,r,a]=Ur[t],o=Ka(t+801),{box:c,rod:l,tube:u,oval:f,path:d,hoop:h}=e;c(xi,-.296,.748,-.169,1.435,.058,.67,.009),c(Bi,-.296,.718,.153,1.43,.025,.018),c(7951416,-.303,1.214,-.475,1.431,.9,.027),c(12488544,-.298,1.201,-.451,1.398,.864,.02),c(Bi,-.3,.409,-.438,1.422,.38,.035);for(let S of[-.977,.407])c(Bi,S,.83,-.165,.042,1.63,.645);c(9987136,.273,.383,-.176,.276,.69,.575);for(let S=0;S<3;S++)c(xi,.271,.171+S*.211,.127,.249,.194,.031,.006),c(ln,.271,.192+S*.211,.149,.103,.018,.017,.004);c(Bi,-.3,1.43,-.312,1.391,.032,.309),c(xi,-.3,1.432,-.156,1.394,.035,.012);for(let S of[-.51,.04])c(xi,S,1.559,-.311,.025,.25,.28);let m=[15841879,n,11228737,Sn,s,16049858,4813421];function y(S,A,E,T,P){for(let F=0;F<T;F++){let C=(.024+o()*.028)*P,k=(.213+o()*.045)*P,V=m[(F+2*t)%m.length];c(V,S+C/2,A+k/2,E,C-.003,k,.154*P),c(nn,S+C/2,A+k/2,E,C-.009,k-.013,.155*P),c(V,S+C/2,A+k/2,E+.078*P,C-.003,k,.009);for(let N of[.076,.853])c(F%2?r:nn,S+C/2,A+k*N,E+.083*P,C*.73,.008,.002);S+=C}}y(-.924,1.447,-.272,10,.82),y(.1,1.447,-.268,7,.87);for(let S=0;S<4;S++)c(m[S+t],-.261,1.459+S*.041,-.31,.277,.038,.181,0,0,.05*S),c(nn,-.261,1.461+S*.041,-.3,.261,.028,.186);c(3095621,-.289,1.402,-.305,1.01,.021,.064),c(16773034,-.289,1.39,-.305,.958,.01,.048);let g=t===1,p=-.316,x=g?.958:1.115,v=g?-.215:-.272;if(g){c(Sn,p,x,v,.451,.304,.025,.008,-.13);let S=ci(i,Or(t,!0),p,x,v+.014,.426,.275,!0);S.rotation.x=-.13,c(13224383,p,.793,-.063,.451,.022,.309,.006),c(Sn,p,.805,.045,.12,.005,.061,.002)}else{c(qt,p,.789,v,.245,.017,.145,.008),c(Sn,p,.901,v-.049,.061,.211,.04),c(qt,p,x,v,.582,.357,.048,.014),c(5527915,p,x-.163,v+.024,.57,.023,.008),f(8051632,p+.251,x-.163,v+.03,.004,.003,.003),ci(i,Or(t,!0),p,x+.006,v+.026,.549,.313,!0),c(qt,-.809,.282,-.223,.215,.439,.396,.011),c(Sn,-.809,.282,-.02,.194,.414,.023);for(let S of[.191,.361]){f(qt,-.809,S,-.008,.076,.074,.011),h(s,-.809,S,0,.066,.005);for(let A=0;A<6;A++)l(n,.006,-.809,S,.003,-.809+Ot(A*1.047)*.06,S+Mt(A*1.047)*.06,.003)}d(qt,.006,[[-.293,.927,-.336],[-.508,.802,-.392],[-.717,.715,-.399],[-.756,.486,-.322]])}let _=g?.811:.804,w=g?-.129:-.021;g||c(n,-.242,.781,-.052,.736,.008,.333,.004),c(qt,-.319,_-.008,w,.396,.019,.144,.006);for(let S=0;S<5;S++)for(let A=0;A<13;A++)S===4&&A>=4&&A<=8||c(A===12||S===0&&A===0?r:t===2?nn:Sn,-.494+A*.029,_+.004,w+S*.026-.052,.025,.01,.021);c(s,-.319,_+.004,w+.052,.164,.011,.021,.004),f(t%2?Sn:nn,.006,.799,.007,.033,.021,.057),f(qt,.006,.819,-.014,.005,.004,.012),d(qt,.003,[[.006,.799,-.048],[.07,.789,-.148],[-.042,.791,-.222],[-.098,.78,-.356]],10),u(n,-.799,.792,-.269,.081,.085,.022),l(Sn,.011,-.799,.794,-.269,-.865,1.16,-.174),l(n,.013,-.865,1.16,-.174,-.707,1.278,-.104),f(ln,-.865,1.16,-.174,.024,.024,.024),u(s,-.693,1.234,-.101,.039,.087,.106,16,0,0,.43),u(16772529,-.67,1.183,-.101,.083,.083,.006,16,0,0,.43),u(a,-.807,.853,-.043,.046,.039,.149);for(let S=0;S<6;S++)l(m[S],.005,-.807,.79,-.043,-.807+(o()-.5)*.1,.99+o()*.06,-.043+o()*.071);for(let S=0;S<3;S++)c([16769156,16756633,10866102][S],.081+S*.087,1.248-.033*(S%2),-.432,.078,.087,.004,0,0,0,o()*.3-.15);t===0||t===3?(u(n,.199,.851,.014,.052,.046,.14),u(6175275,.199,.922,.014,.044,.044,.005),h(n,.248,.858,.014,.032,.008)):(u(s,.201,.927,.002,.045,.045,.291),u(r,.201,1.077,.002,.046,.046,.024),u(nn,.201,.929,.002,.046,.046,.04)),t===2?y(.057,.78,-.234,7,1.04):wc(e,.22,.78,-.291,.86,a);for(let S=0;S<3;S++)c(S===0?n:nn,-.665,.8+.014*S,.02,.119,.012,.193,0,0,-.14);c(qt,-.657,.836,.024,.071,.011,.14,.004,0,-.08),c(3694444,-.657,.842,.024,.062,.002,.126,0,0,-.08);let M=-.292+(t%2?-.052:.055),b=t===2?.529:.423;ss(i,M,.018,b,.865,.787,.44);for(let S of ot){for(let A of ot)l(Sn,.017,M+S*.191,.032,b+A*.19,M+S*.166,.423,b+A*.158);l(qt,.017,M+S*.191,.024,b-.19,M+S*.191,.024,b+.19),l(Sn,.016,M+S*.167,.432,b+.16,M+S*.174,.858,b+.217)}if(c(n,M,.447,b,.445,.068,.421,.033),c(s,M,.477,b,.432,.05,.406,.025),c(n,M,.783,b+.226,.437,.262,.05,.023,.13),c(s,M,.784,b+.199,.401,.219,.027,.013,.13),c(r,M,.834,b+.262,.114,.021,.005,.002,.13),t===1){f(12870706,-.645,.127,.115,.119,.119,.119);for(let S of[0,.85,-.85])h(qt,-.645,.127,.115,.119,.003,0,S)}}function tg(i,e,t,n){let s=tn(i,e*1.641,0,t,-e*lt/2),r=cn(s),{box:a,oval:o,rod:c,hoop:l,path:u}=r,[f,d,h,m,y]=Ur[n],g=14276813,p=ci(s,Or(n),-.38,2.497,-.541,.649,.824);p.rotation.z=(n%2?1:-1)*.025;for(let w of ot)for(let M of ot)a(g,w*1.013,1.076,M*.483,.054,2.14,.055,.009),a(f,w*1.013,.051,M*.483,.065,.102,.068,.009),o(9738651,w*1.013,2.156,M*.483,.035,.017,.034);a(Sn,0,1.704,0,2.06,.082,1.017),a(g,0,1.736,.502,2.075,.112,.049,.009),a(9527613,0,1.764,0,2.01,.038,.968),a(m,0,1.841,0,1.96,.132,.949,.056),a(d,0,1.893,0,1.95,.06,.946,.029),a(nn,-.699,1.988,.026,.45,.145,.78,.07,0,.058),a(m,-.703,2.015,.042,.43,.132,.747,.064,0,-.04),a(d,.245,1.944,.002,1.4,.064,.809,.031),eg(s,n);for(let w of[-.896,-.52,-.14,.239,.481])c(g,.015,w,1.764,.48,w,2.167,.48);for(let w of[1.943,2.164])c(g,.022,-.898,w,.48,.481,w,.48);for(let w of ot)c(g,.02,1.013*w,2.121,-.486,w*1.013,2.121,.48),c(g,.014,1.013*w,1.947,-.486,w*1.013,1.947,.48);for(let w of[.542,.938])c(Sn,.023,w,.021,.65,w,1.82,.53),u(Sn,.021,[[w,1.81,.53],[w,2.09,.51],[w,2.146,.446],[w,2.091,.37]]),a(qt,w,.033,.65,.062,.058,.069,.008);for(let w=0;w<7;w++){let M=.216+w*.232;a(g,.742,M,.65-.064*M,.405,.034,.105,.007),a(f,.742,M+.018,.659-.064*M,.359,.009,.071)}a(9922366,.703,.854,-.098,.536,1.668,.777);for(let w of ot){a(n%2?xi:15259054,.703+w*.129,.861,.306,.249,1.611,.036,.008),a(ln,.703+w*.031,.837,.339,.015,.162,.021,.005);for(let M=0;M<4;M++)a(10191199,.703+w*.129,1.466+M*.036,.328,.179,.009,.006)}if(a(f,-.798,1.733,.536,.367,.114,.015),ci(s,Is(y+(n===0?"  \u6211\u7684\u5E8A\u4F4D":"   \u5E8A\u4F4D"),f,m,512,130,70),-.798,1.733,.545,.356,.099),n%2){a(d,.257,1.615,.531,.29,.24,.04,.019);for(let w of[1.55,1.59])a(m,.257,w,.552,.289,.012,.008)}else{l(qt,.289,1.474,.176,.088,.012,0,0,0,lt);for(let w of ot)o(d,.289+.089*w,1.446,.17,.029,.054,.043)}let x=-.715,v=-.226;o(m,x,2.166,v,.126,.111,.103);for(let w of ot)o(h,x+w*.091,2.241,v,.044,.044,.039),o(qt,x+w*.041,2.18,v+.097,.008,.01,.006);return o(h,x,2.139,v+.101,.02,.011,.008),hM(s,r,n),r.bake("\u5E8A\u4F4D "+y+" \xB7 \u4E0A\u5E8A\u4E0B\u684C\u3001\u4E66\u67DC\u4E0E\u4E2A\u4EBA\u7535\u8111",!1).userData.pieces}var wt={coat:[["\u5357\u533A\u68D2\u7403\u886B",0,2184796,16772553,"varsity"],["\u674F\u5B50\u8FDE\u5E3D\u886B",8,15635007,6503986,"hood"],["\u664F\u6E56\u84DD\u5939\u514B",14,4350882,14998475,"wind"],["\u7EA2\u7816\u793E\u56E2\u670D",16,10892857,16378828,"varsity"],["\u4E91\u6735\u77ED\u8896",7,16774105,4162164,"tee"],["\u5730\u8D28\u5BAB\u793C\u670D",24,2568009,16248798,"suit"],["\u4E01\u9999\u536B\u8863",12,10192579,16375551,"hood"],["\u843D\u65E5\u51B2\u950B\u8863",18,13850419,16764276,"wind"]],pants:[["\u975B\u84DD\u76F4\u7B52\u88E4",0,3490651,7832977,"jeans"],["\u5361\u5176\u5DE5\u88C5\u88E4",9,11964773,7755322,"cargo"],["\u8584\u8377\u8FD0\u52A8\u88E4",8,2716528,16313559,"track"],["\u96EA\u767D\u9614\u817F\u88E4",12,15129286,11905429,"wide"],["\u77F3\u58A8\u897F\u88E4",10,2699072,5396843,"suit"]],shoes:[["\u5976\u767D\u5E06\u5E03\u978B",0,16379866,1796200,"lace"],["\u6A58\u5B50\u6C7D\u6C34",6,14175792,16765315,"high"],["\u6E56\u84DD\u8DD1\u978B",7,3701922,11791330,"sport"],["\u9ED1\u5DE7\u76AE\u978B",9,3747378,7099216,"leather"]],pack:[["\u677E\u9488\u53CC\u80A9\u5305",0,2639690,12485963,"hike"],["\u67DA\u5B50\u5377\u53E3\u5305",8,15243065,6504243,"roll"],["\u96FE\u84DD\u4E66\u5305",10,4617901,14997434,"hike"],["\u6A31\u6843\u5C0F\u5305",11,12009550,16757667,"roll"],["\u591C\u884C\u53CD\u5149\u5305",15,2700101,11926712,"hike"]],hat:[["\u6458\u4E0B\u5E3D\u5B50",0,14402464,0,"off"],["\u6797\u836B\u68D2\u7403\u5E3D",5,1726290,16176273,"cap"],["\u5976\u6CB9\u6E14\u592B\u5E3D",8,15720903,11368784,"bucket"],["\u7EA2\u8C46\u9488\u7EC7\u5E3D",7,11941944,16041605,"knit"],["\u6674\u7A7A\u68D2\u7403\u5E3D",7,4613532,15267061,"cap"]],glass:[["\u6458\u4E0B\u773C\u955C",0,14601133,0,"off"],["\u7425\u73C0\u5706\u6846",5,8012842,14129496,"round"],["\u58A8\u8272\u7EC6\u6846",6,2238010,15253888,"square"],["\u843D\u65E5\u58A8\u955C",10,2503495,12884830,"sun"]],hair:[["\u5FAE\u5377\u77ED\u53D1",0,3286582,5780539,"wave"],["\u6817\u8272\u9A6C\u5C3E",0,6830391,9916739,"tail"],["\u84DD\u9ED1\u77ED\u53D1",0,2041660,3425380,"crop"],["\u9F50\u80A9\u77ED\u53D1",0,3681328,6831933,"bob"]],skin:[["\u6696\u674F",0,15774594,13202264],["\u767D\u6843",0,16764837,14912376],["\u871C\u7CD6",0,13206358,9716275],["\u7126\u7CD6",0,9063478,5843752]]},ng={coat:"\u4E0A\u8863",pants:"\u4E0B\u88C5",shoes:"\u978B\u5C65",pack:"\u80CC\u5305",hat:"\u5E3D\u5B50",glass:"\u773C\u955C",hair:"\u53D1\u578B",skin:"\u80A4\u8272"},$s=Object.keys(wt),Tc=(i,e=1e8)=>Number.isSafeInteger(i)&&i>=0&&i<=e?i:0,tf=(i,e,t)=>wt[e][t]?.[1]===0||i.owned[e].includes(t),pd=(i,e)=>Object.fromEntries($s.map(t=>{let n=Tc(e?.[t],wt[t].length-1);return[t,tf(i,t,n)?n:0]}));function ig(i){let t={owned:Object.fromEntries($s.map(n=>[n,wt[n].flatMap((s,r)=>s[1]&&Array.isArray(i?.owned?.[n])&&i.owned[n].includes(r)?[r]:[])])),third:i?.third===!0,look:{},presets:[],records:{},km:Tc(i?.km),snack:Tc(i?.snack,17),light:i?.light===!0};t.home={};for(let n of["qianwei","chaoyang"])typeof i?.home?.[n]=="string"&&/^dorm[0-9]{1,2}$/.test(i.home[n])&&(t.home[n]=i.home[n]);if(t.look=pd(t,i?.look),i?.fitting&&$s.every(n=>Number.isInteger(i.fitting[n])&&wt[n][i.fitting[n]])){let n=Object.fromEntries($s.map(s=>[s,i.fitting[s]]));er(t,n).cost&&(t.fitting=n)}t.presets=[0,1,2].map(n=>i?.presets?.[n]?pd(t,i.presets[n]):null);for(let n of["pairs","wave","lan"])t.records[n]={wins:Tc(i?.records?.[n]?.wins),best:Tc(i?.records?.[n]?.best)};return t}function er(i,e){let t=$s.filter(n=>!tf(i,n,e[n]));return{basket:t,cost:t.reduce((n,s)=>n+wt[s][e[s]][1],0)}}function sg(i,e,t,n){if($s.some(a=>!Number.isInteger(t[a])||!wt[a][t[a]]))return!1;let{basket:s,cost:r}=er(i,t);if(!n&&r||r>e.coins)return!1;e.coins-=r;for(let a of s)i.owned[a].push(t[a]);return i.look=pd(i,t),!0}var wn=i=>Math.floor(i/12),Ac=(i,e)=>i*4096+e;function Br(i,e){let t=new Map,n=new Map,s=new Map;function r(p,x,v,_){let w=Ac(x,v),M=p.get(w);M?M.push(_):p.set(w,[_])}function a(p,x,v,_,w,M){for(let b=wn(v);b<=wn(w);++b)for(let S=wn(_);S<=wn(M);++S)r(p,b,S,x)}function o(p,x=!1,v=0,_=!1){let w=new Map,M=1/0,b=1/0,S=-1/0,A=-1/0;for(let T of p)for(let P=0,F=T.length-2;P<T.length;F=P,P+=2){let C=T[F],k=T[F+1],V=T[P],N=T[P+1];M=Math.min(M,C),S=Math.max(S,C),b=Math.min(b,k),A=Math.max(A,k);let O=V-C,B=N-k,z=Math.hypot(O,B);if(!z)continue;let W={x:C,y:k,u:V,v:N,dx:O,dy:B,length:z,sight:x,r:0};if(B)for(let $=wn(Math.min(k,N));$<=wn(Math.max(k,N));$++)w.has($)||w.set($,[]),w.get($).push(W);v||a(t,W,Math.min(C,V),Math.min(k,N),Math.max(C,V),Math.max(k,N))}let E={rows:w,minX:M,maxX:S,minY:b,maxY:A,sight:x,height:v};return _||a(v?s:n,E,M,b,S,A),E}function c(p,x,v){if(x<p.minX||x>p.maxX||v<p.minY||v>p.maxY)return!1;let _=p.rows.get(wn(v)),w=!1;if(_)for(let M of _)M.y>v!=M.v>v&&M.x+(v-M.y)*M.dx/M.dy>x&&(w=!w);return w}function l(p,x,v,_=!1){a(t,{x:p,y:x,r:v,sight:_,length:0},p-v,x-v,p+v,x+v)}let u=o(e.boundary,!0,0,!0);for(let p of e.buildings)for(let x of p)o(x,!0);for(let p of e.solid)o(p,!0);for(let p of e.low)o(p);for(let[p,x]of e.ground)o(x,!1,p);for(let[p,x,v]of e.circles)l(p,x,v);for(let[p,x,v,,,_,w]of i.trees)l(x,v,e.trunks[p]*Math.max(_,w),!0);for(let[p,x,v,,_,w,M,,b]of i.props){if(b==="people"||b==="bike"&&p>=4&&p<=7)continue;let S=e.props[p],A=[],E=Math.cos(_),T=Math.sin(_);if(S){for(let P=0;P<S.length;P+=2){let F=S[P]*w,C=S[P+1]*M;A.push(x+F*E-C*T,v+F*T+C*E)}o([A])}}function f(p,x){let v=0,_=s.get(Ac(wn(p),wn(x)));if(_)for(let w of _)w.height>v&&c(w,p,x)&&(v=w.height);return v}function d(p,x,v){if(!c(u,p,x))return!1;let _=n.get(Ac(wn(p),wn(x)));if(_){for(let w of _)if((!v||w.sight)&&c(w,p,x))return!1}return!0}function h(p,x,v=.29){if(!d(p,x,!1))return!1;for(let _=wn(p-v);_<=wn(p+v);_++)for(let w=wn(x-v);w<=wn(x+v);w++){let M=t.get(Ac(_,w));if(M)for(let b of M){let S=p-b.x,A=x-b.y;if(b.length){let E=Math.max(0,Math.min(1,(S*b.dx+A*b.dy)/(b.length*b.length)));S-=E*b.dx,A-=E*b.dy}if(S*S+A*A<(v+b.r)**2)return!1}}return!0}function m(p,x,v,_,w,M){let b=v*v+_*_,S=1,A=0,E=0,T=wn(Math.min(p,p+v)-w),P=wn(Math.max(p,p+v)+w),F=wn(Math.min(x,x+_)-w),C=wn(Math.max(x,x+_)+w);for(let k=T;k<=P;k++)for(let V=F;V<=C;V++){let N=t.get(Ac(k,V));if(N)for(let O of N){if(M&&!O.sight)continue;let B=p-O.x,z=x-O.y,W=w+O.r;if(O.length){let X=B*O.dy-z*O.dx>=0?1:-1,he=X*O.dy/O.length,ee=-X*O.dx/O.length,ge=-(he*v+ee*_);if(ge>1e-12){let de=(B*he+z*ee-W)/ge;if(de>=-1e-8&&de<S){let ie=(B+de*v)*O.dx+(z+de*_)*O.dy;ie>=0&&ie<=O.length*O.length&&(S=Math.max(0,de),A=he,E=ee)}}}let $=B*B+z*z-W*W;if(M&&$<=0)return{time:0};let oe=-(B*v+z*_);if(oe<=0)continue;let Y=oe*oe-b*$;if(Y<=0)continue;let J=Math.max(0,$/(oe+Math.sqrt(Y)));if(J<S){S=J;let X=B+J*v,he=z+J*_,ee=Math.hypot(X,he);ee&&(A=X/ee,E=he/ee)}}}return{time:S,nx:A,ny:E}}function y(p,x,v,_,w=.29){for(let M=0;M<6;M++){let b=Math.hypot(v,_);if(b<=1e-8)break;let{time:S,nx:A,ny:E}=m(p,x,v,_,w,!1),T=S<1?Math.max(0,S-1e-5/b):1;if(p+=T*v,x+=T*_,S===1)break;let P=v*A+_*E;v=(v-P*A)*(1-S),_=(_-P*E)*(1-S)}return[p,x]}function g(p,x,v,_){return d(p,x,!0)&&d(v,_,!0)&&m(p,x,v-p,_-x,.001,!0).time===1}return{move:y,isFree:h,ground:f,clear:g,inCampus:(p,x)=>c(u,p,x)}}var ti=2184794,md=15984071,Ec=16775389,Ya=9919806;function dM(i,e){let{box:t,tube:n,oval:s,rod:r}=i,a=Ka(393),o=e?-31:-23;t(8104562,0,-5.35,-20,80,.16,40);for(let c of[-1,0,1]){let l=19*c,u=o-3*a(),f=10+3*a();t(c===0?13668986:13018240,l,f*.5-5,u,18.5,f,4),t(15853787,l,f-4.95,u,18.97,.345,4.39);for(let d=0;d<12;d++)for(let h=0;h<4;h++){let m=l-8.3+d*1.53,y=-3.8+h*2.63;t(nn,m,y,u+2.08,1.1,1.54,.16),t(a()<.24?5928831:7836831,m,y,u+2.2,.94,1.38,.1),t(12895665,m,y,u+2.27,.049,1.38,.08)}}for(let c=-7;c<=7;c++){let l=c*2.43,u=-9-a()*7,f=1.46+a()*3.79;n(7688247,l,f*.5-5,u,.096,.244,f,9);for(let d=0;d<6;d++){let h=l+a()*2.1-1,m=f-4.93+a()*1.82,y=u+a()*2.8-1.4;r(8083777,.073,l,f-6.2,u,h,m,y,.023),s([8362829,7116878,10597984,13024616,6393948][Math.floor(a()*5)],h,m,y,1.05+a()*.55,1.1+a()*.86,1.21)}}}function pM(i,e,t,n,s,r,a){let{box:o,tube:c,rod:l,hoop:u,oval:f}=e;$m(i,t*2,n*2,r);let d=r?15852744:15590350,h=r?12023622:9086102,m=r?2.91:1.52,y=r?.22:.913,g=s-.38;for(let v of ot)o(d,v*(t+.076),s/2,0,.152,s,2*n),o(h,v*t,.066,0,.046,.132,2*n),o(d,v*(t+m)*.5,s*.5,-n,t-m,s,.18),o(Ya,v*.602,1.114,n-.05,.125,2.265,.115),o(d,v*(t+.59)*.5,s/2,n,t-.59,s,.152);o(d,0,y*.5,-n,m*2,y,.182),o(d,0,(s+g)*.5,-n,m*2,s-g,.182),o(d,0,s/2+1.094,n,1.2,s-2.18,.152),o(md,0,s+.067,0,2*t,.143,n*2),o(Ya,0,2.227,n-.049,1.33,.122,.129),o(r?ti:11762256,0,1.124,n-.026,1.132,2.248,.136),o(r?4880498:Bi,0,.568,n-.103,.915,.76,.027,.01),o(qt,.432,1.038,n-.135,.072,.231,.073,.01),l(ln,.022,.432,1.073,n-.202,.234,1.073,n-.202);for(let v of ot)for(let _ of[.34,1.89])o(ln,.537*v,_,n-.116,.042,.113,.04);let p=tn(i,0,0,n-.111,lt);ci(p,Is(r?"\u51FA\u53E3\u3000/\u3000\u65E5\u65B0\u697C":a.title+"  416",ti,Ec,640,160,71),0,1.649,.008,.746,.186,!0),o(nn,0,y,-n+.104,m*2+.19,.079,.39);let x=r?ln:nn;for(let v=0;v<=4;v++)o(x,m*(v/2-1),(g+y)/2,-n,.063,g-y,.111);for(let v of[y+.031,g-.397,g])o(x,0,v,-n,m*2,.064,.122);for(let v of ot)o(Sn,.139*v,y+.64,-n+.091,.025,.179,.034,.008);l(ln,.019,-m-.34,g+.169,-n+.214,m+.34,g+.169,-n+.214);for(let v of ot){for(let _=0;_<10;_++){let w=v*(m+.169-_*.061);u(ln,w,g+.148,-n+.219,.036,.006,0,lt/2);let M=g-.182+.034*Ot(2.8*_),b=(r?[14330464,15712121]:[6456959,8037534])[_%2];o(b,w,g+.138-M/2,-n+.251+.054*Ot(_*lt),.093,M,.127,.04),o(r?ti:md,w,1.35,-n+.321+.054*Ot(_*lt),.093,.085,.091,.033)}f(Ya,v*(m+.336),g+.17,-n+.214,.04,.04,.04)}for(let v=0;v<(r?3:2);v++){let _=(r?v-1:v-.5)*2.83;o(Sn,0,s-.057,_,.351,.095,1.32,.036);for(let w of ot)o(16774860,w*.08,s-.115,_,.115,.062,1.206,.029)}dM(e,r)}function mM(i,e,t,n,s,r){let{box:a,rod:o,oval:c,tube:l,hoop:u}=e,f=0;for(let m of ot){for(let x of[1.096,-1.096]){let v=(m===-1?0:1)+(x<0?2:0);f+=tg(i,m,x,v),s(m*1.66,x,1.087,2.137),s(m*1.092,x+m*.746,.303,.461),s(m*1.167,x-m*.282,.585,.508)}let y=tn(i,m*(t-.352),0,2.852,-m*lt/2),g=cn(y),p=m===1?10902594:ti;g.box(Ya,0,1.213,0,1.096,2.426,.692,.014);for(let x of ot)g.box(xi,x*.265,.994,.35,.518,1.908,.041,.009),g.box(ln,x*.046,1.128,.39,.016,.258,.035,.006),g.box(Bi,x*.265,2.181,.35,.519,.422,.045,.009),g.box(p,x*.262,2.058,.379,.107,.019,.025,.004);g.box(p,0,2.555,0,.754,.233,.482,.032),g.box(14527079,0,2.556,.014,.102,.239,.469),m===-1?(g.box(ti,-.262,1.271,.381,.413,.88,.026,.012),g.box(10863549,-.262,1.271,.397,.382,.852,.021,.01),g.rod(nn,.015,-.421,1.377,.412,-.159,1.61,.412),g.rod(nn,.009,-.356,1.32,.412,-.13,1.523,.412),ci(y,Is("\u6362  \u88C5",ti,nn),.259,1.508,.386,.399,.098)):ci(y,Or(2),.272,1.375,.38,.357,.452),f+=g.bake("\u50A8\u7269\u67DC",!1).userData.pieces,s(m*(t-.356),2.86,.754,1.166);for(let x=0;x<2;x++){let v=m*1.064,_=2.667+.12*x;a(4870483,v,.03,_,.249,.035,.102,.017),a(p,v+.055*m,.061,_,.116,.064,.103,.03),a(md,v+.065*m,.093,_,.024,.005,.093)}}for(let m=0;m<21;m++)a(15920606,-.89+.089*m,.454,-n+.238,.069,.607,.152,.033);for(let m of[.172,.739])o(15326909,.031,-1.51,m,-n+.201,1.44,m,-n+.201);s(0,-n+.187,2.23,.38);for(let m of ot)wc(e,.78*m,.96,-n+.183,m===1?1.36:.9,Ur[m+1][0]);a(nn,1.68,.484,-2.988,.464,.921,.464,.051),a(10532797,1.68,.627,-2.752,.385,.316,.028,.01);for(let m of ot)a(m===1?3373224:14505535,1.68+.083*m,.702,-2.716,.061,.087,.068,.012);l(7253965,1.68,1.163,-2.988,.167,.154,.451);for(let m of[1.03,1.26,1.334])l(8700376,1.68,m,-2.988,.173,.173,.018);s(1.68,-2.988,.48,.48);for(let[m,y,g]of[[.84,11909528,-1.694],[.94,5470342,-1.299]]){a(y,g,.326,-2.917,.332,.63,.358,.048),a(qt,g,.606,-2.917,.187,.055,.051,.01);for(let p of[.178,.317,.456])a(Sn,g,p,-2.734,.31,.037,.017,.008);for(let p of ot)o(Sn,.009,g+.081*p,.632,-2.916,g+.081*p,m,-2.916);o(qt,.02,g-.081,m,-2.916,g+.081,m,-2.916)}s(-1.503,-2.917,.81,.397),a(ti,0,.008,3.189,1.26,.014,.65,.006);for(let m of ot)a(15189120,0,.017,3.189+.258*m,1.21,.003,.022);let d=new As(16765055,.55,1.94,1.7);d.position.set(-1.39,1.086,1.746),i.add(d);let h=new _t(new Qn(.028,9,6),new en({color:16772267}));return h.position.set(-1.543,1.178,1.767),i.add(h),i.userData.lamp=m=>{d.intensity=m?.46:0,h.visible=m},r("bed","\u722C\u4E0A\u6211\u7684\u5E8A",-.99,.357,1.907,1.94),r("pc","\u7528\u7535\u8111 \xB7 \u63A5\u901A\u6821\u56ED\u7F51",-1.46,1.388,1.22,2.09),r("closet","\u6253\u5F00\u8863\u67DC",-1.412,2.86,1.57,1.93),r("switch","\u5173\u53F0\u706F",-1.358,1.943,1.343,1.31),f}function gM(i,e,t,n,s,r){e.local(t,0,n,s);let{box:a,rod:o,hoop:c,oval:l}=e;for(let u of ot)o(ln,.021,1.092*u,.117,0,1.092*u,1.908,0),a(ti,u*1.092,.067,0,.143,.091,.765,.019);o(ln,.026,-1.18,1.862,0,1.18,1.862,0),a(Bi,0,.185,0,2.217,.086,.715,.018);for(let u=0;u<9;u++){let f=(u-4)*.231,d=s-.924,h=t+Ot(s)*f,m=n-Mt(s)*f,[,,y,g,p]=wt.coat[(r+u)%8],x=.03*Ot(2*u);e.local(h,0,m,d),c(ln,0,1.852,0,.056,.005,0,0,-.38,lt*1.68,12),o(ln,.006,0,1.825,0,0,1.71+x,0),o(Ya,.012,-.207,1.614+x,0,.207,1.614+x,0);for(let _ of ot)o(Bi,.016,0,1.729+x,0,.24*_,1.601+x,0);let v=p==="suit"?.839:.908;e.loft(y,[[v,.232,.073],[v+.119,.216,.069],[1.408+x,.212,.058],[1.572+x,.238,.072],[1.664+x,.11,.06]],12,.78);for(let _ of ot)a(p==="varsity"?g:y,_*.244,(p==="tee"?1.471:1.354)+x,0,.13,p==="tee"?.278:.555,.114,.04,0,0,_*.182),p!=="tee"&&a(p==="wind"?g:y,_*.302,1.084+x,0,.112,.058,.126,.013,0,0,_*.182);p==="hood"&&l(y,0,1.652+x,-.054,.19,.071,.106),p!=="tee"&&p!=="hood"?a(ln,0,(v+1.63+x)/2,.071,.009,1.63+x-v,.007):a(g,.01,1.431+x,.069,.119,.05,.014,.005),a(nn,.106,1.551+x,.087,.054,.087,.006,.003,0,0,.18),a(qt,.106,1.535+x,.092,.04,.014,.006,0,0,0,.18)}e.local(),ss(i,t,.018,n,2.71,1.29,.46).rotation.y=s}function bM(i,e,t,n,s,r){let{box:a,rod:o,oval:c,tube:l,hoop:u}=e;for(let f of ot){let d=-f*lt/2;gM(i,e,2.209*f,.842,d,f===1?1:4),s(2.209*f,.842,.851,2.431),e.local(f*(t-.317),0,0,d),a(ti,0,1.479,-.297,6.759,2.815,.075);for(let m=0;m<6;m++){let y=(m-2.5)*1.087;a(xi,y-.55,1.453,0,.064,2.506,.557);for(let g=0;g<4;g++){let p=.233+g*.634;if(a(xi,y,p,0,1.086,.05,.547),g===3){let[,,x,v]=wt.pack[(m+2+f)%5];u(v,y,p+.49,0,.064,.012),a(x,y,p+.258,0,.362,.448,.264,.069),a(v,y,p+.169,.138,.312,.18,.104,.037),a(nn,y,p+.175,.191,.07,.054,.005)}else if((g+m+f+1)%3===0)for(let x of ot){let[,,v,_]=wt.shoes[(g+m)%4],w=y+x*.174;a(nn,w,p+.071,0,.197,.076,.361,.034),a(v,w,p+.14,0,.194,.129,.357,.054),c(v,w,p+.177,-.066,.103,.095,.112);for(let M=0;M<4;M++)a(_,w,p+.201+.008*M,.091-.034*M,.119,.011,.021)}else for(let x of ot)for(let v=0;v<3+(m+g+x+1)%2;v++){let[,,_]=wt.coat[(m+g+v+2+x)%8];a(_,y+x*.238,p+.077+v*.103,.017,.44,.099,.392,.039),a(15785389,y+x*.284,p+.082+v*.103,.218,.06,.024,.003)}}}e.local(),s(f*(t-.294),0,.629,6.739);let h=tn(i,f*(t-.627),0,-1.293,d);ci(h,Is(f===-1?"  DAILY   /   \u6821\u56ED\u65E5\u5E38":"  AFTER CLASS   /   \u8BFE\u540E",ti,Ec,768,128,62),0,2.897,0,2.56,.429),wc(e,f*2.525,.008,-2.99,3.33,Ya),s(f*2.525,-2.99,.577,.625);for(let m of[-1.831,.297,2.392])o(qt,.009,1.82*f,3.552,m,1.82*f,3.03,m),l(ti,1.82*f,2.968,m,.089,.229,.206,22),l(Ec,1.82*f,2.86,m,.218,.218,.017),c(16767638,1.82*f,2.836,m,.053,.06,.053)}a(ti,0,.494,-1.943,2.842,.978,.854,.067);for(let f=-13;f<=13;f++)a(3961200,f*.099,.494,-1.514,.029,.836,.031,.009);a(Bi,0,1.001,-1.943,2.975,.119,.986,.034),a(ln,0,.082,-1.943,2.878,.069,.907,.02),ci(i,Is("\u6674  \u65E5  \u8863  \u820D",ti,Ec,768,210,105),0,.594,-1.482,1.53,.417,!0),a(qt,.816,1.163,-1.994,.076,.23,.091),a(qt,.816,1.337,-1.981,.451,.29,.043,.019,.12),ci(i,Is("SUNNY  /  POS",2773078,nn,384,214,39),.816,1.341,-1.952,.42,.224,!0).rotation.x=.12,a(qt,.816,1.079,-1.883,.44,.029,.294,.01),wc(e,-1.097,1.069,-1.846,1.31,nn),l(ln,.276,1.085,-1.666,.096,.109,.044),c(15971923,.276,1.118,-1.666,.082,.078,.082),l(ln,.276,1.199,-1.666,.024,.027,.029);for(let f=0;f<3;f++)a(wt.coat[f][2],-.484,1.126+f*.128,-1.936,.618,.12,.479,.049,0,.12*f),a(nn,-.402,1.133+f*.128,-1.694,.086,.031,.009);s(0,-1.943,3.005,1.033),a(ti,0,2.864,-2.944,3.267,.73,.136,.043);for(let f of[-1.431,1.431])o(ln,.018,f,3.169,-2.94,f,3.568,-2.94);ci(i,Is("SUNNY    \u6674\u65E5\u8863\u820D",ti,Ec,1280,239,115),0,2.896,-2.868,3.19,.597,!0);for(let f of ot)a(xi,2.11*f,1.659,n-.131,1.066,1.496,.054),ci(i,Or(f===-1?0:3),f*2.11,1.659,n-.165,.947,1.358,!1,lt);l(14199389,0,.011,1.332,1.375,1.375,.02,64),l(9522742,0,.023,1.332,1.338,1.338,.009,64);for(let f of[.921,1.111,1.238])u(16242333,0,.027,1.332,f,.011,lt/2,0,0,2*lt,48);for(let f=0;f<16;f++){let d=f*lt/8;o(16438916,.012,.62*Ot(d),.03,1.332+.62*Mt(d),.803*Ot(d),.03,1.332+.803*Mt(d))}return l(15646836,0,.036,1.332,.48,.48,.012,56),r("fit","\u8BD5\u7A7F\u4E0E\u8D2D\u4E70",0,-1.406,1.38,4.85),r("tops","\u6311\u9009\u4E0A\u8863",-1.751,1.163,1.68,3.28),r("accessories","\u642D\u914D\u80CC\u5305\u548C\u914D\u9970",1.751,.776,1.67,3.34),0}function rg(i,e){let t=e.k==="tailor",n=t?3.619:2.188,s=t?3.914:3.731,r=t?3.56:3.148,a=new Lt,o=cn(a),c=[],l=[],u=[];function f(v,_,w,M){let b=v-w/2,S=v+w/2,A=-_-M/2,E=-_+M/2;c.push([[b,A,S,A,S,E,b,E]]),u.push([b,-E,w,M])}function d(v,_,w,M,b,S){l.push({id:"room-"+v,k:v,label:_,x:w,y:-M,z:0,height:b,radius:S,range:6.7})}pM(a,o,n,s,r,t,e);let h=(t?bM:mM)(a,o,n,s,f,d);d("exit","\u56DE\u5230\u697C\u5916",0,s-.162,1.527,1.87);let m=o.bake(t?"\u6674\u65E5\u8863\u820D \xB7 \u5BA4\u5185\u9648\u5217":"\u5BDD\u5BA4 \xB7 \u95E8\u7A97\u4E0E\u5BB6\u5177",!1);a.userData.nodes=h+m.userData.pieces,a.userData.dispose=()=>Qs(a);let y=Br({trees:[],props:[]},{boundary:[[-n,-s,n,-s,n,s,-n,s]],buildings:[],solid:[],low:c,circles:[],ground:[]}),g={x:0,y:t?-3.071:-3.078,yaw:lt/2,pitch:t?-.059:-.116};function p(v,_,w){let M=document.getElementById("mini").getContext("2d");M.save(),M.fillStyle="#f6e9cd",M.fillRect(0,0,300,300),M.translate(150,150);let b=t?26:31;M.scale(b,b),M.strokeStyle="#394d4b",M.lineWidth=.14,M.strokeRect(-n,-s,n*2,s*2),M.fillStyle="#c19a6a";for(let S of u)M.fillRect(...S);M.fillStyle="#20625b";for(let S of l)M.beginPath(),M.arc(S.x,-S.y,.156,0,2*lt),M.fill();M.translate(v,-_),M.rotate(-w),M.fillStyle="#ea7936",M.strokeStyle="#fff",M.lineWidth=.078,M.beginPath(),M.moveTo(.423,0),M.lineTo(-.32,-.237),M.lineTo(-.25,0),M.lineTo(-.32,.237),M.closePath(),M.fill(),M.stroke(),M.restore()}let x=t?"\u6674\u65E5\u8863\u820D":e.title+" \xB7 416";return a.name=x,{...i,root:a,room:e.k,roomKey:e.id,roomTitle:x,roomPoints:l,roomDoor:e,entry:g,collision:y,atlas:{small:p},outdoor:i,hosts:[],bikes:null,people:{positions:[]},prepare:async()=>{}}}var tr={wave:{title:"\u55B7\u6CC9\u6293\u62CD",where:"\u4E94\u6708\u82B1\u5E7F\u573A",hint:"\u770B\u51C6\u6C34\u6EF4\u6ED1\u8FDB\u91D1\u8272\u53D6\u666F\u6846\uFF0C\u70B9\u5FEB\u95E8\u6216\u6309\u7A7A\u683C\u3002\u5171 6 \u6B21\uFF0C\u62CD\u4E2D 3 \u6B21\u5C31\u6709\u7A3F\u8D39\u3002",pay:"5\u201311",unit:"\u5206"},pairs:{title:"\u664F\u6E56\u5BFB\u53CC",where:"\u664F\u6E56\u6808\u9053",hint:"\u7FFB\u5F00\u4E24\u5F20\u76F8\u540C\u7684\u56FE\u6848\u7559\u4F5C\u4E00\u5BF9\uFF0C\u627E\u9F50 6 \u5BF9\u3002\u7FFB\u5F97\u8D8A\u5C11\uFF0C\u6674\u65E5\u5E01\u8D8A\u591A\u3002",pay:"6\u201312",unit:"\u6B65"},lan:{title:"\u63A5\u901A\u6821\u56ED\u7F51",where:"\u5BDD\u5BA4\u7535\u8111",hint:"\u70B9\u65B9\u5757\u987A\u65F6\u9488\u8F6C\u52A8\u7F51\u7EBF\u3002\u4ECE\u5DE6\u4E0A\u89D2\u8DEF\u7531\u5668\u51FA\u53D1\uFF0C\u8BA9 12 \u4E2A\u63A5\u53E3\u90FD\u4EAE\u8D77\u6765\u3002",pay:"8\u201314",unit:"\u6B65"}};function ag(i,e,t,n){let s=i.records[t],r=!1;return a=>{if(r||!Number.isInteger(a)||a<0)return;if(!(t==="wave"?a>=3&&a<=6:t==="pairs"?a>=6&&n()===6:a>=1&&n()===12))return 0;let c=t==="wave"?a*2-1:t==="pairs"?6+Math.max(0,Math.min(6,16-a)):8+Math.max(0,Math.min(6,25-a));return r=!0,(!s.wins||(t==="wave"?a>s.best:a<s.best))&&(s.best=a),s.wins++,e.coins+=c,c}}function nf(i,e=Math.random){let t=i.slice();for(let n=i.length-1;n>0;n--){let s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}var xM=[-4,1,4,-1];function og(i,e){if(e===1&&i%4===3||e===3&&i%4===0)return-1;let t=i+xM[e];return t>=0&&t<12?t:-1}var gd=i=>i<<1&15|i>>3;function cg(i){let e=new Set([0]);for(let t of e)for(let n=0;n<4;n++){let s=og(t,n);s>=0&&i[t]&1<<n&&i[s]&1<<(n+2)%4&&e.add(s)}return e}function lg(i=Math.random){let e=Array(12).fill(0),t=new Set([0]);function n(r){for(let a of nf([0,1,2,3],i)){let o=og(r,a);o===-1||t.has(o)||(t.add(o),e[r]|=1<<a,e[o]|=1<<(a+2)%4,n(o))}}return n(0),{grid:e.map((r,a)=>{for(let o=a?Math.floor(i()*4):1;o>0;o--)r=gd(r);return r}),solved:e}}var Ls=[{id:"wave",x:627.2,y:178.3,z:.135,k:"play",landing:{x:625.12,y:179.3,yaw:-.448,pitch:-.183}},{id:"pairs",x:870.43,y:248.48,z:.25,k:"play",landing:{x:867.65,y:249.65,yaw:-.395,pitch:-.144}}].map(i=>({...i,label:tr[i.id].title,height:1.81,radius:3.95,range:20}));function ug(i,e){for(let t of Ls)e.circles.push([t.x,t.y,.394])}var fg=i=>document.getElementById(i),vM='<i class="sunCoin">\u2726</i>',yM=[["\u5929\u9E45","#f8d798",'<path d="M12 37q12-12 28 0t15-8q-5-13-2-17 5-6 11 1l-4 3q-7-2-2 8 12 31-21 31-19 0-25-18Z" fill="#fffbea"/><path d="m61 12 9 7-11-3Z" fill="#e06a3e"/><path d="M22 37q18 15 30 5" stroke="#dfc68c" stroke-width="3"/>'],["\u8377\u53F6","#b3dec7",'<path d="M37 55Q-1 55 12 23T65 30q4 28-24 25l-3-20z" fill="#287b60"/><path d="M36 36 19 25m17 11L34 16m2 20 17-16M36 36l19 8" stroke="#9ccb88" stroke-width="3"/>'],["\u5C0F\u9C7C","#bbdde4",'<path fill="#e66c45" d="M10 20 26 31q24-22 42 5-21 26-42 4L10 54Z"/><path fill="#ffc06f" d="M35 33 27 16q14-1 21 9M47 34l-13-5 2 11Z"/><circle cx="55" cy="33" r="3" fill="#3f4551"/>'],["\u91CE\u82B1","#efc2ae",Array.from({length:6},(i,e)=>'<ellipse cx="37" cy="22" rx="10" ry="14" fill="#fff4cf" transform="rotate('+e*60+' 37 36)"/>').join("")+'<circle cx="37" cy="36" r="11" fill="#e59420"/>'],["\u843D\u65E5","#f4d792",'<circle cx="37" cy="32" r="19" fill="#e1703d"/><path stroke="#345d63" stroke-width="5" stroke-linecap="round" d="M10 42h55M18 51h35M31 60h19"/>'],["\u677E\u6811","#bcd4c3",'<path stroke="#945033" stroke-width="7" d="M37 38v25"/><path fill="#275950" d="m37 7 24 45H13Z"/><path fill="#4b9570" d="m37 9 19 26H18Z"/>']],dg=(i,e,t)=>'<svg aria-label="'+i+'" viewBox="0 0 74 70" style="background:'+e+'" fill="none" stroke="none">'+t+"</svg>",hg=dg("\u80CC\u9762","#2f625f",'<circle cx="37" cy="35" r="14" stroke="#e6bd78" stroke-width="2"/>'+Array.from({length:8},(i,e)=>'<path stroke="#e6bd78" stroke-width="2" d="M37 10v6" transform="rotate('+45*e+' 37 35)"/>').join("")+'<path fill="#f4da98" d="m37 24 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/>');function pg(i,e){let t=Ls.map((n,s)=>{let r=tn(i,n.x,e.ground(n.x,n.y),-n.y,lt*1.5+n.landing.yaw);n.z=r.position.y;let a=cn(r);for(let c of[-1,1]){for(let l of[-1,1])a.rod(xi,.033,.298*c,0,.191*l,.298*c,.753,0);a.box(qt,.301*c,.057,.178,.069,.109,.059)}a.box(ln,0,1.148,0,.828,.931,.075,.02);let o=Ri(480,552,(c,l,u)=>{if(c.fillStyle=s?"#174f51":"#255674",c.fillRect(0,0,l,u),c.fillStyle="#ffe097",c.textAlign="center",c.font="bold 27px sans-serif",c.fillText("\u6674 \u65E5 \u793E \u56E2    /    0"+(s+1),240,62),c.font="bold 74px sans-serif",c.fillStyle="#fff4da",c.fillText(tr[n.id].title,240,166),c.fillStyle="#f7bb54",c.beginPath(),c.arc(240,316,103,0,lt*2),c.fill(),c.lineWidth=12,c.lineCap="round",c.strokeStyle="#fff7d8",s)c.beginPath(),c.moveTo(183,333),c.bezierCurveTo(214,333,269,414,300,372),c.bezierCurveTo(330,349,249,223,315,252),c.stroke(),c.fillStyle="#fffae7",c.beginPath(),c.ellipse(228,361,72,33,.33,0,lt*2),c.fill();else for(let f of[-2,-1,0,1,2])c.beginPath(),c.moveTo(240,398),c.quadraticCurveTo(240+46*f,82+76*Math.abs(f),240+f*64,366),c.stroke();c.fillStyle="#71a99e",c.fillRect(0,400,l,42),c.fillStyle="#fff5d0",c.font="bold 37px sans-serif",c.fillText("\u8D62  "+tr[n.id].pay+"  \u6674\u65E5\u5E01",240,514)});return Oi(r,o,0,1.148,.042,.758,.861),Oi(r,o,0,1.148,-.042,.758,.861,lt),ss(r,0,.013,0,1.18,.86),a.bake(tr[n.id].title+" \xB7 \u793E\u56E2\u6D77\u62A5"),r});return(n,s)=>{for(let r of t)r.visible=(r.position.x-n)**2+(r.position.z+s)**2<64**2}}function bd({gear:i,wallet:e,panel:t,html:n,button:s,close:r,onEnd:a,persist:o,refresh:c,chime:l,activitiesMenu:u,resumeFitting:f,reduced:d},h){let m=tr[h],y=i.records[h];t("arcade",m.where+"\u3000/\u3000"+m.pay+" \u6674\u65E5\u5E01",m.title,m.hint,"arcade");let g=n('<div id="round"><b></b><span>'+(y.wins?"\u6700\u597D "+y.best+m.unit:"\u521D\u6B21\u6311\u6218")+"</span></div>"),p=n('<div id="arcadeBoard" class="'+h+'"></div>'),x=n('<div id="roundHint" role="status"></div>'),v,_,w=!1,M=0,b=0,S,A=y.wins===0,E=ag(i,e,h,()=>M);function T(k){g.firstChild.textContent=k}function P(k){w||k.repeat||k.ctrlKey||k.metaKey||k.altKey||S?.(k.code)&&(k.preventDefault(),k.stopImmediatePropagation())}document.addEventListener("keydown",P,!0),a(()=>{w=!0,clearTimeout(_),cancelAnimationFrame(v),document.removeEventListener("keydown",P,!0)});function F(){if(w||!p.isConnected)return;let k=h==="wave"?M:b,V=E(k);w=!0,cancelAnimationFrame(v),V&&(l(),c());let N=o();T(h==="wave"?"\u62CD\u4E2D "+M+" / 6 \u6B21":"\u7528\u4E86 "+k+" \u6B65"),g.lastChild.textContent=y.wins?"\u6700\u597D "+y.best+m.unit:"\u9996\u5C40\u7EC3\u4E60",x.className="roundResult",x.innerHTML=(V?vM+" +"+V+" \u6674\u65E5\u5E01\u3000\u4F59\u989D "+e.coins:"\u5DEE\u4E00\u70B9\uFF0C\u518D\u7784\u51C6\u4E9B\uFF01")+(A&&V?'<small style="display:block">\u9996\u80DC\uFF01\u80CC\u5305\u4E0A\u591A\u4E86\u4E00\u679A'+["\u55B7\u6CC9","\u5929\u9E45","\u82AF\u7247"][["wave","pairs","lan"].indexOf(h)]+"\u5FBD\u7AE0\u3002</small>":"")+(N?"":"<small>\u8FDB\u5EA6\u4EC5\u672C\u6B21\u6709\u6548</small>");let O=n('<div class="roundNext"></div>'),B=i.fitting?er(i,i.fitting).cost-e.coins:1/0;i.fitting&&(x.innerHTML+='<small style="display:block">'+(B>0?"\u8BD5\u7A7F\u7684\u90A3\u4E00\u5957\u8FD8\u5DEE "+B+" \u5E01\u3002":"\u6512\u591F\u5566\uFF01\u8BD5\u7A7F\u7684\u90A3\u4E00\u5957\u8FD8\u5728\u8863\u820D\u3002")+"</small>"),s("\u518D\u6765\u4E00\u5C40",()=>bd({gear:i,wallet:e,panel:t,html:n,button:s,close:r,onEnd:a,persist:o,refresh:c,chime:l,activitiesMenu:u,resumeFitting:f,reduced:d},h),B>0,O),s("\u5176\u4ED6\u6D3B\u52A8",u,!1,O),B<=0?s("\u7EE7\u7EED\u8BD5\u7A7F",f,!0,O).id="resumeFitting":s("\u56DE\u5230\u6821\u56ED",r,!1,O),fg("sheet").scrollTop=fg("sheet").scrollHeight}function C(k,V){let N=0;S=O=>{let B={ArrowRight:1,ArrowLeft:-1,ArrowUp:-4,ArrowDown:4}[O];return B?(N=(N+12+B)%12,k[N].focus({preventScroll:!0}),!0):(O==="Space"||O==="Enter")&&(!document.activeElement.closest("#sheet")||document.activeElement===document.body)?(V(N),!0):!1},k.forEach((O,B)=>O.onfocus=()=>N=B)}if(h==="pairs"){let W=function($){if(O||w||V.has($)||$===N)return;let oe=z[$],Y=yM[k[$]];if(oe.innerHTML=dg(...Y),oe.setAttribute("aria-label",Y[0]),oe.className="reveal",N===-1){N=$;return}b++;let J=N;if(N=-1,k[J]===k[$]){M++;for(let X of[$,J])V.add(X),z[X].className="matched",z[X].disabled=!0;x.textContent=["\u7B2C\u4E00\u5BF9\uFF01","\u4E24\u5BF9\u4E86\u3002","\u8FC7\u534A\u5566\uFF01","\u8FD8\u5DEE\u4E24\u5BF9\u3002","\u6700\u540E\u4E00\u5BF9\u3002",""][M-1]}else O=!0,_=setTimeout(()=>{for(let X of[$,J])z[X].innerHTML=hg,z[X].className="",z[X].setAttribute("aria-label","\u7FFB\u5F00\u7B2C "+(X+1)+" \u5F20");O=!1},660);B(),M===6&&F()},k=nf([0,0,1,1,2,2,3,3,4,4,5,5]),V=new Set,N=-1,O=!1,B=()=>T("\u914D\u5BF9 "+M+" / 6\u3000\xB7\u3000"+b+" \u6B65"),z=k.map(($,oe)=>{let Y=s(hg,()=>W(oe),!1,p);return Y.setAttribute("aria-label","\u7FFB\u5F00\u7B2C "+(oe+1)+" \u5F20"),Y});B(),C(z,W),x.textContent="\u70B9\u5361\u7247\uFF0C\u6216\u7528\u65B9\u5411\u952E\u9009\u724C\u3001\u7A7A\u683C\u7FFB\u5F00\u3002"}else if(h==="lan"){let N=function(){let B=cg(k);M=B.size,T("\u5728\u7EBF "+M+" / 12\u3000\xB7\u3000"+b+" \u6B65");for(let[z,W]of V.entries()){let $=k[z],oe=B.has(z)?"#ffdd80":"#73918e",Y=["M36 36V0","M36 36H72","M36 36V72","M36 36H0"];W.className=B.has(z)?"online":"",W.dataset.shape=$,W.innerHTML='<svg aria-hidden="true" viewBox="0 0 72 72" fill="none" stroke="'+oe+'" stroke-width="7"><path d="'+Y.filter((J,X)=>$&1<<X).join("")+'"/>'+(z?'<circle cx="36" cy="36" r="9" fill="#213840"/>':'<rect x="23" y="23" width="26" height="26" rx="4" fill="#274e4e"/><circle cx="36" cy="36" r="2"/>')+"</svg>",W.setAttribute("aria-label",(z?"\u63A5\u53E3 "+z:"\u8DEF\u7531\u5668")+" \xB7 "+(B.has(z)?"\u5728\u7EBF":"\u79BB\u7EBF")+" \xB7 "+["\u4E0A","\u53F3","\u4E0B","\u5DE6"].filter((J,X)=>$&1<<X).join("")),W.disabled=w}},O=function(B){w||(k[B]=gd(k[B]),b++,N(),M===12&&F())},{grid:k}=lg(),V=k.map((B,z)=>s("",()=>O(z),!1,p));C(V,O),N(),x.textContent="\u91D1\u8272\u4EE3\u8868\u5DF2\u8FDE\u901A\u3002\u8FB9\u89D2\u7684\u7EBF\u53EA\u80FD\u671D\u91CC\uFF0C\u8BD5\u8BD5\u4ECE\u89D2\u843D\u5F00\u59CB\u3002"}else{let J=function(ee){if(!w){if(!N){let ge=(ee-k)/(d?535:425)*(1+b*.082);V=.5-.47*Math.cos(ge),W.style.left=V*100+"%"}v=requestAnimationFrame(J)}},X=function(){k=performance.now(),V=.03,N=!1,z.style.left=oe[b]*100+"%",B.textContent="\u6309\u4E0B\u5FEB\u95E8\u3000Space"},he=function(){if(N||w||!p.isConnected)return;if(!O){O=!0,X(),v=requestAnimationFrame(J);return}let ee=Math.abs(V-oe[b])<=.108;$[b].className=ee?"yes":"no",ee&&M++,b++,Y(),x.textContent=ee?"\u6293\u5230\u4E86\uFF01\u8FD9\u4E00\u5F20\u6709\u5F69\u8679\u3002":"\u6162\u4E00\u70B9\uFF0C\u7B49\u6C34\u6EF4\u6ED1\u56DE\u6765\u3002",N=!0,b===6?(B.hidden=!0,F()):_=setTimeout(X,390)},k=0,V=0,N=!1,O=!1,B=n('<button id="shootWave" class="hot">\u5F00\u59CB\u6293\u62CD</button>');p.innerHTML='<svg viewBox="0 0 360 160" aria-hidden="true"><rect width="360" height="160" fill="#b4d8db"/><circle cx="270" cy="49" r="27" fill="#ffdf8a"/><path d="M0 127V99h42V83h50v27h30v-9h76V82h43v31h50V90h37v18h32v30Z" fill="#c49876"/><path d="M0 120Q80 112 156 122T360 120V160H0Z" fill="#438188"/><g fill="none" stroke="#fff7df" stroke-width="5" stroke-linecap="round"><path d="M180 130Q180 19 79 117M180 130Q180 19 281 117M180 127Q180 -17 133 112M180 127Q180 -17 227 112M180 125V22"/></g><ellipse cx="180" cy="128" rx="60" ry="9" fill="#ffefc3"/></svg><div class="shutterTrack"><b></b><i></i></div><div class="captures">'+"<b></b>".repeat(6)+"</div>";let z=p.querySelector(".shutterTrack b"),W=p.querySelector(".shutterTrack i"),$=p.querySelectorAll(".captures b"),oe=nf([.24,.71,.56,.37,.77,.49]),Y=()=>T("\u62CD\u4E2D "+M+"\u3000\xB7\u3000\u5269 "+(6-b)+" \u6B21");B.onclick=he,S=ee=>{if(ee==="Space")return he(),!0},x.textContent="\u6BCF\u6B21\u6293\u62CD\u90FD\u53EF\u4EE5\u7B49\u4E0B\u4E00\u8D9F\u6C34\u6EF4\u3002",Y()}}var{PI:Ja,sin:_M,cos:MM}=Math;function mg({ren:i,scene:e,root:t,cam:n,light:s,models:r}){let a=new Ln(1,1,{generateMipmaps:!0,minFilter:Vn,magFilter:At,depthBuffer:!0}),o=new $t,c=new G,l=new G,u={value:0},f={value:s.sdir},d={value:a.texture},h={value:new Be},m={phase:u,solar:f,refl:d,refVP:h,skyTint:s.cu.c1,hour:s.cu.mood,fine:{value:!0}},y=new He,g=new G,p=new Gt,x=new di(new G(0,1,0),0),v=-1/0,_=-1,w=0;function M(B,z,W){let $=W?700:360,oe=Math.round($*Math.min(n.aspect,1)),Y=Math.round($/Math.max(1,n.aspect)),J=g.distanceToSquared(n.position)>.001||p.angleTo(n.quaternion)>.003,X=W?J?30:12:J?15:7;if(w===B&&_===s.cu.mood.value&&oe===a.width&&Y===a.height&&z-v<.94/X&&p.angleTo(n.quaternion)<.09&&g.distanceToSquared(n.position)<.72)return;a.setSize(oe,Y),n.getWorldDirection(l),c.copy(n.position),c.y=2*B-c.y,l.y*=-1,o.position.copy(c),o.lookAt(c.clone().add(l)),o.near=n.near,o.far=n.far,o.aspect=n.aspect,o.fov=2*Math.atan(1.36*Math.tan(n.fov*Ja/360))*180/Ja,o.updateProjectionMatrix(),o.updateMatrixWorld(),h.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);let he=i.getRenderTarget(),ee=i.clippingPlanes,ge=i.shadowMap.needsUpdate;s.sky.position.copy(c),s.cu.clock.value=z,x.constant=-B,i.clippingPlanes=[x],i.shadowMap.needsUpdate=!1;try{i.setRenderTarget(a),i.render(e,o),g.copy(n.position),p.copy(n.quaternion),v=z,w=B,_=s.cu.mood.value}finally{i.setRenderTarget(he),i.clippingPlanes=ee,i.shadowMap.needsUpdate=ge,s.sky.position.copy(n.position)}}let b=[];function S(B,z,W){let $=B.geometry,oe=$.index.array,Y=$.attributes.position,J=$.attributes.color,X=new oe.constructor(oe.length),he=new G,ee=0;for(let ge=0;ge<oe.length;ge+=3){let de=oe[ge];if(Math.round(J.getX(de)*255)*65536+Math.round(J.getY(de)*255)*256+Math.round(J.getZ(de)*255)===z){if(W)for(let Ee=0;Ee<3;Ee++)he.fromBufferAttribute(Y,oe[ge+Ee]).applyMatrix4(B.matrix),b.push(he.x,.028,he.z)}else X[ee++]=oe[ge],X[ee++]=oe[ge+1],X[ee++]=oe[ge+2]}ee<oe.length&&$.setIndex(new zt(X.slice(0,ee),1))}for(let[B,z]of Object.entries(r)){if(!/^g\d+$/.test(B))continue;let W=new pn().setFromObject(z);W.max.x>847&&W.min.x<994&&W.min.z<-247&&W.max.z>-354&&S(z,1127985,!0)}let A=new bt;A.setAttribute("position",new tt(b,3));let E=`
 varying vec3 vWorld;
 varying vec4 vRefl;
 uniform mat4 refVP;
 void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   vWorld=p.xyz;vRefl=refVP*p;
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,T=`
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
 }`,P=new _t(A,new Gn({side:Wt,uniforms:m,vertexShader:E,fragmentShader:T}));m.hasMirror={value:!1},t.add(P);let F=new si,C=new Be,k=new on(new G(649,2,-178.6),13.9),V=new pn(new G(848,0,-353),new G(993,.1,-248));r.water1.visible=!1;let N,O=!1;return(B,z)=>{u.value=B,m.fine.value=z,n.updateMatrixWorld(),F.setFromProjectionMatrix(C.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let W=n.position.distanceTo(k.center),$=W<160&&F.intersectsSphere(k),oe=V.distanceToPoint(n.position)<(z?140:85)&&F.intersectsBox(V);!O&&r.foam1&&(r.foam1.visible=!1,S(r.foam0,5934499,!1),O=!0),$&&!N&&(N=SM(m,E,t));let Y=$&&W<(z?43:31);N&&(i.getDrawingBufferSize(y),N.update(B,z,$,W,y.y*n.projectionMatrix.elements[5]/2,O&&z&&W<76)),P.visible=!1,m.hasMirror.value=oe&&!Y,Y?M(.184,B,z):oe&&M(.032,B,z),P.visible=!0,N&&(N.wet.visible=Y)}}function SM(i,e,t){let n=new Lt;t.add(n);let s={...i,focusLength:{value:1},sprayTime:{value:0},dropGain:{value:1}},r=[],a=1493171,o=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,c=[[9.07,46,1.25],[5.85,30,1.91],[2.44,13,2.71],[.53,5,4.12]];for(let[M,[b,S,A]]of c.entries())for(let E=0;E<S;E++){let T=2*Ja*E/S+.11*M;r.push([b*MM(T),-b*_M(T),A*(.81+.37*o()),o()*6.283])}let l=`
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
 `;function u(M,b){let S=new oc;S.index=M.index;for(let A of Object.keys(M.attributes))S.setAttribute(A,M.attributes[A]);for(let[A,E]of Object.entries(b))S.setAttribute(A,new zn(new Float32Array(E),4));return S.instanceCount=b.nozzle.length/4,S}function f(M,b,S,A){let E=new _t(M,new Gn({uniforms:s,vertexShader:b,fragmentShader:S,transparent:!0,depthWrite:!1,depthTest:!0,side:Wt}));return E.material.forceSinglePass=!0,E.renderOrder=A,E.frustumCulled=!1,n.add(E),E}let d={nozzle:[],strand:[]};for(let M=0;M<3;M++)for(let b of r)d.nozzle.push(...b),d.strand.push(M===0?.033:.008+o()*.007,M===0?0:1,o()*6.28,M===0?.8:.49+.44*o());let h=new mn(1,1,6,20),m=f(u(h,d),l+`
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
  }`,4),y={nozzle:[],drop:[],launch:[]},g=320;for(let M=0;M<g;M++)for(let b of r){let S=o(),A=S<.25,E=S>.92,T=o()**1.67,P=o()*2*Ja,F=(o()-.55)*.29+.99,C=E?.016+.043*o():A?.0019+.0049*o()**2:.0022+.0058*o()**2.6;y.nozzle.push(...b),y.drop.push(o(),C,F,o()*6.28),y.launch.push(T,P,A?1:E?2:0,o())}let p=f(u(new mn(2,2),y),l+`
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
   }`,5),x=new Zo(13.79,160).rotateX(-Ja/2),v=f(x,e,`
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
   }`,2);v.position.set(649,.1802,-178.6);let _=new Qt(new tc(.048,.107,12).rotateX(-Ja/2),new Nt({color:9016216}),r.length),w=new Be;return r.forEach(([M,b],S)=>_.setMatrixAt(S,w.makeTranslation(649+M,.19,-178.6+b))),n.add(_),{wet:v,update(M,b,S,A,E,T){if(n.visible=S,v.visible=!1,!S)return;let P=b&&A<54;_.visible=!T,s.sprayTime.value=M*.81,s.focusLength.value=E,s.dropGain.value=P?1.62:2.14,m.geometry.instanceCount=r.length*(P?3:1),p.geometry.instanceCount=r.length*(P?g:A<44?96:32),p.visible=A<80}}}var zr=["\u65E5\u65B0\u697C",-48.04,-76.22,-43.21,-113.33,.254],Za=8;function gg(i,e,t,n,s,r,a,o,c=2100){let l=Math.min(i.width/e,i.height/t),u=(n-i.left-i.width/2)/l,f=(s-i.top-i.height/2)/l;if(Math.abs(u)>e/2||Math.abs(f)>t/2)return null;let d=e/c*r;return[a+u/d,o-f/d]}function Rc(i,e,t,n=()=>!1){if(!Number.isFinite(e)||!Number.isFinite(t)||!i.inCampus(e,t))return null;let s=(r,a)=>i.isFree(r,a,.4)&&!n(r,a);if(s(e,t))return{x:e,y:t,adjusted:!1};for(let r=.6;r<=90;r+=r<4?.42:1.1){let a=Math.min(128,Math.max(12,Math.ceil(r*3.2))),o;for(let c=0;c<a;c++){let l=c*Math.PI*2/a,u=e+r*Math.cos(l),f=t+r*Math.sin(l);if(!s(u,f))continue;let d={x:u,y:f,adjusted:!0};if(i.ground(u,f)>.06)return d;o||(o=d)}if(o)return o}return null}function bg(i,e,t){let{sin:n,cos:s,PI:r}=Math,a=new Nt({color:16777215,flatShading:!0,side:Wt}),o=new bt;o.setAttribute("position",new tt([-.059,.006,0,-.015,.002,-.029,.041,.006,-.023,.078,.017,0,.018,0,.027,-.027,.005,.02,0,.014,0,.02,.019,0],3)),o.setIndex([0,1,6,1,2,6,6,2,7,7,2,3,3,4,7,7,4,6,6,4,5,0,6,5]),o.computeVertexNormals();let c=new Qt(o,a,760);c.frustumCulled=!1,c.receiveShadow=!0,i.add(c);let l=new Ut,u=new Ge,f=[11958313,13539898,14068282,9601080,10112279,10056001],d=(P,F,C)=>{let k=n(P*89.1+F*173.65+733.71*C)*18829.715;return k-Math.floor(k)},h=1e7,m=1e7;function y(P,F){let C=Math.floor(P/6),k=Math.floor(F/6);if(h===C&&m===k)return;h=C,m=k;let V=0;for(let N=C-4;N<=C+4;N++)for(let O=k-4;O<=k+4;O++){let B=6*(N+d(N,O,0)),z=6*(O+d(N,O,1)),W=d(N,O,2),$=W<.2?12:W<.6?4:2;for(let oe=0;oe<$&&V<760;oe++){let Y=B+(d(N,O,oe*5+3)-.5)*4.3,J=z+(d(N,O,oe*5+4)-.5)*3.5,X=e.ground(Y,J);X<.024||X>.26||Math.hypot(Y-649,J-178.6)<14||(l.position.set(Y,X+.006,-J),l.rotation.set(0,d(N,O,oe*5+5)*r*2,0),l.scale.setScalar(.53+d(N,O,oe*5+6)*.62),l.updateMatrix(),c.setMatrixAt(V,l.matrix),c.setColorAt(V++,u.set(f[Math.floor(d(N,O,oe*5+7)*6)])))}}c.count=V,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)}let g=new Lt;i.add(g);let p=new Nt({color:3558500,flatShading:!0}),x=new Nt({color:15656398,flatShading:!0});function v(P,F,C,k,V,N,O,B){let z=new _t(P,F);return z.position.set(C,k,V),z.scale.set(N,O,B),z.castShadow=z.receiveShadow=!0,g.add(z),z}let _=new Qn(1,10,8),w=new Zn(.088,.066,.398,10);for(let P of[-1,1]){let F=.128*P;v(_,p,.24,.537,F,.292,.111,.101),v(w,p,.47,.319,F,1,1,1).rotation.z=.13,v(_,p,.438,.512,F,.127,.122,.1),v(_,x,.577,.09,F,.155,.086,.081),v(_,x,.59,.041,F,.166,.038,.087);for(let C=0;C<3;C++)v(_,p,.561+C*.024,.168,F,.007,.006,.046)}let M=64,b=new Uint8Array(M*M*4);for(let P=0;P<M*M;P++){let F=(P%M+.5)/32-1,C=(Math.floor(P/M)+.5)/32-1;b[4*P+3]=Math.floor(Math.max(0,1-F*F-C*C)**2*101)}let S=new Bn(b,M,M);S.magFilter=At,S.needsUpdate=!0;let A=new Qt(new mn(1,1),new en({map:S,transparent:!0,depthWrite:!1,color:1513762}),t.places.length);A.frustumCulled=!1,i.add(A);let E=-1e5,T=0;return P=>{let{x:F,y:C}=P;if(y(F,C),g.visible=!!P.seat,P.seat&&(g.rotation.y=P.seat.angle,g.position.set(F,P.seat.level,-C)),Math.hypot(E-F,T-C)>4){let k=0;E=F,T=C;for(let V of t.places)Math.hypot(V.x-F,V.y-C)>70||(l.position.set(V.x,V.z+.008,-V.y),l.scale.set(V.k==="bin"?1.05:1.35,V.k==="bin"?1.8:3.25,1),l.rotation.set(-r*.5,V.a,0,"YXZ"),l.updateMatrix(),A.setMatrixAt(k++,l.matrix));A.count=k,A.instanceMatrix.needsUpdate=!0}}}function xg([i,e,,t]){let n=Math.cos(t),s=Math.sin(t);return[[[-.91,-.1],[-.56,-.24],[.53,-.29],[.91,-.1],[.91,.1],[.53,.29],[-.56,.24],[-.91,.1]].flatMap(([a,o])=>[i+a*n-o*s,e+a*s+o*n])]}function sf(i,e,t){let n=t.map(c=>c.bikes.map(xg));function s(c,l,u){let f=e.low.concat(n.flatMap((d,h)=>d.filter((m,y)=>y<c&&t[h].bikes[y]!==l)));return u&&f.push(xg(u)),l?Br({...i,props:i.props.filter(d=>d!==l)},{...e,low:f}):Br(i,{...e,low:f})}let r=s(1/0),a,o;return(c,l,u)=>l?s(c??1/0,l,u):c!==2&&c!==0?r:(c!==o&&(a=s(c),o=c),a)}var Tn=2503749,Vr=2369587,rs=4740968,nr=10596535,rf=16775137,xd=[16758807,2730475,2277281],Hr=[-1,1],{PI:af,sin:vg,cos:yg}=Math,Nn=null;function vd(i,e=!1){let t=e?[[],[],[],[]]:[[],[]],n=0,s=new G(0,1,0);function r(l,u,f,d,h){l.translate(f,d,h);let m=new Ge(u??16777215),y=new Float32Array(l.attributes.position.count*3);for(let g=0;g<y.length;g+=3)m.toArray(y,g);l.setAttribute("color",new zt(y,3)),t[n||+(u===Nn)].push(l)}function a(l,u,f,d,h,m,y,g=0){r(new Rn(h,m,y).rotateZ(g),l,u,f,d)}function o(l,u,f,d,h,m,y,g,p=i?7:4){let x=new G(m-f,y-d,g-h),v=new Zn(u,u,x.length(),p,1,!0);v.applyQuaternion(new Gt().setFromUnitVectors(s,x.normalize())),r(v,l,(f+m)/2,(d+y)/2,(h+g)/2)}function c(l,u,f,d,h,m){r(new Zn(h,h,m,i?12:6).rotateX(af/2),l,u,f,d)}for(let l of Hr){let u=.559*l,f=.328;if(e&&(n=l<0?2:3),r(new pi(.301,.027,i?6:4,i?32:12),Vr,u,f,0),i){r(new pi(.274,.009,4,32),nr,u,f,0);for(let y=0;y<16;y++){let g=(y+.32*l)*af/8;o(nr,.0028,u,f,y%2?.026:-.026,u+.274*yg(g),f+.274*vg(g),0,3)}c(Tn,u,f,0,.043,.13),c(nr,u,f,0,.02,.155),a(16759881,u-.18*l,f+.045,0,.039,.071,.015,.2*l)}else for(let y=0;y<4;y++){let g=(y+.31*l)*af/4,p=.288*yg(g),x=.288*vg(g);o(rs,.005,u-p,f-x,0,u+p,f+x,0,3)}n=0;let d=l<0?.52:.66,h=l<0?2.47:2.26,m=new pi(.342,.014,4,i?17:7,h);r(m.scale(1,1,2.95).rotateZ(d),Nn,u,f,0),i&&(o(rs,.0055,u,f,.05*l,u-.324,.444,.034*l,4),o(rs,.0055,u,f,-.05*l,u-.324,.444,-.034*l,4))}o(Nn,.037,-.091,.303,0,-.248,.733,0),o(Nn,.04,-.097,.316,0,.116,.397,0),o(Nn,.04,.101,.385,0,.407,.748,0),o(Nn,.021,-.185,.562,0,.072,.468,0),o(Nn,.021,.056,.464,0,.396,.746,0),o(Nn,.036,.421,.694,0,.379,.888,0),o(nr,.022,.379,.88,0,.34,1.056,0),o(nr,.021,-.246,.716,0,-.306,.879,0);for(let l of Hr)l<0&&!i||(o(Nn,.019,-.56,.328,l*.055,-.244,.724,l*.03),o(Nn,.017,-.56,.328,l*.055,-.091,.303,l*.055),o(Nn,.021,.559,.328,l*.055,.418,.708,l*.023));if(i){for(let l of[.36,.48,.6]){let u=.101+.306*l,f=.385+.363*l;o(rf,.041,u,f,0,u+.014,f+.0166,0)}o(Tn,.038,-.241,.704,0,-.253,.743,0),o(Tn,.035,.38,.882,0,.375,.911,0)}if(a(Tn,-.357,.596,0,.114,.12,.126,-.57),a(Nn,-.361,.636,0,.125,.052,.138,-.57),a(rs,-.882,.455,0,.046,.088,.071,-.36),a(14761025,-.903,.457,0,.016,.056,.059,-.36),c(Nn,-.091,.303,.081,.107,.037),a(Nn,-.335,.32,.081,.455,.129,.035,-.05),i&&(c(Nn,-.557,.327,.081,.067,.036),a(rf,-.365,.331,.101,.196,.021,.005,-.05),c(Tn,-.091,.303,0,.069,.218),c(nr,-.09,.303,0,.029,.238),!e))for(let l of Hr){let u=-.091+l*.121,f=.303-l*.087;o(rs,.016,-.091,.303,l*.109,u,f,l*.122),a(Tn,u,f,l*.161,.094,.029,.105),a(16759085,u,f,l*.214,.064,.017,.005)}e||o(Tn,.013,-.277,.31,.064,-.408,.017,.245),e||a(Vr,-.407,.018,.245,.055,.023,.04),r(new Qn(1,i?12:6,i?6:3).scale(.111,.046,.102),Vr,-.342,.895,0),i&&r(new Qn(1,10,5).scale(.109,.032,.047),Vr,-.245,.903,0),a(Tn,.335,1.06,0,.104,.061,.105,.26),i&&(a(rf,.331,1.091,0,.077,.005,.075,.26),a(Tn,.33,1.095,0,.051,.006,.051,.26));for(let l of Hr)o(nr,.016,.34,1.056,0,.302,1.11,l*.195),o(Vr,.024,.31,1.106,l*.166,.251,1.11,l*.284),i&&(o(rs,.008,.31,1.084,l*.166,.316,1.057,l*.26),o(Tn,.005,.31,1.084,l*.166,.41,.866,l*.102,4),o(rs,.011,.559,.328,l*.066,.58,.742,l*.115),o(Nn,.0245,.258,1.11,l*.274,.25,1.11,l*.284),r(new Qn(.023,7,4),Vr,.25,1.11,l*.284));if(a(Tn,.424,.772,0,.116,.055,.084),i){a(Tn,.586,.751,0,.275,.021,.316);for(let l of Hr){a(Tn,.586,.966,l*.185,.321,.022,.019),a(Tn,.586+l*.157,.966,0,.019,.022,.379);for(let u=-3;u<=3;u++){let f=u/3;o(rs,.0055,.586+.134*f,.75,l*.154,.586+.157*f,.966,l*.184,4),o(rs,.0055,.586+l*.134,.75,f*.154,.586+l*.157,.966,f*.184,4)}a(Tn,.586,.842,l*.167,.29,.01,.009),a(Tn,.586+l*.145,.842,0,.009,.01,.34)}}else{a(Tn,.586,.751,0,.275,.027,.316);for(let l of Hr){a(Tn,.586,.966,l*.185,.321,.027,.021),a(Tn,.586+l*.157,.966,0,.021,.027,.379);for(let u of[-1,0,1])o(rs,.01,.586+u*.134,.75,l*.154,.586+u*.157,.966,l*.184,3)}}return a(Nn,.741,.859,0,.024,.129,.191,-.105),a(rf,.755,.867,0,.006,.034,.119,-.105),t.map(l=>{let u=[],f=[],d=[],h=[];for(let y of l){let g=u.length/3;for(let p of y.index.array)h.push(g+p);u.push(...y.attributes.position.array),f.push(...y.attributes.normal.array),d.push(...y.attributes.color.array),y.dispose()}let m=new bt;return m.setIndex(h),m.setAttribute("position",new tt(u,3)),m.setAttribute("normal",new tt(f,3)),m.setAttribute("color",new tt(d,3)),m})}function _g(){let t=new Uint8Array(12288);for(let r=0;r<32;r++)for(let a=0;a<96;a++){let o=((a+.5)/96-.5)*2.24,c=(.5-(r+.5)/32)*.75,l=(f,d,h,m)=>Math.max(0,1-(f/h)**2-(d/m)**2)**2,u=62*l(o,c,1.11,.36)+145*l(Math.abs(o)-.559,c,.232,.096)+85*l(o+.407,c-.245,.11,.084);t.set([255,255,255,Math.round(u)],4*(r*96+a))}let n=new Bn(t,96,32);n.minFilter=n.magFilter=At,n.needsUpdate=!0;let s=new en({map:n,color:1581108,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return[new mn(2.24,.75).rotateX(-af/2),s]}var Gr;function of(i,e){Gr??={near:vd(!0),far:vd(!1),shade:_g(),material:new Nt({vertexColors:!0})};let t=[];for(let y of e)y.bikes.forEach(([g,p,x,v],_)=>{let w=new Be().makeRotationY(v).setPosition(g,x+.009,-p),M=new Be().makeRotationY(v).multiply(new Be().makeRotationX(.043+.006*(_%3))).setPosition(g,x,-p);t.push({x:g,y:p,z:x,body:M,m:w,i:_,source:y.bikes[_],color:new Ge(xd[(_+Number(y.id))%xd.length])})});function n(y,g,p,x=Gr.material){let v=new Qt(y,x,t.length);return v.name="\u505C\u653E\u7684\u5171\u4EAB\u5355\u8F66",v.castShadow=p,v.receiveShadow=x===Gr.material,v.frustumCulled=!1,v.instanceMatrix.setUsage(ei),g&&t.length&&(v.setColorAt(0,t[0].color),v.instanceColor.setUsage(ei)),v.visible=!1,v.count=0,i.add(v),v}let s=Gr.near.map((y,g)=>n(y,g,!0)),r=Gr.far.map((y,g)=>n(y,g,!1)),a=n(Gr.shade[0],!1,!1,Gr.shade[1]),o=[...s,...r,a],c=1/0,l=1/0,u,f,d=0,h;function m(y,g,p,x=1/0,v){if(h===v&&u===p&&f===x&&(y-c)**2+(g-l)**2<.36)return;h=v,c=y,l=g,u=p,f=x,d=0;for(let M of o)M.count=0;let _=(p?21:10)**2,w=(p?100:59)**2;for(let M of t){if(M.source===v||M.i>=x)continue;let b=(M.x-y)**2+(M.y-g)**2;if(b>w)continue;let[S,A]=b<=_?s:r;S.setMatrixAt(S.count++,M.body),A.setColorAt(A.count,M.color),A.setMatrixAt(A.count++,M.body),b<45**2&&a.setMatrixAt(a.count++,M.m),d++}for(let M of o)if(M.visible=M.count>0,!!M.visible)for(let b of[M.instanceMatrix,M.instanceColor])b&&(b.clearUpdateRanges(),b.addUpdateRange(0,M.count*b.itemSize),b.needsUpdate=!0)}return{fleet:t,update:m,get count(){return d}}}function Mg(i){let e=i.data.props.filter(t=>t[8]==="bike"&&t[0]<4).map(t=>({x:t[1],y:t[2],z:t[3],i:-1,source:t,color:new Ge(xd[t[0]%3])}));return[...i.bikes.fleet,...e].map((t,n)=>({...t,k:"ride",id:"ride"+n,label:"\u9A91\u5171\u4EAB\u5355\u8F66",radius:3.7,height:1.31}))}function Sg(i){let e=new Lt;e.name="\u6B63\u5728\u501F\u7528\u7684\u5355\u8F66";let[t,n,s,r]=vd(!0,!0),a=new Nt({vertexColors:!0}),o=a.clone(),c=(y,g,p=e)=>{let x=new _t(y,g);return x.castShadow=!0,x.receiveShadow=!0,p.add(x),x};c(t,a),c(n,o);let l=[s,r].map((y,g)=>{let p=g?.559:-.559,x=.328,v=c(y.translate(-p,-x,0),a);return v.position.set(p,x,0),v}),u=new Lt;u.position.set(-.091,.303,0),e.add(u);let f=new Nt({color:Vr}),d=new Nt({color:nr}),h=Hr.map(y=>{c(new Rn(.153,.025,.022),d,u).position.set(y*.074,0,-y*.118);let p=c(new Rn(.091,.027,.105),f,u);return p.position.set(y*.148,0,-y*.156),p}),m=new _t(..._g());return m.position.y=.014,e.add(m),i.add(e),e.visible=!1,{root:e,show(y){o.color.copy(y),e.visible=!0},hide(){e.visible=!1},position(y,g,p,x){e.position.set(y,p+.003,-g),e.rotation.y=x},spin(y,g){for(let p of l)p.rotation.z=-y;u.rotation.z=g;for(let p of h)p.rotation.z=-g}}}var ir=["\u6885\u83DC\u6263\u8089\u997C","\u94C1\u677F\u725B\u8089\u6C49\u5821","\u6B63\u65B0\u9E21\u6392","\u4E34\u6986\u70B8\u9E21\u817F","\u5BCC\u5229\u6765","\u53E4\u65E9\u96C6"];var Qa="#25262c",Vt="#fff7e1",wg="#ffce75",Cc="#e4f5ff",Pc="#aa2530";function Tg(i){let e=document.createElement("canvas");e.width=i,e.height=i*2560/2048;let t=e.getContext("2d");t.scale(i/2048,i/2048);let n=(h,m,y,g,p)=>{t.fillStyle=p,t.fillRect(h,m,y,g)},s=(h,m,y,g,p=y)=>{t.beginPath(),t.ellipse(h,m,y,p,0,0,Math.PI*2),t.fillStyle=g,t.fill()};function r(h,m,y,g,p,x=1024,v=800,_="sans-serif"){t.fillStyle=p,t.font=v+" "+g+'px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",'+_,t.textBaseline="middle",t.textAlign="center",t.fillText(h,m,y,x)}function a(h,m,y,g,p,x,v){t.save(),t.shadowColor="#0f1013",t.shadowOffsetY=5,r(h,m,y,g,p,x),t.shadowOffsetY=0,t.shadowBlur=9*i/2048,t.shadowColor=v,r(h,m,y,g,p,x),t.restore()}function o(h,m,y,g,p,x){let v=t.createLinearGradient(h,m,h,m+g);v.addColorStop(0,p),v.addColorStop(1,x),n(h,m,y,g,v)}function c(h,m,y,g){if(t.save(),t.translate(m,y),t.scale(g/50,g/50),s(0,34,46,"#3b131539",8),h===0||h===4){s(0,6,46,"#99441e",32),s(0,-3,46,"#ffb451",32),s(0,-5,41,"#ffdd91",26);for(let p=0;p<32;p++){let x=p*2.4,v=6+p;s(v*Math.cos(x),.61*v*Math.sin(x)-6,1.4+p%4,["#b65b30","#de9141","#ffecc3"][p%3],1+p%3)}}else if(h===1){s(0,21,45,"#d77a26",15),n(-44,11,88,10,"#ffbf56");for(let p=-3;p<=3;p++)s(p*12,12+Math.sin(p*3)*5,12,"#7ea140",7);s(0,6,47,"#532d20",12),s(0,-4,46,"#f8ab30",8),s(0,-9,44,"#ab3220",6),s(0,-16,44,"#ffb54d",18);for(let p=0;p<13;p++)s(Math.cos(p*2.4)*Math.sqrt(p)*10,-16+Math.sin(p*2.4)*Math.sqrt(p)*4,2.6,Vt,1.4)}else if(h===6)n(-27,-29,54,67,"#efaa22"),n(-25,-28,50,66,"#ffdb68"),n(-23,-6,46,25,Vt),r("\u7389\u7C73",0,7,16,"#6f4b26"),n(5,-46,5,22,"#69b697"),n(-30,-32,60,9,"#fff9eb"),n(-22,-22,3,52,"#ffffff7a");else if(h===7){s(0,7,40,"#b29776",31),s(0,2,40,"#fffcf0",31),s(0,3,25,"#754525",18),s(0,1,19,"#edab3c",13);for(let p=-1;p<2;p++)s(p*10,4-p*5,5,"#729349",4);n(-38,18,76,10,"#313929")}else if(h===5){s(0,-5,32,"#e4525a");for(let p=-2;p<=2;p++)s(p*13,23+Math.cos(p*4)*4,6,"#e4525a",10);for(let p of[-1,1])s(p*13,-7,3,Vt);s(0,5,7,Vt,6),s(0,5,4,Pc,3)}else{h===2?(t.translate(0,9),t.scale(1.32,1.05)):(t.rotate(.48),n(-6,4,12,36,Vt),s(-5,37,8,Vt),s(5,37,8,Vt)),s(0,-10,32,"#a7421d",35),s(-3,-14,31,"#ef8a26",33);for(let p=0;p<28;p++){let x=p*2.4,v=Math.sqrt(p)*5.5;s(-3+Math.cos(x)*v,-14+Math.sin(x)*v,2+p%3,[wg,"#ffc348","#d65e1d"][p%3])}}t.restore()}let l=[["\u6885\u83DC\u6263\u8089\u997C","\u53F0\u6E7E\u996D\u56E2","\u73B0\u70E4\u51FA\u7089"],["\u94C1\u677F\u725B\u8089\u6C49\u5821","\u7389\u7C73\u6C41","\u70B8\u9E21\u817F"],["\u6B63\u65B0\u9E21\u6392","\u9E21\u6392","\u73B0\u70B8\u9E21\u6392"],["\u4E34\u6986\u70B8\u9E21\u817F","\u70B8\u9E21\u817F","\u73B0\u70B8\u51FA\u9505"]],u=["\u53F0\u6E7E\u996D\u56E2\u3000\u9999\u9165\u6885\u83DC\u6263\u8089\u997C","\u94C1\u677F\u725B\u8089\u6C49\u5821\u3000 \u9E21\u6392\u3000 \u7389\u7C73\u6C41","\u6B63\u65B0\u9E21\u6392\u3000\u73B0\u70B9\u73B0\u70B8","\u672C\u5E97\u652F\u6301\u5C0F\u7A0B\u5E8F\u4E0B\u5355"],f=[[0,7,0],[1,6,3],[2,2,2],[3,3,3]],d=[[["#e3b544",Pc],["#ffebb2",Pc],["#ddf4ff","#275071"]],[["#e8f5ea","#315038"],["#294e44","#ffd339"],["#f8bb39","#c03520"]],[["#dfefef","#9d3023"],["#fff4d9",Pc],["#c62c34",Vt]],[["#fce890",Pc],["#f6de62","#94242b"],["#c73632",Vt]]];for(let h=0;h<4;h++){if(t.save(),t.translate(h%2*1024,Math.floor(h/2)*800),o(0,0,1024,272,"#35353c","#20212a"),h===0)n(37,44,155,181,Vt),s(114,113,63,"#e9ac35"),c(0,113,116,60),r("\u6885 \u83DC",114,197,33,Qa),a(ir[h],598,122,146,wg,758,"#fac26248"),r("\u73B0 \u70E4 \u51FA \u7089",764,228,36,Vt);else if(h===1){for(let g=0;g<2;g++)s(70,76+g*118,52,Cc),r("\u997C\u9762"[g],70,79+g*118,60,"#3763a3");a(ir[h],571,117,139,Cc,832,"#80bdff77"),r("\u9E21\u6392  |  \u7389\u7C73\u6C41",754,225,42,Vt)}else h===2?(a(ir[h],483,145,204,"#f4faff",880,"#cfebff40"),r("\xAE",932,67,51,Cc)):(s(102,117,78,"#c66376"),s(102,117,65,Vt),c(3,102,122,55),a(ir[h],551,119,140,Cc,708,"#95bfff68"),r("\u73B0 \u70B8 \u9E21 \u817F",658,225,35,Vt),c(3,952,132,78));let m=h>1;n(0,272,1024,120,m?"#350e17":"#131c24"),a(u[h],512,335,m?79:71,m?"#ff534d":"#cdedff",970,m?"#ff1212":"#91dbff");for(let g=275;g<390;g+=6)n(0,g,1024,1,"#110c154a");for(let g=1;g<1024;g+=6)n(g,272,1,120,"#110c1535");if(m)for(let g=6;g<1024;g+=20)for(let p of[280,384])n(g,p,10,3,"#f7574b");let y=l[h];n(0,392,1024,142,"#282729");for(let g=0;g<3;g++){let[p,x]=d[h][g],v=342*g;if(n(v+7,399,326,128,g===0?"#ffeebe":"#e7f6fa"),c(f[h][g],v+72,466,55),r(y[g],v+221,443,32,"#663822",182),n(v+143,471,153,3,"#ce8c50"),r(g===1?"\u53D6 \u9910":"\u73B0 \u5236",v+222,498,20,"#68514b"),n(v+5,535,330,264,Qa),n(v+11,541,318,251,p),h===1&&g===2)r("\u70B8\u9E21\u817F",v+170,672,96,x,295);else{r(y[g],v+170,595,51,x,294),h>1&&g===1?(c(h,v+114,696,67),c(h,v+214,714,69)):c(f[h][g],v+170,703,89);for(let _ of[-1,1])for(let w=0;w<3;w++)n(v+170+_*118-12,681+w*14,24,4,x)}}t.restore()}for(let h=0;h<2;h++){if(t.save(),t.translate(h*1024,1600),n(0,0,1024,448,Qa),!h)s(118,94,80,Vt),c(4,118,95,67),a(ir[4],471,95,136,Vt,478,"#fff8de50"),r("BAKERY",858,67,51,Vt,252),n(731,106,254,45,Vt),r("\u70D8 \u7119",856,130,34,Qa),r("\u9C9C \u70E4 \u9762 \u5305",512,233,61,Cc);else{for(let m=0;m<10;m++)n(33+31*m,0,15,180,"#f5f2e3");n(348,4,660,172,"#fffef5"),r(ir[5],662,95,146,"#34333c",596,650),Array.from("\u624B\u4F5C\u8C46\u82B1\u751C\u54C1").forEach((m,y)=>{s(202+y*124,231,52,"#ffbf39",47),r(m,202+y*124,233,65,Qa)})}for(let m=0;m<2;m++)n(2+m*512,290,508,156,m?"#2e3839":h?"#ad4120":"#844924"),c(h?5:4,m*512+92,371,70),r((h?["\u7AE0\u9C7C\u70E7","\u624B\u4F5C\u8C46\u82B1"]:["\u73B0\u70E4\u9762\u5305","\u7CD5\u70B9"])[m],m*512+328,370,70,Vt,326);t.restore()}t.save(),t.translate(0,2048),n(0,0,2048,512,Qa),n(0,0,1024,256,"#342924"),r("BURGER KING",512,90,134,Vt,968),n(0,171,1024,85,"#8b3425"),r("\u6C49  \u5821  \u738B",512,214,58,Vt);for(let h=0;h<2;h++){let m=1024+512*h;r(h?"6":"1",m+110,128,156,Vt),r("\u53F7\u95E8",m+210,150,44,Vt),r("\u65E5\u65B0\u697C",m+374,145,58,Vt)}return n(0,256,1024,256,"#95918a"),a("H E Y T E A",388,389,122,"#fffefb",690,"#fff4d480"),r("\u559C \u8336",869,390,84,"#fffefb",234),n(1024,256,1024,256,"#be1526"),r("\u6768 \u56FD \u798F",1328,383,120,Vt,542),r("\u9EBB\u8FA3\u70EB",1812,357,74,Vt),r("YANGGUOFU",1812,439,38,Vt),t.restore(),e}var Ic=23.6*Math.PI/180,Ag=Math.cos(Ic),Eg=Math.sin(Ic),Wr=(i,e)=>[-23.2305+Ag*(.45-i)-Eg*(41.6+e),-150.4915+Eg*(.45-i)+Ag*(41.6+e)];function Rg(i){let e=(t,n,s,r)=>[[...Wr(t,s),...Wr(n,s),...Wr(n,r),...Wr(t,r)]];for(let t of[-32.68,33.45]){let n=Math.sign(t);i.solid.push(e(t-.1*n,t+.41*n,-29.58,.32))}i.ground.push([.151,e(-37.18,-32.68,-29.6,.4)]);for(let t of[-1,1])i.low.push(e(5.29*t,12.37*t,-.21,.168)),i.solid.push(e(12.12*t,12.38*t,.06,2.47))}function Cg(i,e,t){if(i==="east"||i==="west"){let c=i==="east"?1:-1,[l,u]=Wr(.45-c*(e<1?45:48.5),(e<1?c===1?28.9:29.8:c===1?34:27)-41.6);return t.isFree(l,u,.46)?{x:l,y:u,yaw:Ic+(c===1?Math.PI:0),pitch:.129}:void 0}i==="1"&&e<1&&(i="left");let n=i==="left"?-1:i==="right"?1:0;if(!n&&i!=="1")return;let s=n*6.82,r=n?Math.min(17,Math.max(6,7.36/e)):Math.min(23,Math.max(15,24.8/e)),[a,o]=Wr(s,r);if(t.isFree(a,o,.46))return{x:a,y:o,yaw:Ic-Math.PI/2-n*Math.atan(2.76/r),pitch:Math.atan((n?.66:1.66)/r)}}function Pg(){let[i,e]=Wr(0,0),t=new Lt;t.name="\u65E5\u65B0\u697C \xB7 \u5317\u95E8\u4E00\u5C42",t.position.set(i,0,-e),t.rotation.y=Ic+Math.PI;let n=[],s=[],r=[],a=[],o=[],c=9343635,l=3420985,u=2303017;function f(x,v,_){let w=new Be().makeRotationY(_).setPosition(x,0,v);function M(S,A,E,T,P,F,C,k=!1){let V=new Be().makeScale(T,P,F).setPosition(S,A,E).premultiply(w);(k?s:n).push([V,C])}function b(S,A,E,T,P,F,C,k,V=0,N=1024){let O=F%2*1024,B=F<6?Math.floor(F/2)*800:2048+(F>=8?256:0),z=r.length/3;for(let[W,$]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let oe=new G(S+W*T/2,A+$*P/2,E).applyMatrix4(w);r.push(oe.x,oe.y,oe.z),a.push((O+(W===1?N-2:V+2))/2048,1-(B+($===1?C+2:k-2))/2560)}o.push(z,z+1,z+2,z,z+2,z+3)}return{box:M,panel:b}}f(0,0,0).box(0,3.294,-.663,3.072,.686,.079,12026435);let h=Oi(t,Ri(1024,208,(x,v,_)=>{x.fillStyle="#194944",x.fillRect(0,0,v,_),x.textAlign="center",x.textBaseline="middle",x.fillStyle="#ffdb86",x.font="bold 85px system-ui",x.fillText("1F",119,103),x.fillRect(231,42,3,124),x.fillStyle="#fff0d0",x.font="bold 83px system-ui",x.fillText("\u6674 \u65E5 \u8863 \u820D",522,104),x.font="bold 76px system-ui",x.fillText("\u2191",883,113)}),0,3.294,-.62,3.031,.645,0,0,!0);for(let x=0;x<4;x++){let{box:v,panel:_}=f([-10.55,-7.03,7.03,10.55][x],0,0),w=x===1?-.295:x===2?.295:0;v(0,3.61,-.025,3.52,1.01,.22,l),_(w,3.61,.092,3.49-2*Math.abs(w),.89,x,0,272);for(let b of[3.13,4.09])v(0,b,.028,3.52,.078,.22,14145225);v(0,2.871,-.06,3.52,.453,.23,u),_(w,2.87,.061,3.517-2*Math.abs(w),.402,x,272,392),v(0,1.85,-.398,3.51,1.77,.058,[5258546,4206892,6695465,4205097][x]);for(let b=0;b<4;b++)v(-.26+b*.162,1.735,-.343,.102,.219,.071,[10112313,10913626,7898226,9851715][(b+x)%4]),v(-.26+b*.162,1.868,-.343,.063,.052,.048,13942947);v(0,1.601,-.335,.981,.043,.141,c);for(let b=0;b<3;b++){let S=(b-1)*1.12;v(S,2.394,-.18,1.088,.433,.15,l),_(S,2.394,-.096,1.057,.4,x,392,534,b*342,b*342+340),v(S,2.164,-.225,.91,.018,.14,16768672),_(S,2.144,-.114,.886,.026,0,54,67,42,58)}v(0,.621,-.18,3.52,.912,.447,l),v(0,.227,.055,3.5,.118,.047,u),_(0,.644,.052,3.36,.758,x,534,800),v(0,1.064,-.1,3.49,.095,.534,c),v(0,1.029,.16,3.49,.025,.034,12961466);for(let b of[-1.718,1.718])v(b,1.896,-.167,.085,1.595,.39,l);for(let b of[-.56,.56])v(b,1.645,-.025,.059,1.115,.092,l);for(let b of[-1.122,1.122])v(b,1.637,-.038,1.065,1.066,.012,9291478,!0);let M=(x%2?1:-1)*1.11;for(let b of[1.164,1.397,1.63]){v(M,b,-.188,.958,.034,.316,c);for(let S=-2;S<=2;S++)v(M+.174*S,b+.063,-.174,.141,.085,.19,(S+x+Math.round(b*2))%3?15179851:11824689)}for(let b of[-1,1])v(M+b*.458,1.408,-.073,.035,.564,.03,c);if(v(M,1.694,-.181,.966,.083,.32,6968656),v(M,1.642,-.058,.862,.028,.034,16764532),x<2)for(let b=-1;b<=1;b++){let S=-M+b*.286;v(S,1.23,-.207,.241,.259,.257,12170923),v(S,1.499,-.207,.209,.308,.219,[16766042,16181195,10669777][b+1]),v(S,1.668,-.207,.233,.049,.225,c),v(S,1.346,-.056,.043,.093,.088,u)}else for(let b=-2;b<=2;b++){let S=-M+b*.17;v(S,1.24,-.204,.113,.275,.127,b%2?11348276:14725442),v(S,1.405,-.204,.069,.07,.079,16774093)}v(.334,1.205,-.088,.294,.19,.095,u),v(.334,1.207,-.033,.255,.147,.015,9028288),v(-.31,1.164,-.134,.296,.14,.23,x<2?14995617:11350579);for(let b=0;b<4;b++)v(-.31,1.237+b*.019,-.131,.28-b*.006,.013,.213,16772288)}for(let x of[-1,1]){let v=x<0?4:5,{box:_,panel:w}=f(x*12.375,1.27,-x*Math.PI/2);_(0,2.119,.048,2.42,3.914,.125,u),w(0,3.65,.12,2.34,.696,v,0,180),_(0,3.196,.17,2.425,.089,.357,l),w(0,2.958,.131,2.32,.35,v,180,287);for(let M of[-1,1]){_(M*.559,1.484,.118,1.068,2.478,.024,3491147);for(let b of[-1,1])_(M*.559+b*.53,1.484,.155,.057,2.501,.096,l);_(M*.147,1.395,.214,.034,.76,.065,c),_(M*.56,.341,.158,1.067,.187,.08,c)}w(0,2.345,.225,1.94,.47,v,288,448,512,1024);for(let M of[-1,1])_(M*.819,1.38,.148,.36,1.19,.044,v===4?8998452:10961445);w(0,.735,.226,1.94,.526,v,288,448,0,512)}for(let x of[!0,!1]){let b=function(A,E){for(let T of[-1,1])_(A+.546*T,1.716,.243,1.09,2.992,.071,4083797),_(A+1.078*T,1.727,.301,.081,3.079,.082,E),_(A+.149*T,1.523,.347,.038,.72,.079,14866368);_(A,1.718,.289,.079,3.006,.062,E),_(A,3.186,.285,2.24,.111,.138,E),_(A,.278,.277,2.22,.177,.112,E)},v=x?1:-1,{box:_,panel:w}=f(x?-32.68:33.45,27-41.6,-v*Math.PI/2);if(x){_(0,.07,2.25,30,.15,4.5,9273718);for(let A=0;A<40;A++)for(let E=0;E<6;E++){let T=[12431777,13088423,12891555,12168863][(A*17+E*7+A*E)%4];_((A-19.5)*.75,.147,(E+.5)*.75,.737,.008,.737,E===5?11051929:T)}}_(0,.11,.064,30,.21,.21,7632242);let M=v*11.19;_(M,2.3,.136,7.46,4.42,.149,u);for(let A of[-1,1])_(M+A*3.66,2.343,.237,.136,4.44,.238,13947848),_(M+A*2.18,1.85,.242,2.25,3.31,.083,2568251);_(M,4.512,.217,7.46,.128,.269,14343123),w(M,3.953,.24,2.82,.98,7,0,256,x?0:512,x?512:1024),_(M+v*2.72,2.041,.324,.46,1.418,.073,12724276),_(M+v*2.72,1.831,.368,.422,.673,.027,15985370),b(M,l);let S=x?[[1.865,11.19,6,8603960]]:[[-2.7975,9.325,8,12170667],[8.3925,13.055,9,12066855]];for(let[A,E,T,P]of S){_(A,3.766,.186,E,1.025,.274,P),_(A,3.249,.18,E,.068,.36,u);for(let C of[-1,1])_(A+C*(E/2-.14),1.724,.172,.252,3.129,.239,P);T===9?(w(A-2.42,3.76,.34,7.84,.875,T,0,256),_(A+4,1.806,.16,4.66,3.36,.15,P),w(A+4,1.92,.257,3.77,1.78,T,5,251,540,1024)):w(A,3.76,.34,T===6?5.34:5.107,.927,T,0,256);for(let C=-2;C<=2;C++)_(A+C*1.45,3.193,.197,.74,.027,.171,16770986),w(A+C*1.45,3.175,.25,.704,.026,0,54,67,42,58);let F=A+(T===9?-2.41:0);b(F,P);for(let C of[-1,1]){let k=F+C*1.745;if(_(k,1.406,.16,.861,1.378,.095,l),T===6)_(k,1.407,.214,.786,1.291,.015,9775902),w(k,1.407,.225,.783,.686,1,610,800,0,338),w(k,1.886,.225,.783,.246,6,146,254,246,778);else{_(k,1.409,.216,.775,1.25,.03,15721681);for(let V=0;V<7;V++)_(k,1.865-.15*V,.239,V%3?.418:.56,.043,.022,V%3?l:P)}}}}let{box:m}=f(0,0,0);m(4.776,2.286,1.628,.593,1.73,.078,13683384),m(4.776,2.846,1.675,.601,.656,.049,11740199);for(let x=0;x<4;x++)m(4.776,2.371-.165*x,1.676,.408,.04,.016,l);m(-4.789,1.722,1.628,.501,.905,.066,14933710);for(let x=0;x<6;x++)m(-4.789,2.052-.11*x,1.669,.382,.034,.015,x%3?c:10823730);for(let x=-2;x<=2;x++)m(x*1.8,3.722,.484,.216,.033,.183,16771776);let y=new _s(Tg(innerWidth<800?1280:2048));y.colorSpace=jt,y.anisotropy=4;let g=new bt;g.setAttribute("position",new tt(r,3)),g.setAttribute("uv",new tt(a,2)),g.setIndex(o),t.add(new _t(g,new en({map:y})));function p(x,v){let _=new Qt(new Rn,v,x.length);x.forEach(([w,M],b)=>{_.setMatrixAt(b,w),_.setColorAt(b,new Ge(M))}),_.receiveShadow=!v.transparent,t.add(_)}return p(n,new Nt),p(s,new en({transparent:!0,opacity:.15,depthWrite:!1})),t.userData.dispose=()=>{for(let x of t.children)x.dispose?.(),x.material.dispose(),x.geometry.dispose();y.dispose(),h.material.map.dispose()},t}var TM=[[0,3,1,7,5,2,4,6],[6,0,4,7,1,5,3,2],[4,2,5,3,1,6,7,0],[7,3,1,2,5,6,0,4],[4,6,0,1,2,5,3,7],[4,1,7,0,6,2,3,5]],[AM,Dg,EM,RM,CM,PM,Ig]=[0,1,2,3,4,5,6],Xr=[3165816,12901599,7502933,11354180,7905721,15918280,6333585,13856333],Lc=[4350850,3489877,12164473,7639726,3424596,4548233,3295336,3555400],IM=[7437402,4277851,3490377,12034688,2835814,10827068,11901047,2500661],LM=[2630444,3877420,2433322,5781295,3353130,2367786,4337455,2433834],eo=[14985342,16304035,15907207,16237472,14261110,15907987,15579019,15908506],DM=[.996,.978,1.043,.957,1.032,.938,.988,1.012],Lg=[.273,.192,.236,-.291,.197,-.224,.235,-.262],Ng=i=>i?19:11,qn=16774364,gn=2437188,Ds=15971399,qr=2435122,os=10793146,zi=[-1,1],{sin:Kt,cos:ni,PI:to,hypot:NM}=Math,sr=to*2,Fg=(i,e=0,t=1)=>Math.max(e,Math.min(t,i));function $a(i){return i=Fg(i),i*i*(3-2*i)}function yd(i){return Math.atan2(Kt(i),ni(i))}function _d(i,e,t,n){return(i[8]==="people"||i[8]==="bike"&&i[0]>=4&&i[0]<=7)&&(i[1]-e)**2+(i[2]-t)**2<Ng(n)**2}function as(i,e=10){let t=[],n=[];i.forEach(([a,o,c=o,l=0],u)=>{for(let f=0;f<e;f++){let d=f*sr/e;if(t.push(l+o*ni(d),a,c*Kt(d)),u){let h=(u-1)*e+f,m=(u-1)*e+(f+1)%e;n.push(h,h+e,m,m,h+e,m+e)}}});let s=(i.length-1)*e;for(let a=1;a<e-1;a++)n.push(0,a,a+1,s,s+a+1,s+a);let r=new bt;return r.setAttribute("position",new tt(t,3)),r.setIndex(n),r.computeVertexNormals(),r}function FM(){return{oval:as([[-1,.13],[-.72,.704],[0,1],[.72,.704],[1,.13]],8),box:new Rn,tube:new Zn(1,1,1,7),thigh:as([[-.5,.82],[-.39,1],[.17,.87],[.5,.76]]),shin:as([[-.5,.95],[-.25,1],[.28,.74],[.5,.78]]),sleeve:as([[-.5,.84],[-.31,1],[.28,.83],[.5,.76]]),shirt:as([[-.035,.14,.18],[.025,.149,.184],[.137,.126,.159],[.28,.14,.19],[.423,.136,.204],[.474,.11,.187],[.52,.077,.092]],14),pack:as([[.038,.049,.102],[.081,.092,.145],[.31,.095,.15],[.416,.066,.131],[.455,.024,.076]],12),shoe:as([[.029,.132,.053],[.065,.127,.055],[.09,.093,.053,-.03],[.126,.061,.047,-.063]]),sole:as([[.002,.124,.05],[.013,.134,.055],[.036,.133,.054]]),head:as([[-.125,.039,.04,.043],[-.097,.08,.075,.023],[-.055,.098,.095,.013],[-.027,.104,.102,.008],[.012,.109,.104,.002],[.044,.108,.1],[.095,.088,.083,-.008],[.125,.06,.052,-.013]],24),crown:as([[.031,.118,.111,-.013],[.085,.12,.114,-.016],[.126,.091,.093,-.021],[.15,.048,.053,-.017]],14),wheel:new pi(.301,.024,6,28),rim:new pi(.275,.008,4,28),lens:new pi(.031,.0032,5,14)}}function kM(i){let e=new Nt({flatShading:!0}),t={},n=new Map;for(let[w,M]of Object.entries(FM())){let b={oval:2048,tube:2048,box:1024,thigh:96,shin:96,sleeve:192,sole:96,shoe:96}[w]||64,S=new Qt(M,e,b);S.name="\u6821\u56ED\u4EBA\u7269 \xB7 "+w,S.frustumCulled=!1,S.count=0,S.receiveShadow=!0,S.castShadow=!0,S.instanceMatrix.setUsage(ei),S.setColorAt(0,new Ge),S.instanceColor.setUsage(ei),t[w]=S,i.add(S)}let s=new Uint8Array(1024*4);for(let w=0;w<1024;w++){let M=((w%32-15.5)**2+(Math.floor(w/32)-15.5)**2)/256;s.set([255,255,255,Math.round(106*Math.max(0,1-M)**2)],4*w)}let r=new Bn(s,32,32);r.magFilter=At,r.needsUpdate=!0;let a=new en({map:r,color:2237490,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),o=new Qt(new mn().rotateX(-to/2),a,160);o.name="\u6821\u56ED\u4EBA\u7269 \xB7 \u5730\u9762\u67D4\u5F71",o.frustumCulled=!1,o.count=0,o.instanceMatrix.setUsage(ei),t.shadow=o,i.add(o);let c=Object.values(t),l=new Be,u=new Be,f=new Gt,d=new ii,h=new G,m=new G(0,1,0),y=new G;function g(w,M,b){let S=t[w];S.count!==S.instanceMatrix.count&&(S.setMatrixAt(S.count,b),S.instanceColor&&(n.has(M)||n.set(M,new Ge(M)),S.setColorAt(S.count,n.get(M))),S.count++)}function p(w,M,b,S,A,E=0,T=0,P=0,F=1){return w.compose(h.set(b,S,A),f.setFromEuler(d.set(P,E,T,"YZX")),y.setScalar(F)),M&&w.premultiply(M),w}function x(w,M,b,S=0,A=0,E=0,T=1,P=1,F=1,C=0,k=0,V=0){l.compose(h.set(S,A,E),f.setFromEuler(d.set(k,V,C,"YZX")),y.set(T,P,F)),g(M,b,u.multiplyMatrices(w,l))}function v(w,M,b,S,A,E,T,P,F,C="tube"){h.set(T-S,P-A,F-E);let k=h.length();k<1e-4||(f.setFromUnitVectors(m,h.multiplyScalar(1/k)),l.compose(h.set((S+T)/2,(A+P)/2,(E+F)/2),f,y.set(b,k,b)),g(C,M,u.multiplyMatrices(w,l)))}function _(){for(let w of c)if(w.visible=w.count>0,!!w.visible)for(let M of[w.instanceMatrix,w.instanceColor])M&&(M.clearUpdateRanges(),M.addUpdateRange(0,w.count*M.itemSize),M.needsUpdate=!0)}return{frame:p,shape:x,stick:v,end:_,begin(){for(let w of c)w.count=0},dispose(){for(let w of c)i.remove(w),w.dispose(),w.geometry.dispose();r.dispose(),a.dispose(),e.dispose()}}}function UM(i,e,t,n,s,r,a){let{shape:o,stick:c}=i,l=eo[t],u=LM[t],f=[4273466,5388598,3419700,7489594,5126453,3484722,5848375,3682361][t],d=[2,5,7].includes(t),h=t===0||t===4,m=t===1||t===5,y=t===3||t===6,g=t===1||t===3||t===6,p=1-.93*$a((.12-Math.abs((n+s)%4.26-1.1))/.085);o(e,"head",l),o(e,"crown",u),o(e,"oval",u,-.067,-.006,0,.076,.106,.104);for(let _ of zi){o(e,"oval",u,-.012,.035,_*.091,.081,.062,.026),m&&o(e,"oval",u,-.038,-.054,_*.085,.065,.14,.04,-.08),o(e,"oval",l,-.009,-.025,_*.098,.02,.032,.016),a&&(o(e,"oval",13072739,-.006,-.026,_*.112,.011,.019,.003),(m||y)&&o(e,"oval",Ds,-.002,-.051,_*.11,.006,.008,.006),o(e,"oval",u,.05,.012,_*.092,.022,.049,.014,-.08),o(e,"oval",15244163,.087,-.047,_*.06,.006,.009,.014,0,0,-_*.6));let w=_*.039;o(e,"oval",3417642,.104,-.013,w,.006,.012*p,.015,0,0,-_*.34),a&&(o(e,"oval",5781809,.109,-.016,w,.003,.0075*p,.008,0,0,-_*.34),p>.5&&(o(e,"oval",16772311,.1,-.014,w,.0065,.011*p,.021,0,0,-_*.36),o(e,"oval",2169899,.111,-.013,w,.003,.008,.0067,0,0,-_*.34),o(e,"oval",qn,.114,-.01,w-.0028,.002,.0031,.0031),c(e,u,.0021,.11,-.009,_*.023,.105,-.003,_*.04),c(e,u,.0021,.105,-.003,_*.04,.095,-.009,_*.06)),c(e,u,.0036,.108,.013,_*.021,.098,.019,_*.048),c(e,u,.0031,.098,.019,_*.048,.089,.015,_*.063)),h&&(o(e,"lens",gn,.113,-.012,w,1,.83,1,0,0,-_*(to/2+.17)),a&&c(e,gn,.003,.106,-.004,_*.071,-.006,.003,_*.104)),g?(o(e,"oval",u,.08,.084,_*.056,.037,.073,.045,0,-_*.78),o(e,"oval",f,.105,.081,_*.057,.011,.057,.014,0,-_*.78),o(e,"oval",u,.047,-.002,_*.092,.023,.068,.013,-.03)):d||(o(e,"oval",u,.055,.094,_*.056,.068,.048,.054,.4*_),o(e,"oval",f,.102,.069,_*.059,.019,.046,.024,-.48,.46*_))}if(h&&c(e,gn,.003,.118,-.008,-.011,.118,-.008,.011),o(e,"oval",l,.11,-.04,0,.014,.019,.012,.24),a&&(o(e,"oval",11955536,.117,-.053,0,.004,.0019,.006),o(e,"oval",15110518,.103,-.083,0,.004,.003,.013),d))for(let _ of zi)c(e,Xr[t],.0025,.112,.113,_*.036,.057,.156,_*.048);let x=9453370,v=r*(.6+.4*Kt(22*n))*(.6+.4*Kt(8*n));o(e,"oval",x,.108,-.076,0,.0038,.0038+v*.011,.019);for(let _ of zi)c(e,x,.0026,.108,-.076,_*.01,.104,-.07,_*.027);if(t===6?(o(e,"oval",u,-.086,.136,0,.074,.069,.074),o(e,"oval",9031348,-.085,.107,0,.078,.017,.072)):y&&(o(e,"oval",u,-.14,.051,0,.06,.053,.056),o(e,"oval",Ds,-.161,.018,0,.041,.014,.039),o(e,"oval",u,-.17,-.059,0,.047,.13,.052,-.16+.08*Kt(3*n+s))),d){let _=t===2?2507361:qn;o(e,"oval",_,-.012,.095,0,.142,.084,.13),o(e,"oval",_,.121,.063,0,.099,.01,.106,-.09),o(e,"oval",Xr[t],.12,.102,0,.009,.02,.019),o(e,"oval",Xr[t],-.022,.178,0,.012,.007,.012)}else g||(o(e,"oval",u,.103,.072,-.015,.023,.052,.045,.23,-.69),o(e,"oval",f,.119,.074,-.012,.009,.038,.018,.26,-.69))}function OM(i,e,t,n,s,r){let{shape:a,stick:o}=i,c=Xr[t],l=IM[t],u=t%2?qn:gn;if(a(e,"shirt",c),a(e,"tube",u,0,.002,0,.159,.025,.199),a(e,"tube",eo[t],.009,.541,0,.062,.149,.062),a(e,"oval",u,0,.514,0,.093,.033,.114),t===2||t===3||t===6){a(e,"oval",c,-.104,.459,0,.102,.108,.168);for(let f of zi)o(e,qn,.004,.087,.504,f*.04,.135,.432,f*.046),o(e,qn,.004,.135,.432,f*.046,.143,.347,f*.049),a(e,"tube",gn,.144,.341,f*.049,.005,.012,.005)}if(r){if(t%2===0){let f=[[.15,.011],[.127,.14],[.142,.28],[.138,.423],[.109,.477],[.082,.514]];for(let d=1;d<f.length;d++){let[h,m]=f[d-1],[y,g]=f[d];o(e,os,.004,h,m,0,y,g,0)}a(e,"box",Ds,.139,.437,0,.015,.031,.011,.39)}for(let f of zi)o(e,u,.005,.121,.076,f*.069,.105,.164,f*.096);s||(a(e,"oval",u,.126,.365,-.063,.006,.022,.021,0,0,.26),a(e,"oval",c,.132,.365,-.063,.003,.014,.013,0,0,.26))}if(s){for(let f of zi)o(e,1988477,.007,.082,.516,f*.065,.14,.422,f*.041),o(e,1988477,.007,.14,.422,f*.041,.149,.295,0);a(e,"box",qn,.148,.251,0,.012,.099,.078),a(e,"box",2118778,.155,.283,0,.002,.018,.076),a(e,"box",9942980,.155,.25,-.014,.002,.032,.028);for(let f=0;f<2;f++)a(e,"box",gn,.155,.255-.013*f,.018,.002,.004,.021);a(e,"box",Ds,.156,.219,0,.002,.005,.062)}if(r&&s){if(t===7)a(e,"box",gn,.167,.184,.072,.063,.081,.129),a(e,"box",os,.202,.19,.072,.012,.054,.12),a(e,"oval",qr,.228,.19,.076,.034,.052,.051),a(e,"oval",5668001,.253,.19,.076,.013,.036,.036),a(e,"box",Ds,.212,.212,.027,.017,.013,.018),o(e,gn,.005,.093,.447,.114,.195,.213,.118);else if(t===4||t===6)for(let f of zi)a(e,"oval",qr,.057,.49,f*.117,.05,.058,.032),a(e,"oval",t===4?15114055:5487799,.064,.49,f*.141,.039,.042,.017)}if(n){a(e,"pack",l,-.17),a(e,"oval",l,-.253,.167,0,.046,.106,.119),a(e,"box",qn,-.294,.184,0,.012,.023,.128),a(e,"box",Ds,-.302,.178,.041,.007,.029,.012),r&&(a(e,"box",qn,-.248,.33,0,.023,.042,.052),a(e,"tube",6462631,-.148,.217,-.157,.031,.183,.031),a(e,"tube",qn,-.148,.309,-.157,.033,.024,.033),a(e,"oval",l,-.151,.154,-.151,.061,.085,.044));for(let f of zi){let d=[[-.17,.119,.117],[-.137,.429,.13],[-.02,.499,.14],[.08,.47,.131],[.115,.351,.119],[.098,.182,.129],[-.16,.123,.126]];for(let h=1;h<d.length;h++){let[m,y,g]=d[h-1],[p,x,v]=d[h];o(e,l,.019,m,y,g*f,p,x,v*f)}r&&a(e,"box",os,.117,.281,.124*f,.019,.021,.043,-.09)}}}function kg(i,e,t,n){let{r:s,l:r,sign:a}=e,o=2*r+to*s,c=(t+r)%(2*o),l=c>=o,u=Math.max(0,(c%o-2*r)/s),f=(l?-1:1)*(Math.min(c%o,2*r)-r+s*Kt(u)),d=a*s*(1+(l?1:-1)*ni(u));n.x=i[1]+f*ni(i[4])-d*Kt(i[4]),n.y=i[2]+f*Kt(i[4])+d*ni(i[4]),n.a=i[4]+a*(u+(l?to:0))}function BM(i,e,t,n){let s=t?1.27:.47,r={},a=e?.ground?.(i[1],i[2]),o=n.filter(l=>l.mode>Dg&&Math.abs(l.a[1]-i[1])<9&&Math.abs(l.a[2]-i[2])<9),c=(l,u)=>e.isFree(l,u,t?.65:.36)&&!o.some(f=>(l-f.a[1])**2+(u-f.a[2])**2<(t?1.05:.52))&&(a==null||Math.abs(e.ground(l,u)-a)<=.035);for(let l of t?[5.3,3.2]:[3.3,1.65])for(let u of zi){let f={l,r:s,sign:u};if(!e)return f;let d=ni(i[4]),h=Kt(i[4]),m=!1;for(let g=0;g<4*l+sr*s;g+=.32)if(kg(i,f,g,r),!c(r.x,r.y)){m=!0;break}let y=Math.ceil(2*s/.32);for(let g=1;g<y&&!m;g++){let p=2*s*g/y,x=l+Math.sqrt(p*(2*s-p));for(let v=-x+.16;v<x;v+=.32)if(!c(i[1]+v*d-u*p*h,i[2]+v*h+u*p*d)){m=!0;break}}if(!m)return f}return!1}function zM(i,e,t,n,s,r){let{shape:a,stick:o}=i;for(let c of zi){let l=c*.52;a(e,"wheel",qr,l,.326),a(e,"rim",os,l,.326);for(let d=0;d<(r?8:4);d++){let h=n+d*to/(r?8:4),m=ni(h)*.274,y=Kt(h)*.274;o(e,os,.003,l-m,.326-y,0,l+m,.326+y,0)}o(e,gn,.038,l,.326,-.059,l,.326,.059),o(e,t,.018,.52,.326,c*.061,.398,.785,c*.021),o(e,t,.017,-.52,.326,c*.051,-.26,.737,c*.041),o(e,t,.017,-.52,.326,c*.051,-.081,.294,c*.051),o(e,os,.015,.35,1.08,0,.29,1.106,c*.247),o(e,qr,.023,.33,1.108,c*.19,.266,1.101,c*.297),o(e,gn,.009,.516,.342,.05*c,.563,.75,.12*c);for(let d of[.78,.97])o(e,gn,.01,.435,d,c*.176,.699,d,c*.176),o(e,gn,.01,.567+c*.132,d,-.176,.567+c*.132,d,.176);for(let d=-2;d<=2;d++)o(e,gn,.006,.567+.066*d,.78,c*.176,.567+.066*d,.97,c*.176),o(e,gn,.006,.567+c*.132,.78,.088*d,.567+c*.132,.97,.088*d);let u=-.081+c*.143*ni(s),f=.294+c*.143*Kt(s);o(e,os,.013,-.081,.294,c*.083,u,f,c*.112),a(e,"box",qr,u,f,c*.14,.102,.024,.088),a(e,"box",Ds,u,f,c*.185,.068,.011,.006)}a(e,"box",gn,.567,.78,0,.264,.02,.353),a(e,"box",t,.702,.869,0,.015,.082,.139),a(e,"box",qn,.713,.869,0,.009,.026,.087),a(e,"oval",qr,-.285,.871,0,.143,.041,.095),o(e,t,.032,-.081,.294,0,-.26,.737,0),o(e,os,.023,-.24,.676,0,-.299,.865,0),o(e,t,.037,-.12,.335,0,.106,.386,0),o(e,t,.037,.106,.386,0,.398,.768,0),o(e,t,.019,-.214,.575,0,.081,.475,0),o(e,t,.019,.081,.475,0,.37,.702,0),o(e,t,.034,.42,.69,0,.365,.891,0),o(e,os,.022,.365,.891,0,.35,1.081,0),o(e,gn,.093,-.081,.294,-.077,-.081,.294,.077)}function cf(i,e,t=[],n){let s=kM(i),{shape:r,frame:a,stick:o}=s,c=new Be,l=new Be,u=new Be,f=new Be,d=new Map;for(let p of e.props)p[8]==="bike"&&p[0]>=4&&d.set(p[1]+","+p[2],[1354939,5748978,15691828,16101145][p[0]-4]);let h=e.props.filter(p=>p[8]==="people").map(p=>{let x=Math.floor((p[0]-12)/8);return{a:p,mode:x,j:TM[x][(p[0]-12)%8],bike:d.get(p[1]+","+p[2])}});for(let p of t){let x=(p.style??0)%8;h.push({a:[0,p.x,p.y,p.z??.135,p.a??0,DM[x]],mode:Ig,id:p.id,j:x})}let m=[],y=0;function g(p,x,v,_,w){s.begin(),m.length=0;let M=Fg(v-y,0,.125);y=v;for(let b of h){let{a:S,j:A,mode:E}=b,T=E===Ig,P=E===EM,F=E===Dg,C=p-S[1],k=x-S[2],V=C*C+k*k;if(T?V>2500:!_d(S,p,x,_)){b.last=void 0,b.aware=!1;continue}let N=V<(_?72:30),O=T&&b.id===w,B=E===CM||P&&A%4===0,z=E===PM||P&&A%4===1,W=Math.abs(S[1]*.4+S[2]*.73)%sr,$=v+W,oe=O||E===RM,Y=Kt(2.45*$),J=0,X=S[4],he=0,ee=!1,ge=1,de=b.pos??={x:S[1],y:S[2],r:F?.61:.28,mode:E,id:b.id};if(m.push(de),T){let Ue=O||V<(b.aware?49:30);Ue&&!b.aware&&(b.greet=v),b.aware=Ue;let Qe=Ue?Math.atan2(k,C):X;b.facing??=Qe,b.facing+=yd(Qe-b.facing)*(1-Math.exp(-M*7)),X=b.facing;let je=v-(b.greet??-100);he=$a(je/.48)*$a((2.45-je)/.62)}else if((E===AM||F)&&(b.route??=BM(S,n,F,h),b.route)){let Ue=Ng(_)-Math.sqrt(V),Qe=_?F?8:6:F?5.8:4.5,je=$a((Ue-.16)/Qe);ge=$a(je/.18),b.last==null&&(b.arc=0,b.gait=0);let Ye=F?2.12:1.04+.09*Kt(W),We=Math.max(0,v-(b.last??v))*Ye*$a((je-.18)/.43);b.last=v,b.arc+=We,b.gait+=We*je,J=b.gait,kg(S,b.route,b.arc,de),de.x=S[1]+(de.x-S[1])*je,de.y=S[2]+(de.y-S[2])*je,de.a=X=S[4]+yd(de.a-S[4])*ge,ee=!F}a(c,null,de.x,S[3],-de.y,X,0,0,S[5]);let ie=J/(1.18*S[5])+W,Ee=ni(ie*sr)*ge+Lg[A]/.295*(1-ge),De=-.807+yd(-J/.754)*ge,fe=F?-.285:0,Me=F?.975:P?.564:ee?.922-(.019+.015*ni(ie*sr*2))*ge:.932,Xe=ee?-.019*Kt(ie*sr)*ge:F||P?0:.009*Kt(1.52*$);F&&zM(s,c,b.bike??1354939,-J/.326,De,N),r(c,"shadow",0,fe,.009,0,F?1.93:.91,1,.74),r(c,"oval",Lc[A],fe,Me+.016,Xe,.135,.118,.166);let ut=(F?-.338:B||z?-.115:P?-.058:ee?-.074:-.019)+.01*Y;a(l,c,fe,Me+.004*Y,Xe,ee?-.092*Ee:.017*Kt($),ut),OM(s,l,A,!P&&![1,6].includes(A),T,N);let ze=(B?-.45:z&&P?-.32:F?.29:ee?.06:0)+(oe?.055:.015)*Kt(4.6*$);a(u,l,.028,.669,0,(B||z?0:T?.055:.165)*Kt(1.4*$),ze,.025*ni(1.7*$)),UM(s,u,A,v,W,oe?1:0,N),B?(r(l,"box",gn,.326,.25,.035,.017,.151,.084,-.32),r(l,"box",8828875,.316,.253,.035,.005,.128,.073,-.32),r(l,"oval",qr,.353,.304,.057,.006,.012,.012)):z&&(P?(r(l,"box",Xr[7],.268,.153,0,.252,.012,.337,.08),r(l,"box",qn,.268,.175,0,.24,.035,.323,.08),r(l,"box",Ds,.269,.194,0,.231,.004,.007,.08)):(r(l,"box",qn,.17,.247,0,.048,.304,.216),r(l,"box",gn,.201,.247,0,.015,.312,.224),r(l,"box",qn,.21,.311,0,.005,.022,.139),r(l,"box",Ds,.211,.348,0,.006,.031,.139)));for(let Ue of zi){let Qe=.087*Ue+Xe,je,Ye,We,K=0;if(F)je=-.148+Ue*.143*ni(De),Ye=.399+Ue*.143*Kt(De),We=.14*Ue;else if(P)je=.495+Ue*.043,Ye=.092,We=.119*Ue;else if(ee){let xe=(ie+(Ue<0?.5:0))%1,_e=xe>.5?Kt((xe-.5)*sr):0;je=(xe<.5?.295-1.18*xe:-.295*ni((xe-.5)*sr))*ge+Ue*Lg[A]*(1-ge),Ye=.092+.104*_e*ge,We=.086*Ue,K=-.35*_e*ge}else je=.054*Ue*(A%2?1:-1),Ye=.092,We=Ue*.123;let Pt=je-fe,ft=Ye-Me,ht=NM(Pt,ft),Le=Math.sqrt(Math.max(2e-4,(P?.423:F?.43:.425)**2-.25*ht*ht)),St=(fe+je)*.5-ft/ht*Le,Je=(Me+Ye)*.5+Pt/ht*Le,et=(Qe+We)*.5+Ue*.009;if(o(c,Lc[A],.096,fe,Me,Qe,St,Je,et,"thigh"),r(c,"oval",Lc[A],St,Je,et,.074,.074,.074),o(c,Lc[A],.074,St,Je,et,je,Ye,We,"shin"),o(c,A%3?Lc[A]:7309991,.059,je,Ye,We,je+(St-je)*.087,Ye+(Je-Ye)*.087,We+(et-We)*.087),a(f,c,je+.066,Ye-.092,We,0,K),r(f,"sole",15526367),r(f,"shoe",A%3?qn:gn),F||r(c,"shadow",0,je+.06,.012,We,.47,1,.26),N){for(let xe=0;xe<3;xe++)r(f,"box",A%3?os:qn,.014*xe,.098-.007*xe,0,.008,.007,.066);r(f,"box",Xr[A],-.119,.079,0,.015,.035,.081)}let U=0,I=.423,Z=.19*Ue,ve=Xr[A],ce,Te,Pe=.225*Ue,te,ne,Se,H=0;if(F)ce=.215,Te=.194,te=.504,ne=.315,Se=.247*Ue;else if(B)ce=.074,Te=.128,te=.318,ne=.233,Se=.035+.051*Ue;else if(z)ce=.052,Te=.122,te=P?.291:.219,ne=P?.195:.17,Se=(P?.143:.08)*Ue;else if(P)ce=.092,Te=.132,te=.346,ne=.086,Se=.114*Ue;else{let xe=ee?-Ue*.39*Ee:.043*Kt($*1.84+Ue),_e=oe&&Ue<0?.66+.21*Kt($*3.2):0;H=Ue>0?he:0;let Re=-.18+xe+H*.97+_e*.39,qe=.35+xe+H*2.66+_e*1.7,Ae=.038+H*.204,Ke=.021+H*(.081+.119*Kt(10*v)),it=Math.sqrt(.309**2-Ae*Ae),Fe=Math.sqrt(.302**2-Ke*Ke);ce=it*Kt(Re),Te=I-it*ni(Re),Pe=Z+Ue*Ae,te=ce+Fe*Kt(qe),ne=Te-Fe*ni(qe),Se=Pe-Ue*Ke}let le=ce+.827*(te-ce),se=Te+.827*(ne-Te),we=Pe+.827*(Se-Pe);if(r(l,"oval",ve,U,I,Z,.069,.07,.069),o(l,ve,.074,U,I,Z,ce,Te,Pe,"sleeve"),r(l,"oval",ve,ce,Te,Pe,.059,.059,.059),o(l,ve,.063,ce,Te,Pe,le,se,we,"sleeve"),o(l,A%2?qn:gn,.048,le,se,we,le+.098*(ce-le),se+.098*(Te-se),we+.098*(Pe-we)),o(l,eo[A],.032,le,se,we,te,ne,Se),r(l,"oval",eo[A],te,ne,Se,.041-H*.017,.052,.037),N&&(r(l,"oval",eo[A],te+.018,ne+.008,Se-Ue*.029,.019,.029,.015),H>.6))for(let xe=-2;xe<=1;xe++){let _e=H*(.073-.008*Math.abs(xe));o(l,eo[A],.009,te,ne+.021,Se+(xe+.5)*.014,te+.006,ne+_e,Se+(xe+.5)*.024)}}}s.end()}return{update:g,positions:m,dispose:s.dispose}}function GM(){let e=new Uint8Array(262144),t=32497,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:256*256},n),r=(c,l,u)=>c+(l-c)*u*u*(3-2*u);function a(c,l,u){c/=u,l/=u;let f=Math.floor(c),d=Math.floor(l),h=256/u-1,m=d*256,y=(d+1&h)*256,g=f+1&h;return r(r(s[m+f],s[m+g],c-f),r(s[y+f],s[y+g],c-f),l-d)}for(let c=0;c<256;c++)for(let l=0;l<256;l++){let u=(c*256+l)*4;e[u]=255*(.61*a(l,c,32)+.26*a(l,c,16)+.13*a(l,c,8)),e[u+1]=255*(.64*a(l,c,4)+.36*a(l,c,2)),e[u+2]=255*n();let f=n();e[u+3]=f<.054?0:f>.928?255:128}let o=new Bn(e,256,256);return o.wrapS=o.wrapT=Ti,o.generateMipmaps=!0,o.magFilter=At,o.minFilter=Vn,o.needsUpdate=!0,o}var VM=`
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
`,HM=`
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
`,WM=`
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
`,Ug=`
void sprayFinish(inout vec3 c, inout vec3 shine, vec3 p, vec3 n, vec3 eye, vec3 px) {
  float crest = .5+.5*sin(dot(p,vec3(2.6,13.7,-4.3))-9.*uCampusTime);
  float rim = pow2(1.-clamp(dot(eye,n),0.,1.));
  c *= .77+.23*crest;
  shine += vec3(.58,.81,.94)*(.093+.34*rim+.135*crest);
}
`;function Og(){let i={value:GM()},e={value:0},t={value:!0};function n(c,l){let u=new Nt({flatShading:!0,vertexColors:!0,side:Wt});return u.shadowSide=Wt,c&&(u.customProgramCacheKey=()=>"campus-"+c,u.onBeforeCompile=f=>{Object.assign(f.uniforms,{uGrain:i,uCampusTime:e,uFine:t}),l===Ug&&(f.vertexShader=`uniform float uCampusTime;
`+f.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vec3 fountain = (modelMatrix * vec4(transformed,1.)).xyz - vec3(649.,.193,-178.6);
          float pulse = .041*sin(3.25*uCampusTime+dot(fountain.xz,vec2(1.1,-.87)))
                      + .025*cos(4.8*uCampusTime+dot(fountain.xz,vec2(-.46,1.15)));
          transformed.y += max(fountain.y,0.) * pulse / modelMatrix[1].y;
        `)),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
`+VM+l).replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          vec3 toEye = vViewPosition * mat3(viewMatrix);
          vec3 metres = max(fwidth(toEye),vec3(.0001));
          ${c}(diffuseColor.rgb,totalEmissiveRadiance,cameraPosition-toEye,
                 normal*mat3(viewMatrix),normalize(toEye),metres);
        `)}),u}let s=n(),r=n("landscape",HM),a=n("facadeFinish",WM),o=n("sprayFinish",Ug);return{material(c){return/^g\d+$/.test(c)||c==="water0"?r:/^[bd]\d+$/.test(c)?a:c==="water1"||c==="foam1"?o:s},update(c,l){if(e.value=c,t.value!==l){t.value=l;for(let u of[s,r,a,o])u.needsUpdate=!0}}}}var qM="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",XM=`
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
  }`,jM=`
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
  }`,KM=i=>new Ge(i),YM=[[16773335,2.45,14019583,16047813,1.73,14739946,5278670,[-39,59,-44]],[16768170,2.87,13689855,16766901,1.55,16772046,5278410,[-44,39,49]],[16756079,2.43,11848447,16232352,1.21,16762785,6389694,[54,18,38]]],no=["08:20","16:30","18:10"];function Bg(i,e,t){let n=new Qi,s=new Rr;n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.bias=-27e-5,n.shadow.normalBias=.021,n.shadow.radius=2,Object.assign(n.shadow.camera,{left:-31,right:31,top:31,bottom:-31,near:1,far:173}),n.shadow.camera.updateProjectionMatrix(),e.add(n,n.target,s);let r=e.fog=new zo(14476517,.0039),a=new G,o={clock:{value:0},c1:{value:new Ge},c2:{value:new Ge},sdir:{value:a},mood:{value:1}},c=new _t(new Qn(240,32,16),new Gn({side:Dn,depthWrite:!1,depthTest:!1,uniforms:o,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:jM}));e.add(c),c.renderOrder=-100;let l=!1,u=!1,f=!0,d=1,h=0,m=new Ln(1,1,{samples:4,depthTexture:new ki(1,1,mi)}),y={plate:{value:m.texture},depths:{value:m.depthTexture},texel:{value:new He},nearZ:{value:t.near},farZ:{value:t.far},clock:o.clock,hour:o.mood,ink:{value:.67},high:{value:!0}},g=new ys,p=new Es(-1,1,1,-1,0,1),x=new _t(new mn(2,2),new Gn({uniforms:y,vertexShader:qM,fragmentShader:XM,depthTest:!1,depthWrite:!1}));x.frustumCulled=!1,g.add(x);function v(T){f=T,i.shadowMap.enabled=f&&!l,i.shadowMap.type=Pr,i.shadowMap.autoUpdate=!1;let P=innerWidth,F=innerHeight,C=Math.min(devicePixelRatio,f?1.65:1.3,Math.sqrt((f?245e4:113e4)/(P*F)));i.setPixelRatio(C),i.setSize(P,F),t.aspect=P/F,t.far=f?610:391,t.updateProjectionMatrix(),y.farZ.value=t.far,y.high.value=f,r.density=l?.001:u?f?.0029:.00385:f?.0039:.0062;let k=i.getDrawingBufferSize(new He),V=f?Math.min(4,i.capabilities.maxSamples):0;V!==m.samples&&(m.dispose(),m.samples=V),m.setSize(k.x,k.y),y.texel.value.set(1/k.x,1/k.y),e.traverse(N=>{N.material&&(N.material.needsUpdate=!0)})}let _=new As(16771526,9,12,1.55);_.visible=!1,e.add(_);function w(T,P){l===T&&u===P||(u=P,l=T,_.visible=T,b.visible=!T,t.near=y.nearZ.value=T?.048:.17,v(f),M(d))}function M(T){d=T;let P=YM[T];n.color.set(P[0]),n.intensity=P[1],s.color.set(P[2]),s.groundColor.set(P[3]),s.intensity=P[4],l&&(s.color.set(16774371),s.groundColor.set(14997966),s.intensity=2.13,n.intensity=.82),o.c1.value.set(P[5]),o.c2.value.set(P[6]),r.color.set(P[5]),o.mood.value=T,a.fromArray(P[7]).normalize(),T===2&&!u&&(a.set(60,12,-13).normalize(),o.c1.value.setHex(16758665),o.c2.value.setHex(3427212)),h=0}let b=new Qt(new ec(.059,0),new Nt({side:Wt}),[...Array(62)].length);b.frustumCulled=!1,b.receiveShadow=!0;let S=new Ut;for(let T=0;T<62;T++)b.setColorAt(T,KM([15972934,10131773,13664048,15783816][T%4]));e.add(b);let A=[];function E(T,P){if(o.clock.value=T,y.ink.value=P?.74:0,c.position.copy(t.position),l&&(_.position.copy(t.position).y+=.9),f&&!l&&!(h++%2)){let k=Math.round(t.position.x*4)/4,V=Math.round(t.position.z*4)/4;n.target.position.set(k,0,V),n.position.copy(a).multiplyScalar(82).add(n.target.position),i.shadowMap.needsUpdate=!0}else(!f||l)&&(n.position.copy(a).multiplyScalar(82),n.target.position.set(0,0,0));(!A.length||Math.hypot(A[0]-t.position.x,A[1]-t.position.z)>15)&&(A=[t.position.x,t.position.z]);for(let k=0;!l&&k<62;k++){let V=T*(.48+.1*Math.sin(k))+.23*k,N=9-(V*1.22+k*6.79)%9;S.position.set(A[0]+Math.sin(k*49.3)*16+Math.cos(V)+.27*(9-N),N+.15,A[1]+Math.cos(32*k)*15+Math.sin(V*1.33)),S.scale.set(.94,.086,.48).multiplyScalar(Math.min(1,N*3,(9-N)*3)),S.rotation.set(V,Math.cos(V),V*2),S.updateMatrix(),b.setMatrixAt(k,S.matrix)}b.instanceMatrix.needsUpdate=!0,i.setRenderTarget(m),i.render(e,t);let F=i.info.render.triangles,C=i.info.render.calls;return i.setRenderTarget(null),i.render(g,p),{tri:F,calls:C}}return{interior:w,resize:v,draw:E,time:M,sky:c,cu:o,sdir:a,refresh:()=>{h=0}}}function zg(i){return i.map(e=>({...e,title:e.name+" "+e.label,rooms:e.rooms.map(t=>({...t,name:t.label}))}))}var Md=new WeakMap;function JM(i){let{rings:e,walls:t,furniture:n,rooms:s,base:r}=i,a=u=>[u.flat()],o=Br({trees:[],props:[]},{boundary:e.map(u=>u.flat()),buildings:[],solid:t.map(a),low:n.map(a),ground:[],circles:[]}),c=s.map(u=>{let f=Math.cos(u.angle),d=Math.sin(u.angle);return(h,m)=>{let y=h-u.x,g=m-u.y;return Math.abs(y*f+g*d)<=u.w/2&&Math.abs(g*f-y*d)<=u.d/2}}),l=(u,f)=>c.findIndex(d=>d(u,f));if(i.building===17){let{move:u,isFree:f}=o;o.move=(d,h,m,y,g=.18)=>u(d,h,m,y,g),o.isFree=(d,h,m=.18)=>f(d,h,m)}return o.ground=(u,f)=>r+(l(u,f)<0?.005:.018),{collision:o,rings:e,walls:t,furniture:n,roomAt:l}}function io(i,e=-1){Md.has(i)||Md.set(i,JM(i));let t=i.rooms,n=i.id==="I01F01"?t.find(r=>r.kind==="hall"):t[0],s=t[e]||n||t[0];return{...Md.get(i),view:s.view}}async function Sd(i,e){let t=i==="exterior",n="cy"+(t?"outside":i.toLowerCase())+".bin",s=new Blob([await e(n)]).stream().pipeThrough(new DecompressionStream("gzip")),r=await new Response(s).arrayBuffer(),a=new DataView(r).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,a)));if(o.v!==1)throw Error("\u671D\u9633\u6821\u533A\u6A21\u578B\u7248\u672C\u4E0D\u5339\u914D");let c=([v,_],w=Float32Array)=>new w(r,4+a+v,_),l=new Lt,u=[],f=$M(),d=Gg(!1,f),h=Gg(!0,f);l.name="\u671D\u9633\u6821\u533A "+i,l.userData.triangles=o.tri,l.userData.nodes=o.nodes;let m=new Be,y=new G,g=new Gt,p=new G;function x(v){return new pn(new G().fromArray(v),new G().fromArray(v,3))}for(let v of o.sets){let _=new zt(c(v.p),3),w=new zt(c(v.n),3),M=new zt(c(v.i,Uint32Array),1),b=new bt;b.setAttribute("position",_),b.setAttribute("normal",w),b.setIndex(M);let S=v.cells||[v],A=S.reduce((N,O)=>N+O.mat[1],0),E=new Uint8Array(A),T=new Float32Array(A*3),P=new pn,F=[],C=v.cells?new Qt(b,d,A):new _t(b,h),k=0;for(let N of S){let O=c(N.mat,Uint16Array),B=N.trs&&c(N.trs),z=x(N.box);P.union(z);for(let W=0;W<O.length;W++){let $=o.colors[O[W]],oe=k+W,Y=W*10;T[oe*3]=$[0],T[oe*3+1]=$[1],T[oe*3+2]=$[2],E[oe]=$[3],B&&(m.compose(y.fromArray(B,Y),g.fromArray(B,Y+3),p.fromArray(B,Y+7)),C.setMatrixAt(oe,m))}t&&B&&F.push({start:k,end:k+O.length,box:z,sphere:z.getBoundingSphere(new on),level:N.level??+!!N.detail,pass:-1}),k+=O.length}v.cells?(C.instanceColor=new zn(T,3),b.setAttribute("cyKind",new zn(E,1)),t&&u.push(ZM(C,F,l))):(b.setAttribute("color",new zt(T,3)),b.setAttribute("cyKind",new zt(E,1)));let V=v.cells?C:b;V.boundingBox=P,V.boundingSphere=P.getBoundingSphere(new on),C.castShadow=!v.ceiling,C.receiveShadow=!0,C.matrixAutoUpdate=!1,l.add(C)}return l.userData.update=QM(u),l.userData.dispose=()=>{for(let v of l.children)v.geometry.dispose(),v.dispose?.();u.length=0,l.clear(),d.dispose(),h.dispose(),f.dispose(),delete l.userData.dispose},l}function ZM(i,e,t){let n=i.geometry,s=u=>[u.instanceMatrix,u.instanceColor,u.geometry.attributes.cyKind],r=s(i),a=r.map(u=>u.array.slice());for(let u of r)u.setUsage(ei);let o=new bt;o.setAttribute("position",n.attributes.position),o.setAttribute("normal",n.attributes.normal),o.setIndex(n.index),o.setAttribute("cyKind",new zn(new Uint8Array(i.count),1).setUsage(ei));let c=new Qt(o,i.material,i.count);c.instanceColor=new zn(new Float32Array(i.count*3),3).setUsage(ei),c.instanceMatrix.setUsage(ei),c.count=0,c.visible=!1,c.castShadow=c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.boundingBox=new pn,c.boundingSphere=new on,t.add(c);let l=[null,{mesh:i,attrs:r},{mesh:c,attrs:s(c)}];return(u,f,d,h)=>{let m=!1;for(let y of e){let g=y.box.distanceToPoint(u),p=f&&g<48?2:g<h[y.level]&&d(y.sphere,g)?1:0;p!==y.pass&&(y.pass=p,m=!0)}if(m){i.castShadow=!1;for(let y=1;y<=2;y++){let g=l[y],p=g.mesh;p.count=0,p.boundingBox.makeEmpty();for(let x of e)if(x.pass===y){for(let v=0;v<3;v++){let _=g.attrs[v],w=_.itemSize;_.array.set(a[v].subarray(w*x.start,w*x.end),w*p.count)}p.boundingBox.union(x.box),p.count+=x.end-x.start}if(p.visible=p.count>0,!!p.visible){p.boundingBox.getBoundingSphere(p.boundingSphere);for(let x of g.attrs)x.clearUpdateRanges(),x.addUpdateRange(0,p.count*x.itemSize),x.needsUpdate=!0}}}}}function QM(i){let e=new Be,t=new si,n=new G,s=new Gt,r=new Be,a=[490,284,168,75],o=[295,178,106,42],c;function l(u,f){let d=u.radius+4+.11*(f+u.radius);for(let h of t.planes)if(h.distanceToPoint(u.center)<-d)return!1;return!0}return(u,f=!0)=>{if(i.length&&!(f===c&&n.distanceToSquared(u.position)<9&&Math.abs(s.dot(u.quaternion))>.999&&r.equals(u.projectionMatrix))){c=f,n.copy(u.position),s.copy(u.quaternion),r.copy(u.projectionMatrix),u.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));for(let d of i)d(n,f,l,f?a:o)}}}function $M(){let e=new Uint8Array(262144),t=73394,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=o=>{let c=Float32Array.from({length:o*o},n),l=(u,f)=>c[f%o*o+u%o];return(u,f)=>{u*=o/256,f*=o/256;let d=Math.floor(u),h=Math.floor(f),m=u-d,y=f-h;return m=m*m*(3-2*m),y=y*y*(3-2*y),(1-y)*((1-m)*l(d,h)+m*l(d+1,h))+y*((1-m)*l(d,h+1)+m*l(d+1,h+1))}},r=[4,8,16,32,64,128].map(s);for(let o=0;o<256;o++)for(let c=0;c<256;c++){let l=4*(o*256+c),[u,f,d,h,m,y]=r.map(g=>g(c,o));e[l]=255*(.36*u+.26*f+.16*d+.105*h+.07*m+.045*y),e[l+1]=255*(.25*d+.31*h+.18*m+.15*y+.11*n()),e[l+2]=255*n(),e[l+3]=255}let a=new Bn(e,256,256,oi);return a.magFilter=At,a.minFilter=Dh,a.generateMipmaps=!0,a.wrapS=a.wrapT=Ti,a.needsUpdate=!0,a}function Gg(i,e){let t=new Nt({vertexColors:i,side:Wt});return t.onBeforeCompile=n=>{n.uniforms.cyGrain={value:e};let s=`varying vec3 cyPlace; varying float cyType; varying float cyTint;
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
    `)},t}function e3(i,e){return[["\u7EAA\u5DDD","\u5730\u5B66\u793E","\u5BA4\u53CB\u8BF4\u5730\u8D28\u535A\u7269\u9986\u91CC\u6709\u4F4D\u201C\u5A07\u5C0F\u957F\u6625\u9F99\u201D\u3002\u6211\u8FD8\u4EE5\u4E3A\u662F\u4ED6\u7ED9\u81EA\u5DF1\u8D77\u7684\u65B0\u7F51\u540D\u3002","\u535A\u7269\u9986\u600E\u4E48\u8D70\uFF1F","\u6253\u5F00\u300C\u697C\u5C42\u5BFC\u89C8\u300D\uFF0C\u9009\u5730\u8D28\u5BAB 2F \u7684\u4E1C\u4FA7\u5730\u8D28\u535A\u7269\u9986\u3002\u5BF9\u4E86\uFF0C\u5A07\u5C0F\u957F\u6625\u9F99\u771F\u662F\u6050\u9F99\u7684\u540D\u5B57\u3002","\u80FD\u4ECE\u6B63\u95E8\u8FDB\u53BB\u5417\uFF1F","\u53EF\u4EE5\u3002\u6CBF\u5E7F\u573A\u8D70\u4E0A\u53F0\u9636\uFF0C\u5230\u95E8\u53E3\u6309 E\uFF0C\u5C31\u5230\u4E00\u697C\u95E8\u5385\u4E86\u3002"],["\u8BED\u6850","\u6821\u56ED\u5FD7\u613F\u8005","\u6211\u548C\u5357\u533A\u7684\u670B\u53CB\u7EA6\u5728\u5E7F\u573A\u89C1\u3002\u4ED6\u53D1\u6765\u4E00\u5F20\u55B7\u6CC9\uFF0C\u6211\u56DE\u4E86\u5F20\u79D1\u6280\u4E4B\u661F\u3002\u73B0\u5728\u6211\u4EEC\u6539\u6210\u4E86\u89C6\u9891\u901A\u8BDD\u3002","\u63A8\u8350\u4E00\u6761\u6563\u6B65\u8DEF\u7EBF","\u4ECE\u79D1\u6280\u4E4B\u661F\u5E7F\u573A\u8D70\u5230\u5730\u8D28\u5BAB\uFF0C\u518D\u53BB\u56FE\u4E66\u9986\u3002\u60F3\u6284\u8FD1\u9053\u5C31\u70B9\u5C0F\u5730\u56FE\uFF0C\u522B\u5B66\u6211\u4FE9\u3002","\u600E\u4E48\u56DE\u5357\u533A\uFF1F","\u70B9\u5DE6\u4E0A\u89D2\u7684\u6821\u533A\u540D\u5C31\u53EF\u4EE5\u6362\u6821\u533A\uFF0C\u6309 R \u8FD8\u80FD\u56DE\u5230\u81EA\u5DF1\u9009\u7684\u51FA\u751F\u70B9\u3002"],["\u5B5F\u5CA9","\u8BFB\u4E66\u4F1A","\u4ECA\u5929\u60F3\u53BB\u9EC4\u5927\u5E74\u697C\u8F6C\u8F6C\u3002\u4F60\u4E5F\u4E00\u8D77\u5417\uFF1F","\u5148\u53BB\u54EA\u91CC\uFF1F","\u6253\u5F00\u697C\u5C42\u5BFC\u89C8\uFF0C\u9EC4\u5927\u5E74\u697C\u4E00\u697C\u80FD\u627E\u5230\u7EAA\u5FF5\u9986\u3002","\u770B\u5B8C\u4E86\u53BB\u54EA\u91CC\uFF1F","\u53BB\u5E7F\u573A\u7B49\u843D\u65E5\u5427\u3002\u8BBE\u7F6E\u91CC\u80FD\u5207\u5230\u9EC4\u660F\uFF0C\u7816\u5899\u5728\u8FD9\u4E2A\u65F6\u5019\u7279\u522B\u597D\u770B\u3002"]].map(([n,s,...r],a)=>{let[,o,c,l,u]=i[a],f=Math.atan2(u-c,l-o);for(let d of[.51,-.51,.39,-.39,.74,-.74]){let h=o+3.65*Math.cos(f+d),m=c+3.65*Math.sin(f+d);if(!(!e.isFree(h,m,.65)||!e.clear(o,c,h,m)))return{name:n,role:s,lines:r,x:h,y:m,z:e.ground(h,m),style:[0,6,3][a],a:f+d+Math.PI,id:"guide"+a,k:"talk",landmark:i[a][0]}}}).filter(Boolean)}async function Vg(i,e,t){let[n,s,r,a]=await Promise.all([e("cyout"),e("cyin"),Sd("exterior",i),t]),o=zg(s),{buildings:c,views:l,edge:u,lots:f,water:d}=n,h={edge:u,lots:f,water:d,places:n.places||[],buildings:c.map(w=>w.rings),local:!0},m={trees:[],props:[],buildings:c.map(({rings:w,name:M},b)=>{let S=w.flat(),A=S.map(T=>T[0]),E=S.map(T=>T[1]);return[b+1,Math.min(...A),Math.min(...E),Math.max(...A),Math.max(...E),M]})},y=sf(m,n.polys,a),g=of(r,a),p=y(),x=e3(l,p);for(let[w,[,M,b,S,A]]of l.entries())for(let E of[-1,1]){let T=Math.atan2(A-b,S-M)+E*.56,P=M+10*Math.cos(T),F=b+10*Math.sin(T);p.isFree(P,F,1.25)&&!c.some(C=>Math.hypot(P-C.door[0],F-C.door[1])<3)&&m.props.push([12+(w*2+E+1)%8,P,F,p.ground(P,F),T+1.4,1,1,1,"people"])}let v=cf(r,m,x,p),_={id:"chaoyang",root:r,bikes:g,parking:y,levels:o,blocks:c,data:m,places:h,views:l,people:v,hosts:x,collision:p,prepare:async()=>{}};return _.loadLevel=async w=>{let M=io(w),b=await Sd(w.id,i);return{..._,root:b,inside:M,level:w,collision:M.collision,hosts:[],people:{positions:[]}}},_}function Hg([,i,e,t,n,s]){return{x:i,y:e,yaw:Math.atan2(n-e,t-i),pitch:s}}function Wg(i){return Hg([i.name,...i.door])}function wd(i,e){return Hg(io(i.level,e).view)}var An=[["\u6885\u83DC\u6263\u8089\u997C",5,"pie"],["\u53F0\u6E7E\u996D\u56E2",4,"rice"],["\u94C1\u677F\u725B\u8089\u5821",9,"burger"],["\u7389\u7C73\u6C41",4,"corn"],["\u9999\u9165\u9E21\u6392",7,"cutlet"],["\u51B0\u9178\u6885\u6C64",3,"plum"],["\u8106\u76AE\u9E21\u817F",6,"leg"],["\u7EC6\u85AF\u6761",4,"fries"],["\u5976\u6392\u9762\u5305",5,"bread"],["\u5976\u6CB9\u5C0F\u65B9",6,"cake"],["\u7AE0\u9C7C\u70E7",7,"octopus"],["\u7EA2\u8C46\u8C46\u82B1",5,"tofu"],["\u70AD\u70E4\u6C49\u5821",10,"burger"],["\u5927\u4EFD\u85AF\u6761",5,"fries"],["\u591A\u8089\u8461\u8404",8,"tea"],["\u70E4\u9ED1\u7CD6\u5976\u8336",7,"milk"],["\u756A\u8304\u9EBB\u8FA3\u70EB",9,"soup"],["\u9EBB\u9171\u62CC\u9762",8,"noodle"]],rr={idle:{step:0,goal:"\u5230\u65E5\u65B0\u697C\u7684\u4EFB\u610F\u4E00\u5BB6\u5E97",text:"\u6709\u4EBA\u628A\u6BD5\u4E1A\u7167\u843D\u5728\u65E5\u65B0\u697C\u4E86\u3002\u80CC\u540E\u5199\u7740\u300C\u516D\u4E2A\u4EBA\u300D\uFF0C\u53EF\u7167\u7247\u4E0A\u53EA\u6709\u4E94\u5F20\u8138\u3002\u53BB\u4EFB\u610F\u4E00\u5BB6\u5E97\u95EE\u95EE\u5427\u3002"},fountain:{step:1,npc:0,goal:"\u53BB\u4E94\u6708\u82B1\u5E7F\u573A\u627E\u6797\u590F",text:"\u7167\u7247\u80CC\u9762\u8FD8\u6709\u4E24\u884C\u5C0F\u5B57\u3002\u300C\u4E94\u6708\u82B1\u55B7\u6CC9\u3002\u6444\u5F71\u793E\uFF0C\u6797\u590F\u3002\u300D\u516D\u4E2A\u4EBA\u7684\u5408\u7167\u91CC\uFF0C\u8C01\u6CA1\u8D76\u4E0A\u5FEB\u95E8\uFF1F"},shoot:{step:2,npc:0,goal:"\u628A\u6797\u590F\u62CD\u8FDB\u660E\u4FE1\u7247",text:"\u7AD9\u5728\u4E94\u6708\u82B1\u5E7F\u573A\uFF0C\u9760\u8FD1\u6797\u590F\uFF0C\u628A\u5979\u653E\u5728\u753B\u9762\u91CC\u3002\u6253\u5F00\u76F8\u673A\uFF0C\u6309\u7A7A\u683C\u6216\u70B9\u51FB\u5FEB\u95E8\u3002"},lake:{step:3,npc:3,goal:"\u53BB\u664F\u6E56\u628A\u7167\u7247\u4EA4\u7ED9\u5C0F\u6EE1",text:"\u6797\u590F\u7EC8\u4E8E\u51FA\u73B0\u5728\u81EA\u5DF1\u7684\u6BD5\u4E1A\u7167\u91CC\u3002\u5C0F\u6EE1\u5728\u664F\u6E56\u8FB9\u6392\u6BD5\u4E1A\u76F8\u518C\uFF0C\u672B\u9875\u8FD8\u7A7A\u7740\u3002"},meal:{step:2,npc:1,goal:"\u7ED9\u4E2D\u5FC3\u56FE\u4E66\u9986\u7684\u9648\u5C7F\u5E26\u4E00\u4EFD\u5403\u7684",text:"\u6700\u540E\u4E00\u9875\u7559\u7ED9\u955C\u5934\u5916\u7684\u5979\u3002\u628A\u80CC\u5305\u91CC\u7684\u4EFB\u610F\u4E00\u4EFD\u9910\u70B9\u5E26\u7ED9\u9648\u5C7F\uFF0C\u6362\u4E00\u6BB5\u4ED6\u8BB0\u5F97\u7684\u6545\u4E8B\u3002"},letter:{step:3,npc:0,goal:"\u628A\u7EB8\u888B\u4E0A\u7684\u7559\u8A00\u5E26\u7ED9\u6797\u590F",text:"\u9648\u5C7F\u4F0F\u5728\u7EB8\u888B\u80CC\u9762\u5199\u4E86\u51E0\u884C\uFF0C\u53C8\u4ED4\u7EC6\u53E0\u597D\u3002\u53BB\u4E94\u6708\u82B1\u5E7F\u573A\uFF0C\u628A\u5B83\u4EA4\u7ED9\u6797\u590F\u3002"},done:{step:4,goal:"\u6BD5\u4E1A\u76F8\u518C\u5DF2\u6536\u597D",text:"\u6545\u4E8B\u5DF2\u6536\u8FDB\u624B\u8BB0\u3002\u53EF\u4EE5\u7EE7\u7EED\u95F2\u901B\uFF0C\u6216\u518D\u6B21\u7FFB\u5F00\u7167\u7247\uFF0C\u8BD5\u8BD5\u53E6\u4E00\u79CD\u9009\u62E9\u3002"}},Dc=[{title:"\u5FEB\u95E8\u8FD9\u8FB9",note:"\u5C0F\u6EE1\u628A\u4E24\u5F20\u7167\u7247\u8D34\u6210\u5BF9\u9875\u3002\u5DE6\u8FB9\u4E94\u4E2A\u4EBA\u5728\u7B11\uFF0C\u53F3\u8FB9\u7684\u6797\u590F\u7B11\u5F97\u6BD4\u4ED6\u4EEC\u90FD\u5927\u3002\u5979\u5728\u4E2D\u95F4\u5199\u4E0B\u300C\u5168\u5458\u5230\u9F50\u300D\u3002",caption:"\u5FEB\u95E8\u8FD9\u8FB9 \xB7 \u5168\u5458\u5230\u9F50",color:"#245456"},{title:"\u7EB8\u888B\u80CC\u9762",note:"\u300C\u6BCF\u6B21\u8BF4\u62CD\u5B8C\u5C31\u8D70\u7684\u4EBA\uFF0C\u603B\u5728\u7B49\u6700\u540E\u4E00\u4E2A\u4EBA\u7CFB\u597D\u978B\u5E26\u3002\u300D\u6797\u590F\u8BFB\u4E86\u4E24\u904D\uFF0C\u628A\u7EB8\u888B\u526A\u6210\u76F8\u6846\u3002\u7B2C\u516D\u4E2A\u4EBA\uFF0C\u539F\u6765\u4E00\u76F4\u90FD\u5728\u3002",caption:"\u7EB8\u888B\u80CC\u9762 \xB7 \u7B49\u4F60\u4E00\u8D77\u8D70",color:"#934633"}],Ns=(i,e,t=0)=>Number.isInteger(i)&&i>=0&&i<=e?i:t;function qg(i){let e=i||{},t=Ns(e.ending,2),n=Ns(e.frame,2),s=Ns(e.unlocked,3),r=typeof e.story=="string"&&Object.hasOwn(rr,e.story)?e.story:"idle";return r==="done"&&!(t&&s&1<<t-1)&&(r="idle"),{coins:Ns(e.coins,1e9,24),bag:An.map((a,o)=>Ns(e.bag?.[o],99)),stamps:Ns(e.stamps,511),runs:Ns(e.runs,1e8),parcel:Ns(e.parcel,8,-1),story:r,unlocked:s,ending:t,frame:n===0||s&1<<n-1?n:0,energy:Ns(e.energy,180),track:e.track==="job"?"job":"story",walked:Number.isFinite(e.walked)?Math.min(120,Math.max(0,e.walked)):0}}var cs=i=>i.bag.reduce((e,t)=>e+t,0),Td=i=>i.stamps.toString(2).split("1").length-1;function Xg(i,e){let t=An[e];if(!t||i.coins<t[1]||i.bag[e]>=99)return;let n=1<<Math.floor(e/2),s=!(i.stamps&n);i.coins-=t[1],i.bag[e]++,i.stamps|=n;let r=s&&i.stamps===511?20:0;return i.coins+=r,{fresh:s,bonus:r}}function lf(i,e){return!i.bag[e]||i.energy>=180?!1:(i.bag[e]--,i.energy=Math.min(180,i.energy+90),!0)}function jg(i,e){return i.parcel<0||i.walked>=120||!Number.isFinite(e)||e<=0?!1:(i.walked=Math.min(120,i.walked+e),i.walked===120)}function Fs(i,e=i.parcel){if(!Number.isInteger(e)||e<0||e>8)return;let t=i.parcel===e&&i.walked>=120?4:0;return{shop:e,npc:(e+i.runs*2)%5,item:2*e+(e+i.runs)%2,pay:6+(e+i.runs)%3+t}}function Kg(i,e){return i.parcel!==-1||!Fs(i,e)?!1:(i.parcel=e,i.track="job",i.walked=0,!0)}function Yg(i,e){let t=Fs(i);return!t||t.npc!==e?0:(i.coins+=t.pay,i.parcel=-1,i.runs++,i.track="story",i.walked=0,t.pay)}function Ad(i,e,t=-1){let n={idle:{counter:"fountain"},fountain:{pose:"shoot",note:"meal"},shoot:{portrait:"lake"},lake:{album:"done"},meal:{share:"letter"},letter:{read:"done"},done:{replay:"idle"}}[i.story][e];if(!n)return;if(e==="share"){if(!i.bag[t])return;i.bag[t]--}let s=0;if(n==="done"){let r=e==="album"?0:1;i.unlocked&1<<r||(s=15),i.unlocked|=1<<r,i.frame=i.ending=r+1,i.coins+=s}return i.track=n==="done"&&i.parcel>=0?"job":"story",i.story=n,{reward:s}}var ls="#623b2c",Ht="#fff6da",or="#ffca4c",Jg="#df792e",ar="#d94c39",jr="#60a565",Kr="#22625b",yt=(i,e,t=ls,n=2.15)=>`<path d="${i}" fill="${e}" stroke="${t}" stroke-width="${n}"/>`,vi=(i,e)=>yt(i,e,"none"),Ct=(i,e=ls,t=2)=>yt(i,"none",e,t),bn=(i,e,t,n,s,r="none",a=2)=>`<ellipse cx="${i}" cy="${e}" rx="${t}" ry="${n}" fill="${s}" stroke="${r}" stroke-width="${a}"/>`,so=(i,e)=>i.map(e).join(""),Zg=vi("M19 29l5 -3 2 3 -5 2zM34 21l4 -1 1 3 -4 1zM42 34l4 -2 2 4 -5 1zM32 39l-3 4 -3 -3 2 -3zM51 23l4 3 -2 3 -4 -2z",Ht),Qg=Ct("M24 30l2 -1M34 21l3 1M39 30l1 -2M51 24l2 2M56 33h3M29 36h2",Ht,2.6),t3=yt("M37 26Q30 15 15 17Q17 30 37 26M37 26Q38 10 54 11Q53 24 37 26",jr,Kr,1.7),$g=vi("M26 30l7 -2 2 6 -8 3zM44 36l9 -2 1 7 -8 2z","#fffce6a6"),n3=bn(45,48,11,11,Ht,"#da6f34")+bn(45,48,8,8,or)+Ct("M45 39v18M37 44l16 8M37 52l16 -8",Ht,1.5);function i3(i){let[e,t,n]={corn:["#ffcb46","#ffe783",yt("M34 54Q28 37 40 36Q49 36 46 54Z",or,"#ac5d25",1.5)+Ct("M39 38v14M34 42h11M34 47h10","#d67e21",1.4)+vi("M39 58Q29 56 29 44Q36 46 40 53Q42 47 50 44Q49 56 39 58",Kr)],plum:["#963449","#f9895a",$g+bn(36,51,8,8,"#ec6056",Ht,1.5)+bn(44,51,7,7,"#b84664",Ht,1.5)+Ct("M35 43q7 -8 13 -5",jr,3)],tea:["#f69142","#b5d46b",$g+n3+bn(31,55,5,5,ar,Ht,1)],milk:["#e3a46b","#ffdaa3",so([[30,56],[35,62],[40,54],[46,61],[50,53],[43,45],[31,45]],([s,r])=>bn(s,r,3.7,3.7,"#533431")+bn(s-1,r-1,1,1,"#af7660"))]}[i];return yt("M41 23L51 5L57 8L48 25Z",Kr)+yt("M18 22L24 65Q40 73 56 65L62 22Z",e)+vi("M20 24L60 24L59 31Q42 27 21 35Z",t)+vi("M52 25L49 64L55 63L60 25Z","#71342427")+n+Ct("M24 35l1 7M26 48l1 5","#fffce3bf",2.4)+yt("M16 21Q17 17 39 17Q62 17 64 21V26Q40 29 16 26Z",Ht)+(i==="plum"||i==="tea"?t3:"")}function s3(i){let e=i==="tofu",t=yt("M31 42Q13 43 15 34Q10 26 20 27Q22 20 27 30L36 39Z",jr,Kr,1.6)+Ct("M20 31l12 9","#d2e785"),n=e?so([[32,34],[48,34],[43,41],[26,41]],([s,r])=>bn(s,r,11,5,Ht,"#df9b59",1.5))+so([[24,30],[31,39],[51,39],[56,33]],([s,r])=>bn(s,r,3,2.4,"#913e36")):Ct("M43 38L70 11M48 39L75 19",ls,4)+Ct("M43 38L70 11M48 39L75 19","#ffc276",1.75)+(i==="noodle"?Ct("M19 39Q20 27 42 33T57 27M21 42Q30 28 47 38Q60 44 62 33M28 44Q31 37 47 42M31 28Q37 23 49 30",or,3.1)+Ct("M45 33Q51 30 58 21L63 19Q55 25 58 38M37 35Q44 27 44 43","#ffdc77",2.5)+vi("M30 27l8 -2 2 4 -9 1zM47 38l6 -2 1 5 -5 1z",ar):bn(46,33,10,9,Ht,ls,1.6)+bn(46,33,5,5,or)+bn(30,35,7,7,"#e4b182",ls,1.6)+yt("M47 43Q55 36 56 30Q65 37 47 43",ar,ls,1.4))+t;return yt("M26 59V66Q40 71 54 66V59Z",Ht)+yt("M9 36Q12 64 40 65Q68 64 71 36Z",e?"#8fcaba":Kr)+Ct("M19 49Q24 57 33 58",Ht,2.5)+Ct("M52 59L58 54","#f6bf5c",2.5)+bn(40,36,31,13,Ht,ls)+bn(40,37,28,10,e?"#cb8141":i==="noodle"?"#9f4927":"#d94428")+n+Ct("M15 43Q39 54 65 43",Ht,2.7)+(e?yt("M45 33L65 13Q71 10 70 17L50 35Z",Ht):"")}var Nc={pie:()=>yt("M9 35V45C9 68 68 69 71 44V34Z",Jg)+bn(40,35,31,20,"#ffca5a",ls)+bn(40,35,26,15,"#f69938")+Ct("M19 33Q28 21 44 23M24 43Q44 55 61 35M47 30Q30 26 31 37Q38 42 46 36","#ffdc78",3.1)+Qg+yt("M20 51Q42 57 63 47L61 54Q42 65 22 57Z","#814129")+Ct("M29 56l3 1M43 56h2M54 54l3 -2",jr,2.7),rice:()=>yt("M10 50L25 25Q37 5 52 19L70 44Q77 59 57 63L26 66Q6 67 10 50Z",Ht)+vi("M48 17L69 45Q76 59 55 62L19 64Q9 63 10 55Q57 63 58 46Z","#e6c999")+yt("M29 40L51 39L53 64L29 66Z","#285451")+Ct("M33 44v10M46 48l1 12","#558473",2.2)+bn(40,27,6,5,ar)+Ct("M19 49l2 -2M28 33l2 1M54 34l1 2M58 47h1M33 23l2 -2","#cf995c",2.5),burger:()=>yt("M12 48L68 47Q75 65 47 66H33Q7 65 12 48Z",Jg)+yt("M13 40Q36 36 67 40C84 57 54 55 40 56C21 55 0 58 13 40Z","#914328")+yt("M9 41L38 51L47 45L67 47L69 38Z",or)+yt("M12 30Q-1 43 14 42Q20 38 25 43Q35 48 40 40Q44 37 53 42Q65 40 70 42Q77 40 67 30Z",jr)+yt("M15 30Q22 40 52 38Q68 38 67 28Z",ar)+yt("M10 31C12 6 62 3 69 30Q72 36 64 36Q32 32 15 36Q8 36 10 31Z","#ef9b41")+Ct("M17 26Q24 16 37 16","#ffce70",3)+'<g transform="translate(0 -5)">'+Qg+"</g>",cutlet:()=>yt("M14 43Q5 38 12 30Q9 24 18 20Q16 12 27 14Q35 6 42 13Q49 8 53 16Q68 14 66 25Q74 28 69 38L60 52L17 50Z","#ed9031")+Zg+Ct("M16 35l4 3M30 33l4 -3M43 20l2 2M55 39l5 -5","#ab5027",3)+yt("M10 39Q39 50 69 39L60 62L21 69Z",Ht)+vi("M14 43L33 49L59 43L24 67L22 68Z",Kr)+Ct("M49 56l9 -5M52 60l5 -3",ar,2.3),leg:()=>yt("M46 44L59 56Q66 53 70 59Q72 65 65 65Q66 72 59 71Q53 71 54 62L40 49Z",Ht)+yt("M13 45Q4 38 11 29Q7 17 20 16Q27 6 37 13Q48 10 50 25L55 41Q60 50 49 55Q45 59 35 54L20 51Q13 52 13 45Z","#ed9032")+vi("M12 39Q38 55 50 29L54 44Q56 52 44 55L21 50Q13 51 12 39","#c05928")+Zg+Ct("M24 21l6 -3M14 34l2 -3M37 31l3 -3M36 45l1 2",or,3.5),fries:()=>so([[-31,16],[-14,10],[0,14],[15,9],[32,20]],([i,e])=>`<g transform="rotate(${i} 40 54)">`+yt("M36 50V"+e+"l8 -1V50Z",or)+Ct("M39 "+(e+3)+"v12",Ht)+"</g>")+yt("M13 32Q40 47 67 32L59 65Q38 70 21 65Z",ar)+vi("M54 39L64 36L57 64L50 65Z","#ad372d")+Ct("M20 40l4 17",Ht,1.8)+vi("M40 43l3 6 7 1 -5 5 1 6 -6 -3 -6 3 1 -6 -5 -5 7 -1Z",or),bread:()=>so([0,1,2],i=>`<g transform="translate(${17*i} ${-i*3})">`+yt("M7 39L17 28Q26 18 34 25Q39 29 34 41L25 57C21 67 6 66 6 55Z","#ed9a41")+yt("M7 44Q16 41 24 47V58C21 67 6 66 6 55Z",Ht)+Ct("M12 38L23 27M24 38l6 -6","#ffdb81",3)+"</g>"),cake:()=>yt("M9 39L56 23L70 31V60L11 65Z","#fcad67")+vi("M11 49L69 43V51L11 57Z",Ht)+Ct("M12 53L68 47","#ea6554",3)+yt("M9 39L53 21Q70 23 70 32V41Q64 45 61 39Q58 50 53 41L14 46Q9 46 9 39Z",Ht)+yt("M40 27C36 11 61 8 58 22Q55 33 46 34Z",ar)+vi("M42 20L37 14L46 15L49 9L53 15L61 12L56 19Z",jr)+Ct("M46 25h.4M51 22h.4M51 28h.4",Ht,2.25),octopus:()=>yt("M6 43L60 24L74 41L67 58L24 67L10 58Z","#df944c")+so([[24,34],[42,29],[58,34],[29,47],[49,44]],([i,e])=>bn(i,e,11,10,"#bc5528",ls)+`<g transform="translate(${i} ${e})">`+Ct("M-8 -1L-2 -6L-3 2L7 -3",Ht,2.5)+Ct("M2 -7l2 2M2 5l3 -1",jr,2.3)+"</g>")+yt("M7 45L25 58L73 43L67 58L24 67L10 58Z","#ffde9b"),parcel:()=>Ct("M30 23C27 2 52 1 50 22",ls,4)+yt("M17 19L60 17L67 62L54 69L12 64Z","#eeb76b")+yt("M55 24L60 17L67 62L54 69Z","#c88142")+yt("M17 19L60 17L55 27L16 29Z",Ht)+bn(34,46,11,11,Kr)+Ct("M28 46l4 4 8 -9",Ht,2.4)};for(let i of["tea","milk","corn","plum"])Nc[i]=()=>i3(i);for(let i of["soup","tofu","noodle"])Nc[i]=()=>s3(i);function ro(i){let e=Object.hasOwn(Nc,i)?Nc[i]:Nc.parcel;return'<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><g stroke-linejoin="round" stroke-linecap="round">'+bn(40,66,28,5,"#82472b22")+e()+"</g></svg>"}var li=16774103,cr=2369079,Yr=15052624,e1=3686476,Fc=(i,e)=>new Ge(i).multiplyScalar(e),Ci=i=>Fc(i,.62),kc=i=>Fc(i,1.34);function r3(i,e){let[,,t,n]=wt.skin[e.skin],[,,s,r,a]=wt.hair[e.hair],[,,o,c,l]=wt.hat[e.hat],[,,u,f,d]=wt.glass[e.glass],h=cn(i),m=tn(i,0,.006,.102),y=cn(m),{oval:g,rod:p,box:x,hoop:v,path:_,loft:w}=h;w(t,[[-.126,.024,.035,.048],[-.118,.049,.066,.036],[-.092,.079,.085,.027],[-.061,.1,.1,.016],[-.024,.11,.111,.01],[.025,.114,.116],[.079,.11,.102,-.006],[.119,.084,.075,-.009],[.137,.038,.042,-.008]],32,.93);for(let b of ot)if(g(t,.11*b,-.025,-.004,.019,.036,.018,0,0,-.19*b),g(n,.117*b,-.025,.009,.009,.021,.006),g(t,.116*b,-.032,.014,.007,.01,.004),g(Fc(n,1.21),.068*b,-.036,.097,.014,.004,.002,0,b*.56),y.oval(16774886,b*.046,0,.006,.024,.012,.005,0,.38*b,-.07*b),y.oval(4204851,b*.044,.001,.011,.0115,.012,.005),y.oval(1316386,b*.044,.003,.015,.0075,.009,.002),y.oval(16775654,b*.044-.003,.006,.017,.0038,.0038,.002),y.oval(15114337,b*.044+.004,-.004,.016,.0022,.002,.002),y.path(2694697,.0026,[[.022*b,.003,.015],[.038*b,.011,.014],[.054*b,.011,.01],[.072*b,.006,.001]],8),_(s,.004,[[.025*b,.032,.117],[.043*b,.036,.111],[.061*b,.037,.103],[.076*b,.032,.089]],9),p(s,.004,.076*b,.032,.089,.082*b,.028,.082,7e-4),e.glass){let S=b*.047;if(d==="square"){for(let A of ot)x(u,S,.004+A*.024,.131,.071,.004,.004,.001);for(let A of ot)x(u,S+A*.035,.004,.131,.004,.049,.004,.001)}else v(u,S,.004,.13,.033,.003,0,b*.13),d==="sun"&&g(2635338,S,.004,.129,.033,.033,.004,0,b*.13);p(u,.0024,.079*b,.012,.126,.108*b,.01,.062),p(u,.0024,.108*b,.01,.062,.119*b,.006,-.008),g(f,.081*b,.012,.127,.004,.004,.003)}e.glass&&_(u,.0024,[[-.015,.009,.132],[0,.013,.135],[.015,.009,.132]],8),g(t,0,-.017,.12,.011,.024,.012,-.29),g(t,0,-.031,.128,.013,.009,.009),g(n,0,-.038,.127,.008,.002,.004),_(9518912,.0026,[[-.025,-.064,.114],[0,-.068,.116],[.017,-.065,.115],[.025,-.061,.112]],10),g(Fc(n,1.12),0,-.073,.114,.013,.002,.002),g(s,0,.032,-.035,.125,.125,.11),g(s,0,.092,-.003,.127,.08,.127);for(let b of ot)g(s,.105*b,.044,.026,.023,.067,.054,.32,0,.15*b),g(s,.106*b,.018,.059,.01,.041,.018,.24),a==="bob"&&(g(s,.107*b,-.024,-.023,.035,.143,.087,-.12,0,.07*b),g(s,.104*b,-.015,.052,.019,.115,.031,.12,0,.065*b));let M=a==="wave"?[[-.086,.077,-.55],[-.061,.081,-.76],[-.029,.091,-.88],[.008,.09,-.96],[.04,.089,-.93],[.079,.081,.59]]:a==="tail"?[[-.074,.087,-.68],[-.032,.102,-1],[.022,.11,1.05],[.076,.087,.75]]:a==="bob"?[[-.074,.08,-.2],[-.04,.082,-.27],[-.004,.08,-.22],[.03,.085,-.49],[.068,.08,.4]]:[[-.078,.098,-.82],[-.044,.112,-1.03],[.002,.115,-1.25],[.045,.109,-1.18],[.079,.094,.78]];for(let[b,[S,A,E]]of M.entries()){let T=(e.hat?.096:.109)-S*S*3.1;g(b%2?s:Fc(s,1.16),S,A,T,.024,e.hat?.045:.055,.025,.15,S*5,E),e.hat||g(r,S+.002,A+.009,T+.021,.0025,.022,.002,-.07,S*5,E)}if(a==="tail"&&(g(s,0,.068,-.161,.053,.048,.052),g(s,0,-.019,-.179,.052,.119,.044,.14),g(s,0,-.105,-.181,.042,.058,.038,-.33),v(Yr,0,.067,-.146,.038,.009)),a==="bob"&&g(s,0,-.052,-.067,.114,.124,.075),e.hat){if(w(o,[[.068,.143,.149],[.103,.144,.151],[.143,.134,.141],[.17,.112,.117],[.19,.073,.079],[.199,.027,.031]],28),l==="knit"){w(kc(o),[[.068,.14,.15],[.075,.146,.154],[.115,.143,.152],[.119,.138,.145]],28);for(let b=0;b<40;b++){let S=lt*b/20;p(o,.002,.145*Mt(S),.075,.153*Ot(S),.142*Mt(S),.113,.151*Ot(S))}g(li,0,.204,0,.037,.036,.037)}else if(l==="cap"){g(o,0,.073,.147,.121,.01,.091,.125),g(Ci(o),0,.069,.147,.118,.007,.09,.125),g(c,0,.196,0,.014,.009,.014);for(let b of ot)_(Ci(o),.002,[[0,.2,0],[b*.046,.188,.069],[b*.073,.159,.11],[b*.084,.099,.126]],8)}else w(o,[[.046,.167,.178],[.054,.17,.18],[.097,.139,.147]],28),w(c,[[.096,.142,.148],[.109,.139,.146]],28);g(c,0,.131,.141,.014,.014,.006,.36)}return h.bake("\u4E94\u5B98\u3001\u8033\u5ED3\u4E0E\u53D1\u68A2"),y.bake("\u773C\u775B\u4E0E\u9AD8\u5149"),m}function a3(i,e,t){let[,,n,s,r]=wt.pack[e.pack],a=r==="hike",{box:o,rod:c,oval:l,hoop:u,path:f}=i,d=Ci(n);for(let h of ot){let m=.135*h;f(d,.021,[[m,.126,-.145],[.193*h,.162,.016],[.159*h,.351,.108],[m,.48,.098],[m,.526,.01],[m,.486,-.138]],20),f(n,.016,[[.193*h,.162,.023],[.16*h,.35,.119],[m,.485,.107],[m,.533,.012],[m,.493,-.138]],18),o(s,h*.169,.293,.119,.037,.038,.015,.004,.23,0,-h*.185),o(d,h*.171,.292,.129,.026,.016,.008,.002,.21,0,-h*.185)}if(u(d,0,.486,-.179,.045,.009),o(d,0,.286,-.174,.315,.416,.132,.054),o(n,0,.285,-.208,.315,.4,.147,.045),o(d,0,.16,-.267,.29,.15,.079,.031),o(s,0,.095,-.23,.306,.065,.143,.025),o(n,0,.164,-.278,.276,.113,.068,.021),o(kc(n),0,.215,-.312,.25,.012,.006,.002),o(Yr,-.088,.202,-.32,.011,.026,.004,.002,0,0,.25),a){o(Ci(n),0,.343,-.279,.284,.149,.042,.021),o(n,0,.349,-.29,.278,.145,.041,.023);for(let h of ot)o(s,.091*h,.289,-.314,.023,.098,.009,.004),o(d,.091*h,.282,-.322,.032,.029,.012,.003),o(15326404,.091*h,.282,-.329,.02,.009,.004)}else o(s,0,.42,-.263,.339,.099,.103,.034),o(d,0,.336,-.289,.034,.155,.022,.005),o(Yr,0,.282,-.303,.044,.028,.014,.004);o(li,0,.36,-.315,.045,.045,.009,.006,0,0,lt/4),c(n,.005,-.01,.357,-.321,.01,.357,-.321);for(let[h,m]of["wave","pairs","lan"].entries())if(t?.[m]?.wins){let y=(h-1)*.065,g=[16364348,7849691,15300706][h];if(l(cr,y,.161,-.313,.026,.026,.004),l(g,y,.161,-.316,.022,.022,.004),h===0){for(let p=0;p<6;p++){let x=p*lt/3;c(li,.002,y+.011*Ot(x),.161+.011*Mt(x),-.318,y+.016*Ot(x),.161+.016*Mt(x),-.319)}l(li,y,.161,-.318,.007,.007,.003)}else h===1?f(li,.003,[[y-.013,.162,-.32],[y-.002,.155,-.32],[y+.009,.157,-.32],[y+.008,.171,-.32],[y+.013,.17,-.32]],8):(o(li,y,.161,-.321,.018,.018,.003),o(cr,y,.161,-.323,.009,.009,.002))}for(let h of ot)o(Ci(n),.157*h,.18,-.208,.061,.151,.119,.024);c(7845821,.033,.16,.23,-.208,.16,.326,-.208),c(li,.035,.16,.323,-.208,.16,.343,-.208),f(Yr,.003,[[-.157,.323,-.22],[-.191,.267,-.25],[-.192,.231,-.267]],7),l(16760137,-.192,.223,-.268,.022,.023,.011);for(let h of ot)l(cr,-.192+.008*h,.226,-.278,.002,.004,.002)}function o3(i,e,t){let[,,n,s,r]=wt.coat[e.coat],[,,a]=wt.skin[e.skin],{loft:o,rod:c,oval:l,patch:u,path:f,box:d}=i,h=r==="wind"||r==="varsity";if(o(n,[[-.047,.166,.109],[.007,.184,.119],[.068,.182,.12],[.122,.162,.116],[.309,.187,.128],[.415,.211,.119],[.47,.209,.097],[.503,.137,.087],[.52,.08,.066]],24,.85),o(Ci(n),[[-.05,.183,.12],[-.033,.184,.12],[.006,.185,.121]],24,.8),c(a,.067,0,.49,0,0,.617,.008,.061,16),r==="hood"){l(n,0,.481,-.089,.186,.066,.134),l(Ci(n),0,.53,-.083,.127,.02,.084),f(kc(n),.024,[[-.132,.51,-.028],[-.102,.523,.053],[0,.471,.11],[.104,.523,.053],[.132,.51,-.028]],16),u(kc(n),[[-.133,.049,.119],[-.081,.16,.126],[.081,.16,.126],[.133,.049,.119]]);for(let m of ot)f(li,.004,[[.053*m,.505,.116],[.052*m,.424,.119],[.061*m,.324+.017*m,.135]],9),c(Yr,.005,.061*m,.333+.017*m,.135,.061*m,.311+.017*m,.135)}else if(r==="suit"){u(s,[[-.091,.502,.079],[0,.227,.133],[.091,.502,.079],[0,.502,.106]]),u(8737878,[[-.022,.484,.113],[-.014,.401,.126],[0,.252,.136],[.014,.401,.126],[.022,.484,.113]]);for(let m of ot)u(kc(n),[[.073*m,.508,.091],[.146*m,.439,.101],[.093*m,.418,.114],[.126*m,.389,.113],[0,.229,.135]]),u(s,[[0,.487,.116],[m*.072,.512,.092],[m*.063,.439,.12]]);for(let m=0;m<3;m++)l(Yr,0,.211-m*.077,.128,.009,.009,.005)}else if(o(r==="tee"?s:Ci(n),[[.494,.096,.089],[.52,.087,.077],[.534,.081,.072]],22),h)if(f(r==="wind"?s:Ci(n),.008,[[0,-.046,.119],[0,.07,.127],[0,.316,.135],[0,.452,.112],[0,.512,.088]],17),r==="varsity"){for(let m=0;m<6;m++)l(li,0,.027+.078*m,[.134,.134,.138,.141,.141,.134][m],.008,.008,.006);for(let m of[-.036,-.016])o(s,[[m,.186,.122],[m+.009,.186,.122]],24,.8)}else o(s,[[.285,.187,.131],[.353,.201,.131]],24,.85),d(cr,0,.438,.125,.012,.034,.006,.002);if(r!=="tee")for(let m of ot)c(Ci(n),.008,.087*m,.067,.111,.137*m,.174,.078);r!=="suit"&&(l(s,.091,.383,.117,.038,.038,.006,0,.28),l(r==="tee"?li:n,.091,.383,.122,.03,.03,.006,0,.28),f(s,.005,[[.08,.375,.131],[.089,.367,.131],[.099,.372,.13],[.099,.399,.129]],8)),a3(i,e,t)}function c3(i,e,t){let[,,n,s,r]=wt.coat[e.coat],[,,a]=wt.skin[e.skin],o=r==="tee",c=r==="varsity"?s:n,l=tn(i),u=tn(i),f=tn(i),d=tn(f),h=cn(l),m=cn(u),y=cn(f),g=cn(d);if(h.oval(c,0,0,0,.074,.067,.072),h.rod(c,.074,0,.002,0,0,o?-.188:-.295,0,.06,12),o&&(h.tube(s,0,-.181,0,.061,.061,.018),h.rod(a,.05,0,-.179,0,0,-.295,0,.042)),r==="wind"||r==="varsity")for(let p of[-.138,-.171])h.tube(r==="wind"?s:n,0,p,0,.07,.068,.017);h.oval(o?a:c,0,-.291,0,o?.045:.059,o?.043:.06,o?.045:.059),m.rod(o?a:c,o?.044:.061,0,0,0,0,o?-.238:-.224,0,o?.03:.048,12),o||(m.tube(Ci(n),0,-.243,0,.055,.046,.045,12),m.tube(s,0,-.243,0,.0555,.0555,.012,12)),m.tube(a,0,-.257,0,.032,.031,.051),t===1&&(m.tube(cr,0,-.26,0,.036,.036,.025),m.box(cr,0,-.26,-.036,.047,.04,.014,.006),m.box(7458515,0,-.26,-.044,.035,.025,.002)),y.oval(a,0,-.034,0,.028,.047,.043),y.oval(a,-.019*t,-.034,.034,.015,.034,.016,-.39,0,t*-.38),d.position.y=-.055;for(let p=0;p<4;p++){let x=(p-1.5)*.018,v=[.043,.058,.061,.054][p];g.oval(a,-.004*t,-v*.42,x,.012,v*.6,.011,0,0,-.17*t)}return h.bake("\u8896\u7BA1"),m.bake("\u8896\u53E3\u4E0E\u8155\u8868"),y.bake("\u624B\u638C"),g.bake("\u63E1\u6307"),{u:l,v:u,palm:f,finger:d}}function l3(i,e,t){let[,,n,s,r]=wt.pants[e.pants],[,,a,o,c]=wt.shoes[e.shoes],l=tn(i),u=tn(i),f=tn(i),d=cn(l),h=cn(u),m=cn(f),y=r==="wide"||r==="cargo";d.oval(n,0,-.015,0,.074,.063,.076),d.loft(n,[[-.426,.069,.073],[-.394,.074,.081],[-.125,.091,.099],[-.087,.087,.093],[-.033,.068,.072]],16,.84),d.oval(n,0,-.412,0,.068,.063,.072),h.loft(n,[[-.384,y?.081:.057,y?.081:.065],[-.302,y?.08:.062,.068],[-.133,.075,.077],[-.062,.07,.071],[-.02,.071,.072],[0,.07,.069]],16,.9),h.tube(Ci(n),0,-.366,0,y?.082:.063,y?.082:.063,.028),h.rod(li,.046,0,-.369,0,0,-.414,0),r==="cargo"?(d.box(n,.092*t,-.247,0,.03,.125,.135,.014),d.box(s,.11*t,-.215,0,.01,.033,.126,.004),d.oval(Yr,.116*t,-.216,0,.004,.008,.008)):r==="track"?(d.rod(s,.009,.091*t,-.044,0,.073*t,-.41,0),h.path(s,.009,[[.069*t,0,0],[.077*t,-.127,0],[.058*t,-.355,0]],10)):r==="jeans"&&(d.rod(s,.002,.093*t,-.073,.003,.074*t,-.406,.003),h.rod(s,.002,.073*t,-.002,0,.062*t,-.347,0)),m.box(e1,0,-.071,.047,.125,.026,.245,.012),m.box(c==="leather"?e1:li,0,-.057,.047,.128,.03,.246,.014),m.box(a,0,-.016,.039,.119,.079,.222,.035),m.oval(a,0,.003,.002,.061,.051,.081),c==="high"&&m.tube(o,0,.038,0,.059,.063,.04),m.box(o,0,-.002,-.071,.046,.058,.012,.006);for(let g of ot)m.rod(o,.008,.06*g,-.022,.073,.06*g,.017,.014),c==="sport"&&m.rod(o,.006,.059*g,-.024,.091,.059*g,.014,.033);for(let g=0;g<4;g++)m.rod(c==="leather"?cr:li,.004,-.034,.049-.007*g,.03+.016*g,.034,.045-.007*g,.041+.016*g);return d.bake("\u88E4\u817F"),h.bake("\u88E4\u811A"),m.bake("\u978B\u5E26\u3001\u978B\u8DDF\u4E0E\u5916\u5E95"),{u:l,v:u,palm:f}}var u3=bi(0,-1,0),ao=bi(),Ed=bi(),Rd=bi();function t1(i,e,t,n){i.position.copy(e),Rd.subVectors(t,e),i.scale.y=Rd.length()/n,i.quaternion.setFromUnitVectors(u3,Rd.normalize())}function n1(i,e,t,n,s,r){ao.subVectors(t,e);let a=Math.max(.01,ao.length());ao.normalize();let o=(s*s-r*r+a*a)/(2*a),c=Math.sqrt(Math.max(0,s*s-o*o));Ed.copy(n).addScaledVector(ao,-n.dot(ao)).normalize().multiplyScalar(c).addScaledVector(ao,o).add(e),t1(i.u,e,Ed,s),t1(i.v,Ed,t,r),i.palm.position.copy(t)}function uf(i,e,t={}){let n=tn(i),s=tn(n),r=tn(s,0,.656,.015);n.name="\u6211\u7684\u89D2\u8272";let a=r3(r,e),o=cn(s);o3(o,e,t.records),o.bake("\u5916\u5957\u4E0E\u53CC\u80A9\u5305");let c=cn(s);c.oval(wt.pants[e.pants][2],0,-.028,0,.165,.09,.102),c.bake("\u8170\u80EF");let l=ot.map(x=>c3(n,e,x)),u=ot.map(x=>l3(n,e,x)),f=t.stand?null:ss(n,0,.009,0,.86,.62,.38),d=tn(n),h=cn(d);h.tube(cr,0,0,0,.025,.025,.18,12,lt/2),h.tube(14853446,0,0,.085,.042,.029,.07,12,lt/2),h.tube(li,0,0,.121,.037,.037,.006,16,lt/2),h.bake("\u968F\u8EAB\u706F");let m=bi(),y=bi(),g=bi();function p({t:x=0,stride:v=0,speed:_=0,run:w=0,ride:M=!1,pedal:b=0,sit:S=!1,first:A=!1,flash:E=!1,still:T=!1,selfie:P=!1,tilt:F=0,lookDown:C=0}={}){let k=M||S?0:_,V=Mt(v)*k,N=k*.034*Math.abs(Mt(v)),O=T?0:Mt(x*2.6)*.005,B=M?1.012:S?.54:.897+N;s.position.set(0,B+O,M?-.302:0),s.rotation.set(M?.45:S?.04:.065*k+w*.1,M?0:P?.15:-V*.143,M?F:-V*.026,"YXZ"),r.rotation.set(-s.rotation.x+C+(T?0:Mt(x*1.88)*.016),-s.rotation.y*.8+.035*Mt(x*1.25),.024*Mt(x*1.3)),P&&(r.rotation.y=-.035,r.rotation.z=.04),a.scale.y=T||P?1:Math.min(1,Math.abs((x+.19)%3.8-1.9)*16+.04),r.visible=!A,s.visible=!A,d.visible=E&&!M,f&&(f.visible=!S,f.position.z=M?-.13:0);for(let z=0;z<2;z++){let W=ot[z],$=u[z],oe=l[z],Y=Mt(v)*W*(.246+w*.153)*k,J=Math.max(0,-Ot(v)*W)*(.12+w*.125)*k;m.set(W*.091*Ot(s.rotation.y),0,-W*.091*Mt(s.rotation.y)).add(s.position),M?y.set(W*.159,.383+W*.148*Mt(b),-.125+W*.148*Ot(b)):y.set(W*(S?.147:.126),.085+J,S?.41:Y-.037),n1($,m,y,g.set(.046*W,0,1),.412,.414),$.palm.rotation.set(M?.12*Mt(b)*W:J*1.7,W*.093,0),m.set(.209*W,.445,0).applyQuaternion(s.quaternion).add(s.position);let X=E&&W===-1&&!M,he=P&&W===-1;he?y.set(-.317-.024*Mt(x*3),1.521,.194):M?y.set(W*.238,1.139,.243):X?(y.set(-.222,1.289,.344),d.position.copy(y),d.position.z+=.102,d.position.y-=.023,d.rotation.x=C):S?y.set(W*.153,.593,.327):y.set(W*(.27+w*.009),B-.104+k*(.026+.106*w)+Math.abs(Y)*.25,.046-Y*.92+w*.164),n1(oe,m,y,g.set(W*.4,-.76,-1),.294,.266),oe.palm.rotation.set(M?-1.23:X?-.96:S?-1.4:Y*1.79-.2-w*.83,0,M?-W*1.27:X?-W*.7:-W*.127),oe.finger.rotation.z=(M||X?-1.38:-.25)*W,he&&(oe.palm.rotation.set(0,-1.32,lt+.18*Mt(x*3),"YXZ"),oe.finger.rotation.z=0)}}return p({still:!0}),{root:n,pose:p,dispose:()=>Qs(n)}}var lr=i=>document.getElementById(i),Pd=Math.PI,Cd=i=>"#"+i.toString(16).padStart(6,"0");function Id(i,e){let[,,t,n,s]=wt[i][e],r={coat:"M26 9 17 12 6 23l8 10 5-4-1 24h28l-1-24 5 4 8-10-11-11-9-3q-6 8-12 0Z",pants:"M18 9h28l6 44H36l-4-28-4 28H12Z",shoes:"M12 16h13l9 12 18 6q6 2 5 12H8l1-20Z",pack:"M24 13q0-10 8-10t8 10M12 24q0-13 11-13h18q11 0 11 13v24q0 6-6 6H18q-6 0-6-6Z",hat:s==="knit"?"M11 43Q10 13 32 13T53 43v6H11Z":"M10 37q0-23 20-23t21 22l8 6H11Z",glass:"M4 26h23q0 17-11 17T4 26m33 0h23q0 17-11 17T37 26M27 28q5-4 10 0",hair:"M12 42Q2 12 30 9q28-1 22 32L40 26l-8 8-1-9-10 8-1-4Z",skin:"M13 32a19 21 0 1 0 38 0 19 21 0 1 0-38 0Z"},a={coat:s==="suit"?"M24 10l8 25 8-25-8 5Z":s==="hood"?"M22 40h20l-4-6H26ZM26 11v12m12-12v12":"M7 22l7 10 5-5-3-13ZM57 22l-7 10-5-5 3-13ZM32 14v38m-13-3h26",pants:"M18 15h28M20 20l-4 29m27-29 4 29",shoes:"M9 41h47v5H9Zm18-19-6 6m11-1-6 6",pack:"M18 34h28v13H18ZM26 22h12v4H26Z",glass:"M10 29h9m24 0h9",hat:"M11 36h40l7 6H11Z",hair:"M19 23q2-6 9-7",skin:"M23 37q9 7 18 0"};return'<svg aria-hidden="true" class="swatch" viewBox="0 0 64 64" stroke="#1c344455" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">'+(s==="off"?'<circle cx="32" cy="32" r="18" fill="none"/><path d="M18 46l28-28"/>':'<path fill="'+Cd(t)+'" d="'+r[i]+'"/><path fill="'+Cd(n)+'" stroke="'+Cd(n)+'" stroke-width="2" d="'+a[i]+'"/>')+"</svg>"}var f3;function h3(i,e,t){let n=f3??=new Xa({alpha:!0,antialias:!0,powerPreference:"low-power"}),s=n.domElement,r=new ys,a=new $t(31,1,.02,20),o=new Qi(16773851,2.15),c=new Qi(16768689,2.4);o.position.set(-2,4,3),c.position.set(2,2,-2),r.add(o,c,new Rr(16121855,16769739,1.87));let l=ss(r,0,.001,0,1.17,.97,.49);i.append(s),s.setAttribute("aria-label","\u4E09\u7EF4\u8BD5\u8863\u955C\uFF0C\u5DE6\u53F3\u62D6\u52A8\u65CB\u8F6C");let u,f=-.25,d=0,h=null,m="",y=[[2.02,.9],[1.16,1.27],[.58,1.535],[.77,.32]];function g(){let v=i.clientWidth,_=i.clientHeight;if(!v||!_||!u)return;m!==v+"x"+_&&(m=v+"x"+_,n.setPixelRatio(Math.max(1.45,Math.min(devicePixelRatio,2))),n.setSize(v,_,!1),a.aspect=v/_,a.updateProjectionMatrix()),u.root.rotation.y=f;let[w,M]=y[d],b=Math.max(w,(d===2?.53:d===0?.82:.81)/a.aspect)/.547;a.position.set(0,M+b*.094,b),a.lookAt(0,M,0),l.visible=d===0||d===3,n.render(r,a)}function p(){u?.dispose(),u=uf(r,e,{stand:!0,records:t}),g()}s.onpointerdown=v=>{h={id:v.pointerId,x:v.clientX},s.setPointerCapture(v.pointerId)},s.onpointermove=v=>{h?.id===v.pointerId&&(f+=.016*(v.clientX-h.x),h.x=v.clientX,g())},s.onpointercancel=s.onpointerup=()=>h=null,s.onwheel=v=>{v.preventDefault(),d=Math.min(2,Math.max(0,d-Math.sign(v.deltaY))),g()};let x=new ResizeObserver(g);return x.observe(i),p(),{rebuild:p,turn:v=>{f+=v,g()},show(v){d=["skin","hair","glass","hat"].includes(v)?2:v==="shoes"?3:v==="pack"?1:0,f=v==="pack"?Pd+.43:v==="shoes"?-1:-.25,g()},dispose(){x.disconnect(),Qs(r),s.remove(),s.onwheel=s.onpointerdown=s.onpointermove=s.onpointerup=s.onpointercancel=null}}}function i1({gear:i,wallet:e,panel:t,html:n,button:s,close:r,onEnd:a,toast:o,persist:c,status:l,updateHero:u,tailor:f,chime:d,earn:h},m=!1,y="coat"){let g={...m&&i.fitting||i.look},p=y;t("closet",m?"\u65E5\u65B0\u697C 1F\u3000/\u3000\u6674\u65E5\u8863\u820D":"\u968F\u8EAB\u8863\u6A71\u3000/\u3000\u81EA\u7531\u642D\u914D",m?"\u8BD5\u8863\u95F4":"\u4ECA\u5929\u7A7F\u4EC0\u4E48\uFF1F","","fitting");let x=n('<div class="fittingLayout"><div class="mirror"><div id="portrait"></div><div id="turnLook"></div></div><div class="clothes"><div id="rail"></div><div id="rack"></div><div id="looks"></div><span id="fitNote" role="status"></span><div id="pay"></div></div></div>');n('<b class="lookWallet"><i class="sunCoin">\u2726</i> '+e.coins+" \u6674\u65E5\u5E01</b>");let v=h3(lr("portrait"),g,i.records);a(()=>v.dispose());for(let[w,M]of[["\u21B6",()=>v.turn(-Pd/3)],["\u5168\u8EAB",()=>v.show("coat")],["\u7EC6\u770B",()=>v.show("hair")],["\u80CC\u9762",()=>v.show("pack")],["\u21B7",()=>v.turn(Pd/3)]]){let b=s(w,M,!1,lr("turnLook"));(w==="\u21B6"||w==="\u21B7")&&(b.title=w==="\u21B6"?"\u5411\u5DE6\u8F6C":"\u5411\u53F3\u8F6C")}for(let w of $s){let M=s(ng[w],()=>{p=w,v.show(w),_()},!1,lr("rail"));M.dataset.part=w}function _(w=""){let{basket:M,cost:b}=er(i,g),S=b>e.coins;for(let C of lr("rail").children)C.setAttribute("aria-pressed",C.dataset.part===p),C.classList.toggle("hasNew",M.includes(C.dataset.part));let A=lr("rack");if(A.replaceChildren(),wt[p].forEach(([C,k],V)=>{let N=tf(i,p,V);if(!N&&!m)return;let O=s(Id(p,V)+"<span>"+C+"<small>"+(i.look[p]===V?"\u5DF2\u7A7F\u6234":N?"\u5DF2\u62E5\u6709":k+" \u5E01")+"</small></span>",()=>{g[p]=V,v.rebuild(),_()},!1,A);O.dataset.item=V,O.setAttribute("aria-pressed",V===g[p])}),!m){let C=s("<b>\uFF0B</b><span>\u53BB\u65E5\u65B0\u697C<small>\u8D2D\u4E70\u65B0\u6B3E</small></span>",f,!1,A);C.className="visitTailor"}let E=lr("looks");E.replaceChildren();for(let[C,k]of i.presets.entries()){let V=s((k?"\u5957\u88C5 ":"\uFF0B \u5B58\u4E3A ")+(C+1),()=>{if(k){Object.assign(g,k),v.show("coat"),v.rebuild(),_("\u5DF2\u8BD5\u7A7F\u5957\u88C5 "+(C+1)+"\uFF0C\u786E\u8BA4\u540E\u751F\u6548\u3002");return}if(b)return _("\u8FD9\u5957\u91CC\u6709\u65B0\u8863\u670D\uFF0C\u4E70\u4E0B\u540E\u5C31\u80FD\u4FDD\u5B58\u4E86\u3002");i.presets[C]={...g},_(c()?"\u5DF2\u5C06\u5F53\u524D\u642D\u914D\u5B58\u5230\u7B2C "+(C+1)+" \u683C\u3002":"\u672C\u6B21\u6F2B\u6E38\u53EF\u7528\uFF0C\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u5B58\u50A8\u3002")},!1,E);if(V.dataset.preset=C,k){V.className="hasLook";let N=document.createElement("button");N.textContent="\xD7",N.title="\u79FB\u9664\u5957\u88C5 "+(C+1),N.setAttribute("aria-label",N.title),N.className="removePreset",N.onclick=()=>{i.presets[C]=null,c(),_("\u5DF2\u817E\u51FA\u7B2C "+(C+1)+" \u683C\uFF0C\u8863\u670D\u90FD\u8FD8\u5728\u3002")},E.append(N)}}let T=lr("fitNote");T.textContent=w||(b?M.map(C=>wt[C][g[C]][0]).join("\u3001")+(S?"\u3000\u8FD8\u5DEE "+(b-e.coins)+" \u5E01":"\u3000\u5171 "+b+" \u5E01"):"\u62D6\u52A8\u4EBA\u7269\u8F6C\u4E00\u5708\uFF0C\u9009\u597D\u540E\u7A7F\u4E0A\u3002"),T.classList.toggle("due",S);let P=lr("pay");P.replaceChildren(),s("\u91CD\u7F6E\u8BD5\u7A7F",()=>{m&&i.fitting&&(delete i.fitting,c()),Object.assign(g,i.look),v.rebuild(),_()},!1,P),S&&s("\u7559\u597D\u642D\u914D\uFF0C\u53BB\u8D5A\u5E01",()=>{i.fitting={...g},c(),h()},!0,P);let F=s(b?"\u4E70\u4E0B\u5E76\u7A7F\u4E0A \xB7 "+b+" \u5E01":"\u7A7F\u4E0A\u8FD9\u5957",()=>{if(!x.isConnected||!sg(i,e,g,m))return;m&&delete i.fitting;let C=c();u(),l(),r(),d(),o(C?(b?"\u5DF2\u4ED8\u6B3E "+b+" \u5E01\u3002":"\u5DF2\u6362\u88C5\u3002")+(matchMedia("(pointer:coarse)").matches?"\u70B9\u53F3\u4E0B\u89D2\u4EBA\u50CF\u67E5\u770B\u65B0\u9020\u578B\u3002":"\u6309 V \u770B\u770B\u65B0\u9020\u578B\uFF01"):"\u642D\u914D\u4EC5\u5728\u672C\u6B21\u6F2B\u6E38\u4E2D\u751F\u6548\u3002")},!0,P);F.id="purchase",F.disabled=S}v.show(p),_()}var Jr=i=>document.getElementById(i),{PI:ur,cos:d3,sin:p3,hypot:Ld,atan2:m3}=Math,hf={bag:'<path d="M9 5V4a3 3 0 0 1 6 0v1M6 22a2 2 0 0 1-2-2V11a8 7 0 0 1 16 0v9a2 2 0 0 1-2 2ZM8 22v-7h8v7M7 10h10m-3 0v2"/>',wheel:'<circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="10"/><path d="M12 2v6m0 8v6M2 12h6m8 0h6M5 5l4 4m6 6 4 4M5 19l4-4m6-6 4-4"/>',perspective:'<path d="M2 8V3h5m10 0h5v5M2 16v5h5m10 0h5v-5M6 19a6 6 0 0 1 12 0"/><circle cx="12" cy="9" r="3.5"/>',ride:'<circle cx="5" cy="16.5" r="4"/><circle cx="19" cy="16.5" r="4"/><path d="m5 16.5 4-8 3 8H5Zm7 0 4-8 3 8m-10-8h7l-1-4h3M7 6h4"/>',dorm:'<path d="M2 21h20M4 21V3h16v18m-11 0v-6h6v6M8 7h2m4 0h2m-8 4h2m4 0h2"/>',tailor:'<path d="m2 7 6-4a4 4 0 0 0 8 0l6 4-2 5-3-2v11H7V10l-3 2Z"/>',play:'<path d="M8 5h8q4 0 5 7l1 6q-1 5-7-2H9q-6 7-7 2l1-6q1-7 5-7ZM8 9v5m-2.5-2.5h5M15 12h.1M18 10h.1"/>',pc:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4H7h10m-13-8h16"/>',bed:'<path d="M2 21V4m0 11h20v6M2 17h20M10 14V8h9a3 3 0 0 1 3 3v4"/><circle cx="6" cy="11" r="2"/>',exit:'<path d="M12 3H4v18h8M9 12h13m-5-5 5 5-5 5"/>',switch:'<path d="M9 17a7 7 0 1 1 6 0v2H9ZM10 22h4"/>'};for(let i of["fit","tops","accessories","closet"])hf[i]=hf.tailor;var oo=i=>'<svg viewBox="0 0 64 64" stroke="#213846" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" fill="#ffe0a1" aria-hidden="true">'+i+"</svg>",co={map:oo('<path fill="#efcf91" d="m7 16 17-8 17 7 16-7v41l-16 7-17-7-17 7Z"/><path fill="#9fcc9e" d="m24 8 17 7v41l-17-7Z"/><path fill="none" stroke="#fffcdd" stroke-width="4" d="m10 41 16-10 12 6 16-10"/><path fill="#e6704e" d="M35 19a10 10 0 1 1 20 0q0 7-10 18-10-11-10-18"/><circle cx="45" cy="19" r="4" fill="#ffeccd"/>'),camera:oo('<rect x="11" y="15" width="12" height="6" rx="2"/><rect x="5" y="19" width="54" height="33" rx="6" fill="#e49249"/><path d="M6 29h52v16H6Z" fill="#495969"/><path d="m25 19 4-8h11l5 8Z" fill="#fff1d3"/><circle cx="34" cy="36" r="13" fill="#fde9ba"/><circle cx="34" cy="36" r="8.5" fill="#305365"/><circle cx="32" cy="33" r="3" fill="#c4f9fa"/><path d="M12 25h6" stroke="white"/>'),dorm:oo('<g transform="rotate(38 32 32)"><path d="M27 23h10v34H26V51h-6v-6h6v-4h-4v-5h5Z" fill="#e5b252"/><rect x="18" y="5" width="28" height="24" rx="9" fill="#ffde79"/><circle cx="32" cy="14" r="4" fill="#2f4b52"/></g><rect x="42" y="20" width="15" height="24" rx="3" fill="#e57355" transform="rotate(-16 50 32)"/>'),ride:oo('<g stroke="#e6d5b8" stroke-width="3" fill="none"><circle cx="15" cy="43" r="12"/><circle cx="49" cy="43" r="12"/></g><path fill="none" stroke="#ffc658" stroke-width="4" d="m15 43 11-21 6 21H15m17 0 11-23 6 23M27 27h15m-1-12h7"/><path stroke="#a6cec7" stroke-width="5" d="M20 20h10"/><path fill="#a2e2d7" d="m44 19 15-3-1 11-12 2Z"/>'),play:oo('<path fill="#99cabe" d="M21 14h22q11-1 13 12l5 18c2 15-10 15-21-1H24C13 59 1 59 3 44l5-18q2-13 13-12Z"/><path stroke-width="6" d="M20 24v12m-6-6h12"/><circle fill="#ed7953" cx="48" cy="27" r="4"/><circle fill="#ffdc76" cx="39" cy="34" r="4"/>'),light:oo('<g transform="rotate(39 32 32)"><rect x="23" y="18" width="18" height="40" rx="5" fill="#4b8591"/><path d="M21 28 16 15V9h32v6l-5 13Z" fill="#f7b446"/><path stroke="#fff6cc" stroke-width="5" d="M19 9h26"/><circle cx="32" cy="36" r="4" fill="#ef804e"/></g>')};function Dd(i,e){return e.bag[i.snack]?i.snack:e.bag.findIndex(t=>t>0)}function s1(i,e,t){let n=Dd(i,e);return[["map","\u5730\u56FE","\u9009\u70B9\u4F20\u9001",co.map],["camera","\u76F8\u673A","\u62CD\u4E00\u5F20\u660E\u4FE1\u7247",co.camera],["light","\u624B\u7535\u7B52",i.light?"\u5173\u95ED\u7167\u660E":"\u6253\u5F00\u7167\u660E",co.light],["snack",n>=0?An[n][0]:"\u9910\u888B",n>=0?"\u5403\u4E00\u4EFD \xB7 \u5269 "+e.bag[n]:"\u53BB\u80CC\u5305\u88C5\u70B9\u5403\u7684",ro(n<0?"parcel":An[n][2])],["dorm","\u5BDD\u5BA4\u94A5\u5319","\u56DE\u5BDD\u5BA4\u6216\u9009\u516C\u5BD3",co.dorm],["dress","\u8863\u6A71",wt.coat[i.look.coat][0],Id("coat",i.look.coat)],["ride",t?"\u4E0B\u8F66":"\u8F66\u94C3",t?"\u5728\u8EAB\u65C1\u505C\u8F66":"\u9A91\u8F66\u6216\u627E\u6700\u8FD1\u7684\u8F66",co.ride],["play","\u6D3B\u52A8\u5361","\u5C0F\u6E38\u620F\u8D5A\u6674\u65E5\u5E01",co.play]]}function r1({gear:i,wallet:e,html:t,button:n,action:s,ride:r}){let a=t('<div class="kitGrid"></div>');for(let[o,c,l,u]of s1(i,e,r)){let f=n(u+"<span>"+c+"</span>",()=>s(o),!1,a);f.title=l,f.dataset.tool=o}cs(e)>0&&t('<small class="hint">\u5728\u9910\u70B9\u53F3\u8FB9\u70B9\u661F\u6807\uFF0C\u5C31\u80FD\u4ECE\u9053\u5177\u8F6E\u76D8\u76F4\u63A5\u5403\u5B83\u3002</small>')}var ff=(i,e)=>(250+i*Math.cos(e)).toFixed(2)+" "+(250+i*Math.sin(e)).toFixed(2);function g3(i){let e=-ur/2+i*ur/4,t=e-ur/8+.012,n=e+ur/8-.012;return"M"+ff(237,t)+"A237 237 0 0 1 "+ff(237,n)+"L"+ff(112,n-.015)+"A112 112 0 0 0 "+ff(112,t+.015)+"Z"}function a1({gear:i,wallet:e,game:t,open:n,close:s,action:r,canOpen:a}){let o=Jr("radial"),c=Jr("dial"),l=-1,u=!1,f,d=!1,h=null,m=0,y=0;function g(b){if(b!==l){l=b;for(let S of c.querySelectorAll("[data-slot]"))S.classList.toggle("selected",+S.dataset.slot===b);Jr("toolName").textContent=b<0?"\u968F\u8EAB\u80CC\u5305":f[b][1],Jr("toolVerb").textContent=b<0?"\u70B9\u4E2D\u5FC3\u6253\u5F00":f[b][2],Jr("toolTop").textContent=b<0?"\u2726  "+e.coins+" \u5E01":"0"+(b+1)+"   /   08"}}function p(b=!1){if(u||!a())return;n(),f=s1(i,e,t.riding),d=b,u=!0,m=y=0,h=null;let S='<svg id="dialRim" viewBox="0 0 500 500" aria-hidden="true"><circle cx="250" cy="250" r="244" stroke-dasharray="1 6.98" stroke-width="5"/><circle cx="250" cy="250" r="108" stroke-width="1.5"/>',A="";f.forEach(([E,T,P,F],C)=>{let k=C*ur/4-ur/2;S+='<path data-slot="'+C+'" d="'+g3(C)+'"/>',A+='<button class="toolSlot" data-slot="'+C+'" data-tool="'+E+'" aria-label="'+T+"\uFF0C"+P+'" style="left:'+(50+34.6*d3(k))+"%;top:"+(50+34.6*p3(k))+'%">'+F+"<b>"+T+"</b><i>"+(C+1)+"</i></button>"}),c.innerHTML=S+"</svg>"+A+'<button id="toolCore"><span id="toolTop"></span><b id="toolName"></b><span id="toolVerb"></span></button>';for(let E of c.querySelectorAll("button"))E.onclick=()=>v(E.dataset.tool||"bag");o.hidden=!1,l=-2,g(-1)}function x(){u&&(u=!1,o.hidden=!0,d=!1,h=null,s())}function v(b){u&&(x(),b&&r(b))}function _(b){let S=c.getBoundingClientRect(),A=S.width*.5;if(document.pointerLockElement){m+=b.movementX,y+=b.movementY;let T=Math.max(1,Ld(m,y)/A);m/=T,y/=T}else m=b.clientX-S.left-A,y=b.clientY-S.top-A;let E=Ld(m,y)/A;return g(E<.42||E>1.05&&!d&&!h?-1:(Math.round((m3(y,m)+ur/2)/(ur/4))+8)%8),E}let w=Jr("quickGear");function M(b){a()&&(b.preventDefault(),p(),h={id:b.pointerId,sx:b.clientX,sy:b.clientY,trigger:!0,moved:!1})}return w.onpointerdown=M,w.onclick=b=>{b.detail===0&&p()},o.onpointerdown=b=>{if(!(!u||b.target.closest("#wheelClose"))&&(b.preventDefault(),h={id:b.pointerId,sx:b.clientX,sy:b.clientY},_(b)>1.03)){x();return}},document.addEventListener("pointermove",b=>{u&&(h&&(h.id!==b.pointerId||(Ld(b.clientX-h.sx,b.clientY-h.sy)>9&&(h.moved=!0),h.trigger&&!h.moved))||(b.pointerType!=="touch"||h)&&_(b))}),document.addEventListener("pointerup",b=>{if(!u||h?.id!==b.pointerId)return;let{trigger:S,moved:A}=h;if(h=null,S&&!A)return;let E=_(b);l>=0?v(f[l][0]):E<.42&&!A?v("bag"):x()}),document.addEventListener("pointercancel",()=>{u&&x()}),o.onwheel=b=>{b.preventDefault(),g((l+(b.deltaY>0?1:7))%8)},Jr("wheelClose").onclick=x,window.addEventListener("blur",x),document.addEventListener("keyup",b=>{!u||b.code!=="Tab"||!d||(d=!1,b.preventDefault(),l>=0&&v(f[l][0]))}),document.addEventListener("keydown",b=>{let S=b.code;if(!(b.altKey||b.ctrlKey||b.metaKey)){if(!u){S==="Tab"&&a()&&(b.stopImmediatePropagation(),b.preventDefault(),b.repeat||p(!0));return}b.preventDefault(),b.stopImmediatePropagation(),!b.repeat&&(S==="Tab"||S==="Escape"?x():S==="KeyB"?v("bag"):["Space","Enter","KeyE"].includes(S)?v(l<0?"bag":f[l][0]):/^Digit[1-8]$/.test(S)?v(f[Number(S.slice(-1))-1][0]):S.startsWith("Arrow")&&g((l+(["ArrowLeft","ArrowUp"].includes(S)?7:1))%8))}},!0),{show:p,hide:x,press:M}}var{sin:ks,cos:Gi,PI:Zr,hypot:Uc,atan2:Fd,min:b3,max:Nd}=Math,lo=i=>document.getElementById(i),df=(i,e)=>b3(e,Nd(-e,i));function x3(i,e,t,n,s,r=!1){if(i.level||i.room)return;let a=i.vehicles??=Mg(i),o=n&&(r||i.collision.clear(e.x,e.y,n.x,n.y)),c=o?n:null,l=o?Uc(n.x-e.x,n.y-e.y)-.6:1/0,u=Gi(e.yaw),f=ks(e.yaw);for(let d of a){if(d.i>=t||d.source===s)continue;let h=d.x-e.x,m=d.y-e.y;if(!r&&(Math.abs(h)>11||Math.abs(m)>11))continue;let y=Uc(h,m),g=(h*u+m*f)/Nd(.01,y);if(!r&&(y>10||g<.14&&y>1.5))continue;let p=r?y:y+Nd(0,1-g)*2.15;p>=l||!r&&!i.collision.clear(e.x,e.y,d.x,d.y)||(l=p,c=d)}return c}function pf(i,e){for(let t of[2.3,1.8,2.9,1.32,3.3])for(let n=0;n<20;n++){let s=n*Zr*.1,r=i.x+t*Gi(s),a=i.y+t*ks(s);if(e.isFree(r,a,.52)&&e.clear(r,a,i.x,i.y))return{x:r,y:a,yaw:Fd(i.y-a,i.x-r),pitch:-.31}}}function Oc(i,e,t,n){let s=Gi(n),r=ks(n);return i.isFree(e,t,.31)&&i.isFree(e+s*.67,t+r*.67,.247)&&i.isFree(e-s*.67,t-r*.67,.247)&&i.isFree(e+s*.376,t+r*.376,.308)&&i.isFree(e-s*.376,t-r*.376,.266)}function v3(i,e,t,n){let s=-1/0,r;for(let a of[0,.46,.89,1.34]){for(let o=0;o<24;o++){let c=(o%2?-1:1)*Math.ceil(o/2)*Zr/12,l=n+c,u=Gi(l),f=ks(l),[d,h]=a?i.move(e,t,a*u,a*f):[e,t];if(!Oc(i,d,h,l))continue;let[m,y]=i.move(d,h,4*u,4*f),g=(m-d)*u+(y-h)*f-.31*Math.abs(c);g>s&&(r={x:d,y:h,yaw:l},s=g)}if(r)return r}}function y3(i,e,t,n,s){let r=Fd(ks(s-n),Gi(s-n));if(Math.abs(r)<1e-7)return n;let a=Math.ceil(Math.abs(r)/.14),o=n;for(let c=1;c<=a;c++){let l=n+r*c/a;if(!Oc(i,e,t,l))break;o=l}return o}function o1(i,e,t,n,s,r){let a=Math.ceil(Uc(n,s)/.165);for(let o=0;o<a;o++){let c=e+n/a,l=t+s/a;if(!Oc(i,c,l,r))break;e=c,t=l}return[e,t]}function c1({scene:i,cam:e,game:t,gear:n,getWorld:s,getCollision:r,setCollision:a,toast:o,clearKeys:c,persist:l,chime:u}){let f,d,h=null,m=0,y=0,g=0,p=0,x=0,v=0,_=-1,w=0,M=new Cr(16773572,0,23,.32,.66,1.39);i.add(M,M.target);function b(){f?.dispose(),f=uf(i,n.look,{records:n.records})}function S(N=t.bikeLimit){return s().parking(N,t.borrowed,h?.proxy)}function A(N=!1){return x3(s(),t,t.bikeLimit,h,t.borrowed,N)}function E(){let N=s();t.borrowed&&(t.borrowed=null,t.riding=!1,h=null,d.hide(),a(N.parking(t.bikeLimit)),lo("cycling").hidden=!0,l()),g=p=0}function T(){n.third=!n.third,l(),lo("perspective").setAttribute("aria-pressed",n.third),o(n.third?"\u7B2C\u4E09\u4EBA\u79F0 \xB7 \u8D34\u8FD1\u5899\u9762\u65F6\u4F1A\u81EA\u52A8\u6536\u8FD1\u955C\u5934":"\u7B2C\u4E00\u4EBA\u79F0")}function P(N){let O=s();if(!N||O.level||O.room||t.seat||t.riding)return;if(Uc(N.x-t.x,N.y-t.y)>N.radius||!r().clear(t.x,t.y,N.x,N.y))return o("\u8D70\u8FD1\u5355\u8F66\uFF0C\u518D\u6309 E \u9A91\u884C\u3002");let B=O.parking(t.bikeLimit,N.source),z={x:t.x,y:t.y};if(B.isFree(z.x,z.y,.31)||(z=Rc(B,z.x,z.y)),!z)return o("\u8F66\u4F4D\u592A\u6324\u4E86\uFF0C\u6362\u5230\u65C1\u8FB9\u7684\u7A7A\u5730\u8BD5\u8BD5\u3002");let W=v3(B,z.x,z.y,N===h?h.proxy[3]:t.yaw);if(!W)return o("\u8F66\u628A\u8F6C\u4E0D\u5F00\uFF0C\u5F80\u7A7A\u5730\u632A\u51E0\u6B65\u518D\u8BD5\u8BD5\u3002");Object.assign(t,W),w=t.yaw,t.pitch=-.218,t.riding=!0,t.borrowed=N.source,h=null,t.bikeColor=N.color,g=p=v=0,_=-1,a(B),d??=Sg(i),d.show(N.color),lo("cycling").hidden=!1,c(),u(),o(matchMedia("(pointer:coarse)").matches?"\u5DE6\u6447\u6746\u9A91\u884C\uFF0C\u6ED1\u52A8\u8F6C\u5411\uFF0C\u70B9\u4E0B\u8F66\u505C\u8F66\u3002":"W \u9A91\u884C \xB7 A D \u8F6C\u5411 \xB7 S \u5239\u8F66 \xB7 E \u4E0B\u8F66")}function F(){if(!t.riding)return;let{x:N,y:O,yaw:B}=t,z=r(),W=Gi(B),$=ks(B),oe;if([-.76,-.39,0,.38,.76].every(Y=>z.isFree(N+W*Y,O+$*Y,.19)))for(let Y of[1,-1]){let J=N+Y*$*.9,X=O-Y*W*.9;if(z.isFree(J,X,.39)&&Uc(...z.move(N,O,J-N,X-O).map((he,ee)=>he-(ee?X:J)))<.01){oe={x:J,y:X};break}}if(oe){let Y=z.ground(N,O);h={x:N,y:O,z:Y,k:"ride",id:"loan",source:t.borrowed,color:t.bikeColor,label:"\u7EE7\u7EED\u9A91\u884C",height:1.25,radius:3.7,proxy:[N,O,Y,B]},a(S()),d.position(N,O,Y,B),Object.assign(t,oe),t.riding=!1,lo("cycling").hidden=!0,l()}else{E();let Y=r();if(!Y.isFree(N,O)){let J=Rc(Y,N,O);J&&(t.x=J.x,t.y=J.y)}}t.pitch=-.08,g=p=0,c(),o((oe?"\u8F66\u505C\u5728\u8EAB\u65C1\u3002":"\u8FD9\u91CC\u505C\u8F66\u4E0D\u592A\u65B9\u4FBF\uFF0C\u5DF2\u81EA\u52A8\u8FD8\u8F66\u3002")+"\u672C\u6B21\u9A91\u884C "+Math.round(v)+" \u7C73\u3002")}function C(N,O,B,z,W){let $=W?0:df(O,1)*(O>=0?z?10.6:7.6:2.1),oe=W||g*O<0?13:O?5.4:3.75;g+=df($-g,N*oe),p+=(df(B,1)-p)*(1-Math.exp(-N*11)),t.yaw-=p*N*(2.32-Math.abs(g)*.076)*(g<-.1?-1:1),t.yaw=w=y3(r(),t.x,t.y,w,t.yaw);let Y=Gi(t.yaw),J=ks(t.yaw);return[g*Y*N,g*J*N]}function k(N,O){if(!t.riding)return;N<Math.abs(g)*O*.15&&(g=0);let B=g<0?-1:1;m+=B*N/.328,Math.abs(g)>.12&&(y-=B*N*1.31),v+=N,x+=N,x>=1&&(n.km+=Math.floor(x),x%=1,n.km%50<N&&l());let z=Math.round(Math.abs(g)*3.6);z!==_&&(lo("kmh").textContent=z+" km/h",_=z),lo("trip").textContent=Math.floor(v)+" m"}function V({t:N,pace:O,moving:B,phase:z,ground:W,focus:$,hidden:oe,inside:Y,first:J=!1}){let{x:X,y:he,yaw:ee,pitch:ge,seat:de,riding:ie,selfie:Ee}=t,De=Gi(ee),fe=ks(ee);f||b(),ie&&(d.position(X,he,W,ee),d.spin(m,y));let Me=0,Xe=0;if(Ee){let Qe=r(),je=Math.min(2.32,Math.max(1.48,1.05/e.aspect));for(let We=1;We<=18;We++){let K=je*We/18;if(!Qe.clear(X,he,X-De*K,he-fe*K))break;Me=K}Me=Math.max(.43,Me-.062),Xe=e.aspect<.76?-.046:Math.min(.218,e.aspect*.15)*Me,Qe.clear(X,he,X-De*Me+fe*Xe,he-fe*Me-De*Xe)||(Xe=0);let Ye=W+1.58+Math.min(.08,Me*.055);e.position.set(X-De*Me+fe*Xe,Ye,-he+fe*Me+De*Xe),e.rotation.set(-.195*Math.min(1,Me)+df(ge,.42)*.235,ee-Zr/2,0,"YXZ"),e.updateProjectionMatrix()}else if(n.third&&!$&&!oe&&!J){let Qe=Y?2.02:ie?3.72:3.16,je=r(),Ye=Qe*Math.max(.43,Gi(ge));for(let We=1;We<=22;We++){let K=Ye*We/22,Pt=X-De*K,ft=he-fe*K;if(!je.clear(X,he,Pt,ft)||!je.isFree(Pt,ft,.143)&&!de)break;Me=K}Me<.76&&(Me=0)}let ut=Me>0;if(!Ee&&ut){let Qe=Math.max(-.86,Math.min(.27,ge-.18)),je=W+(de?.95:ie?1.32:1.12);if(!de&&!Y){let Ye=Math.min(e.aspect*.091,.153)*Me*(ie?.64:1),We=r();We.clear(X,he,X-De*Me+fe*Ye,he-fe*Me-De*Ye)&&We.isFree(X-De*Me+fe*Ye,he-fe*Me-De*Ye,.23)&&(Xe=Ye)}e.position.set(X-Me*De+fe*Xe,Math.max(W+.29,Math.min(Y?W+2.77:W+4.75,je-Me*Math.tan(Qe))),-he+Me*fe+De*Xe),e.rotation.set(Fd(je-e.position.y,Me),ee-Zr/2,0,"YXZ"),e.updateProjectionMatrix()}else ie&&(e.position.set(X-.13*De,W+1.609,-he+.13*fe),e.rotation.set(ge-.12,ee-Zr/2,0,"YXZ"),e.updateProjectionMatrix());let ze=n.light&&!oe&&!Ee,Ue=!oe&&(ut||ie||ze||ge<-.46)&&(!de||ut);f.root.visible=!!Ue,Ue&&(f.root.position.set(X,W,-he),f.root.rotation.y=Zr/2+ee+(Ee?Zr+.117:0),f.pose({t:N,stride:z*.5,speed:B,run:Math.min(1,Math.max(0,(O-2.7)/3.3)),ride:ie,pedal:y,first:!ut,sit:!!de,flash:ze,selfie:Ee,lookDown:Ee?-.05:-ge*.43,tilt:-p*.056})),M.intensity=ze?(Y?9:30)*Math.max(.27,1+Math.min(0,ge)*.68):0,ze&&(M.position.set(X+De*.3,W+1.32,-he-fe*.3),M.target.position.set(X+De*Gi(ge)*5,W+1.31+ks(ge-.09)*5,-he-fe*Gi(ge)*5)),t.third!==ut&&document.body.classList.toggle("chase",ut),t.third=ut,e.updateMatrixWorld()}return{mount:P,dismount:F,fresh:E,nearby:A,roll:k,drive:C,render:V,updateHero:b,toggleView:T,collision:S,brake(){g=p=0}}}var uo=i=>document.getElementById(i),Bc=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y);function l1(i){let{gear:e,game:t,wallet:n,panel:s,html:r,button:a,close:o,toast:c,onEnd:l,getWorld:u,getCollision:f,change:d,stand:h,clearKeys:m,warp:y,player:g,life:p,persist:x,status:v,chime:_,toggleTime:w,camera:M,map:b,ico:S}=i;function A(J="coat"){i1({...i,updateHero:g.updateHero,tailor:E,chime:_,earn:z},u().room==="tailor",J)}function E(){return u().room==="tailor"?A():d("qianwei","tailor42",()=>u().entry,"\u65E5\u65B0\u697C \xB7 \u6674\u65E5\u8863\u820D")}function T(J){let X=u();return d(X.id,J,()=>u().entry,"\u6211\u7684\u5BDD\u5BA4 \xB7 416")}function P(){let J=u();if(J.roomDoor)return d(J.id,null,()=>J.roomDoor.exit,J.room==="tailor"?"\u65E5\u65B0\u697C \xB7 \u5317\u95E8":J.roomDoor.title+"\u697C\u524D")}function F(){let J=u(),X=J.id==="chaoyang",ee=(J.outdoor||J).entries.filter(ie=>ie.k==="dorm"),ge=J.roomDoor||t,de=ee.find(ie=>ie.id===e.home?.[J.id])||ee.reduce((ie,Ee)=>Bc(ie,ge)<Bc(Ee,ge)?ie:Ee);s("dorms",(X?"\u671D\u9633\u6821\u533A":"\u524D\u536B\u5357\u533A")+"\u3000/\u3000"+ee.length+" \u680B\u5B66\u751F\u516C\u5BD3","\u5BDD\u5BA4\u94A5\u5319","\u9760\u8FD1\u4EFB\u610F\u4E00\u680B\u5B66\u751F\u516C\u5BD3\u6309 E\uFF0C\u5C31\u80FD\u76F4\u63A5\u8FDB\u5165\u56DB\u4EBA\u5BDD\u3002\u9009\u4E0B\u65B9\u697C\u540D\u53EF\u4EE5\u5148\u5230\u697C\u524D\u3002","life"),a((J.room==="dorm"?"\u56DE\u5230\u5BDD\u5BA4\u95E8\u53E3":"\u76F4\u63A5\u56DE\u5BDD\u5BA4")+" \xB7 "+de.title,()=>T(de.id),!0).id="backDorm";for(let ie of X?[""]:["\u5357\u82D1","\u5317\u82D1","\u6587\u82D1"]){let Ee=ee.filter(fe=>fe.title.startsWith(ie));Ee.sort((fe,Me)=>"\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D".indexOf(fe.title[ie.length])-"\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D".indexOf(Me.title[ie.length])),ie&&r('<div class="ledger"><b>'+ie+"</b><small>"+Ee.length+" \u680B</small></div>");let De=r('<div class="residenceGrid"></div>');for(let fe of Ee){let Me=a(fe.title,()=>d(J.id,null,()=>fe.landing,fe.title+" \xB7 \u697C\u524D"),!1,De);Me.dataset.door=fe.id}}r('<small class="hint">\u6E38\u620F\u5BDD\u5BA4\u91C7\u7528\u540C\u4E00\u5957\u56DB\u4EBA\u95F4\u5E03\u5C40\u3002\u671D\u9633\u6821\u533A\u539F\u6709\u7684\u697C\u5C42\u4ECD\u53EF\u6309 F \u6D4F\u89C8\u3002</small>')}function C(){let J=u();if(s("interior",J.roomTitle+"\u3000/\u3000\u5BA4\u5185\u5BFC\u89C8",J.room==="dorm"?"\u56DE\u5BDD\u5566":"\u6674\u65E5\u8863\u820D"),t.bed)a("\u4E0B\u5E8A",()=>{o(),V()},!0);else for(let X of J.roomPoints)X.k!=="exit"&&a(X.label,()=>{o(),W(X)},["pc","fit"].includes(X.k));a("\u56DE\u5230\u697C\u5916",P),a("\u6253\u5F00\u6821\u56ED\u5730\u56FE",()=>b(!0))}function k(){if(t.bed)return;h();let{x:J,y:X,yaw:he,pitch:ee}=t;t.bed={x:J,y:X,yaw:he,pitch:ee},y({x:-1.694,y:-1.754,yaw:1.134,pitch:-.479}),uo("seatbar").hidden=!1,c("\u7EC8\u4E8E\u5230\u4E0A\u94FA\u4E86\u3002\u6309 T \u4F11\u606F\u5230\u4E0B\u4E2A\u65F6\u6BB5\uFF0CE \u4E0B\u5E8A\u3002")}function V(){if(!t.bed)return;let J=t.bed;t.bed=null,y(J),m(),uo("seatbar").hidden=!0}function N(J){bd({...i,activitiesMenu:z,resumeFitting:O,refresh:()=>{v(),g.updateHero()}},J)}async function O(){u().room!=="tailor"&&await E(),u().room==="tailor"&&A()}async function B(J){let X=u();if(J==="lan"){if(X.room!=="dorm"){let he=X.entries.filter(ge=>ge.k==="dorm"),ee=he.find(ge=>ge.id===e.home[X.id])||he.find(ge=>ge.building===22)||he[0];await T(ee.id)}u().room==="dorm"&&(V(),y({x:-.12,y:-1.42,yaw:Math.PI,pitch:-.338}),N("lan"))}else{let he=Ls.find(ee=>ee.id===J);if(!he)return;await d("qianwei",null,()=>he.landing,he.label),u().id==="qianwei"&&!u().room&&Bc(he,t)<he.radius&&N(J)}}function z(){s("activities","\u6674\u65E5\u624B\u8BB0\u3000/\u3000"+n.coins+" \u6674\u65E5\u5E01","\u793E\u56E2\u6D3B\u52A8","\u9009\u4E00\u9879\u6D3B\u52A8\u76F4\u63A5\u8FC7\u53BB\u3002\u6BCF\u5C40\u90FD\u80FD\u518D\u73A9\uFF0C\u8D5A\u5230\u7684\u6674\u65E5\u5E01\u53EF\u4EE5\u62FF\u53BB\u4E70\u8863\u670D\u6216\u9910\u70B9\u3002","life");let J=r('<div class="activityList"></div>');for(let[ee,ge]of Object.entries(tr)){let de=e.records[ee],ie=de.wins?" \xB7 \u6700\u597D "+de.best+ge.unit:" \xB7 \u9996\u80DC\u9001\u5FBD\u7AE0",Ee=a(S(ee==="wave"?"camera":ee==="lan"?"pc":"play")+"<div>"+ge.title+"<small>"+ge.where+ie+'</small></div><strong class="gameReward">+'+ge.pay+" \u5E01</strong>",()=>B(ee),!1,J);Ee.dataset.game=ee}let X=Object.values(e.records).reduce((ee,ge)=>ee+ge.wins,0);r('<div class="ledger"><b>\u5DF2\u5B8C\u6210 '+X+" \u5C40</b><small>\u7D2F\u8BA1\u9A91\u884C "+e.km+" \u7C73</small></div>");let he=Object.values(e.records).filter(ee=>ee.wins).length;if(he&&a("\u770B\u80CC\u5305\u4E0A\u7684\u793E\u56E2\u5FBD\u7AE0\u3000"+he+" / 3",()=>A("pack")),e.fitting){let ee=er(e,e.fitting).cost;a("\u56DE\u6674\u65E5\u8863\u820D\u7EE7\u7EED\u8BD5\u7A7F\u3000"+(ee>n.coins?"\u8FD8\u5DEE "+(ee-n.coins)+" \u5E01":"\u5DF2\u6512\u591F "+ee+" \u5E01"),O,!0).id="resumeFitting"}else a("\u53BB\u6674\u65E5\u8863\u820D",E,!0);a("\u56DE\u5230\u80CC\u5305",()=>p.bag())}function W(J){switch(J.k){case"ride":return g.mount(J);case"dorm":return T(J.id);case"tailor":return E();case"play":return N(J.id);case"pc":return N("lan");case"exit":return P();case"bed":return k();case"switch":{let X=J.label==="\u5F00\u53F0\u706F";u().root.userData.lamp(X),J.label=X?"\u5173\u53F0\u706F":"\u5F00\u53F0\u706F",c(X?"\u53F0\u706F\u4EAE\u4E86\uFF0C\u4ECA\u5929\u5148\u7FFB\u4E00\u9875\u3002":"\u706F\u5173\u597D\u4E86\uFF0C\u522B\u5FD8\u4E86\u5B9A\u95F9\u949F\u3002");return}case"tops":case"closet":case"fit":return A();case"accessories":return A("pack")}}function $(){let J=u();if(t.riding){o(),g.dismount();return}if(J.level||J.room){s("ride","\u6821\u56ED\u9A91\u884C","\u5230\u697C\u5916\u627E\u8F66","\u5355\u8F66\u505C\u5728\u697C\u5916\uFF0C\u51FA\u53BB\u5C31\u53EF\u4EE5\u627E\u79BB\u4F60\u6700\u8FD1\u7684\u8F66\u3002"),a("\u51FA\u697C\u627E\u8F66",async()=>{J.room?await P():await i.visitDoor(i.nearestBlock()),!u().room&&!u().level&&$()},!0);return}let X=g.nearby(!0);if(!X){o(),c("\u9644\u8FD1\u6CA1\u6709\u53EF\u7528\u7684\u5355\u8F66\uFF0C\u53EF\u4EE5\u5728\u8BBE\u7F6E\u4E2D\u6253\u5F00\u505C\u8F66\u70B9\u3002");return}if(Bc(X,t)<X.radius&&f().clear(t.x,t.y,X.x,X.y)&&!t.seat){o(),g.mount(X);return}let ee=pf(X,f());s("ride","\u5171\u4EAB\u5355\u8F66\u3000/\u3000\u7D2F\u8BA1 "+e.km+" \u7C73","\u9644\u8FD1\u6709\u8F66","\u6700\u8FD1\u7684\u4E00\u8F86\u7EA6 "+Math.round(Bc(X,t))+" \u7C73\u3002\u8D70\u5230\u8F66\u8FB9\u6309 E \u9A91\u8F66\uFF0C\u6309\u4F4F W \u52A0\u901F\uFF0CA D \u8F6C\u5411\uFF0C\u7A7A\u683C\u5239\u8F66\u3002"),ee?a("\u53BB\u5355\u8F66\u65C1\u8FB9",()=>d(J.id,null,()=>ee,"\u5171\u4EAB\u5355\u8F66"),!0).id="locateBike":r("<p>\u8FD9\u4E00\u6392\u6709\u70B9\u6324\uFF0C\u53EF\u4EE5\u4ECE\u53E6\u4E00\u4FA7\u9760\u8FD1\uFF0C\u70B9\u8F66\u4E0A\u7684\u9A91\u884C\u6807\u8BB0\u3002</p>"),a("\u6211\u81EA\u5DF1\u8D70\u8FC7\u53BB",o)}function oe(J){switch(J){case"bag":return p.bag();case"map":return b();case"camera":return o(),M(!0);case"light":return o(),e.light=!e.light,x(),uo("quickGear").classList.toggle("lightOn",e.light),c(e.light?"\u624B\u7535\u7B52\u5DF2\u6253\u5F00 \xB7 L \u5173\u95ED":"\u624B\u7535\u7B52\u5DF2\u5173\u95ED");case"snack":{let X=Dd(e,n);return X<0?p.bag("\u9910\u888B\u7A7A\u4E86\uFF0C\u53BB\u65E5\u65B0\u697C\u5E26\u70B9\u5403\u7684\u5427\u3002"):(o(),lf(n,X)?(x(),v(),_(),c("\u5403\u6389\u4E86"+An[X][0]+"\u3002\u52A0\u901F\u5269\u4F59 "+n.energy+" \u79D2\u3002")):c("\u5DF2\u7ECF\u5403\u9971\u5566\uFF0C\u8DD1\u4E24\u6B65\u518D\u5403\u3002"))}case"dorm":return F();case"dress":return A();case"ride":return $();case"play":return z()}}let Y=a1({...i,action:oe});return uo("perspective").onclick=g.toggleView,uo("perspective").setAttribute("aria-pressed",e.third),uo("quickGear").classList.toggle("lightOn",e.light),{action:oe,tailor:E,leave:P,point:W,down:V,residences:F,roomMenu:C,activitiesMenu:z,wheel:Y,join:B,closet:A,findBike:$}}var _3={\u65E5\u65B0\u697C:"\u8BFE\u8868\u5199\u7740\u656C\u4FE1\uFF0C\u80C3\u628A\u6211\u5E26\u5230\u4E86\u65E5\u65B0\u3002",\u4E94\u6708\u82B1\u5E7F\u573A:"\u98CE\u5411\u4E00\u53D8\uFF0C\u55B7\u6CC9\u5C31\u5F00\u59CB\u7ED9\u8DEF\u4EBA\u6D17\u5934\u3002",\u4E2D\u5FC3\u56FE\u4E66\u9986:"\u6765\u8FD8\u4E66\uFF0C\u987A\u4FBF\u628A\u4E0A\u5B66\u671F\u7684\u5FD7\u6C14\u9886\u56DE\u53BB\u3002",\u4E2D\u8F74\u6797\u836B\u9053:"\u5BA4\u53CB\u8BF4\u5728\u6811\u5E95\u4E0B\u7B49\u6211\u3002\u884C\uFF0C\u8303\u56F4\u7F29\u5C0F\u4E86\u3002",\u664F\u6E56\u6808\u9053:"\u5929\u9E45\u4ECA\u5929\u6CA1\u6765\u3002\u53EF\u80FD\u5728\u6821\u5FBD\u4E0A\u503C\u73ED\u3002",\u5510\u6556\u5E86\u697C:"\u521A\u8DDF\u540C\u5B66\u7EA6\u5728\u697C\u4E0B\u3002\u4ED6\u95EE\u6211\uFF0C\u54EA\u4E00\u5934\uFF1F",\u5B8B\u6CBB\u5E73\u4F53\u80B2\u9986:"\u6211\u8BF4\u5728\u4F53\u80B2\u9986\u7B49\u3002\u5BF9\u65B9\u53D1\u6765\u4E86\u524D\u536B\u4F53\u80B2\u9986\u3002",\u5317\u82D1:"\u4ECE\u5317\u82D1\u51FA\u53D1\uFF0C\u5BFC\u822A\u95EE\u6211\u5E26\u5E72\u7CAE\u4E86\u6CA1\u3002",\u524D\u536B\u4F53\u80B2\u9986:"\u6211\u8BF4\u5728\u4F53\u80B2\u9986\u7B49\u3002\u5BF9\u65B9\u53D1\u6765\u4E86\u5B8B\u6CBB\u5E73\u4F53\u80B2\u9986\u3002",\u5730\u8D28\u5BAB:"\u4E8C\u697C\u6709\u4F4D\u8001\u5B66\u957F\uFF0C\u5165\u5B66\u5E74\u4EFD\u5F97\u95EE\u5730\u8D28\u7CFB\u3002",\u79D1\u6280\u4E4B\u661F\u5E7F\u573A:"\u6211\u548C\u79D1\u6280\u4E4B\u661F\u5408\u4E86\u5F71\uFF0C\u7B97\u8054\u5408\u79D1\u7814\u5417\uFF1F",\u9EC4\u5927\u5E74\u697C:"\u5728\u697C\u524D\u7AD9\u4E00\u4F1A\u513F\uFF0C\u7B49\u665A\u971E\u722C\u4E0A\u7A97\u53F0\u3002","\u56FE\u4E66\u9986\uFF08\u5730\u5B66\u9986\uFF09":"\u7EA6\u597D\u4E00\u8D77\u81EA\u4E60\u3002\u4ED6\u5728\u5357\u533A\uFF0C\u6211\u5728\u671D\u9633\u3002",\u5B9E\u9A8C\u697C:"\u5B9E\u9A8C\u505A\u4E86\u4E09\u6B21\uFF0C\u53EA\u6709\u4E0B\u8BFE\u94C3\u51C6\u65F6\u590D\u73B0\u3002",\u8FD0\u52A8\u573A:"\u8BF4\u597D\u6162\u8DD1\u4E24\u5708\uFF0C\u7B2C\u4E00\u5708\u5C31\u5F00\u59CB\u8C08\u5224\u4E86\u3002",\u4F53\u80B2\u9986:"\u786E\u8BA4\u6CA1\u8DD1\u9519\u6821\u533A\uFF0C\u70ED\u8EAB\u5C31\u7B97\u5B8C\u6210\u4E86\u3002"},u1=i=>_3[i]||"\u5148\u5BF9\u4E00\u4E0B\u6821\u533A\uFF0C\u518D\u8DDF\u5BA4\u53CB\u8BF4\u4F60\u5230\u4E86\u3002";function f1(i,e,t,n){return i!==e?"\u628A\u957F\u6625\u5BF9\u6298\u4E00\u4E0B\u2026\u2026":t==="I01F02"?"\u8BF7\u6050\u9F99\u5B66\u957F\u5F80\u91CC\u8BA9\u8BA9\u2026\u2026":t?"\u697C\u68AF\u66FF\u4F60\u722C\u4E86\u3002":n==="\u65E5\u65B0\u697C"?"\u8DDF\u7740\u996D\u9999\u8D70\u2026\u2026":n==="\u664F\u6E56\u6808\u9053"?"\u6B63\u5728\u5F81\u5F97\u5929\u9E45\u540C\u610F\u2026\u2026":n==="\u5730\u8D28\u5BAB"?"\u6B63\u5728\u8DE8\u8D8A\u5730\u8D28\u5E74\u4EE3\u2026\u2026":n.includes("\u56FE\u4E66\u9986")?"\u811A\u6B65\u5DF2\u8C03\u6210\u9759\u97F3\u3002":"\u66FF\u53CC\u817F\u8BF7\u4E2A\u5047\u3002"}var kd=i=>i===0?"\u5173\u95ED":i+"%",d1={walk:["\u6B65\u884C\u901F\u5EA6",1,4,.05,2.55,i=>i.toFixed(2)+" \u7C73/\u79D2"],run:["\u8DD1\u6B65\u901F\u5EA6",4.1,10,.1,6.3,i=>i.toFixed(1)+" \u7C73/\u79D2"],bob:["\u955C\u5934\u6643\u52A8",0,100,5,30,kd],sensitivity:["\u8F6C\u5411\u7075\u654F\u5EA6",40,200,5,100,kd],fov:["\u89C6\u91CE\u8C03\u6574",-10,15,1,0,i=>i===0?"\u6807\u51C6":(i>0?"+":"")+i+"\xB0"],volume:["\u73AF\u5883\u97F3\u91CF",0,100,5,0,kd]},h1=["walk","run","bob","sensitivity","fov"];function Ud(i={},e=!1){let t={invert:i?.invert===!0,fps:i?.fps===!0,limit:[2,0].includes(i?.limit)?i.limit:"all"};for(let[n,[,s,r,,a]]of Object.entries(d1)){let o=i?.[n];t[n]=Number.isFinite(o)&&o>=s&&o<=r?o:e&&n==="bob"?0:a}return t}var Od=i=>i.limit==="all"?1/0:i.limit;function Bd(i,e,t,n,s){return e*(t?i.run:i.walk)/Math.max(1,Math.hypot(n,s))}function p1(i,e,t,n,s){i+=Math.min(t*4.6,n*17);let r=e*s*.01;return{phase:i,lift:.024*r*Math.sin(i),roll:.0035*r*Math.cos(.5*i)}}function m1({prefs:i,reduced:e,html:t,button:n,times:s,day:r,high:a,ink:o,apply:c,persist:l}){let u=t('<div class="preferenceTabs" role="group" aria-label="\u8BBE\u7F6E\u5206\u7C7B"></div>'),f=t('<div id="preferences"></div>'),d=t('<small id="preferenceNote" role="status"></small>');function h(){let v=l();d.textContent=v?"\u5DF2\u81EA\u52A8\u4FDD\u5B58\u5230\u672C\u673A":"\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u672C\u5730\u5B58\u50A8\uFF0C\u8BBE\u7F6E\u4EC5\u5728\u672C\u6B21\u6709\u6548"}function m(v,_){let w=document.createElement("div");w.className="prefRow";let M=document.createElement("span");M.textContent=v,w.append(M,_),f.append(w)}function y(v){let[_,w,M,b,,S]=d1[v],A=document.createElement("label");A.className="prefRange",A.htmlFor=v,A.innerHTML="<span>"+_+'</span><output for="'+v+'"></output><input type="range" id="'+v+'" min="'+w+'" max="'+M+'" step="'+b+'">';let E=A.querySelector("input"),T=A.querySelector("output");E.setAttribute("aria-label",_);function P(){T.textContent=S(i[v]),E.value=i[v],E.setAttribute("aria-valuetext",T.textContent),E.style.setProperty("--fill",(i[v]-w)/(M-w)*100+"%")}E.oninput=()=>{i[v]=E.valueAsNumber,P(),c(v,i[v]),h()},P(),f.append(A)}function g(v,_,w){let M=n("<i></i>",()=>{w=!w,v in i&&(i[v]=w),c(v,w),b(),h()},!1,f);function b(){M.setAttribute("aria-checked",String(w))}M.id=v,M.className="prefSwitch",M.setAttribute("role","switch"),M.setAttribute("aria-label",_),b(),m(_,M)}function p(v,_,w,M){let b=document.createElement("div");b.className="prefChoices",b.id=v,b.setAttribute("role","group"),b.setAttribute("aria-label",_);let S=w.map(([E,T])=>n(T,()=>{if(E===M)return;let P=c(v,E);if(P){d.textContent=P;return}M=E,v in i&&(i[v]=M),v==="day"&&(r=E),v==="quality"&&(a=E),A(),h()},!1,b)),A=()=>S.forEach((E,T)=>E.setAttribute("aria-pressed",String(M===w[T][0])));A(),m(_,b)}function x(v){if(f.replaceChildren(),Array.from(u.children).forEach((_,w)=>_.setAttribute("aria-pressed",String(w===v))),v===0){for(let M of h1)y(M);g("invert","\u53CD\u8F6C\u4E0A\u4E0B\u89C6\u89D2",i.invert);let _=document.createElement("div");_.className="prefReset";let w=n("\u6062\u590D\u79FB\u52A8\u4E0E\u955C\u5934\u9ED8\u8BA4\u503C",()=>{let M=Ud({},e);for(let b of[...h1,"invert"])i[b]=M[b];x(0),h()},!1,_);w.id="resetMotion",f.append(_)}else p("day","\u65F6\u6BB5",s.map((_,w)=>[w,["\u6668\u5149","\u5348\u540E","\u9EC4\u660F"][w]]),r),p("quality","\u753B\u8D28",[[!1,"\u8F7B\u91CF"],[!0,"\u7CBE\u7EC6"]],a),p("limit","\u65B0\u589E\u5355\u8F66",[[0,"\u9690\u85CF"],[2,"\u6BCF\u7EC4 2 \u8F86"],["all","\u5168\u90E8"]],i.limit),g("ink","\u8F6E\u5ED3\u7EBF",o()),g("fps","\u663E\u793A\u5E27\u7387",i.fps),y("volume")}["\u79FB\u52A8\u4E0E\u955C\u5934","\u753B\u9762\u4E0E\u58F0\u97F3"].forEach((v,_)=>n(v,()=>x(_),!1,u)),d.textContent="\u8C03\u6574\u5373\u751F\u6548\uFF0C\u81EA\u52A8\u4FDD\u5B58\u5230\u672C\u673A",x(0)}function g1(i,e,t,n,s){let r=i.getContext("2d"),a=i.width,o=i.height,c=e.rings.flat(),l=c.map(M=>M[0]),u=c.map(M=>M[1]),f=Math.min(...l),d=Math.max(...l),h=Math.min(...u),m=Math.max(...u),y=n?Math.min((a-100)/(d-f),(o-74)/(m-h)):9,g=n?(f+d)/2:t.x,p=n?(m+h)/2:t.y,x=M=>(M-g)*y+a/2,v=M=>(p-M)*y+o/2;function _(M,b,S){r.beginPath();for(let[A,E]of M)r.lineTo(x(A),v(E));r.closePath(),r.fillStyle=b,r.fill(),S&&(r.strokeStyle=S,r.lineWidth=2.5,r.stroke())}r.fillStyle=n?"#dce6d9":"#acc8b8",r.fillRect(0,0,a,o);for(let M of e.rings)_(M,"#fff8e6","#829389");for(let[M,b]of e.rooms.entries()){let S=Math.cos(b.angle),A=Math.sin(b.angle);_([[-1,-1],[1,-1],[1,1],[-1,1]].map(([E,T])=>[b.x+(S*E*b.w-A*T*b.d)/2,b.y+(A*E*b.w+S*T*b.d)/2]),M===s?"#ffda87":"#dae8e0")}for(let M of e.furniture)_(M,"#bda684");for(let M of e.walls)_(M,"#34575a","#34575a");if(t&&(r.save(),r.translate(x(t.x),v(t.y)),r.rotate(-t.yaw),r.beginPath(),r.moveTo(22,0),r.lineTo(-14,-14),r.lineTo(-7,0),r.lineTo(-14,14),r.closePath(),r.fillStyle="#246480",r.strokeStyle="#fff",r.lineWidth=5,r.stroke(),r.fill(),r.restore()),r.fillStyle="#304e4c",r.font="600 25px system-ui",r.textAlign="center",r.textBaseline="middle",r.fillText("N \u2191",n?a-48:a/2,28),!n)return;let w=e.rooms.map((M,b)=>{let S=x(M.x),A=v(M.y);return r.beginPath(),r.arc(S,A,22,0,Math.PI*2),r.fillStyle=b===s?"#af582a":"#1b4c4c",r.fill(),r.strokeStyle="#fff8e4",r.lineWidth=3,r.stroke(),r.fillStyle="#fff8e4",r.fillText(b+1,S,A),{x:S,y:A}});i.onclick=M=>{let b=i.getBoundingClientRect(),S=(M.clientX-b.left)*a/b.width,A=(M.clientY-b.top)*o/b.height,E=-1,T=42;w.forEach((P,F)=>{let C=Math.hypot(S-P.x,A-P.y);C<T&&(E=F,T=C)}),E===-1&&(E=io(e).roomAt(g+(S-a/2)/y,p-(A-o/2)/y)),E>=0&&n(E)}}function b1(i){let e=document.getElementById("mini");return{small(t,n,s){g1(e,i.level,{x:t,y:n,yaw:s},null,i.inside.roomAt(t,n))}}}var M3={direct:"\u6709\u697C\u5C42\u8D44\u6599",number:"\u636E\u95E8\u724C\u63A8\u5B9A",historic:"\u5386\u53F2\u7528\u9014",study:"\u793A\u610F\u7A7A\u95F4"};function x1({world:i,game:e,block:t,html:n,button:s,panel:r,enter:a,visitDoor:o}){let{levels:c,blocks:l,level:u}=i,f=t,d,h;r("directory","\u671D\u9633\u6821\u533A\u3000 /\u3000 \u5730\u8D28\u5BAB\u4E3B\u533A","\u697C\u5C42\u5BFC\u89C8","","wide directory");let m=n('<select id="buildingSelect" aria-label="\u9009\u62E9\u697C\u680B"></select>');for(let A of l)m.add(new Option(A.name+"\u3000\xB7\u3000"+c.filter(E=>E.building===A.id).length+" \u5C42",A.id));let y=n('<div id="levelTabs" role="group" aria-label="\u9009\u62E9\u697C\u5C42"></div>'),g=n('<canvas id="plan" width="1344" height="324" aria-label="\u697C\u5C42\u793A\u610F\uFF0C\u70B9\u51FB\u7F16\u53F7\u53EF\u9009\u62E9\u7A7A\u95F4"></canvas>'),p=n('<div id="rooms" aria-label="\u9009\u62E9\u7A7A\u95F4"></div>'),x=n('<p id="roomNote"></p>'),v=n('<div class="list" id="doorActions"></div>'),_=s("",()=>o(f),!1,v);_.id="frontDoor";let w=s("",()=>a(d,h),!0,v);w.id="enterRoom",n('<small class="hint">\u5BA4\u5185\u6309\u8D44\u6599\u590D\u539F\uFF0C\u5E03\u5C40\u4E0E\u5BB6\u5177\u4E3A\u793A\u610F\u3002\u7528\u697C\u5C42\u6309\u94AE\u6362\u5C42\uFF0C\u8FDB\u5165\u540E\u6309 M \u53EF\u91CD\u65B0\u9009\u62E9\u3002</small>');function M(A){h=A;let E=d.rooms[A];g1(g,d,u===d?e:null,M,A),Array.from(p.children).forEach((P,F)=>P.setAttribute("aria-pressed",String(A===F))),x.textContent=M3[E.confidence]+"\u3000"+E.note,w.textContent="\u8FDB\u5165 "+d.label+"\u3000\u2192"}function b(A){d=A;for(let P of y.children)P.setAttribute("aria-pressed",String(P.dataset.level===A.id));p.replaceChildren(),A.rooms.forEach((P,F)=>s("<span>"+(F+1)+"</span>"+P.label,()=>M(F),!1,p));let E=A===u?i.inside.roomAt(e.x,e.y):-1,T=io(A).view;M(E>=0?E:A.rooms.findIndex(P=>P.view===T))}function S(A){f=A,m.value=A.id;let E=c.filter(T=>T.building===A.id);y.replaceChildren();for(let T of E)s(T.label,()=>b(T),!1,y).dataset.level=T.id;_.textContent=A.id===u?.building?"\u8FD4\u56DE\u697C\u5916":"\u5230\u697C\u524D",b(E.includes(u)?u:E.find(T=>T.num===1)||E[0])}m.onchange=()=>S(l.find(A=>A.id===Number(m.value))),S(t)}function zd(i,e,t,n,s=[]){let r=document.createElement("canvas");r.width=i.local?1620:4200,r.height=i.local?1980:2740;let a=r.getContext("2d"),o=document.getElementById("mini"),c=o.getContext("2d"),l=r.width,u=r.height,f=i.edge.map(A=>A[0]),d=i.edge.map(A=>A[1]),h=Math.min(...f),m=Math.max(...f),y=Math.min(...d),g=Math.max(...d),p=i.local?(h+m)/2:0,x=i.local?(y+g)/2:0,v=i.local?.94*Math.min(l/(m-h),u/(g-y)):2;a.fillStyle="#e7e4cf",a.fillRect(0,0,l,u),a.translate(l/2-p*v,u/2+x*v),a.scale(v,-v);function _(A,E,T){a.beginPath();for(let P of A)if(P.length){a.moveTo(...P[0]);for(let F of P)a.lineTo(...F);a.closePath()}a.fillStyle=E,a.fill("evenodd"),T&&(a.strokeStyle=T,a.lineWidth=.65,a.stroke())}_([i.edge],"#b4c899","#faf4db");for(let A of i.water)_([A],"#69b2c6","#c7e7db");for(let[A,E]of Object.entries(i.lots))for(let T of E)_(T,{grass:"#a1bf8e",track:"#ce9475",sport:"#83b899"}[A]||(A==="road"?"#f7f4e6":A==="path"?"#d9e4be":"#e6d7b4"));function w(A,E,T,P,F,C,k=2){A.beginPath(),A.arc(E,T,P,0,2*Math.PI),A.fillStyle=F,A.fill(),C&&(A.lineWidth=k,A.strokeStyle=C,A.stroke())}for(let A of e.trees)w(a,A[1],A[2],2,"#719977a1");for(let A of i.buildings)_(A,"#b6a491","#8d8176");i.local||w(a,649,178.6,12,"#5bb7ca","#efe4c7");let M=(A,E,T,P,F)=>{A.save(),A.translate(E,T),A.rotate(-P),A.scale(F,F),A.beginPath(),A.moveTo(0,0),A.arc(0,0,58,-.82,.82),A.fillStyle="#22506d40",A.fill(),A.beginPath(),A.moveTo(21,0),A.lineTo(-13,-14),A.lineTo(-7,0),A.lineTo(-13,14),A.closePath(),A.fillStyle="#163d55",A.lineWidth=4,A.lineJoin="round",A.strokeStyle="#fffcee",A.stroke(),A.fill(),A.restore()};function b(A,E,T){let P=(i.local?4.2:2.52)/v;c.fillStyle="#e7e4cf",c.fillRect(0,0,300,300),c.drawImage(r,(A-p)*v+l/2-150/P,u/2-(E-x)*v-150/P,300/P,300/P,0,0,300,300);for(let F of[...i.places,...t]){let C=(F.x-A)*v*P,k=(E-F.y)*v*P;C*C+k*k>19600||(F.name?w(c,150+C,150+k,10,"#feaa39","#fff5db",3):w(c,150+C,150+k,4,F.k==="bin"?"#237781":"#975b43","#fff8e9",1.5))}for(let F of s){let C=(F.x-A)*v*P,k=(E-F.y)*v*P;C*C+k*k<19600&&w(c,150+C,150+k,8,F.k==="dorm"?"#357f6e":F.k==="play"?"#e18a43":"#a45850","#fff9ef",2.5)}M(c,150,150,T,1.15),c.textAlign="center",c.fillStyle="#193b49",c.font="bold 26px system-ui",c.fillText("N",150,32)}function S(A,E,T,P,F,C,k,V){i.local&&(A.width=1080,A.height=1320,A.className="localMap");let N=A.getContext("2d"),O=A.width,B=A.height,z=O*v/l,W=1,$=p,oe=x,Y=null,J=null,[X,he,ee]=k.querySelectorAll("button"),ge=[],de=()=>{let fe=l/(2*v)*(1-1/W),Me=u/(2*v)*(1-1/W);$=Math.max(p-fe,Math.min(p+fe,$)),oe=Math.max(x-Me,Math.min(x+Me,oe))};function ie(){let fe=z*W,Me=ze=>O/2+(ze-$)*fe,Xe=ze=>B/2-(ze-oe)*fe;if(N.drawImage(r,l/2+($-p)*v-l/W/2,u/2-(oe-x)*v-u/W/2,l/W,u/W,0,0,O,B),N.fillStyle="#24464c",N.font="bold 26px system-ui",N.textAlign="center",N.fillText("N \u2191",O-60,65),i.local||W>1.3){N.save(),N.font="600 25px system-ui",N.textBaseline="middle",N.lineJoin="round",N.strokeStyle="#fffae9",N.lineWidth=6,N.fillStyle="#294449";let ze=n.map(([,Ue,Qe])=>[Me(Ue),Xe(Qe),27,28]);ze.push([Me(E),Xe(T),55,45]);for(let[Ue,Qe,je,Ye,We,K]of e.buildings){if(!K||K.includes("\u672A\u547D\u540D")||(Ye-Qe)*(We-je)<(i.local?450:2100)&&W<3)continue;let Pt=Me((Qe+Ye)/2),ft=Xe((je+We)/2),ht=K.split("\u53CA\u76F8\u90BB")[0],Le=N.measureText(ht).width/2+6;Pt<Le||Pt>O-Le||ft<24||ft>B-24||ze.some(([St,Je,et,U])=>Math.abs(St-Pt)<et+Le&&Math.abs(Je-ft)<U+18)||(N.strokeText(ht,Pt,ft),N.fillText(ht,Pt,ft),ze.push([Pt,ft,Le,18]))}N.restore()}for(let ze=0;ze<n.length;ze++){let[,Ue,Qe]=n[ze],je=Me(Ue),Ye=Xe(Qe);w(N,je,Ye,21,"#17434b","#fff8e6",4),N.fillStyle="#fff6de",N.fillText(ze+1,je,Ye+9)}ge.length=0,N.save(),N.font="bold 21px sans-serif",N.textBaseline="middle";for(let ze of s){let Ue=Me(ze.x),Qe=Xe(ze.y);if(Ue<0||Ue>O||Qe<0||Qe>B||n.some(([,We,K])=>Math.hypot(We-ze.x,K-ze.y)*fe<44))continue;let je=i.local||W>1.25||ze.k==="tailor",Ye=je?18:9;ge.some(We=>Math.hypot(Ue-We.x,Qe-We.y)<Ye+We.r+3)||(ge.push({x:Ue,y:Qe,r:Ye,a:ze}),w(N,Ue,Qe,Ye,ze.k==="dorm"?"#357f6e":ze.k==="play"?"#bd6725":"#a45850","#fff5e3",je?3:2),je&&(N.fillStyle="#fffce3",N.fillText(ze.k==="dorm"?"\u5BDD":ze.k==="play"?"\u73A9":"\u8863",Ue,Qe+1)))}if(N.restore(),n.some(([,ze,Ue])=>Math.hypot(E-ze,T-Ue)*fe<34)?(N.save(),N.translate(Me(E),Xe(T)),N.rotate(-P),N.beginPath(),N.moveTo(43,0),N.lineTo(25,-11),N.lineTo(25,11),N.closePath(),N.fillStyle="#ffb342",N.fill(),N.lineWidth=3,N.strokeStyle="#214445",N.stroke(),N.restore()):M(N,Me(E),Xe(T),P,1.14),J){let ze=Me(J.x),Ue=Xe(J.y);w(N,ze,Ue,17,"#fbd27788","#173f42",3),w(N,ze,Ue,6,"#1e534a","#fff7e6",2)}he.textContent=W.toFixed(W%1?1:0)+"\xD7",X.disabled=W<=1,ee.disabled=W>=6,A.style.cursor=Y?.moved?"grabbing":"crosshair"}let Ee=fe=>gg(A.getBoundingClientRect(),O,B,fe.clientX,fe.clientY,W,$,oe,l/v);function De(fe,Me=[E,T]){let Xe=W;W=Math.max(1,Math.min(6,fe)),$=Me[0]+($-Me[0])*Xe/W,oe=Me[1]+(oe-Me[1])*Xe/W,W===1&&($=p,oe=x),de(),J=null,ie()}X.onclick=()=>De(W/1.65,[$,oe]),ee.onclick=()=>De(W*1.65,W===1?[E,T]:[$,oe]),he.onclick=()=>De(1),A.onwheel=fe=>{let Me=Ee(fe);Me&&(fe.preventDefault(),De(W*(fe.deltaY<0?1.25:.8),Me))},A.onpointerdown=fe=>{!fe.isPrimary||fe.button!==0||!Ee(fe)||(A.setPointerCapture(fe.pointerId),Y={x:fe.clientX,y:fe.clientY,cx:$,cy:oe,id:fe.pointerId,moved:!1})},A.onpointermove=fe=>{if(!Y||Y.id!==fe.pointerId)return;let Me=fe.clientX-Y.x,Xe=fe.clientY-Y.y;if(!Y.moved&&Math.hypot(Me,Xe)<5)return;Y.moved=!0;let ut=A.getBoundingClientRect(),ze=Math.min(ut.width/O,ut.height/B)*z*W;$=Y.cx-Me/ze,oe=Y.cy+Xe/ze,J=null,de(),ie()},A.onpointercancel=A.onlostpointercapture=()=>{Y&&(Y=null,ie())},A.onpointerup=fe=>{if(!Y||Y.id!==fe.pointerId)return;let Me=Y.moved;Y=null;let Xe=Ee(fe);if(Me||!Xe){ie();return}let[ut,ze]=Xe,Ue=n.findIndex(([,je,Ye])=>Math.hypot(ut-je,ze-Ye)*z*W<=23);if(Ue!==-1){F(Ue);return}let Qe=ge.find(je=>Math.hypot(je.a.x-ut,je.a.y-ze)*z*W<=je.r+2);if(Qe){F({...Qe.a.landing,title:Qe.a.label});return}J=C(ut,ze),J||(V.textContent="\u8FD9\u91CC\u6CA1\u6709\u53EF\u7528\u7684\u843D\u811A\u70B9\uFF0C\u8BF7\u70B9\u6821\u56ED\u5185\u7684\u5730\u9762\u3002",V.dataset.warn="yes"),ie()},ie()}return{small:b,big:S}}var{PI:Gd,cos:zc,sin:mf,hypot:S3}=Math,Vd=23.6*Gd/180,v1=zc(Vd),y1=mf(Vd),w3=[...ir,"\u6C49\u5821\u738B","\u559C\u8336","\u6768\u56FD\u798F"],_1=2.62,gf=3.5,Us=[[-10.55,.258,1],[-7.03,.258,1],[7.03,.258,1],[10.55,.258,1],[-12.03,1.27,2],[12.03,1.27,0],[-33.18,27+1.865-41.6,0],[33.95,27+2.7975-41.6,2],[33.95,27-(8.3925-2.41)-41.6,2]].map(([i,e,t],n)=>{let s=-23.2305+v1*(.45-i)-y1*(41.6+e),r=-150.4915+y1*(.45-i)+v1*(41.6+e),a=Vd+t*Gd/2,o={x:s+_1*zc(a),y:r+_1*mf(a),yaw:a-Gd,pitch:n<6?.345:.375};return{id:"shop"+n,k:"shop",index:n,name:w3[n],x:s,y:r,z:2.2,a,landing:o}});function Hd(i,e,t){let n=i.x-e.x,s=i.y-e.y,r=S3(n,s);if(r>gf||r<.001||n*zc(i.a)+s*mf(i.a)>=0)return 1/0;let a=(zc(e.yaw)*n+mf(e.yaw)*s)/r,o=-zc(e.yaw-i.a),c=Math.max(a,o*.81);return c<.46||!t.clear(e.x,e.y,i.x,i.y)?1/0:r+2.6*Math.acos(Math.min(1,c))+1.2*(1-o)}var bf=["\u4E94\u6708\u82B1\u5E7F\u573A","\u4E2D\u5FC3\u56FE\u4E66\u9986","\u4E2D\u8F74\u6797\u836B\u9053","\u664F\u6E56\u6808\u9053","\u5510\u6556\u5E86\u697C"],M1=["\u5317\u95E8\u5DE6\u4FA7","\u5317\u95E8\u5DE6\u4FA7","\u5317\u95E8\u53F3\u4FA7","\u5317\u95E8\u53F3\u4FA7","\u5DE6\u8F6C\u89D2","\u53F3\u8F6C\u89D2","\u4E1C\u4FA7 1 \u53F7\u95E8","\u897F\u4FA7 6 \u53F7\u95E8","\u897F\u4FA7 6 \u53F7\u95E8"],T3=["\u997C\u6CBF\u513F\u8106\uFF0C\u62FF\u7A33\u4E86\u3002\u4ECA\u5929\u7684\u98CE\u4E5F\u60F3\u5206\u4E00\u53E3\u3002","\u94C1\u677F\u521A\u70ED\u3002\u7389\u7C73\u6C41\u559D\u5B8C\uFF0C\u65E9\u516B\u4E5F\u7B97\u5403\u4E86\u7C97\u7CAE\u3002","\u8981\u5207\u5F00\u5417\uFF1F\u65B9\u4FBF\u5BA4\u53CB\u8BF4\u300C\u6211\u5C31\u5C1D\u4E00\u5757\u300D\u3002","\u521A\u51FA\u9505\u3002\u5148\u522B\u54AC\uFF0C\u70EB\u5634\u4E0D\u7B97\u5DE5\u4F24\u3002","\u5976\u6392\u6309\u5757\u5356\uFF0C\u9999\u5473\u6309\u6574\u6761\u8857\u7B97\u3002","\u4E00\u53E3\u4E00\u4E2A\u662F\u7406\u60F3\uFF0C\u5439\u4E09\u5206\u949F\u662F\u73B0\u5B9E\u3002","\u85AF\u6761\u5728\u888B\u5E95\u3002\u522B\u6025\u7740\u628A\u888B\u5B50\u6254\u4E86\u3002","\u53BB\u51B0\u8FD8\u662F\u5C11\u51B0\uFF1F\u957F\u6625\u7684\u51AC\u5929\u53EF\u4EE5\u66FF\u4F60\u52A0\u3002","\u62FF\u4E2A\u7897\u5427\uFF0C\u5939\u7684\u65F6\u5019\u8BB0\u5F97\u7ED9\u9762\u7559\u70B9\u5730\u65B9\u3002"],A3=["\u6551\u547D\uFF0C\u8E72\u55B7\u6CC9\u8E72\u5230\u5FD8\u4E86\u5403\u996D\u3002\u4E0B\u56DE\u7ED9\u4F60\u7559\u4E2A\u673A\u4F4D\uFF01","\u4E66\u7B7E\u5939\u5728\u7B2C\u516B\u9875\uFF0C\u6211\u5DF2\u7ECF\u997F\u5230\u628A\u5B83\u770B\u6210\u7B2C\u516B\u9053\u83DC\u3002","\u8C22\u5566\uFF01\u6211\u53BB\u627E\u8F86\u80FD\u9A91\u7684\u8F66\uFF0C\u8FD9\u8D9F\u7B97\u4F60\u8D62\u3002","\u5929\u9E45\u76EF\u7740\u5462\u3002\u6211\u53BB\u957F\u6905\u90A3\u513F\u5403\uFF0C\u4FDD\u8BC1\u4E0D\u7ED9\u5B83\u4EEC\u5206\u3002","\u591A\u8C22\uFF01\u6211\u521A\u6307\u4E86\u4E09\u8D9F\u8DEF\uFF0C\u7EC8\u4E8E\u8F6E\u5230\u6709\u4EBA\u6765\u627E\u6211\u4E86\u3002"],Gc=i=>document.getElementById(i),xf=i=>'<span class="dish">'+ro(An[i][2])+"</span>",S1='<i class="sunCoin" aria-hidden="true">\u2726</i>',E3=i=>'<span class="walletTotal">'+S1+" "+i.coins+" \u6674\u65E5\u5E01</span>",R3=`<svg class="print" viewBox="0 0 344 100" aria-hidden="true" fill="none" stroke="none">
<rect width="344" height="100" fill="#b5d8d5"/><circle cx="272" cy="32" r="23" fill="#ffde8b"/>
<path fill="#e5c29b" d="M0 42h51V29h13v13h28v28H0zm261-9h43v11h40v24h-83z"/>
<path stroke="#937d6d" stroke-width="11" stroke-dasharray="3 5" d="M0 55h88m183-3h82"/>
<path fill="#467870" d="M0 36q23-23 44 8t37 3q20-22 44 14h94q11-24 31-15t30 6q19-23 34-11t30-6v56H0z"/>
<path fill="#eecda1" d="M0 69h344v31H0z"/><ellipse cx="172" cy="72" rx="101" ry="11" fill="#629d9e"/>
<path stroke="#fffee0" stroke-width="2" d="M171 63V14m-4 49Q138-19 102 66m75-3Q207-19 241 66M169 65Q151 5 121 69m56-4Q193 5 223 69"/>
<path fill="#d2e7db" d="M146 37h52l-9 8h-10v13h38l-12 8h-67l-12-8h38V45h-10z"/>
${["#c6714c","#e7ac3d","#f7eed6","#ba5e40","#508984"].map((i,e)=>'<g transform="translate('+(118+e*27)+" "+[63,56,58,59,63][e]+')"><path d="M-6 20l-2 19h5l3-15 4 15h5L6 20Z" fill="#253c44"/><path d="M-9 26V8q9-8 18 0v18Z" fill="'+i+'"/><circle r="7" fill="#eeb582"/><path d="M-7 1q-2-11 7-9t7 9l-4-4Z" fill="#253c44"/></g>').join("")}
</svg>`;function w1({l:i,people:e,panel:t,html:n,button:s,close:r,status:a,persist:o,toast:c,chime:l,goShop:u,goNpc:f,startPhoto:d,inSouth:h,gear:m,actionTool:y,tailor:g,ride:p,earn:x}){let v=!0,_="",w=()=>i.story!=="idle"&&i.story!=="done",M=()=>i.parcel!==-1&&(i.track==="job"||!w()),b=de=>e[de].name,S=de=>bf[de]+" \xB7 "+b(de),A=()=>M()?Fs(i).npc:rr[i.story].npc;function E(){return!M()&&i.story==="meal"&&!cs(i)?Us[0]:e[A()]}function T(){let de=i.story==="done"&&i.ending===1&&_;n('<div class="yearbook'+(de?" spread":"")+'">'+R3+(de?'<img src="'+_+'" alt="\u4F60\u62CD\u7684\u6797\u590F">':"")+"</div>")}function P(){Gc("balance").textContent=i.coins,Gc("wallet").setAttribute("aria-label","\u80CC\u5305\u4E0E\u6545\u4E8B\uFF0C"+i.coins+" \u6674\u65E5\u5E01\uFF0C\u5FEB\u6377\u952E B"),Gc("boost").hidden=!i.energy,Gc("boost").textContent="\u2191 "+i.energy+"s",Gc("wallet").classList.toggle("carrying",i.parcel>=0)}function F(){P();let de=Fs(i);if(M())return["\u987A\u8DEF\u5E26\u996D\u3000+"+de.pay+" \u5E01",S(de.npc)];if(w())return["\u7B2C\u516D\u4E2A\u4EBA\u3000"+rr[i.story].step+" / 4",i.story==="meal"&&!cs(i)?"\u65E5\u65B0\u697C\u4E70\u4E00\u4EFD\u9910\u70B9":rr[i.story].goal]}function C(de=!0){v=o(),a(),de&&l()}function k(de){n('<small class="hint">'+(v?de:"\u672C\u673A\u5B58\u50A8\u4E0D\u53EF\u7528\uFF0C\u79BB\u5F00\u9875\u9762\u4F1A\u4E22\u5931\u672C\u6B21\u8FDB\u5EA6\u3002")+"</small>")}function V(de,ie="\u65E5\u65B0\u697C\u3000/\u3000\u6821\u56ED\u751F\u6D3B",Ee=""){t("life",ie,de,"","life "+Ee),n(E3(i))}function N(de){let ie=n('<div class="lifeTabs" role="group" aria-label="\u6821\u56ED\u751F\u6D3B"></div>');for(let[Ee,De]of[["\u80CC\u5305",$],["\u6545\u4E8B",X],["\u901B\u5E97",z],["\u6D3B\u52A8",x]])s(Ee,()=>De(),!1,ie).setAttribute("aria-pressed",String(de===Ee))}function O(de,ie,Ee=!1,De=""){let fe=s(de,()=>{fe.isConnected&&ie()},Ee);return De&&(fe.id=De),fe}function B(de,ie,Ee,De){let fe=n('<div class="lifePair"></div>');return s(de,()=>ie(),!1,fe),s(Ee,()=>De(),!0,fe)}function z(){V("\u65E5\u65B0\u5BFB\u5473","\u524D\u536B\u5357\u533A\u3000/\u3000\u4E00\u697C\u5546\u94FA"),N("\u901B\u5E97"),n('<div class="ledger"><b>\u5C1D\u9C9C\u5370\u7AE0\u3000'+Td(i)+" / 9</b><small>"+(i.stamps===511?"\u5DF2\u9886\u9F50\u5E97\u5956\u52B1":"\u6BCF\u5E97\u6D88\u8D39\u4E00\u6B21\uFF0C\u96C6\u9F50\u518D\u5F97 20 \u5E01")+"</small></div>"),O("\u8FDB\u670D\u88C5\u5E97 \xB7 \u6674\u65E5\u8863\u820D",g,!0,"goTailor");let de=n('<div class="shopList"></div>');for(let ie of[4,0,1,2,3,5,6,7,8]){let Ee=Us[ie],De=s(xf(ie*2)+"<span>"+Ee.name+"<small>"+M1[ie]+(i.stamps&1<<ie?" \xB7 \u5DF2\u76D6\u7AE0":"")+"</small></span>",()=>u(Ee),!1,de);De.dataset.shop=ie}k("\u9009\u4E00\u5BB6\u5C31\u80FD\u4F20\u9001\u5230\u67DC\u53F0\u3002\u5E97\u91CC\u7684\u5E26\u996D\u59D4\u6258\u514D\u57AB\u4ED8\uFF0C\u9001\u5230\u540C\u5B66\u624B\u91CC\u5C31\u6709\u62A5\u916C\u3002")}function W(){let de=Fs(i);de&&(n('<div class="receipt parcel">'+ro("parcel")+"<div><b>\u7ED9"+b(de.npc)+"\u7684"+An[de.item][0]+"</b><small>"+bf[de.npc]+"\u3000\xB7\u3000\u62A5\u916C "+de.pay+" \u5E01</small></div></div>"),n('<div class="footsteps"><b>\u6B65\u884C\u52A0\u5956\u3000'+Math.floor(i.walked)+' / 120 \u7C73</b><progress max="120" value="'+i.walked+'"></progress><small>'+(i.walked>=120?"\u62A5\u916C\u5DF2\u542B\u6B65\u884C\u5956\u52B1 4 \u5E01\u3002":"\u6B65\u884C\u6216\u8DD1\u6B65\u6EE1 120 \u7C73\u989D\u5916\u5F97 4 \u5E01\uFF0C\u4F20\u9001\u4E0D\u8BA1\u91CC\u7A0B\u3002")+"</small></div>"),B("\u6CBF\u8DEF\u8D70\u8D70",()=>{i.track="job",C(!1),r(),c(h()?"\u7BAD\u5934\u6307\u5411\u76EE\u7684\u5730\uFF0C\u9047\u5230\u697C\u8BB0\u5F97\u7ED5\u884C\u3002":"\u5207\u6362\u56DE\u524D\u536B\u5357\u533A\uFF0C\u624B\u8BB0\u4F1A\u663E\u793A\u65B9\u5411\u3002")},"\u4F20\u9001\u5230"+b(de.npc)+"\u8EAB\u8FB9",()=>{i.track="job",C(!1),f(de.npc)}).id="findCustomer",O("\u9000\u56DE\u8FD9\u4EFD\u59D4\u6258",()=>{V("\u9000\u56DE\u9910\u70B9\uFF1F","\u987A\u8DEF\u5E26\u996D\u3000/\u3000"+Us[de.shop].name),n("<p>\u5E97\u91CC\u4F1A\u627E\u4E0B\u4E00\u4F4D\u540C\u5B66\u63A5\u624B\u3002\u4E0D\u4F1A\u6263\u94B1\uFF0C\u4E5F\u4E0D\u4F1A\u52A8\u4F60\u7684\u80CC\u5305\u3002</p>"),B("\u7EE7\u7EED\u9001",$,"\u786E\u8BA4\u9000\u56DE",()=>{i.parcel=-1,i.walked=0,i.track="story",C(!1),$("\u59D4\u6258\u5DF2\u9000\u56DE\u3002")})}))}function $(de=""){V("\u6211\u7684\u80CC\u5305","\u6674\u65E5\u624B\u8BB0\u3000/\u3000\u5DF2\u9001 "+i.runs+" \u5355"),N("\u80CC\u5305"),de&&n('<p class="successMsg" role="status">'+de+"</p>"),n('<div class="ledger"><b>\u968F\u8EAB\u9053\u5177</b><small>'+(matchMedia("(pointer:coarse)").matches?"\u70B9\u53F3\u4E0B\u89D2\u9053\u5177\u6253\u5F00\u8F6E\u76D8":"\u6309 Tab \u6253\u5F00\u8F6E\u76D8")+"</small></div>"),r1({gear:m,wallet:i,html:n,button:s,action:y,ride:p()}),W(),n('<div class="ledger"><b>\u968F\u8EAB\u9910\u70B9\u3000'+cs(i)+" \u4EFD</b><small>"+(i.energy?"\u52A0\u901F\u8FD8\u5269 "+i.energy+" \u79D2":"\u5403\u4E00\u4EFD\uFF0C\u8DD1\u6B65\u5FEB 18%")+"</small></div>"),cs(i)||n('<div class="emptyBag">'+ro("parcel")+"<span>\u9910\u888B\u8FD8\u7A7A\u7740\u3002<small>\u53BB\u65E5\u65B0\u697C\u4E70\u70B9\u5403\u7684\uFF0C\u6216\u5E2E\u540C\u5B66\u5E26\u996D\u8D5A\u5E01\u3002</small></span></div>");for(let ie=0;ie<An.length;ie++)if(i.bag[ie]){let Ee=O(xf(ie)+"<div>"+An[ie][0]+" \xD7 "+i.bag[ie]+"</div><strong>"+(i.energy>=180?"\u5403\u9971\u4E86":"\u5403\u4E00\u4EFD")+"</strong>",()=>oe(ie,$));Ee.className="foodRow",Ee.disabled=i.energy>=180;let De=n('<div class="snackRow"></div>');De.append(Ee);let fe=s(ie===m.snack?"\u2605":"\u2606",()=>{m.snack=ie,o(),$("\u5DF2\u628A"+An[ie][0]+"\u653E\u5230\u8F6E\u76D8\u7B2C 4 \u683C\u3002")},!1,De);fe.className="pin",fe.title="\u653E\u5165\u9053\u5177\u8F6E\u76D8",fe.setAttribute("aria-label",fe.title+" \xB7 "+An[ie][0]),fe.setAttribute("aria-pressed",ie===m.snack)}O("\u53BB\u65E5\u65B0\u697C\u901B\u5E97",z,!cs(i)&&i.parcel<0),k("\u52A0\u901F\u53EA\u5728\u8DD1\u52A8\u65F6\u6D88\u8017\uFF0C\u6BCF\u4EFD\u589E\u52A0 90 \u79D2\uFF0C\u6700\u591A 180 \u79D2\u3002\u6674\u65E5\u5E01\u4EC5\u7528\u4E8E\u6E38\u620F\uFF0C\u8FDB\u5EA6\u4FDD\u5B58\u5728\u672C\u673A\u3002")}function oe(de,ie){lf(i,de)&&(C(),ie("\u5403\u6389\u4E86"+An[de][0]+"\u3002\u8DD1\u901F +18%\uFF0C\u8FD8\u53EF\u8DD1 "+i.energy+" \u79D2\u3002"))}function Y(de){let ie=de.index;V(de.name,"\u65E5\u65B0\u697C\u3000/\u3000"+M1[ie],"counter"),n('<p class="greeting">'+T3[ie]+'</p><div class="ledger"><b>\u4ECA\u65E5\u83DC\u5355</b><small>'+(i.stamps&1<<ie?"\u672C\u5E97\u5DF2\u76D6\u7AE0 \u2713":"\u9996\u5355\u53EF\u76D6\u7AE0")+"</small></div>");for(let De of[2*ie,2*ie+1]){let[fe,Me]=An[De],Xe=Me>i.coins,ut=i.bag[De]>=99,ze=O(xf(De)+"<div>"+fe+"<small>"+(ut?"\u80CC\u5305\u91CC\u5DF2\u6709 99 \u4EFD":Xe?"\u8FD8\u5DEE "+(Me-i.coins)+" \u5E01":"\u8D2D\u4E70\u4E00\u4EFD")+"</small></div><strong>"+S1+" "+Me+"</strong>",()=>{let Ue=Xg(i,De);Ue&&(C(),V("\u53D6\u9910\u6210\u529F",de.name+"\u3000/\u3000\u5C0F\u7968","counter"),n('<div class="receipt">'+xf(De)+"<div><b>"+fe+" \xD7 1</b><small>\u5DF2\u653E\u5165\u80CC\u5305\u3000\u2212"+Me+" \u5E01</small></div></div>"),Ue.fresh&&n('<p class="successMsg">\u65B0\u5370\u7AE0\u3000'+de.name+"\u3000"+Td(i)+" / 9"+(Ue.bonus?"\u3000\u96C6\u9F50\u5956\u52B1 +20 \u5E01":"")+"</p>"),i.story==="meal"&&O("\u5E26\u7ED9\u9648\u5C7F\uFF0C\u7EE7\u7EED\u6545\u4E8B",()=>f(1),!0),i.energy<180&&O("\u73B0\u5728\u5403\u3000\xB7\u3000\u8DD1\u6B65\u52A0\u901F 90 \u79D2",()=>oe(De,Qe=>{r(),c(Qe)}),i.story!=="meal","eatNow"),B("\u7EE7\u7EED\u70B9\u5355",()=>Y(de),"\u6253\u5305\u5E26\u8D70",r),i.story==="idle"&&O("\u770B\u770B\u5C0F\u7968\u91CC\u5939\u7684\u76F8\u7247",()=>X(de)),k("\u5728\u80CC\u5305\u91CC\u4E5F\u53EF\u4EE5\u968F\u65F6\u4EAB\u7528\u3002"))});ze.className="foodRow",ze.dataset.buy=De,ze.disabled=Xe||ut}n('<div class="ledger"><b>\u67DC\u53F0\u7559\u8A00</b><small>\u59D4\u6258\u4E0D\u7528\u57AB\u94B1</small></div>');let Ee=Fs(i,ie);i.parcel<0?O("<div>\u5E2E"+b(Ee.npc)+"\u5E26\u996D\u3000+"+Ee.pay+" \u5E01<small>"+An[Ee.item][0]+" \xB7 \u9001\u5230"+bf[Ee.npc]+"</small></div>",()=>{Kg(i,ie)&&(C(),$("\u5DF2\u63A5\u5355\u3002\u9910\u70B9\u7531\u5E97\u5BB6\u5907\u597D\uFF0C\u968F\u65F6\u53EF\u4EE5\u9001\u3002"))},!1,"takeOrder"):O("\u67E5\u770B\u6B63\u5728\u9001\u7684\u9910\u70B9",()=>$()),O(i.story==="idle"?"\u62FE\u5230\u4E00\u5F20\u6BD5\u4E1A\u7167\u3000\xB7\u3000\u5F00\u542F\u6545\u4E8B":"\u7B2C\u516D\u4E2A\u4EBA\u3000\xB7\u3000"+rr[i.story].goal,()=>X(de),!0,"counterStory"),B("\u6211\u7684\u80CC\u5305",$,"\u53BB\u522B\u5BB6\u770B\u770B",z),k("\u83DC\u5355\u548C\u4EF7\u683C\u4E3A\u6E38\u620F\u8BBE\u5B9A\uFF0C\u4EC5\u4F7F\u7528\u6674\u65E5\u5E01\u3002")}function J(de,ie){let Ee=Ad(i,de,ie);if(Ee){if(C(),i.story==="done")return he(Ee.reward);X()}}function X(de){let ie=i.story,Ee=rr[ie];if(V("\u7B2C\u516D\u4E2A\u4EBA","\u6821\u56ED\u6545\u4E8B\u3000/\u3000"+Ee.step+" / 4","story"),N("\u6545\u4E8B"),(ie==="idle"||ie==="done")&&T(),n("<p>"+(ie==="idle"&&de?.k==="shop"?"\u8001\u677F\u9012\u6765\u4E00\u5F20\u7167\u7247\u3002\u201C\u538B\u5728\u5C0F\u7968\u5E95\u4E0B\u7684\u3002\u4E0A\u9762\u5199\u7740\u516D\u4E2A\u4EBA\u7684\u6BD5\u4E1A\u7167\uFF0C\u4F60\u5E2E\u6211\u6570\u6570\uFF0C\u600E\u4E48\u53EA\u6709\u4E94\u4E2A\uFF1F\u201D":Ee.text)+"</p>"),ie==="idle"?de?.k==="shop"?O("\u6536\u597D\u7167\u7247\uFF0C\u53BB\u627E\u5931\u4E3B",()=>J("counter"),!0,"acceptStory"):O("\u53BB\u65E5\u65B0\u697C\u627E\u7167\u7247",z,!0):ie==="done"?(O("\u7FFB\u770B\u8FD9\u6B21\u7684\u7ED3\u5C40",()=>he(null),!0),O("\u91CD\u8BFB\u6545\u4E8B\u3000\xB7\u3000\u4FDD\u7559\u6536\u85CF",()=>J("replay"))):(n('<div class="ledger"><b>\u4E0B\u4E00\u6B65</b><small>'+bf[Ee.npc]+"</small></div>"),ie==="meal"&&!cs(i)?O("\u5230\u65E5\u65B0\u697C\u51C6\u5907\u4E00\u4EFD\u9910\u70B9",z,!0):O(Ee.goal,()=>{i.track="story",C(!1),f(Ee.npc)},!0,"storyGo"),ie==="shoot"&&O("\u5C31\u5728\u8FD9\u91CC\u6253\u5F00\u76F8\u673A",d),M()&&O("\u4F18\u5148\u8FFD\u8E2A\u6545\u4E8B",()=>{i.track="story",C(!1),r()})),i.unlocked){n('<div class="ledger"><b>\u660E\u4FE1\u7247\u843D\u6B3E</b><small>\u62CD\u7167\u65F6\u81EA\u52A8\u5370\u4E0A</small></div>');let De=n('<div class="lifeTabs"></div>');for(let[fe,Me]of["\u539F\u7248",...Dc.map(Xe=>Xe.title)].entries())(!fe||i.unlocked&1<<fe-1)&&s(Me,()=>{i.frame=fe,C(!1),X(de)},!1,De).setAttribute("aria-pressed",String(fe===i.frame))}k("\u4E24\u4E2A\u7ED3\u5C40\u5404\u6709\u4E00\u6B3E\u7EAA\u5FF5\u843D\u6B3E\uFF0C\u9996\u6B21\u8FBE\u6210\u5404\u5F97 15 \u5E01\u3002\u6CA1\u6709\u5012\u8BA1\u65F6\uFF0C\u968F\u65F6\u53EF\u4EE5\u5148\u53BB\u901B\u901B\u3002")}function he(de){let ie=Dc[i.ending-1];V(ie.title,"\u7B2C\u516D\u4E2A\u4EBA\u3000/\u3000\u7ED3\u5C40 "+i.ending,"story"),T(),n("<p>"+ie.note+"</p>"),de!==null&&n('<p class="successMsg">'+(de?"\u65B0\u7ED3\u5C40\u3000+"+de+" \u5E01\u3000\xB7\u3000":"")+"\u5DF2\u542F\u7528\u300C"+ie.title+"\u300D\u843D\u6B3E</p>"),O("\u62CD\u4E00\u5F20\u7EAA\u5FF5\u660E\u4FE1\u7247",d,!0),O("\u67E5\u770B\u6545\u4E8B\u4E0E\u6536\u85CF",()=>X()),O("\u7EE7\u7EED\u6563\u6B65",r)}function ee(de){let ie=e.indexOf(de);ie<0||(Fs(i)?.npc===ie&&O("\u9001\u5230\u5566\u3000\xB7\u3000\u4EA4\u4ED8"+An[Fs(i).item][0],()=>{let Ee=Yg(i,ie);Ee&&(C(),V("\u6536\u5230 "+Ee+" \u6674\u65E5\u5E01",de.name+"\u3000/\u3000\u987A\u8DEF\u5E26\u996D"),n("<p>"+A3[ie]+"</p>"),O("\u7EE7\u7EED\u6563\u6B65",r,!0),O("\u518D\u63A5\u4E00\u5355",z),w()&&O("\u7EE7\u7EED\u6821\u56ED\u6545\u4E8B",()=>X()))},!0,"deliverMeal"),rr[i.story].npc===ie&&(i.story==="fountain"?O("\u62FF\u51FA\u7167\u7247\uFF0C\u95EE\u95EE\u7B2C\u516D\u4E2A\u4EBA",()=>{t("life","\u6797\u590F\u3000/\u3000\u6444\u5F71\u793E","\u5FEB\u95E8\u662F\u8C01\u6309\u7684\uFF1F","\u201C\u6211\u5440\uFF01\u62CD\u5B8C\u8FD9\u5F20\uFF0C\u4E09\u811A\u67B6\u521A\u597D\u5230\u8D27\u3002\u660E\u5929\u5927\u5BB6\u5C31\u5404\u5954\u4E1C\u897F\u4E86\uFF0C\u7F3A\u7684\u8FD9\u4E2A\u4F4D\u7F6E\uFF0C\u4F60\u8BF4\u600E\u4E48\u8865\uFF1F\u201D","talk"),O("\u6362\u6211\u6765\u62CD\uFF0C\u4F60\u7AD9\u5230\u55B7\u6CC9\u524D\u3002",()=>J("pose"),!0,"choosePose"),O("\u7559\u4E00\u9875\u7A7A\u767D\uFF0C\u5199\u5199\u955C\u5934\u5916\u7684\u4F60\u3002",()=>J("note"),!1,"chooseNote")},!0,"askPhoto"):i.story==="shoot"?O("\u6797\u590F\uFF0C\u770B\u955C\u5934\uFF01",d,!0):i.story==="lake"?O("\u4EA4\u7ED9\u5C0F\u6EE1\uFF0C\u8865\u9F50\u6BD5\u4E1A\u76F8\u518C",()=>J("album"),!0,"handPhoto"):i.story==="meal"?O("\u8BF7\u9648\u5C7F\u5728\u7EB8\u888B\u4E0A\u7559\u4E2A\u8A00",()=>{V("\u4E00\u8D77\u5403\u70B9\u4EC0\u4E48\uFF1F","\u9648\u5C7F\u3000/\u3000\u8BFB\u4E66\u4F1A"),n("<p>\u201C\u4F60\u5E26\u4E86\u5403\u7684\uFF1F\u884C\uFF0C\u7B14\u6211\u6709\u3002\u8BA9\u6211\u60F3\u60F3\uFF0C\u6797\u590F\u6BCF\u6B21\u62CD\u7167\u90FD\u4F1A\u8BF4\u54EA\u53E5\u8BDD\u6765\u7740\u2026\u2026\u201D</p>"),i.bag.forEach((Ee,De)=>{Ee&&(O("\u9001\u51FA\u4E00\u4EFD"+An[De][0],()=>J("share",De),!0).dataset.share=De)}),cs(i)||O("\u53BB\u65E5\u65B0\u697C\u4E70\u4E00\u4EFD\u9910\u70B9",z,!0)},!0,"shareMeal"):i.story==="letter"&&O("\u628A\u7EB8\u888B\u9012\u7ED9\u6797\u590F",()=>J("read"),!0,"giveLetter")))}function ge(de,ie){i.story==="shoot"&&(de?(_=ie,Ad(i,"portrait"),C(),O("\u5DF2\u62CD\u5230\u6797\u590F\u3000\xB7\u3000\u53BB\u664F\u6E56\u627E\u5C0F\u6EE1",()=>f(3),!0,"toLake")):O("\u6797\u590F\u8FD8\u6CA1\u5165\u955C\u3000\xB7\u3000\u56DE\u5230\u5979\u9762\u524D",()=>f(0)))}return{shop:Y,bag:$,directory:z,story:X,refresh:P,hud:F,active:w,trackingJob:M,talkOptions:ee,photoResult:ge,waypoint:E}}function T1(){let i,e,t,n,s,r=-100,a=-1,o=!1;function c(){i=new AudioContext,e=i.createGain(),e.gain.value=.32,e.connect(i.destination),t=i.createBuffer(1,3*i.sampleRate,i.sampleRate);let d=t.getChannelData(0);for(let m=0;m<d.length;m++)d[m]=2*Math.random()-1;function h(m,y){let g=i.createBufferSource(),p=i.createBiquadFilter(),x=i.createGain();return g.buffer=t,g.loop=!0,p.type="lowpass",p.frequency.value=m,x.gain.value=y,g.connect(p).connect(x).connect(e),g.start(),x}n=h(520,.08),s=h(4800,.02)}function l(d,h=0,m=.22,y=.53,g=d){if(!o)return;let p=i.createOscillator(),x=i.createGain(),v=i.currentTime+h;p.type="sine",p.frequency.setValueAtTime(d,v),p.frequency.exponentialRampToValueAtTime(g,v+y),x.gain.setValueAtTime(1e-4,v),x.gain.exponentialRampToValueAtTime(m,v+.016),x.gain.exponentialRampToValueAtTime(1e-4,v+y),p.connect(x).connect(e),p.start(v),p.stop(v+y+.01)}function u(d){if(!d){o=!1,i&&i.suspend();return}i||c(),e.gain.setTargetAtTime(.46*d/100,i.currentTime,.025),o||(o=!0,i.resume())}function f(d,h,m){if(o&&(n.gain.value=.064+.012*Math.sin(d*.45),s.gain.value=.15*Math.max(0,1-h/35)**2,d-a>11&&(a=d+Math.random()*3,l(2050,0,.044,.15,3100),l(2550,.16,.03,.18,1840),l(2450,.41,.027,.13,3020)),m>.1&&d-r>(m>3.6?.265:.415))){r=d;let y=i.createBufferSource(),g=i.createBiquadFilter(),p=i.createGain();y.buffer=t,g.type="lowpass",g.frequency.value=520+180*Math.random(),p.gain.value=.46,p.gain.exponentialRampToValueAtTime(.001,i.currentTime+.16),y.connect(g).connect(p).connect(e),y.start(0,Math.random()*2,.17),l(126,0,.11,.11,50)}}return{update:f,volume:u,chime(){l(523),l(659,.085),l(784,.175)}}}var Ie=i=>document.getElementById(i),{sin:Fn,cos:kn,hypot:un,PI:hr,atan2:us}=Math,yi=(i,e)=>un(i.x-e.x,i.y-e.y),R1={bag:'<path d="M5 8h14l2 13H3zM9 10V6a3 3 0 1 1 6 0v4"/>',shop:'<path d="M4 10v10h16V10M3 7l2-4h14l2 4v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V7zm6 13v-5h6v5M3 7h18"/>',horizon:'<path d="M2 15h20M5 18h14M9 21h6M12 2v2M4 6l2 2M20 6l-2 2M6 15a6 6 0 1 1 12 0"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',lock:'<circle cx="12" cy="12" r="7"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/>',book:'<path d="M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm13 14H6a2 2 0 0 0-2 2M9 3v8l3-2 3 2V3"/>',camera:'<path d="M3 6h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',map:'<path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zm7-3v17m6-14v17"/>',settings:'<path d="M3 6h3m5 0h10M3 12h10m5 0h3M3 18h3m5 0h10"/><circle cx="8.5" cy="6" r="2.4"/><circle cx="15.5" cy="12" r="2.4"/><circle cx="8.5" cy="18" r="2.4"/>',flag:'<path d="M5 22V3c6-4 8 4 15 0v11c-7 4-9-4-15 0"/>',x:'<path d="M5 5l14 14M5 19 19 5"/>',next:'<path d="M9 6l6 6-6 6"/>',talk:'<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-6 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M7 11h.3m4.5 0h.3m4.5 0h.3" stroke-width="2.8"/>',bench:'<path d="M4 5h16v6H4zM2 14h20v3H2zM6 11v3m12-3v3M5 17v4m14-4v4"/>',bin:'<path d="M5 7h14l-1 14H6zM3 4h18m-12 0V2h6v2m-5 7v6m4-6v6"/>'};Object.assign(R1,hf);function fr(i){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+R1[i]+"</svg>"}var C3=[["\u6797\u590F","\u6444\u5F71\u793E",626.55,182.45,.135,7,"\u6211\u5728\u4E94\u6708\u82B1\u8E72\u4E86\u534A\u5C0F\u65F6\uFF0C\u60F3\u62CD\u55B7\u6CC9\u91CC\u7684\u5F69\u8679\u3002\u521A\u624D\u98CE\u4E00\u8F6C\uFF0C\u62CD\u6210\u6C34\u4E0B\u6444\u5F71\u4E86\u3002","\u7ED9\u6211\u63A8\u8350\u4E2A\u62CD\u7167\u5730\u70B9","\u4ECE\u5E7F\u573A\u5F80\u4E1C\u8D70\u5230\u664F\u6E56\uFF0C\u5728\u6808\u9053\u8FB9\u671D\u897F\u770B\u3002\u60F3\u8BD5\u8BD5\u7684\u8BDD\uFF0C\u6253\u5F00\u5730\u56FE\u5C31\u80FD\u8FC7\u53BB\u3002","\u4F60\u5728\u7B49\u4EC0\u4E48\uFF1F","\u7B49\u98CE\u5F80\u90A3\u8FB9\u5439\u3002\u4F60\u5148\u5750\u957F\u6905\u4E0A\uFF0C\u6211\u8FD9\u8FB9\u62E7\u4E00\u4E0B\u8896\u5B50\u3002"],["\u9648\u5C7F","\u8BFB\u4E66\u4F1A",556.16,105.1,.158,0,"\u5BA4\u53CB\u95EE\u6211\u5728\u54EA\u513F\u590D\u4E60\uFF0C\u4E2D\u5FC3\u8FD8\u662F\u9F0E\u65B0\uFF1F\u6211\u6CA1\u597D\u610F\u601D\u8BF4\u65E5\u65B0\u3002","\u5728\u65E5\u65B0\u590D\u4E60\u4EC0\u4E48\uFF1F","\u4E8C\u697C\u7684\u83DC\u5355\u3002\u95ED\u5377\u80FD\u80CC\u51FA\u4E00\u5927\u534A\uFF0C\u4E00\u5230\u996D\u70B9\uFF0C\u5168\u662F\u591A\u9009\u9898\u3002","\u9644\u8FD1\u54EA\u91CC\u5B89\u9759\uFF1F","\u6CBF\u7740\u6797\u836B\u9053\u5F80\u897F\u8D70\uFF0C\u6811\u4E0B\u7684\u6728\u6905\u5F88\u8212\u670D\u3002\u5750\u4E00\u4F1A\u513F\u5C31\u80FD\u542C\u89C1\u98CE\u58F0\u3002"],["\u9646\u9065","\u9A91\u884C\u961F",526,175.18,.135,4,"\u6211\u52A0\u5165\u9A91\u884C\u961F\u4EE5\u540E\uFF0C\u7ECF\u5E38\u6709\u4EBA\u95EE\u6211\uFF0C\u65C1\u8FB9\u8FD9\u4E00\u6392\u8F66\u5230\u5E95\u600E\u4E48\u9A91\u3002","\u6240\u4EE5\u8FD9\u8F66\u600E\u4E48\u9A91\uFF1F","\u8D70\u8FD1\u6309 E \u9A91\u4E0A\u53BB\uFF0CW \u8E6C\u8F66\uFF0CA \u548C D \u8F6C\u5411\uFF0C\u7A7A\u683C\u5239\u8F66\u3002\u627E\u4E0D\u7740\u8F66\u5C31\u6309 Tab \u9009\u8F66\u94C3\u3002\u8981\u8BB0\u5F97\u4E0B\u8F66\uFF0C\u522B\u9A91\u8FDB\u5BDD\u5BA4\u4E86\u3002","\u5E2E\u6211\u627E\u4E2A\u5783\u573E\u6876","\u770B\u6B65\u9053\u4E24\u65C1\uFF0C\u6905\u5B50\u8FB9\u4E0A\u6709\u4E24\u683C\u5206\u7C7B\u7BB1\u3002\u7A7A\u996E\u6599\u74F6\u53EF\u4EE5\u6295\u5230\u53EF\u56DE\u6536\u7269\u90A3\u4E00\u683C\u3002"],["\u5C0F\u6EE1","\u89C2\u9E1F\u5C0F\u7EC4",872,250.18,.25,1,"\u6211\u6765\u664F\u6E56\u8E72\u5929\u9E45\u3002\u81EA\u4ECE\u4E0A\u4E86\u6821\u5FBD\uFF0C\u5B83\u7684\u6863\u671F\u5C31\u5F88\u96BE\u7EA6\u4E86\u3002","\u6709\u4EC0\u4E48\u89C2\u5BDF\u8BC0\u7A8D\uFF1F","\u5148\u770B\u6C34\u9762\u7684\u5012\u5F71\u3002\u6D9F\u6F2A\u5F80\u54EA\u91CC\u6563\u5F00\uFF0C\u9E1F\u5927\u6982\u5C31\u4ECE\u54EA\u513F\u98DE\u8D70\u4E86\u3002","\u4E0A\u56DE\u89C1\u5230\u5B83\u4E86\u5417\uFF1F","\u89C1\u5230\u4E86\u3002\u6211\u95EE\u5B83\u4ECE\u664F\u6E56\u600E\u4E48\u53BB\u6E05\u6E56\uFF0C\u5B83\u7ED9\u6211\u6307\u4E86\u6761\u6C34\u8DEF\u3002"],["\u65B9\u6674","\u6821\u56ED\u5FD7\u613F\u8005",645.5,240.5,.135,3,"\u521A\u624D\u6709\u4EBA\u5728\u5510\u6556\u5E86\u697C\u524D\u95EE\u6211\uFF0C\u53BB\u5409\u5927\u600E\u4E48\u8D70\u3002\u6211\u95EE\u4ED6\u53BB\u54EA\u4E2A\u6821\u533A\u3002","\u4ED6\u8BF4\u54EA\u4E2A\uFF1F","\u4ED6\u8BF4\uFF0C\u5C31\u957F\u6625\u90A3\u4E2A\u3002\u54B1\u4FE9\u5BF9\u7740\u5730\u56FE\u7AD9\u4E86\u4E94\u5206\u949F\uFF0C\u6700\u540E\u51B3\u5B9A\u5148\u53BB\u5403\u996D\u3002","\u600E\u4E48\u7ED9\u6821\u56ED\u62CD\u5F20\u7167\uFF1F","\u6309\u76F8\u673A\u6309\u94AE\uFF0C\u62CD\u5F20\u4F60\u559C\u6B22\u7684\u98CE\u666F\u3002\u9009\u4FDD\u5B58\uFF0C\u5C31\u80FD\u5E26\u8D70\u4E00\u5F20\u6821\u56ED\u660E\u4FE1\u7247\u3002"]],vf=C3.map(([i,e,t,n,s,r,...a],o)=>({x:t,y:n,z:s,style:r,a:hr,id:"npc"+o,k:"talk",name:i,role:e,lines:a})),Wd=vf,A1=[["\u559D\u7A7A\u7684\u5851\u6599\u6C34\u74F6",0,"\u7A7A\u5851\u6599\u74F6\u53EF\u4EE5\u56DE\u6536\u518D\u5229\u7528\u3002"],["\u7528\u8FC7\u7684\u7EB8\u5DFE",1,"\u7528\u8FC7\u7684\u7EB8\u5DFE\u4E0D\u9002\u5408\u4F5C\u4E3A\u5E9F\u7EB8\u56DE\u6536\u3002"],["\u6E05\u7A7A\u7684\u6613\u62C9\u7F50",0,"\u94DD\u7F50\u53EF\u4EE5\u56DE\u6536\u518D\u52A0\u5DE5\u3002"],["\u5199\u5B8C\u7684\u65E7\u7B14\u8BB0\u7EB8",0,"\u5E72\u51C0\u7684\u7EB8\u5F20\u53EF\u4EE5\u56DE\u6536\u3002"],["\u6CBE\u4E86\u6CB9\u7684\u5305\u88C5\u7EB8",1,"\u88AB\u6CB9\u6C61\u6D78\u900F\u7684\u7EB8\u5F20\u5E94\u6295\u5165\u5176\u4ED6\u5783\u573E\u3002"]],E1=["\u8BA4\u8BC6\u4E00\u4F4D\u65B0\u670B\u53CB","\u5728\u957F\u6905\u4E0A\u6B47\u4E00\u4F1A","\u5B8C\u6210\u4E00\u6B21\u5206\u7C7B\u6295\u653E","\u62CD\u4E00\u5F20\u6821\u56ED\u660E\u4FE1\u7247"],qd=["\u521D\u89C1","\u5C0F\u61A9","\u62FE\u5149","\u7559\u5F71"],C1="jlu.sunny.log.v1";function P1(){try{return JSON.parse(localStorage.getItem(C1))||{}}catch{return{}}}var Vi={qianwei:"\u524D\u536B\u5357\u533A",chaoyang:"\u671D\u9633\u6821\u533A"};function I1(i){let e=i.get("campus");return i.has("tailor")||i.has("activity")||i.has("dorm")&&!e?"qianwei":e==="chaoyang"||!e&&i.has("floor")?"chaoyang":e==="qianwei"||i.has("view")?"qianwei":P1().spawnCampus==="chaoyang"?"chaoyang":"qianwei"}function L1(i,e){let t=[["\u5B8B\u6CBB\u5E73\u4F53\u80B2\u9986",-500.22,-306.62,-543.22,-303.25,.174],["\u5317\u82D1",-414,345,-430,450,.086],["\u524D\u536B\u4F53\u80B2\u9986",78.12,-58.93,92.34,-92.08,.149]];for(let n of t){let s=null;for(let r=0;!s&&r<44;r+=.5)for(let a=0;a<32;a++){let o=n[1]+r*kn(a*.19635),c=n[2]+r*Fn(a*.19635);if(e.isFree(o,c,.49)&&e.ground(o,c)>.06){s=[o,c];break}}s&&(n[1]=s[0],n[2]=s[1]),i.push(n)}i.push(zr)}function D1({ren:i,cam:e,scene:t,light:n,world:s,quality:r,high:a,getWorld:o,activate:c,overrideQuality:l}){let u=i.domElement,f=new Set,d=T1(),h=Object.assign({checks:[!1,!1,!1,!1],met:[],visited:[],cyVisited:[],cyLevels:[],bins:0,day:1,ink:!0},P1()),m=matchMedia("(prefers-reduced-motion: reduce)").matches,y=h.preferences=Ud(h.preferences,m);!l&&typeof h.high=="boolean"&&(a=h.high),(!Number.isInteger(h.day)||!no[h.day])&&(h.day=1);let g,p,x,v,_,w,M,b,S,A,E,T={x:zr[1],y:zr[2],yaw:0,pitch:0,active:null,target:null,seat:null,ink:h.ink,bikeLimit:Od(y),toast:ne,start:Tt,jump:ui,update:Rf},P=new Map,F=new G,C=h.life=qg(h.life),k=h.gear=ig(h.gear),V=null,N=R=>{V=R},O=c1({scene:t,cam:e,game:T,gear:k,getWorld:()=>s,getCollision:()=>v,setCollision:R=>{v=R},clearKeys:se,persist:te,toast:ne,chime:d.chime}),B=w1({l:C,people:Wd,panel:_e,html:qe,button:Re,close:we,status:Se,persist:te,toast:ne,chime:d.chime,goShop:vo,goNpc:Yc,startPhoto:()=>{we(),_i(!0)},inSouth:()=>!E&&!s.room,gear:k,actionTool:R=>z.action(R),tailor:()=>z.tailor(),ride:()=>T.riding,earn:()=>z.activitiesMenu()}),z=l1({gear:k,wallet:C,game:T,life:B,player:O,ico:fr,change:In,close:we,toast:ne,html:qe,button:Re,panel:_e,onEnd:N,stand:it,clearKeys:se,warp:sa,persist:te,status:Se,chime:d.chime,getWorld:()=>s,getCollision:()=>v,camera:_i,map:Xn,visitDoor:I,nearestBlock:U,reduced:m,canOpen:()=>!Ie("boot")&&!X&&!he&&!We,open:()=>{se(),O.brake(),X="wheel",document.body.classList.add("modal")}}),W=0,$=!1,oe=null;function Y(R){c(R),s=R,{data:g,places:p,people:x,collision:v,views:_,prepare:w,hosts:M}=s,!s.level&&!s.room&&(v=s.parking(T.bikeLimit)),E=s.id==="chaoyang",b=s.room?s.atlas:s.level?b1(s):s.atlas??=zd(p,g,M,_,[...s.entries,...E?[]:Ls]),s.room==="dorm"&&(k.home[s.id]=s.roomKey,te()),S=s.room?s.roomPoints:s.level?[]:[...M,...p.places,...s.entries,...E?[]:[...Us,...Ls]],A=E?h.cyVisited:h.visited,T.views=_,T.target=null,ut=-10;for(let D of P.values())D.remove();P.clear(),Ie("campusName").textContent=Vi[s.id]+"\u3000\u5207\u6362 \u21C4",Ie("directory").hidden=!E||!!s.room,Ie("exitFloor").hidden=!(s.level||s.room),Ie("mapButton").title=s.room?"\u5BA4\u5185\u5BFC\u89C8 M":s.level?"\u697C\u5C42\u5BFC\u89C8 M":"\u6821\u56ED\u5730\u56FE M",Ie("mapButton").setAttribute("aria-label",Ie("mapButton").title),Ie("map").title=Ie("mapButton").title,Se()}let J=h.day,X="",he=!1,ee=Za,ge=.135,de=0,ie=0,Ee=0,De=0,fe=0,Me=null,Xe=null,ut=0,ze="",Ue=0,Qe=!1,je,Ye=null,We=!1,K=0,Pt=0,ft=0,ht=R=>Number.isInteger(R)&&R>=0&&R<_.length,Le=()=>h.spawnCampus==="chaoyang"?"chaoyang":"qianwei",St=()=>E?ht(h.cySpawn)?h.cySpawn:0:ht(h.spawn)?h.spawn:Za,Je=()=>s.id===Le()?_[St()][0]:Vi[Le()],et=()=>In(Le(),null,()=>St());function U(){if(s.level)return s.blocks.find(D=>D.id===s.level.building);let R=D=>un(D.door[0]-T.x,D.door[1]-T.y);return un(T.x-_[0][1],T.y-_[0][2])<36?s.blocks[0]:s.blocks.reduce((D,j)=>R(j)<R(D)?j:D)}function I(R){let D=Wg(R);return s.level?.building===R.id&&(D.yaw+=hr,D.pitch=-.045),In("chaoyang",null,()=>D,R.name+" \xB7 \u697C\u524D")}function Z(R,D=-1){In("chaoyang",R.id,()=>wd(s,D),R.title)}function ve(R=U()){x1({world:s,game:T,block:R,html:qe,button:Re,panel:_e,enter:Z,visitDoor:I})}function ce(){_e("campuses","\u5409\u6797\u5927\u5B66\u3000 /\u3000 \u6821\u56ED\u6F2B\u6E38","\u5207\u6362\u6821\u533A","\u201C\u6211\u5230\u5409\u5927\u95E8\u53E3\u4E86\u3002\u201D\u3000\u201C\u884C\uFF0C\u54B1\u4FE9\u5148\u5BF9\u4E00\u4E0B\u6821\u533A\u3002\u201D");for(let[R,D]of Object.entries(Vi)){let j=s.id===R,Q=R==="chaoyang"?"\u5730\u8D28\u5BAB\u4E3B\u533A \xB7 \u697C\u5C42\u6F2B\u6E38":"\u65E5\u65B0\u697C \xB7 \u4E94\u6708\u82B1\u5E7F\u573A \xB7 \u664F\u6E56";Re("<div>"+D+(j?"\u3000\xB7\u3000\u5F53\u524D":"")+"<small>"+Q+"</small></div>",()=>j?we():In(R,null,()=>St()),j).classList.add("campusCard")}E&&Re("\u6253\u5F00\u697C\u5C42\u5BFC\u89C8",()=>ve()),qe('<small class="hint">\u5207\u6362\u6821\u533A\u4E0D\u4F1A\u66F4\u6539\u51FA\u751F\u70B9\u3002\u6309 R \u53EF\u56DE\u5230'+Je()+"\u3002</small>")}function Te(R){let D=qe('<div class="campusTabs" role="group" aria-label="\u6821\u533A"></div>');for(let[j,Q]of Object.entries(Vi)){let re=Re(Q,()=>{j!==s.id&&!We&&R(j)},!1,D);re.dataset.campus=j,re.setAttribute("aria-pressed",String(j===s.id))}return D}let Pe=null;function te(){try{return localStorage.setItem(C1,JSON.stringify(h)),!0}catch{return!1}}function ne(R){Ie("toast").hidden=!1,Ie("toast").textContent=R,clearTimeout(je),je=setTimeout(()=>Ie("toast").hidden=!0,2600)}function Se(){let R=B.hud();if(oe=!E&&!s.room&&R?B.waypoint():null,Ie("course").hidden=!oe,s.room){Ie("total").textContent=s.room==="tailor"?"\u65E5\u65B0\u697C \xB7 \u4E00\u5C42":"\u56DB\u4EBA\u5BDD \xB7 01 \u5E8A",Ie("todo").textContent=s.room==="tailor"?"\u8BD5\u7A7F\u4E0E\u6362\u88C5":"\u8863\u67DC \u7535\u8111 \u4E0A\u94FA",Ie("book").classList.remove("dot");return}if(E){Ie("total").textContent=s.level?s.level.title:"\u671D\u9633\u6821\u533A\u3000\xB7\u3000\u5730\u8D28\u5BAB\u4E3B\u533A",Ie("todo").textContent=s.level?"\u6362\u697C\u5C42\u6216\u623F\u95F4":"\u63A2\u7D22\u624B\u8BB0\u3000"+h.cyLevels.length+" / "+s.levels.length+" \u5C42",Ie("book").classList.remove("dot");return}let D=h.checks.filter(Boolean).length,j=h.checks.indexOf(!1);Ie("total").textContent="\u6674\u65E5\u624B\u8BB0\u3000"+D+" / 4",Ie("todo").textContent=j<0?"\u6536\u96C6\u4E94\u4F4D\u540C\u5B66\u7684\u6545\u4E8B":E1[j],j<0&&M.every(Q=>h.met.includes(Q.id))&&(Ie("todo").textContent="\u624B\u8BB0\u5DF2\u96C6\u9F50 \xB7 \u81EA\u7531\u6F2B\u6E38"),R&&(Ie("total").textContent=R[0],Ie("todo").textContent=R[1]),Ie("book").classList.toggle("dot",D<4)}function H(R){h.checks[R]||(h.checks[R]=!0,C.coins+=3,d.chime(),ne("\u83B7\u5F97\u300C"+qd[R]+"\u300D\u5370\u7AE0\u3000+3 \u6674\u65E5\u5E01"),Se()),te()}function le(R){J=R,h.day=R,n.time(J),Ie("time").textContent=no[R],te()}function se(){f.clear(),De=fe=0,Me=null,Xe=null,Ie("stick").firstElementChild.style.transform="none"}function we(){V?.(),V=null,T.active&&(T.yaw=Pt,T.pitch=ft),Pe=null,Ie("close").hidden=!1,X="",T.active=null,Ye=null,Ie("shade").hidden=!0,document.body.classList.remove("modal"),Ie("content").innerHTML="",se()}function xe(){We||(X==="spawn"?Pe?.():we())}function _e(R,D,j,Q="",re=""){V?.(),V=null,O.brake(),document.pointerLockElement&&document.exitPointerLock(),se(),X=R,Ie("shade").hidden=!1,Ie("shade").classList.toggle("talking",re==="talk"),document.body.classList.add("modal"),Ie("sheet").className=re,Ie("content").innerHTML="<small>"+D+'</small><h2 id="heading">'+j+"</h2>"+(Q?"<p>"+Q+"</p>":""),Ie("sheet").scrollTop=0}function Re(R,D,j=!1,Q=Ie("content")){let re=document.createElement("button");return re.innerHTML=R+(Q===Ie("content")?fr("next"):""),re.onclick=D,j&&re.classList.add("hot"),Q.append(re),re}function qe(R){return Ie("content").insertAdjacentHTML("beforeend",R),Ie("content").lastElementChild}function Ae(R,D=0){T.active||(Pt=T.yaw,ft=T.pitch),T.active=R.id,Ye=R,_e("talk",R.role+"\u3000\xB7\u3000"+(R.landmark||_[M.indexOf(R)][0]),R.name,R.lines[D],"talk"),h.met.includes(R.id)||h.met.push(R.id),H(0),Se(),E||B.talkOptions(R);for(let j of[1,3])j+1!==D&&Re(R.lines[j],()=>Ae(R,j+1),D===0&&j===1);Re("\u56DE\u5934\u89C1",()=>{T.yaw=Pt,T.pitch=ft,we()})}function Ke(R=""){let[D,j,Q]=A1[h.bins%A1.length];_e("bin","\u6821\u56ED\u5206\u7C7B\u7BB1\u3000 /\u3000 \u5DF2\u6295\u653E "+h.bins+" \u4EF6",D,R||"\u8FD9\u4EF6\u7269\u54C1\u8BE5\u6295\u54EA\u4E00\u683C\uFF1F\u653E\u5FC3\uFF0C\u7B54\u9519\u53EF\u4EE5\u91CD\u6765\uFF0C\u5206\u7C7B\u7BB1\u4E0D\u8BB0\u5E73\u65F6\u5206\u3002"),["\u53EF\u56DE\u6536\u7269","\u5176\u4ED6\u5783\u573E"].forEach((re,me)=>Re(re,()=>{if(me!==j)return Ke("\u8FD9\u9898\u53EF\u4EE5\u5F53\u573A\u8865\u8003\u3002"+Q);h.bins++,H(2),d.chime(),_e("bin","\u5206\u7C7B\u6B63\u786E\u3000 /\u3000 \u5DF2\u6295\u653E "+h.bins+" \u4EF6","\u5DF2\u653E\u5165"+re,Q),Re("\u7EE7\u7EED\u6563\u6B65",we,!0),Re("\u518D\u5206\u4E00\u4EF6",()=>Ke())},me===0))}function it(){if(!T.seat)return;let R=T.seat;T.x=R.ox,T.y=R.oy,T.yaw=R.oa,T.pitch=R.op,T.seat=null,T.target=null,Ye=null,Ie("seatbar").hidden=!0,se()}function Fe(R){if(X||he||We)return;if(T.riding)return O.dismount();if(T.bed)return z.down();if(T.seat)return it();if(!R)return;if(R.label)return z.point(R);if(R.k==="shop")return mr(R);if(R.k==="door")return Z(s.levels.find(Q=>Q.building===R.block.id&&Q.num===1)||s.levels.find(Q=>Q.building===R.block.id));if(R.k==="stairs")return ve();if(R.name)return Ae(R);if(R.k==="bin")return Ke();let D=kn(R.a),j=Fn(R.a);T.seat={angle:R.a,level:R.z,ox:T.x,oy:T.y,oa:T.yaw,op:T.pitch},T.x=R.x-.01*D-j*R.offset,T.y=R.y-.01*j+D*R.offset,T.yaw=K=R.a,T.pitch=-.043,ge=R.z,se(),Ie("seatbar").hidden=!1,h.checks[1]&&ne("\u53CC\u817F\u4E0B\u8BFE\u4E86\uFF0C\u5750\u4F1A\u513F\u3002"),H(1)}function Tt(R,D){if(Y(s),s.room)return ui(s.entry),D.has("outfit")&&z.closet(),-1;if(s.level)return ui(wd(s,D.has("room")?Number(D.get("room")):-1)),-1;let j=ht(R)?R:St(),Q=D.get("shop"),re=!E&&R===Za&&(/^[0-8]$/.test(Q)?Us[+Q].landing:Cg(D.get("shops"),innerWidth/innerHeight,v)),me=s.entries.find(pe=>pe.id===D.get("door"));if(me)ui(me.landing);else if(D.has("bike")){ui(j);let pe=O.nearby(!0),Ce=pe&&pf(pe,v);Ce&&ui(Ce)}else re?ui(re):ht(R)||D.has("campus")||D.has("floor")||ht(E?h.cySpawn:h.spawn)||D.has("outfit")||D.has("activity")?ui(j):Yt(!0);D.has("outfit")&&z.closet();let ye=D.get("activity");return["wave","pairs","lan"].includes(ye)&&requestAnimationFrame(()=>z.join(ye)),j}function Yt(R=!1,D=null){if(!D){T.riding&&O.dismount(),T.bed&&z.down();let{x:Ce,y:ue,yaw:ke,pitch:nt,seat:at}=T;if(D={id:s.id,floor:s.roomKey||s.level?.id,pose:{x:Ce,y:ue,yaw:ke,pitch:nt,seat:at},previous:X},it(),s.level||s.room)return In(s.id,null,null,Vi[s.id],()=>Yt(R,D))}_e("spawn","\u6674\u65E5\u624B\u8BB0\u3000 /\u3000 \u5409\u6797\u5927\u5B66",R?"\u4ECA\u5929\u4ECE\u54EA\u513F\u51FA\u53D1\uFF1F":"\u66F4\u6539\u51FA\u751F\u70B9","","spawn"),Ie("close").hidden=R,R||(Pe=()=>{function Ce(){we();let{x:ue,y:ke,seat:nt}=D.pose;Object.assign(T,D.pose),ge=nt?nt.level:v.ground(ue,ke),de=nt?1:0,Ie("seatbar").hidden=!nt,ut=-10,n.refresh(),D.previous==="map"?Xn():D.previous==="settings"&&Kc()}D.id===s.id&&!D.floor?Ce():In(D.id,D.floor,null,Vi[D.id],Ce)}),Te(Ce=>In(Ce,null,null,Vi[Ce],()=>Yt(R,D)));let j=qe('<div id="spawnOptions" role="group" aria-label="\u51FA\u751F\u70B9\u9884\u89C8"></div>'),Q=St(),re=_.map(([Ce],ue)=>Re('<span aria-hidden="true">'+(ue+1)+"</span>"+Ce,()=>pe(ue),!1,j)),me=qe('<p id="spawnAside"></p>'),ye=Re("",async()=>{if(We)return;h.spawnCampus=s.id,E?h.cySpawn=Q:h.spawn=Q;let Ce=te();await Bs(Q),Ce||ne("\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u51FA\u751F\u70B9\uFF0C\u672C\u6B21\u6F2B\u6E38\u4ECD\u53EF\u4F7F\u7528\u3002")},!0);ye.id="spawnConfirm",qe('<small class="hint">\u51FA\u751F\u70B9\u4FDD\u5B58\u5728\u672C\u673A\u3002\u518D\u6B21\u8FDB\u5165\u6216\u6309 R \u65F6\u56DE\u5230\u8FD9\u91CC\u3002</small>');function pe(Ce){Q=Ce,re.forEach((ue,ke)=>ue.setAttribute("aria-pressed",String(ke===Ce))),me.textContent=u1(_[Ce][0]),ye.innerHTML="\u4ECE"+_[Ce][0]+"\u51FA\u53D1"+fr("next"),sa(Ce)}pe(Q),Ie("heading").tabIndex=-1,Ie("heading").focus({preventScroll:!0})}function Xn(R=!1){if(s.room&&R!==!0)return z.roomMenu();if(s.level)return ve();_e("map",Vi[s.id]+"\u3000 /\u3000 \u53CC\u817F\u653E\u5047\uFF0C\u81EA\u7531\u4F20\u9001","\u6821\u56ED\u5730\u56FE","","wide");let D=Te(nt=>In(nt,null,()=>St()));E?Re("\u697C\u5C42\u5BFC\u89C8 \u2197",()=>ve(),!1,D):Re("\u65E5\u65B0\u697C\u901B\u5E97",B.directory,!1,D);let j=qe('<div class="zoomBar"><button aria-label="\u7F29\u5C0F\u5730\u56FE">\u2212</button><button aria-label="\u91CD\u7F6E\u5730\u56FE">1\xD7</button><button aria-label="\u653E\u5927\u5730\u56FE">\uFF0B</button></div>'),Q=qe('<div class="mapTools"><div id="mapHint" role="status">\u70B9\u9009\u4F4D\u7F6E\u4F20\u9001\uFF0C\u653E\u5927\u540E\u53EF\u62D6\u52A8\u5730\u56FE\u3002</div></div>'),re=Ie("mapHint");Re(fr("flag")+" \u66F4\u6539\u51FA\u751F\u70B9",()=>Yt(),!1,Q).id="spawnChange";let me=qe('<canvas id="atlas" aria-label="\u70B9\u51FB\u5730\u56FE\u9009\u62E9\u4F20\u9001\u4F4D\u7F6E" width="1680" height="1096"></canvas>'),ye=s.outdoor||s,pe=ye.atlas??=zd(p,g,ye.hosts,_,[...ye.entries,...E?[]:Ls]),Ce=s.roomDoor?.landing||T;pe.big(me,Ce.x,Ce.y,Ce.yaw,Bs,xo,j,re);let ue=qe('<div class="list" id="shortcuts"></div>');_.forEach(([nt,at,ct],Et)=>Re(Et+1+"\u3000"+nt,()=>Bs(Et),un(at-T.x,ct-T.y)<13,ue));let ke=qe('<div class="lifePair"></div>');Re("\u5BDD\u5BA4\u94A5\u5319",z.residences,!1,ke),Re("\u670D\u88C5\u5E97",z.tailor,!1,ke),Re("\u793E\u56E2\u6D3B\u52A8",z.activitiesMenu,!1,ke),qe('<small class="hint">\u7EFF\u70B9\u662F\u516C\u5BD3\u5165\u53E3\uFF0C\u7EA2\u70B9\u662F\u670D\u88C5\u5E97\uFF0C\u653E\u5927\u53EF\u67E5\u770B\u3002\u6570\u5B57 1\u2013'+_.length+" \u4E5F\u53EF\u5FEB\u901F\u524D\u5F80\u5730\u6807\u3002</small>")}function ia(){if(E){let D=new Set(s.levels.filter(j=>h.cyLevels.includes(j.id)).map(j=>j.building));_e("book","\u671D\u9633\u6821\u533A\u3000 /\u3000 \u5730\u8D28\u5BAB\u4E3B\u533A","\u6674\u65E5\u624B\u8BB0","\u5DF2\u8D70\u8BBF "+D.size+" / "+s.blocks.length+" \u680B\u697C\uFF0C\u63A2\u7D22 "+h.cyLevels.length+" / "+s.levels.length+" \u5C42\u3002"),Re("\u80CC\u5305\u4E0E\u6821\u56ED\u6545\u4E8B",()=>B.bag());for(let j of s.blocks.filter(Q=>D.has(Q.id))){let Q=s.levels.filter(re=>re.building===j.id&&h.cyLevels.includes(re.id)).map(re=>re.label);Re(j.name+"\u3000"+Q.join(" \xB7 "),()=>ve(j))}Re("\u6253\u5F00\u697C\u5C42\u5BFC\u89C8",()=>ve(),!0),Re("\u5207\u6362\u6821\u533A",ce);return}_e("book","\u6563\u6B65\u8BB0\u5F55\u3000 /\u3000 \u81EA\u52A8\u4FDD\u5B58\u4E8E\u672C\u673A","\u6674\u65E5\u624B\u8BB0",h.checks.every(Boolean)?"\u56DB\u679A\u5370\u7AE0\u90FD\u9F50\u4E86\u3002\u606D\u559C\uFF0C\u4F60\u5728\u5409\u5927\u4FEE\u5B8C\u4E86\u300A\u6563\u6B65\u300B\u8FD9\u95E8\u8BFE\u3002":"\u4ECA\u5929\u5C31\u56DB\u4EF6\u5C0F\u4E8B\uFF0C\u4EFB\u9009\u987A\u5E8F\u3002\u4E0D\u70B9\u540D\uFF0C\u4E0D\u8BA1\u7EE9\u70B9\u3002");let R=qe('<div class="lifeTabs"></div>');Re("\u80CC\u5305 \xB7 "+C.coins+" \u5E01",()=>B.bag(),!1,R),Re("\u6821\u56ED\u6545\u4E8B",()=>B.story(),!1,R),Re("\u65E5\u65B0\u901B\u5E97",B.directory,!1,R),qe('<div class="list" style="justify-content:space-around;margin:15px 0">'+qd.map((D,j)=>'<span class="stamp '+(h.checks[j]?"":"off")+'">'+D[0]+"</span>").join("")+"</div>"),E1.forEach((D,j)=>qe('<div class="line '+(h.checks[j]?"ok":"")+'"><b>'+D+"</b><span>"+(h.checks[j]?"\u2713 "+qd[j]:["\u627E\u5934\u9876\u5E26\u5BF9\u8BDD\u6846\u7684\u540C\u5B66","\u9760\u8FD1\u6728\u6905\u6309 E","\u9760\u8FD1\u53CC\u8272\u5206\u7C7B\u7BB1","\u70B9\u51FB\u9876\u680F\u76F8\u673A"][j])+"</span></div>")),qe("<p>\u5DF2\u7ED3\u8BC6 "+M.filter(D=>h.met.includes(D.id)).length+" / 5 \u4EBA\u3000\xB7\u3000\u5230\u8BBF "+h.visited.length+" / "+_.length+" \u5904\u3000\xB7\u3000\u6295\u653E "+h.bins+" \u4EF6<br>"+M.filter(D=>h.met.includes(D.id)).map(D=>D.name).join("\u3000")+"</p>"),Re("\u5C55\u5F00\u6821\u56ED\u5730\u56FE",Xn,!0)}function go(R,D){if(R==="limit"){let j=Od({limit:D});if(!s.level&&!s.room){let Q=O.collision(j),re=T.seat?.ox??T.x,me=T.seat?.oy??T.y;if(T.riding&&j>T.bikeLimit&&!Oc(Q,re,me,T.yaw))return"\u5355\u8F66\u79BB\u8F66\u4F4D\u592A\u8FD1\uFF0C\u9A91\u5F00\u4E00\u70B9\u518D\u8BD5\u3002";if(j>T.bikeLimit&&v.isFree(re,me)&&!Q.isFree(re,me))return"\u4F60\u6B63\u7AD9\u5728\u505C\u8F66\u4F4D\u4E0A\uFF0C\u8BF7\u79FB\u5F00\u51E0\u6B65\u518D\u589E\u52A0\u8F66\u8F86\u3002";v=Q}T.bikeLimit=j}else R==="day"?le(D):R==="quality"?r(h.high=a=D):R==="ink"?h.ink=T.ink=D:R==="fps"?Ie("debug").hidden=!D:R==="volume"&&d.volume(D)}function Kc(){_e("settings","\u6674\u65E5\u624B\u8BB0\u3000 /\u3000 \u6E38\u620F\u9009\u9879","\u6F2B\u6E38\u8BBE\u7F6E","","settings"),m1({prefs:y,reduced:m,html:qe,button:Re,times:no,day:J,high:a,ink:()=>T.ink,apply:go,persist:te}),Re("\u5207\u6362\u89C6\u89D2\u3000"+(k.third?"\u7B2C\u4E09\u4EBA\u79F0":"\u7B2C\u4E00\u4EBA\u79F0")+"\u3000V",()=>{we(),O.toggleView()}),Re("\u5207\u6362\u6821\u533A\u3000"+Vi[s.id],ce),Re("\u56DE\u5230\u51FA\u751F\u70B9\u3000"+Je(),et),Re("\u66F4\u6539\u51FA\u751F\u70B9",()=>Yt()),qe('<details class="prefHelp"><summary>\u64CD\u4F5C\u8BF4\u660E</summary><small class="hint">\u62D6\u52A8\u6216\u9501\u5B9A\u9F20\u6807\u8F6C\u5411\uFF0CWASD \u79FB\u52A8\uFF0CShift \u8DD1\u6B65\u3002Tab \u9053\u5177\u8F6E\u76D8\uFF0CV \u5207\u6362\u89C6\u89D2\uFF0CL \u624B\u7535\u7B52\u3002\u9760\u8FD1\u5355\u8F66\u6309 E \u501F\u8FD8\uFF0CA D \u8F6C\u5411\u3001\u7A7A\u683C\u5239\u8F66\u3002\u9760\u8FD1\u516C\u5BD3\u6309 E \u8FDB\u5BDD\u5BA4\uFF0C\u65E5\u65B0\u697C\u5317\u95E8\u53EF\u8FDB\u670D\u88C5\u5E97\u3002E \u4E92\u52A8\uFF0C\u70B9\u5E97\u62DB\u53EF\u5230\u67DC\u53F0\u70B9\u5355\uFF0CB \u80CC\u5305\u3001\u6545\u4E8B\u4E0E\u901B\u5E97\uFF0CC \u5207\u6362\u6821\u533A\uFF0CF \u697C\u5C42\u5BFC\u89C8\uFF0CM \u5730\u56FE\uFF0CJ \u624B\u8BB0\uFF0CP \u62CD\u7167\uFF0CR \u56DE\u51FA\u751F\u70B9\uFF0CEsc \u9000\u51FA\u3002\u624B\u673A\u7528\u5DE6\u4FA7\u6447\u6746\u79FB\u52A8\uFF0C\u53F3\u4FA7\u6ED1\u52A8\u8F6C\u5411\u3002<br>\u6821\u56ED\u6309\u6A21\u578B\u4F30\u7ED8\uFF0C\u4EBA\u7269\u548C\u6545\u4E8B\u5747\u4E3A\u865A\u6784\u3002</small></details>')}function bo(){!he||T.riding||T.bed||T.seat||(T.selfie=!T.selfie,Ie("selfie").setAttribute("aria-pressed",T.selfie),Ie("selfie").textContent=T.selfie?"\u770B\u98CE\u666F":"\u81EA\u62CD")}function _i(R){Ie("selfie").hidden=!!(T.riding||T.bed||T.seat),Ie("selfie").setAttribute("aria-pressed","false"),Ie("selfie").textContent="\u81EA\u62CD",T.selfie=!1,he=R,se(),document.body.classList.toggle("photo",R),Ie("snap").hidden=!R,document.pointerLockElement&&document.exitPointerLock()}function Xi(){if(!he||Qe)return;Qe=!0;let R=document.createElement("canvas"),D=R.getContext("2d");R.width=u.width,R.height=u.height+Math.round(R.width*.085);let j=Dc[C.frame-1];D.fillStyle=j?.color||"#fff8e8",D.fillRect(0,0,R.width,R.height),D.drawImage(u,0,0),D.textBaseline="middle",D.fillStyle=j?"#ffe3a1":"#233941",D.font="600 "+R.width*.029+"px system-ui",D.fillText(j?.caption||"\u6674\u65E5\u624B\u8BB0\u3000/\u3000"+Ie("spot").textContent,R.width*.035,u.height+R.width*.042,R.width*.55),D.textAlign="right",D.font=R.width*.02+"px system-ui",D.fillText("\u5409\u6797\u5927\u5B66 \xB7 "+Vi[s.id]+"\u3000"+no[J],R.width*.96,u.height+R.width*.043);let Q=R.toDataURL("image/jpeg",.95);_i(!1),H(3),_e("picture","\u7167\u7247\u3000 /\u3000 "+no[J],"\u6821\u56ED\u660E\u4FE1\u7247","\u8FD9\u5F20\u53EF\u4EE5\u53D1\u7ED9\u5BA4\u53CB\uFF0C\u8BC1\u660E\u4F60\u771F\u7684\u51FA\u95E8\u4E86\u3002","wide"),qe('<img src="'+Q+'" alt="\u4F60\u7684\u6821\u56ED\u660E\u4FE1\u7247">');let re=Wd[0];F.set(re.x,re.z+1.5,-re.y).project(e),B.photoResult(!E&&yi(re,T)<14&&F.z>0&&F.z<1&&Math.abs(F.x)<.89&&Math.abs(F.y)<.87&&v.clear(T.x,T.y,re.x,re.y),Q),qe('<a href="'+Q+'" download="\u6674\u65E5\u624B\u8BB0-'+Ie("spot").textContent+'.jpg">\u4FDD\u5B58\u5230\u8BBE\u5907 \u2193</a>'),Re("\u518D\u62CD\u4E00\u5F20",()=>{we(),_i(!0)}),Qe=!1}function xo(R,D){let j=(me,ye)=>M.some(pe=>un(pe.x-me,pe.y-ye)<.82)||x.positions.some(pe=>un(pe.x-me,pe.y-ye)<pe.r+.47)||g.props.some(pe=>pe[8]==="people"&&un(pe[1]-me,pe[2]-ye)<.7),Q=s.outdoor||s,re=Rc(Q.parking(T.bikeLimit),R,D,j);return re&&(re.yaw=re.adjusted&&un(D-re.y,R-re.x)>2?us(D-re.y,R-re.x):T.yaw,re.pitch=re.adjusted?.095:-.018,Bs(re)),re}function Bs(R){let D=Number.isInteger(R)?_[R][0]:R.title||"\u6674\u65E5\u624B\u8BB0";return In(s.id,null,()=>R,D)}async function vo(R){We||(await In("qianwei",null,()=>R.landing,R.name),!E&&!X&&Hd(R,T,v)<1/0&&B.shop(R))}function mr(R){E||s.room||T.seat||T.riding||X||he||We||(yi(R,T)<=gf&&v.clear(T.x,T.y,R.x,R.y)?B.shop(R):vo(R))}function Yc(R){let D=Wd[R];return In("qianwei",null,()=>{let[,j,Q]=_[R],re=us(Q-D.y,j-D.x);for(let me of[2.95,3.6,2.35])for(let ye=0;ye<24;ye++){let pe=re+(ye%2?-1:1)*Math.ceil(ye/2)*hr/12,Ce=D.x+me*kn(pe),ue=D.y+me*Fn(pe);if(v.isFree(Ce,ue,.45)&&v.clear(Ce,ue,D.x,D.y)&&!x.positions.some(ke=>un(ke.x-Ce,ke.y-ue)<ke.r+.55))return{x:Ce,y:ue,yaw:pe+hr,pitch:-.105}}return R},D.name+" \xB7 "+["\u4E94\u6708\u82B1\u5E7F\u573A","\u4E2D\u5FC3\u56FE\u4E66\u9986","\u4E2D\u8F74\u6797\u836B\u9053","\u664F\u6E56\u6808\u9053","\u5510\u6556\u5E86\u697C"][R])}let yo=new lc;function gr(R,D){if(s.level||s.room||T.seat||T.riding||X||he||We||document.pointerLockElement)return;yo.setFromCamera({x:2*R/innerWidth-1,y:1-2*D/innerHeight},e);let{direction:j,origin:Q}=yo.ray;for(let pe of s.entries){if(pe.k!=="dorm"||yi(T,pe)>22)continue;let Ce=kn(pe.landing.yaw),ue=Fn(pe.landing.yaw),ke=j.x*Ce-j.z*ue;if(ke<.085)continue;let nt=((pe.x-Q.x)*Ce+(pe.y+Q.z)*ue)/ke,at=Q.x+nt*j.x-pe.x,ct=-Q.z-nt*j.z-pe.y,Et=Q.y+nt*j.y-pe.z;if(nt>0&&nt<26&&Et>-.18&&Et<2.54&&Math.abs(at*ue-ct*Ce)<1.18&&v.clear(T.x,T.y,pe.x,pe.y))return yi(T,pe)<=pe.radius?z.point(pe):In(s.id,null,()=>pe.landing,pe.title+" \xB7 \u697C\u524D")}if(E)return;let re=null,me=46;for(let pe of Us){let Ce=kn(pe.a),ue=Fn(pe.a),ke=Ce*j.x-ue*j.z;if(ke>=-.07)continue;let nt=((pe.x-Q.x)*Ce+(pe.y+Q.z)*ue)/ke;if(nt<=0||nt>=me||Q.y+nt*j.y<.15||Q.y+nt*j.y>4.27)continue;let at=Q.x+nt*j.x,ct=-Q.z-nt*j.z,Et=[1.76,1.76,1.76,1.76,1.21,1.21,5.59,4.66,6.5275][pe.index],Ne=(ct-pe.y)*Ce-(at-pe.x)*ue-(pe.index===8?2.41:0);Math.abs(Ne)>Et||!v.clear(T.x,T.y,at,ct)||(re=pe,me=nt)}if(re)return mr(re);let ye=s.entries.find(pe=>pe.k==="tailor");if(ye){let pe=kn(ye.landing.yaw),Ce=Fn(ye.landing.yaw),ue=((ye.x-Q.x)*pe+(ye.y+Q.z)*Ce)/(j.x*pe-j.z*Ce),ke=Q.x+ue*j.x-ye.x,nt=-Q.z-ue*j.z-ye.y,at=Q.y+ue*j.y;if(ue>0&&ue<46&&at>.13&&at<4.1&&Math.abs(ke*Ce-nt*pe)<4.24&&v.clear(T.x,T.y,ye.x,ye.y)){if(yi(T,ye)<ye.radius)return z.tailor();In(s.id,null,()=>ye.landing,"\u65E5\u65B0\u697C \xB7 \u6674\u65E5\u8863\u820D")}}}async function In(R,D,j,Q=Vi[R],re){if(We)return;We=!0,se(),Ie("toast").hidden=!0,clearTimeout(je);let me=Ie("veil"),ye=ue=>new Promise(ke=>setTimeout(ke,ue)),pe=matchMedia("(prefers-reduced-motion: reduce)").matches,Ce=async(ue,ke,nt)=>{if(pe||!me.animate){me.style.opacity=ke;return}let at=me.animate([{opacity:ue},{opacity:ke}],{duration:nt,easing:"ease-in-out",fill:"forwards"});await at.finished.catch(()=>{}),me.style.opacity=ke,at.cancel()};try{document.pointerLockElement&&document.exitPointerLock(),Ie("destination").textContent=Q,Ie("travelAside").textContent=f1(s.id,R,D,Q),me.hidden=!1;let[ue]=await Promise.all([o(R,D),Ce(0,1,155)]);if(O.fresh(),T.bed&&z.down(),ue!==s&&Y(ue),j){let ke=j();ui(ke),await Promise.race([w(T.x,T.y),ye(460)]),ke.adjusted&&ne("\u5DF2\u843D\u5728\u9644\u8FD1\u7684\u53EF\u901A\u884C\u5730\u9762")}else re();await new Promise(ke=>requestAnimationFrame(()=>requestAnimationFrame(ke))),await Ce(1,0,290)}catch(ue){console.error(ue),ne("\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5"),X&&(Ie("content").querySelector(".loadError")?.remove(),qe('<p class="loadError">\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002</p>'))}finally{me.hidden=!0,me.style.opacity=0,We=!1,se()}}function ui(R){we(),it(),_i(!1),sa(R),s.level&&!h.cyLevels.includes(s.level.id)&&(h.cyLevels.push(s.level.id),te(),Se()),ht(R)&&!A.includes(R)&&(A.push(R),te())}function sa(R){let D=Number.isInteger(R),[,j,Q,re,me,ye]=D?_[R]:[null,R.x,R.y,R.x+kn(R.yaw),R.y+Fn(R.yaw),R.pitch];if(T.x=j,T.y=Q,T.pitch=X==="spawn"&&D?Math.max(-.07,ye-(innerHeight>innerWidth?.231:.169)):ye,T.yaw=us(me-Q,re-j),s.level?.id==="I01F02"&&s.inside.roomAt(j,Q)===0&&innerWidth<innerHeight&&(T.yaw+=.19),!E&&D&&R===5&&innerWidth<innerHeight&&(T.yaw=us(-299.56-Q,-515.79-j)-.018,T.pitch=X==="spawn"?-.147:.16),D&&innerWidth<innerHeight){let pe=Math.min(1,Math.max(0,(.8-innerWidth/innerHeight)/.32));E?(T.yaw+=([0,-.058,.094,0,.053,.034,.077][R]||0)*pe,(R===2||R===4)&&(T.pitch=Math.min(T.pitch,.21))):(R===1&&(T.yaw-=.11),R===7&&(T.yaw+=.065*pe),R===8&&(T.yaw-=.028*pe))}if(!E&&D&&R!==1&&M[R]&&innerWidth/innerHeight<.93){let pe=M[R],Ce=us(pe.y-Q,pe.x-j);T.yaw=Ce-Math.sign(us(Fn(Ce-T.yaw),kn(Ce-T.yaw)))*.096,T.pitch=-.039}ge=v.ground(j,Q),T.target=null,de=Ee=Ue=0,ut=-10,n.refresh()}function Ef(R){let{x:D,y:j,yaw:Q,pitch:re,seat:me}=T,ye=new Set,pe=T.third?new G(D,ge+1.27,-j).project(e):null;function Ce(be){let Ve=(be.x+1)*innerWidth*.5;if(!pe||Math.abs(be.y-pe.y)>.416)return Ve;let vt=(pe.x+1)*innerWidth*.5,dt=Math.max(58,Math.min(115,innerHeight*.154));return Math.abs(Ve-vt)<dt?vt+(Ve<vt-18?-dt:dt):Ve}let ue=null,ke=1e6,nt=oe,at=[],ct=!me&&!T.bed&&!T.riding&&!he&&!X&&!We,Et=ct?O.nearby():null;for(let be of ct?Et?[...S,Et]:S:[]){let Ve=yi(be,T);if(be.label){if(Ve>(be.range||10))continue;let vn=(kn(Q)*(be.x-D)+Fn(Q)*(be.y-j))/Math.max(.01,Ve);if(vn<(s.room?.31:.14)&&Ve>(s.room?.09:1.48)||!v.clear(D,j,be.x,be.y))continue;F.set(be.x,be.z+be.height,-be.y).project(e);let It=Math.abs(F.x)>.965||Math.abs(F.y)>.946||F.z>1||F.z<0,Zt=Ve+Math.max(0,1-vn)*(s.room?4.17:2.87)+(It?1.6:0)+(be.k==="ride"?.47:0),jn=Ve<=be.radius;if(jn&&Zt<ke&&(!It||Ve<1.7||vn>.71)&&(ke=Zt,ue=be),It)continue;let Xt=P.get(be);Xt||(Xt=document.createElement("button"),Xt.className="marker actionPoint",Xt.innerHTML="<span>"+fr(be.k)+"</span><b></b>",Xt.dataset.point=be.id,Xt.onclick=()=>{if(!(X||We||T.riding)){if(s.room||yi(be,T)<=be.radius)return Fe(be);if(be.k==="ride")return z.findBike();if(be.landing)return In(s.id,null,()=>be.landing,be.label);ne("\u8D70\u8FD1\u4E00\u70B9\uFF0C\u6309 E "+be.label+"\u3002")}},P.set(be,Xt),Ie("markers").append(Xt)),Xt.title!==be.label&&(Xt.title=be.label,Xt.setAttribute("aria-label",be.label),Xt.lastChild.textContent=be.k==="dorm"?be.title:be.label),Xt.hidden=!1,Xt.lastChild.hidden=!["tailor","dorm","play"].includes(be.k)&&(!jn||s.room&&Ve>1.6);let zs=Math.min(1,Math.max(.68,1.09-Ve*.032));Xt.style.transform="translate("+Math.round(Ce(F))+"px,"+Math.round((1-F.y)*innerHeight*.5)+"px) translate(-50%,-84%) scale("+zs+")",ye.add(be);continue}let vt=be.k==="shop";if(Ve>(vt?25:be.name?40:8.9)||me||he||X||We||vt&&(D-be.x)*kn(be.a)+(j-be.y)*Fn(be.a)<.01)continue;let dt=(kn(Q)*(be.x-D)+Fn(Q)*(be.y-j))/Math.max(.01,Ve);if(dt<.14&&Ve>1.5||!v.clear(D,j,be.x,be.y))continue;let xn=Ve<(vt?gf:be.name?4.65:2.95),an=vt?Hd(be,T,v):Ve+Math.max(0,1-dt)*2.5;F.set(be.x,vt?Math.max(1.24,be.z-Ve*.087):be.z+(be.name?2.03:be.k==="bin"?1.29:.95),-be.y).project(e);let fn=Math.abs(F.x)>.96||Math.abs(F.y)>.95||F.z>1||F.z<0;if(xn&&an<ke&&(!E||!fn||Ve<1.5)&&(ke=an,ue=be),fn||vt&&F.y>.79)continue;if(vt){if(at.some(vn=>Math.abs(vn-F.x)*innerWidth<85))continue;at.push(F.x)}let $e=P.get(be);$e||($e=document.createElement("button"),$e.className="marker"+(vt?" storefront":be.name?"":" prop"),$e.innerHTML="<span>"+fr(be.k)+"</span>"+(be.name&&!vt?"<b>"+be.name+"</b>":""),$e.title=vt?"\u53BB"+be.name+"\u70B9\u5355":be.name||(be.k==="bin"?"\u5206\u7C7B\u7BB1":"\u5750\u4E0B"),vt&&($e.dataset.counter=be.index,$e.setAttribute("aria-label",$e.title)),$e.onclick=()=>{vt||yi(be,T)<(be.name?4.65:2.95)?Fe(be):ne("\u518D\u9760\u8FD1\u4E00\u70B9\uFF0C\u5C31\u53EF\u4EE5"+(be.name?"\u6253\u4E2A\u62DB\u547C":be.k==="bin"?"\u5206\u7C7B\u6295\u653E":"\u5750\u4E0B\u4F11\u606F")+"\u4E86")},P.set(be,$e),Ie("markers").append($e)),$e.hidden=!1,$e.classList.toggle("seen",!!be.name&&h.met.includes(be.id)),$e.classList.toggle("important",be===nt||vt&&xn);let Jt=Math.max(vt?.84:.63,Math.min(1,1.15-Ve*.022));$e.style.transform="translate("+Math.round(Ce(F))+"px,"+Math.round((1-F.y)*innerHeight*.5+(be.name&&!vt&&!m?Fn(R*2.7)*3:0))+"px) translate(-50%,-100%) scale("+Jt+")",ye.add(be)}for(let[be,Ve]of P)ye.has(be)||(Ve.hidden=!0);if(ct&&!s.room&&!s.level){let be=s.entries.find(Ve=>yi(Ve.landing,T)<.35&&kn(Q-Ve.landing.yaw)>.93);be&&(ue=be)}if(ct&&!s.room&&!s.level&&(!ue||ue.k==="ride"&&ke>2.7)&&(ue=Up(s,D,j,Q)||ue),ct&&E&&!s.room)if(s.level){let be=s.level.stair;be&&un(D-be[0],j-be[1])<4.8&&(ue={k:"stairs",id:"stairs"})}else{let be=U();un(D-be.door[0],j-be.door[1])<3.4&&(ue=s.entries.find(Ve=>Ve.building===be.id)||{k:"door",block:be,id:"door"+be.id})}T.riding&&(ue={id:"park",label:"\u4E0B\u8F66"}),T.bed&&(ue={id:"down",label:"\u4E0B\u5E8A"}),ue!==T.target&&(P.get(T.target)?.classList.remove("activePin"),P.get(ue)?.classList.add("activePin")),T.target=ue;let Ne=ue?.label?ue.label:ue?.k==="shop"?"\u70B9\u5355 \xB7 "+ue.name:ue?.k==="door"?"\u8FDB\u5165"+ue.block.name:ue?.k==="stairs"?"\u9009\u62E9\u697C\u5C42":me?"\u8D77\u8EAB":ue?ue.name?"\u548C"+ue.name+"\u804A\u804A":ue.k==="bin"?"\u5206\u7C7B\u6295\u653E":"\u5750\u4E0B\u4F11\u606F":"";Ne!==ze&&(Ie("act").hidden=!Ne,Ie("label").textContent=ze=Ne),!$&&!E&&!s.room&&!T.riding&&!X&&!We&&!he&&!Ie("boot")&&!C.stamps&&C.story==="idle"&&C.parcel<0&&yi(Us[1],T)<45&&($=!0,ne("\u70B9\u5E97\u62DB\u4E70\u5403\u7684\uFF0C\u4ECE\u5317\u95E8\u8FDB\u670D\u88C5\u5E97\u3002"+(matchMedia("(pointer:coarse)").matches?"\u70B9\u53F3\u4E0B\u89D2\u300C\u9053\u5177\u300D\u5F00\u8F6E\u76D8\u3002":"Tab \u6253\u5F00\u9053\u5177\u8F6E\u76D8\u3002")))}function Rf(R,D){let{x:j,y:Q,yaw:re,seat:me}=T,ye=+f.has("KeyW")-f.has("KeyS")-fe,pe=+f.has("KeyD")-f.has("KeyA")+De,Ce=f.has("ShiftLeft")||f.has("ShiftRight")||un(De,fe)>.95,ue=s.room?Math.min(Bd(y,D,Ce,ye,pe),D*(Ce?2.65:1.64)/Math.max(1,un(ye,pe))):Bd(y,D,Ce,ye,pe)*(Ce&&C.energy?1.18:1);if(!me&&!T.selfie&&!T.bed&&!X&&!We&&(ye||pe||T.riding)){let[Ne,be]=T.riding?O.drive(D,ye,pe,Ce,f.has("Space")):[(ye*kn(re)+pe*Fn(re))*ue,(ye*Fn(re)-pe*kn(re))*ue],[Ve,vt]=v.move(j,Q,Ne,be);for(let dt of x.positions){let xn=Ve-dt.x,an=vt-dt.y,fn=un(xn,an),$e=dt.r+.25;if(fn<$e&&fn>1e-4&&fn<un(j-dt.x,Q-dt.y)){let Jt=Math.min($e-fn,ue);[Ve,vt]=v.move(j,Q,Ve+xn*Jt/fn-j,vt+an*Jt/fn-Q)}}T.riding&&([Ve,vt]=o1(v,j,Q,Ve-j,vt-Q,T.yaw)),T.x=Ve,T.y=vt}let ke=un(T.x-j,T.y-Q);if(T.riding&&O.roll(ke,D),!E&&!s.room&&!T.riding&&C.parcel>=0&&ke>1e-4){let Ne=C.walked;jg(C,ke)&&(Se(),ne("\u8D70\u6EE1 120 \u7C73\uFF0C\u9001\u8FBE\u65F6\u591A\u9886 4 \u5E01\u3002"),d.chime()),Math.floor(C.walked/10)!==Math.floor(Ne/10)&&te()}if(C.energy&&Ce&&!T.riding&&!s.room&&ke>.001&&(W+=D,W>=1&&(W--,C.energy--,B.refresh(),C.energy%5===0&&te())),Ee=ke/(D||1),Ue+=(Math.min(1,Ee/2)-Ue)*(1-Math.exp(-D*14)),ge+=((me?ge:v.ground(T.x,T.y))-ge)*(1-Math.exp(-D*17)),de+=((me?1:0)-de)*(1-Math.exp(-D*7)),Ye){let Ne=us(Ye.y-T.y,Ye.x-T.x)-T.yaw;T.yaw+=us(Fn(Ne),kn(Ne))*(1-Math.exp(-D*10)),T.pitch+=(-.102-T.pitch)*(1-Math.exp(-D*10))}let at=(T.selfie?innerWidth<innerHeight?56:52:s.room?innerHeight>innerWidth?83:77:k.third&&!Ye?67:T.riding?76:s.level?innerHeight>innerWidth?78:68:Ye?Math.min(60,Math.max(37,138/yi(Ye,T))):me?60:innerWidth<innerHeight?68:Math.min(58,Math.max(47,2*Math.atan(1.005/e.aspect)*180/hr)))+(Ye?0:y.fov);Math.abs(e.fov-at)>.01&&(e.fov+=(at-e.fov)*(1-Math.exp(-D*8)),e.updateProjectionMatrix());let ct=p1(ie,Ue,ke,D,T.riding?0:y.bob);ie=ct.phase,e.position.set(T.x,T.bed?2.574:ge+1.605-de*.444+ct.lift,-T.y);let Et=.67*T.pitch*Math.exp(-((T.pitch/.54)**2));if(e.updateProjectionMatrix(),e.projectionMatrix.elements[9]+=Math.tan(Et)*e.projectionMatrix.elements[5],e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.rotation.set(T.pitch-Et,T.yaw-hr/2,ct.roll,"YXZ"),e.updateMatrixWorld(),O.render({t:R,pace:Ee,moving:Ue,phase:ie,ground:ge,focus:Ye,inside:!!(s.level||s.room),hidden:!!T.bed||X==="spawn"||!!Ye}),d.update(R,E||s.room?1e3:un(T.x-649,T.y-178.6),T.riding?0:Ee),Ef(R),R-ut>.09){if(ut=R,b.small(T.x,T.y,T.yaw),oe){let dt=(T.yaw-us(oe.y-T.y,oe.x-T.x))*180/hr;Ie("courseArrow").style.transform="rotate("+dt+"deg)";let xn=Math.round(yi(oe,T)),an=B.trackingJob()&&C.walked<120?"\u3000\u6B65\u884C "+Math.floor(C.walked)+"/120":"";Ie("metres").textContent=(xn<4?"\u5DF2\u5230\u9644\u8FD1":xn+" \u7C73")+an}if(Ie("dir").textContent=["\u4E1C","\u4E1C\u5317","\u5317","\u897F\u5317","\u897F","\u897F\u5357","\u5357","\u4E1C\u5357"][(Math.round(T.yaw*4/hr)%8+8)%8],s.room){Ie("spot").textContent=s.roomTitle;return}if(s.level){let dt=s.level.rooms[s.inside.roomAt(T.x,T.y)];Ie("spot").textContent=dt?.label||s.level.title;return}let Ne=1/0,be="\u6821\u56ED\u5C0F\u5F84";_.forEach(([dt,xn,an],fn)=>{let $e=un(T.x-xn,T.y-an);$e<Ne&&(Ne=$e,ee=fn,be=dt)}),X!=="spawn"&&Ne<13&&!A.includes(ee)&&(A.push(ee),te());let Ve=!E&&[1,4,5,7,8].includes(ee);if(Ne>(Ve?4:13)){let dt=Ne>70||Ve?58:Math.min(39,Ne*.84);Ne>70&&(be="\u6821\u56ED\u5C0F\u5F84");let xn=kn(T.yaw),an=Fn(T.yaw);for(let[fn,$e,Jt,vn,It,Zt]of g.buildings)if(!(Zt.includes("\u672A\u547D\u540D")||T.x<$e-76||T.x>vn+76||T.y<Jt-76||T.y>It+76))for(let jn of p.buildings[fn-1]){let[Xt,zs]=jn.at(-1);for(let[Rp,Cp]of jn){let ra=Rp-Xt,aa=Cp-zs,Pp=Math.max(0,Math.min(1,((T.x-Xt)*ra+(T.y-zs)*aa)/(ra*ra+aa*aa||1))),Ip=Xt+ra*Pp-T.x,Lp=zs+aa*Pp-T.y,Dp=un(Ip,Lp),Zc=Dp+1.1*Math.max(0,Dp-Ip*xn-Lp*an);if(Ve){let Cf=xn*aa-an*ra;if(Math.abs(Cf)>1e-4){let Pf=((Xt-T.x)*aa-(zs-T.y)*ra)/Cf,Np=((Xt-T.x)*an-(zs-T.y)*xn)/Cf;Pf>0&&Pf<76&&Np>=0&&Np<=1&&(Zc=Math.min(Zc,.42*Pf))}}Zc<dt&&(dt=Zc,be=Zt.split("\u53CA\u76F8\u90BB")[0]),Xt=Rp,zs=Cp}}}let vt=s.entries.find(dt=>yi(dt,T)<6);Ie("spot").textContent=vt?vt.k==="tailor"?"\u65E5\u65B0\u697C":vt.title:be}}function Jc(R,D){let j=.0037*y.sensitivity/100;if(T.yaw-=R*j,T.pitch=Math.max(-1.34,Math.min(1.31,T.pitch-D*j*(y.invert?-1:1))),T.riding&&(T.pitch=Math.min(.73,Math.max(-1.08,T.pitch))),T.seat){let Q=T.yaw-K;T.yaw=K+Math.max(-1.85,Math.min(1.85,us(Fn(Q),kn(Q))))}}function _o(){le((J+1)%3),ne(["\u516B\u70B9\u4E8C\u5341\u3002\u95F9\u949F\u8BF4\u5B83\u5C3D\u529B\u4E86\u3002","\u56DB\u70B9\u534A\uFF0C\u5BDD\u5BA4\u7FA4\u53C8\u5728\u8868\u51B3\u665A\u996D\u4E86\u3002","\u665A\u971E\u5230\u4E86\u3002\u518D\u5750\u4E94\u5206\u949F\u3002"][J])}Ie("act").onclick=()=>Fe(T.target),Ie("seatbar").onclick=_o,Ie("loc").onclick=ce,Ie("directory").onclick=()=>ve(),Ie("exitFloor").onclick=()=>s.room?z.leave():I(U()),Ie("wallet").onclick=()=>B.bag(),Ie("task").onclick=()=>s.room?z.roomMenu():s.level?ve():!E&&B.trackingJob()?B.bag():!E&&B.active()?B.story():ia(),Ie("mapButton").onclick=Xn,Ie("close").onclick=xe,Ie("shade").onclick=R=>{R.target===Ie("shade")&&xe()},Ie("selfie").onclick=bo,Ie("take").onclick=Xi,Ie("stop").onclick=()=>_i(!1),document.querySelectorAll("[data-icon]").forEach(R=>R.innerHTML=fr(R.dataset.icon));let L=[["map","\u5730\u56FE M",Xn],["book","\u624B\u8BB0 J",ia],["camera","\u62CD\u7167 P",()=>_i(!0)],["lock","\u9501\u5B9A\u9F20\u6807",async()=>{try{await u.requestPointerLock()}catch{ne("\u53EF\u6309\u4F4F\u5C4F\u5E55\u62D6\u52A8\u8F6C\u5411")}}],["settings","\u8BBE\u7F6E",Kc]];for(let[R,D,j]of L){let Q=document.createElement("button");Q.id=R,Q.className="glass round",Q.title=D,Q.setAttribute("aria-label",D),Q.innerHTML=fr(R),Q.onclick=j,Ie("top").append(Q)}document.addEventListener("pointerlockchange",()=>{document.body.classList.toggle("locked",!!document.pointerLockElement),document.pointerLockElement&&ne("\u6309 Esc \u91CA\u653E\u9F20\u6807")}),u.oncontextmenu=R=>R.preventDefault(),u.onpointerdown=R=>{if(R.button===2&&!document.pointerLockElement)return z.wheel.press(R);!We&&!X&&!document.pointerLockElement&&(u.setPointerCapture(R.pointerId),Me={id:R.pointerId,x:R.clientX,y:R.clientY,tap:R.button===0,dx:0,dy:0})},u.onpointerup=R=>{if(Me?.id!==R.pointerId)return;let D=Me.tap&&un(R.clientX-Me.x,R.clientY-Me.y)<7;Me=null,D&&gr(R.clientX,R.clientY)},u.onpointercancel=()=>Me=null,document.addEventListener("pointermove",R=>{if(!(X||We)){if(document.pointerLockElement===u)Jc(R.movementX,R.movementY);else if(Me&&R.pointerId===Me.id){let D=R.clientX-Me.x,j=R.clientY-Me.y;Me.dx+=D,Me.dy+=j,un(Me.dx,Me.dy)>6&&(Me.tap=!1),Jc(D,j),Me.x=R.clientX,Me.y=R.clientY}}});let q=Ie("stick");function ae(R){if(Xe!==R.pointerId)return;let D=q.getBoundingClientRect(),j=R.clientX-D.left-D.width/2,Q=R.clientY-D.top-D.height/2,re=Math.max(1,un(j,Q)/38);De=j/re/38,fe=Q/re/38,q.firstElementChild.style.transform="translate("+De*30+"px,"+fe*30+"px)"}if(q.onpointerdown=R=>{Xe=R.pointerId,q.setPointerCapture(Xe),ae(R)},q.onpointermove=ae,q.onpointerup=q.onpointercancel=()=>{Xe=null,De=fe=0,q.firstElementChild.style.transform="none"},document.addEventListener("keydown",R=>{if(Ie("boot"))return;if(We){R.preventDefault();return}if(R.altKey||R.metaKey||R.ctrlKey||R.repeat)return;let D=R.code;if(X){if(D==="Escape"||D==="KeyB"&&X==="life"||D==="KeyC"&&X==="campuses"||D==="KeyF"&&X==="directory"||D==="KeyM"&&(X==="map"||X==="directory")||D==="KeyJ"&&X==="book")xe();else if(X==="spawn"&&D==="Enter"&&R.target!==Ie("close")&&!R.target.dataset?.campus&&R.target.getAttribute("aria-pressed")!=="false")R.preventDefault(),Ie("spawnConfirm").click();else if(!["settings","closet","arcade"].includes(X)&&/^Digit[1-9]$/.test(D)){let j=Number(D.slice(5))-1;X==="map"?j<_.length&&Bs(j):X==="spawn"?Ie("spawnOptions").children[j]?.click():X==="directory"?Ie("rooms").children[j]?.click():Ie("content").querySelectorAll("button")[j]?.click()}return}if(he){if(D==="KeyV"){bo();return}if(D==="Escape"&&_i(!1),D==="Space"||D==="KeyP"){R.preventDefault(),Xi();return}}["KeyA","KeyS","KeyW","KeyD","ShiftLeft","ShiftRight"].includes(D)&&f.add(D),!he&&(D==="Space"&&T.riding&&(R.preventDefault(),f.add("Space")),D==="KeyE"&&(R.preventDefault(),Fe(T.target)),D==="KeyV"&&O.toggleView(),D==="KeyL"&&z.action("light"),D==="KeyI"&&z.closet(),D==="KeyB"&&B.bag(),D==="KeyP"&&_i(!0),D==="KeyM"&&Xn(),D==="KeyJ"&&ia(),D==="KeyT"&&(T.seat||T.bed)&&_o(),D==="KeyR"&&et(),D==="KeyC"&&ce(),D==="KeyF"&&E&&!s.room&&ve())}),document.addEventListener("keyup",R=>f.delete(R.code)),window.addEventListener("blur",()=>{se(),O.brake()}),window.addEventListener("pagehide",te),Ie("debug").hidden=!y.fps,y.volume){let R=function(){document.removeEventListener("pointerdown",R,!0),document.removeEventListener("keydown",R,!0),d.volume(y.volume)};document.addEventListener("pointerdown",R,!0),document.addEventListener("keydown",R,!0)}return r(a),le(J),T}function Xd(i,e){if(e===zh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Wa||e===gc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Wa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function N1(i){let e=new Map,t=new Map,n=i.clone();return F1(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function F1(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)F1(i.children[n],e.children[n],t)}var yf=class extends Zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $d(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new _f(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _f(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new dp(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Rs.extractUrlBase(e);a=Rs.resolveURL(l,this.path)}else a=Rs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ka(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===z1){try{a[xt.KHR_BINARY_GLTF]=new pp(e)}catch(f){s&&s(f);return}r=JSON.parse(a[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new _p(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(f){case xt.KHR_MATERIALS_UNLIT:a[f]=new Zd;break;case xt.KHR_DRACO_MESH_COMPRESSION:a[f]=new mp(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:a[f]=new gp;break;case xt.KHR_MESH_QUANTIZATION:a[f]=new bp;break;default:d.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function P3(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function sn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jd=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ge(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Yn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Qi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new As(u),l.distance=f;break;case"spot":l=new Cr(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),fs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Zd=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return en}extendParams(e,t,n){let s=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Yn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,jt))}return Promise.all(s)}},Qd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},$d=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return sn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(r,r)}return Promise.all(s)}},ep=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return sn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},tp=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return sn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},np=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return sn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ip=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return sn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Yn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,jt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},sp=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return sn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},rp=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return sn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(r[0],r[1],r[2],Yn),Promise.all(s)}},ap=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return sn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},op=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return sn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(r[0],r[1],r[2],Yn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,jt)),Promise.all(s)}},cp=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return sn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},lp=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return sn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},up=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},fp=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},hp=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},_f=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,f=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,d,s.mode,s.filter).then(function(h){return h.buffer}):a.ready.then(function(){let h=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(h),u,f,d,s.mode,s.filter),h})})}else return null}},dp=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Pi.TRIANGLES&&l.mode!==Pi.TRIANGLE_STRIP&&l.mode!==Pi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],d=l[0].count,h=[];for(let m of f){let y=new Be,g=new G,p=new Gt,x=new G(1,1,1),v=new Qt(m.geometry,m.material,d);for(let w=0;w<d;w++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,w),c.SCALE&&x.fromBufferAttribute(c.SCALE,w),v.setMatrixAt(w,y.compose(g,p,x));let _=null;for(let w in c)if(w==="_COLOR_0"){let M=c[w];v.instanceColor=new zn(M.array,M.itemSize,M.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(_===null){let b=v.geometry;_=new bt,_.name=b.name;for(let S in b.attributes)_.setAttribute(S,b.attributes[S]);for(let S in b.morphAttributes)_.morphAttributes[S]=b.morphAttributes[S];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let S of b.groups)_.addGroup(S.start,S.count,S.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),v.geometry=_}let M=c[w];_.setAttribute(w,new zn(M.array,M.itemSize,M.normalized))}Ut.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),h.push(v)}return u.isGroup?(u.clear(),u.add(...h),u):h[0]}))}},z1="glTF",Vc=12,k1={JSON:1313821514,BIN:5130562},pp=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Vc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==z1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Vc,r=new DataView(e,Vc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===k1.JSON){let l=new Uint8Array(e,Vc+a,o);this.content=n.decode(l)}else if(c===k1.BIN){let l=Vc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},mp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let f=vp[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=vp[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],h=fo[d.componentType];l[f]=h.name,c[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,d){s.decodeDracoFile(u,function(h){for(let m in h.attributes){let y=h.attributes[m],g=c[m];g!==void 0&&(y.normalized=g)}f(h)},o,l,Yn,d)})})}},gp=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},bp=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},Mf=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,f=(n-t)/u,d=f*f,h=d*f,m=e*l,y=m-l,g=-2*h+3*d,p=h-d,x=1-g,v=p-d+f;for(let _=0;_!==o;_++){let w=a[y+_+o],M=a[y+_+c]*u,b=a[m+_+o],S=a[m+_]*u;r[_]=x*w+v*M+g*b+p*S}return r}},I3=new Gt,xp=class extends Mf{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return I3.fromArray(r).normalize().toArray(r),r}},Pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},U1={9728:hn,9729:At,9984:au,9985:Va,9986:Nr,9987:Vn},O1={33071:Si,33648:Sa,10497:Ti},jd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},dr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},L3={CUBICSPLINE:void 0,LINEAR:Sr,STEP:Mr},Kd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function D3(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ar({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$i})),i.DefaultMaterial}function Qr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function fs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function N3(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(d)}if(s){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function F3(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function k3(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yd(t.attributes):e=i.indices+":"+Yd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Yd(i.targets[n]);return e}function Yd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function yp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function U3(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var O3=new Be,_p=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new P3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new rc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new cc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ka(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Qr(r,o,s),fs(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Rs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=jd[s.type],o=fo[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new zt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=jd[s.type],l=fo[s.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,d=s.byteOffset||0,h=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,y,g;if(h&&h!==f){let p=Math.floor(d/h),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(x);v||(y=new l(o,p*h,s.count*h/u),v=new Pa(y,h/u),t.cache.add(x,v)),g=new Ia(v,c,d%h/u,m)}else o===null?y=new l(s.count*c):y=new l(o,d,s.count*c),g=new zt(y,c,m);if(s.sparse!==void 0){let p=jd.SCALAR,x=fo[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new x(a[1],v,s.sparse.count*p),M=new l(a[2],_,s.sparse.count*c);o!==null&&(g=new zt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,S=w.length;b<S;b++){let A=w[b];if(g.setX(A,M[b*c]),c>=2&&g.setY(A,M[b*c+1]),c>=3&&g.setZ(A,M[b*c+2]),c>=4&&g.setW(A,M[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=U1[d.magFilter]||At,u.minFilter=U1[d.minFilter]||Vn,u.wrapS=O1[d.wrapS]||Ti,u.wrapT=O1[d.wrapT]||Ti,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==hn&&u.minFilter!==At,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(h,m){t.parse(d,h,m)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let h=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(h,m){let y=h;t.isImageBitmapLoader===!0&&(y=function(g){let p=new yn(g);p.needsUpdate=!0,h(p)}),t.load(Rs.resolveURL(d,r.path),y,void 0,m)})})}let f=u.then(function(d){return l===!0&&o.revokeObjectURL(c),fs(d,a),d.userData.mimeType=a.mimeType||U3(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Na,Jn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Da,Jn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ar}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[xt.KHR_MATERIALS_UNLIT]){let f=s[xt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Ge(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Yn),o.opacity=d[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,jt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Wt);let u=r.alphaMode||Kd.OPAQUE;if(u===Kd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Kd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==en&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new He(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==en&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==en){let f=r.emissiveFactor;o.emissive=new Ge().setRGB(f[0],f[1],f[2],Yn)}return r.emissiveTexture!==void 0&&a!==en&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,jt)),Promise.all(l).then(function(){let f=new a(o);return r.name&&(f.name=r.name),fs(f,r),t.associations.set(f,{materials:e}),r.extensions&&Qr(s,f,r),f})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return B1(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=k3(l),f=s[u];if(f)a.push(f.promise);else{let d;l.extensions&&l.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=B1(new bt,l,t),l.mode===Pi.TRIANGLE_STRIP?d=d.then(h=>Xd(h,gc)):l.mode===Pi.TRIANGLE_FAN&&(d=d.then(h=>Xd(h,Wa))),s[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?D3(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let h=0,m=u.length;h<m;h++){let y=u[h],g=a[h],p,x=l[h];if(g.mode===Pi.TRIANGLES||g.mode===Pi.TRIANGLE_STRIP||g.mode===Pi.TRIANGLE_FAN||g.mode===void 0){let v=r.isSkinnedMesh===!0,_=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");v&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=v&&_?new Ho(y,x):new _t(y,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===Pi.LINES)p=new qo(y,x);else if(g.mode===Pi.LINE_STRIP)p=new Tr(y,x);else if(g.mode===Pi.LINE_LOOP)p=new Xo(y,x);else if(g.mode===Pi.POINTS)p=new jo(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&F3(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),fs(p,r),g.extensions&&Qr(s,p,g),t.assignFinalMaterial(p),f.push(p)}for(let h=0,m=f.length;h<m;h++)t.associations.set(f[h],{meshes:e,primitives:h});if(f.length===1)return r.extensions&&Qr(s,f[0],r),f[0];let d=new Lt;r.extensions&&Qr(s,d,r),t.associations.set(d,{meshes:e});for(let h=0,m=f.length;h<m;h++)d.add(f[h]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(qu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Es(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let f=a[l];if(f){o.push(f);let d=new Be;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Wo(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let f=0,d=s.channels.length;f<d;f++){let h=s.channels[f],m=s.samplers[h.sampler],y=h.target,g=y.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let d=f[0],h=f[1],m=f[2],y=f[3],g=f[4],p=[];for(let v=0,_=d.length;v<_;v++){let w=d[v],M=h[v],b=m[v],S=y[v],A=g[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let E=n._createAnimationTracks(w,M,b,S,A);if(E)for(let T=0;T<E.length;T++)p.push(E[T])}let x=new sc(r,void 0,p);return fs(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],f=l[1],d=l[2];d!==null&&u.traverse(function(h){h.isSkinnedMesh&&h.bind(d,O3)});for(let h=0,m=f.length;h<m;h++)u.add(f[h]);if(u.userData.pivot!==void 0&&f.length>0){let h=u.userData.pivot,m=f[0];u.pivot=new G().fromArray(h),u.position.x-=h[0],u.position.y-=h[1],u.position.z-=h[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new La:l.length>1?u=new Lt:l.length===1?u=l[0]:u=new Ut,u!==l[0])for(let f=0,d=l.length;f<d;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=a),fs(u,r),r.extensions&&Qr(n,u,r),r.matrix!==void 0){let f=new Be;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Lt;n.name&&(r.name=s.createUniqueName(n.name)),fs(r,n),n.extensions&&Qr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,f=c.length;u<f;u++){let d=c[u];d.parent!==null?r.add(N1(d)):r.add(d)}let l=u=>{let f=new Map;for(let[d,h]of s.associations)(d instanceof Jn||d instanceof yn)&&f.set(d,h);return u.traverse(d=>{let h=s.associations.get(d);h!=null&&f.set(d,h)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}dr[r.path]===dr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(dr[r.path]){case dr.weights:u=Ss;break;case dr.rotation:u=ws;break;case dr.translation:case dr.scale:u=Ys;break;default:n.itemSize===1?u=Ss:u=Ys;break}let f=s.interpolation!==void 0?L3[s.interpolation]:Sr,d=this._getArrayFromAccessor(n);for(let h=0,m=c.length;h<m;h++){let y=new u(c[h]+"."+dr[r.path],t.array,d,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=yp(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ws?xp:Mf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function B3(i,e,t){let n=e.attributes,s=new pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new G(c[0],c[1],c[2]),new G(l[0],l[1],l[2])),o.normalized){let u=yp(fo[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new G,c=new G;for(let l=0,u=r.length;l<u;l++){let f=r[l];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],h=d.min,m=d.max;if(h!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(h[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(h[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(h[2]),Math.abs(m[2]))),d.normalized){let y=yp(fo[d.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new on;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function B1(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=vp[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return mt.workingColorSpace!==Yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),fs(i,e),B3(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?N3(i,e.targets,t):i})}var G1=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),v=0;v<p.length;++v){var _=p.charCodeAt(v);x[v]=_>96?_-97:_>64?_-39:_+4}for(var w=0,v=0;v<p.length;++v)x[w++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,w)}function c(p,x,v,_,w,M,b){var S=p.exports.sbrk,A=_+3&-4,E=S(A*w),T=S(M.length),P=new Uint8Array(p.exports.memory.buffer);P.set(M,T);var F=x(E,_,w,T,M.length);if(F==0&&b&&b(E,A,w),v.set(P.subarray(E,E+_*w)),S(E-S(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],d=0;function h(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(v){var _=v.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function m(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),v=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(v),w=f.length;w<p;++w)f[w]=h(_);for(var w=p;w<f.length;++w)f[w].object.postMessage({});f.length=p,URL.revokeObjectURL(_)}function y(p,x,v,_,w){for(var M=f[0],b=1;b<f.length;++b)f[b].pending<M.pending&&(M=f[b]);return new Promise(function(S,A){var E=new Uint8Array(v),T=++d;M.pending+=p,M.requests[T]={resolve:S,reject:A},M.object.postMessage({id:T,count:p,size:x,source:E,mode:_,filter:w},[E.buffer])})}function g(p){var x=p.data;self.ready.then(function(v){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);c(v,v.exports[x.mode],_,x.count,x.size,x.source,v.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(w){self.postMessage({id:x.id,count:x.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,v,_,w){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,v,_,r.exports[l[w]])},decodeIndexBuffer:function(p,x,v,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,v,_)},decodeIndexSequence:function(p,x,v,_){c(r,r.exports.meshopt_decodeIndexSequence,p,x,v,_)},decodeGltfBuffer:function(p,x,v,_,w,M){c(r,r.exports[u[w]],p,x,v,_,r.exports[l[M]])},decodeGltfBufferAsync:function(p,x,v,_,w){return f.length>0?y(p,x,v,u[_],l[w]):a.then(function(){var M=new Uint8Array(p*x);return c(r,r.exports[u[_]],M,p,x,v,r.exports[l[w]]),M})}}})();var $r=i=>document.getElementById(i),Hi=new URLSearchParams(location.search),V1=[["\u4E94\u6708\u82B1\u5E7F\u573A",623,181,649,178.6,.035],["\u4E2D\u5FC3\u56FE\u4E66\u9986",557,109,558,74,.245],["\u4E2D\u8F74\u6797\u836B\u9053",522.43,176.34,541,178.2,.035],["\u664F\u6E56\u6808\u9053",867,249.59,884,251.44,.038],["\u5510\u6556\u5E86\u697C",647,235,646,337,.105]],rn=Hi.get("quality")?Hi.get("quality")==="high":innerWidth>=800&&!matchMedia("(pointer:coarse)").matches,Cn=zr[1],Pn=zr[2],Q1=1e4,$1=1e4,na=!0,Mp=0,H1=0,Sp=0,eb=!1,Xc=new ys,ea=new $t(62,1,.17,610),tb=Og(),Li=new Lt,kt,ta={},Wi={},jc=new Set,Sf=new Map;var z3=new yf().setMeshoptDecoder(G1),po,qi,Ft,Os,Ap,ho,nb,pr,W1,Ii=window.stats={ready:!1,first:0,errors:[],current:{},decoded:0};function ib(i){console.error(i),Ii.errors.push(String(i)),$r("notice")?($r("boot").stopLines(),$r("notice").textContent="\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u5E76\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u91CD\u8BD5\u3002"+String(i).slice(0,125)):Ft?.toast("\u9644\u8FD1\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25\uFF0C\u79FB\u52A8\u540E\u91CD\u8BD5\u3002")}async function Ep(i){if(window.embedded){let t=window.embedded[i],n=Uint8Array.from(atob(t),s=>s.charCodeAt(0));return new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let e=await fetch("assets/"+i+(i==="d42.glb"?"?rev=9.0":i==="parking.json"?"?rev=8.0":i.startsWith("cy")?"?rev=7.0":"?rev=6.2"));if(!e.ok)throw Error(i+" "+e.status);return e.arrayBuffer()}async function mo(i){if(jc.has(i))return;if(Sf.has(i))return Sf.get(i);let e=(async()=>{let t=await Ep(i+".glb"),n=await z3.parseAsync(t,""),s=new Lt;s.userData.bytes=n.parser.json.buffers[1].byteLength;for(let r of[...n.scene.children]){let a=tb.material(r.name);r.material=a,r.updateMatrix(),r.matrixAutoUpdate=!1;let o=r.name;if(ta[o]=r,/^[tmlp]\d+$/.test(o)){let c=new Qt(r.geometry,a,o.startsWith("p")?420:2200);c.name=o,c.count=0,c.frustumCulled=!1,c.castShadow=!o.startsWith("l"),c.receiveShadow=!0,c.instanceMatrix.setUsage(ei),Li.add(c),r.buf=c}else r.castShadow=!o.startsWith("g")&&o!=="water1"&&o!=="foam1",r.receiveShadow=!0,s.add(r)}s.children.length&&(Wi[i]=s,Li.add(s)),Ii.decoded+=n.parser.json.buffers[1].byteLength,jc.add(i),na=!0,Os.refresh()})().finally(()=>Sf.delete(i));return Sf.set(i,e),e}var q1=new Be,X1=new Be,G3=new G,V3=new Gt,H3=new G(0,1,0),W3=new G;function j1(i,e){let t=ta[i];t&&(q1.compose(G3.set(e[1],e[3],-e[2]),V3.setFromAxisAngle(H3,e[4]),W3.set(e[5],e[7],e[6])),X1.multiplyMatrices(q1,t.matrix),t.buf.setMatrixAt(t.buf.count++,X1))}function Hc(i){return Math.hypot(Math.max(i[1]-Cn,Cn-i[3],0),Math.max(i[2]-Pn,Pn-i[4],0))}async function sb(i,e){let t=qi.buildings.map(([n,s,r,a,o])=>[Math.hypot(Math.max(s-i,i-a,0),Math.max(r-e,e-o,0)),n]).filter(([n])=>n<78).sort((n,s)=>n[0]-s[0]).slice(0,3);await Promise.allSettled(t.map(([,n])=>mo("d"+n)))}function Tf(){return Math.hypot(Cn-649,Pn-178.6)}var Af=[1e5,1e5],Wc=0;async function rb(){let i=++Wc;Af=[Cn,Pn],Ii.ready=!1;let e=qi.buildings.filter(t=>Hc(t)<(rn?242:158)).sort((t,n)=>Hc(t)-Hc(n)).map(t=>"d"+t[0]);Tf()<200&&e.unshift("water"),Tf()<80&&rn&&e.push("foam"),e.unshift("props");try{async function t(){for(;i===Wc&&e.length;){let n=e.shift();await mo(n)}}if(await Promise.all([t(),t(),t()]),i!==Wc)return;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(i===Wc){Ii.ready=!0;for(let n of qi.buildings){let s="d"+n[0],r=Wi[s];if(!(!r||Hc(n)<(rn?350:230))){for(let a of r.children)a.geometry.dispose(),delete ta[a.name];Ii.decoded-=r.userData.bytes,Li.remove(r),delete Wi[s],jc.delete(s)}}}}))}catch(t){ib(t)}}var ab=0,ob=0,K1=null,cb=new si,q3=new Be,wp=new on;function Y1(i,e,t){return wp.center.set(i[1],t,-i[2]),wp.radius=e,cb.intersectsSphere(wp)}function X3(){ab=Ft.yaw,ob=Ft.pitch,ea.updateMatrixWorld(),cb.setFromProjectionMatrix(q3.multiplyMatrices(ea.projectionMatrix,ea.matrixWorldInverse));for(let e of Object.values(ta))e.buf&&(e.buf.count=0);for(let e of qi.trees){let t=(e[1]-Cn)**2+(e[2]-Pn)**2;if(t>(rn?310:200)**2||t>(rn?60:10)**2&&!Y1(e,11+.08*Math.sqrt(t),5))continue;let n=t<(rn?30:10)**2&&jc.has("props")?"t":t<(rn?94:46)**2?"m":"l";j1(n+e[0],e)}if(jc.has("props"))for(let e of qi.props)Ft.borrowed===e||_d(e,Cn,Pn,rn)||(e[1]-Cn)**2+(e[2]-Pn)**2<(rn?72:42)**2&&(rn||Y1(e,8,1))&&j1("p"+e[0],e);for(let e of Object.values(ta))if(e.buf){let t=e.buf;t.visible=t.count>0,t.visible&&(t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,16*t.count),t.instanceMatrix.needsUpdate=!0)}for(let e of qi.buildings){let t=Hc(e);ta["b"+e[0]].visible=t<(rn?490:350);let n=Wi["d"+e[0]];n&&(n.visible=t<(rn?225:142))}let i=Wi.d42?.visible&&Math.hypot(Cn+23.23,Pn+150.49)<136;i&&!pr&&(pr=Pg(),Li.add(pr)),pr&&(pr.visible=!!i,Wi.d42||(Li.remove(pr),pr.userData.dispose(),pr=null)),Wi.water&&(Wi.water.visible=Tf()<200),Wi.foam&&(Wi.foam.visible=rn&&Tf()<77),na=!1,Q1=Cn,$1=Pn}function j3(i){rn=i,Os.resize(rn),na=!0,Os.refresh(),eb&&!kt.room&&kt.id==="qianwei"&&rb()}function lb(i){let e=Math.min(.065,(i-H1)/1e3);H1=i,Ft.update(i/1e3,e),Cn=Ft.x,Pn=Ft.y,K1!==Ft.borrowed&&(K1=Ft.borrowed,na=!0),kt.room?Ii.ready=!0:kt.id==="qianwei"?(kt.drawBoards(Cn,Pn),kt.drawGates(Cn,Pn),(Cn-Af[0])**2+(Pn-Af[1])**2>14**2&&rb(),(na||Math.abs(Ft.yaw-ab)+Math.abs(Ft.pitch-ob)>.053||(Cn-Q1)**2+(Pn-$1)**2>1e-4)&&X3(),nb(Ft),Ap.update(Cn,Pn,i/1e3,rn,Ft.active),tb.update(i/1e3,rn)):(kt.root.userData.update?.(ea,rn),kt.people.update?.(Cn,Pn,i/1e3,rn,Ft.active),Ii.ready=!0);let t=kt.level?null:kt.bikes;t?.update(Cn,Pn,rn,Ft.bikeLimit,Ft.borrowed),!kt.room&&kt.id==="qianwei"&&(W1??=mg({ren:po,scene:Xc,root:Li,cam:ea,light:Os,models:ta}),W1(i/1e3,rn));let n=Os.draw(i/1e3,Ft.ink);Ii.first||(Ii.first=performance.now(),$r("boot").stopLines(),$r("boot").remove(),eb=!0),Ii.current={...n,x:Cn,y:Pn,parked:t?.count||0,campus:kt.id,level:kt.level?.id||null,spot:$r("spot").textContent,geometries:po.info.memory.geometries,interact:Ft.target?.id,active:Ft.active,seat:!!Ft.seat,room:kt.roomKey||null,riding:!!Ft.riding,third:!!Ft.third,bed:!!Ft.bed,heading:Ft.yaw,pitch:Ft.pitch},++Sp&&i-Mp>=650&&($r("debug").innerHTML=Math.round(Sp*1e3/(i-Mp))+" FPS \xB7 "+(n.tri/1e4).toFixed(0)+" \u4E07\u4E09\u89D2\u5F62<br>"+n.calls+" \u6B21\u7ED8\u5236 \xB7 "+(kt.id==="chaoyang"?kt.root.userData.nodes.toLocaleString()+" \u4E2A\u6784\u4EF6":(Ii.decoded/1e6).toFixed(1)+" MB \u51E0\u4F55"),Mp=i,Sp=0),requestAnimationFrame(lb)}var qc=i=>Ep(i+".json").then(e=>JSON.parse(new TextDecoder().decode(e)));async function K3(i){let[e,t,n,s]=await Promise.all([qc("scene"),qc("places"),qc("colliders"),i,mo("base"),mo("props"),mo("water")]);qi=e,Rg(n),ug(qi,n);let r=sf(qi,n,s),a=of(Li,s);return ho=r(),Ap=cf(Li,qi,vf,ho),nb=bg(Li,ho,t),L1(V1,ho),{id:"qianwei",root:Li,drawBoards:pg(Li,ho),parking:r,bikes:a,data:qi,places:t,people:Ap,hosts:vf,collision:ho,views:V1,prepare:sb}}var wf=new Map,Tp;async function Y3(i){Tp??=qc("parking").catch(t=>{throw Tp=null,t});let e=Tp.then(t=>t[i]);return i==="chaoyang"?Vg(Ep,qc,e):K3(e)}async function J1(i,e){wf.has(i)||wf.set(i,Y3(i).catch(r=>{throw wf.delete(i),r}));let t=await wf.get(i);t.entries??=kp(t),i==="qianwei"&&(t.drawGates??=Qm(Li,t.entries,r=>Wi["d"+r]));let n=t.entries.find(r=>r.id===e);if(n)return kt?.id===i&&kt.roomKey===e?kt:rg(t,n);let s=t.levels?.find(r=>r.id===e);return s?kt?.level===s?kt:t.loadLevel(s):t}function Z1(i){kt!==i&&(++Wc,kt&&(Xc.remove(kt.root),(kt.level||kt.room)&&kt.root.userData.dispose()),kt=i,Xc.add(i.root),Os.interior(!!(i.level||i.room),i.id==="chaoyang"),Ii.ready=!1,Af=[1e5,1e5],na=!0)}async function J3(){po=new Xa({powerPreference:"high-performance",preserveDrawingBuffer:!0}),document.body.prepend(po.domElement),Os=Bg(po,Xc,ea);let i=I1(Hi),e=await J1(i,Hi.has("dorm")?"dorm"+Hi.get("dorm"):Hi.has("tailor")?"tailor42":Hi.get("floor"));Z1(e),Ft=D1({ren:po,cam:ea,scene:Xc,light:Os,world:e,quality:j3,high:rn,getWorld:J1,activate:Z1,overrideQuality:Hi.has("quality")});let t=Hi.has("view")?Number(Hi.get("view")):NaN,n=Ft.start(t,Hi);!e.room&&i==="qianwei"&&(n===Za?await mo("d42"):await sb(Ft.x,Ft.y)),window.onresize=()=>{Os.resize(rn),na=!0},requestAnimationFrame(lb)}J3().catch(ib);})();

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