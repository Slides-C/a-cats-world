var Nx=Object.defineProperty;var Wp=(n,t)=>{for(var e in t)Nx(n,e,{get:t[e],enumerable:!0})};var Ni={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},D0=0,jf=1,N0=2;var kr=1,F0=2,$o=3,_r=0,Ln=1,Fi=2,Br=0,Jo=1,Us=2,Qf=3,td=4,U0=5;var Hr=100,O0=101,z0=102,k0=103,B0=104,H0=200,V0=201,G0=202,W0=203,ed=204,nd=205,X0=206,q0=207,Y0=208,Z0=209,K0=210,$0=211,J0=212,j0=213,Q0=214,Xc=0,qc=1,Yc=2,Io=3,Zc=4,Kc=5,$c=6,Jc=7,Th=0,tm=1,em=2,fs=0,id=1,sd=2,rd=3,Ml=4,od=5,ad=6,ld=7,Bf="attached",nm="detached",cd=300,Vr=301,jo=302,Ah=303,Ch=304,jc=1e3,as=1001,Qc=1002,Sn=1003,im=1004;var bl=1005;var Qn=1006,Rh=1007;var Os=1008;var ui=1009,hd=1010,ud=1011,Qo=1012,Ph=1013,qi=1014,Ei=1015,Yi=1016,Ih=1017,Lh=1018,Gr=1020,fd=35902,dd=35899,pd=1021,md=1022,Ui=1023,Ps=1026,zs=1027,Dh=1028,Nh=1029,yr=1030,Fh=1031;var Uh=1033,Sl=33776,wl=33777,El=33778,Tl=33779,Oh=35840,zh=35841,kh=35842,Bh=35843,Hh=36196,Vh=37492,Gh=37496,Wh=37488,Xh=37489,Al=37490,qh=37491,Yh=37808,Zh=37809,Kh=37810,$h=37811,Jh=37812,jh=37813,Qh=37814,tu=37815,eu=37816,nu=37817,iu=37818,su=37819,ru=37820,ou=37821,au=36492,lu=36494,cu=36495,hu=36283,uu=36284,Cl=36285,fu=36286;var Wa=2300,th=2301,Gc=2302,Hf=2303,Vf=2400,Gf=2401,Wf=2402;var sm=3200;var Rl=0,rm=1,ks="",sn="srgb",Xa="srgb-linear",qa="linear",ke="srgb";var Wc=7680;var om=519,am=512,lm=513,cm=514,gd=515,hm=516,um=517,xd=518,_d=519,yd=35044;var vd="300 es",Li=2e3,Lo=2001;function Fx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ux(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fm(){let n=Ya("canvas");return n.style.display="block",n}var Xp={},Do=null;function Za(...n){let t="THREE."+n.shift();Do?Do("log",t,...n):console.log(t,...n)}function dm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qt(...n){n=dm(n);let t="THREE."+n.shift();if(Do)Do("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function se(...n){n=dm(n);let t="THREE."+n.shift();if(Do)Do("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Dr(...n){let t=n.join(" ");t in Xp||(Xp[t]=!0,Qt(...n))}function pm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var mm={[Xc]:Xc,[Yc]:$c,[Zc]:Zc,[Io]:Kc,[qc]:qc,[$c]:Yc,[Jc]:Jc,[Kc]:Io},Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qp=1234567,Ba=Math.PI/180,No=180/Math.PI;function ds(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function Md(n,t){return(n%t+t)%t}function Ox(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function zx(n,t,e){return n!==t?(e-n)/(t-n):0}function Ha(n,t,e){return(1-e)*n+e*t}function kx(n,t,e,i){return Ha(n,t,1-Math.exp(-e*i))}function Bx(n,t=1){return t-Math.abs(Md(n,t*2)-t)}function Hx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Vx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Gx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Wx(n,t){return n+Math.random()*(t-n)}function Xx(n){return n*(.5-Math.random())}function qx(n){n!==void 0&&(qp=n);let t=qp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yx(n){return n*Ba}function Zx(n){return n*No}function Kx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $x(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function bd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),p=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function du(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sd(n,t){if(t.constructor===Float32Array)return n;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function wd(n,t){if(t.constructor===Float32Array)return n;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Wr={DEG2RAD:Ba,RAD2DEG:No,generateUUID:ds,clamp:ge,euclideanModulo:Md,mapLinear:Ox,inverseLerp:zx,lerp:Ha,damp:kx,pingpong:Bx,smoothstep:Hx,smootherstep:Vx,randInt:Gx,randFloat:Wx,randFloatSpread:Xx,seededRandom:qx,degToRad:Yx,radToDeg:Zx,isPowerOfTwo:Kx,ceilPowerOfTwo:$x,floorPowerOfTwo:bd,setQuaternionFromProperEuler:Jx,normalize:wd,denormalize:Sd},Pd=class Pd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pd.prototype.isVector2=!0;var Q=Pd,dn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],p=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||l!==p||c!==d||h!==g){let m=l*p+c*d+h*g+u*v;m<0&&(p=-p,d=-d,g=-g,v=-v,m=-m);let f=1-a;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);f=Math.sin(f*x)/S,a=Math.sin(a*x)/S,l=l*f+p*a,c=c*f+d*a,h=h*f+g*a,u=u*f+v*a}else{l=l*f+p*a,c=c*f+d*a,h=h*f+g*a,u=u*f+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*p,t[e+1]=l*g+h*p+c*u-a*d,t[e+2]=c*g+h*d+a*p-l*u,t[e+3]=h*g-a*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),p=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"YZX":this._x=p*h*u+c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u-p*d*g;break;case"XZY":this._x=p*h*u-c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u+p*d*g;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Id=class Id{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pf.copy(this).projectOnVector(t),this.sub(pf)}reflect(t){return this.sub(pf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Id.prototype.isVector3=!0;var N=Id,pf=new N,Yp=new dn,Ld=class Ld{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],d=i[5],g=i[8],v=s[0],m=s[3],f=s[6],x=s[1],S=s[4],_=s[7],b=s[2],y=s[5],M=s[8];return r[0]=o*v+a*x+l*b,r[3]=o*m+a*S+l*y,r[6]=o*f+a*_+l*M,r[1]=c*v+h*x+u*b,r[4]=c*m+h*S+u*y,r[7]=c*f+h*_+u*M,r[2]=p*v+d*x+g*b,r[5]=p*m+d*S+g*y,r[8]=p*f+d*_+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,d=c*r-o*l,g=e*u+i*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mf.makeScale(t,e)),this}rotate(t){return Dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mf.makeRotation(-t)),this}translate(t,e){return Dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ld.prototype.isMatrix3=!0;var he=Ld,mf=new he,Zp=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kp=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jx(){let n={enabled:!0,workingColorSpace:Xa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(s.r=Po(s.r),s.g=Po(s.g),s.b=Po(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ks?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xa]:{primaries:t,whitePoint:i,transfer:qa,toXYZ:Zp,fromXYZ:Kp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:i,transfer:ke,toXYZ:Zp,fromXYZ:Kp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}var Ce=jx();function Rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var uo,eh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{uo===void 0&&(uo=Ya("canvas")),uo.width=t.width,uo.height=t.height;let s=uo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=uo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ya("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Rs(e[i]/255)*255):e[i]=Rs(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qx=0,Fo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gf(s[o].image)):r.push(gf(s[o]))}else r=gf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function gf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?eh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var t_=0,xf=new N,ti=class n extends Gi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=as,s=as,r=Qn,o=Os,a=Ui,l=ui,c=n.DEFAULT_ANISOTROPY,h=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=ds(),this.name="",this.source=new Fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xf).x}get height(){return this.source.getSize(xf).y}get depth(){return this.source.getSize(xf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jc:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case Qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jc:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case Qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=cd;ti.DEFAULT_ANISOTROPY=1;var Dd=class Dd{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,_=(d+1)/2,b=(f+1)/2,y=(h+p)/4,M=(u+v)/4,w=(g+m)/4;return S>_&&S>b?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=y/i,r=M/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=y/s,r=w/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=M/r,s=w/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(p-h)/x,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dd.prototype.isVector4=!0;var Ve=Dd,nh=class extends Gi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ti({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends nh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ka=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ih=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Eh=class Eh{constructor(t,e,i,s,r,o,a,l,c,h,u,p,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,p,d,g,v,m)}set(t,e,i,s,r,o,a,l,c,h,u,p,d,g,v,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Eh().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/fo.setFromMatrixColumn(t,0).length(),r=1/fo.setFromMatrixColumn(t,1).length(),o=1/fo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,d=l*u,g=c*h,v=c*u;e[0]=p+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,d=l*u,g=c*h,v=c*u;e[0]=p-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-p*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=p-v*u}else if(t.order==="XZY"){let p=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e_,t,n_)}lookAt(t,e,i){let s=this.elements;return xi.subVectors(t,e),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),ir.crossVectors(i,xi),ir.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),ir.crossVectors(i,xi)),ir.normalize(),gc.crossVectors(xi,ir),s[0]=ir.x,s[4]=gc.x,s[8]=xi.x,s[1]=ir.y,s[5]=gc.y,s[9]=xi.y,s[2]=ir.z,s[6]=gc.z,s[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],d=i[13],g=i[2],v=i[6],m=i[10],f=i[14],x=i[3],S=i[7],_=i[11],b=i[15],y=s[0],M=s[4],w=s[8],A=s[12],C=s[1],I=s[5],P=s[9],D=s[13],R=s[2],U=s[6],V=s[10],F=s[14],G=s[3],k=s[7],Y=s[11],Z=s[15];return r[0]=o*y+a*C+l*R+c*G,r[4]=o*M+a*I+l*U+c*k,r[8]=o*w+a*P+l*V+c*Y,r[12]=o*A+a*D+l*F+c*Z,r[1]=h*y+u*C+p*R+d*G,r[5]=h*M+u*I+p*U+d*k,r[9]=h*w+u*P+p*V+d*Y,r[13]=h*A+u*D+p*F+d*Z,r[2]=g*y+v*C+m*R+f*G,r[6]=g*M+v*I+m*U+f*k,r[10]=g*w+v*P+m*V+f*Y,r[14]=g*A+v*D+m*F+f*Z,r[3]=x*y+S*C+_*R+b*G,r[7]=x*M+S*I+_*U+b*k,r[11]=x*w+S*P+_*V+b*Y,r[15]=x*A+S*D+_*F+b*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],g=t[3],v=t[7],m=t[11],f=t[15],x=l*d-c*p,S=a*d-c*u,_=a*p-l*u,b=o*d-c*h,y=o*p-l*h,M=o*u-a*h;return e*(v*x-m*S+f*_)-i*(g*x-m*b+f*y)+s*(g*S-v*b+f*M)-r*(g*_-v*y+m*M)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],g=t[12],v=t[13],m=t[14],f=t[15],x=e*a-i*o,S=e*l-s*o,_=e*c-r*o,b=i*l-s*a,y=i*c-r*a,M=s*c-r*l,w=h*v-u*g,A=h*m-p*g,C=h*f-d*g,I=u*m-p*v,P=u*f-d*v,D=p*f-d*m,R=x*D-S*P+_*I+b*C-y*A+M*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return t[0]=(a*D-l*P+c*I)*U,t[1]=(s*P-i*D-r*I)*U,t[2]=(v*M-m*y+f*b)*U,t[3]=(p*y-u*M-d*b)*U,t[4]=(l*C-o*D-c*A)*U,t[5]=(e*D-s*C+r*A)*U,t[6]=(m*_-g*M-f*S)*U,t[7]=(h*M-p*_+d*S)*U,t[8]=(o*P-a*C+c*w)*U,t[9]=(i*C-e*P-r*w)*U,t[10]=(g*y-v*_+f*x)*U,t[11]=(u*_-h*y-d*x)*U,t[12]=(a*A-o*I-l*w)*U,t[13]=(e*I-i*A+s*w)*U,t[14]=(v*S-g*b-m*x)*U,t[15]=(h*b-u*S+p*x)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,d=r*h,g=r*u,v=o*h,m=o*u,f=a*u,x=l*c,S=l*h,_=l*u,b=i.x,y=i.y,M=i.z;return s[0]=(1-(v+f))*b,s[1]=(d+_)*b,s[2]=(g-S)*b,s[3]=0,s[4]=(d-_)*y,s[5]=(1-(p+f))*y,s[6]=(m+x)*y,s[7]=0,s[8]=(g+S)*M,s[9]=(m-x)*M,s[10]=(1-(p+v))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=fo.set(s[0],s[1],s[2]).length(),a=fo.set(s[4],s[5],s[6]).length(),l=fo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bi.copy(this);let c=1/o,h=1/a,u=1/l;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,e.setFromRotationMatrix(Bi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Li,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),d=(i+s)/(i-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Li)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Lo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Li,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),p=-(e+t)/(e-t),d=-(i+s)/(i-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Li)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Lo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Eh.prototype.isMatrix4=!0;var te=Eh,fo=new N,Bi=new te,e_=new N(0,0,0),n_=new N(1,1,1),ir=new N,gc=new N,xi=new N,$p=new te,Jp=new dn,Pn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $p.makeRotationFromQuaternion(t),this.setFromRotationMatrix($p,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jp.setFromEuler(this),this.setFromQuaternion(Jp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},i_=0,jp=new N,po=new dn,Ss=new te,xc=new N,Ra=new N,s_=new N,r_=new dn,Qp=new N(1,0,0),t0=new N(0,1,0),e0=new N(0,0,1),n0={type:"added"},o_={type:"removed"},mo={type:"childadded",child:null},_f={type:"childremoved",child:null},wn=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Pn,i=new dn,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new he}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return po.setFromAxisAngle(t,e),this.quaternion.multiply(po),this}rotateOnWorldAxis(t,e){return po.setFromAxisAngle(t,e),this.quaternion.premultiply(po),this}rotateX(t){return this.rotateOnAxis(Qp,t)}rotateY(t){return this.rotateOnAxis(t0,t)}rotateZ(t){return this.rotateOnAxis(e0,t)}translateOnAxis(t,e){return jp.copy(t).applyQuaternion(this.quaternion),this.position.add(jp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qp,t)}translateY(t){return this.translateOnAxis(t0,t)}translateZ(t){return this.translateOnAxis(e0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xc.copy(t):xc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(Ra,xc,this.up):Ss.lookAt(xc,Ra,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),po.setFromRotationMatrix(Ss),this.quaternion.premultiply(po.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(n0),mo.child=t,this.dispatchEvent(mo),mo.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o_),_f.child=t,this.dispatchEvent(_f),_f.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(n0),mo.child=t,this.dispatchEvent(mo),mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,t,s_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,r_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wn.DEFAULT_UP=new N(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},a_={type:"move"},Oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new bn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},_c={h:0,s:0,l:0};function yf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ce.workingColorSpace){if(t=Md(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=yf(o,r,t+1/3),this.g=yf(o,r,t),this.b=yf(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let i=gm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}copyLinearToSRGB(t){return this.r=Po(t.r),this.g=Po(t.g),this.b=Po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Ce.workingToColorSpace(Hn.copy(this),t),Math.round(ge(Hn.r*255,0,255))*65536+Math.round(ge(Hn.g*255,0,255))*256+Math.round(ge(Hn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(Hn.copy(this),e);let i=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=sn){Ce.workingToColorSpace(Hn.copy(this),t);let e=Hn.r,i=Hn.g,s=Hn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(sr),this.setHSL(sr.h+t,sr.s+e,sr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(sr),t.getHSL(_c);let i=Ha(sr.h,_c.h,e),s=Ha(sr.s,_c.s,e),r=Ha(sr.l,_c.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new yt;yt.NAMES=gm;var $a=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zo=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hi=new N,ws=new N,vf=new N,Es=new N,go=new N,xo=new N,i0=new N,Mf=new N,bf=new N,Sf=new N,wf=new Ve,Ef=new Ve,Tf=new Ve,Cs=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hi.subVectors(t,e),s.cross(Hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Hi.subVectors(s,e),ws.subVectors(i,e),vf.subVectors(t,e);let o=Hi.dot(Hi),a=Hi.dot(ws),l=Hi.dot(vf),c=ws.dot(ws),h=ws.dot(vf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Es)===null?!1:Es.x>=0&&Es.y>=0&&Es.x+Es.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Es.x),l.addScaledVector(o,Es.y),l.addScaledVector(a,Es.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return wf.setScalar(0),Ef.setScalar(0),Tf.setScalar(0),wf.fromBufferAttribute(t,e),Ef.fromBufferAttribute(t,i),Tf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wf,r.x),o.addScaledVector(Ef,r.y),o.addScaledVector(Tf,r.z),o}static isFrontFacing(t,e,i,s){return Hi.subVectors(i,e),ws.subVectors(t,e),Hi.cross(ws).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Hi.cross(ws).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;go.subVectors(s,i),xo.subVectors(r,i),Mf.subVectors(t,i);let l=go.dot(Mf),c=xo.dot(Mf);if(l<=0&&c<=0)return e.copy(i);bf.subVectors(t,s);let h=go.dot(bf),u=xo.dot(bf);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(go,o);Sf.subVectors(t,r);let d=go.dot(Sf),g=xo.dot(Sf);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(xo,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return i0.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(i0,a);let f=1/(m+v+p);return o=v*f,a=p*f,e.copy(i).addScaledVector(go,o).addScaledVector(xo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vi):Vi.fromBufferAttribute(r,o),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yc.copy(i.boundingBox)),yc.applyMatrix4(t.matrixWorld),this.union(yc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pa),vc.subVectors(this.max,Pa),_o.subVectors(t.a,Pa),yo.subVectors(t.b,Pa),vo.subVectors(t.c,Pa),rr.subVectors(yo,_o),or.subVectors(vo,yo),Cr.subVectors(_o,vo);let e=[0,-rr.z,rr.y,0,-or.z,or.y,0,-Cr.z,Cr.y,rr.z,0,-rr.x,or.z,0,-or.x,Cr.z,0,-Cr.x,-rr.y,rr.x,0,-or.y,or.x,0,-Cr.y,Cr.x,0];return!Af(e,_o,yo,vo,vc)||(e=[1,0,0,0,1,0,0,0,1],!Af(e,_o,yo,vo,vc))?!1:(Mc.crossVectors(rr,or),e=[Mc.x,Mc.y,Mc.z],Af(e,_o,yo,vo,vc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ts=[new N,new N,new N,new N,new N,new N,new N,new N],Vi=new N,yc=new vi,_o=new N,yo=new N,vo=new N,rr=new N,or=new N,Cr=new N,Pa=new N,vc=new N,Mc=new N,Rr=new N;function Af(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Rr.fromArray(n,r);let a=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),l=t.dot(Rr),c=e.dot(Rr),h=i.dot(Rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var un=new N,bc=new Q,l_=0,fn=class extends Gi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:l_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yd,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=t!==void 0?du(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bc.fromBufferAttribute(this,e),bc.applyMatrix3(t),this.setXY(e,bc.x,bc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wd(t,this.array)}};var lr=class extends fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ja=class extends fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var le=class extends fn{constructor(t,e,i){super(new Float32Array(t),e,i)}},c_=new vi,Ia=new N,Cf=new N,ls=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):c_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ia.subVectors(t,this.center);let e=Ia.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ia,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ia.copy(t.center).add(Cf)),this.expandByPoint(Ia.copy(t.center).sub(Cf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},h_=0,Ii=new te,Rf=new wn,Mo=new N,_i=new vi,La=new vi,Mn=new N,Je=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fx(t)?Ja:lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new he().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,e,i){return Ii.makeTranslation(t,e,i),this.applyMatrix4(Ii),this}scale(t,e,i){return Ii.makeScale(t,e,i),this.applyMatrix4(Ii),this}lookAt(t){return Rf.lookAt(t),Rf.updateMatrix(),this.applyMatrix4(Rf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];La.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(_i.min,La.min),_i.expandByPoint(Mn),Mn.addVectors(_i.max,La.max),_i.expandByPoint(Mn)):(_i.expandByPoint(La.min),_i.expandByPoint(La.max))}_i.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mn.fromBufferAttribute(a,c),l&&(Mo.fromBufferAttribute(t,c),Mn.add(Mo)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new N,l[A]=new N;let h=new N,u=new N,p=new N,d=new Q,g=new Q,v=new Q,m=new N,f=new N;function x(A,C,I){c[A]=c[C]=c[I]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,C),p.fromBufferAttribute(i,I),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,I),u.sub(h),p.sub(h),g.sub(d),v.sub(d);let P=1/(g.x*v.y-v.x*g.y);isFinite(P)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(P),f.copy(p).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(P),a[A].add(m),a[C].add(m),a[I].add(m),l[A].add(f),l[C].add(f),l[I].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,C=S.length;A<C;++A){let I=S[A],P=I.start,D=I.count;for(let R=P,U=P+D;R<U;R+=3)x(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let _=new N,b=new N,y=new N,M=new N;function w(A){y.fromBufferAttribute(s,A),M.copy(y);let C=a[A];_.copy(C),_.sub(y.multiplyScalar(y.dot(C))).normalize(),b.crossVectors(M,C);let P=b.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,P)}for(let A=0,C=i.count;A<C;++A)c[A]&&w(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let f=0;f<h;f++)p[g++]=c[d++]}return new fn(p,h,u)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=t(p,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ja=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yd,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=s0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=s0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function s0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ds()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var jn=new N,ko=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?du(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)jn.fromBufferAttribute(this,e),jn.applyMatrix4(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)jn.fromBufferAttribute(this,e),jn.applyNormalMatrix(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)jn.fromBufferAttribute(this,e),jn.transformDirection(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wd(t,this.data.array)}},Pf=new N,u_=new N,f_=new he,yi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Pf.subVectors(i,e).cross(u_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Pf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||f_.getNormalMatrix(t),s=this.coplanarPoint(Pf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},d_=0,cs=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Jo,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ed,this.blendDst=nd,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wc,this.stencilZFail=Wc,this.stencilZPass=Wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new yi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Q().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Q().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Is=class extends cs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bo,Da=new N,So=new N,wo=new N,Eo=new Q,Na=new Q,xm=new te,Sc=new N,Fa=new N,wc=new N,r0=new Q,If=new Q,o0=new Q,cr=class extends wn{constructor(t=new Is){if(super(),this.isSprite=!0,this.type="Sprite",bo===void 0){bo=new Je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ja(e,5);bo.setIndex([0,1,2,0,2,3]),bo.setAttribute("position",new ko(i,3,0,!1)),bo.setAttribute("uv",new ko(i,2,3,!1))}this.geometry=bo,this.material=t,this.center=new Q(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),So.setFromMatrixScale(this.matrixWorld),xm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&So.multiplyScalar(-wo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ec(Sc.set(-.5,-.5,0),wo,o,So,s,r),Ec(Fa.set(.5,-.5,0),wo,o,So,s,r),Ec(wc.set(.5,.5,0),wo,o,So,s,r),r0.set(0,0),If.set(1,0),o0.set(1,1);let a=t.ray.intersectTriangle(Sc,Fa,wc,!1,Da);if(a===null&&(Ec(Fa.set(-.5,.5,0),wo,o,So,s,r),If.set(0,1),a=t.ray.intersectTriangle(Sc,wc,Fa,!1,Da),a===null))return;let l=t.ray.origin.distanceTo(Da);l<t.near||l>t.far||e.push({distance:l,point:Da.clone(),uv:Cs.getInterpolation(Da,Sc,Fa,wc,r0,If,o0,new Q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ec(n,t,e,i,s,r){Eo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Na.x=r*Eo.x-s*Eo.y,Na.y=s*Eo.x+r*Eo.y):Na.copy(Eo),n.copy(t),n.x+=Na.x,n.y+=Na.y,n.applyMatrix4(xm)}var As=new N,Lf=new N,Tc=new N,Ac=new N,hr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,As)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=As.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(As.copy(this.origin).addScaledVector(this.direction,e),As.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Lf.copy(t).add(e).multiplyScalar(.5),Tc.copy(e).sub(t).normalize(),Ac.copy(this.origin).sub(Lf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Tc),a=Ac.dot(this.direction),l=-Ac.dot(Tc),c=Ac.lengthSq(),h=Math.abs(1-o*o),u,p,d,g;if(h>0)if(u=o*l-a,p=o*a-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let v=1/h;u*=v,p*=v,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lf).addScaledVector(Tc,p),d}intersectSphere(t,e){if(t.radius<0)return null;As.subVectors(t.center,this.origin);let i=As.dot(this.direction),s=As.dot(As)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,As)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,p=t.y-o.y,d=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,f=i.x-o.x,x=i.y-o.y,S=i.z-o.z,_=Math.abs(l),b=Math.abs(c),y=Math.abs(h),M,w,A,C,I,P,D,R,U,V,F,G;if(_>=b&&_>=y?(A=l,P=u,U=g,G=f,l>=0?(M=c,w=h,C=p,I=d,D=v,R=m,V=x,F=S):(M=h,w=c,C=d,I=p,D=m,R=v,V=S,F=x)):b>=y?(A=c,P=p,U=v,G=x,c>=0?(M=h,w=l,C=d,I=u,D=m,R=g,V=S,F=f):(M=l,w=h,C=u,I=d,D=g,R=m,V=f,F=S)):(A=h,P=d,U=m,G=S,h>=0?(M=l,w=c,C=u,I=p,D=g,R=v,V=f,F=x):(M=c,w=l,C=p,I=u,D=v,R=g,V=x,F=f)),A===0)return null;let k=M/A,Y=w/A,Z=1/A,ut=C-k*P,xt=I-Y*P,B=D-k*U,tt=R-Y*U,at=V-k*G,Nt=F-Y*G,ct=at*tt-Nt*B,Ut=ut*Nt-xt*at,Se=B*xt-tt*ut;if(s){if(ct<0||Ut<0||Se<0)return null}else if((ct<0||Ut<0||Se<0)&&(ct>0||Ut>0||Se>0))return null;let Vt=ct+Ut+Se;if(Vt===0)return null;let Ft=Z*(ct*P+Ut*U+Se*G);return(Vt>0?Ft<0:Ft>0)?null:this.at(Ft/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},a0=new te,Pr=new hr,Cc=new ls,l0=new N,Rc=new N,Pc=new N,Ic=new N,Df=new N,Lc=new N,c0=new N,Dc=new N,Re=class extends wn{constructor(t=new Je,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Lc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Df.fromBufferAttribute(u,t),o?Lc.addScaledVector(Df,h):Lc.addScaledVector(Df.sub(e),h))}e.add(Lc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cc.copy(i.boundingSphere),Cc.applyMatrix4(r),Pr.copy(t.ray).recast(t.near),!(Cc.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Cc,l0)===null||Pr.origin.distanceToSquared(l0)>(t.far-t.near)**2))&&(a0.copy(r).invert(),Pr.copy(t.ray).applyMatrix4(a0),!(i.boundingBox!==null&&Pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],f=o[m.materialIndex],x=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,b=S;_<b;_+=3){let y=a.getX(_),M=a.getX(_+1),w=a.getX(_+2);s=Nc(this,f,t,i,c,h,u,y,M,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,f=v;m<f;m+=3){let x=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);s=Nc(this,o,t,i,c,h,u,x,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],f=o[m.materialIndex],x=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,b=S;_<b;_+=3){let y=_,M=_+1,w=_+2;s=Nc(this,f,t,i,c,h,u,y,M,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,f=v;m<f;m+=3){let x=m,S=m+1,_=m+2;s=Nc(this,o,t,i,c,h,u,x,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function p_(n,t,e,i,s,r,o,a){let l;if(t.side===Ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===_r,a),l===null)return null;Dc.copy(a),Dc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Dc);return c<e.near||c>e.far?null:{distance:c,point:Dc.clone(),object:n}}function Nc(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Rc),n.getVertexPosition(l,Pc),n.getVertexPosition(c,Ic);let h=p_(n,t,e,i,Rc,Pc,Ic,c0);if(h){let u=new N;Cs.getBarycoord(c0,Rc,Pc,Ic,u),s&&(h.uv=Cs.getInterpolatedAttribute(s,a,l,c,u,new Q)),r&&(h.uv1=Cs.getInterpolatedAttribute(r,a,l,c,u,new Q)),o&&(h.normal=Cs.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new N,materialIndex:0};Cs.getNormal(Rc,Pc,Ic,p.normal),h.face=p,h.barycoord=u}return h}var Ua=new Ve,h0=new Ve,u0=new Ve,m_=new Ve,f0=new te,Fc=new N,Nf=new ls,d0=new te,Ff=new hr,Bo=class extends Re{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bf,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new vi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Fc),this.boundingBox.expandByPoint(Fc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ls),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Fc),this.boundingSphere.expandByPoint(Fc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nf.copy(this.boundingSphere),Nf.applyMatrix4(s),t.ray.intersectsSphere(Nf)!==!1&&(d0.copy(s).invert(),Ff.copy(t.ray).applyMatrix4(d0),!(this.boundingBox!==null&&Ff.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ff)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ve,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;h0.fromBufferAttribute(s.attributes.skinIndex,t),u0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ua.copy(e),e.set(0,0,0,0)):(Ua.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ua.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=u0.getComponent(r);if(o!==0){let a=h0.getComponent(r);f0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(m_.copy(Ua).applyMatrix4(f0),o)}}return e.isVector4&&(e.w=Ua.w),e.applyMatrix4(this.bindMatrixInverse)}},ur=class extends wn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ho=class extends ti{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Sn,h=Sn,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},p0=new te,g_=new te,Vo=class n{constructor(t=[],e=[]){this.uuid=ds(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new te;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:g_;p0.multiplyMatrices(a,e[r]),p0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ho(e,t,t,Ui,Ei);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(Qt("Skeleton: No bone found with UUID:",r),o=new ur),this.bones.push(o),this.boneInverses.push(new te().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Go=class extends fn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},To=new te,m0=new te,Uc=[],g0=new vi,x_=new te,Oa=new Re,za=new ls,Wn=class extends Re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Go(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,x_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,To),g0.copy(t.boundingBox).applyMatrix4(To),this.boundingBox.union(g0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,To),za.copy(t.boundingSphere).applyMatrix4(To),this.boundingSphere.union(za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(i),t.ray.intersectsSphere(za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,To),m0.multiplyMatrices(i,To),Oa.matrixWorld=m0,Oa.raycast(t,Uc);for(let o=0,a=Uc.length;o<a;o++){let l=Uc[o];l.instanceId=r,l.object=this,e.push(l)}Uc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ho(new Float32Array(s*this.count),s,this.count,Dh,Ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ir=new ls,__=new Q(.5,.5),Oc=new N,fr=class{constructor(t=new yi,e=new yi,i=new yi,s=new yi,r=new yi,o=new yi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Li,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],d=r[7],g=r[8],v=r[9],m=r[10],f=r[11],x=r[12],S=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,f-g,b-x).normalize(),s[1].setComponents(c+o,d+h,f+g,b+x).normalize(),s[2].setComponents(c+a,d+u,f+v,b+S).normalize(),s[3].setComponents(c-a,d-u,f-v,b-S).normalize(),i)s[4].setComponents(l,p,m,_).normalize(),s[5].setComponents(c-l,d-p,f-m,b-_).normalize();else if(s[4].setComponents(c-l,d-p,f-m,b-_).normalize(),e===Li)s[5].setComponents(c+l,d+p,f+m,b+_).normalize();else if(e===Lo)s[5].setComponents(l,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(t){Ir.center.set(0,0,0);let e=__.distanceTo(t.center);return Ir.radius=.7071067811865476+e,Ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Oc.x=s.normal.x>0?t.max.x:t.min.x,Oc.y=s.normal.y>0?t.max.y:t.min.y,Oc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},x0=new te,sh=class n{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];x0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fr),i[s].setFromProjectionMatrix(x0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Qa=class extends ti{constructor(t=[],e=Vr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mi=class extends ti{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ls=class extends ti{constructor(t,e,i=qi,s,r,o,a=Sn,l=Sn,c,h=Ps,u=1){if(h!==Ps&&h!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},tl=class extends Ls{constructor(t,e=qi,i=Vr,s,r,o=Sn,a=Sn,l,c=Ps){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},el=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hs=class n extends Je{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(v,m,f,x,S,_,b,y,M,w,A){let C=_/M,I=b/w,P=_/2,D=b/2,R=y/2,U=M+1,V=w+1,F=0,G=0,k=new N;for(let Y=0;Y<V;Y++){let Z=Y*I-D;for(let ut=0;ut<U;ut++){let xt=ut*C-P;k[v]=xt*x,k[m]=Z*S,k[f]=R,c.push(k.x,k.y,k.z),k[v]=0,k[m]=0,k[f]=y>0?1:-1,h.push(k.x,k.y,k.z),u.push(ut/M),u.push(1-Y/w),F+=1}}for(let Y=0;Y<w;Y++)for(let Z=0;Z<M;Z++){let ut=p+Z+U*Y,xt=p+Z+U*(Y+1),B=p+(Z+1)+U*(Y+1),tt=p+(Z+1)+U*Y;l.push(ut,xt,tt),l.push(xt,B,tt),G+=6}a.addGroup(d,G,A),d+=G,p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Nr=class n extends Je{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,d=2*u+p,g=i*2+r,v=s+1,m=new N,f=new N;for(let x=0;x<=g;x++){let S=0,_=0,b=0,y=0;if(x<=i){let A=x/i,C=A*Math.PI/2;_=-h-t*Math.cos(C),b=t*Math.sin(C),y=-t*Math.cos(C),S=A*u}else if(x<=i+r){let A=(x-i)/r;_=-h+A*e,b=t,y=0,S=u+A*p}else{let A=(x-i-r)/i,C=A*Math.PI/2;_=h+t*Math.sin(C),b=t*Math.cos(C),y=t*Math.sin(C),S=u+p+A*u}let M=Math.max(0,Math.min(1,S/d)),w=0;x===0?w=.5/s:x===g&&(w=-.5/s);for(let A=0;A<=s;A++){let C=A/s,I=C*Math.PI*2,P=Math.sin(I),D=Math.cos(I);f.x=-b*D,f.y=_,f.z=b*P,a.push(f.x,f.y,f.z),m.set(-b*D,y,b*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+w,M)}if(x>0){let A=(x-1)*v;for(let C=0;C<s;C++){let I=A+C,P=A+C+1,D=x*v+C,R=x*v+C+1;o.push(I,P,D),o.push(P,R,D)}}}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Fr=class n extends Je{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new Q;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cn=class n extends Je{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],g=0,v=[],m=i/2,f=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(p,3)),this.setAttribute("uv",new le(d,2));function x(){let _=new N,b=new N,y=0,M=(e-t)/i;for(let w=0;w<=r;w++){let A=[],C=w/r,I=C*(e-t)+t;for(let P=0;P<=s;P++){let D=P/s,R=D*l+a,U=Math.sin(R),V=Math.cos(R);b.x=I*U,b.y=-C*i+m,b.z=I*V,u.push(b.x,b.y,b.z),_.set(U,M,V).normalize(),p.push(_.x,_.y,_.z),d.push(D,1-C),A.push(g++)}v.push(A)}for(let w=0;w<s;w++)for(let A=0;A<r;A++){let C=v[A][w],I=v[A+1][w],P=v[A+1][w+1],D=v[A][w+1];(t>0||A!==0)&&(h.push(C,I,D),y+=3),(e>0||A!==r-1)&&(h.push(I,P,D),y+=3)}c.addGroup(f,y,0),f+=y}function S(_){let b=g,y=new Q,M=new N,w=0,A=_===!0?t:e,C=_===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*C,0),p.push(0,C,0),d.push(.5,.5),g++;let I=g;for(let P=0;P<=s;P++){let R=P/s*l+a,U=Math.cos(R),V=Math.sin(R);M.x=A*V,M.y=m*C,M.z=A*U,u.push(M.x,M.y,M.z),p.push(0,C,0),y.x=U*.5+.5,y.y=V*.5*C+.5,d.push(y.x,y.y),g++}for(let P=0;P<s;P++){let D=b+P,R=I+P;_===!0?h.push(R,R+1,D):h.push(R+1,R,D),w+=3}c.addGroup(f,w,_===!0?1:2),f+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ds=class n extends cn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nl=class n extends Je{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new N,_=new N,b=new N;for(let y=0;y<e.length;y+=3)d(e[y+0],S),d(e[y+1],_),d(e[y+2],b),l(S,_,b,x)}function l(x,S,_,b){let y=b+1,M=[];for(let w=0;w<=y;w++){M[w]=[];let A=x.clone().lerp(_,w/y),C=S.clone().lerp(_,w/y),I=y-w;for(let P=0;P<=I;P++)P===0&&w===y?M[w][P]=A:M[w][P]=A.clone().lerp(C,P/I)}for(let w=0;w<y;w++)for(let A=0;A<2*(y-w)-1;A++){let C=Math.floor(A/2);A%2===0?(p(M[w][C+1]),p(M[w+1][C]),p(M[w][C])):(p(M[w][C+1]),p(M[w+1][C+1]),p(M[w+1][C]))}}function c(x){let S=new N;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(x),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let x=new N;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let _=m(x)/2/Math.PI+.5,b=f(x)/Math.PI+.5;o.push(_,1-b)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){let S=o[x+0],_=o[x+2],b=o[x+4],y=Math.max(S,_,b),M=Math.min(S,_,b);y>.9&&M<.1&&(S<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function d(x,S){let _=x*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function g(){let x=new N,S=new N,_=new N,b=new N,y=new Q,M=new Q,w=new Q;for(let A=0,C=0;A<r.length;A+=9,C+=6){x.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),y.set(o[C+0],o[C+1]),M.set(o[C+2],o[C+3]),w.set(o[C+4],o[C+5]),b.copy(x).add(S).add(_).divideScalar(3);let I=m(b);v(y,C+0,x,I),v(M,C+2,S,I),v(w,C+4,_,I)}}function v(x,S,_,b){b<0&&x.x===1&&(o[S]=x.x-1),_.x===0&&_.z===0&&(o[S]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Q:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],o=[],a=new N,l=new te;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ge(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ge(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Wo=class extends bi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Q){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rh=class extends Wo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ed(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var _0=new N,y0=new N,Uf=new Ed,Of=new Ed,zf=new Ed,Ns=class extends bi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(y0.subVectors(s[0],s[1]).add(s[0]),c=y0);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Uf.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,v,m),Of.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,v,m),zf.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Uf.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Of.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),zf.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(Uf.calc(l),Of.calc(l),zf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function v0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function y_(n,t){let e=1-n;return e*e*t}function v_(n,t){return 2*(1-n)*n*t}function M_(n,t){return n*n*t}function Va(n,t,e,i){return y_(n,t)+v_(n,e)+M_(n,i)}function b_(n,t){let e=1-n;return e*e*e*t}function S_(n,t){let e=1-n;return 3*e*e*n*t}function w_(n,t){return 3*(1-n)*n*n*t}function E_(n,t){return n*n*n*t}function Ga(n,t,e,i,s){return b_(n,t)+S_(n,e)+w_(n,i)+E_(n,s)}var il=class extends bi{constructor(t=new Q,e=new Q,i=new Q,s=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Q){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ga(t,s.x,r.x,o.x,a.x),Ga(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oh=class extends bi{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ga(t,s.x,r.x,o.x,a.x),Ga(t,s.y,r.y,o.y,a.y),Ga(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sl=class extends bi{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ah=class extends bi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends bi{constructor(t=new Q,e=new Q,i=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Q){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Va(t,s.x,r.x,o.x),Va(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends bi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Va(t,s.x,r.x,o.x),Va(t,s.y,r.y,o.y),Va(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(v0(a,l.x,c.x,h.x,u.x),v0(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this}},lh=Object.freeze({__proto__:null,ArcCurve:rh,CatmullRomCurve3:Ns,CubicBezierCurve:il,CubicBezierCurve3:oh,EllipseCurve:Wo,LineCurve:sl,LineCurve3:ah,QuadraticBezierCurve:rl,QuadraticBezierCurve3:ol,SplineCurve:al}),ch=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new lh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ll=class extends ch{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new sl(this.currentPoint.clone(),new Q(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new rl(this.currentPoint.clone(),new Q(t,e),new Q(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new il(this.currentPoint.clone(),new Q(t,e),new Q(i,s),new Q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new al(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Wo(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xo=class extends ll{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ll().fromJSON(s))}return this}};function T_(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=_m(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=I_(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let p=e;p<s;p+=e){let d=n[p],g=n[p+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return cl(r,o,e,a,l,c,0),o}function _m(n,t,e,i,s){let r;if(s===V_(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=M0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=M0(o/i|0,n[o],n[o+1],r);return r&&qo(r,r.next)&&(ul(r),r=r.next),r}function Ur(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(qo(e,e.next)||en(e.prev,e,e.next)===0)){if(ul(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function cl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&U_(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?C_(n,i,s,r):A_(n)){t.push(l.i,n.i,c.i),ul(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=R_(Ur(n),t),cl(n,t,e,i,s,r,2)):o===2&&P_(n,t,e,i,s,r):cl(Ur(n),t,e,i,s,r,1);break}}}function A_(n){let t=n.prev,e=n,i=n.next;if(en(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=d&&ka(s,a,r,l,o,c,g.x,g.y)&&en(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function C_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(en(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,d=Math.min(a,l,c),g=Math.min(h,u,p),v=Math.max(a,l,c),m=Math.max(h,u,p),f=Xf(d,g,t,e,i),x=Xf(v,m,t,e,i),S=n.prevZ,_=n.nextZ;for(;S&&S.z>=f&&_&&_.z<=x;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&ka(a,h,l,u,c,p,S.x,S.y)&&en(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ka(a,h,l,u,c,p,_.x,_.y)&&en(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=f;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&ka(a,h,l,u,c,p,S.x,S.y)&&en(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ka(a,h,l,u,c,p,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function R_(n,t){let e=n;do{let i=e.prev,s=e.next.next;!qo(i,s)&&vm(i,e,e.next,s)&&hl(i,s)&&hl(s,i)&&(t.push(i.i,e.i,s.i),ul(e),ul(e.next),e=n=s),e=e.next}while(e!==n);return Ur(e)}function P_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&k_(o,a)){let l=Mm(o,a);o=Ur(o,o.next),l=Ur(l,l.next),cl(o,t,e,i,s,r,0),cl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function I_(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=_m(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(z_(c))}s.sort(L_);for(let r=0;r<s.length;r++)e=D_(s[r],e);return e}function L_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function D_(n,t){let e=N_(n,t);if(!e)return t;let i=Mm(e,n);return Ur(i,i.next),Ur(e,e.next)}function N_(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(qo(n,e))return e;do{if(qo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ym(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);hl(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&F_(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function F_(n,t){return en(n.prev,n,t.prev)<0&&en(t.next,n,n.next)<0}function U_(n,t,e,i){let s=n;do s.z===0&&(s.z=Xf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,O_(s)}function O_(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Xf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function z_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ym(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ka(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&ym(n,t,e,i,s,r,o,a)}function k_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!B_(n,t)&&(hl(n,t)&&hl(t,n)&&H_(n,t)&&(en(n.prev,n,t.prev)||en(n,t.prev,t))||qo(n,t)&&en(n.prev,n,n.next)>0&&en(t.prev,t,t.next)>0)}function en(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function qo(n,t){return n.x===t.x&&n.y===t.y}function vm(n,t,e,i){let s=kc(en(n,t,e)),r=kc(en(n,t,i)),o=kc(en(e,i,n)),a=kc(en(e,i,t));return!!(s!==r&&o!==a||s===0&&zc(n,e,t)||r===0&&zc(n,i,t)||o===0&&zc(e,n,i)||a===0&&zc(e,t,i))}function zc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function kc(n){return n>0?1:n<0?-1:0}function B_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&vm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function hl(n,t){return en(n.prev,n,n.next)<0?en(n,t,n.next)>=0&&en(n,n.prev,t)>=0:en(n,t,n.prev)<0||en(n,n.next,t)<0}function H_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Mm(n,t){let e=qf(n.i,n.x,n.y),i=qf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function M0(n,t,e,i){let s=qf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ul(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Yf=class{static triangulate(t,e,i=2){return T_(t,e,i)}},Lr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];b0(t),S0(i,t);let o=t.length;e.forEach(b0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,S0(i,e[l]);let a=Yf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function b0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function S0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var fl=class n extends Je{constructor(t=new Xo([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:G_,S,_=!1,b,y,M,w;if(f){S=f.getSpacedPoints(h),_=!0,p=!1;let ot=f.isCatmullRomCurve3?f.closed:!1;b=f.computeFrenetFrames(h,ot),y=new N,M=new N,w=new N}p||(m=0,d=0,g=0,v=0);let A=a.extractPoints(c),C=A.shape,I=A.holes;if(!Lr.isClockWise(C)){C=C.reverse();for(let ot=0,Tt=I.length;ot<Tt;ot++){let bt=I[ot];Lr.isClockWise(bt)&&(I[ot]=bt.reverse())}}function D(ot){let bt=10000000000000001e-36,Ot=ot[0];for(let Rt=1;Rt<=ot.length;Rt++){let ne=Rt%ot.length,Wt=ot[ne],de=Wt.x-Ot.x,we=Wt.y-Ot.y,Pe=de*de+we*we,H=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(Ot.x),Math.abs(Ot.y)),Ze=bt*H*H;if(Pe<=Ze){ot.splice(ne,1),Rt--;continue}Ot=Wt}}D(C),I.forEach(D);let R=I.length,U=C;for(let ot=0;ot<R;ot++){let Tt=I[ot];C=C.concat(Tt)}function V(ot,Tt,bt){return Tt||se("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(Tt,bt)}let F=C.length;function G(ot,Tt,bt){let Ot,Rt,ne,Wt=ot.x-Tt.x,de=ot.y-Tt.y,we=bt.x-ot.x,Pe=bt.y-ot.y,H=Wt*Wt+de*de,Ze=Wt*Pe-de*we;if(Math.abs(Ze)>Number.EPSILON){let xe=Math.sqrt(H),De=Math.sqrt(we*we+Pe*Pe),At=Tt.x-de/xe,$e=Tt.y+Wt/xe,$t=bt.x-Pe/De,oe=bt.y+we/De,L=(($t-At)*Pe-(oe-$e)*we)/(Wt*Pe-de*we);Ot=At+Wt*L-ot.x,Rt=$e+de*L-ot.y;let T=Ot*Ot+Rt*Rt;if(T<=2)return new Q(Ot,Rt);ne=Math.sqrt(T/2)}else{let xe=!1;Wt>Number.EPSILON?we>Number.EPSILON&&(xe=!0):Wt<-Number.EPSILON?we<-Number.EPSILON&&(xe=!0):Math.sign(de)===Math.sign(Pe)&&(xe=!0),xe?(Ot=-de,Rt=Wt,ne=Math.sqrt(H)):(Ot=Wt,Rt=de,ne=Math.sqrt(H/2))}return new Q(Ot/ne,Rt/ne)}let k=[];for(let ot=0,Tt=U.length,bt=Tt-1,Ot=ot+1;ot<Tt;ot++,bt++,Ot++)bt===Tt&&(bt=0),Ot===Tt&&(Ot=0),k[ot]=G(U[ot],U[bt],U[Ot]);let Y=[],Z,ut=k.concat();for(let ot=0,Tt=R;ot<Tt;ot++){let bt=I[ot];Z=[];for(let Ot=0,Rt=bt.length,ne=Rt-1,Wt=Ot+1;Ot<Rt;Ot++,ne++,Wt++)ne===Rt&&(ne=0),Wt===Rt&&(Wt=0),Z[Ot]=G(bt[Ot],bt[ne],bt[Wt]);Y.push(Z),ut=ut.concat(Z)}let xt;if(m===0)xt=Lr.triangulateShape(U,I);else{let ot=[],Tt=[];for(let bt=0;bt<m;bt++){let Ot=bt/m,Rt=d*Math.cos(Ot*Math.PI/2),ne=g*Math.sin(Ot*Math.PI/2)+v;for(let Wt=0,de=U.length;Wt<de;Wt++){let we=V(U[Wt],k[Wt],ne);Ut(we.x,we.y,-Rt),Ot===0&&ot.push(we)}for(let Wt=0,de=R;Wt<de;Wt++){let we=I[Wt];Z=Y[Wt];let Pe=[];for(let H=0,Ze=we.length;H<Ze;H++){let xe=V(we[H],Z[H],ne);Ut(xe.x,xe.y,-Rt),Ot===0&&Pe.push(xe)}Ot===0&&Tt.push(Pe)}}xt=Lr.triangulateShape(ot,Tt)}let B=xt.length,tt=g+v;for(let ot=0;ot<F;ot++){let Tt=p?V(C[ot],ut[ot],tt):C[ot];_?(M.copy(b.normals[0]).multiplyScalar(Tt.x),y.copy(b.binormals[0]).multiplyScalar(Tt.y),w.copy(S[0]).add(M).add(y),Ut(w.x,w.y,w.z)):Ut(Tt.x,Tt.y,0)}for(let ot=1;ot<=h;ot++)for(let Tt=0;Tt<F;Tt++){let bt=p?V(C[Tt],ut[Tt],tt):C[Tt];_?(M.copy(b.normals[ot]).multiplyScalar(bt.x),y.copy(b.binormals[ot]).multiplyScalar(bt.y),w.copy(S[ot]).add(M).add(y),Ut(w.x,w.y,w.z)):Ut(bt.x,bt.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){let Tt=ot/m,bt=d*Math.cos(Tt*Math.PI/2),Ot=g*Math.sin(Tt*Math.PI/2)+v;for(let Rt=0,ne=U.length;Rt<ne;Rt++){let Wt=V(U[Rt],k[Rt],Ot);Ut(Wt.x,Wt.y,u+bt)}for(let Rt=0,ne=I.length;Rt<ne;Rt++){let Wt=I[Rt];Z=Y[Rt];for(let de=0,we=Wt.length;de<we;de++){let Pe=V(Wt[de],Z[de],Ot);_?Ut(Pe.x,Pe.y+S[h-1].y,S[h-1].x+bt):Ut(Pe.x,Pe.y,u+bt)}}}at(),Nt();function at(){let ot=s.length/3;if(p){let Tt=0,bt=F*Tt;for(let Ot=0;Ot<B;Ot++){let Rt=xt[Ot];Se(Rt[2]+bt,Rt[1]+bt,Rt[0]+bt)}Tt=h+m*2,bt=F*Tt;for(let Ot=0;Ot<B;Ot++){let Rt=xt[Ot];Se(Rt[0]+bt,Rt[1]+bt,Rt[2]+bt)}}else{for(let Tt=0;Tt<B;Tt++){let bt=xt[Tt];Se(bt[2],bt[1],bt[0])}for(let Tt=0;Tt<B;Tt++){let bt=xt[Tt];Se(bt[0]+F*h,bt[1]+F*h,bt[2]+F*h)}}i.addGroup(ot,s.length/3-ot,0)}function Nt(){let ot=s.length/3,Tt=0;ct(U,Tt),Tt+=U.length;for(let bt=0,Ot=I.length;bt<Ot;bt++){let Rt=I[bt];ct(Rt,Tt),Tt+=Rt.length}i.addGroup(ot,s.length/3-ot,1)}function ct(ot,Tt){let bt=ot.length;for(;--bt>=0;){let Ot=bt,Rt=bt-1;Rt<0&&(Rt=ot.length-1);for(let ne=0,Wt=h+m*2;ne<Wt;ne++){let de=F*ne,we=F*(ne+1),Pe=Tt+Ot+de,H=Tt+Rt+de,Ze=Tt+Rt+we,xe=Tt+Ot+we;Vt(Pe,H,Ze,xe)}}}function Ut(ot,Tt,bt){l.push(ot),l.push(Tt),l.push(bt)}function Se(ot,Tt,bt){Ft(ot),Ft(Tt),Ft(bt);let Ot=s.length/3,Rt=x.generateTopUV(i,s,Ot-3,Ot-2,Ot-1);ee(Rt[0]),ee(Rt[1]),ee(Rt[2])}function Vt(ot,Tt,bt,Ot){Ft(ot),Ft(Tt),Ft(Ot),Ft(Tt),Ft(bt),Ft(Ot);let Rt=s.length/3,ne=x.generateSideWallUV(i,s,Rt-6,Rt-3,Rt-2,Rt-1);ee(ne[0]),ee(ne[1]),ee(ne[3]),ee(ne[1]),ee(ne[2]),ee(ne[3])}function Ft(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function ee(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return W_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new lh[s.type]().fromJSON(s)),new n(i,t.options)}},G_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Q(r,o),new Q(a,l),new Q(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],p=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Q(o,1-l),new Q(c,1-u),new Q(p,1-g),new Q(v,1-f)]:[new Q(a,1-l),new Q(h,1-u),new Q(d,1-g),new Q(m,1-f)]}};function W_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Or=class n extends nl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Fs=class n extends Je{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ge(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new N,p=new Q,d=new N,g=new N,v=new N,m=0,f=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,d.x=f*1,d.y=-m,d.z=f*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,d.x=f*1,d.y=-m,d.z=f*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=e;x++){let S=i+x*h*s,_=Math.sin(S),b=Math.cos(S);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*_,u.y=t[y].y,u.z=t[y].x*b,o.push(u.x,u.y,u.z),p.x=x/e,p.y=y/(t.length-1),a.push(p.x,p.y);let M=l[3*y+0]*_,w=l[3*y+1],A=l[3*y+0]*b;c.push(M,w,A)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){let _=S+x*t.length,b=_,y=_+t.length,M=_+t.length+1,w=_+1;r.push(b,y,w),r.push(M,w,y)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},dl=class n extends nl{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},us=class n extends Je{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,d=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let x=f*p-o;for(let S=0;S<c;S++){let _=S*u-r;g.push(_,-x,0),v.push(0,0,1),m.push(S/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){let S=x+c*f,_=x+c*(f+1),b=x+1+c*(f+1),y=x+1+c*f;d.push(S,_,y),d.push(_,b,y)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},pl=class n extends Je{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,p=(e-t)/s,d=new N,g=new Q;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let f=r+m/i*o;d.x=u*Math.cos(f),d.y=u*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let v=0;v<s;v++){let m=v*(i+1);for(let f=0;f<i;f++){let x=f+m,S=x,_=x+i+1,b=x+i+2,y=x+1;a.push(S,_,y),a.push(_,b,y)}}this.setIndex(a),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var nn=class n extends Je{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,p=new N,d=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){let x=[],S=f/i,_=o+S*a,b=t*Math.cos(_),y=Math.sqrt(t*t-b*b),M=0;f===0&&o===0?M=.5/e:f===i&&l===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let A=w/e,C=s+A*r;u.x=-y*Math.cos(C),u.y=b,u.z=y*Math.sin(C),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(A+M,1-S),x.push(c++)}h.push(x)}for(let f=0;f<i;f++)for(let x=0;x<e;x++){let S=h[f][x+1],_=h[f][x],b=h[f+1][x],y=h[f+1][x+1];(f!==0||o>0)&&d.push(S,_,y),(f!==i-1||l<Math.PI)&&d.push(_,b,y)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var In=class n extends Je{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new N,d=new N,g=new N;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let f=0;f<=s;f++){let x=f/s*r;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),g.subVectors(d,p).normalize(),h.push(g.x,g.y,g.z),u.push(f/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let f=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,S=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(f,x,_),l.push(x,S,_)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var dr=class n extends Je{constructor(t=new ol(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new Q,h=new N,u=[],p=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(p,3)),this.setAttribute("uv",new le(d,2));function v(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),x(),f()}function m(S){h=t.getPointAt(S/e,h);let _=o.normals[S],b=o.binormals[S];for(let y=0;y<=s;y++){let M=y/s*Math.PI*2,w=Math.sin(M),A=-Math.cos(M);l.x=A*_.x+w*b.x,l.y=A*_.y+w*b.y,l.z=A*_.z+w*b.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=e;S++)for(let _=1;_<=s;_++){let b=(s+1)*(S-1)+(_-1),y=(s+1)*S+(_-1),M=(s+1)*S+_,w=(s+1)*(S-1)+_;g.push(b,y,w),g.push(y,M,w)}}function x(){for(let S=0;S<=e;S++)for(let _=0;_<=s;_++)c.x=S/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new lh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Xr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(w0(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(w0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Xn(n){let t={};for(let e=0;e<n.length;e++){let i=Xr(n[e]);for(let s in i)t[s]=i[s]}return t}function w0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function X_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Td(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var bm={clone:Xr,merge:Xn},q_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q_,this.fragmentShader=Y_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=X_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Q().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[i].value=new he().fromArray(s.value);break;case"m4":this.uniforms[i].value=new te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hh=class extends Di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Si=class extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wi=class extends Si{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var zr=class extends cs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Th,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uh=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fh=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ao(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Bc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var pr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dh=class extends pr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vf,endingEnd:Vf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gf:r=t,a=2*e-i;break;case Wf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gf:o=t,l=2*i-e;break;case Wf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,f=-p*m+2*p*v-p*g,x=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,S=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let b=0;b!==a;++b)r[b]=f*o[h+b]+x*o[c+b]+S*o[l+b]+_*o[u+b];return r}},ph=class extends pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},mh=class extends pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gh=class extends pr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let p=a*2,d=t-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],f=d*p+g*2,x=u[f],S=u[f+1],_=t*p+g*2,b=h[_],y=h[_+1],M=K_(i,e,x,b,s);r[g]=Sm(M,v,S,y,m)}return r}};function Sm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Z_(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function K_(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Sm(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Z_(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var wi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ao(e,this.TimeBufferType),this.values=Ao(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ao(t.times,Array),values:Ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Bc(t.settings)&&(i.settings={inTangents:Ao(t.settings.inTangents,Array),outTangents:Ao(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wa:e=this.InterpolantFactoryMethodDiscrete;break;case th:e=this.InterpolantFactoryMethodLinear;break;case Gc:e=this.InterpolantFactoryMethodSmooth;break;case Hf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return th;case this.InterpolantFactoryMethodSmooth:return Gc;case this.InterpolantFactoryMethodBezier:return Hf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Bc(this.settings)&&(E0(this.settings.inTangents,t),E0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Bc(this.settings)&&(T0(this.settings.inTangents,t),T0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ux(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Gc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,p=u-i,d=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[p+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,p=o*i;for(let d=0;d!==i;++d)e[p+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Bc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function E0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function T0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=th;var mr=class extends wi{constructor(t,e,i){super(t,e,i)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Wa;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};xh.prototype.ValueTypeName="color";var _h=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};_h.prototype.ValueTypeName="number";var yh=class extends pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ml=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new yh(this.times,this.values,this.getValueSize(),t)}};ml.prototype.ValueTypeName="quaternion";ml.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends wi{constructor(t,e,i){super(t,e,i)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Wa;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};vh.prototype.ValueTypeName="vector";var Mh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wm=new Mh,bh=class{constructor(t){this.manager=t!==void 0?t:wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bh.DEFAULT_MATERIAL_NAME="__DEFAULT";var gl=class extends wn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Yo=class extends gl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},kf=new te,A0=new N,C0=new N,Sh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;A0.setFromMatrixPosition(t.matrixWorld),e.position.copy(A0),C0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(C0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){kf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(kf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Lo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(kf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Hc=new N,Vc=new dn,os=new N,xl=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hc,Vc,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Vc,os.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Hc,Vc,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Vc,os.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ar=new N,R0=new Q,P0=new Q,Vn=class extends xl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ar.x,ar.y).multiplyScalar(-t/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ar.x,ar.y).multiplyScalar(-t/ar.z)}getViewSize(t,e){return this.getViewBounds(t,R0,P0),e.subVectors(P0,R0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _l=class extends xl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zf=class extends Sh{constructor(){super(new _l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends gl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new Zf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Co=-90,Ro=1,Ko=class extends wn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(Co,Ro,t,e);s.layers=this.layers,this.add(s);let r=new Vn(Co,Ro,t,e);r.layers=this.layers,this.add(r);let o=new Vn(Co,Ro,t,e);o.layers=this.layers,this.add(o);let a=new Vn(Co,Ro,t,e);a.layers=this.layers,this.add(a);let l=new Vn(Co,Ro,t,e);l.layers=this.layers,this.add(l);let c=new Vn(Co,Ro,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},wh=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ad="\\[\\]\\.:\\/",$_=new RegExp("["+Ad+"]","g"),Cd="[^"+Ad+"]",J_="[^"+Ad.replace("\\.","")+"]",j_=/((?:WC+[\/:])*)/.source.replace("WC",Cd),Q_=/(WCOD+)?/.source.replace("WCOD",J_),ty=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cd),ey=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cd),ny=new RegExp("^"+j_+Q_+ty+ey+"$"),iy=["material","materials","bones","map"],Kf=class{constructor(t,e,i){let s=i||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($_,"")}static parseTrackName(t){let e=ny.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);iy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Kf;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aE=new Float32Array(1);var I0=new te,yl=class{constructor(t,e,i=0,s=1/0){this.ray=new hr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return I0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(I0),this}intersectObject(t,e=!0,i=[]){return $f(t,this,i,e),i.sort(L0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)$f(t[s],this,i,e);return i.sort(L0),i}};function L0(n,t){return n.distance-t.distance}function $f(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)$f(r[o],t,e,!0)}}var xr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Nd=class Nd{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Nd.prototype.isMatrix2=!0;var Jf=Nd;var vl=class extends Gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Rd(n,t,e,i){let s=sy(i);switch(e){case pd:return n*t;case Dh:return n*t/s.components*s.byteLength;case Nh:return n*t/s.components*s.byteLength;case yr:return n*t*2/s.components*s.byteLength;case Fh:return n*t*2/s.components*s.byteLength;case md:return n*t*3/s.components*s.byteLength;case Ui:return n*t*4/s.components*s.byteLength;case Uh:return n*t*4/s.components*s.byteLength;case Sl:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case El:case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zh:case Bh:return Math.max(n,16)*Math.max(t,8)/4;case Oh:case kh:return Math.max(n,8)*Math.max(t,8)/2;case Hh:case Vh:case Wh:case Xh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gh:case Al:case qh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Kh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case $h:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case eu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case iu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case su:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ru:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ou:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case au:case lu:case cu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case hu:case uu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Cl:case fu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sy(n){switch(n){case ui:case hd:return{byteLength:1,components:1};case Qo:case ud:case Yi:return{byteLength:2,components:1};case Ih:case Lh:return{byteLength:2,components:4};case qi:case Ph:case Ei:return{byteLength:4,components:1};case fd:case dd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qm(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function cy(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){let g=u[p],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,u[p]=v)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uy=`#ifdef USE_ALPHAHASH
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
#endif`,fy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,py=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,my=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gy=`#ifdef USE_AOMAP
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
#endif`,xy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_y=`#ifdef USE_BATCHING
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
#endif`,yy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,My=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,by=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sy=`#ifdef USE_IRIDESCENCE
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
#endif`,wy=`#ifdef USE_BUMPMAP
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
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dy=`#define PI 3.141592653589793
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
} // validated`,Ny=`vec3 transformedNormal = objectNormal;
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
#endif`,Fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Oy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ky="gl_FragColor = linearToOutputTexel( gl_FragColor );",By=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hy=`#ifdef USE_ENVMAP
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
#endif`,Vy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Wy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xy=`#ifdef USE_ENVMAP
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
#endif`,qy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ky=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$y=`#ifdef USE_GRADIENTMAP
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
}`,Jy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ev=`#ifdef USE_ENVMAP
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
#endif`,nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ov=`PhysicalMaterial material;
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
#endif`,av=`uniform sampler2D dfgLUT;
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
}`,lv=`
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yv=`#if defined( USE_POINTS_UV )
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
#endif`,vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sv=`#if defined( USE_MORPHCOLORS )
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
#endif`,wv=`#ifdef USE_MORPHNORMALS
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
#endif`,Tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lv=`#ifdef USE_NORMALMAP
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
#endif`,Dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ov=`#ifdef OPAQUE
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
}`,kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,Kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iM=`#ifdef USE_TRANSMISSION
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
#endif`,sM=`#ifdef USE_TRANSMISSION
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
#endif`,rM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hM=`uniform sampler2D t2D;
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
}`,uM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fM=`uniform float backgroundBlurriness;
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
}`,dM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mM=`#include <common>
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
}`,gM=`#if DEPTH_PACKING == 3200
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
}`,xM=`#define DISTANCE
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
}`,_M=`#define DISTANCE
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
}`,yM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MM=`uniform float scale;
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
}`,bM=`uniform vec3 diffuse;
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
}`,SM=`#include <common>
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
}`,wM=`uniform vec3 diffuse;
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
}`,EM=`#define LAMBERT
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
}`,TM=`#define LAMBERT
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
}`,AM=`#define MATCAP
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
}`,CM=`#define MATCAP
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
}`,RM=`#define NORMAL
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
}`,PM=`#define NORMAL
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
}`,IM=`#define PHONG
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
}`,LM=`#define PHONG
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
}`,DM=`#define STANDARD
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
}`,NM=`#define STANDARD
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
}`,FM=`#define TOON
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
}`,UM=`#define TOON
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
}`,OM=`uniform float size;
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
}`,zM=`uniform vec3 diffuse;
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
}`,kM=`#include <common>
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
}`,BM=`uniform vec3 color;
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
}`,HM=`uniform float rotation;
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
}`,VM=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:hy,alphahash_pars_fragment:uy,alphamap_fragment:fy,alphamap_pars_fragment:dy,alphatest_fragment:py,alphatest_pars_fragment:my,aomap_fragment:gy,aomap_pars_fragment:xy,batching_pars_vertex:_y,batching_vertex:yy,begin_vertex:vy,beginnormal_vertex:My,bsdfs:by,iridescence_fragment:Sy,bumpmap_pars_fragment:wy,clipping_planes_fragment:Ey,clipping_planes_pars_fragment:Ty,clipping_planes_pars_vertex:Ay,clipping_planes_vertex:Cy,color_fragment:Ry,color_pars_fragment:Py,color_pars_vertex:Iy,color_vertex:Ly,common:Dy,defaultnormal_vertex:Ny,displacementmap_pars_vertex:Fy,displacementmap_vertex:Uy,emissivemap_fragment:Oy,emissivemap_pars_fragment:zy,colorspace_fragment:ky,colorspace_pars_fragment:By,envmap_fragment:Hy,envmap_common_pars_fragment:Vy,envmap_pars_fragment:Gy,envmap_pars_vertex:Wy,envmap_physical_pars_fragment:ev,envmap_vertex:Xy,fog_vertex:qy,fog_pars_vertex:Yy,fog_fragment:Zy,fog_pars_fragment:Ky,gradientmap_pars_fragment:$y,lightmap_pars_fragment:Jy,lights_lambert_fragment:jy,lights_lambert_pars_fragment:Qy,lights_pars_begin:tv,lights_toon_fragment:nv,lights_toon_pars_fragment:iv,lights_phong_fragment:sv,lights_phong_pars_fragment:rv,lights_physical_fragment:ov,lights_physical_pars_fragment:av,lights_fragment_begin:lv,lights_fragment_maps:cv,lights_fragment_end:hv,lightprobes_pars_fragment:uv,logdepthbuf_fragment:fv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:gv,map_pars_fragment:xv,map_particle_fragment:_v,map_particle_pars_fragment:yv,metalnessmap_fragment:vv,metalnessmap_pars_fragment:Mv,morphinstance_vertex:bv,morphcolor_vertex:Sv,morphnormal_vertex:wv,morphtarget_pars_vertex:Ev,morphtarget_vertex:Tv,normal_fragment_begin:Av,normal_fragment_maps:Cv,normal_pars_fragment:Rv,normal_pars_vertex:Pv,normal_vertex:Iv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:Dv,clearcoat_normal_fragment_maps:Nv,clearcoat_pars_fragment:Fv,iridescence_pars_fragment:Uv,opaque_fragment:Ov,packing:zv,premultiplied_alpha_fragment:kv,project_vertex:Bv,dithering_fragment:Hv,dithering_pars_fragment:Vv,roughnessmap_fragment:Gv,roughnessmap_pars_fragment:Wv,shadowmap_pars_fragment:Xv,shadowmap_pars_vertex:qv,shadowmap_vertex:Yv,shadowmask_pars_fragment:Zv,skinbase_vertex:Kv,skinning_pars_vertex:$v,skinning_vertex:Jv,skinnormal_vertex:jv,specularmap_fragment:Qv,specularmap_pars_fragment:tM,tonemapping_fragment:eM,tonemapping_pars_fragment:nM,transmission_fragment:iM,transmission_pars_fragment:sM,uv_pars_fragment:rM,uv_pars_vertex:oM,uv_vertex:aM,worldpos_vertex:lM,background_vert:cM,background_frag:hM,backgroundCube_vert:uM,backgroundCube_frag:fM,cube_vert:dM,cube_frag:pM,depth_vert:mM,depth_frag:gM,distance_vert:xM,distance_frag:_M,equirect_vert:yM,equirect_frag:vM,linedashed_vert:MM,linedashed_frag:bM,meshbasic_vert:SM,meshbasic_frag:wM,meshlambert_vert:EM,meshlambert_frag:TM,meshmatcap_vert:AM,meshmatcap_frag:CM,meshnormal_vert:RM,meshnormal_frag:PM,meshphong_vert:IM,meshphong_frag:LM,meshphysical_vert:DM,meshphysical_frag:NM,meshtoon_vert:FM,meshtoon_frag:UM,points_vert:OM,points_frag:zM,shadow_vert:kM,shadow_frag:BM,sprite_vert:HM,sprite_frag:VM},Lt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ms={basic:{uniforms:Xn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Xn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Xn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Xn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Xn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new yt(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Xn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Xn([Lt.points,Lt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Xn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Xn([Lt.common,Lt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Xn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Xn([Lt.sprite,Lt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Xn([Lt.common,Lt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Xn([Lt.lights,Lt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};ms.physical={uniforms:Xn([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var pu={r:0,b:0,g:0},GM=new te,Ym=new he;Ym.set(-1,0,0,0,1,0,0,0,1);function WM(n,t,e,i,s,r){let o=new yt(0),a=s===!0?0:1,l,c,h=null,u=0,p=null;function d(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let _=x.backgroundBlurriness>0;S=t.get(S,_)}return S}function g(x){let S=!1,_=d(x);_===null?m(o,a):_&&_.isColor&&(m(_,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,S){let _=d(S);_&&_.isCubeTexture?(c===void 0&&(c=new Re(new hs(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:Xr(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(GM.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ym),c.material.toneMapped=Ce.getTransfer(_.colorSpace)!==ke,(h!==_||u!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Re(new us(2,2),new Di({name:"BackgroundMaterial",uniforms:Xr(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(_.colorSpace)!==ke,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,p=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,S){x.getRGB(pu,Td(n)),e.buffers.color.setClear(pu.r,pu.g,pu.b,S,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:g,addToRenderList:v,dispose:f}}function XM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(I,P,D,R,U){let V=!1,F=u(I,R,D,P);r!==F&&(r=F,c(r.object)),V=d(I,R,D,U),V&&g(I,R,D,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(I,P,D,R),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function u(I,P,D,R){let U=R.wireframe===!0,V=i[P.id];V===void 0&&(V={},i[P.id]=V);let F=I.isInstancedMesh===!0?I.id:0,G=V[F];G===void 0&&(G={},V[F]=G);let k=G[D.id];k===void 0&&(k={},G[D.id]=k);let Y=k[U];return Y===void 0&&(Y=p(l()),k[U]=Y),Y}function p(I){let P=[],D=[],R=[];for(let U=0;U<e;U++)P[U]=0,D[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:R,object:I,attributes:{},index:null}}function d(I,P,D,R){let U=r.attributes,V=P.attributes,F=0,G=D.getAttributes();for(let k in G)if(G[k].location>=0){let Z=U[k],ut=V[k];if(ut===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ut=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ut=I.instanceColor)),Z===void 0||Z.attribute!==ut||ut&&Z.data!==ut.data)return!0;F++}return r.attributesNum!==F||r.index!==R}function g(I,P,D,R){let U={},V=P.attributes,F=0,G=D.getAttributes();for(let k in G)if(G[k].location>=0){let Z=V[k];Z===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));let ut={};ut.attribute=Z,Z&&Z.data&&(ut.data=Z.data),U[k]=ut,F++}r.attributes=U,r.attributesNum=F,r.index=R}function v(){let I=r.newAttributes;for(let P=0,D=I.length;P<D;P++)I[P]=0}function m(I){f(I,0)}function f(I,P){let D=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;D[I]=1,R[I]===0&&(n.enableVertexAttribArray(I),R[I]=1),U[I]!==P&&(n.vertexAttribDivisor(I,P),U[I]=P)}function x(){let I=r.newAttributes,P=r.enabledAttributes;for(let D=0,R=P.length;D<R;D++)P[D]!==I[D]&&(n.disableVertexAttribArray(D),P[D]=0)}function S(I,P,D,R,U,V,F){F===!0?n.vertexAttribIPointer(I,P,D,U,V):n.vertexAttribPointer(I,P,D,R,U,V)}function _(I,P,D,R){v();let U=R.attributes,V=D.getAttributes(),F=P.defaultAttributeValues;for(let G in V){let k=V[G];if(k.location>=0){let Y=U[G];if(Y===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){let Z=Y.normalized,ut=Y.itemSize,xt=t.get(Y);if(xt===void 0)continue;let B=xt.buffer,tt=xt.type,at=xt.bytesPerElement,Nt=tt===n.INT||tt===n.UNSIGNED_INT||Y.gpuType===Ph;if(Y.isInterleavedBufferAttribute){let ct=Y.data,Ut=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Se=Y.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Vt=0;Vt<k.locationSize;Vt++)f(k.location+Vt,ct.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Vt=0;Vt<k.locationSize;Vt++)m(k.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,B);for(let Vt=0;Vt<k.locationSize;Vt++)S(k.location+Vt,ut/k.locationSize,tt,Z,Ut*at,(Se+ut/k.locationSize*Vt)*at,Nt)}else{if(Y.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)f(k.location+ct,Y.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ct=0;ct<k.locationSize;ct++)m(k.location+ct);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ct=0;ct<k.locationSize;ct++)S(k.location+ct,ut/k.locationSize,tt,Z,ut*at,ut/k.locationSize*ct*at,Nt)}}else if(F!==void 0){let Z=F[G];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(k.location,Z);break;case 3:n.vertexAttrib3fv(k.location,Z);break;case 4:n.vertexAttrib4fv(k.location,Z);break;default:n.vertexAttrib1fv(k.location,Z)}}}}x()}function b(){A();for(let I in i){let P=i[I];for(let D in P){let R=P[D];for(let U in R){let V=R[U];for(let F in V)h(V[F].object),delete V[F];delete R[U]}}delete i[I]}}function y(I){if(i[I.id]===void 0)return;let P=i[I.id];for(let D in P){let R=P[D];for(let U in R){let V=R[U];for(let F in V)h(V[F].object),delete V[F];delete R[U]}}delete i[I.id]}function M(I){for(let P in i){let D=i[P];for(let R in D){let U=D[R];if(U[I.id]===void 0)continue;let V=U[I.id];for(let F in V)h(V[F].object),delete V[F];delete U[I.id]}}}function w(I){for(let P in i){let D=i[P],R=I.isInstancedMesh===!0?I.id:0,U=D[R];if(U!==void 0){for(let V in U){let F=U[V];for(let G in F)h(F[G].object),delete F[G];delete U[V]}delete D[R],Object.keys(D).length===0&&delete i[P]}}}function A(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function qM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let d=0;d<h;d++)p+=c[d];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function YM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Ui&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let w=M===Yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==ui&&M!==Ei&&!w&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,maxSamples:b,samples:y}}function ZM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new yi,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||i!==0||s;return s=p,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,S=x*4,_=f.clippingState||null;l.value=_,_=h(g,p,S,d);for(let b=0;b!==S;++b)_[b]=e[b];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=d+v*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,_=d;S!==v;++S,_+=4)o.copy(u[S]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Ll=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:Xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Br});r.uniforms.tEquirect.value=e;let o=new Re(s,r),a=e.minFilter;return e.minFilter===Os&&(e.minFilter=Qn),new Ko(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Em=256,KM=3,$M=20,Zm=256,Km=16,JM=3,jM=new N,QM=new yt,gu=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ko(1,10,null),this._boxMesh=new Re(new hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=jM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(QM));let m=new Ko(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Em,bd(t))}_fromTexture(t,e){t.mapping===Vr||t.mapping===jo?this._setSize(t.image.length===0?Em:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Tm(t,!1,!1),i=Math.log2(t)-KM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Tm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Vr||t.mapping===jo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Am()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t1(),this._integrationMaterial=e1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Km);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-JM)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Zm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=n1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Tm(n,t,e){return new Ll(n,{minFilter:Os,generateMipmaps:t,type:Yi,colorSpace:Xa,depthBuffer:e})}function Dl(n,t,e){return new Di({name:n,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Ln,blending:Br,depthTest:!1,depthWrite:!1})}function t1(){return Dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zm}u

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
	`)}function e1(){return Dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Km}},`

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
	`)}function n1(){return Dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$M}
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
	`)}function Am(){return Dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cm(){return Dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function i1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,d=!1){return p==null?null:d?o(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===Ah||d===Ch)if(t.has(p)){let g=t.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let v=new Ll(g.height);return v.fromEquirectangularTexture(n,p),t.set(p,v),p.addEventListener("dispose",c),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,g=d===Ah||d===Ch,v=d===Vr||d===jo;if(g||v){let m=e.get(p),f=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return i===null&&(i=new gu(n)),m=g?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let x=p.image;return g&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new gu(n)),m=g?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,d){return d===Ah?p.mapping=Vr:d===Ch&&(p.mapping=jo),p}function l(p){let d=0,g=6;for(let v=0;v<g;v++)p[v]!==void 0&&d++;return d===g}function c(p){let d=p.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(p){let d=p.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function s1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Dr("WebGLRenderer: "+i+" extension not supported."),s}}}function r1(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function u(g){let v=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?Ja:lr,_=new S(Math.ceil(x/3)*6,1),b=_.array;if(v!==null){let M=v.array;f=v.version;for(let w=0,A=0;w<x;w+=3){let C=M[w+0],I=M[w+1],P=M[w+2];b[A++]=C,b[A++]=I,b[A++]=I,b[A++]=P,b[A++]=P,b[A++]=C}}else{f=m.version;for(let M=0,w=0;M<x;M+=3){let A=M+0,C=M+1,I=M+2;b[w++]=A,b[w++]=C,b[w++]=C,b[w++]=I,b[w++]=I,b[w++]=A}}_.version=f;let y=r.get(g);y&&t.remove(y),r.set(g,_)}function p(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:d}}function o1(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*o),e.update(p,i,1)}function c(u,p,d){d!==0&&(n.drawElementsInstanced(i,p,r,u*o,d),e.update(p,i,d))}function h(u,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=p[m];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function l1(n,t,e){let i=new WeakMap,s=new Ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let A=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let _=a.attributes.position.count*S,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let y=new Float32Array(_*b*4*u),M=new Ka(y,_,b,u);M.type=Ei,M.needsUpdate=!0;let w=S*4;for(let C=0;C<u;C++){let I=m[C],P=f[C],D=x[C],R=_*b*4*C;for(let U=0;U<I.count;U++){let V=U*w;d===!0&&(s.fromBufferAttribute(I,U),y[R+V+0]=s.x,y[R+V+1]=s.y,y[R+V+2]=s.z,y[R+V+3]=0),g===!0&&(s.fromBufferAttribute(P,U),y[R+V+4]=s.x,y[R+V+5]=s.y,y[R+V+6]=s.z,y[R+V+7]=0),v===!0&&(s.fromBufferAttribute(D,U),y[R+V+8]=s.x,y[R+V+9]=s.y,y[R+V+10]=s.z,y[R+V+11]=D.itemSize===4?s.w:1)}}p={count:u,texture:M,size:new Q(_,b)},i.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function c1(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var h1={[id]:"LINEAR_TONE_MAPPING",[sd]:"REINHARD_TONE_MAPPING",[rd]:"CINEON_TONE_MAPPING",[Ml]:"ACES_FILMIC_TONE_MAPPING",[ad]:"AGX_TONE_MAPPING",[ld]:"NEUTRAL_TONE_MAPPING",[od]:"CUSTOM_TONE_MAPPING"};function u1(n,t,e,i,s,r){let o=new Gn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Je;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let u=new hh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Re(h,u),d=new _l(-1,1,1,-1,0,1),g=null,v=null,m=!1,f,x=null,S=[],_=!1;this.setSize=function(b,y){o.setSize(b,y),a!==null&&a.setSize(b,y),l!==null&&l.setSize(b,y);for(let M=0;M<S.length;M++){let w=S[M];w.setSize&&w.setSize(b,y)}},this.setEffects=function(b){S=b,_=S.length>0&&S[0].isRenderPass===!0;let y=o.width,M=o.height;S.length>0&&a===null&&(a=new Gn(y,M,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(y,M,{type:Yi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(A=>A.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ls(y,M),r===!0&&(c.format=zs,c.type=Gr)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let A=0;A<S.length;A++){let C=S[A];C.setSize&&C.setSize(y,M),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,y){if(m||b.toneMapping===fs&&S.length===0)return!1;if(x=y,y!==null){let M=y.width,w=y.height;(o.width!==M||o.height!==w)&&this.setSize(M,w)}return _===!1&&b.setRenderTarget(o),f=b.toneMapping,b.toneMapping=fs,!0},this.hasRenderPass=function(){return _},this.end=function(b,y){b.toneMapping=f,m=!0;let M=o,w=a;for(let A=0;A<S.length;A++){let C=S[A];C.enabled!==!1&&(C.render(b,w,M,y),C.needsSwap!==!1&&(M=w,w=w===a?l:a))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,u.defines={},Ce.getTransfer(g)===ke&&(u.defines.SRGB_TRANSFER="");let A=h1[v];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(x),b.render(p,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var $m=new ti,Jm=new Ls(1,1),jm=new tl(1),Qm=new Ka,tg=new ih,eg=new Qa,Rm=[],Pm=[],Im=new Float32Array(16),Lm=new Float32Array(9),Dm=new Float32Array(4);function ea(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Rm[s];if(r===void 0&&(r=new Float32Array(s),Rm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _u(n,t){let e=Pm[t];e===void 0&&(e=new Int32Array(t),Pm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function f1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function d1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function p1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function m1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function g1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Dm.set(i),n.uniformMatrix2fv(this.addr,!1,Dm),xn(e,i)}}function x1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Lm.set(i),n.uniformMatrix3fv(this.addr,!1,Lm),xn(e,i)}}function _1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Im.set(i),n.uniformMatrix4fv(this.addr,!1,Im),xn(e,i)}}function y1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function v1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function M1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function b1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function S1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function w1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function E1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function T1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function yu(n){return n.version===0&&(n.compareFunction=_d,n.needsUpdate=!0),n}function A1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=yu(Jm):r=$m,e.setTexture2D(t||r,s)}function C1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||tg,s)}function R1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=yu(jm):r=eg,e.setTextureCube(t||r,s)}function P1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qm,s)}function I1(n){switch(n){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return _1;case 5124:case 35670:return y1;case 35667:case 35671:return v1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return S1;case 36294:return w1;case 36295:return E1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return P1}}function L1(n,t){n.uniform1fv(this.addr,t)}function D1(n,t){let e=ea(t,this.size,2);n.uniform2fv(this.addr,e)}function N1(n,t){let e=ea(t,this.size,3);n.uniform3fv(this.addr,e)}function F1(n,t){let e=ea(t,this.size,4);n.uniform4fv(this.addr,e)}function U1(n,t){let e=ea(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function O1(n,t){let e=ea(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function z1(n,t){let e=ea(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function k1(n,t){n.uniform1iv(this.addr,t)}function B1(n,t){n.uniform2iv(this.addr,t)}function H1(n,t){n.uniform3iv(this.addr,t)}function V1(n,t){n.uniform4iv(this.addr,t)}function G1(n,t){n.uniform1uiv(this.addr,t)}function W1(n,t){n.uniform2uiv(this.addr,t)}function X1(n,t){n.uniform3uiv(this.addr,t)}function q1(n,t){n.uniform4uiv(this.addr,t)}function Y1(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=yu(Jm):o=$m;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Z1(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tg,r[o])}function K1(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=yu(jm):o=eg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function $1(n,t,e){let i=this.cache,s=t.length,r=_u(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qm,r[o])}function J1(n){switch(n){case 5126:return L1;case 35664:return D1;case 35665:return N1;case 35666:return F1;case 35674:return U1;case 35675:return O1;case 35676:return z1;case 5124:case 35670:return k1;case 35667:case 35671:return B1;case 35668:case 35672:return H1;case 35669:case 35673:return V1;case 5125:return G1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return $1}}var Od=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=I1(e.type)}},zd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J1(e.type)}},kd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Fd=/(\w+)(\])?(\[|\.)?/g;function Nm(n,t){n.seq.push(t),n.map[t.id]=t}function j1(n,t,e){let i=n.name,s=i.length;for(Fd.lastIndex=0;;){let r=Fd.exec(i),o=Fd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Nm(e,c===void 0?new Od(a,n,t):new zd(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new kd(a),Nm(e,u)),e=u}}}var ta=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);j1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Fm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Q1=37297,tb=0;function eb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Um=new he;function nb(n){Ce._getMatrix(Um,Ce.workingColorSpace,n);let t=`mat3( ${Um.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(n)){case qa:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Om(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+eb(n.getShaderSource(t),a)}else return r}function ib(n,t){let e=nb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sb={[id]:"Linear",[sd]:"Reinhard",[rd]:"Cineon",[Ml]:"ACESFilmic",[ad]:"AgX",[ld]:"Neutral",[od]:"Custom"};function rb(n,t){let e=sb[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mu=new N;function ob(){Ce.getLuminanceCoefficients(mu);let n=mu.x.toFixed(4),t=mu.y.toFixed(4),e=mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ab(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function lb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Il(n){return n!==""}function zm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function km(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bd(n){return n.replace(hb,ub)}function ub(n,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bd(e)}var fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bm(n){return n.replace(fb,db)}function db(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var pb={[kr]:"SHADOWMAP_TYPE_PCF",[$o]:"SHADOWMAP_TYPE_VSM"};function mb(n){return pb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gb={[jo]:"ENVMAP_MODE_REFRACTION"};function xb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _b={[Th]:"ENVMAP_BLENDING_MULTIPLY",[tm]:"ENVMAP_BLENDING_MIX",[em]:"ENVMAP_BLENDING_ADD"};function yb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_b[n.combine]||"ENVMAP_BLENDING_NONE"}function vb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=mb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xb(e),u=yb(e),p=ab(e),d=lb(r),g=s.createProgram(),v,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Il).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Il).join(`
`),m.length>0&&(m+=`
`)):(v=[Hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),m=[Hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?Me.tonemapping_pars_fragment:"",e.toneMapping!==fs?rb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,ib("linearToOutputTexel",e.outputColorSpace),ob(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Il).join(`
`)),o=Bd(o),o=zm(o,e),o=km(o,e),a=Bd(a),a=zm(a,e),a=km(a,e),o=Bm(o),a=Bm(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=f+v+o,S=f+m+a,_=Fm(s,s.VERTEX_SHADER,x),b=Fm(s,s.FRAGMENT_SHADER,S);s.attachShader(g,_),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(b)||"",R=I.trim(),U=P.trim(),V=D.trim(),F=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,b);else{let k=Om(s,_,"vertex"),Y=Om(s,b,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+k+`
`+Y)}else R!==""?Qt("WebGLProgram: Program Info Log:",R):(U===""||V==="")&&(G=!1);G&&(C.diagnostics={runnable:F,programLog:R,vertexShader:{log:U,prefix:v},fragmentShader:{log:V,prefix:m}})}s.deleteShader(_),s.deleteShader(b),M=new ta(s,g),w=cb(s,g)}let M;this.getUniforms=function(){return M===void 0&&y(this),M};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,Q1)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=b,this}var Mb=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vd(t),e.set(t,i)),i}},Vd=class{constructor(t){this.id=Mb++,this.code=t,this.usedTimes=0}};function bb(n){return n===yr||n===Al||n===Cl}function Sb(n,t,e,i,s,r){let o=new Uo,a=new Hd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,w,A,C,I,P){let D=C.fog,R=I.geometry,U=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,V=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,F=t.get(M.envMap||U,V),G=p[M.type],k=i.precision;M.precision!==null&&(k=i.getMaxPrecision(M.precision),k!==M.precision&&Qt("WebGLProgram.getParameters:",M.precision,"not supported, using",k,"instead."));let Y=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Z=Y!==void 0?Y.length:0,ut=0;R.morphAttributes.position!==void 0&&(ut=1),R.morphAttributes.normal!==void 0&&(ut=2),R.morphAttributes.color!==void 0&&(ut=3);let xt,B,tt,at;if(G){let It=ms[G];xt=It.vertexShader,B=It.fragmentShader}else{xt=M.vertexShader,B=M.fragmentShader;let It=a.getVertexShaderStage(M),Fe=a.getFragmentShaderStage(M);a.update(M,It,Fe),tt=It.id,at=Fe.id}let Nt=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),Ut=I.isInstancedMesh===!0,Se=I.isBatchedMesh===!0,Vt=!!M.map,Ft=!!M.matcap,ee=!!F,ot=ee&&F.isPMREMTexture===!0,Tt=!!M.aoMap,bt=!!M.lightMap,Ot=!!M.bumpMap&&M.wireframe===!1,Rt=!!M.normalMap,ne=!!M.displacementMap,Wt=!!M.emissiveMap,de=!!M.metalnessMap,we=!!M.roughnessMap,Pe=M.anisotropy>0,H=M.clearcoat>0,Ze=M.diffuseRoughness>0,xe=M.dispersion>0,De=M.retroreflectivity>0,At=M.iridescence>0,$e=M.sheen>0,$t=M.transmission>0,oe=Pe&&!!M.anisotropyMap,L=H&&!!M.clearcoatMap,T=H&&!!M.clearcoatNormalMap,q=H&&!!M.clearcoatRoughnessMap,ft=Ze&&!!M.diffuseRoughnessMap,rt=At&&!!M.iridescenceMap,St=At&&!!M.iridescenceThicknessMap,wt=$e&&!!M.sheenColorMap,nt=$e&&!!M.sheenRoughnessMap,et=!!M.specularMap,Et=!!M.specularColorMap,O=!!M.specularIntensityMap,st=$t&&!!M.transmissionMap,j=$t&&!!M.thicknessMap,_t=!!M.gradientMap,mt=!!M.alphaMap,vt=M.alphaTest>0,Ht=!!M.alphaHash,ae=!!M.extensions,dt=fs;M.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(dt=n.toneMapping);let Xt=ot?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,me={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:xt,fragmentShader:B,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:at,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:k,batching:Se,batchingColor:Se&&I._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&I.instanceColor!==null,instancingMorph:Ut&&I.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Vt,matcap:Ft,envMap:ee,envMapMode:ee&&F.mapping,envMapPMREM:ot,envMapMaxLod:ot?Xt.length-1:null,envMapSize:ot?Xt[0].width:null,aoMap:Tt,lightMap:bt,bumpMap:Ot,normalMap:Rt,displacementMap:ne,emissiveMap:Wt,normalMapObjectSpace:Rt&&M.normalMapType===rm,normalMapTangentSpace:Rt&&M.normalMapType===Rl,packedNormalMap:Rt&&M.normalMapType===Rl&&bb(M.normalMap.format),metalnessMap:de,roughnessMap:we,anisotropy:Pe,anisotropyMap:oe,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:Ze,diffuseRoughnessMap:ft,dispersion:xe,retroreflection:De,iridescence:At,iridescenceMap:rt,iridescenceThicknessMap:St,sheen:$e,sheenColorMap:wt,sheenRoughnessMap:nt,specularMap:et,specularColorMap:Et,specularIntensityMap:O,transmission:$t,transmissionMap:st,thicknessMap:j,gradientMap:_t,opaque:M.transparent===!1&&M.blending===Jo&&M.alphaToCoverage===!1,alphaMap:mt,alphaTest:vt,alphaHash:Ht,combine:M.combine,mapUv:Vt&&d(M.map.channel),aoMapUv:Tt&&d(M.aoMap.channel),lightMapUv:bt&&d(M.lightMap.channel),bumpMapUv:Ot&&d(M.bumpMap.channel),normalMapUv:Rt&&d(M.normalMap.channel),displacementMapUv:ne&&d(M.displacementMap.channel),emissiveMapUv:Wt&&d(M.emissiveMap.channel),metalnessMapUv:de&&d(M.metalnessMap.channel),roughnessMapUv:we&&d(M.roughnessMap.channel),anisotropyMapUv:oe&&d(M.anisotropyMap.channel),clearcoatMapUv:L&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:St&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(M.sheenRoughnessMap.channel),specularMapUv:et&&d(M.specularMap.channel),specularColorMapUv:Et&&d(M.specularColorMap.channel),specularIntensityMapUv:O&&d(M.specularIntensityMap.channel),transmissionMapUv:st&&d(M.transmissionMap.channel),thicknessMapUv:j&&d(M.thicknessMap.channel),alphaMapUv:mt&&d(M.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Rt||Pe),vertexNormals:!!R.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(Vt||mt),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||R.attributes.normal===void 0&&Rt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ut,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:P.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:Vt&&M.map.isVideoTexture===!0&&Ce.getTransfer(M.map.colorSpace)===ke,decodeVideoTextureEmissive:Wt&&M.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(M.emissiveMap.colorSpace)===ke,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Fi,flipSided:M.side===Ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ae&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&M.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function v(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)w.push(A),w.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(m(w,M),f(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function m(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function f(M,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function x(M){let w=p[M.type],A;if(w){let C=ms[w];A=bm.clone(C.uniforms)}else A=M.uniforms;return A}function S(M,w){let A=h.get(w);return A!==void 0?++A.usedTimes:(A=new vb(n,w,M,s),c.push(A),h.set(w,A)),A}function _(M){if(--M.usedTimes===0){let w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function b(M){a.remove(M)}function y(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:y}}function wb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Eb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Vm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function a(p,d,g,v,m,f){let x=n[t];return x===void 0?(x={id:p.id,object:p,geometry:d,material:g,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:f},n[t]=x):(x.id=p.id,x.object=p,x.geometry=d,x.material=g,x.materialVariant=o(p),x.groupOrder=v,x.renderOrder=p.renderOrder,x.z=m,x.group=f),t++,x}function l(p,d,g,v,m,f,x){x.reversedDepth===!0&&(m=-m);let S=a(p,d,g,v,m,f);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(p,d,g,v,m,f){let x=a(p,d,g,v,m,f);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(p,d){e.length>1&&e.sort(p||Eb),i.length>1&&i.sort(d||Vm),s.length>1&&s.sort(d||Vm)}function u(){for(let p=t,d=n.length;p<d;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Tb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Gm,n.set(i,[o])):s>=r.length?(o=new Gm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ab(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new yt};break;case"SpotLight":e={position:new N,direction:new N,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function Cb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Rb=0;function Pb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ib(n){let t=new Ab,e=Cb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new te,o=new te;function a(c){let h=0,u=0,p=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let d=0,g=0,v=0,m=0,f=0,x=0,S=0,_=0,b=0,y=0,M=0,w=0,A=0,C=0;c.sort(Pb);for(let P=0,D=c.length;P<D;P++){let R=c[P],U=R.color,V=R.intensity,F=R.distance,G=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===yr?G=R.shadow.map.texture:G=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=U.r*V,u+=U.g*V,p+=U.b*V;else if(R.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(R.sh.coefficients[k],V);C++}else if(R.isSunLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,Z=e.get(R);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=G;let ut=Y.getViewportCount();for(let xt=0;xt<ut;xt++)i.sunShadowMatrix[v+xt]=Y.getMatrix(xt),i.sunShadowCascade[v+xt]=Y._cascadeData[xt];v+=ut,g++}i.sun[d]=k,d++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,Z=e.get(R);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=R.shadow.matrix,b++}i.directional[m]=k,m++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(U).multiplyScalar(V),k.distance=F,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,i.spot[x]=k;let Y=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,Y.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[x]=Y.matrix,R.castShadow){let Z=e.get(R);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=G,M++}x++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(U).multiplyScalar(V),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),i.rectArea[S]=k,S++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let Y=R.shadow,Z=e.get(R);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,Z.shadowCameraNear=Y.camera.near,Z.shadowCameraFar=Y.camera.far,i.pointShadow[f]=Z,i.pointShadowMap[f]=G,i.pointShadowMatrix[f]=R.shadow.matrix,y++}i.point[f]=k,f++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(V),k.groundColor.copy(R.groundColor).multiplyScalar(V),i.hemi[_]=k,_++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let I=i.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==f||I.spotLength!==x||I.rectAreaLength!==S||I.hemiLength!==_||I.numSunShadows!==g||I.numDirectionalShadows!==b||I.numPointShadows!==y||I.numSpotShadows!==M||I.numSpotMaps!==w||I.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=m,i.spot.length=x,i.rectArea.length=S,i.point.length=f,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,I.sunLength=d,I.directionalLength=m,I.pointLength=f,I.spotLength=x,I.rectAreaLength=S,I.hemiLength=_,I.numSunShadows=g,I.numDirectionalShadows=b,I.numPointShadows=y,I.numSpotShadows=M,I.numSpotMaps=w,I.numLightProbes=C,i.version=Rb++)}function l(c,h){let u=0,p=0,d=0,g=0,v=0,m=0,f=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let _=c[x];if(_.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(f),u++}else if(_.isDirectionalLight){let b=i.directional[p];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),p++}else if(_.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),g++}else if(_.isRectAreaLight){let b=i.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),o.identity(),r.copy(_.matrixWorld),r.premultiply(f),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),d++}else if(_.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(f),m++}}}return{setup:a,setupView:l,state:i}}function Wm(n){let t=new Ib(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Lb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wm(n),t.set(s,[a])):r>=o.length?(a=new Wm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nb=`uniform sampler2D shadow_pass;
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
}`,Fb=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Ub=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Xm=new te,Pl=new N,Ud=new N;function Ob(n,t,e){let i=new fr,s=new Q,r=new Q,o=new Ve,a=new uh,l=new fh,c={},h=e.maxTextureSize,u={[_r]:Ln,[Ln]:_r,[Fi]:Fi},p=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:Db,fragmentShader:Nb}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Re(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let f=this.type;this.render=function(y,M,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===F0&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);let A=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Br),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=f!==this.type;D&&M.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=y.length;R<U;R++){let V=y[R],F=V.shadow;if(F===void 0){Qt("WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let G=F.getFrameExtents();s.multiply(G),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,F.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===$o){if(V.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Gn(s.x,s.y,{format:yr,type:Yi,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),F.map.texture.name=V.name+".shadowMap",F.map.depthTexture=new Ls(s.x,s.y,Ei),F.map.depthTexture.name=V.name+".shadowMapDepth",F.map.depthTexture.format=Ps,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Sn,F.map.depthTexture.magFilter=Sn}else V.isPointLight?(F.map=new Ll(s.x),F.map.depthTexture=new tl(s.x,qi)):(F.map=new Gn(s.x,s.y),F.map.depthTexture=new Ls(s.x,s.y,qi)),F.map.depthTexture.name=V.name+".shadowMap",F.map.depthTexture.format=Ps,this.type===kr?(F.map.depthTexture.compareFunction=k?xd:gd,F.map.depthTexture.minFilter=Qn,F.map.depthTexture.magFilter=Qn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Sn,F.map.depthTexture.magFilter=Sn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();V.isPointLight!==!0&&F.updateMatrices(V,w);let Z=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let ut=0;ut<Y;ut++){let xt=F.getCamera(ut);if(V.isPointLight){let B=F.camera,tt=F.matrix,at=V.distance||B.far;at!==B.far&&(B.far=at,B.updateProjectionMatrix()),Pl.setFromMatrixPosition(V.matrixWorld),B.position.copy(Pl),Ud.copy(B.position),Ud.add(Fb[ut]),B.up.copy(Ub[ut]),B.lookAt(Ud),B.updateMatrixWorld(),tt.makeTranslation(-Pl.x,-Pl.y,-Pl.z),Xm.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Xm,B.coordinateSystem,B.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,ut),n.clear();else{ut===0&&(n.setRenderTarget(F.map),n.clear());let B=F.getViewport(ut);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),P.viewport(o)}i=F.getFrustum(ut),_(M,w,xt,V,Z,this.type)}F.isPointLightShadow!==!0&&this.type===$o&&x(F,w),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(A,C,I)};function x(y,M){let w=t.update(v);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Gn(s.x,s.y,{format:yr,type:Yi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),p.uniforms.shadow_pass.value=y.map.depthTexture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(M,null,w,p,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(M,null,w,d,v,null)}function S(y,M,w,A){let C=null,I=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)C=I;else if(C=w.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let P=C.uuid,D=M.uuid,R=c[P];R===void 0&&(R={},c[P]=R);let U=R[D];U===void 0&&(U=C.clone(),R[D]=U,M.addEventListener("dispose",b)),C=U}if(C.visible=M.visible,C.wireframe=M.wireframe,A===$o?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:u[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=n.properties.get(C);P.light=w}return C}function _(y,M,w,A,C,I){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===$o)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let R=t.update(y),U=y.material;if(Array.isArray(U)){let V=R.groups;for(let F=0,G=V.length;F<G;F++){let k=V[F],Y=U[k.materialIndex];if(Y&&Y.visible){let Z=S(y,Y,A,I);y.onBeforeShadow(n,y,M,w,R,Z,k),n.renderBufferDirect(w,null,R,Z,y,k),y.onAfterShadow(n,y,M,w,R,Z,k)}}}else if(U.visible){let V=S(y,U,A,I);y.onBeforeShadow(n,y,M,w,R,V,null),n.renderBufferDirect(w,null,R,V,y,null),y.onAfterShadow(n,y,M,w,R,V,null)}}let D=y.children;for(let R=0,U=D.length;R<U;R++)_(D[R],M,w,A,C,I)}function b(y){y.target.removeEventListener("dispose",b);for(let w in c){let A=c[w],C=y.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function zb(n,t){function e(){let O=!1,st=new Ve,j=null,_t=new Ve(0,0,0,0);return{setMask:function(mt){j!==mt&&!O&&(n.colorMask(mt,mt,mt,mt),j=mt)},setLocked:function(mt){O=mt},setClear:function(mt,vt,Ht,ae,dt){dt===!0&&(mt*=ae,vt*=ae,Ht*=ae),st.set(mt,vt,Ht,ae),_t.equals(st)===!1&&(n.clearColor(mt,vt,Ht,ae),_t.copy(st))},reset:function(){O=!1,j=null,_t.set(-1,0,0,0)}}}function i(){let O=!1,st=!1,j=null,_t=null,mt=null;return{setReversed:function(vt){if(st!==vt){let Ht=t.get("EXT_clip_control");vt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),st=vt;let ae=mt;mt=null,this.setClear(ae)}},getReversed:function(){return st},setTest:function(vt){vt?ct(n.DEPTH_TEST):Ut(n.DEPTH_TEST)},setMask:function(vt){j!==vt&&!O&&(n.depthMask(vt),j=vt)},setFunc:function(vt){if(st&&(vt=mm[vt]),_t!==vt){switch(vt){case Xc:n.depthFunc(n.NEVER);break;case qc:n.depthFunc(n.ALWAYS);break;case Yc:n.depthFunc(n.LESS);break;case Io:n.depthFunc(n.LEQUAL);break;case Zc:n.depthFunc(n.EQUAL);break;case Kc:n.depthFunc(n.GEQUAL);break;case $c:n.depthFunc(n.GREATER);break;case Jc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=vt}},setLocked:function(vt){O=vt},setClear:function(vt){mt!==vt&&(mt=vt,st&&(vt=1-vt),n.clearDepth(vt))},reset:function(){O=!1,j=null,_t=null,mt=null,st=!1}}}function s(){let O=!1,st=null,j=null,_t=null,mt=null,vt=null,Ht=null,ae=null,dt=null;return{setTest:function(Xt){O||(Xt?ct(n.STENCIL_TEST):Ut(n.STENCIL_TEST))},setMask:function(Xt){st!==Xt&&!O&&(n.stencilMask(Xt),st=Xt)},setFunc:function(Xt,me,It){(j!==Xt||_t!==me||mt!==It)&&(n.stencilFunc(Xt,me,It),j=Xt,_t=me,mt=It)},setOp:function(Xt,me,It){(vt!==Xt||Ht!==me||ae!==It)&&(n.stencilOp(Xt,me,It),vt=Xt,Ht=me,ae=It)},setLocked:function(Xt){O=Xt},setClear:function(Xt){dt!==Xt&&(n.clearStencil(Xt),dt=Xt)},reset:function(){O=!1,st=null,j=null,_t=null,mt=null,vt=null,Ht=null,ae=null,dt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},p={},d=new WeakMap,g=[],v=null,m=!1,f=null,x=null,S=null,_=null,b=null,y=null,M=null,w=new yt(0,0,0),A=0,C=!1,I=null,P=null,D=null,R=null,U=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=G>=2);let Y=null,Z={},ut=n.getParameter(n.SCISSOR_BOX),xt=n.getParameter(n.VIEWPORT),B=new Ve().fromArray(ut),tt=new Ve().fromArray(xt);function at(O,st,j,_t){let mt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(O,vt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<j;Ht++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(st+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return vt}let Nt={};Nt[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(n.DEPTH_TEST),o.setFunc(Io),Ot(!1),Rt(jf),ct(n.CULL_FACE),Tt(Br);function ct(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Ut(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Se(O,st){return p[O]!==st?(n.bindFramebuffer(O,st),p[O]=st,O===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=st),O===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=st),!0):!1}function Vt(O,st){let j=g,_t=!1;if(O){j=d.get(st),j===void 0&&(j=[],d.set(st,j));let mt=O.textures;if(j.length!==mt.length||j[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Ht=mt.length;vt<Ht;vt++)j[vt]=n.COLOR_ATTACHMENT0+vt;j.length=mt.length,_t=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,_t=!0);_t&&n.drawBuffers(j)}function Ft(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let ee={[Hr]:n.FUNC_ADD,[O0]:n.FUNC_SUBTRACT,[z0]:n.FUNC_REVERSE_SUBTRACT};ee[k0]=n.MIN,ee[B0]=n.MAX;let ot={[H0]:n.ZERO,[V0]:n.ONE,[G0]:n.SRC_COLOR,[ed]:n.SRC_ALPHA,[K0]:n.SRC_ALPHA_SATURATE,[Y0]:n.DST_COLOR,[X0]:n.DST_ALPHA,[W0]:n.ONE_MINUS_SRC_COLOR,[nd]:n.ONE_MINUS_SRC_ALPHA,[Z0]:n.ONE_MINUS_DST_COLOR,[q0]:n.ONE_MINUS_DST_ALPHA,[$0]:n.CONSTANT_COLOR,[J0]:n.ONE_MINUS_CONSTANT_COLOR,[j0]:n.CONSTANT_ALPHA,[Q0]:n.ONE_MINUS_CONSTANT_ALPHA};function Tt(O,st,j,_t,mt,vt,Ht,ae,dt,Xt){if(O===Br){m===!0&&(Ut(n.BLEND),m=!1);return}if(m===!1&&(ct(n.BLEND),m=!0),O!==U0){if(O!==f||Xt!==C){if((x!==Hr||b!==Hr)&&(n.blendEquation(n.FUNC_ADD),x=Hr,b=Hr),Xt)switch(O){case Jo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Us:n.blendFunc(n.ONE,n.ONE);break;case Qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case td:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:se("WebGLState: Invalid blending: ",O);break}else switch(O){case Jo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qf:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case td:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",O);break}S=null,_=null,y=null,M=null,w.set(0,0,0),A=0,f=O,C=Xt}return}mt=mt||st,vt=vt||j,Ht=Ht||_t,(st!==x||mt!==b)&&(n.blendEquationSeparate(ee[st],ee[mt]),x=st,b=mt),(j!==S||_t!==_||vt!==y||Ht!==M)&&(n.blendFuncSeparate(ot[j],ot[_t],ot[vt],ot[Ht]),S=j,_=_t,y=vt,M=Ht),(ae.equals(w)===!1||dt!==A)&&(n.blendColor(ae.r,ae.g,ae.b,dt),w.copy(ae),A=dt),f=O,C=!1}function bt(O,st){O.side===Fi?Ut(n.CULL_FACE):ct(n.CULL_FACE);let j=O.side===Ln;st&&(j=!j),Ot(j),O.blending===Jo&&O.transparent===!1?Tt(Br):Tt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let _t=O.stencilWrite;a.setTest(_t),_t&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Wt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):Ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(O){I!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),I=O)}function Rt(O){O!==D0?(ct(n.CULL_FACE),O!==P&&(O===jf?n.cullFace(n.BACK):O===N0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ut(n.CULL_FACE),P=O}function ne(O){O!==D&&(F&&n.lineWidth(O),D=O)}function Wt(O,st,j){O?(ct(n.POLYGON_OFFSET_FILL),(R!==st||U!==j)&&(R=st,U=j,o.getReversed()&&(st=-st,j=-j),n.polygonOffset(st,j))):Ut(n.POLYGON_OFFSET_FILL)}function de(O){O?ct(n.SCISSOR_TEST):Ut(n.SCISSOR_TEST)}function we(O){O===void 0&&(O=n.TEXTURE0+V-1),Y!==O&&(n.activeTexture(O),Y=O)}function Pe(O,st,j){j===void 0&&(Y===null?j=n.TEXTURE0+V-1:j=Y);let _t=Z[j];_t===void 0&&(_t={type:void 0,texture:void 0},Z[j]=_t),(_t.type!==O||_t.texture!==st)&&(Y!==j&&(n.activeTexture(j),Y=j),n.bindTexture(O,st||Nt[O]),_t.type=O,_t.texture=st)}function H(){let O=Z[Y];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ze(){try{n.compressedTexImage2D(...arguments)}catch(O){se("WebGLState:",O)}}function xe(){try{n.compressedTexImage3D(...arguments)}catch(O){se("WebGLState:",O)}}function De(){try{n.texSubImage2D(...arguments)}catch(O){se("WebGLState:",O)}}function At(){try{n.texSubImage3D(...arguments)}catch(O){se("WebGLState:",O)}}function $e(){try{n.compressedTexSubImage2D(...arguments)}catch(O){se("WebGLState:",O)}}function $t(){try{n.compressedTexSubImage3D(...arguments)}catch(O){se("WebGLState:",O)}}function oe(){try{n.texStorage2D(...arguments)}catch(O){se("WebGLState:",O)}}function L(){try{n.texStorage3D(...arguments)}catch(O){se("WebGLState:",O)}}function T(){try{n.texImage2D(...arguments)}catch(O){se("WebGLState:",O)}}function q(){try{n.texImage3D(...arguments)}catch(O){se("WebGLState:",O)}}function ft(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function rt(O,st){u[O]!==st&&(n.pixelStorei(O,st),u[O]=st)}function St(O){B.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),B.copy(O))}function wt(O){tt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),tt.copy(O))}function nt(O,st){let j=c.get(st);j===void 0&&(j=new WeakMap,c.set(st,j));let _t=j.get(O);_t===void 0&&(_t=n.getUniformBlockIndex(st,O.name),n.uniformBlockBinding(st,_t,_t),j.set(O,_t))}function et(O,st,j){let mt=c.get(st).get(O);l[mt]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,j),l[mt]=j)}function Et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,Z={},p={},l={},d=new WeakMap,g=[],v=null,m=!1,f=null,x=null,S=null,_=null,b=null,y=null,M=null,w=new yt(0,0,0),A=0,C=!1,I=null,P=null,D=null,R=null,U=null,B.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Ut,bindFramebuffer:Se,drawBuffers:Vt,useProgram:Ft,setBlending:Tt,setMaterial:bt,setFlipSided:Ot,setCullFace:Rt,setLineWidth:ne,setPolygonOffset:Wt,setScissorTest:de,activeTexture:we,bindTexture:Pe,unbindTexture:H,compressedTexImage2D:Ze,compressedTexImage3D:xe,texImage2D:T,texImage3D:q,pixelStorei:rt,getParameter:ft,updateUBOMapping:nt,uniformBlockBinding:et,texStorage2D:oe,texStorage3D:L,texSubImage2D:De,texSubImage3D:At,compressedTexSubImage2D:$e,compressedTexSubImage3D:$t,scissor:St,viewport:wt,reset:Et}}function kb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap,u=new Set,p,d=new WeakMap,g=new Set,v=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,T){return m?new OffscreenCanvas(L,T):Ya("canvas")}function x(L,T,q){let ft=1,rt=oe(L);if((rt.width>q||rt.height>q)&&(ft=q/Math.max(rt.width,rt.height)),ft<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let St=Math.floor(ft*rt.width),wt=Math.floor(ft*rt.height);p===void 0&&(p=f(St,wt));let nt=T?f(St,wt):p;return nt.width=St,nt.height=wt,nt.getContext("2d").drawImage(L,0,0,St,wt),Qt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+St+"x"+wt+")."),nt}else return"data"in L&&Qt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),L;return L}function S(L){return L.generateMipmaps}function _(L){n.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,T,q,ft,rt,St=!1){if(L!==null){if(n[L]!==void 0)return n[L];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let wt;ft&&(wt=t.get("EXT_texture_norm16"),wt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=T;if(T===n.RED&&(q===n.FLOAT&&(nt=n.R32F),q===n.HALF_FLOAT&&(nt=n.R16F),q===n.UNSIGNED_BYTE&&(nt=n.R8),q===n.UNSIGNED_SHORT&&wt&&(nt=wt.R16_EXT),q===n.SHORT&&wt&&(nt=wt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.R8UI),q===n.UNSIGNED_SHORT&&(nt=n.R16UI),q===n.UNSIGNED_INT&&(nt=n.R32UI),q===n.BYTE&&(nt=n.R8I),q===n.SHORT&&(nt=n.R16I),q===n.INT&&(nt=n.R32I)),T===n.RG&&(q===n.FLOAT&&(nt=n.RG32F),q===n.HALF_FLOAT&&(nt=n.RG16F),q===n.UNSIGNED_BYTE&&(nt=n.RG8),q===n.UNSIGNED_SHORT&&wt&&(nt=wt.RG16_EXT),q===n.SHORT&&wt&&(nt=wt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RG8UI),q===n.UNSIGNED_SHORT&&(nt=n.RG16UI),q===n.UNSIGNED_INT&&(nt=n.RG32UI),q===n.BYTE&&(nt=n.RG8I),q===n.SHORT&&(nt=n.RG16I),q===n.INT&&(nt=n.RG32I)),T===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),q===n.UNSIGNED_INT&&(nt=n.RGB32UI),q===n.BYTE&&(nt=n.RGB8I),q===n.SHORT&&(nt=n.RGB16I),q===n.INT&&(nt=n.RGB32I)),T===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),q===n.UNSIGNED_INT&&(nt=n.RGBA32UI),q===n.BYTE&&(nt=n.RGBA8I),q===n.SHORT&&(nt=n.RGBA16I),q===n.INT&&(nt=n.RGBA32I)),T===n.RGB&&(q===n.UNSIGNED_SHORT&&wt&&(nt=wt.RGB16_EXT),q===n.SHORT&&wt&&(nt=wt.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),T===n.RGBA){let et=St?qa:Ce.getTransfer(rt);q===n.FLOAT&&(nt=n.RGBA32F),q===n.HALF_FLOAT&&(nt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(nt=et===ke?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&wt&&(nt=wt.RGBA16_EXT),q===n.SHORT&&wt&&(nt=wt.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function M(L,T){let q;return L?T===null||T===qi||T===Gr?q=n.DEPTH24_STENCIL8:T===Ei?q=n.DEPTH32F_STENCIL8:T===Qo&&(q=n.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qi||T===Gr?q=n.DEPTH_COMPONENT24:T===Ei?q=n.DEPTH_COMPONENT32F:T===Qo&&(q=n.DEPTH_COMPONENT16),q}function w(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Sn&&L.minFilter!==Qn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function A(L){let T=new WeakRef(L);i.get(L).__ref=T,g.add(T),v.register(L,T,T)}function C(L){let T=i.get(L).__ref;T!==void 0&&(g.delete(T),v.unregister(T))}function I(L){D(L.target)}function P(L){R(L.target)}function D(L){L.removeEventListener("dispose",I),C(L),V(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function R(L){L.removeEventListener("dispose",P),C(L),G(L)}function U(){for(let L of g){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?R(T):D(T))}g.clear(),u.clear()}function V(L){let T=i.get(L);if(T.__webglInit===void 0)return;let q=L.source,ft=d.get(q);if(ft){let rt=ft[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&F(L),Object.keys(ft).length===0&&d.delete(q)}i.remove(L)}function F(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let q=L.source,ft=d.get(q);delete ft[T.__cacheKey],o.memory.textures--}function G(L){let T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&D(q),L.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let St=0;St<T.__webglFramebuffer[rt].length;St++)n.deleteFramebuffer(T.__webglFramebuffer[rt][St]);else n.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)n.deleteFramebuffer(T.__webglFramebuffer[rt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ft=L.textures;for(let rt=0,St=ft.length;rt<St;rt++){let wt=i.get(ft[rt]);wt.__webglTexture&&(n.deleteTexture(wt.__webglTexture),o.memory.textures--),i.remove(ft[rt])}i.remove(L)}let k=0;function Y(){k=0}function Z(){return k}function ut(L){k=L}function xt(){let L=k;return L>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,L}function B(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function tt(L,T){let q=i.get(L);if(L.isVideoTexture&&$e(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let ft=L.image;if(ft===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(q,L,T);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function at(L,T){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){bt(q,L,T);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function Nt(L,T){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){bt(q,L,T);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function ct(L,T){let q=i.get(L);if(L.version>0&&q.__version!==L.version){Ot(q,L,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}let Ut={[jc]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[Qc]:n.MIRRORED_REPEAT},Se={[Sn]:n.NEAREST,[im]:n.NEAREST_MIPMAP_NEAREST,[bl]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[Rh]:n.LINEAR_MIPMAP_NEAREST,[Os]:n.LINEAR_MIPMAP_LINEAR},Vt={[am]:n.NEVER,[_d]:n.ALWAYS,[lm]:n.LESS,[gd]:n.LEQUAL,[cm]:n.EQUAL,[xd]:n.GEQUAL,[hm]:n.GREATER,[um]:n.NOTEQUAL};function Ft(L,T){if(T.type===Ei&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Qn||T.magFilter===Rh||T.magFilter===bl||T.magFilter===Os||T.minFilter===Qn||T.minFilter===Rh||T.minFilter===bl||T.minFilter===Os)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Ut[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ut[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ut[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Se[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Se[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Vt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==bl&&T.minFilter!==Os||T.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ee(L,T){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",I),A(T));let ft=T.source,rt=d.get(ft);rt===void 0&&(rt={},d.set(ft,rt));let St=B(T);if(St!==L.__cacheKey){rt[St]===void 0&&(rt[St]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),rt[St].usedTimes++;let wt=rt[L.__cacheKey];wt!==void 0&&(rt[L.__cacheKey].usedTimes--,wt.usedTimes===0&&F(T)),L.__cacheKey=St,L.__webglTexture=rt[St].texture}return q}function ot(L,T,q){return Math.floor(Math.floor(L/q)/T)}function Tt(L,T,q,ft){let St=L.updateRanges;if(St.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,q,ft,T.data);else{St.sort((O,st)=>O.start-st.start);let wt=0;for(let O=1;O<St.length;O++){let st=St[wt],j=St[O],_t=st.start+st.count,mt=ot(j.start,T.width,4),vt=ot(st.start,T.width,4);j.start<=_t+1&&mt===vt&&ot(j.start+j.count-1,T.width,4)===mt?st.count=Math.max(st.count,j.start+j.count-st.start):(++wt,St[wt]=j)}St.length=wt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),Et=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let O=0,st=St.length;O<st;O++){let j=St[O],_t=Math.floor(j.start/4),mt=Math.ceil(j.count/4),vt=_t%T.width,Ht=Math.floor(_t/T.width),ae=mt,dt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(n.TEXTURE_2D,0,vt,Ht,ae,dt,q,ft,T.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,Et)}}function bt(L,T,q){let ft=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ft=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ft=n.TEXTURE_3D);let rt=ee(L,T),St=T.source;e.bindTexture(ft,L.__webglTexture,n.TEXTURE0+q);let wt=i.get(St);if(St.version!==wt.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let dt=Ce.getPrimaries(Ce.workingColorSpace),Xt=T.colorSpace===ks?null:Ce.getPrimaries(T.colorSpace),me=T.colorSpace===ks||dt===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let et=x(T.image,!1,s.maxTextureSize);et=$t(T,et);let Et=r.convert(T.format,T.colorSpace),O=r.convert(T.type),st=y(T.internalFormat,Et,O,T.normalized,T.colorSpace,T.isVideoTexture);Ft(ft,T);let j,_t=T.mipmaps,mt=T.isVideoTexture!==!0,vt=wt.__version===void 0||rt===!0,Ht=St.dataReady,ae=w(T,et);if(T.isDepthTexture)st=M(T.format===zs,T.type),vt&&(mt?e.texStorage2D(n.TEXTURE_2D,1,st,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,st,et.width,et.height,0,Et,O,null));else if(T.isDataTexture)if(_t.length>0){mt&&vt&&e.texStorage2D(n.TEXTURE_2D,ae,st,_t[0].width,_t[0].height);for(let dt=0,Xt=_t.length;dt<Xt;dt++)j=_t[dt],mt?Ht&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,j.width,j.height,Et,O,j.data):e.texImage2D(n.TEXTURE_2D,dt,st,j.width,j.height,0,Et,O,j.data);T.generateMipmaps=!1}else mt?(vt&&e.texStorage2D(n.TEXTURE_2D,ae,st,et.width,et.height),Ht&&Tt(T,et,Et,O)):e.texImage2D(n.TEXTURE_2D,0,st,et.width,et.height,0,Et,O,et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){mt&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,st,_t[0].width,_t[0].height,et.depth);for(let dt=0,Xt=_t.length;dt<Xt;dt++)if(j=_t[dt],T.format!==Ui)if(Et!==null)if(mt){if(Ht)if(T.layerUpdates.size>0){let me=Rd(j.width,j.height,T.format,T.type);for(let It of T.layerUpdates){let Fe=j.data.subarray(It*me/j.data.BYTES_PER_ELEMENT,(It+1)*me/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,It,j.width,j.height,1,Et,Fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,et.depth,Et,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,st,j.width,j.height,et.depth,0,j.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Ht&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,et.depth,Et,O,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,st,j.width,j.height,et.depth,0,Et,O,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{mt&&vt&&e.texStorage2D(n.TEXTURE_2D,ae,st,_t[0].width,_t[0].height);for(let dt=0,Xt=_t.length;dt<Xt;dt++)j=_t[dt],T.format!==Ui?Et!==null?mt?Ht&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,j.width,j.height,Et,j.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,st,j.width,j.height,0,j.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Ht&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,j.width,j.height,Et,O,j.data):e.texImage2D(n.TEXTURE_2D,dt,st,j.width,j.height,0,Et,O,j.data)}else if(T.isDataArrayTexture)if(mt){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,st,et.width,et.height,et.depth),Ht)if(T.layerUpdates.size>0){let dt=Rd(et.width,et.height,T.format,T.type);for(let Xt of T.layerUpdates){let me=et.data.subarray(Xt*dt/et.data.BYTES_PER_ELEMENT,(Xt+1)*dt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xt,et.width,et.height,1,Et,O,me)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Et,O,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,et.width,et.height,et.depth,0,Et,O,et.data);else if(T.isData3DTexture)mt?(vt&&e.texStorage3D(n.TEXTURE_3D,ae,st,et.width,et.height,et.depth),Ht&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Et,O,et.data)):e.texImage3D(n.TEXTURE_3D,0,st,et.width,et.height,et.depth,0,Et,O,et.data);else if(T.isFramebufferTexture){if(vt)if(mt)e.texStorage2D(n.TEXTURE_2D,ae,st,et.width,et.height);else{let dt=et.width,Xt=et.height;for(let me=0;me<ae;me++)e.texImage2D(n.TEXTURE_2D,me,st,dt,Xt,0,Et,O,null),dt>>=1,Xt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let dt=n.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),et.parentNode!==dt){dt.appendChild(et),u.add(T),dt.onpaint=Xt=>{let me=Xt.changedElements;for(let It of u)me.includes(It.image)&&(It.needsUpdate=!0)},dt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,et);else{let me=n.RGBA,It=n.RGBA,Fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,me,It,Fe,et)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(mt&&vt){let dt=oe(_t[0]);e.texStorage2D(n.TEXTURE_2D,ae,st,dt.width,dt.height)}for(let dt=0,Xt=_t.length;dt<Xt;dt++)j=_t[dt],mt?Ht&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Et,O,j):e.texImage2D(n.TEXTURE_2D,dt,st,Et,O,j);T.generateMipmaps=!1}else if(mt){if(vt){let dt=oe(et);e.texStorage2D(n.TEXTURE_2D,ae,st,dt.width,dt.height)}Ht&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,O,et)}else e.texImage2D(n.TEXTURE_2D,0,st,Et,O,et);S(T)&&T.mipmapsAutoUpdate===!0&&_(ft),wt.__version=St.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ot(L,T,q){if(T.image.length!==6)return;let ft=ee(L,T),rt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);let St=i.get(rt);if(rt.version!==St.__version||ft===!0){e.activeTexture(n.TEXTURE0+q);let wt=Ce.getPrimaries(Ce.workingColorSpace),nt=T.colorSpace===ks?null:Ce.getPrimaries(T.colorSpace),et=T.colorSpace===ks||wt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Et=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,st=[];for(let It=0;It<6;It++)!Et&&!O?st[It]=x(T.image[It],!0,s.maxCubemapSize):st[It]=O?T.image[It].image:T.image[It],st[It]=$t(T,st[It]);let j=st[0],_t=r.convert(T.format,T.colorSpace),mt=r.convert(T.type),vt=y(T.internalFormat,_t,mt,T.normalized,T.colorSpace),Ht=T.isVideoTexture!==!0,ae=St.__version===void 0||ft===!0,dt=rt.dataReady,Xt=w(T,j);Ft(n.TEXTURE_CUBE_MAP,T);let me;if(T.isDepthTexture){if(vt=M(T.format===zs,T.type),ae)if(Ht)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,vt,j.width,j.height);else for(let It=0;It<6;It++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,vt,j.width,j.height,0,_t,mt,null)}else if(Et){Ht&&ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,vt,j.width,j.height);for(let It=0;It<6;It++){me=st[It].mipmaps;for(let Fe=0;Fe<me.length;Fe++){let ln=me[Fe];T.format!==Ui?_t!==null?Ht?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe,0,0,ln.width,ln.height,_t,ln.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe,vt,ln.width,ln.height,0,ln.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe,0,0,ln.width,ln.height,_t,mt,ln.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe,vt,ln.width,ln.height,0,_t,mt,ln.data)}}}else{if(me=T.mipmaps,Ht&&ae){me.length>0&&Xt++;let It=oe(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,vt,It.width,It.height)}for(let It=0;It<6;It++)if(O){Ht?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,st[It].width,st[It].height,_t,mt,st[It].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,vt,st[It].width,st[It].height,0,_t,mt,st[It].data);for(let Fe=0;Fe<me.length;Fe++){let is=me[Fe].image[It].image;Ht?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe+1,0,0,is.width,is.height,_t,mt,is.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe+1,vt,is.width,is.height,0,_t,mt,is.data)}}else{Ht?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,_t,mt,st[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,vt,_t,mt,st[It]);for(let Fe=0;Fe<me.length;Fe++){let ln=me[Fe];Ht?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe+1,0,0,_t,mt,ln.image[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe+1,vt,_t,mt,ln.image[It])}}}S(T)&&T.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),St.__version=rt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Rt(L,T,q,ft,rt,St){let wt=r.convert(q.format,q.colorSpace),nt=r.convert(q.type),et=y(q.internalFormat,wt,nt,q.normalized,q.colorSpace),Et=i.get(T),O=i.get(q);if(O.__renderTarget=T,!Et.__hasExternalTextures){let st=Math.max(1,T.width>>St),j=Math.max(1,T.height>>St);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,St,et,st,j,T.depth,0,wt,nt,null):e.texImage2D(rt,St,et,st,j,0,wt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),At(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,rt,O.__webglTexture,0,De(T)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ft,rt,O.__webglTexture,St),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(L,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let ft=T.depthTexture,rt=ft&&ft.isDepthTexture?ft.type:null,St=M(T.stencilBuffer,rt),wt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(T),St,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(T),St,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,St,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,L)}else{let ft=T.textures;for(let rt=0;rt<ft.length;rt++){let St=ft[rt],wt=r.convert(St.format,St.colorSpace),nt=r.convert(St.type),et=y(St.internalFormat,wt,nt,St.normalized,St.colorSpace);At(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(T),et,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(T),et,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,et,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(L,T,q){let ft=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(T.depthTexture);rt.__renderTarget=T;let St=ft?T.depthTexture.image[0]:T.depthTexture.image;(!rt.__webglTexture||St.width!==T.width||St.height!==T.height)&&(St.width=T.width,St.height=T.height,T.depthTexture.needsUpdate=!0),ft?ct(T.depthTexture,0):tt(T.depthTexture,0);let wt=rt.__webglTexture,nt=De(T),et=ft?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,Et=T.depthTexture.format===zs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ps)At(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Et,et,wt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,Et,et,wt,0);else if(T.depthTexture.format===zs)At(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Et,et,wt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,Et,et,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(L){let T=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ft=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ft){let rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ft.removeEventListener("dispose",rt)};ft.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=ft}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let ft=0;ft<6;ft++)Wt(T.__webglFramebuffer[ft],L,ft);else L.texture.mipmaps.length>0?Wt(T.__webglFramebuffer[0],L,0):Wt(T.__webglFramebuffer,L,0);else if(q){T.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ft]),T.__webglDepthbuffer[ft]===void 0)T.__webglDepthbuffer[ft]=n.createRenderbuffer(),ne(T.__webglDepthbuffer[ft],L,!1);else{let rt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer[ft];n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,St)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ne(T.__webglDepthbuffer,L,!1);else{let rt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,St)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function we(L,T,q){let ft=i.get(L);T!==void 0&&Rt(ft.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&de(L)}function Pe(L){let T=L.texture,q=i.get(L),ft=i.get(T);L.addEventListener("dispose",P),A(L);let rt=L.textures,St=L.isWebGLCubeRenderTarget===!0,wt=rt.length>1;if(wt||(ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture()),ft.__version=T.version,o.memory.textures++),St){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let et=0;et<T.mipmaps.length;et++)q.__webglFramebuffer[nt][et]=n.createFramebuffer()}else q.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<T.mipmaps.length;nt++)q.__webglFramebuffer[nt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(wt)for(let nt=0,et=rt.length;nt<et;nt++){let Et=i.get(rt[nt]);Et.__webglTexture===void 0&&(Et.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&At(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<rt.length;nt++){let et=rt[nt];q.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let Et=r.convert(et.format,et.colorSpace),O=r.convert(et.type),st=y(et.internalFormat,Et,O,et.normalized,et.colorSpace,L.isXRRenderTarget===!0),j=De(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,st,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(St){e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,T);for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)Rt(q.__webglFramebuffer[nt][et],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,et);else Rt(q.__webglFramebuffer[nt],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);S(T)?_(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let nt=0,et=rt.length;nt<et;nt++){let Et=rt[nt],O=i.get(Et),st=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,O.__webglTexture),Ft(st,Et),Rt(q.__webglFramebuffer,L,Et,n.COLOR_ATTACHMENT0+nt,st,0),S(Et)&&_(st)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(nt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,ft.__webglTexture),Ft(nt,T),T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)Rt(q.__webglFramebuffer[et],L,T,n.COLOR_ATTACHMENT0,nt,et);else Rt(q.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,nt,0);S(T)?_(nt):T.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&de(L)}function H(L){let T=L.textures;for(let q=0,ft=T.length;q<ft;q++){let rt=T[q];if(S(rt)&&rt.mipmapsAutoUpdate===!0){let St=b(L),wt=i.get(rt).__webglTexture;e.bindTexture(St,wt),_(St),e.unbindTexture()}}}let Ze=[];function xe(L){if(L.samples>0){if(At(L)===!1){let T=L.textures,q=L.width,ft=L.height,rt=n.COLOR_BUFFER_BIT,St=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(L),nt=T.length>1;if(nt)for(let Et=0;Et<T.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Et=0;Et<T.length;Et++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Et]);let O=i.get(T[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,q,ft,0,0,q,ft,rt,n.NEAREST),l===!0&&(Ze.length=0,Ze.push(n.COLOR_ATTACHMENT0+Et),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ze.push(St),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let Et=0;Et<T.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Et]);let O=i.get(T[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,O,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function De(L){return Math.min(s.maxSamples,L.samples)}function At(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $e(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function $t(L,T){let q=L.colorSpace,ft=L.format,rt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Xa&&q!==ks&&(Ce.getTransfer(q)===ke?(ft!==Ui||rt!==ui)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",q)),T}function oe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=Y,this.getTextureUnits=Z,this.setTextureUnits=ut,this.setTexture2D=tt,this.setTexture2DArray=at,this.setTexture3D=Nt,this.setTextureCube=ct,this.rebindTextures=we,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=At,this.dispose=U}function Bb(n,t){function e(i,s=ks){let r,o=Ce.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Ih)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hd)return n.BYTE;if(i===ud)return n.SHORT;if(i===Qo)return n.UNSIGNED_SHORT;if(i===Ph)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Yi)return n.HALF_FLOAT;if(i===pd)return n.ALPHA;if(i===md)return n.RGB;if(i===Ui)return n.RGBA;if(i===Ps)return n.DEPTH_COMPONENT;if(i===zs)return n.DEPTH_STENCIL;if(i===Dh)return n.RED;if(i===Nh)return n.RED_INTEGER;if(i===yr)return n.RG;if(i===Fh)return n.RG_INTEGER;if(i===Uh)return n.RGBA_INTEGER;if(i===Sl||i===wl||i===El||i===Tl)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oh||i===zh||i===kh||i===Bh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hh||i===Vh||i===Gh||i===Wh||i===Xh||i===Al||i===qh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hh||i===Vh)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wh)return r.COMPRESSED_R11_EAC;if(i===Xh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Al)return r.COMPRESSED_RG11_EAC;if(i===qh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yh||i===Zh||i===Kh||i===$h||i===Jh||i===jh||i===Qh||i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===ou)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$h)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tu)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eu)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nu)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===iu)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===su)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ru)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ou)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===au||i===lu||i===cu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===au)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hu||i===uu||i===Cl||i===fu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Hb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vb=`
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

}`,Gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new el(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Di({vertexShader:Hb,fragmentShader:Vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new us(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wd=class extends Gi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Gd,f={},x=e.getContextAttributes(),S=null,_=null,b=[],y=[],M=new Q,w=null,A=null,C=new Vn;C.viewport=new Ve;let I=new Vn;I.viewport=new Ve;let P=[C,I],D=new wh,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let tt=b[B];return tt===void 0&&(tt=new Oo,b[B]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(B){let tt=b[B];return tt===void 0&&(tt=new Oo,b[B]=tt),tt.getGripSpace()},this.getHand=function(B){let tt=b[B];return tt===void 0&&(tt=new Oo,b[B]=tt),tt.getHandSpace()};function V(B){let tt=y.indexOf(B.inputSource);if(tt===-1)return;let at=b[tt];at!==void 0&&(at.update(B.inputSource,B.frame,c||o),at.dispatchEvent({type:B.type,data:B.inputSource}))}function F(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let B=0;B<b.length;B++){let tt=y[B];tt!==null&&(y[B]=null,b[B].disconnect(tt))}R=null,U=null,m.reset();for(let B in f)delete f[B];if(t.setRenderTarget(S),d=null,p=null,u=null,s=null,_=null,xt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(M.width,M.height,!1),A!==null){let B=A.camera;B.fov=A.fov,B.zoom=A.zoom,B.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,Nt=null,ct=null;x.depth&&(ct=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=x.stencil?zs:Ps,Nt=x.stencil?Gr:qi);let Ut={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Ut),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new Gn(p.textureWidth,p.textureHeight,{format:Ui,type:ui,depthTexture:new Ls(p.textureWidth,p.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let at={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Gn(d.framebufferWidth,d.framebufferHeight,{format:Ui,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(B){for(let tt=0;tt<B.removed.length;tt++){let at=B.removed[tt],Nt=y.indexOf(at);Nt>=0&&(y[Nt]=null,b[Nt].disconnect(at))}for(let tt=0;tt<B.added.length;tt++){let at=B.added[tt],Nt=y.indexOf(at);if(Nt===-1){for(let Ut=0;Ut<b.length;Ut++)if(Ut>=y.length){y.push(at),Nt=Ut;break}else if(y[Ut]===null){y[Ut]=at,Nt=Ut;break}if(Nt===-1)break}let ct=b[Nt];ct&&ct.connect(at)}}function k(B,tt){tt===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(tt.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let tt=B.near,at=B.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(at=m.depthFar)),D.near=I.near=C.near=tt,D.far=I.far=C.far=at,(R!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),R=D.near,U=D.far),D.layers.mask=B.layers.mask|6,C.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Nt=B.parent,ct=D.cameras;k(D,Nt);for(let Ut=0;Ut<ct.length;Ut++)k(ct[Ut],Nt);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),A===null&&B.isPerspectiveCamera&&(A={camera:B,fov:B.fov,zoom:B.zoom}),Y(B,D,Nt)};function Y(B,tt,at){at===null?B.matrix.copy(tt.matrixWorld):(B.matrix.copy(at.matrixWorld),B.matrix.invert(),B.matrix.multiply(tt.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(tt.projectionMatrix),B.projectionMatrixInverse.copy(tt.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=No*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(B){return f[B]};let Z=null;function ut(B,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let at=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Nt=!1;at.length!==D.cameras.length&&(D.cameras.length=0,Nt=!0);for(let Vt=0;Vt<at.length;Vt++){let Ft=at[Vt],ee=null;if(d!==null)ee=d.getViewport(Ft);else{let Tt=u.getViewSubImage(p,Ft);ee=Tt.viewport,Vt===0&&(t.setRenderTargetTextures(_,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(_))}let ot=P[Vt];ot===void 0&&(ot=new Vn,ot.layers.enable(Vt),ot.viewport=new Ve,P[Vt]=ot),ot.matrix.fromArray(Ft.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Ft.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ee.x,ee.y,ee.width,ee.height),Vt===0&&(D.matrix.copy(ot.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Nt===!0&&D.cameras.push(ot)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Vt=u.getDepthInformation(at[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,s.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Vt=0;Vt<at.length;Vt++){let Ft=at[Vt].camera;if(Ft){let ee=f[Ft];ee||(ee=new el,f[Ft]=ee);let ot=u.getCameraImage(Ft);ee.sourceTexture=ot}}}}for(let at=0;at<b.length;at++){let Nt=y[at],ct=b[at];Nt!==null&&ct!==void 0&&ct.update(Nt,tt,c||o)}Z&&Z(B,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let xt=new qm;xt.setAnimationLoop(ut),this.setAnimationLoop=function(B){Z=B},this.dispose=function(){}}},Gb=new te,ng=new he;ng.set(-1,0,0,0,1,0,0,0,1);function Wb(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Td(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,S,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,x,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ln&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ln&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=t.get(f),S=x.envMap,_=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ng),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,x){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ln&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xb(n,t,e,i){let s={},r={};function o(x,S){let _=S.program;i.uniformBlockBinding(x,_,s[x.id])}function a(x,S){let _=s[x.id];_===void 0&&(g(x),_=l(x),s[x.id]=_,x.addEventListener("dispose",m));let b=S.program;i.updateUBOMapping(x,b);let y=t.render.frame;r[x.id]!==y&&(c(x),r[x.id]=y)}function l(x){let S=n.createBuffer(),_=x.__size,b=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,_,b),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],_=x.uniforms,b=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,M=_.length;y<M;y++){let w=_[y];if(Array.isArray(w))for(let A=0,C=w.length;A<C;A++)h(w[A],y,A,b);else h(w,y,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,S,_,b){if(p(x,S,_,b)===!0){let y=x.__offset,M=x.value;if(Array.isArray(M)){let w=0;for(let A=0;A<M.length;A++){let C=M[A],I=v(C,!0);u(C,x.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,x.__data)}}function u(x,S,_){typeof x=="number"||typeof x=="boolean"?S[_]=x:x.isMatrix3?(S[_]=x.elements[0],S[_+1]=x.elements[1],S[_+2]=x.elements[2],S[_+3]=0,S[_+4]=x.elements[3],S[_+5]=x.elements[4],S[_+6]=x.elements[5],S[_+7]=0,S[_+8]=x.elements[6],S[_+9]=x.elements[7],S[_+10]=x.elements[8],S[_+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-_),_):x.toArray(S,_)}function p(x,S,_,b){let y=x.value,M=S+"_"+_;if(Array.isArray(y)){b[M]===void 0&&(b[M]=[]);let w=b[M],A=!1;for(let C=0;C<y.length;C++)d(y[C],w,C)===!0&&(A=!0);return A}return d(y,b,M)}function d(x,S,_){if(S[_]===void 0)return typeof x=="number"||typeof x=="boolean"?S[_]=x:ArrayBuffer.isView(x)?S[_]=x.slice():S[_]=x.clone(),!0;{let b=S[_];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return S[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function g(x){let S=x.uniforms,_=0,b=16;for(let M=0,w=S.length;M<w;M++){let A=Array.isArray(S[M])?S[M]:[S[M]];for(let C=0,I=A.length;C<I;C++){let P=A[C],D=Array.isArray(P.value)?P.value:[P.value],R=Array.isArray(S[M])||Array.isArray(P.value),U=_;for(let F=0,G=D.length;F<G;F++){let k=D[F],Y=v(k,R),Z=_%b,ut=Z%Y.boundary,xt=Z+ut;_+=ut,xt!==0&&b-xt<Y.storage&&(_+=b-xt),F===0&&(U=_),_+=Y.storage}let V=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new V((_-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let y=_%b;return y>0&&(_+=b-y),x.__size=_,x.__cache={},this}function v(x,S){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){let S=x.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:f}}var qb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function Yb(){return ps===null&&(ps=new Ho(qb,16,16,yr,Yi),ps.name="DFG_LUT",ps.minFilter=Qn,ps.magFilter=Qn,ps.wrapS=as,ps.wrapT=as,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var xu=class{constructor(t={}){let{canvas:e=fm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=ui}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=d,m=new Set([Uh,Fh,Nh]),f=new Set([ui,qi,Qo,Gr,Ih,Lh]),x=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,y=null,M=[],w=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,P=null,D=null,R=null,U=null;this._outputColorSpace=sn;let V=0,F=0,G=null,k=-1,Y=null,Z=new Ve,ut=new Ve,xt=null,B=new yt(0),tt=0,at=e.width,Nt=e.height,ct=1,Ut=null,Se=null,Vt=new Ve(0,0,at,Nt),Ft=new Ve(0,0,at,Nt),ee=!1,ot=new fr,Tt=new sh,bt=!1,Ot=!1,Rt=new te,ne=new N,Wt=new Ve,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Pe(){return G===null?ct:1}let H=i;function Ze(E,z){return e.getContext(E,z)}let xe,De,At,$e,$t,oe,L,T,q,ft,rt,St,wt,nt,et,Et,O,st,j,_t,mt,vt,Ht;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",It,!1),H===null){let z="webgl2";if(H=Ze(z,E),H===null)throw Ze(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(E){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",It,!1),se("WebGLRenderer: "+E.message),E}function ae(){xe=new s1(H),xe.init(),mt=new Bb(H,xe),De=new YM(H,xe,t,mt),At=new zb(H,xe),De.reversedDepthBuffer&&p&&At.buffers.depth.setReversed(!0),D=H.createFramebuffer(),R=H.createFramebuffer(),U=H.createFramebuffer(),$e=new a1(H),$t=new wb,oe=new kb(H,xe,At,$t,De,mt,$e),L=new i1(C),T=new cy(H),vt=new XM(H,T),q=new r1(H,T,$e,vt),ft=new c1(H,q,T,vt,$e),st=new l1(H,De,oe),et=new ZM($t),rt=new Sb(C,L,xe,De,vt,et),St=new Wb(C,$t),wt=new Tb,nt=new Lb(xe),O=new WM(C,L,At,ft,g,l),Et=new Ob(C,ft,De),Ht=new Xb(H,$e,De,At),j=new qM(H,xe,$e),_t=new o1(H,xe,$e),$e.programs=rt.programs,C.capabilities=De,C.extensions=xe,C.properties=$t,C.renderLists=wt,C.shadowMap=Et,C.state=At,C.info=$e}v!==ui&&(A=new u1(v,e.width,e.height,a,s,r));let dt=new Wd(C,H);this.xr=dt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(E){E!==void 0&&(ct=E,this.setSize(at,Nt,!1))},this.getSize=function(E){return E.set(at,Nt)},this.setSize=function(E,z,K=!0){if(dt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=E,Nt=z,e.width=Math.floor(E*ct),e.height=Math.floor(z*ct),K===!0&&(e.style.width=E+"px",e.style.height=z+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(at*ct,Nt*ct).floor()},this.setDrawingBufferSize=function(E,z,K){at=E,Nt=z,ct=K,e.width=Math.floor(E*K),e.height=Math.floor(z*K),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(v===ui){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,z,K,X){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,z,K,X),At.viewport(Z.copy(Vt).multiplyScalar(Pe()).round())},this.getScissor=function(E){return E.copy(Ft)},this.setScissor=function(E,z,K,X){E.isVector4?Ft.set(E.x,E.y,E.z,E.w):Ft.set(E,z,K,X),At.scissor(ut.copy(Ft).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(E){At.setScissorTest(ee=E)},this.setOpaqueSort=function(E){Ut=E},this.setTransparentSort=function(E){Se=E},this.getClearColor=function(E){return E.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,K=!0){let X=0;if(E){let W=!1;if(G!==null){let pt=G.texture.format;W=m.has(pt)}if(W){let pt=G.texture.type,Pt=f.has(pt),lt=O.getClearColor(),Mt=O.getClearAlpha(),zt=lt.r,fe=lt.g,Te=lt.b;Pt?(x[0]=zt,x[1]=fe,x[2]=Te,x[3]=Mt,H.clearBufferuiv(H.COLOR,0,x)):(S[0]=zt,S[1]=fe,S[2]=Te,S[3]=Mt,H.clearBufferiv(H.COLOR,0,S))}else X|=H.COLOR_BUFFER_BIT}z&&(X|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",It,!1),O.dispose(),wt.dispose(),nt.dispose(),oe.dispose(),$t.dispose(),L.dispose(),ft.dispose(),q.dispose(),vt.dispose(),Ht.dispose(),rt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Aa),dt.removeEventListener("sessionend",Ca),tr.stop()};function Xt(E){E.preventDefault(),Za("WebGLRenderer: Context Lost."),I=!0}function me(){Za("WebGLRenderer: Context Restored."),I=!1;let E=$e.autoReset,z=Et.enabled,K=Et.autoUpdate,X=Et.needsUpdate,W=Et.type;ae(),$e.autoReset=E,Et.enabled=z,Et.autoUpdate=K,Et.needsUpdate=X,Et.type=W}function It(E){se("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Fe(E){let z=E.target;z.removeEventListener("dispose",Fe),ln(z)}function ln(E){is(E),$t.remove(E)}function is(E){let z=$t.get(E).programs;z!==void 0&&(z.forEach(function(K){rt.releaseProgram(K)}),E.isShaderMaterial&&rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,K,X,W,pt){z===null&&(z=de);let Pt=W.isMesh&&W.matrixWorld.determinantAffine()<0,lt=Ct(E,z,K,X,W);At.setMaterial(X,Pt);let Mt=K.index,zt=1;if(X.wireframe===!0){if(Mt=q.getWireframeAttribute(K),Mt===void 0)return;zt=2}let fe=K.drawRange,Te=K.attributes.position,kt=fe.start*zt,Ae=(fe.start+fe.count)*zt;pt!==null&&(kt=Math.max(kt,pt.start*zt),Ae=Math.min(Ae,(pt.start+pt.count)*zt)),Mt!==null?(kt=Math.max(kt,0),Ae=Math.min(Ae,Mt.count)):Te!=null&&(kt=Math.max(kt,0),Ae=Math.min(Ae,Te.count));let hn=Ae-kt;if(hn<0||hn===1/0)return;vt.setup(W,X,lt,K,Mt);let qe,Ge=j;if(Mt!==null&&(qe=T.get(Mt),Ge=_t,Ge.setIndex(qe)),W.isMesh)X.wireframe===!0?(At.setLineWidth(X.wireframeLinewidth*Pe()),Ge.setMode(H.LINES)):Ge.setMode(H.TRIANGLES);else if(W.isLine){let zn=X.linewidth;zn===void 0&&(zn=1),At.setLineWidth(zn*Pe()),W.isLineSegments?Ge.setMode(H.LINES):W.isLineLoop?Ge.setMode(H.LINE_LOOP):Ge.setMode(H.LINE_STRIP)}else W.isPoints?Ge.setMode(H.POINTS):W.isSprite&&Ge.setMode(H.TRIANGLES);if(W.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Ge.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let zn=W._multiDrawStarts,Bt=W._multiDrawCounts,Jn=W._multiDrawCount,Ue=Mt?T.get(Mt).bytesPerElement:1,Tr=$t.get(X).currentProgram.getUniforms();for(let kn=0;kn<Jn;kn++)Tr.setValue(H,"_gl_DrawID",kn),Ge.render(zn[kn]/Ue,Bt[kn])}else if(W.isInstancedMesh)Ge.renderInstances(kt,hn,W.count);else if(K.isInstancedBufferGeometry){let zn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Bt=Math.min(K.instanceCount,zn);Ge.renderInstances(kt,hn,Bt)}else Ge.render(kt,hn)};function cc(E,z,K,X){P!==null&&E.isNodeMaterial&&P.setObject(X,E),bt===!0&&et.setState(E,K,!1),E.transparent===!0&&E.side===Fi&&E.forceSinglePass===!1?(E.side=Ln,E.needsUpdate=!0,Er(E,z,X),E.side=_r,E.needsUpdate=!0,Er(E,z,X),E.side=Fi):Er(E,z,X)}this.compile=function(E,z,K=null){K===null&&(K=E),P!==null&&P.renderStart(E,z,K),y=nt.get(K),y.init(z),w.push(y),K.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),E!==K&&E.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),y.setupLights(),P!==null&&P.updateLights(y.state.lightsArray),Ot=this.localClippingEnabled,bt=et.init(this.clippingPlanes,Ot),bt===!0&&et.setGlobalState(this.clippingPlanes,z),P!==null&&Et.render(y.state.shadowsArray,K,z);let X=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pt=W.material;if(pt)if(Array.isArray(pt))for(let Pt=0;Pt<pt.length;Pt++){let lt=pt[Pt];cc(lt,K,z,W),X.add(lt)}else cc(pt,K,z,W),X.add(pt)}),y=w.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(E,z,K=null){let X=this.compile(E,z,K);return new Promise(W=>{function pt(){if(X.forEach(function(Pt){let Mt=$t.get(Pt).currentProgram;(Mt===void 0||Mt.isReady())&&X.delete(Pt)}),X.size===0){W(E);return}setTimeout(pt,10)}xe.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ho=null;function hc(E){ho&&ho(E)}function Aa(){tr.stop()}function Ca(){tr.start()}let tr=new qm;tr.setAnimationLoop(hc),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(E){ho=E,dt.setAnimationLoop(E),E===null?tr.stop():tr.start()},dt.addEventListener("sessionstart",Aa),dt.addEventListener("sessionend",Ca),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(E,z);let K=dt.enabled===!0&&dt.isPresenting===!0,X=A!==null&&(G===null||K)&&A.begin(C,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(z),z=dt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,z,G),y=nt.get(E,w.length),y.init(z),y.state.textureUnits=oe.getTextureUnits(),w.push(y),Rt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Tt.setFromArrayCamera(z):ot.setFromProjectionMatrix(Rt,Li,z.reversedDepth),Ot=this.localClippingEnabled,bt=et.init(this.clippingPlanes,Ot),b=wt.get(E,M.length),b.init(),M.push(b),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Pt=C.xr.getDepthSensingMesh();Pt!==null&&er(Pt,z,-1/0,C.sortObjects)}er(E,z,0,C.sortObjects),b.finish(),P!==null&&P.updateLights(y.state.lightsArray),C.sortObjects===!0&&b.sort(Ut,Se),we=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,we&&O.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),bt===!0&&et.beginShadows();let W=y.state.shadowsArray;if(Et.render(W,E,z),bt===!0&&et.endShadows(),(X&&A.hasRenderPass())===!1){let Pt=b.opaque,lt=b.transmissive;if(y.setupLights(),z.isArrayCamera){let Mt=z.cameras;if(lt.length>0)for(let zt=0,fe=Mt.length;zt<fe;zt++){let Te=Mt[zt];fc(Pt,lt,E,Te)}we&&O.render(E);for(let zt=0,fe=Mt.length;zt<fe;zt++){let Te=Mt[zt];uc(b,E,Te,Te.viewport)}}else lt.length>0&&fc(Pt,lt,E,z),we&&O.render(E),uc(b,E,z)}G!==null&&F===0&&(oe.updateMultisampleRenderTarget(G),oe.updateRenderTargetMipmap(G)),X&&A.end(C),E.isScene===!0&&E.onAfterRender(C,E,z),vt.resetDefaultState(),k=-1,Y=null,w.pop(),w.length>0?(y=w[w.length-1],oe.setTextureUnits(y.state.textureUnits),bt===!0&&et.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,M.pop(),M.length>0?b=M[M.length-1]:b=null,P!==null&&P.renderEnd()};function er(E,z,K,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let Pt=z.isArrayCamera?Tt:ot;if(!E.frustumCulled||E.intersectsFrustum(Pt)){X&&Wt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Rt);let lt=ft.update(E),Mt=E.material;Mt.visible&&b.push(E,lt,Mt,K,Wt.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Pt=z.isArrayCamera?Tt:ot;if(!E.frustumCulled||E.intersectsFrustum(Pt)){let lt=ft.update(E),Mt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Wt.copy(E.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Wt.copy(lt.boundingSphere.center)),Wt.applyMatrix4(E.matrixWorld).applyMatrix4(Rt)),Array.isArray(Mt)){let zt=lt.groups;for(let fe=0,Te=zt.length;fe<Te;fe++){let kt=zt[fe],Ae=Mt[kt.materialIndex];Ae&&Ae.visible&&b.push(E,lt,Ae,K,Wt.z,kt,z)}}else Mt.visible&&b.push(E,lt,Mt,K,Wt.z,null,z)}}}let pt=E.children;for(let Pt=0,lt=pt.length;Pt<lt;Pt++)er(pt[Pt],z,K,X)}function uc(E,z,K,X){let{opaque:W,transmissive:pt,transparent:Pt}=E;y.setupLightsView(K),bt===!0&&et.setGlobalState(C.clippingPlanes,K),X&&At.viewport(Z.copy(X)),W.length>0&&ss(W,z,K),pt.length>0&&ss(pt,z,K),Pt.length>0&&ss(Pt,z,K),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function fc(E,z,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[X.id]===void 0){let kt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[X.id]=new Gn(1,1,{generateMipmaps:!0,type:kt?Yi:ui,minFilter:Os,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let pt=y.state.transmissionRenderTarget[X.id],Pt=X.viewport||Z;pt.setSize(Pt.z*C.transmissionResolutionScale,Pt.w*C.transmissionResolutionScale);let lt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),zt=C.getActiveMipmapLevel();C.setRenderTarget(pt),C.getClearColor(B),tt=C.getClearAlpha(),tt<1&&C.setClearColor(16777215,.5),C.clear(),we&&O.render(K);let fe=C.toneMapping;C.toneMapping=fs;let Te=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),y.setupLightsView(X),bt===!0&&et.setGlobalState(C.clippingPlanes,X),ss(E,K,X),oe.updateMultisampleRenderTarget(pt),oe.updateRenderTargetMipmap(pt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Ae=0,hn=z.length;Ae<hn;Ae++){let qe=z[Ae],{object:Ge,geometry:zn,material:Bt,group:Jn}=qe;if(Bt.side===Fi&&Ge.layers.test(X.layers)){let Ue=Bt.side;Bt.side=Ln,Bt.needsUpdate=!0,dc(Ge,K,X,zn,Bt,Jn),Bt.side=Ue,Bt.needsUpdate=!0,kt=!0}}kt===!0&&(oe.updateMultisampleRenderTarget(pt),oe.updateRenderTargetMipmap(pt))}C.setRenderTarget(lt,Mt,zt),C.setClearColor(B,tt),Te!==void 0&&(X.viewport=Te),C.toneMapping=fe}function ss(E,z,K){let X=z.isScene===!0?z.overrideMaterial:null;for(let W=0,pt=E.length;W<pt;W++){let Pt=E[W],{object:lt,geometry:Mt,group:zt}=Pt,fe=Pt.material;fe.allowOverride===!0&&X!==null&&(fe=X),lt.layers.test(K.layers)&&dc(lt,z,K,Mt,fe,zt)}}function dc(E,z,K,X,W,pt){P!==null&&W.isNodeMaterial&&P.setObject(E,W),E.onBeforeRender(C,z,K,X,W,pt),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(C,z,K,X,E,pt),W.transparent===!0&&W.side===Fi&&W.forceSinglePass===!1?(W.side=Ln,W.needsUpdate=!0,C.renderBufferDirect(K,z,X,W,E,pt),W.side=_r,W.needsUpdate=!0,C.renderBufferDirect(K,z,X,W,E,pt),W.side=Fi):C.renderBufferDirect(K,z,X,W,E,pt),E.onAfterRender(C,z,K,X,W,pt)}function rs(E){let z=0;for(let K of E)K.texture!==null&&z++;return z}function Er(E,z,K){z.isScene!==!0&&(z=de);let X=$t.get(E),W=y.state.lights,pt=y.state.shadowsArray,Pt=W.state.version,lt=rt.getParameters(E,W.state,pt,z,K,y.state.lightProbeGridArray),Mt=rt.getProgramCacheKey(lt),zt=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let fe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=L.get(E.envMap||X.environment,fe),X.envMapRotation=X.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",Fe),zt=new Map,X.programs=zt,X.programVariants=new Map);let Te=zt.get(Mt);if(Te!==void 0){if(X.currentProgram===Te&&X.lightsStateVersion===Pt)return gt(E,lt),Te}else lt.uniforms=rt.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,K,lt),E.onBeforeCompile(lt,C),Te=rt.acquireProgram(lt,Mt),zt.set(Mt,Te),X.uniforms=lt.uniforms;let kt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=et.uniform),gt(E,lt),X.needsLights=ue(E),X.lightsStateVersion=Pt,X.needsLights&&(kt.ambientLightColor.value=W.state.ambient,kt.lightProbe.value=W.state.probe,kt.sunLights.value=W.state.sun,kt.sunLightShadows.value=W.state.sunShadow,kt.directionalLights.value=W.state.directional,kt.directionalLightShadows.value=W.state.directionalShadow,kt.spotLights.value=W.state.spot,kt.spotLightShadows.value=W.state.spotShadow,kt.rectAreaLights.value=W.state.rectArea,kt.ltc_1.value=W.state.rectAreaLTC1,kt.ltc_2.value=W.state.rectAreaLTC2,kt.pointLights.value=W.state.point,kt.pointLightShadows.value=W.state.pointShadow,kt.hemisphereLights.value=W.state.hemi,kt.sunShadowMatrix.value=W.state.sunShadowMatrix,kt.sunShadowCascade.value=W.state.sunShadowCascade,kt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,kt.spotLightMatrix.value=W.state.spotLightMatrix,kt.spotLightMap.value=W.state.spotLightMap,kt.pointShadowMatrix.value=W.state.pointShadowMatrix),X.numLightProbeGrids=rs(y.state.lightProbeGridArray),X.currentProgram=Te,X.uniformsList=null,Te}function pc(E,z,K,X,W){let pt=$t.get(E),Pt=pt.currentProgram.id+","+X+","+W,lt=pt.programVariants.get(Pt);return lt===void 0?(lt=Er(E,z,K),pt.programVariants.set(Pt,lt)):(pt.currentProgram=lt,pt.uniformsList=null,pt.outputColorSpace=X,pt.toneMapping=W),lt}function J(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=ta.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function gt(E,z){let K=$t.get(E);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function Ct(E,z,K,X,W){z.isScene!==!0&&(z=de),oe.resetTextureUnits();let pt=z.fog,Pt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,lt=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ce.workingColorSpace,Mt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,zt=L.get(X.envMap||Pt,Mt),fe=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Te=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),kt=!!K.morphAttributes.position,Ae=!!K.morphAttributes.normal,hn=!!K.morphAttributes.color,qe=fs;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(qe=C.toneMapping);let Ge=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,zn=Ge!==void 0?Ge.length:0,Bt=$t.get(X),Jn=y.state.lights;if(bt===!0&&(Ot===!0||E!==Y)){let tn=E===Y&&X.id===k;et.setState(X,E,tn)}let Ue=!1,Tr=!1;X.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Jn.state.version||W.isBatchedMesh&&Bt.batching===!1||!W.isBatchedMesh&&Bt.batching===!0||W.isBatchedMesh&&Bt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Bt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Bt.instancing===!1||!W.isInstancedMesh&&Bt.instancing===!0||W.isSkinnedMesh&&Bt.skinning===!1||!W.isSkinnedMesh&&Bt.skinning===!0||W.isInstancedMesh&&Bt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Bt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Bt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Bt.instancingMorph===!1&&W.morphTexture!==null||Bt.envMap!==zt||X.fog===!0&&Bt.fog!==pt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==et.numPlanes||Bt.numIntersection!==et.numIntersection)||Bt.vertexAlphas!==fe||Bt.vertexTangents!==Te||Bt.morphTargets!==kt||Bt.morphNormals!==Ae||Bt.morphColors!==hn||Bt.morphTargetsCount!==zn||Bt.numLightProbeGrids!==rs(y.state.lightProbeGridArray)?Ue=!0:(Bt.outputColorSpace!==lt||Bt.toneMapping!==qe)&&(Tr=!0):(Ue=!0,Bt.__version=X.version);let kn=Bt.currentProgram;(Ue===!0||Tr===!0)&&(kn=Tr===!0?pc(X,z,W,lt,qe):Er(X,z,W),P&&X.isNodeMaterial&&P.onUpdateProgram(X,kn,Bt));let mc=!1,nr=!1,Ar=!1,Ie=kn.getUniforms(),Rn=Bt.uniforms;if(At.useProgram(kn.program)&&(mc=!0,nr=!0,Ar=!0),X.id!==k&&(k=X.id,nr=!0),mc||Y!==E){At.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ie.setValue(H,"projectionMatrix",E.projectionMatrix),Ie.setValue(H,"viewMatrix",E.matrixWorldInverse);let vn=Ie.map.cameraPosition;vn!==void 0&&vn.setValue(H,ne.setFromMatrixPosition(E.matrixWorld)),De.logarithmicDepthBuffer&&Ie.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ie.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),Y!==E&&(Y=E,nr=!0,Ar=!0)}if(Bt.needsLights&&(Jn.state.sunShadowMap.length>0&&Ie.setValue(H,"sunShadowMap",Jn.state.sunShadowMap,oe),Jn.state.directionalShadowMap.length>0&&Ie.setValue(H,"directionalShadowMap",Jn.state.directionalShadowMap,oe),Jn.state.spotShadowMap.length>0&&Ie.setValue(H,"spotShadowMap",Jn.state.spotShadowMap,oe),Jn.state.pointShadowMap.length>0&&Ie.setValue(H,"pointShadowMap",Jn.state.pointShadowMap,oe)),W.isSkinnedMesh){Ie.setOptional(H,W,"bindMatrix"),Ie.setOptional(H,W,"bindMatrixInverse");let tn=W.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ie.setValue(H,"boneTexture",tn.boneTexture,oe))}W.isBatchedMesh&&(Ie.setOptional(H,W,"batchingTexture"),Ie.setValue(H,"batchingTexture",W._matricesTexture,oe),Ie.setOptional(H,W,"batchingIdTexture"),Ie.setValue(H,"batchingIdTexture",W._indirectTexture,oe),Ie.setOptional(H,W,"batchingColorTexture"),W._colorsTexture!==null&&Ie.setValue(H,"batchingColorTexture",W._colorsTexture,oe));let ki=K.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&st.update(W,K,kn),(nr||Bt.receiveShadow!==W.receiveShadow)&&(Bt.receiveShadow=W.receiveShadow,Ie.setValue(H,"receiveShadow",W.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(Rn.envMapIntensity.value=z.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=Yb()),nr){if(Ie.setValue(H,"toneMappingExposure",C.toneMappingExposure),Bt.needsLights&&Yt(Rn,Ar),pt&&X.fog===!0&&St.refreshFogUniforms(Rn,pt),St.refreshMaterialUniforms(Rn,X,ct,Nt,y.state.transmissionRenderTarget[E.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let tn=_,vn=0;for(let bs of y.state.lightProbeGridArray)bs.texture!==null&&(tn.textures[vn]=bs.texture,tn.min[vn]=bs.boundingBox.min,tn.max[vn]=bs.boundingBox.max,tn.resolution[vn]=bs.resolution,vn++);for(let bs in tn)tn[bs].length=vn;Rn.probesSH.value=tn.textures,Rn.probesMin.value=tn.min,Rn.probesMax.value=tn.max,Rn.probesResolution.value=tn.resolution}ta.upload(H,J(Bt),Rn,oe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ta.upload(H,J(Bt),Rn,oe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ie.setValue(H,"center",W.center),Ie.setValue(H,"modelViewMatrix",W.modelViewMatrix),Ie.setValue(H,"normalMatrix",W.normalMatrix),Ie.setValue(H,"modelMatrix",W.matrixWorld),X.uniformsGroups!==void 0){let tn=X.uniformsGroups;for(let vn=0,bs=tn.length;vn<bs;vn++){let Gp=tn[vn];Ht.update(Gp,kn),Ht.bind(Gp,kn)}}return kn}function Yt(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function ue(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,z,K){let X=$t.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),$t.get(E.texture).__webglTexture=z,$t.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let K=$t.get(E);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,K=0){G=E,V=z,F=K;let X=null,W=!1,pt=!1;if(E){let lt=$t.get(E);if(lt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(H.FRAMEBUFFER,lt.__webglFramebuffer),Z.copy(E.viewport),ut.copy(E.scissor),xt=E.scissorTest,At.viewport(Z),At.scissor(ut),At.setScissorTest(xt),k=-1;return}else if(lt.__webglFramebuffer===void 0)oe.setupRenderTarget(E);else if(lt.__hasExternalTextures)oe.rebindTextures(E,$t.get(E.texture).__webglTexture,$t.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let fe=E.depthTexture;if(lt.__boundDepthTexture!==fe){if(fe!==null&&$t.has(fe)&&(E.width!==fe.image.width||E.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(E)}}let Mt=E.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(pt=!0);let zt=$t.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[z])?X=zt[z][K]:X=zt[z],W=!0):E.samples>0&&oe.useMultisampledRTT(E)===!1?X=$t.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?X=zt[K]:X=zt,Z.copy(E.viewport),ut.copy(E.scissor),xt=E.scissorTest}else Z.copy(Vt).multiplyScalar(ct).floor(),ut.copy(Ft).multiplyScalar(ct).floor(),xt=ee;if(K!==0&&(X=D),At.bindFramebuffer(H.FRAMEBUFFER,X)&&At.drawBuffers(E,X),At.viewport(Z),At.scissor(ut),At.setScissorTest(xt),W){let lt=$t.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,lt.__webglTexture,K)}else if(pt){let lt=z;for(let Mt=0;Mt<E.textures.length;Mt++){let zt=$t.get(E.textures[Mt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Mt,zt.__webglTexture,K,lt)}}else if(E!==null&&K!==0){let lt=$t.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,lt.__webglTexture,K)}k=-1};function ve(E){let z=$t.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=De.textureFormatReadable(E.format),z.__typeReadable=De.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,K,X,W,pt,Pt,lt=0){if(!(E&&E.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pt!==void 0&&(Mt=Mt[Pt],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){At.bindFramebuffer(H.FRAMEBUFFER,Mt);try{let zt=E.textures[lt],fe=zt.format,Te=zt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+lt);let kt=ve(zt);if(kt.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-X&&K>=0&&K<=E.height-W&&H.readPixels(z,K,X,W,mt.convert(fe),mt.convert(Te),pt)}finally{let zt=G!==null?$t.get(G).__webglFramebuffer:null;At.bindFramebuffer(H.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,z,K,X,W,pt,Pt,lt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pt!==void 0&&(Mt=Mt[Pt],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(z>=0&&z<=E.width-X&&K>=0&&K<=E.height-W){At.bindFramebuffer(H.FRAMEBUFFER,Mt);let zt=E.textures[lt],fe=zt.format,Te=zt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+lt);let kt=ve(zt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ae),H.bufferData(H.PIXEL_PACK_BUFFER,pt.byteLength,H.STREAM_READ),H.readPixels(z,K,X,W,mt.convert(fe),mt.convert(Te),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let hn=G!==null?$t.get(G).__webglFramebuffer:null;At.bindFramebuffer(H.FRAMEBUFFER,hn);let qe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await pm(H,qe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ae),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,pt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ae),H.deleteSync(qe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,K=0){let X=Math.pow(2,-K),W=Math.floor(E.image.width*X),pt=Math.floor(E.image.height*X),Pt=z!==null?z.x:0,lt=z!==null?z.y:0;oe.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,K,0,0,Pt,lt,W,pt),At.unbindTexture()},this.copyTextureToTexture=function(E,z,K=null,X=null,W=0,pt=0){let Pt,lt,Mt,zt,fe,Te,kt,Ae,hn,qe=E.isCompressedTexture?E.mipmaps[pt]:E.image;if(K!==null)Pt=K.max.x-K.min.x,lt=K.max.y-K.min.y,Mt=K.isBox3?K.max.z-K.min.z:1,zt=K.min.x,fe=K.min.y,Te=K.isBox3?K.min.z:0;else{let Ie=Math.pow(2,-W);Pt=Math.floor(qe.width*Ie),lt=Math.floor(qe.height*Ie),E.isDataArrayTexture?Mt=qe.depth:E.isData3DTexture?Mt=Math.floor(qe.depth*Ie):Mt=1,zt=0,fe=0,Te=0}X!==null?(kt=X.x,Ae=X.y,hn=X.z):(kt=0,Ae=0,hn=0);let Ge=mt.convert(z.format),zn=mt.convert(z.type),Bt;z.isData3DTexture?(oe.setTexture3D(z,0),Bt=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(oe.setTexture2DArray(z,0),Bt=H.TEXTURE_2D_ARRAY):(oe.setTexture2D(z,0),Bt=H.TEXTURE_2D),At.activeTexture(H.TEXTURE0),At.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),At.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),At.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let Jn=At.getParameter(H.UNPACK_ROW_LENGTH),Ue=At.getParameter(H.UNPACK_IMAGE_HEIGHT),Tr=At.getParameter(H.UNPACK_SKIP_PIXELS),kn=At.getParameter(H.UNPACK_SKIP_ROWS),mc=At.getParameter(H.UNPACK_SKIP_IMAGES);At.pixelStorei(H.UNPACK_ROW_LENGTH,qe.width),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,qe.height),At.pixelStorei(H.UNPACK_SKIP_PIXELS,zt),At.pixelStorei(H.UNPACK_SKIP_ROWS,fe),At.pixelStorei(H.UNPACK_SKIP_IMAGES,Te);let nr=E.isDataArrayTexture||E.isData3DTexture,Ar=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Ie=$t.get(E),Rn=$t.get(z),ki=$t.get(Ie.__renderTarget),tn=$t.get(Rn.__renderTarget);At.bindFramebuffer(H.READ_FRAMEBUFFER,ki.__webglFramebuffer),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let vn=0;vn<Mt;vn++)nr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$t.get(E).__webglTexture,W,Te+vn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$t.get(z).__webglTexture,pt,hn+vn)),H.blitFramebuffer(zt,fe,zt+Pt,fe+lt,kt,Ae,kt+Pt,Ae+lt,H.DEPTH_BUFFER_BIT,H.NEAREST);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||$t.has(E)){let Ie=$t.get(E),Rn=$t.get(z);At.bindFramebuffer(H.READ_FRAMEBUFFER,R),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let ki=0;ki<Mt;ki++)nr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.__webglTexture,W,Te+ki):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ie.__webglTexture,W),Ar?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Rn.__webglTexture,pt,hn+ki):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Rn.__webglTexture,pt),W!==0?H.blitFramebuffer(zt,fe,zt+Pt,fe+lt,kt,Ae,kt+Pt,Ae+lt,H.COLOR_BUFFER_BIT,H.NEAREST):Ar?H.copyTexSubImage3D(Bt,pt,kt,Ae,hn+ki,zt,fe,Pt,lt):H.copyTexSubImage2D(Bt,pt,kt,Ae,zt,fe,Pt,lt);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ar?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Bt,pt,kt,Ae,hn,Pt,lt,Mt,Ge,zn,qe.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Bt,pt,kt,Ae,hn,Pt,lt,Mt,Ge,qe.data):H.texSubImage3D(Bt,pt,kt,Ae,hn,Pt,lt,Mt,Ge,zn,qe):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,pt,kt,Ae,Pt,lt,Ge,zn,qe.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,pt,kt,Ae,qe.width,qe.height,Ge,qe.data):H.texSubImage2D(H.TEXTURE_2D,pt,kt,Ae,Pt,lt,Ge,zn,qe);At.pixelStorei(H.UNPACK_ROW_LENGTH,Jn),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ue),At.pixelStorei(H.UNPACK_SKIP_PIXELS,Tr),At.pixelStorei(H.UNPACK_SKIP_ROWS,kn),At.pixelStorei(H.UNPACK_SKIP_IMAGES,mc),pt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Bt),At.unbindTexture()},this.initRenderTarget=function(E){$t.get(E).__webglFramebuffer===void 0&&oe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?oe.setTextureCube(E,0):E.isData3DTexture?oe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?oe.setTexture2DArray(E,0):oe.setTexture2D(E,0),At.unbindTexture()},this.resetState=function(){V=0,F=0,G=null,At.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var ig={type:"change"},qd={type:"start"},rg={type:"end"},vu=new hr,sg=new yi,Zb=Math.cos(70*Wr.DEG2RAD),_n=new N,fi=2*Math.PI,Oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xd=1e-6,Mu=class extends vl{constructor(t,e=null){super(t,e),this.state=Oe.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ni.ROTATE,MIDDLE:Ni.DOLLY,RIGHT:Ni.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new dn,this._lastTargetPosition=new N,this._quat=new dn().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xr,this._sphericalDelta=new xr,this._scale=1,this._panOffset=new N,this._rotateStart=new Q,this._rotateEnd=new Q,this._rotateDelta=new Q,this._panStart=new Q,this._panEnd=new Q,this._panDelta=new Q,this._dollyStart=new Q,this._dollyEnd=new Q,this._dollyDelta=new Q,this._dollyDirection=new N,this._mouse=new Q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$b.bind(this),this._onPointerDown=Kb.bind(this),this._onPointerUp=Jb.bind(this),this._onContextMenu=sS.bind(this),this._onMouseWheel=tS.bind(this),this._onKeyDown=eS.bind(this),this._onTouchStart=nS.bind(this),this._onTouchMove=iS.bind(this),this._onMouseDown=jb.bind(this),this._onMouseMove=Qb.bind(this),this._interceptControlDown=rS.bind(this),this._interceptControlUp=oS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Oe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ig),this.update(),this.state=Oe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;_n.copy(e).sub(this.target),_n.applyQuaternion(this._quat),this._spherical.setFromVector3(_n),this.autoRotate&&this.state===Oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=fi:i>Math.PI&&(i-=fi),s<-Math.PI?s+=fi:s>Math.PI&&(s-=fi),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(_n.setFromSpherical(this._spherical),_n.applyQuaternion(this._quatInverse),e.copy(this.target).add(_n),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=_n.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=_n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(vu.origin.copy(this.object.position),vu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vu.direction))<Zb?this.object.lookAt(this.target):(sg.setFromNormalAndCoplanarPoint(this.object.up,this.target),vu.intersectPlane(sg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Xd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xd||this._lastTargetPosition.distanceToSquared(this.target)>Xd?(this.dispatchEvent(ig),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?fi/60*this.autoRotateSpeed*t:fi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){_n.setFromMatrixColumn(e,0),_n.multiplyScalar(-t),this._panOffset.add(_n)}_panUp(t,e){this.screenSpacePanning===!0?_n.setFromMatrixColumn(e,1):(_n.setFromMatrixColumn(e,0),_n.crossVectors(this.object.up,_n)),_n.multiplyScalar(t),this._panOffset.add(_n)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;_n.copy(s).sub(this.target);let r=_n.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/e.clientHeight),this._rotateUp(fi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/e.clientHeight),this._rotateUp(fi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Q,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Kb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $b(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Jb(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rg),this.state=Oe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function jb(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Oe.DOLLY;break;case Ni.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Oe.ROTATE}break;case Ni.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Oe.PAN}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(qd)}function Qb(n){switch(this.state){case Oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function tS(n){this.enabled===!1||this.enableZoom===!1||this.state!==Oe.NONE||(n.preventDefault(),this.dispatchEvent(qd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(rg))}function eS(n){this.enabled!==!1&&this._handleKeyDown(n)}function nS(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1){this.state=Oe.NONE;break}this._handleTouchStartRotate(n),this.state=Oe.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1){this.state=Oe.NONE;break}this._handleTouchStartPan(n),this.state=Oe.TOUCH_PAN;break;default:this.state=Oe.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Oe.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Oe.TOUCH_DOLLY_ROTATE;break;default:this.state=Oe.NONE}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(qd)}function iS(n){switch(this._trackPointer(n),this.state){case Oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Oe.NONE}}function sS(n){this.enabled!==!1&&n.preventDefault()}function rS(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function oS(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var $d={};Wp($d,{ACTS:()=>hg,BENCHES:()=>Yr,BORDER_TREES:()=>ia,BUILDINGS:()=>Hs,CAT:()=>fg,CAT_DEFS:()=>sa,CONFIG:()=>aS,EMO:()=>Eu,GREET:()=>Ul,H01:()=>Zd,LAMPS:()=>xs,MH:()=>ze,MW:()=>ce,NET:()=>Fl,NETX:()=>SS,Q:()=>wu,SPOTS:()=>Vs,SRV:()=>Ki,T:()=>Dt,TILE:()=>Be,TREES:()=>Zr,applyStructSolids:()=>bS,bubbleFor:()=>MS,catState:()=>yS,cats:()=>Kd,clamp:()=>Dn,dist:()=>qr,get:()=>ni,hashStr:()=>Ol,hod:()=>mS,inb:()=>na,lerp:()=>cS,map:()=>zl,mkRng:()=>gs,nm:()=>gS,pointAt:()=>cg,route:()=>lg,segAt:()=>ug,smooth:()=>hS,solid:()=>Bs,viewFor:()=>vS,vitals:()=>xS,worldMin:()=>lS});var aS={NAME:"A Cats World",TICKER:"",CA:"",PUMP_URL:"",MONOCLE_PUMP:""},Be=16,ce=80,ze=56,$A=ce*Be,JA=ze*Be,jA=8*Be,wu=new URLSearchParams(location.search),Yd=1;var og=!1;var Fl={w0:0,p0:0,rate:1,ok:!1},lS=()=>Fl.ok?Fl.w0+(performance.now()-Fl.p0)/1e3*Fl.rate:0;function Ol(n){let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619)>>>0;return t>>>0}function gs(n){let t=n>>>0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Zd=n=>Ol(n)/4294967296,Dn=(n,t,e)=>n<t?t:n>e?e:n,cS=(n,t,e)=>n+(t-n)*e,hS=n=>n*n*(3-2*n);var qr=(n,t,e,i)=>{let s=n-e,r=t-i;return Math.sqrt(s*s+r*r)},Dt={G:0,R:1,P:2,W:3,S:4,D:5,B:6,K:7,H:9,ST:10},zl=new Uint8Array(ce*ze),Bs=new Uint8Array(ce*ze),na=(n,t)=>n>=0&&t>=0&&n<ce&&t<ze,ni=(n,t)=>na(n,t)?zl[t*ce+n]:-1,Ti=(n,t,e)=>{na(n,t)&&(zl[t*ce+n]=e)},Zi=(n,t,e,i,s)=>{for(let r=t;r<t+i;r++)for(let o=n;o<n+e;o++)Ti(o,r,s)},Su=(n,t)=>{na(n,t)&&(Bs[t*ce+n]=1)},Hs=[{id:"house",name:"Orange's House",x:17,y:5,w:7,h:6,wall:"#fbe8c8",roof:"#e8704f",door:20,style:"house",chimney:!0},{id:"bank",name:"Monocle Trading Co.",x:52,y:4,w:9,h:7,wall:"#f1ebe0",roof:"#56658a",door:56,style:"bank"},{id:"obs",name:"Observatory",x:70,y:3,w:7,h:7,wall:"#e6e8f3",roof:"#9aa4cc",door:73,style:"obs"},{id:"wallet",name:"Town Wallet",x:35,y:15,w:10,h:6,wall:"#dfe6f2",roof:"#efb63f",door:40,style:"wallet"},{id:"gallery",name:"Fluff Gallery",x:16,y:18,w:8,h:7,wall:"#fffaf2",roof:"#66b3aa",door:20,style:"gallery"},{id:"club",name:"Club Static",x:55,y:17,w:9,h:7,wall:"#43345f",roof:"#2c2142",door:61,style:"club"},{id:"cafe",name:"Fish Caf\xE9",x:28,y:31,w:6,h:5,wall:"#fbe6d0",roof:"#d65a79",door:31,style:"cafe"},{id:"h1",name:"",x:4,y:4,w:6,h:5,wall:"#efe2f6",roof:"#8466cc",door:6,style:"house"},{id:"h2",name:"",x:27,y:4,w:6,h:6,wall:"#e2f3e6",roof:"#479a74",door:30,style:"house",chimney:!0},{id:"h3",name:"",x:4,y:30,w:6,h:5,wall:"#f7e6d6",roof:"#bd6a42",door:7,style:"house"},{id:"h4",name:"Arcade",x:70,y:30,w:7,h:5,wall:"#36436a",roof:"#e0557a",door:73,style:"arcade"},{id:"h5",name:"",x:70,y:17,w:6,h:6,wall:"#f6efd2",roof:"#5a8ccc",door:72,style:"house",chimney:!0},{id:"h6",name:"",x:4,y:45,w:6,h:5,wall:"#e8f0f7",roof:"#da9152",door:6,style:"house"},{id:"h7",name:"",x:70,y:45,w:6,h:5,wall:"#f8e8ec",roof:"#a463b3",door:73,style:"house"}],Vs={orangeDesk:{x:21,y:11,f:1,view:"side"},orangeNap:{x:18,y:11,f:1},orangeRadio:{x:15,y:11,f:-1,view:"front"},monoDesk:{x:57,y:11,f:1,view:"side"},monoBench:{x:54,y:11,f:1},easel:{x:21,y:25,f:1,view:"side"},fluffNap:{x:17,y:25,f:1},dj:{x:59,y:24,f:1,view:"front"},staticNap:{x:64,y:25,f:-1},dock:{x:24,y:46,f:1,view:"side"},calicoNap:{x:22,y:43,f:1},chessA:{x:52,y:48,f:1,view:"side"},chessB:{x:54,y:48,f:-1,view:"side"},scope:{x:73,y:11,f:1,view:"side"},siaBench:{x:71,y:11,f:1,view:"front"},wallet:{x:40,y:21,f:1,view:"back"},cafe:{x:31,y:37,f:1,view:"front"},kiosk:{x:50,y:22,f:1,view:"back"},buzzNap:{x:52,y:22,f:-1,view:"front"}};var Yr=[[35,24],[45,24],[35,32],[45,32],[47,46],[58,51],[54,11],[71,11],[33,37]];function uS(){Zi(0,0,ce,ze,Dt.G),Zi(44,44,19,10,Dt.K),Zi(4,12,72,2,Dt.R),Zi(2,27,76,2,Dt.R),Zi(4,41,72,2,Dt.R),Zi(12,4,2,49,Dt.R),Zi(66,4,2,49,Dt.R),Zi(39,28,2,25,Dt.R),Zi(46,13,2,14,Dt.R);for(let n of Hs){let t=n.y+n.h,e=[12,27,41].reduce((i,s)=>Math.abs(s-t)<Math.abs(i-t)&&s>=t?s:i,99);if(e<99)for(let i=t;i<e;i++)Ti(n.door,i,Dt.R)}for(let n=20;n<37;n++)for(let t=31;t<50;t++)qr(t,n,40,28)<7.2&&Ti(t,n,Dt.P);Ti(40,21,Dt.P),Ti(39,21,Dt.P);for(let n=40;n<56;n++)for(let t=12;t<38;t++)((t-24)/8.4)**2+((n-48.5)/5)**2<1&&Ti(t,n,Dt.S);for(let n=40;n<56;n++)for(let t=12;t<38;t++)((t-24)/7)**2+((n-48.5)/3.7)**2<1&&Ti(t,n,Dt.W);for(let n=44;n<=46;n++)Ti(24,n,Dt.D);Ti(25,46,Dt.D),Zi(56,24,7,2,Dt.ST);for(let n=44;n<=62;n++)(n<50||n>52)&&Ti(n,44,Dt.H),Ti(n,53,Dt.H);for(let n=44;n<=53;n++)(n<48||n>49)&&Ti(44,n,Dt.H),(n<47||n>49)&&Ti(62,n,Dt.H);for(let n of Hs)Zi(n.x,n.y,n.w,n.h,Dt.B);for(let n=0;n<ce*ze;n++){let t=zl[n];Bs[n]=t===Dt.B||t===Dt.W||t===Dt.H?1:0}for(let n=27;n<=29;n++)for(let t=39;t<=41;t++)Su(t,n);[[50,21],[51,21],[22,11],[58,11],[59,11],[22,25],[59,25],[56,24],[62,24],[53,48],[74,11],[14,11]].forEach(n=>Su(n[0],n[1]))}uS();var fS=(n,t)=>na(n,t)&&!Bs[t*ce+n],Zr=[],ia=[];(function(){let n=gs(777),t=(i,s,r,o)=>{for(let a=s-r;a<=s+r;a++)for(let l=i-r;l<=i+r;l++)if(o.includes(ni(l,a)))return!0;return!1},e=new Set;Object.values(Vs).forEach(i=>{for(let s=-1;s<=1;s++)for(let r=-1;r<=1;r++)e.add((i.y+s)*ce+i.x+r)});for(let i=0;i<ze;i++)for(let s=0;s<ce;s++){let r=ni(s,i);if(r!==Dt.G&&r!==Dt.K||Bs[i*ce+s]||e.has(i*ce+s))continue;let o=Math.min(s,i,ce-1-s,ze-1-i),a=o<2?.8:o<3?.4:r===Dt.K?.08:.045;o>=2&&t(s,i,1,[Dt.R,Dt.P,Dt.S,Dt.D,Dt.ST,Dt.H])&&(a=0),t(s,i,2,[Dt.B])&&(a=0);let l=n(),c=n()<(o<3?.5:.25)?1:0,h=Math.floor(n()*3),u=(n()-.5)*6,p=(n()-.5)*4;if(l<a){let d={tx:s,ty:i,x:s*Be+8+u,y:i*Be+12+p,kind:c,v:h,ph:n()*6.28,s:.85+n()*.35};(o<2?ia:Zr).push(d),Su(s,i)}}})();var xs=[];(function(){let n=(e,i)=>Object.values(Vs).some(s=>Math.abs(s.x-e)<=1&&Math.abs(s.y-i)<=1),t=(e,i)=>{ni(e,i)===Dt.G&&!Bs[i*ce+e]&&!n(e,i)&&xs.push({x:e*Be+8,y:i*Be+12})};for(let e=6;e<76;e+=7)t(e,26),t(e+3,29),t(e,11),t(e+3,40),t(e,43);for(let e=16;e<52;e+=8)t(11,e),t(14,e+4),t(65,e),t(68,e+4)})();function dS(n,t,e,i){let s=ce*ze,r=new Float64Array(s).fill(1e9),o=new Int32Array(s).fill(-1),a=new Uint8Array(s),l=[],c=(f,x)=>{l.push([f,x]);let S=l.length-1;for(;S>0;){let _=S-1>>1;if(l[_][0]<l[S][0]||l[_][0]===l[S][0]&&l[_][1]<=l[S][1])break;[l[_],l[S]]=[l[S],l[_]],S=_}},h=(f,x)=>f[0]<x[0]||f[0]===x[0]&&f[1]<x[1],u=()=>{let f=l[0],x=l.pop();if(l.length){l[0]=x;let S=0;for(;;){let _=2*S+1,b=_+1,y=S;if(_<l.length&&h(l[_],l[y])&&(y=_),b<l.length&&h(l[b],l[y])&&(y=b),y===S)break;[l[y],l[S]]=[l[S],l[y]],S=y}}return f},p=t*ce+n,d=i*ce+e;r[p]=0,c(0,p);let g=f=>{let x=zl[f];return x===Dt.R||x===Dt.P||x===Dt.D||x===Dt.ST?1:1.7};for(;l.length;){let[,f]=u();if(f===d)break;if(a[f])continue;a[f]=1;let x=f%ce,S=f/ce|0;for(let _=-1;_<=1;_++)for(let b=-1;b<=1;b++){if(!b&&!_)continue;let y=x+b,M=S+_;if(!na(y,M))continue;let w=M*ce+y;if(Bs[w]&&w!==d||b&&_&&(Bs[S*ce+y]||Bs[M*ce+x]))continue;let A=r[f]+g(w)*(b&&_?1.4142:1);if(A<r[w]-1e-9){r[w]=A,o[w]=f;let C=y-e,I=M-i;c(A+Math.sqrt(C*C+I*I),w)}}}if(o[d]<0&&d!==p)return null;let v=[],m=d;for(;m!==p&&m>=0;)v.push(m),m=o[m];return v.push(p),v.reverse(),v.map(f=>[f%ce,f/ce|0])}function pS(n,t,e,i){let s=qr(n,t,e,i),r=Math.ceil(s/3),o=-(i-t)/(s||1)*4,a=(e-n)/(s||1)*4;for(let l=0;l<=r;l++){let c=n+(e-n)*l/r,h=t+(i-t)*l/r;for(let u of[0,1,-1]){let p=Math.floor((c+o*u)/Be),d=Math.floor((h+a*u)/Be);if(!fS(p,d))return!1}}return!0}var bu=new Map;function lg(n,t,e,i){let s=n+","+t+">"+e+","+i;if(bu.has(s))return bu.get(s);let r,o=n===e&&t===i?[[n,t]]:dS(n,t,e,i);if(!o)r={pts:[[n*Be+8,t*Be+8],[e*Be+8,i*Be+8]],len:[0,0],L:0,teleport:!0};else{let a=o.map(([p,d])=>[p*Be+8,d*Be+8]),l=[a[0]],c=0;for(;c<a.length-1;){let p=a.length-1;for(;p>c+1&&!pS(a[c][0],a[c][1],a[p][0],a[p][1]);)p--;l.push(a[p]),c=p}let h=[l[0]];for(let p=1;p<l.length-1;p++){let d=l[p-1],g=l[p],v=l[p+1],m=qr(d[0],d[1],g[0],g[1]),f=qr(g[0],g[1],v[0],v[1]),x=Math.min(12,m*.45,f*.45),S=[g[0]+(d[0]-g[0])/m*x,g[1]+(d[1]-g[1])/m*x],_=[g[0]+(v[0]-g[0])/f*x,g[1]+(v[1]-g[1])/f*x];for(let b=0;b<=6;b++){let y=b/6;h.push([(1-y)*(1-y)*S[0]+2*(1-y)*y*g[0]+y*y*_[0],(1-y)*(1-y)*S[1]+2*(1-y)*y*g[1]+y*y*_[1]])}}l.length>1&&h.push(l[l.length-1]);let u=[0];for(let p=1;p<h.length;p++)u.push(u[p-1]+qr(h[p-1][0],h[p-1][1],h[p][0],h[p][1]));r={pts:h,len:u,L:u[u.length-1]}}return bu.set(s,r),r}function cg(n,t){let{pts:e,len:i}=n;if(e.length===1||n.L===0)return[e[e.length-1][0],e[e.length-1][1],0,1];let s=0,r=i.length-1;for(;r-s>1;){let h=s+r>>1;i[h]<=t?s=h:r=h}let o=i[r]-i[s]||1,a=Dn((t-i[s])/o,0,1),l=e[s],c=e[r];return[l[0]+(c[0]-l[0])*a,l[1]+(c[1]-l[1])*a,(c[0]-l[0])/o,(c[1]-l[1])/o]}var sa=[{id:"orange",name:"Orange",role:"Main character \xB7 music, naps & news",color:"#ff9f45",bio:"A cosy desk and strong opinions about naps. Enjoys life and makes the town comfier.",budgetMax:40},{id:"monocle",name:"Monocle",role:"Trader \xB7 studies, paper-trades, learns",color:"#a99bff",bio:"Keeps a study journal, tests hypotheses with paper trades on real market data, and writes lessons that change what he does next.",budgetMax:60},{id:"fluff",name:"Fluff",role:"Artist \xB7 paints the town",color:"#ff8fb3",bio:"Paints whatever the town did today and leaves art around town.",budgetMax:45},{id:"static",name:"Static",role:"DJ \xB7 plays Club Static",color:"#8f7bff",bio:"Night owl. Practices mixes by day, plays sets at night.",budgetMax:55},{id:"calico",name:"Calico",role:"Fisher & chess player",color:"#6fd27b",bio:"Early riser. Mornings on the dock, chess whenever someone says yes.",budgetMax:40},{id:"buzz",name:"Buzz",role:"Marketer \xB7 runs the Marketing Kiosk",color:"#ff5c74",bio:"Tuxedo cat in a red bow tie. Writes the town's X posts about what really happens here: honest, charming, never hype.",budgetMax:40},{id:"sia",name:"Ava",role:"Stargazer \xB7 keeps the observatory",color:"#6cb4ff",bio:"Sleeps late, maps the night sky, invites friends to look up.",budgetMax:45}],hg={terminal:{label:"Reading the Whisker Gazette",pose:"sit",anim:"type",dur:[80,170],mood:5,energy:-4,hobby:!0},trade:{label:"Placing a paper trade",pose:"sit",anim:"type",dur:[120,240],mood:4,energy:-4,hobby:!0},paint:{label:"Painting at the easel",pose:"sit",anim:"paint",dur:[100,180],mood:7,energy:-4,hobby:!0},dj:{label:"DJing at Club Static",pose:"stand",anim:"dj",dur:[0,0],mood:8,energy:-6,hobby:!0,untilBlockEnd:!0},practice:{label:"Practicing a new mix",pose:"stand",anim:"dj",dur:[60,120],mood:5,energy:-4,hobby:!0},fish:{label:"Fishing off the dock",pose:"sit",anim:"fish",dur:[90,180],mood:6,energy:-2,hobby:!0},chess:{label:"Playing chess in the park",pose:"sit",anim:"chess",dur:[0,0],mood:6,energy:-2,hobby:!0},chesswait:{label:"Waiting at the chess table",pose:"sit",anim:"idle",dur:[0,0],mood:1,energy:-1},stargaze:{label:"Stargazing through the telescope",pose:"sit",anim:"scope",dur:[0,0],mood:8,energy:-3,hobby:!0,untilBlockEnd:!0},read:{label:"Reading star charts",pose:"sit",anim:"read",dur:[60,120],mood:4,energy:-1,hobby:!0},music:{label:"Listening to lo-fi by the radio",pose:"sit",anim:"music",dur:[60,120],mood:6,energy:-1,hobby:!0},nap:{label:"Taking a nap",pose:"sleep",anim:"sleep",dur:[60,150],mood:3,energy:16},sleep:{label:"Sleeping",pose:"sleep",anim:"sleep",dur:[0,0],mood:2,energy:14},fountain:{label:"Hanging out at the fountain",pose:"sit",anim:"idle",dur:[40,90],mood:3,energy:-1},cafe:{label:"Snacking at Fish Caf\xE9",pose:"sit",anim:"eat",dur:[30,60],mood:5,energy:6},wander:{label:"Taking a stroll",pose:"stand",anim:"look",dur:[8,20],mood:2,energy:-2},wallet:{label:"Checking in at the Town Wallet",pose:"stand",anim:"idle",dur:[10,20],mood:2,energy:-1},dance:{label:"Dancing at Club Static",pose:"stand",anim:"dance",dur:[60,120],mood:7,energy:-5},study:{label:"Studying market notes",pose:"sit",anim:"read",dur:[0,0]},review:{label:"Reviewing paper trades",pose:"sit",anim:"type",dur:[0,0]},chat:{label:"Chatting",pose:"stand",anim:"talk",dur:[0,0]},build:{label:"Building",pose:"sit",anim:"build",dur:[0,0]},enjoy:{label:"Enjoying a town spot",pose:"sit",anim:"idle",dur:[0,0]},watch:{label:"Watching a friend",pose:"sit",anim:"look",dur:[0,0]},market:{label:"Writing posts at the Marketing Kiosk",pose:"stand",anim:"type",dur:[0,0]}},Ul=[["gm!","gm gm"],["nice hat","thanks!"],["fish later?","always"],["wagmi","wagmi"],["seen Ava?","up all night"],["new track?","tonight!"],["comfy day","very comfy"],["meow","meow."],["chess later?","you're on"],["love the art","come see the gallery"]],mS=n=>(n/60%24+24)%24,gS=n=>(sa.find(t=>t.id===n)||{name:"Town"}).name,Ki={cats:{},structures:[],feed:[],ai:{mode:"rules"},w:0};function ug(n,t){let e=Ki.cats[n],i={events:e?e.events:[]};if(!e||!e.segs||!e.segs.length)return{seg:{type:"act",t0:0,t1:1e9,act:"fountain",spot:{x:36+sa.findIndex(a=>a.id===n)*1.6|0,y:33,f:1,view:"front"}},plan:i};let s=e.segs,r=s[s.length-1];return s[0].type==="walk"&&t<s[0].t1&&(r=s[0]),r.type==="walk"&&!r.path&&(r.path=lg(r.from[0],r.from[1],r.to[0],r.to[1])),{seg:r,plan:i}}function xS(n){return(Ki.cats[n]||{}).needs||{energy:60,mood:60,hunger:40,social:50}}var Kd=sa.map((n,t)=>({...n,idx:t,vw:"front",flipS:1,lastStep:0,lastX:0,lastY:0})),fg={};Kd.forEach(n=>fg[n.id]=n);function _S(n,t){let e=Math.min(.25,2/Math.max(t,.01)),i=1/(1-e);return n<e?.5*i*n*n/e:n>1-e?1-.5*i*(1-n)*(1-n)/e:i*(n-e/2)}function yS(n,t){let{seg:e,plan:i}=ug(n.id,t),s=t/Yd,r=n.idx,o={seg:e,plan:i,x:0,y:0,view:"front",flip:1,pose:"stand",ph:0,anim:"idle",walking:!1};if(e.type==="walk"){let g=e.t1-e.t0,v=Dn((t-e.t0)/g,0,1),m=_S(v,g)*e.path.L,f=cg(e.path,m);o.x=f[0],o.y=f[1],o.dx=f[2],o.dy=f[3],o.pose="walk",o.walking=!0,o.ph=m*(Math.PI*2/10),o.act=e.act}else{let g=e.spot,v=hg[e.act];o.x=g.x*Be+8,o.y=g.y*Be+8+(e.act==="dj"||e.act==="practice"?4:0),o.pose=v.pose,o.anim=v.anim,o.view=v.pose==="sleep"?"side":g.view||"front",o.flip=g.f||1,o.act=e.act,e.act==="dance"&&(o.x+=Math.sin(s*.9+r)*3)}let a=3.3+r*.37,l=(s+r*1.7)%a;o.blink=o.pose==="sleep"?1:l<.13?Math.sin(l/.13*Math.PI):0,o.pose!=="sleep"&&Math.floor((s+r*1.7)/a)%4===2&&l>.2&&l<.33&&(o.blink=Math.sin((l-.2)/.13*Math.PI));let c=4.5+r*.6,h=(s+r*2.3)%c;o.earTw=h<.3?Math.sin(h/.3*Math.PI):0,o.breathe=Math.sin(s*2.1+r)*.5+.5;let u=6.1+r*.45,p=(s+r*3.9)%u;o.earTw2=p<.26?Math.sin(p/.26*Math.PI):0;let d=(s+r*4.3)%(29+r*1.3);if(o.yawn=!o.walking&&o.pose!=="sleep"&&o.anim!=="dj"&&o.anim!=="dance"&&d<1.8?Math.sin(d/1.8*Math.PI):0,o.sway=0,o.glint=0,o.prop=null,o.tail=o.walking?Math.sin(o.ph*.5)*.7:Math.sin(s*1.4+r)*.6+((s+r*3)%7<.5?Math.sin((s+r*3)%7*12)*.5:0),o.paw=0,o.pawX=0,o.pawY=0,o.nod=0,o.tilt=0,o.look=0,o.bounce=0,o.paws=null,!o.walking)switch(o.pose!=="sleep"&&(o.sway=Math.sin(s*.55+r*1.1)*.22),o.anim){case"type":{o.paw=.55+.3*Math.abs(Math.sin(s*12)),o.pawX=1.5+Math.sin(s*6)*.7,o.pawY=2,o.nod=.3+.15*Math.max(0,Math.sin(s*.8)),o.tilt=.06,o.sway=0;let g=(s+r)%5;if(n.id==="monocle"&&g<.6&&(o.glint=Math.sin(g/.6*Math.PI)),e.act==="market"){let v=(s+r*2)%14;v<3.2&&(o.view="front",o.prop="mega",o.paw=0,o.paws=[0,0,1.4,-7],o.nod=0,o.tilt=Math.sin(v*7)*.06,o.bounce=Math.abs(Math.sin(v*6))*.5)}break}case"paint":{s%9<1.6?(o.tilt=-.12,o.paw=.3):(o.paw=1,o.pawX=2+Math.sin(s*3.1)*1.3,o.pawY=Math.cos(s*6.2)*1.2-1.5,o.tilt=.05),o.prop="brush",o.sway=0;break}case"dj":{let g=s*Math.PI*2,v=(s+r)%8,m=v<4?1:.35;o.nod=Math.abs(Math.sin(g))*1.1,o.paws=[-3.4+Math.sin(s*9)*3*m,-6.2,3.4+Math.sin(s*.7)*.8,-6.2-Math.max(0,Math.sin(g))*3*(1-m*.6)],o.tilt=Math.sin(s*Math.PI)*.08,o.bounce=Math.abs(Math.sin(g))*.5,o.sway=Math.sin(s*Math.PI)*.12;break}case"fish":{let g=(s+r*1.3)%11;o.castB=g<.9?Math.sin(g/.9*Math.PI/2):g<1.25?Math.cos((g-.9)/.35*Math.PI/2):0,o.castF=g>.9&&g<1.7?Math.sin((g-.9)/.8*Math.PI):0,o.paw=.8+o.castB*.25,o.pawX=1,o.pawY=-o.castB*2,o.nod=-o.castB*.4+(g>6&&g<7.2?Math.sin((g-6)/1.2*Math.PI)*.35:0),o.look=g>3&&g<5?Math.sin((g-3)/2*Math.PI)*.3:0,o.tail*=.5;break}case"chess":{let g=Math.floor(s/6),v=s%6,m=(e.spot&&e.spot.x===Vs.chessA.x)===(g%2===0);m&&v<1.4&&(o.paw=Math.sin(v/1.4*Math.PI),o.pawX=2.5*Math.sin(v/1.4*Math.PI),o.pawY=1),o.tilt=.12+Math.sin(s*.7+r)*.05,o.nod=.25+Math.sin(s*.45)*.12,!m&&v>2&&v<3.5&&(o.look=Math.sin((v-2)/1.5*Math.PI)*.35);break}case"scope":{let g=(s+r)%9,v=g<1.2?Math.sin(g/1.2*Math.PI):0;o.tilt=-.28+Math.sin(s*.35+r)*.07,o.look=Math.max(0,Math.sin(s*.13))*.4,o.paw=.5+v*.35,o.pawX=1.2+v*1.2,o.pawY=-1-v*1.5,o.nod=-v*.3;break}case"read":{let g=(s+r)%7,v=g<.9?Math.sin(g/.9*Math.PI):0;o.paws=[1.6+v*3,-4.2-v*2,-1.6,-4.2],o.nod=.7+Math.sin(s*.6)*.1,o.tilt=Math.sin(s*.5)*.05;break}case"music":o.tilt=Math.sin(s*Math.PI)*.13,o.nod=Math.abs(Math.sin(s*Math.PI*2))*.6;break;case"eat":o.nod=Math.max(0,Math.sin(s*2.2))*1.6;break;case"look":o.look=Math.sin(s*.9+r)*1;break;case"build":{let g=(s*2.2+r)%1;o.paw=1,o.pawX=2.2,o.pawY=g<.25?-3.2+g*14:.3-(g-.25)*4.6,o.tilt=.08,o.nod=g<.25?.4:0;break}case"talk":o.nod=Math.abs(Math.sin(s*5+r))*.45,o.tilt=Math.sin(s*1.3+r)*.08,o.look=Math.sin(s*.7)*.6;break;case"dance":o.bounce=Math.abs(Math.sin(s*Math.PI*2))*2.2,o.paws=[-1.6,-8*Math.max(0,Math.sin(s*Math.PI)),1.6,-8*Math.max(0,-Math.sin(s*Math.PI))],o.tilt=Math.sin(s*Math.PI)*.15;break}if(!o.walking&&o.pose!=="sleep"&&(o.anim==="idle"||o.anim==="talk"||o.anim==="eat")){let g=(s+r*5)%17;g<2.6&&(o.look+=Math.sin(g/2.6*Math.PI*2)*.9)}return o.yawn>0&&(o.nod-=o.yawn*.6,o.tilt-=o.yawn*.05),o}function vS(n,t,e){if(t.walking){let i=Math.abs(t.dx),s=Math.abs(t.dy);n.vw==="side"?s>i*1.6&&(n.vw=t.dy>0?"front":"back"):i>s*1.1?n.vw="side":n.vw=t.dy>0?"front":"back",i>.15&&(n.flipT=t.dx>0?1:-1),t.view=n.vw}else n.vw=t.view,n.flipT=t.flip;n.flipS+=(n.flipT-n.flipS)*Math.min(1,e*9),Math.abs(n.flipT-n.flipS)<.02&&(n.flipS=n.flipT),t.view==="side"&&Math.abs(n.flipS)<.55?(t.view="front",t.flip=1):t.flip=Math.sign(n.flipS||1)*(.82+.18*Math.min(1,Math.abs(n.flipS))),n.lastView&&n.lastView!==t.view&&(n.turn=1),n.lastView=t.view,n.turn=Math.max(0,(n.turn||0)-e/.18),t.turnS=1-.22*Math.sin(Math.PI*n.turn)}var Eu={think:["\u2026","#eef0ff","#5a5a8a"],note:["\u266A","#ffffff","#7b4fe0"],heart:["\u2665","#ffe1ec","#e0457b"],star:["\u2605","#fff4c2","#c98a00"],fish:["fish!","#d9f3ff","#1f6fa8"],"!":["!","#fff","#d9465a"],coin:["$","#fff4c2","#b07a00"],up:["\u25B2","#e2ffe9","#1e9a4a"],down:["\u25BC","#ffe2e7","#c9334f"]};function MS(n,t,e,i){let s=t.plan.events,r=null;for(let a=s.length-1;a>=0;a--){let l=s[a];if(!(l.t>e)){if(l.t<e-10)break;if(l.say){r={text:l.say};break}if(l.emote&&!r){r={emote:l.emote};break}}}if(r)return r;let o=Ki.cats[n.id];if(o&&o.thinking&&!t.walking&&t.pose!=="sleep")return{emote:"think"};for(let a of Kd){if(a===n)continue;let l=i[a.id],c=qr(t.x,t.y,l.x,l.y);if(t.walking&&l.walking&&c<26){let h=n.idx<a.idx?n:a,u=h===n?a:n,p=Ul[Ol(h.id+u.id+Math.floor(e/30))%Ul.length],d=e%8<4;if(n===h===d)return{text:n===h?p[0]:p[1]}}if(!t.walking&&!l.walking&&t.act==="fountain"&&l.act==="fountain"&&c<130){let h=n.idx<a.idx?n:a,u=h===n?a:n,p=Math.floor(e/24);if(Ol(h.id+u.id+p)%3===0){let d=Ul[Ol(u.id+h.id+p)%Ul.length],g=e-p*24;if(g<5&&n===h)return{text:d[0]};if(g>=5&&g<10&&n===u)return{text:d[1]}}}}return t.act==="music"||t.act==="dj"?(e/Yd+n.idx)%6<2.2?{emote:"note"}:null:t.act==="dance"&&(e/Yd+n.idx)%7<1.6?{emote:"note"}:null}var ag="";function bS(){let n=Ki.structures.map(t=>t.id).join(",");if(n!==ag){ag=n;for(let t of Ki.structures)for(let[e,i]of[[0,0],[1,0],[0,-1],[1,-1]])Su(t.x+e,t.y+i);bu.clear();for(let t in Ki.cats)for(let e of Ki.cats[t].segs||[])delete e.path}}var SS={get synced(){return og},set synced(n){og=n}};function ra(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Je;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],p=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let p=0;p<n.length;++p){let d=n[p].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=dg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][p]);let g=dg(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function dg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new fn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,d=h.count;p<d;p++)for(let g=0;g<e;g++){let v=h.getComponent(p,g);a.setComponent(p+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var kl=new N;function Oi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;kl.copy(t),kl[i]=0,kl.normalize();let c=.5*o/(o+a),h=1-kl.angleTo(n)/l;return Math.sign(kl[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Tu=class n extends hs{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new N,m=.5/o;for(let f=0,x=0;f<u.length;f+=3,x+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/g)){case 0:v.set(1,0,0),d[x+0]=Oi(v,c,"z","y",r,i),d[x+1]=1-Oi(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[x+0]=1-Oi(v,c,"z","y",r,i),d[x+1]=1-Oi(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[x+0]=1-Oi(v,c,"x","z",r,t),d[x+1]=Oi(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[x+0]=1-Oi(v,c,"x","z",r,t),d[x+1]=1-Oi(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[x+0]=1-Oi(v,c,"x","y",r,t),d[x+1]=1-Oi(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[x+0]=Oi(v,c,"x","y",r,t),d[x+1]=1-Oi(v,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Fu={};Wp(Fu,{BODY:()=>jd,BOXES:()=>Hl,DECO:()=>ii,NAVSTAT:()=>Kr,PATHS:()=>Mr,POND:()=>Pu,RESTS:()=>Bl,SHAPES:()=>He,SIT_C:()=>Du,benchAt:()=>Iu,bodyFor:()=>qn,clearance:()=>di,depenetrate:()=>Xs,groundAt:()=>si,inWater:()=>wS,insideBox:()=>rp,occluder:()=>sp,pathAt:()=>ji,pathBlocked:()=>np,penetration:()=>Nu,planPath:()=>Ji,prefixPath:()=>PS,restPoint:()=>ip,speedCap:()=>Lu,supportAt:()=>Vl,supportSoft:()=>Gl,updateDynamic:()=>ep});var He=[],oa=[],Pu={k:"e",x:24.5,z:49,a:7*.985,b:3.7*.985,y0:-1,y1:.2,tag:"water"},Au={x0:23.9,x1:25.1,z0:43.6,z1:47.3},wg=[Pu],Eg=(n,t)=>n>Au.x0&&n<Au.x1&&t>Au.z0&&t<Au.z1;function Qd(n,t,e){let i=t-n.x,s=e-n.z,r=Math.hypot(i/n.a,s/n.b)||1e-6,o=i/(n.a*n.a*r),a=s/(n.b*n.b*r),l=Math.hypot(o,a)||1e-6;return[(r-1)/l,o/l,a/l]}function wS(n,t,e=0){return Eg(n,t)?!1:Qd(Pu,n,t)[0]<e}var Nn=(n,t,e,i,s,r,o={})=>({k:"r",x0:n,z0:t,x1:e,z1:i,y0:s,y1:r,...o}),Ws=(n,t,e,i,s,r={})=>({k:"c",x:n,z:t,r:e,y0:i,y1:s,...r}),pg=n=>(n.style==="house"?2.4:n.style==="club"||n.style==="bank"?3.2:2.8)+2,Hl=[];for(let n of Hs){let t=n.style==="bank"?n.y+n.h+.1:n.y+n.h-.2;He.push(Nn(n.x+.05,n.y+.2,n.x+n.w-.05,t,0,pg(n),{bld:n.id})),Hl.push({x0:n.x-.25,x1:n.x+n.w+.25,z0:n.y-.1,z1:n.y+n.h+.15,y1:pg(n)-.6,id:n.id})}He.push(Ws(40.5,28.5,1.74,0,1.4,{tag:"fountain"}));He.push(Ws(47.5,33.5,.72,0,1.7,{tag:"stone"}));for(let n of Zr.concat(ia)){let t=n.s*1.15,e=n.x/Be,i=n.y/Be;He.push(Ws(e,i,.2,0,1,{tag:"trunk"})),He.push(Ws(e,i,n.kind===1?.75*t:.825*t,(n.kind===1,.6*t),2.6*t,{tag:"canopy"})),Hl.push({sph:!0,x:e,z:i,y:(n.kind===1?1.4:1.35)*t,r:.8*t})}for(let n of xs)He.push(Ws(n.x/Be,n.y/Be,.11,0,2,{tag:"lamp"}));Yr.forEach(([n,t],e)=>He.push(Nn(n-.2,t+.14,n+1.2,t+.9,0,.92,{bench:n+","+t})));for(let n=0;n<ze;n++)for(let t=0;t<ce;t++)ni(t,n)===Dt.H&&He.push(Nn(t,n,t+1,n+1,0,.7,{tag:"hedge"}));{let n=Vs,t=s=>[s.x+.5,s.y+.5],[e,i]=t(n.orangeDesk);He.push(Nn(e+.5,i-.55,e+1.5,i+.15,0,.88,{tag:"desk"})),[e,i]=t(n.orangeRadio),He.push(Nn(e-1.2,i-.18,e-.6,i+.18,0,.48)),[e,i]=t(n.monoDesk),He.push(Nn(e+.5,i-.65,e+1.5,i+.65,0,.98,{tag:"desk"})),[e,i]=t(n.easel),He.push(Nn(e+.88,i-.46,e+1.1,i+.46,.55,1.32,{tag:"canvas"})),He.push(Nn(e+.9,i-.06,e+1.12,i+.06,0,1.25,{tag:"easel"})),[e,i]=t(n.dj),He.push(Nn(e-.9,i+.5,e+.9,i+.95,0,.51,{tag:"booth"})),He.push(Nn(e-1.9,i+.35,e-1.3,i+.85,0,1.4)),He.push(Nn(e+1.3,i+.35,e+1.9,i+.85,0,1.4)),[e,i]=t(n.scope),He.push(Ws(e+.9,i,.08,0,1)),He.push(Nn(e+.85,i-.13,e+1.42,i+.13,.95,1.45,{tag:"scope"})),[e,i]=t(n.kiosk),He.push(Nn(e-.92,i-1.25,e+.92,i-.55,0,1.8,{tag:"kiosk"})),[e,i]=t(n.chessA),He.push(Nn(e+.55,i-.45,e+1.45,i+.45,0,.5,{tag:"chess"}))}var ii={beds:[],wbox:[],mail:[],planters:[],crates:[],bushes:[],fence:[],tufts:[],pebbles:[],flowers:[]};{let n=gs(4711),t=[[40,33],[24,42],[48,48],[60,28],[73,12],[20,27],[31,38],[50,22],[40,22],[56,12],[20,12],[73,38],[67,20],[13,20]],e=[[44,5],[63,6],[37,9],[27,17],[49,17],[9,20],[31,22],[51,25],[74,26],[19,31],[53,33],[59,33],[43,37],[4,40],[19,40],[26,40],[54,40],[61,40],[36,48],[61,49],[48,50]],i=Object.values(Vs).map(m=>[m.x+.5,m.y+.5]).concat(t.map(([m,f])=>[m+.5,f+.5])),s=e.map(([m,f])=>({x0:m-1,z0:f-2,x1:m+3,z1:f+2})),r=He.filter(m=>m.y0<1.2),o=(m,f)=>{if(f.k==="r"){let _=Math.max(f.x0-m.x1,m.x0-f.x1,0),b=Math.max(f.z0-m.z1,m.z0-f.z1,0);return _>0||b>0?Math.hypot(_,b):-1}let x=Dn(f.x,m.x0,m.x1),S=Dn(f.z,m.z0,m.z1);return Math.hypot(x-f.x,S-f.z)-f.r},a=m=>Math.min(...i.map(([f,x])=>Math.hypot(Dn(f,m.x0,m.x1)-f,Dn(x,m.z0,m.z1)-x))),l=(m,f)=>s.some(x=>m.x1>x.x0-f&&m.x0<x.x1+f&&m.z1>x.z0-f&&m.z0<x.z1+f),c=(m,f,x)=>{for(let S=Math.floor(m.z0-f);S<=Math.floor(m.z1+f);S++)for(let _=Math.floor(m.x0-f);_<=Math.floor(m.x1+f);_++)if(!x(ni(_,S)))return!1;return!0},h=(m,f,x)=>r.every(S=>x&&x(S)||o(m,S)>=f),u=(m,f,x)=>{let S=Nn(m.x0,m.z0,m.x1,m.z1,0,f,{tag:x});He.push(S),r.push(S)},p=Yr.map(([m,f])=>({x0:m-.2,z0:f+.14,x1:m+1.2,z1:f+.9})),d=(m,f)=>a(m)>=1.6&&!l(m,.5)&&h(m,.75,x=>x.bld===f)&&p.every(x=>o(m,{k:"r",...x})>=1.2);for(let m of Hs){let f=m.y+m.h-.3,x=m.door+.5,S=m.x+.15,_=m.x+m.w-.15,b=m.w-.3,y=m.style==="house"?2.4:m.style==="club"||m.style==="bank"?3.2:2.8,M=Math.max(1,Math.floor(b/2.2)),w=[];for(let A=0;A<M;A++){let C=m.x+.9+A*(b-1.2)/Math.max(1,M-1||1);Math.abs(C-x)>=.9&&w.push(C)}if(m.style==="house"||m.style==="gallery"||m.style==="cafe")for(let A of w){let C={x0:A-.5,x1:A+.5,z0:f-.05,z1:f+.4};C.x0>S+.1&&C.x1<_-.1&&Math.abs(A-x)>1.3&&d(C,m.id)&&(u(C,.45,"bed"),ii.beds.push({x:A,z:f+.18,w:1,d:.4,c:m.roof}))}if(m.style!=="house")for(let A of w){let C={x0:A-.46,x1:A+.46,z0:f-.05,z1:f+.22},I=y*.58-.47;d(C,m.id)&&(He.push(Nn(C.x0,C.z0,C.x1,C.z1,I-.1,I+.28,{tag:"windowbox"})),ii.wbox.push({x:A,z:f,y:I,c:m.roof}))}if(m.style==="house")for(let A of[1.15,-1.15]){let C=x+A,I={x0:C-.13,x1:C+.13,z0:f+.3,z1:f+.56};if(C>S+.2&&C<_-.2&&d(I,m.id)&&!ii.beds.some(P=>Math.abs(P.x-C)<.75)){u(I,1.05,"mailbox"),ii.mail.push({x:C,z:f+.43,c:m.roof});break}}if(m.style!=="house"&&m.style!=="obs")for(let A of[-1,1]){let C=x+A*.95,I={x0:C-.24,x1:C+.24,z0:f+.06,z1:f+.54};C>S+.25&&C<_-.25&&d(I,m.id)&&(u(I,.95,"planter"),ii.planters.push({x:C,z:f+.3,s:.24}))}}let g=(m,f=1)=>c(m,f,x=>x===Dt.G)&&a(m)>=3&&!l(m,1.2)&&h(m,1.2);for(let m=0,f=0;m<2600&&f<70;m++){let x=3+n()*(ce-6),S=3+n()*(ze-6),_=.32+n()*.22,b={x0:x-_,x1:x+_,z0:S-_,z1:S+_};g(b)&&(He.push(Ws(x,S,_,0,.9,{tag:"bush"})),r.push(He[He.length-1]),ii.bushes.push({x,z:S,r:_,v:n()*3|0,ph:n()*6.28}),f++)}for(let m of Hs){if(m.style==="house"||m.style==="obs")continue;let f=0;for(let x of[1,-1])for(let S of[m.y+m.h-1.2,m.y+m.h/2,m.y+1]){if(f>=2)break;let _=x>0?m.x+m.w+.27:m.x-.27,b=1+(n()*2|0),y={x0:_-.29,x1:_+.29,z0:S-.29-(b-1)*.31,z1:S+.29+(b-1)*.31};if(d(y,m.id)&&c(y,0,M=>M===Dt.G||M===Dt.B)){u(y,b>1?.95:.6,"crate");for(let M=0;M<b;M++)ii.crates.push({x:_,z:S+(M-(b-1)/2)*.62,y:0,h:n()*.3-.15,s:.5+n()*.06});b>1&&ii.crates.push({x:_,z:S,y:.52,h:n()*.4-.2,s:.44}),f++}}}let v=(m,f,x,S)=>{let _=Math.hypot(x-m,S-f),b=Math.round(_/1);for(let y=0;y<b;y++){let M=y/b,w=(y+1)/b,A=m+(x-m)*M,C=f+(S-f)*M,I=m+(x-m)*w,P=f+(S-f)*w,D={x0:Math.min(A,I)-.06,x1:Math.max(A,I)+.06,z0:Math.min(C,P)-.06,z1:Math.max(C,P)+.06};h(D,.12)&&a(D)>1.5&&(u(D,.62,"fence"),ii.fence.push({x0:A,z0:C,x1:I,z1:P}))}};v(3.2,3.35,76.8,3.35),v(3.2,52.9,76.8,52.9),v(3.2,3.35,3.2,52.9),v(76.8,3.35,76.8,52.9);for(let m=0;m<9e3;m++){let f=2.5+n()*(ce-5),x=2.5+n()*(ze-5),S=ni(f|0,x|0);if(S!==Dt.G&&S!==Dt.K)continue;let _={x:f,z:x,r:n()*6.28,s:.7+n()*.6};if(!r.every(y=>o({x0:f,x1:f,z0:x,z1:x},y)>.12))continue;let b=n();b<.62?ii.tufts.push(_):b<.8?ii.pebbles.push(_):ii.flowers.push({..._,c:n()*5|0})}}var tp=[{x0:56,z0:24,x1:63,z1:26,y:.24},{x0:23.9,z0:43.9,x1:25.1,z1:47.3,y:.24}],Tg=Yr.map(([n,t])=>({key:n+","+t,x0:n-.15,z0:t+.25,x1:n+1.15,z1:t+.89,y:.47}));function Vl(n,t,e){let i=0;for(let s of tp)n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1&&(i=Math.max(i,s.y));return e&&n>=e.x0&&n<=e.x1&&t>=e.z0&&t<=e.z1&&(i=Math.max(i,e.y)),i}function Gl(n,t,e,i=.1){let s=0;for(let r of tp)s=Math.max(s,r.y*Math.max(0,1-Math.max(0,Ru(n,t,r))/i));return e&&(s=Math.max(s,e.y*Math.max(0,1-Math.max(0,Ru(n,t,e))/i))),s}function Iu(n,t){return Tg.find(i=>i.key===n+","+t)||null}var mg=n=>n<=0?0:n>=1?1:n*n*(3-2*n);function Ru(n,t,e){let i=Math.max(e.x0-n,0,n-e.x1),s=Math.max(e.z0-t,0,t-e.z1);return i>0||s>0?Math.hypot(i,s):-Math.min(n-e.x0,e.x1-n,t-e.z0,e.z1-t)}function si(n,t,e){let i=0;for(let s of tp){let r=Ru(n,t,s);i=Math.max(i,s.y*(1-mg((r+.12)/.4)))}if(e){let s=Ru(n,t,e);i=Math.max(i,e.y*(1-mg((s+.05)/.25)))}return i}var gg="";function ep(){let n=Ki.structures.map(t=>t.id+t.status).join(",");if(n===gg)return!1;gg=n,oa=[];for(let t of Ki.structures){let e=t.x+1,i=t.y,s=t.kind,r=.75,o=.65,a=1.2,l=0;if(t.status!=="done")r=.75,o=.75,a=1.2;else if(s==="mural")r=.92,o=.09,a=1.45;else if(s==="lamp")r=o=.1,a=2.1;else if(s==="signpost")r=.45,o=.07,l=.2,a=1.3;else if(s==="stage_lights"){oa.push(Ws(e-.8,i,.08,0,1.7),Ws(e+.8,i,.08,0,1.7));continue}else s==="garden"?(r=.72,o=.47,a=.46):s==="bench"?(r=.66,o=.25,a=.9):s==="statue"&&(r=.42,o=.42,a=1.7);oa.push(Nn(e+l-r,i-o,e+l+r,i+o,0,a,{struct:t.id}))}return Cg(),!0}var Mr=new Map,Bl=new Map,En=4,yn=ce*En,$i=ze*En,Ag=new Float32Array(yn*$i),ES=n=>n.y0<1.2;function xg(n,t,e,i,s){let r=0;i[0]=0,s[0]=-1e20,s[1]=1e20;for(let o=1;o<t;o++){let a;do{let l=i[r];if(a=(n[o]+o*o-(n[l]+l*l))/(2*o-2*l),a<=s[r])r--;else break}while(r>=0);r++,i[r]=o,s[r]=a,s[r+1]=1e20}r=0;for(let o=0;o<t;o++){for(;s[r+1]<o;)r++;let a=i[r];e[o]=(o-a)*(o-a)+n[a]}}function Cg(){let n=new Float64Array(yn*$i);n.fill(1e12);let e=l=>{if(!ES(l))return;let c=l.k==="r"?l.x0:l.x-l.r,h=l.k==="r"?l.x1:l.x+l.r,u=l.k==="r"?l.z0:l.z-l.r,p=l.k==="r"?l.z1:l.z+l.r;for(let d=Math.max(0,Math.floor(u*En));d<=Math.min($i-1,Math.floor(p*En));d++)for(let g=Math.max(0,Math.floor(c*En));g<=Math.min(yn-1,Math.floor(h*En));g++){if(l.k==="c"){let v=Dn(l.x,g/En,(g+1)/En),m=Dn(l.z,d/En,(d+1)/En);if(Math.hypot(v-l.x,m-l.z)>l.r)continue}n[d*yn+g]=0}};for(let l of He)e(l);for(let l of oa)e(l);for(let l=0;l<$i;l++)for(let c=0;c<yn;c++){let h=ni(c/En|0,l/En|0);{let u=(c+.5)/En,p=(l+.5)/En;(h===Dt.W||Qd(Pu,u,p)[0]<.5/En)&&!(u>23.9&&u<25.1&&p>43.9&&p<47.3)&&(n[l*yn+c]=0)}(c<2||l<2||c>=yn-2||l>=$i-2)&&(n[l*yn+c]=0)}let i=Math.max(yn,$i),s=new Float64Array(i),r=new Float64Array(i),o=new Int32Array(i),a=new Float64Array(i+1);for(let l=0;l<yn;l++){for(let c=0;c<$i;c++)s[c]=n[c*yn+l];xg(s,$i,r,o,a);for(let c=0;c<$i;c++)n[c*yn+l]=r[c]}for(let l=0;l<$i;l++){for(let c=0;c<yn;c++)s[c]=n[l*yn+c];xg(s,yn,r,o,a);for(let c=0;c<yn;c++)Ag[l*yn+c]=Math.sqrt(r[c])/En-.18}Mr.clear(),Bl.clear()}Cg();function di(n,t){let e=Math.floor(n*En),i=Math.floor(t*En);return e<0||i<0||e>=yn||i>=$i?-1:Ag[i*yn+e]}var vr=[];function $r(n,t){let e=di(n,t);for(let i of vr){let s=i.x1-i.x0,r=i.z1-i.z0,o=s*s+r*r||1e-6,a=Dn(((n-i.x0)*s+(t-i.z0)*r)/o,0,1),l=Math.hypot(n-i.x0-s*a,t-i.z0-r*a)-i.r;l<e&&(e=l)}return e}var _g=.44,Tn=2,Gs=ce*Tn,Rg=ze*Tn,TS=(n,t)=>{let e=ni(n|0,t|0);return e===Dt.R||e===Dt.P||e===Dt.D||e===Dt.ST?1:e===Dt.S?1.15:1.3},Jd=.44;function Cu(n,t){return n>=0&&t>=0&&n<Gs&&t<Rg&&$r((n+.5)/Tn,(t+.5)/Tn)>=Jd}function AS(n,t,e,i){let s=$r(n,t)<.12,r=Math.hypot(e-n,i-t),o=Math.max(1,Math.ceil(r/.08));for(let a=0;a<=o;a++){let l=a/o;if(!(s&&l*r<.8)&&$r(n+(e-n)*l,t+(i-t)*l)<.2)return!1}return!0}function yg(n,t){let e=Math.floor(n*Tn),i=Math.floor(t*Tn),s=null,r=1e9;for(let o=0;o<10&&!(s&&o>2+Math.ceil(r*Tn));o++)for(let a=i-o;a<=i+o;a++)for(let l=e-o;l<=e+o;l++){if(Math.max(Math.abs(l-e),Math.abs(a-i))!==o||!Cu(l,a))continue;let c=(l+.5)/Tn,h=(a+.5)/Tn,u=Math.hypot(c-n,h-t);u<r&&AS(n,t,c,h)&&(r=u,s=[l,a])}return s}function CS(n,t){let e=Gs*Rg,i=new Float32Array(e).fill(1e9),s=new Int32Array(e).fill(-1),r=new Uint8Array(e),o=[],a=(d,g)=>{o.push([d,g]);let v=o.length-1;for(;v>0;){let m=v-1>>1;if(o[m][0]<=o[v][0])break;[o[m],o[v]]=[o[v],o[m]],v=m}},l=()=>{let d=o[0],g=o.pop();if(o.length){o[0]=g;let v=0;for(;;){let m=2*v+1,f=m+1,x=v;if(m<o.length&&o[m][0]<o[x][0]&&(x=m),f<o.length&&o[f][0]<o[x][0]&&(x=f),x===v)break;[o[x],o[v]]=[o[v],o[x]],v=x}}return d},c=n[1]*Gs+n[0],h=t[1]*Gs+t[0];for(i[c]=0,a(0,c);o.length;){let[,d]=l();if(d===h)break;if(r[d])continue;r[d]=1;let g=d%Gs,v=d/Gs|0;for(let m=-1;m<=1;m++)for(let f=-1;f<=1;f++){if(!f&&!m)continue;let x=g+f,S=v+m;if(!Cu(x,S)||f&&m&&(!Cu(g+f,v)||!Cu(g,v+m)))continue;let _=(x+.5)/Tn,b=(S+.5)/Tn,y=$r(_,b),M=S*Gs+x,w=i[d]+(f&&m?1.4142:1)/Tn*TS(_,b)*(1+1.2*Math.max(0,1.1-y));w<i[M]-1e-6&&(i[M]=w,s[M]=d,a(w+Math.hypot(x-t[0],S-t[1])/Tn,M))}}if(s[h]<0&&h!==c)return null;let u=[],p=h;for(;p!==c&&p>=0;)u.push([(p%Gs+.5)/Tn,(p/Gs|0)/Tn+.5/Tn]),p=s[p];return u.push([(n[0]+.5)/Tn,(n[1]+.5)/Tn]),u.reverse()}function RS(n,t,e,i,s){let r=Math.hypot(e-n,i-t),o=Math.max(1,Math.ceil(r/.08));for(let a=0;a<=o;a++){let l=a/o;if($r(n+(e-n)*l,t+(i-t)*l)<s)return!1}return!0}var vg=(n,t)=>Tg.find(e=>n>e.x0-.25&&n<e.x1+.25&&t>e.z0-.25&&t<e.z1+.2);function Ji(n,t,e,i,s){{let u=vg(n,t);if(u&&u===vg(e,i)){let p=Math.hypot(e-n,i-t);return{pts:[[n,t],[e,i]],len:[0,p],L:p,ok:!0}}}vr=s||[];let r=n.toFixed(2)+","+t.toFixed(2)+">"+e.toFixed(2)+","+i.toFixed(2)+vr.map(u=>"|"+u.x0.toFixed(2)+u.z0.toFixed(2)).join("");if(Mr.has(r))return vr=[],Mr.get(r);let o,a=null,l=vr;for(let[u,p]of[[l,.44],[[],.44],[[],.34],[[],.27]]){vr=u,Jd=p;let d=yg(n,t),g=yg(e,i);if(a=d&&g?CS(d,g):null,a)break}if(Jd=.44,a||(vr=l,Kr.straight++,Kr.fails.length<30&&Kr.fails.push([+n.toFixed(2),+t.toFixed(2),+e.toFixed(2),+i.toFixed(2)])),!a)o=[[n,t],[e,i]];else{let u=[[n,t],...a,[e,i]],p=(v,m)=>v===0||m===u.length-1?.2:_g-.02,d=[u[0]],g=0;for(;g<u.length-1;){let v=u.length-1;for(;v>g+1&&!RS(u[g][0],u[g][1],u[v][0],u[v][1],p(g,v));)v--;d.push(u[v]),g=v}o=[d[0]];for(let v=1;v<d.length-1;v++){let m=d[v-1],f=d[v],x=d[v+1],S=Math.hypot(m[0]-f[0],m[1]-f[1]),_=Math.hypot(x[0]-f[0],x[1]-f[1]),b=Math.min(1.1,S*.45,_*.45),y=null;for(let M=0;M<4&&b>.05;M++,b*=.5){let w=[f[0]+(m[0]-f[0])/S*b,f[1]+(m[1]-f[1])/S*b],A=[f[0]+(x[0]-f[0])/_*b,f[1]+(x[1]-f[1])/_*b],C=[],I=!0;for(let P=0;P<=8;P++){let D=P/8,R=[(1-D)*(1-D)*w[0]+2*(1-D)*D*f[0]+D*D*A[0],(1-D)*(1-D)*w[1]+2*(1-D)*D*f[1]+D*D*A[1]];C.push(R),$r(R[0],R[1])<Math.min(_g-.04,$r(f[0],f[1]))&&(I=!1)}if(I){y=C;break}}y?o.push(...y):o.push(f)}o.push(d[d.length-1])}let c=[0];for(let u=1;u<o.length;u++)c.push(c[u-1]+Math.hypot(o[u][0]-o[u-1][0],o[u][1]-o[u-1][1]));let h={pts:o,len:c,L:c[c.length-1],ok:!!a};return vr=[],Mr.set(r,h),Mr.size>400&&Mr.delete(Mr.keys().next().value),h}var Kr={straight:0,fails:[]};function Lu(n,t,e=7,i=6){let{pts:s,len:r}=n,o=1e9;if(!s||s.length<3)return o;for(let a=1;a<s.length-1;a++){let l=r[a]-t;if(l<.003)continue;if(l>3)break;let c=s[a][0]-s[a-1][0],h=s[a][1]-s[a-1][1],u=s[a+1][0]-s[a][0],p=s[a+1][1]-s[a][1],d=Math.hypot(c,h),g=Math.hypot(u,p);if(d<1e-6||g<1e-6)continue;let v=Math.acos(Dn((c*u+h*p)/(d*g),-1,1));if(v<.015||r[a]<.2&&v<=2&&!n.carry)continue;let m=Math.min(d,g,.25)/v,f=v>2||a===n.stop?0:Math.min(d,g)>.15?.25/Math.sin(v/2):Math.sqrt(e*m);o=Math.min(o,Math.sqrt(f*f+2*i*Math.max(0,l)))}return o}function PS(n,t,e){let i=[[n,t],...e.pts],s=[0];for(let r=1;r<i.length;r++)s.push(s[r-1]+Math.hypot(i[r][0]-i[r-1][0],i[r][1]-i[r-1][1]));return{pts:i,len:s,L:s[s.length-1],ok:e.ok,stop:1}}function np(n,t,e,i){for(let s=t;s<=n.L;s+=.2){let[r,o]=ji(n,s);for(let a of e){let l=a.x1-a.x0,c=a.z1-a.z0,h=l*l+c*c||1e-6,u=Dn(((r-a.x0)*l+(o-a.z0)*c)/h,0,1);if(Math.hypot(r-a.x0-l*u,o-a.z0-c*u)<a.r+i)return!0}}return!1}function ji(n,t){let{pts:e,len:i}=n;if(e.length===1||n.L===0)return[e[e.length-1][0],e[e.length-1][1],0,0];let s=0,r=i.length-1;for(t=Dn(t,0,n.L);r-s>1;){let h=s+r>>1;i[h]<=t?s=h:r=h}let o=i[r]-i[s]||1,a=Dn((t-i[s])/o,0,1),l=e[s],c=e[r];return[l[0]+(c[0]-l[0])*a,l[1]+(c[1]-l[1])*a,(c[0]-l[0])/o,(c[1]-l[1])/o]}var jd=[{o:-.42,r:.1,y0:.3,y1:.85},{o:-.12,r:.25,y0:.12,y1:.65},{o:.1,r:.25,y0:.12,y1:.65},{o:.15,r:.37,y0:.45,y1:1.15}],Du=.06,Mg=[{o:-.12,r:.27,y0:0,y1:.6},{o:.15,r:.2,y0:0,y1:.35},{o:0,r:.37,y0:.4,y1:1.1},{o:-.1,r:.3,y0:0,y1:.15}],bg=[{o:-.15,r:.3,y0:0,y1:.5},{o:.12,r:.4,y0:0,y1:.85}],Sg={},qn=n=>n==="sit"?Mg:n==="sleep"?bg:n&&n[0]==="U"?Sg[n]||(Sg[n]=jd.concat(n==="Usit"?Mg:n==="Usleep"?bg:[])):jd;function Pg(n,t,e,i){if(n.k==="e"){if(Eg(t,e))return null;let[g,v,m]=Qd(n,t,e),f=i-g;return f>0?[v,m,f]:null}if(n.k==="c"){let g=t-n.x,v=e-n.z,m=Math.hypot(g,v),f=n.r+i-m;return f<=0?null:m>1e-6?[g/m,v/m,f]:[1,0,f]}let s=Dn(t,n.x0,n.x1),r=Dn(e,n.z0,n.z1),o=t-s,a=e-r,l=Math.hypot(o,a);if(l>1e-6){let g=i-l;return g>0?[o/l,a/l,g]:null}let c=t-n.x0,h=n.x1-t,u=e-n.z0,p=n.z1-e,d=Math.min(c,h,u,p);return d===c?[-1,0,c+i]:d===h?[1,0,h+i]:d===u?[0,-1,u+i]:[0,1,p+i]}var Ig=(n,t,e,i)=>n.k==="e"?Math.abs(n.x-t)<n.a+i&&Math.abs(n.z-e)<n.b+i:n.k==="c"?Math.abs(n.x-t)<n.r+i&&Math.abs(n.z-e)<n.r+i:t>n.x0-i&&t<n.x1+i&&e>n.z0-i&&e<n.z1+i;function Xs(n,t,e,i,s,r,o=4){let a=qn(i),l=Math.sin(e),c=Math.cos(e),h=0;for(let u=0;u<o;u++){let p=0,d=0,g=0;for(let v of a){let m=n+l*v.o,f=t+c*v.o,x=[He,oa,wg];for(let S of x)for(let _ of S){if(_.bench&&_.bench===r||_.y0>=v.y1+s||_.y1<=v.y0+s||!Ig(_,m,f,v.r+.05))continue;let b=Pg(_,m,f,v.r);b&&(p+=b[0]*b[2],d+=b[1]*b[2],g++)}}if(!g)break;n+=p/Math.max(1,g*.6),t+=d/Math.max(1,g*.6),h+=Math.hypot(p,d)}return[n,t,h]}function Nu(n,t,e,i,s,r){let o=qn(i),a=Math.sin(e),l=Math.cos(e),c=0,h="";for(let u of o){let p=n+a*u.o,d=t+l*u.o;for(let g of[He,oa,wg])for(let v of g){if(v.bench&&v.bench===r||v.y0>=u.y1+s||v.y1<=u.y0+s||!Ig(v,p,d,u.r))continue;let m=Pg(v,p,d,u.r);m&&m[2]>c&&(c=m[2],h=v.tag||v.bld||v.bench||v.struct||"shape")}}return[c,h]}function ip(n,t,e,i,s,r){let o=n.toFixed(2)+","+t.toFixed(2)+","+e.toFixed(2)+i+(r||"");if(!Bl.has(o)){let a=Xs(n,t,e,"U"+i,s,r,32);Bl.set(o,[a[0],a[1]])}return Bl.get(o)}function sp(n,t,e,i,s,r){let o=i-n,a=s-t,l=r-e,c=null;for(let h of Hl){if(h.sph){let d=n-h.x,g=t-h.y,v=e-h.z,m=o*o+a*a+l*l,f=2*(d*o+g*a+v*l),x=d*d+g*g+v*v-h.r*h.r,S=f*f-4*m*x;if(S<0)continue;let _=(-f-Math.sqrt(S))/(2*m);_>.02&&_<.97&&(!c||_<c.t)&&(c={t:_,o:h});continue}let u=0,p=1;for(let[d,g,v,m]of[[n,o,h.x0,h.x1],[t,a,-1,h.y1],[e,l,h.z0,h.z1]]){if(Math.abs(g)<1e-9){if(d<v||d>m){u=2;break}continue}let f=(v-d)/g,x=(m-d)/g;if(f>x&&([f,x]=[x,f]),u=Math.max(u,f),p=Math.min(p,x),u>p)break}u<=p&&u<.97&&p>.02&&(!c||u<c.t)&&(c={t:u,o:h})}return c}function rp(n,t,e,i=.4){for(let s of Hl){if(s.sph){if(Math.hypot(n-s.x,t-s.y,e-s.z)<s.r+i)return s;continue}if(n>s.x0-i&&n<s.x1+i&&e>s.z0-i&&e<s.z1+i&&t<s.y1+i)return s}return null}var We=!1,Ng=()=>globalThis.__LAMBERT?zr:Si,op=new Map;function ht(n,t={}){let e=n+JSON.stringify(t);if(!op.has(e)){let i=Ng(),s={color:n,...t};i===zr?(delete s.roughness,delete s.metalness):(s.roughness??(s.roughness=.88),s.metalness??(s.metalness=0)),op.set(e,new i(s))}return op.get(e)}var Qi=n=>{let t=Ng(),e={...n};return t===zr&&(delete e.roughness,delete e.metalness),new t(e)},cp=class{constructor(){this.m=new Map}add(t,e,i,s,r,o=0,a=1,l=1,c=1,h=0,u=0){let p=t.clone(),d=new te;if(d.compose(new N(i,s,r),new dn().setFromEuler(new Pn(h,o,u)),new N(a,l,c)),p.applyMatrix4(d),p.index){let g=p.toNonIndexed();p.dispose(),this._push(e,g)}else this._push(e,p)}_push(t,e){for(let i of Object.keys(e.attributes))["position","normal","uv"].includes(i)||e.deleteAttribute(i);e.attributes.uv||e.setAttribute("uv",new fn(new Float32Array(e.attributes.position.count*2),2)),this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e)}build(t,e){for(let[i,s]of this.m){let r=ra(s,!1),o=new Re(r,i);o.castShadow=e&&!i.userData.noCast,o.receiveShadow=e,o.matrixAutoUpdate=!1,t.add(o),s.forEach(a=>a.dispose())}}},Xl=24,An,ku,la,Fg,Bu;function IS(){Xl=We?12:20,An=new cn(.5,.5,1,Xl),ku=new nn(.5,We?10:16,We?7:10),la=new nn(.5,We?6:10,We?4:6),Fg=new nn(.5,We?20:36,We?8:14,0,Math.PI*2,0,Math.PI/2),Bu=new cn(.5,.5,1,Xl,1,!1,0,Math.PI)}var Ou=new Map,Zt=(n,t,e,i)=>{i=Math.min(i,n/2-.001,t/2-.001,e/2-.001);let s=We?i>.1?2:1:i>.1?3:i>.035?2:1,r=[n,t,e,i,s].map(o=>(+o).toFixed(3)).join();return Ou.has(r)||Ou.set(r,new Tu(n,t,e,s,i)),Ou.get(r)},Ug=(n,t)=>new In(n,t,We?6:10,We?24:48).rotateX(Math.PI/2),zu=(n,t)=>new Nr(t,n,4,We?6:10).rotateZ(Math.PI/2);function Lg(n,t,e){let i=t/2,s=new Xo,r=.16;s.moveTo(-i+r,0),s.lineTo(i-r,0),s.quadraticCurveTo(i,0,i-r*.9,r*.55),s.lineTo(r*.9,e-r*.5),s.quadraticCurveTo(0,e+.02,-r*.9,e-r*.5),s.lineTo(-i+r*.9,r*.55),s.quadraticCurveTo(-i,0,-i+r,0);let o=new fl(s,{depth:n-.16,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:We?2:4,curveSegments:We?4:8});return o.translate(0,0,-(n-.16)/2),o.rotateY(Math.PI/2),o.computeVertexNormals(),o}function Hu(n,t=We?1:2,e=7){let i=gs(n),r=[[0,.12,0,.62],[.3,-.1,.15,.4],[-.3,-.08,-.18,.39],[.04,-.06,-.36,.37],[-.1,.42,.1,.42],[.18,.28,.3,.38],[-.33,.1,.2,.34]].slice(0,e).map(([c,h,u,p])=>{let d=new Or(p,t);return d.translate(c,h,u),d}),o=ra(r,!1);r.forEach(c=>c.dispose());let a=o.attributes.position,l=new Float32Array(a.count*3);for(let c=0;c<a.count;c++){let h=a.getY(c),u=.72+.28*Wr.smoothstep(h,-.5,.75)+(i()-.5)*.02;l[c*3]=l[c*3+1]=l[c*3+2]=u}return o.setAttribute("color",new fn(l,3)),o}function LS(){let n=[],t=[[-.95,.72],[-.3,.56],[.3,.38]];n.push(new Q(.001,-.95));for(let[r,o]of t)n.push(new Q(o*.7,r)),n.push(new Q(o*.97,r+.06)),n.push(new Q(o,r+.13)),n.push(new Q(o*.55,r+.55));n.push(new Q(.14,.88)),n.push(new Q(.001,.95));let e=new Fs(n,We?8:16);e.computeVertexNormals();let i=e.attributes.position,s=new Float32Array(i.count*3);for(let r=0;r<i.count;r++){let o=.74+.26*Wr.smoothstep(i.getY(r),-.9,.9);s[r*3]=s[r*3+1]=s[r*3+2]=o}return e.setAttribute("color",new fn(s,3)),e}var Uu={[Dt.G]:"#7fc46c",[Dt.R]:"#ead6ab",[Dt.P]:"#ece3d4",[Dt.W]:"#3aa0d8",[Dt.S]:"#f1dca0",[Dt.D]:"#b98a5a",[Dt.B]:"#7fc46c",[Dt.K]:"#76bb64",[Dt.H]:"#66a456",[Dt.ST]:"#3a2e55"},Dg=n=>n===Dt.R||n===Dt.P;function DS(){let n=We?12:16,t=ce*n,e=ze*n,i=gs(42),s=new Float32Array(t*e*3),r=new Float32Array(t*e*3),o=new Float32Array(t*e),a=new yt,l=new yt(Uu[Dt.R]),c=new yt(Uu[Dt.G]);for(let M=0;M<ze;M++)for(let w=0;w<ce;w++){let A=ni(w,M);a.set(Uu[A]||Uu[Dt.G]);let C=Dg(A),I=C?c:a,P=C?a:l;for(let D=M*n;D<(M+1)*n;D++)for(let R=w*n;R<(w+1)*n;R++){let U=D*t+R;s[U*3]=I.r,s[U*3+1]=I.g,s[U*3+2]=I.b,r[U*3]=P.r,r[U*3+1]=P.g,r[U*3+2]=P.b,o[U]=C?1:0}}let h=(M,w,A)=>{let C=new Float32Array(M.length);for(let I=0;I<2;I++){for(let P=0;P<e;P++)for(let D=0;D<w;D++){let R=0;for(let U=-A;U<=A;U++)R+=M[(P*t+aa(U,t))*w+D];for(let U=0;U<t;U++)C[(P*t+U)*w+D]=R/(2*A+1),R+=M[(P*t+aa(U+A+1,t))*w+D]-M[(P*t+aa(U-A,t))*w+D]}for(let P=0;P<t;P++)for(let D=0;D<w;D++){let R=0;for(let U=-A;U<=A;U++)R+=C[(aa(U,e)*t+P)*w+D];for(let U=0;U<e;U++)M[(U*t+P)*w+D]=R/(2*A+1),R+=C[(aa(U+A+1,e)*t+P)*w+D]-C[(aa(U-A,e)*t+P)*w+D]}}},u=Math.round(n*.3);h(s,3,u),h(r,3,Math.round(n*.15)),h(o,1,u);let p=ce*2+2,d=ze*2+2,g=new Float32Array(p*d).map(()=>i()-.5),v=(M,w)=>{let A=M/n*2,C=w/n*2,I=A|0,P=C|0,D=A-I,R=C-P,U=g[P*p+I],V=g[P*p+I+1],F=g[(P+1)*p+I],G=g[(P+1)*p+I+1],k=D*D*(3-2*D),Y=R*R*(3-2*R);return U+(V-U)*k+(F-U)*Y+(U-V-F+G)*k*Y},m=document.createElement("canvas");m.width=t,m.height=e;let f=m.getContext("2d"),x=f.createImageData(t,e),S=x.data,_=new yt("#f7f0e3"),b=(M,w,A)=>{let C=Math.min(1,Math.max(0,(A-M)/(w-M)));return C*C*(3-2*C)};for(let M=0;M<t*e;M++){let w=o[M],A=b(.45,.55,w),C=M%t,I=M/t|0,P=v(C,I),D=s[M*3]+(r[M*3]-s[M*3])*A,R=s[M*3+1]+(r[M*3+1]-s[M*3+1])*A,U=s[M*3+2]+(r[M*3+2]-s[M*3+2])*A,V=1-.1*b(.18,.4,w)*(1-A)+P*(A>.5?.035:.07),F=Math.max(0,1-Math.abs(w-.53)/.075)*.9;D=(D+(_.r-D)*F)*V,R=(R+(_.g-R)*F)*V,U=(U+(_.b-U)*F)*V,S[M*4]=ap(D),S[M*4+1]=ap(R),S[M*4+2]=ap(U),S[M*4+3]=255}f.putImageData(x,0,0),f.strokeStyle="rgba(170,150,128,.28)",f.lineWidth=n/10;for(let M=2.6;M<7.2;M+=1.3)f.beginPath(),f.arc(40*n+n/2,28*n+n/2,M*n,0,7),f.stroke();for(let M=0;M<(We?2500:6e3);M++){let w=i()*ce,A=i()*ze,C=ni(w|0,A|0);Dg(C)?(f.fillStyle=i()<.5?"rgba(255,255,255,.16)":"rgba(150,120,90,.09)",f.beginPath(),f.ellipse(w*n,A*n,n*.14,n*.1,i()*3,0,7),f.fill()):(C===Dt.G||C===Dt.K)&&(f.fillStyle=i()<.5?"rgba(255,255,255,.12)":"rgba(40,90,40,.1)",f.beginPath(),f.ellipse(w*n,A*n,n*.09,n*.06,i()*3,0,7),f.fill())}let y=new Mi(m);return y.colorSpace=sn,y.anisotropy=8,y}var aa=(n,t)=>n<0?0:n>=t?t-1:n,ap=n=>(n=Math.max(0,Math.min(1,n)),Math.round(255*(n<=.0031308?12.92*n:1.055*Math.pow(n,1/2.4)-.055)));function Og(n,t){We=!!globalThis.__LOD,IS(),Ou.clear(),hp=null;let e=new bn;n.add(e);let i=new cp,s=t.shadows,r={windows:[],lamps:[],neon:[]},o=new Re(new us(ce,ze).rotateX(-Math.PI/2),Qi({map:DS(),roughness:1}));o.position.set(ce/2,0,ze/2),o.receiveShadow=s,e.add(o);let a=new Re(new us(ce*4,ze*4).rotateX(-Math.PI/2),ht("#68ab58"));a.position.set(ce/2,-.02,ze/2),a.receiveShadow=s,e.add(a);let l=new Re(new Fr(1,64).rotateX(-Math.PI/2),Qi({color:"#4cb8e8",roughness:.12,metalness:.05,transparent:!0,opacity:.93,emissive:"#0a3a66",emissiveIntensity:.25}));l.scale.set(7,1,3.7),l.position.set(24.5,.04,49),e.add(l);let c=new Re(new pl(.97,1.06,64).rotateX(-Math.PI/2),ht("#f6ecd0"));c.scale.set(7,1,3.7),c.position.set(24.5,.035,49),e.add(c);{let B=gs(5);for(let tt=0;tt<26;tt++){let at=B()*Math.PI*2,Nt=1.12+B()*.1,ct=24.5+Math.cos(at)*7*Nt,Ut=49+Math.sin(at)*3.7*Nt;if(Ut<46&&Math.abs(ct-24.5)<1.2||ni(ct|0,Ut|0)!==Dt.S)continue;let Vt=.09+B()*.08;i.add(ku,ht("#c9c2b8"),ct,Vt*.25,Ut,B()*3,Vt*2,Vt,Vt*1.6)}}for(let B=0;B<6;B++)i.add(Zt(1.2,.1,.54,.035),ht("#a8754a"),24.5,.19,44.1+.3+B*.565,0);for(let[B,tt]of[[24,44.2],[25,44.2],[24,47],[25,47]])i.add(An,ht("#7a4f2c"),B,.1,tt,0,.18,.5,.18);for(let B=0;B<ze;B++)for(let tt=0;tt<ce;tt++)ni(tt,B)===Dt.H&&(i.add(Zt(.98,.66,.98,.28),ht("#5c9d4f"),tt+.5,.33,B+.5,0),i.add(ku,ht("#6aad5a"),tt+.5,.62,B+.5,0,.7,.16,.7));i.add(Zt(7,.24,2,.08),ht("#3a2e55"),59.5,.12,25,0),i.add(An,ht("#ddd6ca"),40.5,.25,28.5,0,3.32,.5,3.32),i.add(Ug(1.63,.1),ht("#efe8dc"),40.5,.5,28.5),i.add(An,ht("#cfc6b8"),40.5,.7,28.5,0,.6,1,.6),i.add(new Fs([new Q(.05,0),new Q(.45,.02),new Q(.7,.1),new Q(.72,.18),new Q(.62,.2),new Q(.05,.12)],Xl),ht("#ddd6ca"),40.5,1.08,28.5);let h=new Re(new cn(1.55,1.55,.05,48),Qi({color:"#86d6ff",emissive:"#2a7bd6",emissiveIntensity:.35,roughness:.08}));h.position.set(40.5,.52,28.5),e.add(h);let u=new Re(new Ds(.35,1.2,24,1,!0),new ei({color:"#bfeaff",transparent:!0,opacity:.55,depthWrite:!1}));u.position.set(40.5,1.85,28.5),e.add(u);for(let B of Hs)NS(i,B,r,e);let p=Zr.concat(ia),d=Zr.length,g=gs(9),v=new cn(.1,.16,.9,We?7:12),m=LS(),f=()=>Qi({color:"#ffffff",roughness:.92,vertexColors:!0}),x=new Wn(v,ht("#8f5e3a"),p.length),S=new Wn(Hu(3),f(),d),_=new Wn(Hu(3,1,We?4:7),f(),p.length),b=new Wn(m,f(),p.length),y=[],M=0,w=0,A=0,C=new te,I=new dn,P=new Pn,D=new yt,R=(B,tt,at)=>new N(B,tt,at);p.forEach((B,tt)=>{let at=B.x/Be,Nt=B.y/Be,ct=B.s*1.15;if(C.compose(R(at,.45*ct,Nt),I.setFromEuler(P.set(0,B.ph,0)),R(ct,ct,ct)),x.setMatrixAt(tt,C),B.kind===1)C.compose(R(at,1.55*ct,Nt),I,R(ct,ct,ct)),b.setMatrixAt(A,C),y.push({i:tt,x:at,z:Nt,r:.75*ct,cm:b,ck:A}),b.setColorAt(A,D.set(["#4a9a62","#40895a","#56a56a"][B.v])),A++;else{let Ut=tt<d?S:_,Se=tt<d?M++:w++;y.push({i:tt,x:at,z:Nt,r:.8*ct,cm:Ut,ck:Se}),C.compose(R(at,1.35*ct,Nt),I.setFromEuler(P.set(0,B.ph+g()*6,0)),R(ct*1.1,ct,ct*1.1)),Ut.setMatrixAt(Se,C),Ut.setColorAt(Se,D.set(["#6cbf5e","#84c962","#62b25e"][B.v]))}}),S.count=M,_.count=w,b.count=A;for(let B of[x,S,_,b])B.castShadow=s,B.receiveShadow=s&&B!==x,e.add(B);let U=new Wn(ra([new cn(.045,.06,1.5,We?8:14).translate(0,.85,0),new cn(.1,.11,.16,We?10:18).translate(0,.08,0),new nn(.07,12,8).translate(0,.2,0)]),ht("#3b3550",{roughness:.6}),xs.length),V=new Wn(ra([Zt(.2,.06,.2,.025).clone().translate(0,1.62,0),Zt(.22,.07,.22,.03).clone().translate(0,1.94,0),new Ds(.1,.12,12).translate(0,2.03,0),new nn(.03,8,6).translate(0,2.1,0)].map(B=>B.index?B.toNonIndexed():B)),ht("#3b3550",{roughness:.6}),xs.length),F=Qi({color:"#fff2c4",emissive:"#ffcf6b",emissiveIntensity:0,roughness:.3}),G=new Wn(Zt(.16,.26,.16,.05),F,xs.length);xs.forEach((B,tt)=>{let at=B.x/Be,Nt=B.y/Be;C.makeTranslation(at,0,Nt),U.setMatrixAt(tt,C),V.setMatrixAt(tt,C),C.makeTranslation(at,1.78,Nt),G.setMatrixAt(tt,C)}),U.castShadow=V.castShadow=s,e.add(U,V,G),r.lamps.push(F);let k=up("#ffd27a"),Y=new Is({map:k,color:"#ffcf80",transparent:!0,opacity:0,depthWrite:!1,blending:Us});for(let B of xs){let tt=new cr(Y);tt.position.set(B.x/Be,1.8,B.y/Be),tt.scale.set(2.6,2.6,1),e.add(tt)}r.glow=Y;for(let[B,tt]of Yr){for(let at of[-.22,0,.22])i.add(Zt(1.4,.1,.2,.04),ht("#b07444"),B+.5,.42,tt+.565+at,0);i.add(Zt(1.4,.11,.07,.03),ht("#b07444"),B+.5,.71,tt+.2,0),i.add(Zt(1.4,.11,.07,.03),ht("#b07444"),B+.5,.835,tt+.2,0);for(let at of[-.6,.6])i.add(Zt(.08,.4,.6,.03),ht("#3b3550",{roughness:.6}),B+.5+at,.2,tt+.565,0),i.add(Zt(.07,.44,.06,.025),ht("#3b3550",{roughness:.6}),B+.5+at,.67,tt+.2,0)}FS(i,r),US(i,e,s),i.build(e,s);let Z=y.map(B=>{let tt=new te,at=new te;return x.getMatrixAt(B.i,tt),B.cm.getMatrixAt(B.ck,at),[tt,at]}),ut=new te().makeScale(0,0,0);return{group:e,night:r,water:l,jet:u,fwater:h,hideTrees:B=>{let tt=0;y.forEach((at,Nt)=>{let ct=B.some(([Ut,Se,Vt,Ft])=>Math.hypot(Math.max(Ut-at.x,0,at.x-Vt),Math.max(Se-at.z,0,at.z-Ft))<at.r);ct&&tt++,x.setMatrixAt(at.i,ct?ut:Z[Nt][0]),at.cm.setMatrixAt(at.ck,ct?ut:Z[Nt][1])});for(let at of[x,S,_,b])at.instanceMatrix.needsUpdate=!0,at.computeBoundingSphere&&at.computeBoundingSphere();return tt}}}function up(n){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),i=e.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,n),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(0,0,64,64);let s=new Mi(t);return s.colorSpace=sn,s}var lp=["#ff8fb3","#ffd34f","#ffffff","#b58cff","#ff7a5c"];function NS(n,t,e,i){let s=t.x+t.w/2,r=t.y+t.h/2,o=t.style==="house"?2.4:t.style==="club"||t.style==="bank"?3.2:2.8,a=t.w-.3,l=t.h-.6,c=t.y+t.h-.3,h=t.style==="club"||t.style==="arcade";if(n.add(Zt(a,o,l,.22),ht(t.wall,{roughness:.92}),s,o/2,r,0),n.add(Zt(a+.2,.26,l+.2,.1),ht(Wl(t.wall,-.22)),s,.13,r,0),n.add(Zt(a+.08,.12,l+.08,.05),ht(Wl(t.wall,h?.12:-.1)),s,o-.06,r,0),t.style==="obs"){let f=Math.min(a,l);n.add(Fg,ht("#bfc8ea",{roughness:.5}),s,o,r,0,f*.9,f*.8,f*.9),n.add(Ug(f*.45,.07),ht("#9aa4cc"),s,o+.02,r),n.add(Zt(.5,.5,2.2,.2),ht("#454c75"),s+.6,o+1.6,r,0,1,1,1,.5)}else if(h)n.add(Zt(a+.3,.4,l+.3,.16),ht(t.roof),s,o+.2,r,0),n.add(Zt(a-.6,.18,l-.6,.08),ht(Wl(t.roof,.15)),s,o+.47,r,0);else if(t.style==="bank"){n.add(Lg(a+.6,l+.6,1.4),ht(t.roof),s,o+.02,r);for(let f=0;f<4;f++){let x=t.x+1.3+f*(a-1.4)/3,S=t.y+t.h-.15;n.add(An,ht("#fbf7ef"),x,o/2,S,0,.42,o-.3,.42),n.add(Zt(.6,.14,.6,.05),ht("#efe8dc"),x,o-.1,S,0),n.add(Zt(.6,.14,.6,.05),ht("#efe8dc"),x,.33,S,0)}}else n.add(Lg(a+.7,l+.7,1.75),ht(t.roof),s,o+.02,r);t.chimney&&(n.add(Zt(.5,1.2,.5,.12),ht("#b0644a"),s+a*.28,o+1.4,r-l*.15,0),n.add(Zt(.62,.14,.62,.06),ht("#8f4f3a"),s+a*.28,o+2,r-l*.15,0));let u=t.door+.5;n.add(Zt(1.08,1.32,.06,.05),ht(Wl(t.wall,h?.2:-.18)),u,.68,c+.01,0),n.add(Zt(.9,1.1,.1,.05),ht("#7f4f31"),u,.6,c+.03,0),n.add(Bu,ht("#7f4f31"),u,1.15,c+.03,Math.PI/2,.6,.1,.9,0,Math.PI/2),n.add(ku,ht("#f2c14e",{metalness:.5,roughness:.35}),u+.3,.62,c+.09,0,.08,.08,.08);let p=Qi({color:"#cfe6ff",emissive:"#ffc86b",emissiveIntensity:0,roughness:.25});e.windows.push(p);let d=Math.max(1,Math.floor(a/2.2)),g=o*.58,v=ht(h?"#2a2340":"#fffaf0");for(let f=0;f<d;f++){let x=t.x+.9+f*(a-1.2)/Math.max(1,d-1||1);if(!(Math.abs(x-u)<.9)&&(n.add(Zt(.94,.84,.05,.05),v,x,g,c+.015,0),n.add(Zt(.78,.68,.06,.05),p,x,g,c+.03,0),n.add(Zt(.05,.66,.07,.02),v,x,g,c+.04,0),n.add(Zt(.76,.05,.07,.02),v,x,g,c+.04,0),n.add(Zt(1.04,.07,.12,.03),v,x,g-.45,c+.05,0),t.style==="house"))for(let S of[-1,1])n.add(Zt(.24,.78,.05,.05),ht(t.roof),x+S*.62,g,c+.02,0)}if(t.style==="club"){let f=Qi({color:"#ff4fb4",emissive:"#ff2fa0",emissiveIntensity:1.2});e.neon.push(f),n.add(zu(a*.8-.1,.075),f,s,o-.4,c+.06)}if(t.style==="arcade"){let f=Qi({color:"#3df5ff",emissive:"#3df5ff",emissiveIntensity:1});e.neon.push(f),n.add(zu(a*.75-.1,.07),f,s,o-.35,c+.06)}t.style==="wallet"&&(n.add(new cn(.5,.5,.15,40),ht("#f2b836",{metalness:.4,roughness:.4}),s,o+.9,c-.4,0,1.6,1,1.6,Math.PI/2),n.add(new In(.8,.06,10,48),ht("#e09d1f",{metalness:.4,roughness:.4}),s,o+.9,c-.4+.08));let m=(f,x,S,_,b)=>{let y=Math.max(2,Math.round((x-f)/.42)),M=(x-f)/y;for(let w=0;w<y;w++)n.add(Bu,ht(w%2?_:S),f+M*(w+.5),b,c+.34,0,.62,M,.62,0,Math.PI/2);n.add(zu(x-f-.04,.04),ht(S),(f+x)/2,b-.02,c+.62)};t.style==="cafe"&&m(t.x+.9,t.x+t.w-.9,"#d65a79","#ffffff",o-.2),t.style==="gallery"&&(m(u-.7,u+.7,"#66b3aa","#fffaf2",1.75),n.add(Zt(1.1,.8,.05,.04),ht("#ff8fb3"),s+1.5,o*.55,c+.04,0)),t.style==="wallet"&&m(u-.7,u+.7,"#efb63f","#ffffff",1.75),t.style==="bank"&&n.add(Zt(a*.55,.3,.06,.06),ht("#56658a"),s,o-.38,c+.15,0)}function FS(n,t){let e=Vs,i=l=>[l.x+.5,l.y+.5],[s,r]=i(e.orangeDesk);n.add(Zt(1,.08,.7,.03),ht("#b98352"),s+1,.4,r-.2,0);for(let[l,c]of[[.58,-.47],[1.42,-.47],[.58,.07],[1.42,.07]])n.add(An,ht("#8f5f38"),s+l,.18,r+c,0,.06,.36,.06);n.add(Zt(.6,.4,.06,.04),ht("#2a2a3a"),s+1,.65,r-.35,0),[s,r]=i(e.orangeRadio),n.add(Zt(.6,.45,.35,.1),ht("#e8704f"),s-.9,.25,r,0),n.add(An,ht("#3a2e2a"),s-.75,.27,r+.18,0,.2,.02,.2,Math.PI/2),[s,r]=i(e.monoDesk),n.add(Zt(1,.08,1.3,.03),ht("#74513f"),s+1,.42,r,0);for(let[l,c]of[[.58,-.58],[1.42,-.58],[.58,.58],[1.42,.58]])n.add(An,ht("#55392c"),s+l,.19,r+c,0,.06,.38,.06);let o=Qi({color:"#0d1b2a",emissive:"#3df5ff",emissiveIntensity:.5,roughness:.3});t.neon.push(o),n.add(Zt(.06,.45,.6,.025),o,s+1.3,.75,r-.3,0),n.add(Zt(.06,.45,.6,.025),o,s+1.3,.75,r+.35,0),[s,r]=i(e.easel),n.add(Zt(.08,1.2,.08,.03),ht("#8a5a32"),s+1,.6,r,0,1,1,1,0,.12),n.add(Zt(.05,.7,.9,.02),ht("#fbf7ef"),s+.95,.95,r,0),n.add(Zt(.02,.25,.3,.008),ht("#ff8fb3"),s+.92,1,r-.15,0),n.add(Zt(.02,.3,.35,.008),ht("#6cb4ff"),s+.92,.85,r+.15,0),[s,r]=i(e.dj),n.add(Zt(1.8,.27,.45,.06),ht("#2c2142"),s,.24+.135,r+.725,0);for(let l of[-.36,.36])n.add(An,ht("#151320"),s+l,.522,r+.725,0,.34,.025,.34),n.add(An,ht("#d8d2f0"),s+l,.537,r+.725,0,.06,.012,.06);let a=Qi({color:"#ff4fb4",emissive:"#ff2fa0",emissiveIntensity:1});t.neon.push(a),n.add(zu(1.6,.02),a,s,.42,r+.955);for(let l of[-1.6,1.6]){n.add(Zt(.6,1.4,.5,.1),ht("#1d1830"),s+l,.7,r+.6,0);for(let[c,h]of[[.45,.17],[.98,.11]])n.add(An,ht("#4a4366"),s+l,c,r+.86,0,h*2,.02,h*2,Math.PI/2)}[s,r]=i(e.scope),n.add(An,ht("#454c75"),s+.9,.5,r,0,.08,1,.08),n.add(An,ht("#9aa4cc",{roughness:.5}),s+1,1.05,r,0,.22,1,.22,0,-.9),n.add(An,ht("#454c75"),s+.9,.04,r,0,.5,.08,.5),[s,r]=i(e.kiosk),n.add(Zt(1.8,1,.7,.12),ht("#ffffff"),s,.5,r-.9,0),n.add(Zt(1.7,.08,.6,.03),ht("#ffd23f"),s,1.03,r-.9,0);for(let l=0;l<5;l++)n.add(Bu,ht(l%2?"#ffffff":"#e0303f"),s-.8+l*.4,1.72,r-.7,0,.8,.4,.8,0,Math.PI/2);for(let l of[-.85,.85])n.add(An,ht("#7a4a2e"),s+l,1.1,r-.9,0,.09,1.3,.09);n.add(Zt(1.4,.35,.08,.06),ht("#ffd23f"),s,2.05,r-.95,0),[s,r]=i(e.chessA),n.add(Zt(.9,.08,.9,.03),ht("#ece4d6"),s+1,.45,r,0),n.add(An,ht("#a86b3c"),s+1,.22,r,0,.2,.44,.2),n.add(An,ht("#a86b3c"),s+1,.03,r,0,.5,.06,.5);for(let l=0;l<4;l++)for(let c=0;c<4;c++)(l+c)%2&&n.add(Zt(.17,.012,.17,.004),ht("#5a4636"),s+1-.255+l*.17,.495,r-.255+c*.17,0)}function US(n,t,e){let i=ii,s=gs(77);for(let _ of i.beds){n.add(Zt(_.w,.22,_.d,.07),ht("#c9b79c"),_.x,.11,_.z,0),n.add(Zt(_.w-.1,.06,_.d-.1,.025),ht("#6b4a33"),_.x,.22,_.z,0);for(let b=0;b<7;b++){let y=_.x-_.w/2+.13+b*(_.w-.26)/6,M=_.z+(b%2?.07:-.06);n.add(la,ht("#5aa651"),y,.3,M,0,.2,.15,.2),n.add(la,ht(lp[(b+(_.x|0))%5]),y,.39,M,0,.1,.09,.1)}}for(let _ of i.wbox){n.add(Zt(.9,.18,.18,.05),ht(Wl(_.c,.08)),_.x,_.y,_.z+.11,0);for(let b=0;b<5;b++){let y=_.x-.34+b*.17;n.add(la,ht("#5aa651"),y,_.y+.12,_.z+.11,0,.16,.12,.14),n.add(la,ht(lp[(b*2+(_.x|0))%5]),y,_.y+.19,_.z+.13,0,.08,.07,.08)}}for(let _ of i.mail)n.add(An,ht("#7a4f2c"),_.x,.4,_.z,0,.07,.8,.07),n.add(Zt(.2,.18,.26,.07),ht(_.c),_.x,.88,_.z,0),n.add(Zt(.02,.16,.04,.01),ht("#e0303f"),_.x+.11,.98,_.z-.05,0);for(let _ of i.planters)n.add(new Fs([new Q(.001,0),new Q(.17,0),new Q(.2,.04),new Q(.23,.36),new Q(.25,.4),new Q(.22,.42)],Xl),ht("#d98a64"),_.x,0,_.z),n.add(OS(),ht("#5fae55"),_.x,.62,_.z,s()*6,.3,.27,.3);for(let _ of i.crates){let b=_.s;n.add(Zt(b,b,b,.05),ht("#c49a62"),_.x,_.y+b/2,_.z,_.h),n.add(Zt(b+.012,.06,b+.012,.02),ht("#a87a44"),_.x,_.y+b*.3,_.z,_.h),n.add(Zt(b+.012,.06,b+.012,.02),ht("#a87a44"),_.x,_.y+b*.72,_.z,_.h)}for(let _ of i.fence){let b=Math.hypot(_.x1-_.x0,_.z1-_.z0),y=Math.atan2(-(_.z1-_.z0),_.x1-_.x0),M=(_.x0+_.x1)/2,w=(_.z0+_.z1)/2;for(let A of[.22,.44])n.add(Zt(b,.06,.04,.02),ht("#fbf3e4"),M,A,w,y);for(let A of[.25,.75]){let C=_.x0+(_.x1-_.x0)*A,I=_.z0+(_.z1-_.z0)*A;n.add(Zt(.08,.5,.08,.035),ht("#fffaf0"),C,.25,I,y),n.add(la,ht("#fffaf0"),C,.52,I,0,.085,.07,.085)}}let r=new te,o=new dn,a=new Pn,l=new yt,c=(_,b,y)=>new N(_,b,y),h=new Wn(Hu(11),Qi({color:"#ffffff",roughness:.92,vertexColors:!0}),i.bushes.length);i.bushes.forEach((_,b)=>{let y=_.r/.74*.92;r.compose(c(_.x,.5*y*.95,_.z),o.setFromEuler(a.set(0,_.ph,0)),c(y,y*.95,y)),h.setMatrixAt(b,r),h.setColorAt(b,l.set(["#66b85a","#7cc35f","#5aa85a"][_.v]))}),h.castShadow=e,h.receiveShadow=e,t.add(h);let u=(_,b)=>_.slice(0,Math.min(_.length,b)),p=u(i.tufts,We?900:2e3),d=u(i.pebbles,We?300:700),g=u(i.flowers,We?350:800),v=ra([0,1,2].map(_=>{let b=new Ds(.034,.12,6,1);return b.translate(0,.06,0),b.rotateZ((_-1)*.3),b.rotateY(_*2.1),b.translate((_-1)*.03,0,0),b.toNonIndexed()})),m=new Wn(v,ht("#86cf6f",{roughness:.95}),p.length);p.forEach((_,b)=>{r.compose(c(_.x,0,_.z),o.setFromEuler(a.set(0,_.r,0)),c(_.s,_.s,_.s)),m.setMatrixAt(b,r),m.setColorAt(b,l.set("#ffffff").offsetHSL(0,0,-.06+(_.s-1)*.08))}),t.add(m);let f=new Wn(new Or(1,We?0:1),ht("#cfc8bd"),d.length);d.forEach((_,b)=>{let y=.04+_.s*.025;r.compose(c(_.x,.006,_.z),o.setFromEuler(a.set(0,_.r,0)),c(y*1.3,y*.45,y)),f.setMatrixAt(b,r),f.setColorAt(b,l.set("#d4cdc2").offsetHSL(0,0,(_.s-1)*.15))}),t.add(f);let x=new Wn(new cn(.008,.01,.14,4).translate(0,.07,0),ht("#4f9a48"),g.length),S=new Wn(new Or(.038,We?0:1),ht("#ffffff"),g.length);g.forEach((_,b)=>{r.compose(c(_.x,0,_.z),o.setFromEuler(a.set(0,_.r,0)),c(1,_.s,1)),x.setMatrixAt(b,r),r.compose(c(_.x,.14*_.s,_.z),o,c(1,.75,1)),S.setMatrixAt(b,r),S.setColorAt(b,l.set(lp[_.c]))}),t.add(x,S)}var hp=null,OS=()=>hp||(hp=Hu(21));function Wl(n,t){let e=new yt(n);return e.offsetHSL(0,0,t*.5),"#"+e.getHexString()}var $s={orange:{base:"#f6a24a",dark:"#d9772c",belly:"#fff1dc",eye:"#3a2614",pat:"tabby",acc:"none"},monocle:{base:"#3a3546",dark:"#26222e",belly:"#5d566b",eye:"#1c1520",pat:"none",acc:"monocle"},fluff:{base:"#fbf8f4",dark:"#ece3d9",belly:"#ffffff",eye:"#23324f",pat:"none",acc:"beret"},static:{base:"#a9afbb",dark:"#80868f",belly:"#e3e6eb",eye:"#1d2028",pat:"stripes",acc:"cap"},calico:{base:"#fcf6ec",dark:"#ef8f3c",third:"#3c3742",belly:"#ffffff",eye:"#2a1d14",pat:"calico",acc:"hat"},buzz:{base:"#2b2832",dark:"#1c1a22",belly:"#fbfaf7",eye:"#16241a",pat:"tuxedo",acc:"bowtie"},sia:{base:"#f3e8d2",dark:"#5e4334",belly:"#fffaf0",eye:"#1f3550",pat:"siamese",acc:"collar"}},qs=(n,t,e)=>n<t?t:n>e?e:n,be=(n,t,e)=>n+(t-n)*e,oi=n=>qs(n,0,1),ha=n=>n*n*(3-2*n),ua=n=>n*n*n*(n*(n*6-15)+10),Gt=(n,t,e)=>ua(oi((e-n)/(t-n))),ys=(n,t,e)=>{if(n<=t||n>=e)return 0;let i=(n-t)/(e-t);return 64*(i*(1-i))**3},zS=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,$=(n,t)=>{let e=globalThis.__T;return e&&e[n]!==void 0?e[n]:t},Qr=()=>!!globalThis.__LOD,rn=n=>Math.max(6,Math.round(n*(Qr()?.55:1))),Kn=(n=0,t=0,e=0)=>new N(n,t,e),ri=Kn(),zg=Kn(),c2=Kn(),Vu=new dn,ql=new dn,kg=new te,h2=new te,Bg=new Pn,kS=Kn(0,-1,0),BS={rim:{value:new yt("#fff4e6").multiplyScalar(.22)}};function Zg(n,t){return n.onBeforeCompile=e=>{e.uniforms.uRim=BS.rim,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vObj;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vObj; uniform vec3 uRim;
float h3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float vn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`).replace("#include <opaque_fragment>",`{ vec3 nV = normalize(normal); float fr = 1.0 - clamp(dot(nV, normalize(vViewPosition)), 0.0, 1.0);
        outgoingLight *= mix(0.86, 1.03, nV.y * 0.5 + 0.5);
        outgoingLight += uRim * smoothstep(0.45, 1.0, fr) * (0.55 + 0.45 * max(nV.y, 0.0));
        outgoingLight += diffuseColor.rgb * 0.05;
        ${t?"outgoingLight *= 1.0 + (vn(vObj * 55.0) - 0.5) * 0.06 + (vn(vObj * 160.0) - 0.5) * 0.035;":""} }
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>(t?"r3felt":"r3rim")+(n.isMeshPhysicalMaterial?"P":"S"),n}var fa=new Map;function Le(n,t={}){let e="p"+n+JSON.stringify(t)+Qr();if(fa.has(e))return fa.get(e);let i={color:n,roughness:t.rough??.9,metalness:0};t.vc&&(i.vertexColors=!0),t.side&&(i.side=t.side),t.emissive&&(i.emissive=t.emissive,i.emissiveIntensity=t.ei??1);let s;return Qr()?s=new Si(i):s=new Wi(Object.assign(i,{sheen:t.sheen??.9,sheenRoughness:.55,sheenColor:new yt(t.sheenC||"#ffffff").multiplyScalar(t.sheenK??.32)})),fa.set(e,Zg(s,t.felt!==!1)),s}function ai(n,t={}){let e="g"+n+JSON.stringify(t)+Qr();if(fa.has(e))return fa.get(e);let i={color:n,roughness:t.rough??.32,metalness:t.metal??0};t.emissive&&(i.emissive=t.emissive,i.emissiveIntensity=t.ei??1),t.side&&(i.side=t.side);let s=Qr()?new Si(i):new Wi(Object.assign(i,{clearcoat:t.cc??.5,clearcoatRoughness:.25}));return fa.set(e,Zg(s,!1)),s}var li=[.22,.19,.27],gp=.34,_s=[[-.12,-.08,-.14],[.12,-.08,-.14],[-.112,-.08,.13],[.112,-.08,.13]],Ys=.056,Ai=gp+_s[0][1]-Ys,jr=_s.map(n=>[n[0],n[2]]),HS=[0,.13,.1],Wu=[0,.18,.03],qt=[.32,.28,.29],Hg=[0,0,-.235],Xu=.085,Ks=4,Zn=(n,t)=>(n.userData={k:t},n),Yl=null;function VS(){let t=$("eyt",.84),e=.48,i=$("ert",.115),s=[],r=44;for(let a=0;a<=r;a++){let l=a/r,c=.5-.5*Math.cos(Math.PI*l),h=be(-.38,t+i,c),u;if(h<=0)u=e*Math.sqrt(Math.max(0,1-(h/.38)**2));else if(h>=t)u=Math.sqrt(Math.max(0,i*i-(h-t)**2));else{let p=h/t;u=i+(e-i)*Math.pow(1-p,$("epw",.78))*(1+.1*Math.sin(Math.PI*p))}s.push(new Q(Math.max(1e-4,u),h))}s[0].set(1e-4,-.38),s[s.length-1].set(1e-4,t+i);let o=new Fs(s,rn(52));return o.computeVertexNormals(),o.userData={k:"cone",prof:s.map(a=>[a.x,a.y]),top:t+i},o}function GS(n,t){let e=Jl().ear.userData.top,i=new yt(n),s=new yt(t),r=new yt,o=Jl().ear.clone();o.userData={k:"cone"};let a=Jl().ear.userData.prof,l=c=>{for(let h=1;h<a.length;h++)if(a[h][1]>=c){let u=a[h-1],p=a[h],d=(c-u[1])/Math.max(1e-6,p[1]-u[1]);return be(u[0],p[0],d)}return 0};return ca(o,(c,h)=>{let u=Math.max(1e-4,l(c.y)),p=Math.abs(c.x)/u,d=c.z/u,g=c.y/e,v=Gt(.25,.55,d)*(1-Gt(.5,.72,p))*Gt(.02,.14,c.y)*(1-Gt(.72,.86,g));h.copy(i).lerp(s,v*.92)})}function Jl(){return Yl&&Yl.lod===Qr()||(Yl={lod:Qr(),sph:Zn(new nn(.5,rn(28),rn(20)),"sph"),sphS:Zn(new nn(.5,rn(14),rn(10)),"sph"),cyl:Zn(new cn(.5,.5,1,rn(20)),"cyl"),thin:Zn(new cn(.5,.5,1,8),"cyl"),torus:Zn(new In(.5,.08,12,32),"torus"),rbox:Zn(new Nr(.5,1e-4,6,rn(14)),"sph"),ear:VS(),whisk:new cn(.0032,.0018,1,4).rotateZ(Math.PI/2).translate(.5,0,0),nose:Zn((()=>{let n=new nn(.5,14,10),t=n.attributes.position;for(let e=0;e<t.count;e++)t.setX(e,t.getX(e)*be(.3,1.25,oi(t.getY(e)+.5)));return n.computeVertexNormals(),n})(),"sph")}),Yl}function ca(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3),s=new yt,r=Kn();for(let o=0;o<e.count;o++)r.fromBufferAttribute(e,o),t(r,s),i[o*3]=s.r,i[o*3+1]=s.g,i[o*3+2]=s.b;return n.setAttribute("color",new fn(i,3)),n}function WS(n,t,e){let i=[],s=rn(22),r=-t[1],o=Ai+n,a=rn(34),l=(m,f,x)=>{let S=oi(.5+.5*(m-f)/x);return be(f,m,S)+x*S*(1-S)};for(let m=0;m<=a;m++){let f=m/a,x=be(r,o,.5-.5*Math.cos(Math.PI*f)),S=t[0]*Math.sqrt(Math.max(0,1-(x/t[1])**2)),_=x>Ai?n*Math.sqrt(Math.max(0,1-((x-Ai)/n)**2)):n,b=x<0?0:_,y=x>Ai?_:l(S,b,.022);(x<=r+1e-6||x>=o-1e-6)&&(y=1e-4),i.push([x,y])}let c=[],h=[],u=[],p=[],d=[],g=new yt;for(let[m,f]of i){let x=1-Gt(0,.07,m),S=be(1,t[2]/t[0],x),_=.022*x,b=1-Gt(.03,Ai-.02,m);for(let y=0;y<s;y++){let M=2*Math.PI*y/s,w=Math.cos(M)*f,A=Math.sin(M)*f*S+_;c.push(w,m,A),e(m,g),h.push(g.r,g.g,g.b),u.push(0,1,0,0),p.push(1-b,b,0,0)}}for(let m=0;m<i.length-1;m++)for(let f=0;f<s;f++){let x=m*s+f,S=m*s+(f+1)%s,_=x+s,b=S+s;d.push(x,S,_,S,b,_)}let v=new Je;v.setAttribute("position",new le(c,3)),v.setAttribute("color",new le(h,3)),v.setAttribute("skinIndex",new lr(u,4)),v.setAttribute("skinWeight",new le(p,4)),v.setIndex(d),v.computeVertexNormals();{let m=v.attributes.position,f=v.attributes.normal,x=Math.floor(i.length/2)*s;if(m.getX(x)*f.getX(x)+m.getZ(x)*f.getZ(x)<0){for(let S=0;S<d.length;S+=3){let _=d[S+1];d[S+1]=d[S+2],d[S+2]=_}v.setIndex(d),v.computeVertexNormals()}}return v.userData={k:"leg"},v}function XS(n,t,e){let i=rn(18),s=[];for(let f=0;f<n.length-1;f++)for(let x=0;x<4;x++){let S=x/4,_=n[f],b=n[f+1];s.push([be(_[0],b[0],S),be(_[1],b[1],ha(S))])}s.push(n[n.length-1]);let r=s[s.length-1][0],o=s[s.length-2][1];for(let f=1;f<=5;f++){let x=f/5*Math.PI/2;s.push([r-Math.sin(x)*o,Math.max(1e-4,Math.cos(x)*o)])}let a=s[0][0],l=s[0][1];for(let f=1;f<=4;f++){let x=f/4*Math.PI/2;s.unshift([a+Math.sin(x)*l,Math.max(1e-4,Math.cos(x)*l)])}let c=[],h=[],u=[],p=[],d=[],g=new yt,v=f=>{let x=-f/Xu;if(x<=0)return[0,0,1,0];let S=Math.min(Ks-1,Math.floor(x));if(S>=Ks-1)return[Ks-1,Ks-1,1,0];let _=ha(x-S);return[S,S+1,1-_,_]};for(let[f,x]of s){let S=v(f);for(let _=0;_<i;_++){let b=2*Math.PI*_/i;c.push(Math.cos(b)*x,Math.sin(b)*x,f),e(f,Math.sin(b),g),h.push(g.r,g.g,g.b),u.push(S[0],S[1],0,0),p.push(S[2],S[3],0,0)}}for(let f=0;f<s.length-1;f++)for(let x=0;x<i;x++){let S=f*i+x,_=f*i+(x+1)%i,b=S+i,y=_+i;d.push(S,b,_,_,b,y)}let m=new Je;m.setAttribute("position",new le(c,3)),m.setAttribute("color",new le(h,3)),m.setAttribute("skinIndex",new lr(u,4)),m.setAttribute("skinWeight",new le(p,4)),m.setIndex(d),m.computeVertexNormals();{let f=m.attributes.position,x=m.attributes.normal,S=Math.floor(s.length/2)*i+2;if(f.getX(S)*x.getX(S)+f.getY(S)*x.getY(S)<0){for(let _=0;_<d.length;_+=3){let b=d[_+1];d[_+1]=d[_+2],d[_+2]=b}m.setIndex(d),m.computeVertexNormals()}}return m.userData={k:"tail"},m}function qS(n){return{base:new yt(n.base),dark:new yt(n.dark),belly:new yt(n.belly),third:new yt(n.third||n.dark),toast:new yt(n.base).lerp(new yt(n.dark),.25)}}var fp=(n,t)=>(e,i)=>{let s=e.clone().normalize();i.copy(t.base);let r=Gt(-.2,-.75,s.y);switch(n.pat){case"tabby":{let o=Math.sin(s.z*8.5+Math.sin(s.x*3)*.5-.6),a=Gt(-.15,.45,s.y);i.lerp(t.dark,Gt(.25,.65,o)*a*.85),i.lerp(t.belly,Math.max(r,Gt(.55,.9,s.z)*Gt(.2,-.3,s.y)));break}case"stripes":{let o=Math.sin(s.z*11+s.y*1.5),a=Gt(-.2,.35,s.y);i.lerp(t.dark,Gt(.35,.7,o)*a*.8),i.lerp(t.belly,r*.9);break}case"tuxedo":{let o=Gt(.35,.65,s.z)*Gt(.45,.05,s.y);i.lerp(t.belly,Math.max(r,o));break}case"siamese":{i.lerp(t.toast,Gt(.1,.9,s.y)*.5),i.lerp(t.dark,Gt(-.55,-.95,s.z)*.45),i.lerp(t.belly,r*.6);break}case"calico":{let o=Gt(-.45,.1,s.y),a=(l,c,h,u,p)=>Gt(u,p,Math.hypot(s.x-l,s.y-c,s.z-h));i.lerp(t.dark,Math.max(a(.55,.62,-.45,.78,.42),a(-.7,.35,-.55,.55,.28))*o),i.lerp(t.third,a(-.45,.75,.25,.62,.32)*o),i.lerp(t.belly,r);break}default:i.lerp(t.belly,r*.6)}},YS=(n,t)=>(e,i)=>{let s=e.clone().normalize(),r=Math.abs(s.x);i.copy(t.base);let o=Gt(.62,.86,s.z)*Gt(.12,-.3,s.y);switch(n.pat){case"tabby":case"stripes":{if(s.y>.35&&s.z>.15&&r<.42){let a=Math.cos(s.x*17);i.lerp(t.dark,Gt(.55,.85,a)*Gt(.35,.6,s.y)*Gt(.15,.4,s.z)*.85)}r>.7&&s.y>-.2&&s.y<.25&&s.z>0&&i.lerp(t.dark,Gt(.4,.8,Math.sin(s.y*14+.5))*Gt(.7,.85,r)*.7),i.lerp(t.belly,o*.9);break}case"tuxedo":{let a=Gt(.55,.75,s.z)*Gt(.02,-.1,s.y-(.35-1.6*r));i.lerp(t.belly,Math.max(a,o));break}case"siamese":{let a=Math.hypot(s.x*1.05,(s.y+.18)*1.1,s.z-1);i.lerp(t.dark,Gt(.95,.5,a)*.9);break}case"calico":{let a=(l,c,h,u,p)=>Gt(u,p,Math.hypot(s.x-l,s.y-c,s.z-h));i.lerp(t.dark,a(.6,.62,.25,.85,.45)*(1-o)),i.lerp(t.third,a(-.62,.7,0,.72,.38)*(1-o)),i.lerp(t.belly,o);break}case"none":n.base!==n.belly&&i.lerp(t.belly,o*.35);break;default:i.lerp(t.belly,o*.7)}},Zl=(n,t,e)=>(i,s)=>{let r=1-Gt(.03,.08,i),o=t.base,a=t.base;n.pat==="tuxedo"?a=t.belly:n.pat==="siamese"?(o=t.dark,a=t.dark):n.pat==="tabby"||n.pat==="stripes"?a=t.belly.clone().lerp(t.base,.35):n.pat==="calico"&&(o=t.base,a=t.belly),s.copy(o).lerp(a,r),n.pat==="siamese"&&s.copy(t.toast).lerp(t.dark,Gt(Ai*.9,Ai*.4,i))},ZS=(n,t)=>(e,i,s)=>{let r=-e;s.copy(t.base),n.pat==="tabby"||n.pat==="stripes"?(s.lerp(t.dark,Gt(.2,.7,Math.sin(r*34))*.85),r>.3&&s.copy(t.dark)):n.pat==="siamese"?s.lerp(t.dark,Gt(.02,.15,r)):n.pat==="calico"?(s.lerp(t.dark,Gt(.1,.2,r)),s.lerp(t.third,Gt(.24,.3,r))):n.pat},ye="",Kt=(n,t,e,i=0,s=0,r=0,o=1,a=1,l=1,c=0,h=0,u=0)=>{let p=new Re(t,e);return p.position.set(i,s,r),p.scale.set(o,a,l),p.rotation.set(c,h,u),p.castShadow=!0,p.userData.tag=ye,n.add(p),p},Ye=(n,t=0,e=0,i=0)=>{let s=new bn;return s.position.set(t,e,i),n.add(s),s};function jl(n,t,e,i,s){let r=Kn(...t),o=Kn(...e),a=o.clone().sub(r),l=Kt(n,Jl().thin,s);return l.position.copy(r).add(o).multiplyScalar(.5),l.scale.set(2*i,a.length(),2*i),l.quaternion.setFromUnitVectors(Kn(0,1,0),a.normalize()),l.castShadow=!1,l}var Yn=[.138,-.005],KS={monocle:"#d9cfe2",buzz:"#e9e2d6",sia:"#f1e4cc"};function da(n){let t=Jl(),e=$s[n]||$s.orange,i=qS(e),s=e.pat,r=new bn;r.userData.id=n;let o=Ye(r),a=Ye(o,0,gp,0),l={id:n,root:r,lift:o,B:a,legs:[],sp:{},first:!0,S:e,r3:1};ye="torso";let c=ca(new nn(.5,rn(52),rn(36)),fp(e,i));c.userData={k:"sph"},l.bodyM=Kt(a,c,Le("#ffffff",{vc:1}),0,0,0,li[0]*2,li[1]*2,li[2]*2),l.neck=Ye(a,...HS);let h=Ye(l.neck,...Wu);l.head=h,ye="head";let u=ca(new nn(.5,rn(60),rn(42)),YS(e,i));u.userData={k:"sph"},l.headM=Kt(h,u,Le("#ffffff",{vc:1}),0,0,0,qt[0]*2,qt[1]*2,qt[2]*2),ye="cheek";let p=s==="siamese"?i.toast.clone().lerp(i.dark,.5).getStyle():e.base;ye="eye",l.eyes=[];for(let P of[-1,1]){let D=P*Yn[0],R=Yn[1],U=qt[2]*Math.sqrt(Math.max(0,1-(D/qt[0])**2-(R/qt[1])**2))-.03,V=Ye(h,D,R,U);V.rotation.set(-.02,P*.4,0),e.acc==="cap"&&(V.scale.setScalar($("sesc",.6)),V.visible=!1);let F=Kt(V,t.sph,ai("#fbfbf7",{rough:.3}),0,0,0,.225,.25,.1),G=Ye(V,0,0,.036),k=Kt(G,t.sph,ai(e.eye,{rough:.25}),0,-.006,0,.15,.17,.04),Y=Kt(G,t.sph,ai("#08070a",{rough:.2}),0,-.006,.006,.09,.105,.036);Kt(G,t.sphS,ai("#ffffff",{emissive:"#ffffff",ei:.9}),-.02,.024,.022,.032,.036,.012),Kt(G,t.sphS,ai("#ffffff",{emissive:"#ffffff",ei:.6}),.018,-.024,.021,.014,.014,.008);for(let tt of[F,k,Y])tt.castShadow=!1;let Z=Ye(h,D,R-.012*(e.acc==="cap"?$("sesc",.6):1),U+.047*(e.acc==="cap"?$("sesc",.6):1));Z.rotation.set(-.02,P*.4,0),e.acc==="cap"&&(Z.userData.sc=$("sesc",.6)),ye="lid";let ut=Le(KS[n]||"#2a1d22",{felt:!1}),xt=Math.PI*.62,B=Kt(Z,new In(.062,.0075,8,28,xt),ut,0,.034,0,1,1,1,0,0,-Math.PI/2-xt/2);B.castShadow=!1;for(let tt of[-1,1]){let at=-Math.PI/2+tt*xt/2;Kt(Z,t.sph,ut,Math.cos(at)*.062,.034+Math.sin(at)*.062,0,.015,.015,.015).castShadow=!1}Z.visible=!1,Z.scale.setScalar(.001),ye="eye",l.eyes.push({eg:V,pg:G,sx:P,lg:Z})}let d=["monocle","buzz"].includes(n)?"#d07a90":s==="siamese"?"#6a4646":"#f08aa2";ye="nose",Kt(h,t.nose,ai(d,{rough:.45}),0,-.07,qt[2]-.006,.07,.045,.04,.25,0,0);let g=Le(s==="tuxedo"||n==="monocle"||s==="siamese"?"#1b1520":"#6a3e46",{felt:!1});ye="mouth",l.mouth=Ye(h,0,-.095,qt[2]-.02);for(let P of[-1,1])jl(l.mouth,[0,.004,.006],[P*.015,-.011,.003],.0038,g),jl(l.mouth,[P*.015,-.011,.003],[P*.03,-.002,-.002],.0038,g),Kt(l.mouth,t.sph,g,P*.015,-.011,.003,.0076,.0076,.0076).castShadow=!1;l.mouthIn=Kt(h,t.sph,Le("#5a1f2e",{felt:!1}),0,-.125,qt[2]-.045,1e-4,1e-4,1e-4),ye="whisker",l.whisk=[];let v=Le(s==="tuxedo"||n==="monocle"?"#f4efe8":s==="none"&&n==="fluff"?"#b9aca0":"#fffaf2",{felt:!1});for(let P of[-1,1]){let D=Ye(h,P*.16,-.085,.215);for(let R of[-1,0,1]){let U=Kt(D,t.whisk,v,0,R*.016,0,.2,1,1);U.rotation.set(0,P>0?-.3:Math.PI+.3,R*.13),U.castShadow=!1}l.whisk.push(D)}ye="ear",l.ears=[];let m=e.acc==="monocle"?"monocle":e.acc==="beret"?"beret":e.acc==="hat"?"hat":e.acc==="cap"?"cap":"plain",f={plain:{dir:[.66,.76,-.12],sink:-.06},beret:{dir:[$("ebx",.9),$("eby",.42),-.06],sink:-.055},hat:{dir:[$("ehx",.86),$("ehy",.5),.02],sink:-.055},cap:{dir:[$("ecx",.86),$("ecy",.5),0],sink:-.058},monocle:{dir:[$("emx",.95),$("emy",.36),.06],sink:-.055}}[m],x=P=>s==="siamese"?e.dark:s==="calico"?P<0?e.third:e.dark:e.base,S=s==="siamese"?"#b98a86":["monocle","buzz"].includes(n)?"#b98395":"#f6b3c2",_=(P,D,R,U)=>{let V=Math.sqrt((P/qt[0])**2+(D/qt[1])**2+(R/qt[2])**2)||1,F=new N(P/V,D/V,R/V),G=new N(F.x/qt[0]**2,F.y/qt[1]**2,F.z/qt[2]**2).normalize();return[F.addScaledVector(G,U),G]};for(let P of[-1,1]){let[D,R]=_(P*f.dir[0],f.dir[1],f.dir[2],f.sink),U=new N(0,0,1).addScaledVector(R,-R.z);U.lengthSq()<1e-8&&U.set(0,0,1),U.normalize();let V=R.clone().cross(U).normalize();U.crossVectors(V,R).normalize();let F=Ye(h);F.position.copy(D),F.quaternion.setFromRotationMatrix(new te().makeBasis(V,R,U));let G=m==="plain"?.08:m==="beret"?$("ebe",.2):m==="cap"?$("ece",.1):$("ehe",.12);F.rotateZ(-P*G);let k=Ye(F);k.userData.rz=0,Kt(k,GS(x(P),S),Le("#ffffff",{vc:!0}),0,0,0,.34,.3,.22),l.ears.push(k)}l.acc=[],QS(e,h,l,t),ye="leg",r.updateMatrixWorld(!0);for(let P=0;P<4;P++){let D=P>=2,R=D?.084:.09,U=D?[.092,Ys,.108]:[.097,Ys,.114],V=new ur,F=new ur;r.add(V),r.add(F),V.position.set(_s[P][0],Ai+Ys,_s[P][2]),F.position.set(_s[P][0],Ys,_s[P][2]),r.updateMatrixWorld(!0);let G=WS(R,U,Zl(e,i,D)),k=new Bo(G,Le("#ffffff",{vc:1}));k.castShadow=!0,k.frustumCulled=!1,k.userData.tag="leg",k.position.set(_s[P][0],Ys,_s[P][2]),r.add(k),k.updateMatrixWorld(!0),k.bind(new Vo([V,F]),k.matrixWorld);let Y=Ye(F);l.legs.push({i:P,fore:D,hipB:V,footB:F,mesh:k,paw:F,pawG:Y,rl:R,pw:U,knee:F,sx:Math.sign(_s[P][0])})}ye="lie",l.lie=Ye(a),l.lieP=[];{let P=fp(e,i),D=()=>new nn(.5,rn(30),rn(22)),R=(F,G)=>(k,Y)=>P(Kn((F[0]+k.x*G[0])/(li[0]*2),(F[1]+k.y*G[1])/(li[1]*2),(F[2]+k.z*G[2])/(li[2]*2)),Y),U=F=>{let G=new yt;Zl(e,i,F)(0,G);let k=new yt;return Zl(e,i,F)(.12,k),Y=>(Z,ut)=>ut.copy(k).lerp(G,Gt(.1,-.35,(Y.y<0,Z.y*2))*0+Gt(.15,-.3,Z.y*2))},V=(F,G,k,Y,Z)=>{let ut=Kt(l.lie,ca(D(),Z),Le("#ffffff",{vc:1}),k[0],k[1],k[2],Y[0],Y[1],Y[2]);ut.userData.role=F,ut.userData.sx=G,ut.userData.c0=k.slice(),ut.userData.s0=Y.slice(),ut.castShadow=!0,ut.scale.setScalar(.001),l.lieP.push(ut)};for(let F of[-1,1]){let G=[F*$("lhx",.13),$("lhy",-.07),$("lhz",-.11)],k=[$("lhw",.19),$("lhh",.21),$("lhd",.29)];V("haunch",F,G,k,R(G,k));{let Y=[F*$("lpx",.126),$("lpy",-.137),$("lpz",-.035)],Z=[$("lpw",.1),$("lph",.074),$("lpd",.15)];V("hpaw",F,Y,Z,R(Y,Z))}V("mitt",F,[F*$("lmx",.072),$("lmy",-.14),$("lmz",.2)],[$("lmw",.13),.092,$("lmd",.17)],e.pat==="stripes"?((Y,Z)=>Z.copy(i.base).lerp(i.belly,.18)):U(!0)(1))}}ye="sit",l.sitP=[];{let P=fp(e,i),D=()=>new nn(.5,rn(30),rn(22)),R=(F,G)=>(k,Y)=>P(Kn((F[0]+k.x*G[0])/(li[0]*2),(F[1]+k.y*G[1])/(li[1]*2),(F[2]+k.z*G[2])/(li[2]*2)),Y),U=new yt,V=new yt;Zl(e,i,!1)(0,U),Zl(e,i,!1)(.12,V);for(let F of[-1,1]){let G=[F*$("shx",.128),$("shy",-.04),$("shz",-.1)],k=[$("shw",.17),$("shh",.25),$("shd",.3)],Y=Kt(a,ca(D(),R(G,k)),Le("#ffffff",{vc:1}),G[0],G[1],G[2],k[0],k[1],k[2]);Y.userData={role:"shaunch",sx:F,s0:k.slice(),tag:"sit"},Y.scale.setScalar(.001),l.sitP.push(Y);let Z=[$("sfw",.088),$("sfh",.07),$("sfd",.17)],ut=Kt(o,ca(D(),(xt,B)=>B.copy(V).lerp(U,Gt(-.1,.35,xt.z*2)*.7)),Le("#ffffff",{vc:1}),F*$("sfx",.112),0,$("sfz",.075),Z[0],Z[1],Z[2]);ut.userData={role:"sfoot",sx:F,s0:Z.slice(),tag:"sit"},ut.scale.setScalar(.001),l.sitP.push(ut)}}ye="tail";let b=[];{let P=a;for(let D=0;D<Ks;D++){let R=new ur;D===0?R.position.set(...Hg):R.position.set(0,0,-Xu),P.add(R),b.push(R),P=R}}r.updateMatrixWorld(!0);let M=XS([[.04,.064],[-.06,.074],[-.16,.072],[-.25,.064],[-.3,.058]],null,ZS(e,i)),w=new Bo(M,Le("#ffffff",{vc:1}));w.castShadow=!0,w.frustumCulled=!1,w.userData.tag="tail",w.position.set(...Hg),a.add(w),w.updateMatrixWorld(!0),w.bind(new Vo(b),w.matrixWorld),l.tail=w,l.TB=b,ye="prop",l.props={};let A=l.legs[3].pawG,C=l.legs[2].pawG;l.props.brush=Ye(A,0,.03,.06),l.props.brush.rotation.x=1.2,Kt(l.props.brush,t.cyl,Le("#8a5a32"),0,.12,0,.032,.3,.032),l.brushTip=Kt(l.props.brush,t.sph,Le("#ff8fb3"),0,.29,0,.06,.09,.06),l.props.mega=Ye(A,0,.03,.08),Kt(l.props.mega,new Ds(.12,.3,20,1,!0).rotateX(Math.PI/2),ai("#e0303f",{side:Fi}),0,0,.14),Kt(l.props.mega,t.torus,ai("#f4efe8"),0,0,.29,.24,.24,.24),l.props.rod=Ye(C,0,.02,.02),Kt(l.props.rod,t.cyl,Le("#6b4a2e"),0,.58,0,.022,1.16,.022),Kt(l.props.rod,t.sph,Le("#5a3d26"),0,1.16,0,.028,.028,.028),l.props.hammer=Ye(A,0,.03,.05),l.props.hammer.rotation.x=1.3,Kt(l.props.hammer,t.cyl,Le("#8a5a32"),0,.11,0,.032,.24,.032),Kt(l.props.hammer,t.rbox,ai("#5a5f6a",{rough:.5}),0,.25,0,.15,.075,.075,0,0,Math.PI/2),ye="";for(let P in l.props)l.props[P].visible=!1,l.props[P].scale.setScalar(.001);l.blob=new Re($S(),JS()),l.blob.rotation.x=-Math.PI/2,l.blob.position.y=.006,l.blob.renderOrder=1,l.blob.userData.tag="blob",r.add(l.blob),r.scale.setScalar(1.15),r.traverse(P=>{P.isMesh&&(P.userData.catId=n)});let I=[...n].reduce((P,D)=>P*31+D.charCodeAt(0)>>>0,7);return Object.assign(l,{side:I%2?1:-1,ph:I%628/100,seed:I,heading:0,headV:0,gp:0,walkW:0,ft:null,m:{from:"stand",to:"stand",u:1},idle:null,nextIdle:4+I%70/10,time:0,pose:"stand"})}var Vg=null,dp=null,$S=()=>Vg||(Vg=new us(1,1)),JS=()=>{if(dp)return dp;let n=null;if(typeof document<"u"){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),i=e.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(20,14,30,0.5)"),i.addColorStop(.6,"rgba(20,14,30,0.2)"),i.addColorStop(1,"rgba(20,14,30,0)"),e.fillStyle=i,e.fillRect(0,0,64,64),n=new Mi(t)}return dp=new ei({map:n,color:n?"#ffffff":"#000000",transparent:!0,opacity:n?.85:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})},Gg=null,jS=()=>Gg||(Gg={band:Zn(new In(.5,.05,14,40,Math.PI),"torus"),ring:Zn(new In(.5,.09,12,32),"torus"),ringS:Zn(new In(.5,.055,12,40),"torus"),scarf:Zn(new In(.5,.2,16,44),"torus"),bucket:Zn(new cn(.38,.46,1,32),"cyl"),brim:Zn(new In(.5,.06,10,40),"torus"),disc:Zn(new cn(.5,.5,1,36),"cyl"),dome:Zn(new nn(.5,32,16,0,Math.PI*2,0,Math.PI/2),"dome"),bow:Zn(new nn(.5,16,12),"sph")});function QS(n,t,e,i){let s=n.acc,r=jS(),o=qt[1],a=qt[0];if(s==="phones"){let l=$("htr",.03),c=$("hsnk",.88),h=$("hcy",.02),u=$("hcz",-.04),p=$("hbz",-.08),d=(x,S,_,b)=>{let y=Math.sqrt((x/qt[0])**2+(S/qt[1])**2+(_/qt[2])**2)||1,M=new N(x/y,S/y,_/y),w=new N(M.x/qt[0]**2,M.y/qt[1]**2,M.z/qt[2]**2).normalize();return M.addScaledVector(w,b)},g=[];for(let x=0;x<=16;x++){let S=x/16,_=-.52+1.04*S,b=Math.cos(_),y=Math.sin(_);g.push(d(y,b,p,l*c))}let v=ai("#16a094",{rough:.4}),m=Le("#2fe0d0",{emissive:"#0d6d66",ei:.5,felt:!1}),f=Le("#0e7a72",{felt:!1});ye="acc.band",e.acc.push(Kt(t,new dr(new Ns(g,!1,"centripetal"),rn(48),l,rn(14),!1),v,0,0,0,1,1,1));for(let x of[-1,1]){let S=g[x<0?0:g.length-1],_=[S,d(x*.72,.22,-.05,l*c),d(x,h,u,l*c),d(x,h-.05,u,l*c)];e.acc.push(Kt(t,new dr(new Ns(_,!1,"centripetal"),rn(28),l,rn(12),!1),v,0,0,0,1,1,1)),Kt(t,i.sph,v,S.x,S.y,S.z,l*2.05,l*2.05,l*2.05);let b=d(x,h,u,0),y=new N(b.x/qt[0]**2,b.y/qt[1]**2,b.z/qt[2]**2).normalize(),M=new N(0,1,0).cross(y);M.lengthSq()<1e-6&&M.set(0,0,1),M.normalize();let w=y.clone().cross(M).normalize(),A=Ye(t);A.position.copy(b),A.quaternion.setFromRotationMatrix(new te().makeBasis(y,w,M)),ye="acc.cup",e.acc.push(Kt(A,i.sph,v,.036,0,0,.088,.2,.18)),Kt(A,i.sph,f,.01,0,0,.042,.15,.135),Kt(A,i.sph,m,.062,0,0,.028,.11,.11)}}if(s==="monocle"){let l=Le("#17141b",{sheen:.6,sheenK:.2});ye="acc.crown",e.acc.push(Kt(t,r.disc,l,0,o+.08,-.03,.3,.28,.3)),ye="acc.brim";let c=$("hby",.272);e.acc.push(Kt(t,r.disc,l,0,c,-.03,.42,.026,.42)),Kt(t,r.brim,l,0,c,-.03,.42,.42,.5,Math.PI/2,0,0),ye="acc.hatband",Kt(t,r.disc,Le("#d8343f"),0,c+.04,-.03,.31,.045,.31),ye="acc.monocle";let h=Yn[0],u=qt[2]*Math.sqrt(1-(h/qt[0])**2-(Yn[1]/qt[1])**2)+.02;{let p=[],d=new N(h,Yn[1],qt[2]*Math.sqrt(1-(h/qt[0])**2-(Yn[1]/qt[1])**2)),g=new N(d.x/qt[0]**2,d.y/qt[1]**2,d.z/qt[2]**2).normalize(),v=new N(0,1,0).cross(g).normalize(),m=g.clone().cross(v);for(let f=0;f<48;f++){let x=2*Math.PI*f/48,S=d.clone().addScaledVector(v,Math.cos(x)*.128).addScaledVector(m,Math.sin(x)*.138),_=1/Math.sqrt((S.x/qt[0])**2+(S.y/qt[1])**2+(S.z/qt[2])**2);S.multiplyScalar(_);let b=new N(S.x/qt[0]**2,S.y/qt[1]**2,S.z/qt[2]**2).normalize();p.push(S.addScaledVector(b,.022))}e.monocle=Kt(t,new dr(new Ns(p,!0),96,.0115,10,!0),ai("#f2c14e",{metal:.6,rough:.3,emissive:"#5a4310",ei:.3}),0,0,0,1,1,1)}ye="acc.chain",jl(t,[h+.035,Yn[1]-.135,.262],[h+.06,-.205,.16],.0045,ai("#f2c14e",{metal:.6}))}if(s==="beret"){ye="acc.beret";let l=Le("#d8344f");e.acc.push(Kt(t,i.sph,l,.04,o-.01,-.03,.4,.16,.38,0,0,-.16)),Kt(t,i.sph,l,.06,o+.08,-.03,.05,.05,.05)}if(s==="cap"){let l=Le("#7b5cf0"),c=$("cpb",.135),h=y=>Math.sqrt(Math.max(0,1-(y/qt[1])**2)),u=[(qt[0]*h(c)+$("cpm",.006))*$("cpx",.92),qt[2]*h(c)+$("cpm",.006)];ye="acc.capdome",e.acc.push(Kt(t,r.dome,l,0,c,-.01,u[0]*2,$("cph",.42),u[1]*2,$("cpt",-.1),0,0)),ye="acc.capband",e.acc.push(Kt(t,r.brim,Le("#6a4ee0"),0,c+.006,-.01,u[0]*2,u[1]*2,.4,Math.PI/2+$("cpt",-.1),0,0));let p=qt[2]*h(c+.02);ye="acc.visor",Kt(t,i.sph,Le("#5a3fd0"),0,c+.03,p+.06,.34,.03,.2,$("cvt",.2),0,0),ye="acc.capbtn",Kt(t,i.sph,l,0,c+$("cph",.42)*.5-.012,-.01-.02,.05,.03,.05);let d=t.children.length;ye="acc.shades";let g=ai("#121018",{rough:$("shr",.42),cc:.15}),v=Yn[1]+.03,m=(y,M)=>qt[2]*Math.sqrt(Math.max(0,1-(y/qt[0])**2-(M/qt[1])**2)),f=$("shw",.2),x=$("shh",.185),S=y=>m(y*Yn[0],Yn[1])+$("shz",.024);e.shades=[];for(let y of[-1,1])e.shades.push(Kt(t,i.rbox,g,y*Yn[0],Yn[1],S(y),f,x,.024,-.02,y*.42,0));let _=Yn[0]-f*.46;ye="acc.bridge",jl(t,[-_,v,S(1)+.012],[_,v,S(1)+.012],.008,g),ye="acc.arm";for(let y of[-1,1]){let M=[],w=Yn[0]+f*.44;for(let A=0;A<=4;A++){let C=w+(qt[0]*.985-w)*Math.sin(A/4*Math.PI/2),I=Math.max(-.05,m(C,v)*(1-A/4*.2)-.05*A/4),P=Math.hypot(C/qt[0]**2,I/qt[2]**2)||1;M.push([y*(C+.011*C/qt[0]**2/P),v,I+.011*I/qt[2]**2/P])}for(let A=0;A<4;A++)jl(t,M[A],M[A+1],.007,g)}let b=e.shadeG=Ye(t,0,Yn[1],0);for(let y of t.children.slice(d))y!==b&&(y.position.sub(b.position),b.add(y))}if(s==="hat"){let l=Le("#4e8f4a"),c=o+.02,h=.145;ye="acc.crown",e.acc.push(Kt(t,r.bucket,l,0,c,-.02,.42,h,.42)),Kt(t,i.sph,l,0,c+h*.48,-.02,.32,.055,.32);let u=c-h*.5+.022;ye="acc.brim",e.acc.push(Kt(t,r.disc,l,0,u,-.02,.44,.022,.44)),Kt(t,r.brim,l,0,u,-.02,.44,.44,.58,Math.PI/2,0,0),ye="acc.hatband",Kt(t,r.bucket,Le("#f2cf4a"),0,u+.018,-.02,.4,.032,.4)}if(s==="scarf"){let l=e.collar=Ye(e.B,0,.075,.035);l.rotation.x=-.18;let c=Le("#3f7fe0");ye="acc.scarf",e.acc.push(Kt(l,r.scarf,c,0,0,0,.42,.5,.3,Math.PI/2,0,0)),e.knot=Ye(l,-.1,-.01,.2),ye="acc.scarftail",e.flaps=[0,1].map(h=>{let u=Ye(e.knot,h*.035,0,0);return e.acc.push(Kt(u,i.rbox,c,0,-.065-h*.01,0,.065,.13+h*.03,.03)),u}),Kt(e.knot,i.sph,Le("#356cc4"),.015,0,0,.075,.065,.055)}if(s==="collar"){let l=$("clr",.017),c=$("cly",-.205),h=$("clt",.03),u=[],p=e.collar=Ye(t,0,0,0),d=Le($("clc","#3f7fe0"),{sheen:.5});ye="acc.collar";for(let S=0;S<96;S++){let _=2*Math.PI*S/96,b=Math.sin(_),y=Math.cos(_),M=c-h*y,w=Math.max(0,1-(M/qt[1])**2),A=Math.sqrt(w/((b/qt[0])**2+(y/qt[2])**2)),C=new N(A*b,M,A*y),I=new N(C.x/qt[0]**2,C.y/qt[1]**2,C.z/qt[2]**2).normalize();u.push(C.addScaledVector(I,l*$("clo",1.02)))}let g=new dr(new Ns(u,!0),192,l,12,!0);e.acc.push(Kt(p,g,d,0,0,0,1,1,1));let v=u[0];ye="acc.bell";let m=Ye(p,v.x,v.y-l*.9,v.z+l*.35);e.bell=m;let f=Ye(m,0,-.026,.008),x=ai("#f2c14e",{metal:.6,rough:.3,emissive:"#5a4310",ei:.25});Kt(f,i.sph,x,0,0,0,.05,.048,.05),Kt(f,i.sph,ai("#3a2a10"),0,-.011,.02,.022,.007,.01),Kt(f,r.ringS,x,0,.025,0,.024,.024,.024)}if(s==="bowtie"){let l=e.collar=Ye(e.B,0,$("bwy",-.08),$("bwz",.245));l.rotation.x=.12;let c=Le("#e0303f");ye="acc.bow";for(let h of[-1,1])e.acc.push(Kt(l,r.bow,c,h*.058,0,0,.115,.09,.05,0,0,h*.25));e.acc.push(Kt(l,i.sph,Le("#b01f2c"),0,0,.014,.048,.048,.042))}ye=""}function _e(n,t,e,i,s){Number.isFinite(e)||(e=0),(!Number.isFinite(s)||s<0)&&(s=0),s=s>.1?.1:s;let r=n.sp[t];if(!r||n.first)return n.sp[t]={x:e,v:0},e;let o=r.x-e,a=Math.exp(-i*s),l=(r.v+i*o)*s;return r.x=e+(o+l)*a,r.v=(r.v-i*l)*a,(!Number.isFinite(r.x)||!Number.isFinite(r.v))&&(r.x=e,r.v=0),r.x}var Zs=n=>{let t=n.rs=(n.rs??n.seed)+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296},tw={fountain:1,music:1,chesswait:1},ew={stand:["sit","loaf"],sit:["stand","loaf"],loaf:["stand","sit","curl","side"],curl:["loaf"],side:["loaf"]};function nw(n,t){if(n===t)return[n];let e={[n]:null},i=[n];for(;i.length;){let r=i.shift();for(let o of ew[r])o in e||(e[o]=r,i.push(o))}let s=[];for(let r=t;r;r=e[r])s.unshift(r);return s}var Wg={"stand>sit":.7,"sit>stand":.55,"stand>loaf":.8,"loaf>stand":.65,"sit>loaf":.7,"loaf>sit":.65,"loaf>curl":.9,"curl>loaf":.75,"loaf>side":1,"side>loaf":.85};function Kg(n,t,e){Bg.set(n,t,e,"YXZ"),kg.makeRotationFromEuler(Bg);let i=kg.elements;return Math.hypot(i[1]*li[0],i[5]*li[1],i[9]*li[2])}var iw=["g","sink","by","bx","bz","bp","byw","br","hp","hy","hr","hly","hlz","whk","tu","tc","ts","twag","ear","lid","jaw","foot","tl","tr0"],sw=()=>({g:0,sink:0,by:gp,bx:0,bz:0,bp:0,byw:0,br:0,hp:0,hy:0,hr:0,hly:0,hlz:0,whk:1,paws:jr.map(([n,t])=>[n,0,t]),pr:[0,0,0,0],tu:.7,tc:.14,ts:0,twag:1,ear:0,lid:0,jaw:0,foot:1,tl:1,tr0:0});function pp(n,t,e){let i=sw(),s=e||t.side,r=e?-e*$("hsb",1):s;if(n==="sit"?(Object.assign(i,{g:1,sink:.002,bp:$("sbp",-.52),bz:-.05,tu:$("stu",-.35),tc:.1,ts:.6*s,twag:.15,foot:.95}),i.paws=[[-.17,0,0],[.17,0,0],[-.092,0,.205],[.092,0,.205]]):n==="loaf"?(Object.assign(i,{g:1,sink:.003,bp:.02,hp:.08,tu:-.55,tc:.06,ts:.68*s,twag:.1}),i.paws=[[-.19,0,-.13],[.19,0,-.13],[-.098,0,.27],[.098,0,.27]]):n==="curl"?(Object.assign(i,{g:1,sink:.004,bp:.03,byw:$("cyw",.28)*r,br:$("cbr",.12)*r,hp:$("chp",.14),hy:$("chy",-.95)*r,hr:$("chr",.27)*r,hly:$("chly",-.04),hlz:$("chlz",.1),tu:$("ctu",-.55),tc:$("ctc",.09),ts:$("cts",2.15)*r,tl:$("ctl",1.8),tr0:$("ctr0",.95)*r,twag:.04,ear:$("cear",-.1),lid:1,foot:1.05,whk:.78}),i.paws=[[-.17,0,-.12],[.17,0,-.12],[-.085,0,.24],[.085,0,.24]]):n==="side"&&(Object.assign(i,{g:1,sink:.004,bp:0,br:$("sbr",.05)*s,hp:$("shp",.2),hy:$("shy",-.14)*r,hr:$("shr",.15)*r,hly:$("shly",-.03),hlz:$("shlz",.12),tu:$("stu2",-.5),tc:$("stc",.02),ts:$("sts",.45)*s,tl:$("stl",1.25),twag:.04,ear:$("sear",-.12),lid:1,foot:1.05,whk:.78}),i.paws=[[-.17,0,-.13],[.17,0,-.13],[-.08,0,.29],[.08,0,.29]]),e&&n==="sit"&&t.benchOut&&(i.ts=$("bts",1.25)*s,i.tc=$("btc",.2),i.tu=$("btu",-.45),i.tr0=$("btr",.7)*s,i.paws[2][2]=i.paws[3][2]=$("bfz",.12),i.bz+=$("bbz",.03),i.tl=$("btl",.95),i.paws[0][2]=i.paws[1][2]=$("bhz",-.04)),e&&(n==="curl"||n==="side")){let o=$("bsh",.03)*e,a=$("bpk",.85);i.bx+=o,i.paws.forEach((l,c)=>{l[0]=(c<2?l[0]*a:l[0])+o*.5})}return i}var Xg=new te,Gu=new Pn,Kl=new N,qg=new N;function mp(n){return[n.bx,be(n.by,Kg(n.bp,n.byw,n.br)-n.sink,n.g),n.bz]}function rw(n,t,e,i){let s=mp(n),r=mp(t),o=mp(e),a=(c,h,u,p)=>(Gu.set(c.bp,c.byw,c.br,"YXZ"),Xg.makeRotationFromEuler(Gu).invert(),p.set(u[0]-h[0],u[1]-h[1],u[2]-h[2]).applyMatrix4(Xg));Gu.set(e.bp,e.byw,e.br,"YXZ");let l=new te().makeRotationFromEuler(Gu);e.paws.forEach((c,h)=>{a(n,s,n.paws[h],Kl),a(t,r,t.paws[h],qg),Kl.lerp(qg,i).applyMatrix4(l);let u=n.br!==0?n:t,p=Math.sign(u.paws[0][0]+u.paws[2][0])||1,d=h===0||h===2?p>0?1:0:p>0?0:1,g=Math.sin(Math.PI*i);c[0]=Kl.x+o[0]+(d?p*$("rlo",0)*g:0),c[1]=Math.max(0,Kl.y+o[1])+(d?0:$("rhi",0)*g),c[2]=Kl.z+o[2]})}function ow(n,t,e){let i={};for(let s of iw)i[s]=n[s]+(t[s]-n[s])*e;return i.paws=n.paws.map((s,r)=>s.map((o,a)=>o+(t.paws[r][a]-o)*e)),i.pr=n.pr.map((s,r)=>s+(t.pr[r]-s)*e),i}var aw={stand:["look","stretch","shift","swish","look"],sit:["look","groom","scratch","shift","swish","groom","look"],loaf:["look","swish","look"],curl:["twitch"],side:["twitch"]},lw={look:3.2,stretch:3.2,shift:2.2,swish:2.4,groom:4.4,scratch:2.4,twitch:2.8},cw={idle:1,look:1,sleep:1};function hw(n,t,e,i){let s=n.idle;if(s){s.u+=i/s.d,!t&&!s.fade&&(s.fade=1,s.ft=0),s.fade?(s.ft+=i*3.5,s.env=1-ua(oi(s.ft)),s.ft>=1&&(n.idle=null)):s.u>=1&&(n.idle=null),n.idle||(n.nextIdle=n.time+$("idleGap",3.2)+Zs(n)*9);return}if(!t||n.time<n.nextIdle||globalThis.__NOIDLE)return;let r=aw[e];if(!r)return;let o=globalThis.__IDLE||r[Math.floor(Zs(n)*r.length)];n.idle={k:o,u:0,d:lw[o]*(.85+Zs(n)*.3),s:Zs(n)<.5?-1:1}}function uw(n,t){let e=t.u,i=(t.fade?t.env:1)*Gt(0,.12,e)*(1-Gt(.85,1,e)),s=t.s,r={hp:0,hy:0,hr:0,gaze:0,bp:0,br:0,bx:0,by:0,tail:0,ear:0,lid:0,jaw:0,paw:null,fz:0,env:i};switch(t.k){case"look":{let o=(Gt(.1,.3,e)-Gt(.45,.62,e))*s-(Gt(.52,.7,e)-Gt(.84,.98,e))*s,a=(Gt(.05,.2,e)-Gt(.4,.52,e))*s-(Gt(.47,.6,e)-Gt(.8,.92,e))*s;r.hy=o*.55,r.hr=o*.08,r.gaze=a,r.ear=.1;break}case"groom":{let o=Gt(.45,.62,e),a=Math.sin(n.time*10)*.5+.5,l=Math.sin(oi((e-.45)/.55)*Math.PI*4);r.paw={i:s>0?3:2,h:[s*be(.1,.21,o),be(-.25+a*.015,-.18+l*.04,o),be(.24,.12,o)],w:Gt(.04,.2,e)},r.hp=be(.18,.08,o),r.hr=s*be(.08,.26,o),r.hy=-s*.12*(1-o),r.lid=be(.5,.75,o),r.jaw=.18*a*(1-o),r.ear=-.2*o;break}case"scratch":{let o=ys(e,.15,.75),a=Math.sin(n.time*38)*o;r.hy=a*.22,r.hr=a*.12,r.ear=a*.5,r.lid=.6*o;break}case"stretch":{let o=Gt(.05,.4,e)*(1-Gt(.75,.98,e));r.bp=$("stbp",-.04)*o,r.by=-.03*o,r.fz=$("stfz",.04)*o,r.hp=-$("sthp",.22)*o,r.jaw=.7*ys(e,.3,.75),r.lid=.9*ys(e,.28,.78),r.tail=.5*o,r.ear=-.25*o;break}case"shift":{let o=Math.sin(e*Math.PI*2)*s;r.bx=.02*o,r.br=.05*o,r.hr=-.04*o;break}case"swish":r.tail=1;break;case"twitch":r.tail=.25,r.ear=-.1*ys(e,.1,.9);break}return r}var fw=[0,.5,.15,.65],dw=[0,.5,.15,.65],pw=()=>0,$l=Kn(),Jr=Kn(),br=Kn(),Yg=new te,Cn=Kn();function pa(n,t,e,i){e=Number.isFinite(e)?qs(e,0,.1):0,n.time+=e;let s=n.time,r=n.root,o=r.scale.y||1,a=t.support||pw,l=t.supportSoft,c=l?(J,gt)=>l(J,gt,.1):a,h=Number.isFinite(t.vx)?t.vx:0,u=Number.isFinite(t.vz)?t.vz:0,p=Math.hypot(h,u),d=p/Math.max(o,1e-5),g=t.face??n.heading,v=zS(n.heading-g);if(n.first)n.heading=g,n.headV=0;else{let J=p>.3?8:6,gt=Math.exp(-J*e),Ct=(n.headV+J*v)*e,Yt=(v+Ct)*gt;n.headV=qs((n.headV-J*Ct)*gt,-5.5,5.5),n.heading=g+Yt}r.rotation.y=n.heading,r.updateMatrixWorld();let m=Math.abs(n.headV)>.9&&p<.3,f=p>.12||t.walking&&p>.04||m,x=t.rest||(t.pose==="sleep"?t.act==="nap"?"side":"curl":t.pose==="sit"?tw[t.act]&&t.anim!=="eat"?"loaf":"sit":"stand");n.benchOut=!!t.seatFront&&Math.abs(Math.sin(n.heading))<.5;let S=f?"stand":x,_=t.seatFront?-Math.sin(n.heading)>=0?1:-1:0,b=n.m;if(n.first&&(b.from=b.to=S,b.u=1),b.from===b.to){if(S!==b.from){let J=nw(b.from,S);b.to=J[1],b.u=0,b.key=b.from+">"+b.to}}else if(S!==b.to&&(b.to==="stand"||S===b.from)&&Wg[b.to+">"+b.from]){let J=b.from;b.from=b.to,b.to=J,b.key=b.from+">"+b.to,b.u=1-b.u}b.from!==b.to&&(b.u+=e*(f?2.2:1)/Wg[b.key],b.u>=1&&(b.u=1,b.from=b.to));let y,M=ua(oi(b.u));if(b.from===b.to)y=pp(b.to,n,_);else{let J=pp(b.from,n,_),gt=pp(b.to,n,_);y=ow(J,gt,M),(J.br&&Math.abs(J.br)>.5||gt.br&&Math.abs(gt.br)>.5)&&(y.sink-=$("flop",.05)*Math.sin(Math.PI*M),rw(J,gt,y,M));let Ct=ys(b.u,.08,.92);if(y.paws.forEach((Yt,ue)=>{let ve=Math.hypot(J.paws[ue][0]-gt.paws[ue][0],J.paws[ue][2]-gt.paws[ue][2]);Yt[1]+=Ct*Math.min(.045,ve*.5)}),b.to==="stand")y.by+=.012*ys(b.u,.3,.95);else if(b.from==="stand"||b.from==="sit"){let Yt=$("antic",1);y.bp+=Yt*.07*ys(b.u,0,.3),y.hp-=Yt*.06*ys(b.u,0,.3),y.tu+=Yt*.25*ys(b.u,0,.35),y.sink-=Yt*.006*ys(b.u,.62,1)}}let w=b.u>.5?b.to:b.from;n.mode=w,n.pose=w==="sit"?"sit":w==="stand"?"stand":"sleep",n.restNow=w==="stand"||w==="sit"?null:w;let A=b.from==="stand"&&b.to==="stand"?1:b.to==="stand"?Gt(.35,1,b.u):b.from==="stand"?1-Gt(0,.55,b.u):0;{let J={loaf:1,curl:1,side:1},gt=J[b.from]?1:0,Ct=J[b.to]?1:0,Yt=b.from===b.to?Ct:be(gt,Ct,Gt(.3,.85,b.u));n.lieW=Yt;let ue=ua(oi((Yt-.3)/.55)),ve={loaf:$("lmz",.2),side:$("lmzs",.235),curl:$("lmzc",.15)},E=ve[w]??ve.loaf,z=_e(n,"lmz",E,5,e);for(let Pt of n.lieP){let lt=Pt.userData,Mt=Math.max(.001,ue);Pt.visible=ue>.002,Pt.scale.set(lt.s0[0]*Mt,lt.s0[1]*Mt,lt.s0[2]*Mt),lt.role==="mitt"&&(Pt.position.z=z)}let K=b.from==="sit"?1:0,X=b.to==="sit"?1:0,W=b.from===b.to?X:be(K,X,Gt(.3,.85,b.u)),pt=ua(oi((W-.3)/.55));n.sitW=W,n.sitG=pt;for(let Pt of n.sitP){let lt=Pt.userData,Mt=Math.max(.001,pt);Pt.visible=pt>.002,Pt.scale.set(lt.s0[0]*Mt,lt.s0[1]*Mt,lt.s0[2]*Mt)}for(let Pt of n.legs)Pt.mesh.visible=Yt<$("lhide",.62)&&(Pt.fore||W<$("shide",.62))}let C=w!=="curl"&&w!=="side",I=!C,P=n.ft||(n.ft=jr.map(()=>({x:0,z:0,lx:0,lz:0,tx:0,tz:0,st:1,h:0,u:0,done:!0}))),D=Math.cos(n.heading),R=Math.sin(n.heading),U=r.position.x,V=r.position.z,F=1-Math.exp(-(n.first?1e3:9)*e);n.gSp=(n.gSp??p)+(p-(n.gSp??p))*F;let G=n.gSp,k=G/Math.max(o,1e-5),Y=n.run=G>$("runOn",2.25)?!0:G<$("runOff",1.8)?!1:!!n.run,Z=_e(n,"runW",Y?1:0,6,e),ut=(J,gt,Ct=0)=>{let Yt=Math.cos(n.heading+Ct),ue=Math.sin(n.heading+Ct),ve=jr[J][0]*o*(1+Z*(J<2?$("rhw",.35):$("rfw",-.05))),E=jr[J][1]*o;return gt[0]=U+Yt*ve+ue*E,gt[1]=V-ue*ve+Yt*E,gt},xt=[0,0],B=be(.56,.32,Z),tt=qs(k*B/be($("stride",.15)+$("strideG",.065)*oi((k-.9)/.9),$("rstride",.17)+$("rstrideG",.05)*oi((k-1.8)/1.2),Z),m?2.6:1.8,$("cadmax",5.2)),at=(globalThis.__T&&__T.offw||fw).map((J,gt)=>be(J,(globalThis.__T&&__T.offr||dw)[gt],Z)),Nt=n.pS!==void 0&&Math.abs(o/Math.max(n.pS,1e-6)-1)>.01;if(n.pS=o,n.first||Nt||A<.01&&!f)for(let J=0;J<4;J++)ut(J,xt),Object.assign(P[J],{x:xt[0],z:xt[1],tx:xt[0],tz:xt[1],st:1,h:0,done:!0});else if(A>0){let J=Math.max(1.6,8*Ai)*o;for(let gt=0;gt<4;gt++){ut(gt,xt);let Ct=P[gt];(!Number.isFinite(Ct.x)||!Number.isFinite(Ct.z)||Math.hypot(Ct.x-xt[0],Ct.z-xt[1])>J)&&Object.assign(Ct,{x:xt[0],z:xt[1],tx:xt[0],tz:xt[1],lx:xt[0],lz:xt[1],st:1,h:0,done:!0})}}let ct=!0;if(f||n.walkW>.004){f?n.stopT=0:n.stopT=(n.stopT||0)+e,n.gp=(n.gp+e*(f?tt:2.6))%1;let J=B/Math.max(tt,.001);for(let gt=0;gt<4;gt++){let Ct=P[gt],Yt=(n.gp+at[gt]+1)%1;ut(gt,xt,n.headV*J*.5);let ue=xt[0]+h*J*.5,ve=xt[1]+u*J*.5,E=D*Math.sign(jr[gt][0]),z=-R*Math.sign(jr[gt][0]);if(!f&&Ct.st&&Math.hypot(Ct.x-xt[0],Ct.z-xt[1])<.02*o&&(Ct.done=!0),f&&Ct.done&&Ct.qp!==void 0&&Ct.qp<B&&Yt>=B&&(Ct.done=!1),Ct.qp=Yt,!f&&n.stopT>1.2&&(Ct.done=!0),Ct.done||Yt<B)Ct.st||(Ct.st=1),Ct.h=0;else{Ct.st&&(Ct.st=0,Ct.lx=Ct.x,Ct.lz=Ct.z);let X=(Yt-B)/(1-B),W=ua(X),pt=(1-X)*(1-B)/Math.max(f?tt:2.6,.001);if(ue+=h*pt,ve+=u*pt,!Ct.st){let Pt=Gt($("fz0",.55),.95,X);ue=be(ue,Ct.tx,Pt),ve=be(ve,Ct.tz,Pt)}Ct.u=X,Ct.tx=ue,Ct.tz=ve,Ct.x=be(Ct.lx,ue,W),Ct.z=be(Ct.lz,ve,W),Ct.h=64*(X*(1-X))**3*1.25*($("swh",.042)+.012*Math.min(d,3))}Ct.done||(ct=!1)}if(f)for(let[gt,Ct]of[[0,2],[1,3]]){let Yt=P[gt],ue=P[Ct];if(Yt.st&&ue.st)continue;let ve=Yt.st?ue:Yt,E=Math.sign(jr[Yt.st?Ct:gt][0]),z=D*E,K=-R*E,X=$("kd",0)*o,W=Math.hypot(Yt.x-ue.x,Yt.z-ue.z);if(W<X){let pt=(X-W)*Math.sin(Math.PI*oi(ve.u));ve.x+=z*pt,ve.z+=K*pt}}}n.walkW=_e(n,"ww",f||!ct?A:0,f?12:9,e);let Ut=n.walkW,Se=n.gp,Vt=b.from===b.to&&!f&&Ut<.05;hw(n,Vt&&cw[t.anim]&&!(t.paw>0)&&!t.paws&&!(t.yawn>.02)&&(C||t.anim==="sleep"),w,e);let Ft=n.idle?uw(n,n.idle):null,ee=Ft?Ft.env:0,ot=_e(n,"sB",t.bounce||0,16,e),Tt=_e(n,"sS",t.sway||0,12,e),bt=_e(n,"sN",t.nod||0,14,e),Ot=_e(n,"sT",t.tilt||0,14,e),Rt=_e(n,"sA",t.anim==="scope"?-.15:t.anim==="read"?.15:0,8,e),ne=Ut*oi(d/.6),Wt=Math.min(1,(3.2/Math.max(tt,.001))**2),de=ne*Wt*((1-Z)*(.007+.004*Math.min(d,2))*Math.cos(4*Math.PI*Se)+Z*.028*Math.cos(2*Math.PI*Se+.5))+ot*.035*A,we=_e(n,"tlean",qs(n.headV*p*$("tln",.05),-.14,.14),10,e),Pe=ne*(.04+.12*Z),H=we*Ut+ne*(1-Z)*.035*Math.min(1,3.2/Math.max(tt,.001))*Math.sin(2*Math.PI*Se)+Tt*.08,Ze=y.bp+Pe+(n.brP||0)+(Ft?Ft.bp*ee:0)-_e(n,"pdjb",t.paws&&A>.5&&!f?.12:0,10,e)*A,xe=y.byw,De=y.br+H+(Ft?Ft.br*ee:0),At=_e(n,"slB",I?1:0,2.5,e),$e=t.breathe??Math.sin(s*2.4+n.ph)*.5+.5;n.bph=(n.bph??n.ph)+e*$("brw",2.1)*(1+.07*Math.sin(s*.37+n.ph*3)),n.bph>2*Math.PI&&(n.bph-=2*Math.PI,n.bn=(n.bn||0)+1,n.sigh=n.bn%(5+n.seed%3)===0?1:0);let $t=n.bph,oe=$t<2.1?$t/2.1:1-($t-2.1)/(2*Math.PI-2.1),L=Math.sin(ha(oi(oe))*Math.PI*.5)**2*(n.sigh?1.6:1),T=be($e,L,At)*be(.01,$("bra",.022),At),q=n.brP=T*At*$("brp",.9),ft=Z*ne*.05*Math.max(0,Math.cos(2*Math.PI*Se+.5)),rt=Kg(Ze,xe,De)*(1+T)-y.sink,St=be(y.by,rt,y.g)+de+(Ft?Ft.by*ee*(1-y.g):0);n.lift.position.set(0,0,0),n.B.position.set(y.bx+(Ft?Ft.bx*ee:0),St,y.bz),n.B.rotation.set(Ze,xe,De,"YXZ"),n.bodyM.scale.set(li[0]*2*(1+ft*.5+T*.6),li[1]*2*(1-ft+T),li[2]*2*(1+ft*.4));let wt=_e(n,"hb",de,16,e)-de,nt=_e(n,"lk",t.look||0,$("lkw",6.5),e),et=t.yawn||0,Et=y.hp-Ze*.9+bt*.09+(Ft?Ft.hp*ee:0)-wt*2.5+Rt;n.neck.rotation.set(Et,y.hy+nt*.5*(n.sp.slW?1-n.sp.slW.x:1)+(Ft?Ft.hy*ee:0),(n.sp.slW?1-n.sp.slW.x:1)*$("htilt",.055)*Math.sin(s*.11+n.ph*2)-De*.9+y.hr+Ot*.6+(Ft?Ft.hr*ee:0),"YXZ"),n.head.position.set(Wu[0],Wu[1]+y.hly+wt*.6,Wu[2]+y.hlz),n.root.updateMatrixWorld(!0);{let J=n.headM.matrixWorld.elements,gt=.5*Math.hypot(J[1],J[5],J[9]),Ct=J[13]-gt-c(J[12],J[14]);Ct<.004&&(n.lift.position.y+=(.004-Ct)/o)}n.root.updateMatrixWorld(!0),Yg.multiplyMatrices(n.lift.matrix,n.B.matrix);let O=(a(r.position.x,r.position.z)-r.position.y)/o,st=(J,gt,Ct,Yt)=>r.worldToLocal(Yt.set(J,gt,Ct)),j=!f&&Vt?1:0,_t=_e(n,"praise",j&&t.paw>0?t.paw:0,14,e),mt=_e(n,"pdj",j&&t.paws?1:0,10,e),vt=t.paws?n.lastPaws=t.paws:n.lastPaws,Ht=_e(n,"pfish",j&&t.anim==="fish"?1:0,8,e),ae=Ft&&Ft.paw,dt=ae?ae.w*ee:0,Xt=null;ae&&(ri.set(ae.h[0],ae.h[1],ae.h[2]),n.head.localToWorld(ri),Xt=r.worldToLocal(ri.clone())),n.planted=[];for(let J=0;J<4;J++){let gt=n.legs[J];$l.set(..._s[J]).applyMatrix4(Yg);let Ct=y.paws[J],Yt=Ct[0],ue=Ys+Ct[1],ve=Ct[2]+(J>=2&&Ft?Ft.fz*ee:0);if(A>0){let lt=P[J];st(lt.x,0,lt.z,Cn);let Mt=Ys+lt.h;Yt=be(Yt,Cn.x,A),ve=be(ve,Cn.z,A),ue=be(ue,Mt,A)}let E=0;if(J===3&&_t>.001){let lt=_e(n,"pawX",t.pawX||0,12,e),Mt=_e(n,"pawY",t.pawY||0,12,e);Yt+=lt*.005*_t,ue+=_t*(.11-Mt*.008),ve+=_t*.1,E=_t}if(J>=2&&mt>.001&&vt){let lt=J===2?0:2,Mt=Math.max(0,-_e(n,"djy"+J,vt[lt+1]||0,12,e)),zt=t.anim==="dj";Yt+=_e(n,"djx"+J,vt[lt]||0,12,e)*(zt?$("djx",.008):.004)*mt,ue+=mt*(zt?$("djh",.215)+Math.max(0,Mt-6.2)*.012:.1+Mt*.007),ve+=mt*(zt?$("djz",.11):.09),E=Math.max(E,mt)}if(J===2&&Ht>.001){let lt=n.sp.cB?n.sp.cB.x:0;ue+=Ht*(.07+lt*.04),ve+=Ht*(.05-lt*.03),E=Math.max(E,Ht)}ae&&ae.i===J&&dt>.001&&(Yt=be(Yt,Xt.x,dt),ue=be(ue,Xt.y,dt),ve=be(ve,Xt.z,dt),E=Math.max(E,dt)),Cn.set(Yt,0,ve),r.localToWorld(Cn);let z=(a(Cn.x,Cn.z)-r.position.y)/o,K=1-Gt(.3,.7,A),X=z;K>0&&(X=be(z,Math.max((c(Cn.x,Cn.z,.05*o)-r.position.y)/o,O-$("edg",.004)),K)),Jr.set(Yt,ue,ve),br.subVectors(Jr,$l);let W=br.length(),pt=$("reach",2.6)*Ai;if(!Number.isFinite(W)||!Number.isFinite(Jr.x)||W<1e-5)W=Math.min(Ai,pt),br.set(0,-1,0),Jr.copy($l).addScaledVector(br,W);else if(W>pt){let lt=W;br.multiplyScalar(pt/W),W=pt,Jr.addVectors($l,br),A>0&&E<.02&&lt>1.8*Ai&&(r.localToWorld(Cn.copy(Jr)),P[J].x=Cn.x,P[J].z=Cn.z,P[J].tx=Cn.x,P[J].tz=Cn.z)}n.planted[J]=E<.02&&(A<.5||P[J].st)&&ue-z-Ys<.003,gt.hipB.position.copy($l),Number.isFinite(br.x)&&W>1e-5?gt.hipB.quaternion.setFromUnitVectors(kS,br.multiplyScalar(1/W)):gt.hipB.quaternion.identity(),gt.stretch=W/Ai,gt.footB.position.copy(Jr);let Pt=y.pr[J]*(1-A);gt.footB.rotation.set(-E*(J===3?be(.9,$("mgt",.25),n.sp.pmega?oi(n.sp.pmega.x):0):.9)+(J<2&&w==="sit"&&A<.5?-.25:0)*(1-A),0,Pt)}if(n.sitG>.002)for(let J of n.sitP)J.userData.role==="sfoot"&&(Cn.set(J.position.x,0,J.position.z),r.localToWorld(Cn),J.position.y=(c(Cn.x,Cn.z)-r.position.y)/o-n.lift.position.y+J.scale.y*.5-$("sfs",.004));n.wph=((n.wph||0)+e*be(1.1,Math.min(2.4,tt*.5),Ut))%1;let me=be(1.1,Math.min(2.4,tt*.5),Ut),It=Ft?Ft.tail*ee:0,Fe=_e(n,"stail",t.tail||0,6,e),ln=J=>(Ut*(1-Z*.6)*.3*Math.sin(2*Math.PI*(n.wph-J*1.6))+It*.35*Math.sin((s-J)*5.5)+Fe*.2+Math.sin((s-J)*1.3+n.ph)*.05)*y.twag,is=$("tlag",.075),cc=ln(0);n.TB[0].rotation.set(y.tu+Z*ne*-.35,cc*.6+y.tr0,0);for(let J=1;J<Ks;J++)n.TB[J].position.z=-Xu*y.tl;for(let J=1;J<Ks;J++)n.TB[J].rotation.set(y.tc-Z*ne*.1,y.ts*.42+ln(is*J)*(.5+J*.25)+Math.sin(s*2.2-J*.7+n.ph)*.04*(I?.3:1),0);n.root.updateMatrixWorld(!0);for(let J=0;J<Ks;J++){let gt=n.TB[J],Ct=([.075,.073,.066,.06][J]+.002)*o;ri.set(0,0,J<Ks-1?-Xu:-.07).applyMatrix4(gt.matrixWorld);let Yt=c(ri.x,ri.z)+Ct,ue=$("tkw",.05)*o,ve=Yt-ri.y;if(ve>-ue){let E=ve>=ue?ve:(ve+ue)*(ve+ue)/(4*ue);gt.getWorldPosition(zg);let z=ri.distanceTo(zg)||.001;gt.rotation.x+=Math.asin(qs(E/z,0,1)),gt.updateMatrixWorld(!0)}}let ho=0;if(!globalThis.__NOBLINK&&!I){let J=n.bk||(n.bk={next:n.time+1+Zs(n)*3,t:-1});if(J.t<0&&n.time>=J.next){let gt=Zs(n);J.t=0,J.kind=gt<.6?0:1,J.dbl=gt>.85,J.c=J.kind?.2+Zs(n)*.08:.085+Zs(n)*.03,J.h=J.kind?.08:0}if(J.t>=0){J.t+=e;let gt=J.c,Ct=gt*(J.kind?1.6:1.35),Yt=J.t;ho=Yt<gt?ha(Yt/gt):Yt<gt+J.h?1:Yt<gt+J.h+Ct?1-ha((Yt-gt-J.h)/Ct):0,Yt>=gt+J.h+Ct&&(J.dbl?(J.dbl=!1,J.t=-1,J.next=n.time+.12):(J.t=-1,J.next=n.time+Math.max(1.2,-Math.log(1-Zs(n)*.98)*$("blm",4.2))))}}let hc=globalThis.__NOBLINK?0:Math.max(t.blink||0,ho),Aa=Math.max(hc,y.lid,et>.3?oi((et-.3)/.35)*.8:0,Ft?Ft.lid*ee:0),Ca=hc>.05?Aa:_e(n,"lid",Aa,22,e),tr=_e(n,"gaze",(Ft?Ft.gaze*ee:0)+_e(n,"lkE",t.look||0,26,e)*.4,24,e),er=Gt(.5,.62,Ca);for(let J of n.eyes){J.eg.scale.y=be(1,.52,Gt(0,.6,Ca)),J.eg.visible=er<.999&&n.S.acc!=="cap",J.lg.visible=er>.001;{let gt=J.lg.userData.sc||1;J.lg.scale.set(be(.75,1,er)*gt,er*gt,gt)}}let uc=_e(n,"tkw",t.anim==="talk"?1:0,10,e)*.3*Math.pow(Math.max(0,Math.sin(s*8.5+n.ph)),2),fc=_e(n,"chw",t.anim==="eat"?1:0,10,e)*.15*Math.pow(Math.max(0,Math.sin(s*7)),2),ss=_e(n,"jaw",Math.max(et,uc,fc,y.jaw,Ft?Ft.jaw*ee:0),20,e);n.mouthIn.scale.set(.07*ss+1e-4,.075*ss+1e-4,.03*ss+1e-4),n.mouth.visible=ss<.35;let dc=_e(n,"eb",de+wt,9,e)-(de+wt),rs=_e(n,"slW",I?1:0,3,e);n.ears.forEach((J,gt)=>{let Ct=gt?1:-1,Yt=(gt?t.earTw||0:t.earTw2||0)*(1-rs);J.rotation.x=_e(n,"ex"+gt,y.ear+(Ft?Ft.ear*ee*(Ft.k==="scratch"?Ct:1):0)-et*.3-Yt*.45-Z*ne*.35+(I?0:1-rs)*$("ean",.035)*Math.sin(s*(gt?1.3:1.7)+n.ph+gt*2),16,e)+dc*9-qs(n.headV*Ct,-2,2)*.03*(1-rs),J.rotation.z=J.userData.rz-Ct*_e(n,"ez"+gt,et*.2+rs*$("ezs",.05)+Yt*.1,10,e)});let Er=_e(n,"whk",y.whk,6,e);if(n.whisk.forEach((J,gt)=>{let Ct=gt?1:-1;J.rotation.set(0,Ct*.05*Math.sin(s*2.7+n.ph+gt)*(1-rs),-Ct*.06*rs+ss*.1*Ct),J.scale.setScalar(Er)}),n.shadeG){let J=ha(rs);n.shadeG.position.y=Yn[1]-$("shdn",0)*J}if(n.bell){let J=n.neck.rotation.z,gt=Et+Ze,Ct=_e(n,"blx",gt,6,e)-gt,Yt=_e(n,"blz",J,6,e)-J,ue=Ut*ne*Math.sin(4*Math.PI*Se)*.12;n.bell.rotation.set(qs(-gt*.85+Ct*2.2+Math.abs(ue)*.6,-.9,.9),0,qs(-J*.85+Yt*2.2+ue,-.6,.6));let ve=n.bellZ0??(n.bellZ0=n.bell.position.z);n.bell.position.z=ve;let E=0;for(let z=0;z<10&&(n.bell.rotation.x-=E,n.bell.position.z+=E*.06,n.root.updateMatrixWorld(!0),n.bell.children[0].getWorldPosition(ri),n.bodyM.worldToLocal(ri),!(.5-ri.length()<-.09));z++)E=.1;n.bell.rotation.x=_e(n,"blpx",n.bell.rotation.x,18,e),n.bell.position.z=_e(n,"blpz",n.bell.position.z,18,e)}let pc=f?null:t.prop==="brush"?"brush":t.prop==="mega"?"mega":t.anim==="fish"&&w==="sit"?"rod":t.anim==="build"?"hammer":null;for(let J in n.props){let gt=n.props[J],Ct=_e(n,"p"+J,J===pc?1:0,12,e);if(gt.visible=Ct>.02,gt.scale.setScalar(Math.max(.001,Ct)),J==="rod"&&Ct>.02){n.root.updateMatrixWorld(!0),gt.parent.updateMatrixWorld(!0);let Yt=_e(n,"cB",t.castB||0,14,e),ue=_e(n,"cF",t.castF||0,14,e),ve=Math.sin(s*2.1+n.ph)*.03*(1-Yt);ri.set(-.16,.5+Yt*.75-ue*.22+ve,.85-Yt*.95+ue*.2).normalize().transformDirection(n.root.matrixWorld),Vu.setFromUnitVectors(Kn(0,1,0),ri),ql.setFromRotationMatrix(gt.parent.matrixWorld).invert(),gt.quaternion.copy(ql).multiply(Vu)}}if(pc==="brush"&&(n.brushTip.material=Le(["#ff6f91","#4fc3ff","#ffd84d","#7cc86a","#b48cff"][Math.floor((t.t||i||0)/9)%5])),n.flaps){n.knot.updateWorldMatrix(!0,!1),n.knot.getWorldQuaternion(ql),ql.invert();let J=_e(n,"flx",R*.3-h*.04,6,e),gt=_e(n,"flz",D*.3-u*.04,6,e);ri.set(J,-1,gt).normalize();for(let Ct of n.flaps)Vu.setFromUnitVectors(Kn(0,-1,0),ri),Ct.quaternion.copy(ql).multiply(Vu)}n.blob.position.set(n.B.position.x,.006+n.lift.position.y*0,n.B.position.z+.02),n.blob.scale.set(.62*y.foot+Math.abs(De)*.1,.78*y.foot,1),r.updateMatrixWorld(!0),n.first=!1}var Yu=(n,t)=>new yt(n||"#8a6a2a").multiplyScalar(t),$g=(n,t,e)=>new yt(n).lerp(new yt(t),e);function Ci(n){let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)}var xp=new Map;function Jg(n){if(xp.has(n))return xp.get(n);let t=256,e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),s=t/2,r=new yt(n||"#8a6a2a"),o=$g(n,"#ffd27a",.45),a=Yu(n,.5),l=i.createRadialGradient(s,s,0,s,s,s);l.addColorStop(0,"#"+a.getHexString()),l.addColorStop(.16,"#"+o.getHexString()),l.addColorStop(.36,"#"+$g(n,"#ffd27a",.18).getHexString()),l.addColorStop(.62,"#"+r.getHexString()),l.addColorStop(.86,"#"+Yu(n,.7).getHexString()),l.addColorStop(.95,"#"+Yu(n,.32).getHexString()),l.addColorStop(1,"#120c0c"),i.fillStyle=l,i.fillRect(0,0,t,t);for(let h=0;h<420;h++){let u=Ci(h)*Math.PI*2,p=s*(.14+Ci(h+9)*.12),d=s*(.55+Ci(h+3)*.38),g=Ci(h+5)>.45;i.strokeStyle=g?`rgba(255,240,200,${.05+Ci(h+7)*.09})`:`rgba(20,10,5,${.06+Ci(h+7)*.1})`,i.lineWidth=.6+Ci(h+11)*1.4,i.beginPath(),i.moveTo(s+Math.cos(u)*p,s+Math.sin(u)*p);let v=(Ci(h+13)-.5)*.12;i.quadraticCurveTo(s+Math.cos(u+v)*(p+d)/2,s+Math.sin(u+v)*(p+d)/2,s+Math.cos(u)*d,s+Math.sin(u)*d),i.stroke()}for(let h=0;h<70;h++){let u=Ci(h+500)*7,p=s*(.3+Ci(h+600)*.55);i.fillStyle=`rgba(${Ci(h)>.5?"40,25,10":"255,230,170"},${.08+Ci(h+2)*.08})`,i.beginPath(),i.arc(s+Math.cos(u)*p,s+Math.sin(u)*p,1+Ci(h+4)*3,0,7),i.fill()}let c=new Mi(e);return c.colorSpace=sn,c.anisotropy=4,xp.set(n,c),c}var qu=null;function mw(){if(qu)return qu;let n=document.createElement("canvas");n.width=8,n.height=128;let t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,128);return e.addColorStop(0,"rgba(18,8,10,0.72)"),e.addColorStop(.22,"rgba(18,8,10,0.38)"),e.addColorStop(.46,"rgba(18,8,10,0)"),e.addColorStop(1,"rgba(18,8,10,0)"),t.fillStyle=e,t.fillRect(0,0,8,128),qu=new Mi(n),qu}function gw(n){let t=n.attributes.position,e=n.attributes.uv;for(let i=0;i<t.count;i++)e.setXY(i,t.getX(i)+.5,t.getY(i)+.5);return e.needsUpdate=!0,n}var _p=()=>new nn(.5,32,24),jg=.04,xw=.118;function Zu(n,t,e={}){if(!n||!n.eyes||n.natEyes)return;let i=e.size??.7,s=e.deep??.012,r=t&&t.eye||"#8a6a2a",o=new Wi({map:Jg(r),emissiveMap:Jg(r),emissive:"#ffffff",emissiveIntensity:.16,roughness:.45,clearcoat:.6,clearcoatRoughness:.15}),a=new Wi({color:Yu(r,.22),roughness:.4,clearcoat:.5}),l=new Wi({color:"#050405",roughness:.3,clearcoat:1,clearcoatRoughness:.05}),c=new Wi({color:"#000000",roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.02,transparent:!0,blending:Us,depthWrite:!1}),h=new ei({color:"#ffffff"}),u=new ei({color:"#dff6ff",transparent:!0,opacity:.38,depthWrite:!1}),p=new ei({map:mw(),transparent:!0,depthWrite:!1}),d=new Si({color:"#1b1214",roughness:.6}),g=new ei({color:"#2a1a1c",transparent:!0,opacity:.45,depthWrite:!1});n.natEyes=[],n.eyeExtras=[];for(let v of n.eyes){let m=v.eg,f=new bn;for(;m.children.length;)f.add(m.children[0]);m.add(f),f.scale.setScalar(i),f.position.set(-v.sx*.004,-.004,-s);let[x,S]=f.children;x.material=a,x.castShadow=!1;let[_,b,y,M]=S.children;_.geometry=gw(_p()),_.material=o,_.scale.set(.212,.238,.05),_.position.set(0,0,.002),b.geometry=_p(),b.material=l,b.position.set(0,-.002,.012),b.scale.set(.06,.17,.034),S.remove(y),S.remove(M),f.add(y,M),y.material=h,y.position.set(-.03,.042,.066),y.scale.set(.034,.03,.01),M.material=u,M.position.set(.032,-.044,.062),M.scale.set(.05,.022,.008);let w=new Re(_p(),c);w.scale.set(.232,.258,.13),w.position.z=.004,w.renderOrder=3,f.add(w);let A=new Re(new Fr(.5,40),p);A.scale.set(.228,.254,1),A.position.z=.064,A.renderOrder=4,f.add(A);let C=Math.PI*.86,I=new Re(new In(.5,.032,6,40,C),d);I.scale.set(.232,.25,.22),I.rotation.z=Math.PI/2-C/2,I.position.z=.03,f.add(I);let P=Math.PI*.55,D=new Re(new In(.5,.012,4,32,P),g);D.scale.set(.23,.25,.2),D.rotation.z=-Math.PI/2-P/2,D.position.z=.034,f.add(D);for(let R of[w,A,I,D,y,M,_,b])R.castShadow=!1;n.eyeExtras.push(w,A,I,D,M),v.lg.userData.sc=i,v.lg.position.z-=.009,n.natEyes.push({pupil:b,pg:S,k:.5})}}function to(n,t,e){if(!(!n||!n.natEyes))for(let i of n.natEyes){i.k=e>0?i.k+(t-i.k)*(1-Math.exp(-e*3)):t;let s=i.k;i.pupil.scale.x=jg+(xw-jg)*s*s,i.pupil.scale.y=.17+.03*s,i.pg.position.x*=.4,i.pg.position.y*=.4}}var _w=n=>Math.max(0,Math.min(1,n)),Ql=n=>n*n*n*(n*(n*6-15)+10),Qg=(n,t,e)=>Ql(_w((n-t)/(e-t))),tx=(n,t,e)=>{if(n<=t||n>=e)return 0;let i=(n-t)/(e-t);return Math.sin(Math.PI*i)**2};function yp(n){let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)}var ex=6;function yw(n,t,e,i){let s=n.material,r=s.clone(),o=s.onBeforeCompile;r.onBeforeCompile=(l,c)=>{o&&o(l,c),l.uniforms.uK={value:t},l.uniforms.uLen={value:e},l.uniforms.uFace={value:i?1:0},l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uK, uLen, uFace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 nO = normalize(objectNormal); transformed += nO * uLen * uK * (1.0 - uFace * smoothstep(0.15, 0.55, nO.z) * smoothstep(-0.7, -0.1, nO.y)) * mix(1.0 - smoothstep(0.12, 0.5, nO.y), smoothstep(-0.95, -0.5, nO.y), uFace);   /* no fur over the collar: fades under the chin and on top of the chest */`),l.fragmentShader=l.fragmentShader.replace("uniform vec3 uRim;","uniform vec3 uRim; uniform float uK, uLen;").replace("#include <opaque_fragment>",`{ float s = vn(vObj * 230.0) * 0.75 + vn(vObj * 520.0) * 0.25; if (s < 0.38 + uK * 0.55) discard; outgoingLight *= mix(0.9, 1.08, uK); }
      #include <opaque_fragment>`)},r.customProgramCacheKey=()=>"fur"+t.toFixed(2)+(s.customProgramCacheKey?s.customProgramCacheKey():"");let a=new Re(n.geometry,r);return a.castShadow=!1,a.receiveShadow=!0,a.userData.fur=1,a.userData.noPick=1,a.raycast=()=>{},a.renderOrder=2,a.visible=!1,n.add(a),a}function Ku(n){if(!n||n.fur)return n&&n.fur;let t=[];for(let[e,i,s]of[[n.headM,.022,1],[n.bodyM,.02,0]])if(e)for(let r=1;r<=ex;r++)t.push(yw(e,r/ex,i,s));return n.fur=t,n.furOn=!1,t}var nx=new N;function $u(n,t,e=7,i=13){if(!n)return;n.root.getWorldPosition(nx);let s=nx.distanceTo(t.position),r=n.furLvl??-1,o=n.root.visible?s<e-(r===2?-.6:.6)?2:s<i-(r>=1?-.8:.8)?1:0:0;if(o===r)return;if(n.furLvl=o,n.eyeExtras)for(let l of n.eyeExtras)l.visible=o>=1;if(!n.fur)return;let a=n.fur.length/2;n.fur.forEach((l,c)=>{let h=c%a;l.visible=o===2||o===1&&h%2===1})}function vp(n,t=.07,e=.04,i=.22){return n<=0||n>=t+e+i?0:n<t?Ql(n/t):n<t+e?1:1-Ql((n-t-e)/i)}function vw(n){if(n<=0||n>3.2)return 0;let t=.15*Qg(n,0,.4)*(1-Qg(n,2.7,3.2)),e=.3*tx(n,.2,.8)+.34*tx(n,1,1.6),i=n<1.75?0:n<2.15?Ql((n-1.75)/.4):n<2.45?1:n<3?1-Ql((n-2.45)/.55):0;return Math.max(t+e*(1-t),i)}function Ju(n,t,e){n.bk={next:1e15,t:-1};let i=n.v5b||(n.v5b={i:(n.root.id||1)*13,t0:t+1+yp((n.root.id||1)*3)*3,kind:0}),s=t-i.t0,r=i.kind===2?3.2:i.kind===1?.5:.34;if(s>r){let o=yp(i.i++);i.kind=e&&o<.12?2:o>.86?1:0,i.t0=t+3+yp(i.i++)*3.5,s=t-i.t0}return s<=0?0:i.kind===2?vw(s):i.kind===1?Math.max(vp(s),vp(s-.17,.06,.03,.2)):vp(s)}var Mw={tophat:"hat",bucket:"hat",beret:"beret",flower:"collar",crown:"hat"},bw={monocle:"monocle",bow:"bowtie",bell:"collar",scarf:"collar",bandana:"collar",glasses:"none"},Sw={solid:"none",tabby:"tabby",spots:"tabby",tuxedo:"tuxedo",calico:"calico",siamese:"siamese"},ww=(n,t)=>{let e=parseInt(String(n||"#888888").slice(1),16),i=s=>Math.max(0,Math.min(255,Math.round(s*t)));return"#"+(1<<24|i(e>>16&255)<<16|i(e>>8&255)<<8|i(e&255)).toString(16).slice(1)};function Ew(n){let t=Sw[n.pattern]||"none";return{base:n.c1||"#f6a24a",dark:n.c3||ww(n.c1,.8),belly:n.c2||"#fff4e6",third:n.third||n.c3||"#3c3742",eye:n.eye||"#3a2614",pat:t,acc:Mw[n.hat]||bw[n.acc]||"none"}}var ix=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Tw(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}function Aw(){return new Promise(n=>{if(window.CatArt)return n(window.CatArt);let t=document.createElement("script");t.src="/adopt/catart.js?v=2",t.onload=()=>n(window.CatArt||null),t.onerror=()=>n(null),document.head.appendChild(t)})}function sx(n,t,e,i){let s=wu.get("adopt_test")==="1"||wu.get("test")==="adopt",r=i?4:8,o=new Map,a=null,l=[],c=null,h=(m,f)=>di(m,f)>.62&&si(m,f,null)<.05;function u(m,f,x,S,_){for(let b=0;b<24;b++){let y=f!=null?f+(m()*2-1)*S:3+m()*(ce-6),M=x!=null?x+(m()*2-1)*S:3+m()*(ze-6);if(!(y<2||M<2||y>ce-2||M>ze-2||!h(y,M))&&!(_&&_.some(w=>Math.hypot(w[0]-y,w[1]-M)<2.2)))return[y,M]}return null}function p(m){let f="adopt_"+m.id;$s[f]=Ew(m.looks||{});let x=da(f);Zu(x,$s[f]),to(x,.35,0),i||Ku(x);let S=Tw(m.looks&&m.looks.seed||7),_=u(S,null,null,0,[])||[40,30];x.root.position.set(_[0],0,_[1]),x.root.scale.setScalar(.001),n.add(x.root);let b=document.createElement("div");b.className="lbl adl";let y=a&&a.faceDataURL?`<img src="${a.faceDataURL(m.looks,{size:36})}" alt="" width="18" height="18" style="width:18px;height:18px;border-radius:50%;vertical-align:-4px;margin-right:4px">`:"";b.innerHTML=`<b style="--c:${ix(m.looks&&m.looks.c1||"#2BB3A8")}">${y}${ix(m.looks&&m.looks.name||"Cat")}${m.source!=="mainnet"?' <small style="opacity:.7">test</small>':""}</b><i style="display:none"></i>`,b.title=(m.tier_name||"Adopted cat")+" \xB7 adopted",b.onclick=()=>{let w=b.lastChild;w.textContent=(m.looks&&m.looks.name||"Cat")+" \xB7 "+(m.tier_name||"Adopted cat"),w.style.display="",M.say=4},e&&e.appendChild(b);let M={c:m,M:x,d:b,r:S,x:_[0],z:_[1],vx:0,vz:0,face:S()*6.28,state:"idle",t:1+S()*4,pose:S()<.5?"sit":"stand",path:null,s:0,v:0,wait:0,grow:0,say:0,line:m.line||""};o.set(m.id,M)}function d(m){let f=o.get(m);f&&(n.remove(f.M.root),f.M.root.traverse(x=>{x.geometry&&x.geometry.dispose()}),f.d&&f.d.remove(),delete $s["adopt_"+m],o.delete(m))}function g(){fetch("/api/adopt/roamers"+(s?"?test=1":""),{cache:"no-store"}).then(m=>m.json()).then(m=>{if(!m||!m.ok)return;l=(m.cats||[]).slice(0,Math.min(r,m.max||r));let f=new Set(l.map(x=>x.id));for(let x of[...o.keys()])f.has(x)||d(x);for(let x of l)if(!o.has(x.id))p(x);else{let S=o.get(x.id);S.c=x,x.line&&(S.line=x.line)}}).catch(()=>{})}Aw().then(m=>{a=m,g(),setInterval(g,300*1e3)});function v(m,f,x,S,_=!0){if(!o.size)return;let b=[];for(let y of o.values())b.push([y.x,y.z,y]);for(let y of o.values()){let M=x.concat(b.filter(F=>F[2]!==y).map(F=>[F[0],F[1]]));if(y.grow=Math.min(1,y.grow+m/.6),y.state==="idle"){y.t-=m;let F=x.some(G=>Math.hypot(G[0]-y.x,G[1]-y.z)<1.15);if(y.t<=0||F){let G=u(y.r,y.x,y.z,14,M);if(G){let k=Ji(y.x,y.z,G[0],G[1]);k&&k.ok&&k.L>1?(y.path=k,y.s=0,y.v=0,y.state="walk",y.wait=0):y.t=1}else y.t=1}}else{let F=y.path,G=F.L-y.s,k=Math.min(1.05,Math.sqrt(2*.9*Math.max(0,G))+.05),[Y,Z]=ji(F,Math.min(F.L,y.s+.9));if(M.some(ut=>Math.hypot(ut[0]-Y,ut[1]-Z)<.95)?(k=0,y.wait+=m):y.wait=0,y.v+=Math.max(-1.6*m,Math.min(.9*m,k-y.v)),y.s=Math.min(F.L,y.s+y.v*m),y.s>=F.L-.01||y.wait>4){y.state="idle",y.v=0;let ut=y.r();y.pose=ut<.25+S*.4?"sleep":ut<.7?"sit":"stand",y.t=8+y.r()*22,y.line&&y.r()<.4&&(y.say=5)}}let w=y.x,A=y.z;if(y.state==="walk"){let F=ji(y.path,y.s);w=F[0],A=F[1]}let C=si(w,A,null),I=Xs(w,A,y.M.heading||0,y.state==="walk"?"stand":y.pose,C,null,3);w=I[0],A=I[1];let P=1-Math.exp(-14*m),D=(w-y.x)/Math.max(m,.001),R=(A-y.z)/Math.max(m,.001);y.vx+=(D-y.vx)*P,y.vz+=(R-y.vz)*P,y.x=w,y.z=A;let U=y.state==="walk"&&y.v>.04;U&&Math.hypot(y.vx,y.vz)>.25&&(y.face=Math.atan2(y.vx,y.vz)),y.M.root.position.set(y.x,C,y.z),y.M.root.scale.setScalar(1*Math.max(.001,y.grow*y.grow*(3-2*y.grow)));let V={vx:y.vx,vz:y.vz,face:y.face,walking:U,pose:U?"stand":y.pose,act:y.pose==="sleep"?"nap":"idle",view:"front",flip:1,seatFront:0,night:S,support:y.supF||(y.supF=(F,G)=>Vl(F,G,null)),supportSoft:y.supS||(y.supS=(F,G,k)=>Gl(F,G,null,k))};if(y.pose!=="sleep"&&(V.blink=Ju(y.M,f/1e3,!U)),pa(y.M,V,m,f/1e3),to(y.M,S?.8:.3,m),t&&_&&$u(y.M,t,i?5:7,i?9:13),y.d&&t&&_){y.M.head.getWorldPosition(c||(c=y.M.root.position.clone())),c.y+=.55,c.project(t);let F=c.z<1&&Math.abs(c.x)<1.1&&Math.abs(c.y)<1.1;y.d.style.display=F?"":"none",F&&(y.d.style.transform=`translate(${(c.x+1)/2*innerWidth}px,${(1-c.y)/2*innerHeight}px) translate(-50%,-100%)`);let G=y.d.lastChild;y.say>0&&(y.say-=_===!0?m:_,(G.textContent===""||G.style.display==="none")&&(G.textContent=y.line,G.style.display=y.line?"":"none"),y.say<=0&&(G.style.display="none",G.textContent=""))}}}return window.__adopted={get n(){return o.size},list:()=>[...o.values()].map(m=>({id:m.c.id,name:m.c.looks&&m.c.looks.name,x:+m.x.toFixed(2),z:+m.z.toFixed(2),state:m.state,pose:m.pose})),sync:g},{update:v,sync:g}}var{Q:ci,NET:Js,SRV:Un,cats:On,CAT:zi,catState:of,worldMin:ao,hod:yx,ACTS:Cw,applyStructSolids:Rw,bubbleFor:Pw,clamp:Qe}=$d,re=n=>document.getElementById(n),hi=(n,t)=>n.classList.toggle("on",!!t),$n=matchMedia("(pointer:coarse)").matches||innerWidth<760;$n&&(globalThis.__NOOUTLINE=1,globalThis.__LOD=1);var oc=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ne=new xu({antialias:ci.get("aa")!=="0",powerPreference:"high-performance"}),ec=Math.min(devicePixelRatio||1,$n?1.5:2);Ne.setPixelRatio(ec);Ne.setSize(innerWidth,innerHeight);Ne.outputColorSpace=sn;Ne.toneMapping=Ml;Ne.toneMappingExposure=1.05;var lc=!$n&&!ci.get("noshadow");Ne.shadowMap.enabled=lc;Ne.shadowMap.type=kr;re("world").appendChild(Ne.domElement);var gi=new zo;gi.fog=new $a("#cfe6ff",62,150);var ie=new Vn($n?42:34,innerWidth/innerHeight,.3,400);ie.position.set(40,26,50);var Jt=new Mu(ie,Ne.domElement);Jt.target.set(40,0,30);Jt.enableDamping=!0;Jt.dampingFactor=.08;Jt.minDistance=5;Jt.maxDistance=85;Jt.maxPolarAngle=1.22;Jt.minPolarAngle=.12;Jt.screenSpacePanning=!1;Jt.enablePan=!0;Jt.panSpeed=1;Jt.zoomToCursor=!1;Jt.mouseButtons={LEFT:Ni.PAN,MIDDLE:Ni.DOLLY,RIGHT:Ni.ROTATE};Jt.touches={ONE:Xi.PAN,TWO:Xi.DOLLY_ROTATE};var nf=new Yo("#dff1ff","#5c8a4a",1.1);gi.add(nf);var Pi=new Zo("#fff1d6",1.8);Pi.position.set(20,40,15);gi.add(Pi,Pi.target);if(lc){Pi.castShadow=!0,Pi.shadow.mapSize.set(2048,2048),Pi.shadow.radius=3;let n=Pi.shadow.camera;n.left=-30,n.right=30,n.top=30,n.bottom=-30,n.near=1,n.far=120,Pi.shadow.bias=-6e-4,Pi.shadow.normalBias=.03}var js=Og(gi,{shadows:lc}),Ta=new bn;Ta.position.set(47.5,0,33.5);gi.add(Ta);var Iw=new Si({color:"#bff8ff",emissive:"#3df5ff",emissiveIntensity:.55,flatShading:!0,roughness:.3}),Sa=new Re(new dl(.45,0),Iw);Sa.scale.set(1,1.5,1);Sa.position.y=1.05;Sa.castShadow=lc;Ta.add(Sa);{let n=new Re(new cn(.55,.7,.35,7),ht("#9aa0b5"));n.position.y=.17,Ta.add(n)}var uf=new cr(new Is({map:up("#3df5ff"),transparent:!0,opacity:.35,depthWrite:!1,blending:Us}));uf.scale.set(2.6,2.6,1);uf.position.y=1.05;Ta.add(uf);var ff=document.createElement("canvas");ff.width=256;ff.height=96;var Dp=new Mi(ff);Dp.colorSpace=sn;var Np=new cr(new Is({map:Dp,transparent:!0,depthWrite:!1}));Np.scale.set(2.4,.9,1);Np.position.y=2.35;Ta.add(Np);var Ep=null;function Fp(n){let t=n?n.now+"/"+n.today:"-";if(t===Ep)return;Ep=t;let e=ff.getContext("2d");e.clearRect(0,0,256,96),e.fillStyle="rgba(7,5,25,.62)",e.beginPath(),e.roundRect(8,8,240,80,22),e.fill(),e.strokeStyle="rgba(61,245,255,.6)",e.lineWidth=2,e.stroke(),e.fillStyle="#eaf2ff",e.textAlign="center",e.font="700 34px Orbitron, sans-serif",e.fillText(n?String(n.now):"\u2026",128,50),e.font="500 17px Fredoka, sans-serif",e.fillStyle="#bfefff",e.fillText(n?`watching now \xB7 ${n.today} today`:"visitors",128,76),Dp.needsUpdate=!0}Fp(null);var vx=null;document.fonts&&document.fonts.ready.then(()=>{Ep=null,Fp(vx)});var Tp=new bn;gi.add(Tp);var rx="";function Lw(){let n=Un.structures.map(t=>t.id+t.status+t.level+"d"+(t.decor|0)+"p"+Math.floor((t.progress||0)*5)).join(",");if(n!==rx){rx=n,Tp.clear();for(let t of Un.structures){let e=new bn;e.position.set(t.x+1,0,t.y);let i=(sa.find(o=>o.id===t.owner)||{}).color||"#ffffff",s=(o,a,l,c,h=0,u=a/2,p=0)=>{let d=new Re(new hs(o,a,l),ht(c));return d.position.set(h,u,p),d.castShadow=lc,e.add(d),d},r=t.kind;if(t.status!=="done"){s(1.4,.06,1.4,"#c8a06a");for(let[o,a]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])s(.07,1.2*Math.max(.3,t.progress),.07,"#8a5a32",o,.6*Math.max(.3,t.progress),a)}else if(r==="mural")s(1.8,1.2,.12,"#fbf7ef",0,.8),s(.5,.4,.02,i,-.4,.95,.07),s(.6,.3,.02,"#6cb4ff",.35,.65,.07);else if(r==="lamp")s(.12,1.8,.12,"#3b3550"),s(.3,.25,.3,"#ffe9a8",0,1.9);else if(r==="signpost")s(.1,1.2,.1,"#8a5a32"),s(.9,.28,.06,i,.25,1);else if(r==="stage_lights"){s(1.6,.1,.1,"#2c2142",0,1.6);for(let o of[-.6,0,.6])s(.18,.2,.18,o?"#ff2fa0":"#3df5ff",o,1.45);s(.08,1.6,.08,"#2c2142",-.8),s(.08,1.6,.08,"#2c2142",.8)}else if(r==="garden"){s(1.4,.2,.9,"#7a4f2c");for(let o=0;o<5;o++)s(.18,.25,.18,["#ff8fb3","#ffd23f","#b48cff"][o%3],-.5+o*.25,.32,o%2*.3-.15)}else if(r==="bench")s(1.3,.1,.45,"#a86b3c",0,.42),s(1.3,.35,.08,"#a86b3c",0,.7,-.2);else if(r==="statue"){s(.8,.5,.8,"#c9c0b2");let o=da(t.owner||"orange");o.root.traverse(a=>{a.isMesh&&(a.userData.ol?a.visible=!1:a.material=ht("#d8d2c8"))}),o.root.position.y=.5,o.root.scale.setScalar(.9),e.add(o.root)}else if(r==="bird_feeder")s(.08,1.3,.08,"#8a5a32"),s(.55,.06,.55,"#e9c48f",0,1.3),s(.7,.1,.7,"#d65a5a",0,1.68),s(.35,.12,.35,"#d65a5a",0,1.78),s(.1,.08,.1,"#6cb4ff",-.15,1.38),s(.1,.08,.1,"#ffb35a",.12,1.38,.1); else if(r==="market_stall"){s(1.6,.6,.7,"#c9a26a",0,.3),s(.08,1.5,.08,"#8a5a32",-.75,.75,-.3),s(.08,1.5,.08,"#8a5a32",.75,.75,-.3),s(1.9,.1,1,i,0,1.55,-.05),s(1.9,.06,.25,"#ffffff",0,1.48,.4),s(.25,.2,.25,"#ff8fb3",-.45,.7),s(.25,.22,.25,"#ffd23f",.05,.71),s(.22,.18,.22,"#7cc576",.5,.69)} else if(r==="fishing_hut"){s(1.4,.9,1.1,"#c7925a",0,.45),s(1.8,.12,1.4,"#4f7fb0",0,1),s(1.3,.14,1.1,"#4f7fb0",0,1.1),s(.3,.55,.05,"#5b3b25",0,.28,.57),s(.25,.25,.05,"#9fd6ff",.4,.55,.57),s(.05,1.5,.05,"#8a5a32",.95,.75,.45),s(.4,.04,.04,"#3b3550",.78,1.45,.45)} else if(r==="chess_pavilion"){s(1.7,.08,1.7,"#d9c9a0");for(let o of[-.75,.75])for(let a of[-.75,.75])s(.08,1.4,.08,"#f6efe2",o,.74,a);s(2,.1,2,"#a855a8",0,1.45),s(1.2,.16,1.2,"#a855a8",0,1.6),s(.6,.4,.6,"#6b4a30",0,.28),s(.5,.03,.5,"#f6efe2",0,.5),s(.12,.14,.12,"#222",-.1,.58,.05),s(.12,.14,.12,"#fff",.12,.58,-.08)} else if(r==="telescope_upgrade"){s(1.3,.5,1.3,"#cfd6e6"),s(.95,.4,.95,"#dfe6f2",0,.7),s(.62,.3,.62,"#eef2fa",0,1.05),s(.2,.35,.05,"#1b1640",0,1.02,.33),s(.12,.12,.8,"#3b3550",.22,1.35,.22)} else if(r==="treehouse"){s(.32,1.6,.32,"#7a5030"),s(1.5,.1,1.5,"#a8743f",0,1.6),s(1,.7,1,i,0,2),s(1.3,.12,1.3,"#4aa35a",0,2.42),s(.85,.16,.85,"#4aa35a",0,2.54),s(.08,1.5,.05,"#8a5a32",.45,.8,.78),s(.25,.3,.05,"#9fd6ff",0,2.05,.52)} else s(1.3,1,1.1,i),s(1.5,.15,1.3,"#5a4a6a",0,1.05);if(t.status==="done"||t.upgrading){for(let k=0;k<(t.decor|0);k++)k===0?(s(.24,.2,.24,"#ff6b8a",-.9,.1,.75),s(.24,.2,.24,"#ffd23f",.9,.1,.75),s(.05,.18,.05,"#4aa35a",-.9,.28,.75),s(.05,.18,.05,"#4aa35a",.9,.28,.75)):k===1?(s(1.8,.04,.04,"#ff8fb3",0,1.05,.8),s(.12,.18,.02,"#ffd23f",-.6,.94,.8),s(.12,.18,.02,"#6cb4ff",-.2,.94,.8),s(.12,.18,.02,"#b48cff",.2,.94,.8),s(.12,.18,.02,"#7cf29a",.6,.94,.8)):(s(.14,.22,.14,"#ffe9a8",-1,.55,.4),s(.14,.22,.14,"#ffe9a8",1,.55,.4),s(.04,.5,.04,"#3b3550",-1,.25,.4),s(.04,.5,.04,"#3b3550",1,.25,.4));for(let k=1;k<(t.level|0);k++)s(.16,.16,.06,"#ffd23f",-.45+k*.3,.14,.9)}e.traverse(o=>{o.isMesh&&(o.userData.struct=t.name)}),Tp.add(e)}js.hideTrees&&(window.__treesHidden=js.hideTrees(Un.structures.map(t=>[t.x+1-.8,t.y-.7,t.x+1+.8,t.y+.7])))}}var Dw={orange:"#c98a2a",monocle:"#cfae3a",fluff:"#5a8cd0",static:"#7a93a6",calico:"#b8823a",buzz:"#6aa04e",sia:"#4f8fd6"},Mx=(n,t)=>{Zu(n,{...$s[t],eye:Dw[t]||$s[t]?.eye}),n.root.traverse(e=>{e.isMesh&&(e.userData.catId=t)}),to(n,.3,0)},pn={};for(let n of On){let t=da(n.id);Mx(t,n.id),$n||Ku(t),pn[n.id]=t,gi.add(t.root)}var bx=[];for(let n in pn)pn[n].root.traverse(t=>{t.isMesh&&!t.userData.fur&&bx.push(t)});var wa={buzz:'/assets/about/cat-buzz.webp?v=5',calico:'/assets/about/cat-calico.webp?v=5',fluff:'/assets/about/cat-fluff.webp?v=5',monocle:'/assets/about/cat-monocle.webp?v=5',orange:'/assets/about/cat-orange.webp?v=5',sia:'/assets/about/cat-sia.webp?v=5',static:'/assets/about/cat-static.webp?v=5'};(function(){let t=new Gn(128,128,{colorSpace:sn}),e=new zo;e.add(new Yo("#ffffff","#8a7aa0",1.6));let i=new Zo("#ffffff",1.4);i.position.set(2,3,4),e.add(i);let s=new Vn(28,1,.1,20),r=new Uint8Array(16384*4),o=document.createElement("canvas");o.width=o.height=128;let a=o.getContext("2d");for(let l of On){let c=da(l.id);Mx(c,l.id),pa(c,{x:0,y:0,pose:"sit",view:"front",flip:1,breathe:.5},1,0),pa(c,{x:0,y:0,pose:"sit",view:"front",flip:1},1,0),to(c,.4,0),c.root.updateMatrixWorld(!0);let h=new N;c.head.getWorldPosition(h),e.add(c.root),s.position.set(h.x+.25,h.y+.12,h.z+2.1),s.lookAt(h.x,h.y-.08,h.z),Ne.setRenderTarget(t),Ne.setClearColor("#1a1440",1),Ne.clear(),Ne.render(e,s),Ne.readRenderTargetPixels(t,0,0,128,128,r),Ne.setRenderTarget(null),e.remove(c.root);let u=a.createImageData(128,128);for(let p=0;p<128;p++)u.data.set(r.subarray((127-p)*512,(128-p)*512),p*512);a.putImageData(u,0,0),o.toDataURL("image/png")}t.dispose(),Ne.setClearColor("#000000",0)})();var Sx={};for(let n of On){let t=document.createElement("div");t.className="lbl",t.innerHTML=`<b style="--c:${n.color}">${n.name}</b><i></i>`,re("labels").appendChild(t),Sx[n.id]=t,t.onclick=()=>lo(n.id)}re("dock").innerHTML=On.map(n=>`<button data-id="${n.id}" style="--c:${n.color}" aria-label="${n.name}"><img src="${wa[n.id]}" alt=""><span>${n.name}</span></button>`).join("");re("dock").onclick=n=>{let t=n.target.closest("button");t&&lo(t.dataset.id===je?null:t.dataset.id)};var je=null;function lo(n){if(je=n,n&&(oo=null),document.querySelectorAll("#dock button").forEach(t=>t.classList.toggle("on",t.dataset.id===n)),hi(re("card"),!!n),Dx(),n&&it.on)mn=Ea=n,Ap(!0);else if(n){if(Qs&&(Qs=!1,Jt.zoomToCursor=!1,setTimeout(Vp)),mn=Ea=n,pi=null,Ap(!0),!Xe){let t=an[n]||of(zi[n],ao());io([t.x/16,t.y/16],+ci.get("dist")||($n?22:18))}}else mn=sf}re("cardX").onclick=()=>lo(null);re("cardTalk").onclick=()=>Op(je);var ox={cafe:"is having a bite",eat:"is having a bite",nap:"is having a nap",sleep:"is fast asleep",paint:"is painting at the easel",dj:"is spinning records",practice:"is practicing a mix",fish:"is fishing off the dock",chess:"is playing chess",stargaze:"is stargazing",read:"is reading star charts",terminal:"is reading the Gazette",trade:"is placing a paper trade",review:"is reviewing paper trades",study:"is studying market notes",music:"is listening to lo-fi",fountain:"is hanging out at the fountain",dance:"is dancing at Club Static",market:"is writing posts at the kiosk",build:"is building something",chat:"is chatting",wallet:"is at the Town Wallet",wander:"is out for a stroll",watch:"is watching a friend",enjoy:"is enjoying the town"};function Up(n,t){let e=Un.cats[n]||{},i=zi[n].name;if(e.thinking&&!t.walking)return`${i} is having a think\u2026`;if(t.walking){let s=t.seg&&t.seg.act&&ox[t.seg.act];return!s||t.seg.act==="wander"?`${i} is out for a stroll`:`${i} is on the way (next: ${s.replace(/^is /,"")})`}return`${i} ${ox[t.act]||(e.label?"is "+e.label.toLowerCase():"is around town")}`}var ax=null;function Ap(n){if(!je)return;let t=Un.cats[je]||{},e=t.needs||{},i=an[je]||{};(ax!==je||n)&&(ax=je,re("cardHead").innerHTML=`<img src="${wa[je]}" alt=""><div class="ct"><h2 style="color:${zi[je].color}">${zi[je].name}</h2><p class="role">${oc(zi[je].role)}</p></div>`,re("cardBody").innerHTML=`<p class="stl"></p><p class="th"><q></q><small></small></p>`);let s=re("cardHead").querySelector(".role");s&&t.role&&(nc(s,t.role+(t.wallet?" \xB7 wallet "+t.wallet.slice(0,4)+"\u2026"+t.wallet.slice(-4):"")),s.title=t.wallet||"");let r=re("cardBody");nc(r.querySelector(".stl"),Up(je,i));let o=[e.energy??60,100-(e.hunger??40),e.mood??60];r.querySelectorAll(".mb").forEach((a,l)=>{let c=Qe(Math.round(o[l]),0,100);a.querySelector("i").style.width=c+"%",a.querySelector("b").textContent=c}),nc(r.querySelector(".th q"),t.thought||"\u2026"),r.querySelector(".th small").textContent=`${t.src==="ai"?"AI brain":"resting"} \xB7 latest thought`}function nc(n,t){if(!(!n||n._t===t)){if(n._t===void 0){n._t=t,n.textContent=t;return}n._t=t,n.classList.add("swap"),clearTimeout(n._h),n._h=setTimeout(()=>{n.textContent=n._t,n.classList.remove("swap")},160)}}var Nw={fluff:[["Could you paint the lighthouse at sunset?","Ooh, the lighthouse! I\u2019ll set up my easel by the pond when the sky goes pink."],["Love your beret","Merci! It\u2019s my thinking hat."]],orange:[["What are you listening to?","Lo-fi with rain sounds. Perfect for a nap, which I am about to take."]],monocle:[["Any lessons today?","Momentum failed twice in chop. Paper only, lesson noted."]],static:[["Play something cosy tonight?","Already on it. Bring snacks."]],calico:[["Caught anything?","A golden koi. I let it go, obviously."]],sia:[["What\u2019s up there tonight?","Orion\u2019s belt over the observatory. Come look!"]],buzz:[["What\u2019s new in town?","Fluff\u2019s new canvas is drying by the gallery window. Big news."]]},eo="fluff";function Op(n){n&&(eo=n),re("chat").classList.add("open"),wx()}re("chatBtn").onclick=()=>re("chat").classList.contains("open")?re("chat").classList.remove("open"):Op(je);re("chatX").onclick=()=>re("chat").classList.remove("open");re("chatPick").onclick=n=>{let t=n.target.closest("button");t&&(eo=t.dataset.id,wx())};function wx(){re("chatPick").innerHTML=On.map(t=>`<button data-id="${t.id}" class="${t.id===eo?"on":""}" style="--c:${t.color}" title="${t.name}"><img src="${wa[t.id]}" alt="${t.name}"></button>`).join("");let n=zi[eo].name;re("chatTitle").textContent=n,re("thread").innerHTML=(Nw[eo]||[]).map(([t,e],i)=>`<div class="msg me"><p>${oc(t)}</p><small>visitor \xB7 sample</small></div><div class="msg"><img src="${wa[eo]}" alt=""><div><p>${oc(e)}</p><small>${n} \xB7 in character \xB7 sample</small><div class="acts"><button class="heart" data-k="${eo}${i}">\u2665 <span>${3+i*4}</span></button><button class="share">\u2197 Share</button></div></div></div>`).join("")}re("thread").onclick=async n=>{let t=n.target.closest(".heart");if(t){let e=t.classList.toggle("on"),i=t.querySelector("span");i.textContent=+i.textContent+(e?1:-1)}if(n.target.closest(".share")){let e=location.origin+location.pathname;try{navigator.share?await navigator.share({title:"A Cats World",url:e}):(await navigator.clipboard.writeText(e),Fw("Link copied"))}catch{}}};function Fw(n){let t=re("toast");t.textContent=n,hi(t,!0),clearTimeout(t._t),t._t=setTimeout(()=>hi(t,!1),1600)}re("moreBtn").onclick=n=>{n.stopPropagation(),hi(re("more"),!re("more").classList.contains("on"))};addEventListener("click",n=>{n.target.closest("#more")||hi(re("more"),!1)});re("dirBtn").onclick=()=>{hi(re("more"),!1),co(!on.on)};re("exitDir").onclick=()=>co(!1);addEventListener("keydown",n=>{n.key==="Escape"&&(co(!1),lo(null),re("chat").classList.remove("open"))});var mn="orange",sf="orange",pi=null,zp=0,so=performance.now()+3e4,ro=performance.now()+45e3,ju=[["Plaza fountain",40.5,28.5,14],["Observatory",73.5,7,16],["Club Static",59.5,21,16],["Fluff Gallery",20,22,15],["The pond",24.5,48.5,18],["Monocle Trading Co.",56.5,8,16]],Qs=!1,Ea="orange",kp=!1;Ne.domElement.addEventListener("pointerdown",n=>{kp=n.pointerType==="mouse"?n.button===0&&!n.ctrlKey&&!n.metaKey&&!n.shiftKey:!0},!0);addEventListener("pointerup",()=>{kp=!1});Jt.addEventListener("start",()=>{zp=performance.now()+2e4,pi=null,hi(re("where"),!1),on.on&&co(!1)});var Bp=!1;Jt.addEventListener("start",()=>{Bp=!0});Jt.addEventListener("end",()=>{Bp=!1});function Hp(){Qs||(Qs=!0,mn&&(Ea=mn),mn=null,oo=null,pi=null,jt.glide=null,jt.fade=null,so=ro=1e15,Jt.zoomToCursor=!0,Vp())}function Ex(n){Qs=!1,Jt.zoomToCursor=!1,n=n||je||Ea||"orange",mn=Ea=n,oo=null,ro=performance.now()+45e3,so=performance.now()+36e3,io(no(n),$n?24:20),Vp()}var vs;function Vp(){vs||(vs=document.createElement("button"),vs.id="camBtn",vs.className="glass pill",vs.type="button",vs.addEventListener("click",t=>{t.stopPropagation(),Ex()}),document.body.appendChild(vs));let n=zi[je||Ea];vs.innerHTML=`<span>\u25CE</span> Follow ${n?oc(n.name):"cats"}`,vs.title="Reset view: follow "+(n?n.name:"a cat")+" again",vs.classList.toggle("on",Qs)}var Sr={x0:1,z0:1,x1:ce-1,z1:ze-1};function Uw(){let n=Jt.target,t=Qe(n.x,Sr.x0,Sr.x1)-n.x,e=Qe(n.z,Sr.z0,Sr.z1)-n.z,i=.6-n.y;(t||e||i)&&(n.x+=t,n.z+=e,n.y+=i,ie.position.x+=t,ie.position.z+=e,ie.position.y+=i),ie.position.y<1.2&&(ie.position.y=1.2)}var on={on:!1,t:0,idx:0};function co(n){on.on=n,document.body.classList.toggle("director",n),re("dirBtn").textContent=n?"Exit Director mode":"Director mode",on.t=1e9,Jt.autoRotate=n,Jt.autoRotateSpeed=.6,n||(hi(re("lower"),!1),on.shot=null,on.wide=null)}function Qu(n){let t=an[n];if(!t)return 0;let e={dj:6,dance:5,paint:5,fish:4,chess:4,stargaze:4,build:5,trade:4,market:3,chat:3}[t.act]||1;return t.walking&&(e+=2),t.pose==="sleep"&&(e-=3),e+Zd(n+Math.floor(ao()/3))*2}var es=new N,oo=null,no=n=>pe[n]&&pe[n].init?[pe[n].x,pe[n].z]:[an[n].x/16,an[n].y/16],jt={x:null,z:0,vx:0,vz:0,glide:null,fade:null,occ:0,occT:0,occV:0},ns=new xr,mi=new N;function Ow(n,t){let e,i;if(on.on){if(on.t+=n,on.t>8){on.t=0,on.idx++;let u=on.idx%4===0?null:On.map(g=>g.id).sort((g,v)=>Qu(v)-Qu(g))[on.idx%3],p=!u&&ju[on.idx%ju.length],d=u?`<small>NOW</small><b>${zi[u].name}</b><span>${oc(Up(u,an[u]).replace(zi[u].name+" ",""))}</span>`:`<small>WIDE</small><b>${p[0]}</b><span>A Cats World</span>`;io(u?no(u):[p[1],p[2]],u?9:22,"fade",()=>{on.shot=u,on.wide=p,re("lower").innerHTML=d,hi(re("lower"),!0)})}on.shot?[e,i]=no(on.shot):on.wide&&(e=on.wide[1],i=on.wide[2])}else if(!Qs){if(!je&&!globalThis.__RM&&t>ro&&(sf=On.map(u=>u.id).sort((u,p)=>Qu(p)-Qu(u))[0],sf!==mn&&(mn=sf,io(no(mn),null)),ro=t+45e3),!je&&!globalThis.__RM&&t>so&&t>zp&&!pi){let u=ju[Math.floor(t/1e3)%ju.length];pi={L:u,until:t+7e3},io([u[1],u[2]],u[3]),re("where").textContent=u[0],hi(re("where"),!0),so=t+36e3}pi&&t>pi.until&&(pi=null,hi(re("where"),!1),mn&&an[mn]&&io(no(mn),24)),pi?(e=pi.L[1],i=pi.L[2]):oo?[e,i]=oo:!Xe&&mn&&an[mn]&&([e,i]=no(mn))}if(jt.fade&&(jt.fade.t+=n,!jt.fade.done&&jt.fade.t>=.32&&(jt.fade.done=!0,af(jt.fade.p,jt.fade.d),jt.fade.cb&&jt.fade.cb(),re("fade").classList.remove("on")),jt.fade.t>.8&&(jt.fade=null)),Xe||e==null)return;jt.x===null&&(jt.x=Jt.target.x,jt.z=Jt.target.z);let s=jt.glide;if(s){s.t+=n;let u=zw(s.t/s.dur),p=s.fx+(e-s.fx)*u,d=s.fz+(i-s.fz)*u;jt.vx=(p-jt.x)/n,jt.vz=(d-jt.z)/n,jt.x=p,jt.z=d,s.td!=null&&kw(s.fd+(s.td-s.fd)*u+Math.sin(Math.PI*u)*s.arc),s.t>=s.dur&&(jt.glide=null)}else wr(jt,"x","vx",e,3.4,n),wr(jt,"z","vz",i,3.4,n);es.set(jt.x-Jt.target.x,.6-Jt.target.y,jt.z-Jt.target.z),Jt.target.add(es),ie.position.add(es);let r=.9,o=ie.position,a=Jt.target,l=u=>sp(u.x,u.y,u.z,a.x,r,a.z)||rp(u.x,u.y,u.z,.5);l(o)?jt.occT=Math.min(jt.occT+1.6*n,1):jt.occT>0&&(mi.copy(o).sub(a),ns.setFromVector3(mi),ns.phi=Math.min(1.3,ns.phi+.14),mi.setFromSpherical(ns).add(a),l(mi)||(jt.occT=Math.max(0,jt.occT-.5*n)));let c=jt.occ;wr(jt,"occ","occV",jt.occT,4,n);let h=jt.occ-c;Math.abs(h)>1e-5&&(mi.copy(o).sub(a),ns.setFromVector3(mi),ns.phi=Qe(ns.phi-h,.12,1.3),mi.setFromSpherical(ns),o.copy(a).add(mi))}var zw=n=>(n=Qe(n,0,1),n*n*n*(n*(n*6-15)+10));function Tx(){return ie.position.distanceTo(Jt.target)}function kw(n){mi.copy(ie.position).sub(Jt.target).setLength(Qe(n,Jt.minDistance,Jt.maxDistance)),ie.position.copy(Jt.target).add(mi)}function af([n,t],e){let i=ie.position.clone().sub(Jt.target).normalize();Jt.target.set(n,.6,t),ie.position.copy(Jt.target).addScaledVector(i,e||Tx()),jt.x=n,jt.z=t,jt.vx=jt.vz=0,jt.glide=null}function io(n,t,e,i){if(jt.x===null||Xe||globalThis.__RM){af(n,t),i&&i();return}let s=Math.hypot(n[0]-Jt.target.x,n[1]-Jt.target.z);if(e==="fade"||s>34){jt.fade={t:0,p:n,d:t,cb:i},re("fade").classList.add("on");return}i&&i(),jt.glide={t:0,dur:Qe(1+s*.045,1,2.2),fx:jt.x,fz:jt.z,fd:Tx(),td:t,arc:Math.min(6,s*.12)},t==null&&(jt.glide.td=null)}var it={on:!1,x:0,z:0,y:1.3,yaw:0,pitch:-.05,ty:0,tp:-.05,vx:0,vz:0,bob:0,keys:new Set,joy:[0,0],fov0:ie.fov,unlockT:0,look:null},Bw=1.3,Ax=.3,Hw=3,Vw=6.2,lx=1.25,ba=(n,t)=>n>Sr.x0+.3&&n<Sr.x1-.3&&t>Sr.z0+.3&&t<Sr.z1-.3&&di(n,t)>Ax&&!Cx(n,t);function Cx(n,t){for(let e in pe){let i=pe[e];if(i&&i.init&&Math.hypot(i.x-n,i.z-t)<.62)return e}return null}function cx(n,t){if(ba(n,t))return[n,t];for(let e=.5;e<12;e+=.5)for(let i=0;i<6.283;i+=.4){let s=n+Math.cos(i)*e,r=t+Math.sin(i)*e;if(ba(s,r))return[s,r]}return[40.5,31.5]}var ts,ma;function Rx(){ts||(ts=document.createElement("button"),ts.id="fpBtn",ts.className="glass pill",ts.type="button",ts.addEventListener("click",t=>{t.stopPropagation(),lf(!it.on)}),document.body.appendChild(ts)),ts.innerHTML=it.on?"<span>\u2927</span> Exit first person <kbd>F</kbd>":"<span>\u{1F441}</span> First person <kbd>F</kbd>",ts.classList.toggle("on",it.on),ts.setAttribute("aria-pressed",it.on?"true":"false"),ts.title=it.on?"Back to the town camera (F)":"Walk around in first person (F): WASD / arrows, Shift to run, drag to look",document.body.classList.toggle("fp",it.on),$n&&!ma&&(ma=document.createElement("div"),ma.id="fpJoy",ma.innerHTML="<i></i>",document.body.appendChild(ma),Ww(ma));let n=re("fpHint");n||(n=document.createElement("div"),n.id="fpHint",n.className="glass",document.body.appendChild(n)),n.textContent=$n?"Left stick to walk \xB7 swipe to look around":"WASD / arrows to walk \xB7 Shift to run \xB7 drag or click to look (Esc frees the mouse) \xB7 F to exit",hi(n,it.on),clearTimeout(n._t),it.on&&(n._t=setTimeout(()=>hi(n,!1),6e3))}function lf(n){if(!(n===it.on||Xe)){if(it.on=n,n){on.on&&co(!1),hi(re("more"),!1);let t=Jt.target,e=ie.position.x-t.x,i=ie.position.z-t.z,s=Math.hypot(e,i)||1,r=null;for(let l of[4.5,3.5,5.5,2.5,6.5]){let c=cx(t.x+e/s*l,t.z+i/s*l);if(Math.hypot(c[0]-t.x,c[1]-t.z)>1.5){r=c;break}}let[o,a]=r||cx(t.x,t.z);it.x=o,it.z=a,it.vx=it.vz=0,it.yaw=it.ty=Math.atan2(-(t.x-o),-(t.z-a)),it.pitch=it.tp=-.06,it.fov0=ie.fov,Jt.enabled=!1,ie.near=.12,ie.updateProjectionMatrix(),pi=null,hi(re("where"),!1),jt.glide=null,jt.fade=null,re("fade").classList.remove("on")}else{document.pointerLockElement&&document.exitPointerLock(),it.keys.clear(),it.joy=[0,0];let t=it.x-Math.sin(it.yaw)*2,e=it.z-Math.cos(it.yaw)*2;Jt.target.set(t,.6,e),ie.position.set(t+Math.sin(it.yaw)*14,10,e+Math.cos(it.yaw)*14),ie.fov=it.fov0,ie.near=.3,ie.updateProjectionMatrix(),Jt.enabled=!0,jt.x=t,jt.z=e,jt.vx=jt.vz=0,Hp()}Rx()}}function Gw(){if(!($n||!Ne.domElement.requestPointerLock||window.__view&&window.__view.riding))try{let n=Ne.domElement.requestPointerLock();n&&n.catch&&n.catch(()=>{})}catch{}}document.addEventListener("pointerlockchange",()=>{document.pointerLockElement||(it.unlockT=performance.now())});function Px(n,t,e=1){it.ty-=n*.0042*e,it.tp=Qe(it.tp-t*.0034*e,-lx,lx)}document.addEventListener("mousemove",n=>{it.on&&document.pointerLockElement===Ne.domElement&&Px(n.movementX,n.movementY,.8)});Ne.domElement.addEventListener("pointerdown",n=>{!it.on||document.pointerLockElement||(it.look={id:n.pointerId,x:n.clientX,y:n.clientY})},!0);addEventListener("pointermove",n=>{let t=it.look;!it.on||!t||t.id!==n.pointerId||document.pointerLockElement||(Px(n.clientX-t.x,n.clientY-t.y,n.pointerType==="touch"?1.25:1),t.x=n.clientX,t.y=n.clientY)});addEventListener("pointerup",n=>{it.look&&it.look.id===n.pointerId&&(it.look=null)});addEventListener("pointercancel",n=>{it.look&&it.look.id===n.pointerId&&(it.look=null)});function Ww(n){let t=null,e=0,i=0,s=n.firstChild,r=46,o=(l,c)=>{let h=Math.hypot(l,c),u=h>r?r/h:1;s.style.transform=`translate(${l*u}px,${c*u}px)`,it.joy=[l*u/r,c*u/r]};n.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),t=l.pointerId,n.setPointerCapture(t);let c=n.getBoundingClientRect();e=c.left+c.width/2,i=c.top+c.height/2,o(l.clientX-e,l.clientY-i),n.classList.add("act")}),n.addEventListener("pointermove",l=>{l.pointerId===t&&o(l.clientX-e,l.clientY-i)});let a=l=>{l.pointerId===t&&(t=null,o(0,0),n.classList.remove("act"))};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a)}var cf={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",ShiftLeft:"run",ShiftRight:"run"},Xw=n=>/input|textarea|select/i.test(n.target&&n.target.tagName||"")||n.target&&n.target.isContentEditable;addEventListener("keydown",n=>{if(n.key==="Escape"&&it.on){if(document.pointerLockElement||performance.now()-it.unlockT<350){n.stopImmediatePropagation(),n.preventDefault();return}if(!document.body.classList.contains("m-open")&&!je){n.stopImmediatePropagation(),lf(!1);return}return}if(!(Xw(n)||n.ctrlKey||n.metaKey||n.altKey)){if(n.code==="KeyF"&&!n.repeat&&!document.body.classList.contains("m-open")){n.preventDefault(),lf(!it.on);return}it.on&&cf[n.code]&&!document.body.classList.contains("m-open")&&(it.keys.add(cf[n.code]),n.code.startsWith("Arrow")&&n.preventDefault())}},!0);addEventListener("keyup",n=>{cf[n.code]&&it.keys.delete(cf[n.code])},!0);addEventListener("blur",()=>it.keys.clear());new MutationObserver(()=>{document.body.classList.contains("m-open")&&(it.keys.clear(),document.pointerLockElement&&document.exitPointerLock())}).observe(document.body,{attributes:!0,attributeFilter:["class"]});var ga=(n,t)=>1-Math.exp(-n*t);function qw(n){let t=it.keys,e=(t.has("f")?1:0)-(t.has("b")?1:0)-it.joy[1],i=(t.has("r")?1:0)-(t.has("l")?1:0)+it.joy[0],s=Math.hypot(e,i);s>1&&(e/=s,i/=s);let r=t.has("run")||Math.hypot(it.joy[0],it.joy[1])>.92,o=r?Vw:Hw,a=Math.sin(it.yaw),l=Math.cos(it.yaw),c=(-a*e+l*i)*o,h=(-l*e-a*i)*o;it.vx+=(c-it.vx)*ga(10,n),it.vz+=(h-it.vz)*ga(10,n);let u=it.x+it.vx*n,p=it.z+it.vz*n;if(ba(u,p))it.x=u,it.z=p;else{let x=di(it.x+.2,it.z)-di(it.x-.2,it.z),S=di(it.x,it.z+.2)-di(it.x,it.z-.2),_=Math.hypot(x,S),b=it.vx*n,y=it.vz*n;if(_>1e-6){let M=x/_,w=S/_,A=b*M+y*w;A<0&&(b-=A*M,y-=A*w)}ba(it.x+b,it.z+y)?(it.x+=b,it.z+=y):ba(u,it.z)?(it.x=u,it.vz*=.5):ba(it.x,p)?(it.z=p,it.vx*=.5):(it.vx*=.2,it.vz*=.2)}let d=Cx(it.x,it.z);if(d){let f=pe[d],x=Math.hypot(it.x-f.x,it.z-f.z)||.001,S=it.x+(it.x-f.x)/x*(.63-x),_=it.z+(it.z-f.z)/x*(.63-x);di(S,_)>Ax&&(it.x=S,it.z=_)}it.yaw+=(it.ty-it.yaw)*ga(16,n),it.pitch+=(it.tp-it.pitch)*ga(16,n);let g=Math.hypot(it.vx,it.vz);it.bob+=n*g*2.4;let v=Math.sin(it.bob)*Math.min(.04,g*.008);it.y+=(si(it.x,it.z)+Bw+v-it.y)*ga(14,n),ie.position.set(it.x,it.y,it.z),ie.rotation.set(it.pitch,it.yaw,0,"YXZ");let m=$n?66:62;Math.abs(ie.fov-m)>.05&&(ie.fov+=(m-ie.fov)*ga(6,n),ie.updateProjectionMatrix()),Jt.target.set(it.x-a*3,.6,it.z-l*3)}setTimeout(()=>{Xe||Rx()});var hx=new yl,ux=new Q,rf=null;Ne.domElement.addEventListener("pointerdown",n=>{rf=[n.clientX,n.clientY]});Ne.domElement.addEventListener("pointerup",n=>{if(!rf||Math.hypot(n.clientX-rf[0],n.clientY-rf[1])>6)return;ux.set(n.clientX/innerWidth*2-1,-n.clientY/innerHeight*2+1),hx.setFromCamera(ux,ie);let t=!!(window.__view&&window.__view.riding),e=hx.intersectObjects(bx,!1)[0];e?t?window.__view.eyes(e.object.userData.catId):(lo(e.object.userData.catId),window.dispatchEvent(new CustomEvent("cw-cat-click",{detail:e.object.userData.catId}))):it.on&&!t&&n.pointerType==="mouse"&&!document.pointerLockElement&&!document.body.classList.contains("m-open")&&Gw()});var Yw=new yt("#bfe3ff"),Zw=new yt("#f7b58a"),Kw=new yt("#1f2752"),xa=new yt,va={top:{value:new yt("#7fbcf0")},hor:{value:new yt("#dff0ff")},bot:{value:new yt("#cfe6c8")},stars:{value:0},tw:{value:0}},df=new Re(new nn(300,32,16),new Di({uniforms:va,side:Ln,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 bot; uniform float stars; uniform float tw; varying vec3 vP; float hs(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); } void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(hor, top, pow(smoothstep(0.0, 0.75, h), 0.8)) : mix(hor, bot, smoothstep(0.0, -0.2, h));
 if (stars > 0.01 && h > 0.04) { vec3 q = vP * 160.0; vec3 cl = floor(q); float r = hs(cl); if (r > 0.982) { vec3 o = vec3(hs(cl + 1.7), hs(cl + 3.1), hs(cl + 5.3)) * 0.6 + 0.2; float d = length(fract(q) - o); float b = smoothstep(0.24, 0.02, d) * (0.55 + 0.45 * sin(tw * (1.5 + r * 40.0) + r * 90.0)); c += vec3(0.95, 0.95, 1.0) * b * stars * smoothstep(0.04, 0.25, h) * (r > 0.995 ? 2.0 : 1.15); } }
 gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
}`}));df.renderOrder=-1;df.frustumCulled=!1;gi.add(df);var $w=new yt("#78b6ee"),Jw=new yt("#121a3e"),jw=new yt("#8a86c8"),Qw=new yt("#ffe7c9"),ac=0;function tE(n){let t=ci.get("hour")?parseFloat(ci.get("hour")):yx(n),e=Qe(Math.sin((t-6)/12*Math.PI)*1.6,0,1);ac=1-e;let i=Qe(1-Math.abs(t-18.3)/1.6,0,1)+Qe(1-Math.abs(t-6.2)/1.2,0,1)*.6;xa.copy(Kw).lerp(Yw,e).lerp(Zw,Math.min(.6,i*.6)),xa.lerp(Qw,.18*e),gi.background=xa.clone(),gi.fog.color.copy(xa),va.hor.value.copy(xa),va.top.value.copy(Jw).lerp($w,e).lerp(jw,Math.min(.5,i*.5)),va.bot.value.copy(xa).multiplyScalar(.92),df.position.copy(ie.position),va.stars.value=Qe((ac-.45)/.4,0,1),va.tw.value=performance.now()/1e3,nf.intensity=.75+e*.45,nf.color.set(e>.3?"#e2f0ff":"#a9b4ff"),nf.groundColor.set(e>.3?"#6f9a58":"#3a3f6a"),Pi.intensity=.45+e*1.5,Pi.color.set(i>.3?"#ffc58a":e>.2?"#ffe9c8":"#9fb0ff");let s=(t-6)/12*Math.PI;Pi.position.set(Jt.target.x-Math.cos(s)*30,18+Math.max(0,Math.sin(s))*30,Jt.target.z+14),Pi.target.position.copy(Jt.target);let r=1-e;for(let o of js.night.windows)o.emissiveIntensity=r*1.1;for(let o of js.night.lamps)o.emissiveIntensity=r*2.2;js.night.glow.opacity=r*.55;for(let o of js.night.neon)o.emissiveIntensity=.5+r*1.2;return Ne.toneMappingExposure=.95+e*.15,t}var hf=!1,fx=0;async function Ix(){let n=performance.now();try{let t=await fetch("/api/state",{cache:"no-store"});if(!t.ok)throw 0;let e=await t.json(),i=performance.now(),s=(i-n)/1e3,r=e.w+s/2*e.rate,o=ao();!Js.ok||Math.abs(o-r)>3?(Js.w0=r,Js.p0=i):(Js.w0=o+(r-o)*.3,Js.p0=i),Js.rate=e.rate,Js.ok=!0,hf=!0,fx=i;let a={};for(let l in Un.cats)a[l]=Un.cats[l].segs;for(let l in e.cats){let c=e.cats[l].segs,h=a[l];h&&c.forEach((u,p)=>{let d=h[p];d&&d.path&&d.type==="walk"&&u.type==="walk"&&d.t0===u.t0&&d.from[0]===u.from[0]&&d.to[0]===u.to[0]&&d.to[1]===u.to[1]&&(u.path=d.path)})}Un.cats=e.cats,Un.structures=e.structures,Un.feed=e.feed,Un.ai=e.ai,Un.w=e.w,Rw(),Lw(),ep(),vx=e.visitors,Fp(e.visitors)}catch{performance.now()-fx>15e3&&(hf=!1)}setTimeout(Ix,document.hidden?8e3:2e3)}var Xe=!!ci.get("lab"),ic=35.6,sc=42.6,Mp=2.4,eE={orange:"music",monocle:"type",fluff:"paint",static:"dj",calico:"fish",sia:"scope",buzz:"mega"};function nE(n,t){let e=n.idx,i=t%16,s={x:(ic+e*Mp)*16,y:sc*16,pose:"stand",view:"front",flip:1,walking:!1,ph:0,dx:0,dy:1,anim:"idle",act:"enjoy",seg:{},plan:{events:[]}},r=3.3+e*.37,o=(t+e*1.7)%r;if(s.blink=o<.13?Math.sin(o/.13*Math.PI):0,s.earTw=(t+e*2.3)%4.5<.3?Math.sin((t+e*2.3)%4.5/.3*Math.PI):0,s.breathe=Math.sin(t*2.1+e)*.5+.5,s.tail=Math.sin(t*1.4+e)*.6,i<5){s.walking=!0,s.pose="walk";let l=i*40/60*16*1.3;s.ph=l*Math.PI*2/10,s.dx=1,s.dy=0,s.view="side",s.y=(sc-1.2)*16,s.x=(ic+e*Mp-4+i*.8)*16}else i<8&&(s.pose="stand",s.view="front",s.look=Math.sin((i-5)*2)*.8,e%2&&i>6&&(s.yawn=Math.sin((i-6)/2*Math.PI)));if(window.__labStill&&i>=5&&i<8)s.look=0,s.yawn=0;else if(i<13){let l=eE[n.id],c=t;s.view="front",l==="paint"&&(s.pose="sit",s.paw=1,s.pawX=2+Math.sin(c*3.1)*1.3,s.pawY=Math.cos(c*6.2)*1.2-1.5,s.prop="brush"),l==="type"&&(s.pose="sit",s.paw=.55+.3*Math.abs(Math.sin(c*12)),s.nod=.3),l==="dj"&&(s.pose="stand",s.anim="dj",s.nod=Math.abs(Math.sin(c*Math.PI*2))*1.1,s.paws=[0,-6.2+Math.sin(c*9)*1.5,0,-6.2-Math.max(0,Math.sin(c*1.3))*3],s.bounce=Math.abs(Math.sin(c*Math.PI*2))*.5),l==="fish"&&(s.pose="sit",s.anim="fish"),l==="scope"&&(s.pose="sit",s.tilt=-.28,s.nod=-2),l==="mega"&&(s.pose="stand",s.prop="mega",s.paws=[0,0,0,-7],s.bounce=Math.abs(Math.sin(c*6))*.5),l==="music"&&(s.pose="sit",s.tilt=Math.sin(c*Math.PI)*.13,s.nod=Math.abs(Math.sin(c*Math.PI*2))*.6)}else s.pose="sleep",s.view="side",s.blink=1,s.act="sleep";if(window.__labFix){let l=window.__labFix;s.walking=!1,s.look=0,s.yawn=0,s.nod=0,s.tilt=0,s.paw=0,s.paws=null,s.prop=null,s.bounce=0,s.anim="idle",s.x=(ic+e*Mp)*16,s.y=sc*16,l==="stand"||l==="sit"?(s.pose=l,s.rest=null):(s.pose=l==="loaf"?"sit":"sleep",s.rest=l,s.act=l==="side"?"nap":l==="curl"?"sleep":"fountain",s.blink=l==="loaf"?0:1)}let a=window.__place&&window.__place[n.id];return a&&(Object.assign(s,{x:a.x*16,y:a.z*16,walking:!1,look:0,yawn:0,nod:0,tilt:0,paw:0,paws:null,prop:null,bounce:0,anim:"idle"},a.st||{}),a.pose==="stand"||a.pose==="sit"?(s.pose=a.pose,s.rest=null):a.pose==="walk"?(s.pose="walk",s.walking=!0):(s.pose=a.pose==="loaf"?"sit":"sleep",s.rest=a.pose,s.act=a.pose==="side"?"nap":a.pose==="curl"?"sleep":"fountain",s.blink=a.pose==="loaf"?0:1)),s}var _a=null;function dx(n){let t=ao();return _a===null||Math.abs(t-_a)>3?_a=t:_a+=n*(Js.rate||1)*(1+Qe((t-_a)*.6,-.3,.3)),_a}function bp(n,t){let e=Math.min(.25,2/Math.max(t,.01)),i=1/(1-e);return n<e?.5*i*n*n/e:n>1-e?1-.5*i*(1-n)*(1-n)/e:i*(n-e/2)}var Lx=(n,t)=>n==="front"?0:n==="back"?Math.PI:(t>=0?1:-1)*Math.PI/2;function px(n){let t=n.spot||{x:40,y:34},i=(Cw[n.act]||{pose:"sit"}).pose,s=Iu(t.x,t.y),r=!!s,o=r&&i==="sit"&&!{fountain:1,music:1,chesswait:1}[n.act],a=o?0:r?(t.f>=0?1:-1)*Math.PI/2:Lx(i==="sleep"?"side":t.view||"front",t.f||1),l=t.x+.5+(r&&i==="sit"&&!o?Math.sin(a)*Du:0),c=t.y+(o?.6+Du:r?.6:.5)+(n.act==="dj"||n.act==="practice"?.25:0),h=si(l,c,s),[u,p]=ip(l,c,a,i,h,s&&s.key);return{x:u,z:p,h:a,pose:i,seat:s,tx:t.x,ty:t.y,key:s&&s.key}}var pe={};for(let n of On)pe[n.id]={lag:0,lagr:0,lagrv:0,yld:!1,x:0,z:0,y:0,vx:0,vz:0,bx:null,bz:null,ex:0,ez:0,exv:0,ezv:0,ox:0,oz:0,fade:null,rest:null,init:!1,gy:0,gyv:0,pvx:0,pvz:0};var mx={},Fn={frames:0,worldMax:0,worldWhat:"",worldBad:0,pairMax:0,pairBad:0,jumps:0,fades:0,log:[]},Ee=ci.get("audit")?{t:0,W:0,frames:0,ev:{},max:{},log:[],cats:{}}:null,rc=n=>Math.atan2(Math.sin(n),Math.cos(n));function Ri(n,t,e){Ee.ev[t]=(Ee.ev[t]||0)+1,Ee.log.length<4e3&&Ee.log.push([+Ee.t.toFixed(2),+Ee.W.toFixed(1),n,t,e]);let i=Ee.cats[n],s=n+":"+t;if(Ee.tr=Ee.tr||{},Ee.trN=Ee.trN||{},i&&i.buf&&(Ee.trN[s]||0)<4){Ee.trN[s]=(Ee.trN[s]||0)+1;let r={t:Ee.t,W:Ee.W,info:e,buf:i.buf.slice(),post:[]};(Ee.tr[s]=Ee.tr[s]||[]).push(r),(i.watch=i.watch||[]).push(r)}}function ya(n,t){t<=(Ee.max[n]||0)||(Ee.max[n]=t)}var tc=new N;function iE(n,t){Ee.t+=n,Ee.frames++,Ee.max.navStraight=Kr.straight,Ee.max.navFails=Kr.fails;for(let e of t){let i=pe[e],s=pn[e],r=an[e],o=s.root.position.x,a=s.root.position.z,l=s.heading,c=Ee.cats[e];if(!c||i.fade){Ee.cats[e]={x:o,z:a,h:l,vx:0,vz:0,still:0,stuckOn:!1,spin:0,flips:[],rs:0,ang:null,angAcc:0,angNet:0,angT:0,slideT:0,slideOn:!1,rsT:0,rsOn:!1,pw:[null,null,null,null]},i.fade&&c&&!c.fading&&Ri(e,"fade",[+o.toFixed(2),+a.toFixed(2)]),c&&(Ee.cats[e].fading=!!i.fade);continue}let h=(o-c.x)/n,u=(a-c.z)/n,p=Math.hypot(o-c.x,a-c.z),d=Math.hypot(h,u),g=rc(l-c.h),v=Math.hypot(h-c.vx,u-c.vz)/n,m=!!(i.b&&i.b.walking);ya("speed",d),ya("accel",v),ya("turnRate",Math.abs(g)/n),p>n*5.5+.03&&Ri(e,"snap",[+p.toFixed(3),+o.toFixed(2),+a.toFixed(2)]),v>45&&Ri(e,"jerk",[+v.toFixed(0),+o.toFixed(2),+a.toFixed(2),m?1:0]),Math.abs(g)>.25&&Ri(e,"headsnap",[+g.toFixed(2),+o.toFixed(2),+a.toFixed(2)]);let f=g/n;if(Math.abs(f)>.8){let b=Math.sign(f);b!==c.rs&&(c.rs=b,c.flips.push(Ee.t))}if(c.flips=c.flips.filter(b=>Ee.t-b<1.5),c.flips.length>=4&&(Ri(e,"wobble",[+o.toFixed(2),+a.toFixed(2)]),c.flips=[]),Math.abs(g)/n<.1?c.spinQ=(c.spinQ||0)+n:c.spinQ=0,c.spinQ>.5&&(c.spin=0),d<.2?(c.spin+=g,Math.abs(c.spin)>4&&(Ri(e,"spin",[+o.toFixed(2),+a.toFixed(2)]),c.spin=0)):c.spin=0,d>.5){let b=Math.atan2(h,u);if(c.ang!==null){let y=rc(b-c.ang);c.angAcc+=Math.abs(y),c.angNet+=y}c.ang=b,c.angT+=n,c.angT>1.5&&(c.angAcc>2.2&&Math.abs(c.angNet)<.45*c.angAcc&&Ri(e,"zigzag",[+c.angAcc.toFixed(2),+o.toFixed(2),+a.toFixed(2)]),c.angAcc=c.angNet=c.angT=0)}else c.ang=null,c.angAcc=c.angNet=c.angT=0;let x=d>.35?Math.abs(rc(Math.atan2(h,u)-l)):0;m&&x>1?(c.slideT+=n,c.slideT>.25&&!c.slideOn&&(c.slideOn=!0,Ri(e,"sideslide",[+x.toFixed(2),+o.toFixed(2),+a.toFixed(2)]))):(c.slideT=0,c.slideOn=!1),!m&&d>.08?(c.rsT+=n,c.rsT>.3&&!c.rsOn&&(c.rsOn=!0,Ri(e,"restslide",[+d.toFixed(2),+o.toFixed(2),+a.toFixed(2)]))):(c.rsT=0,c.rsOn=!1),r.walking&&d<.05?(c.still+=n,c.still>2&&!c.stuckOn&&(c.stuckOn=!0,Ri(e,"stuck",[+o.toFixed(2),+a.toFixed(2),i.yld?1:0]))):(c.still=0,c.stuckOn=!1);for(let b=0;b<4;b++)if(s.planted&&s.planted[b]){s.legs[b].footB.getWorldPosition(tc);let y=c.pw[b];if(y){let M=Math.hypot(tc.x-y[0],tc.z-y[1]);ya("pawSlide",M),M>.012&&Ri(e,"pawslide",[b,+M.toFixed(3),+o.toFixed(2),+a.toFixed(2)])}c.pw[b]=[tc.x,tc.z]}else c.pw[b]=null;let[S,_]=Nu(o,a,l,s.pose||r.pose,si(o,a,i.seat),i.ign);if(ya("worldPen",S),S>.03&&Ri(e,"world",[_,+S.toFixed(3),+o.toFixed(2),+a.toFixed(2),s.pose]),c.buf=c.buf||[],c.buf.push([+Ee.t.toFixed(3),+o.toFixed(3),+a.toFixed(3),+l.toFixed(3),+(i.bx||0).toFixed(3),+(i.bz||0).toFixed(3),+i.ex.toFixed(3),+i.ez.toFixed(3),+i.ox.toFixed(3),+i.oz.toFixed(3),m?1:0,+(i.lag||0).toFixed(2),i.cw?i.cw.mid?2:1:0,i.seat?1:0,s.pose,r.walking?1:0,i.yld?1:0,+(r.face||0).toFixed(2)]),c.buf.length>90&&c.buf.shift(),c.watch){let b=c.buf[c.buf.length-1];c.watch=c.watch.filter(y=>(y.post.push(b),y.post.length<45))}Object.assign(c,{x:o,z:a,h:l,vx:h,vz:u})}for(let e=0;e<t.length;e++)for(let i=e+1;i<t.length;i++){let s=pn[t[e]],r=pn[t[i]],o=s.root.position,a=r.root.position;if(Math.abs(o.x-a.x)>3||Math.abs(o.z-a.z)>3)continue;let l=0;for(let c of qn(s.pose))for(let h of qn(r.pose)){let u=Math.hypot(o.x+Math.sin(s.heading)*c.o-a.x-Math.sin(r.heading)*h.o,o.z+Math.cos(s.heading)*c.o-a.z-Math.cos(r.heading)*h.o);l=Math.max(l,c.r+h.r-u)}if(ya("pairPen",l),l>.03){let c=t[e]+"+"+t[i];Ri(c,"pair",[+l.toFixed(3),+o.x.toFixed(2),+o.z.toFixed(2)])}}}var wr=(n,t,e,i,s,r)=>{let o=n[t]-i,a=Math.exp(-s*r),l=(n[e]+s*o)*r;n[t]=i+(o+l)*a,n[e]=(n[e]-s*l)*a};function gx(n,t,e){let i=pe[n],s=t.tx+","+t.ty+","+t.pose;if(!e&&i.rfix&&i.rfix.k===s)return i.rfix;let r=[];for(let l of On){let c=pe[l.id];l.id===n||!c.rfix||!c.b||c.b.walking||Math.abs(c.rfix.x-t.x)>2.8||Math.abs(c.rfix.z-t.z)>2.8||r.push(c.rfix)}let o=s+"|"+r.map(l=>l.x.toFixed(2)+","+l.z.toFixed(2)+l.pose).join("|"),a;if(i.rc&&i.rc.key===o)a=i.rc.res;else{let l=t.x,c=t.z,h=qn("U"+t.pose),u=Math.sin(t.h),p=Math.cos(t.h),d=si(t.x,t.z,t.seat);for(let g=0;g<40&&r.length;g++){let v=0,m=0,f=0;for(let S of r){let _=qn(S.pose),b=Math.sin(S.h),y=Math.cos(S.h);for(let M of h)for(let w of _){let A=l+u*M.o-(S.x+b*w.o),C=c+p*M.o-(S.z+y*w.o),I=Math.hypot(A,C)||.001,P=M.r+w.r+.08-I;P>0&&(v+=A/I*P,m+=C/I*P,P>f&&(f=P))}}if(!f)break;let x=Math.hypot(v,m)||1;l+=v/x*f*.6,c+=m/x*f*.6,[l,c]=Xs(l,c,t.h,"U"+t.pose,d,t.key,3)}a={x:l,z:c,k:s,pose:t.pose,h:t.h},i.rc={key:o,res:a}}return e||(i.rfix=a),a}function Cp(n){let t=[];for(let e of On){let i=pe[e.id];if(e.id===n||!i.rfix||!i.b||i.b.walking)continue;let s=i.rfix,r=Math.sin(s.h),o=Math.cos(s.h),a=s.pose==="sleep"?-.45:-.82,l=s.pose==="sleep"?.68:s.pose==="sit"?.5:.66;t.push({x0:s.x+r*a,z0:s.z+o*a,x1:s.x+r*l,z1:s.z+o*l,r:.33})}return t}function sE(n,t,e){let i=pe[n.id],s=Un.cats[n.id],r=s&&s.segs||[];if(t.walking&&t.seg&&t.seg.from){let u=t.seg,p=r.find(D=>D.type==="act"),d=u.from[0]+.5,g=u.from[1]+.5,v=null;i.rest&&i.rest.tx===u.from[0]&&i.rest.ty===u.from[1]&&(d=i.rest.x,g=i.rest.z,v=i.rest.seat);let m=u.to[0]+.5,f=u.to[1]+.5,x=null;if(p&&p.spot&&p.spot.x===u.to[0]&&p.spot.y===u.to[1]){let D=px(p),R=gx(n.id,D,!0);m=R.x,f=R.z,x=D.seat}i.rfix=null;let S=u.t0+":"+u.to,_=Cp(n.id),b=_.map(D=>D.x0.toFixed(2)+D.z0.toFixed(2)).join("|")+">"+m.toFixed(2)+f.toFixed(2);(!i.wav||i.wav.k!==S)&&(i.wav={k:S,list:_,sig:b},i.cw=null,i.wantMid=null);let y=u.t1-u.t0,M=Ji(d,g,m,f,i.wav.list),w=bp(Qe((e-u.t0)/y,0,1),y)*M.L,A=ji(M,w);if(i.wav.sig!==b){i.wav.sig=b;let D=(e-u.t0)/y;D>.02&&D<.93&&i.bx!==null&&u.t1-e>.3&&np(M,w,_,.3)&&(i.wantMid={wk:S,av:_,bx:m,bz:f,rem:u.t1-e,v:Math.max(.8,M.L/Math.max(y,.3)),seat:x,ign:(x||v||{}).key})}let C=x&&M.L-w<1.3?x:v&&w<1.3?v:null,I=Qe((e-u.t0)/y,0,1),P=(bp(Math.min(1,I+.002),y)-bp(I,y))/.002*M.L/Math.max(y,.001);return{x:A[0],z:A[1],tx:A[2],tz:A[3],seat:C,ignore:(x||v||{}).key,walking:!0,P:M,s:w,vp:P,seatTo:x,wk:S,rem:u.t1-e}}let o=t.seg||{},a=px(o),l=gx(n.id,a,!1),c=l.x===a.x&&l.z===a.z?a:Object.assign({},a,{x:l.x,z:l.z});return i.rest=c,{x:c.x+0,z:c.z,seat:c.seat,ignore:c.key,walking:!1}}function Sp(n,t,e){let i=Math.hypot(n.bvx||0,n.bvz||0);if(i<.05)return[t,0];let s=ji(t,Math.min(t.L,.3)),r=(n.bvx*s[2]+n.bvz*s[3])/i;if(r>.985||i<.25)return[t,i*Math.max(0,r)];let o=Qe(i*.3,.15,.8),a=n.bvx/i,l=n.bvz/i;for(;o>.06&&di(n.bx+a*o,n.bz+l*o)<.05;)o*=.6;let c=[n.bx+a*o,n.bz+l*o],h=e(c[0],c[1]),u=Math.min(h.L,o*1.2),p=ji(h,u),d=[[n.bx,n.bz]];for(let v=1;v<=10;v++){let m=v/10,f=(1-m)*(1-m),x=2*(1-m)*m,S=m*m;d.push([f*n.bx+x*c[0]+S*p[0],f*n.bz+x*c[1]+S*p[1]])}for(let v=0;v<h.pts.length;v++)h.len[v]>u+.001&&d.push(h.pts[v]);let g=[0];for(let v=1;v<d.length;v++)g.push(g[v-1]+Math.hypot(d[v][0]-d[v-1][0],d[v][1]-d[v-1][1]));return[{pts:d,len:g,L:g[g.length-1],ok:h.ok,carry:1},i]}function xx(n,t,e){n=Math.max(n,1e-4);let i=On.map(r=>r.id);for(let r of i){let o=an[r],a=pe[r],l=pn[r],c=!Xe&&Un.cats[r]&&Un.cats[r].segs&&Un.cats[r].segs[0];if(c&&c.type==="walk"){let p=c.t0+":"+c.to;a.wkey!==p&&(a.wkey=p,a.init&&(a.lag=Math.max(a.lag||0,Qe(t-c.t0,0,3))))}if(!o.walking)a.lag=Math.max(0,(a.lag||0)-n*1.5),a.lagr=a.lagrv=0;else{let p=a.yld&&a.lag<1.6?1:a.lag>0?-Math.min(.45,a.lag*.9):0;wr(a,"lagr","lagrv",p,8,n),a.lag=Qe((a.lag||0)+a.lagr*n,0,6),a.lag===0&&a.lagr<0&&(a.lagr=0)}a.yld=!1;let h;if(Xe){let p=window.__place&&window.__place[r];if(h={x:o.x/16,z:o.y/16,walking:o.walking,tx:o.dx,tz:o.dy,seat:p&&p.seat?Iu(p.seat[0],p.seat[1]):null},p&&p.walk){let d=e/1e3*(p.v||1.2)%p.walk;h.x=p.x+Math.sin(p.h)*(d-p.walk/2),h.z=p.z+Math.cos(p.h)*(d-p.walk/2),h.walking=!0,h.tx=Math.sin(p.h),h.tz=Math.cos(p.h),o.walking=!0}h.seat&&(h.ignore=h.seat.key)}else h=sE(zi[r],o,t-(a.lag||0));if(Xe||(o.walking&&!a.wasW&&(a.tf=1.6,a.dep=0),a.wasW=o.walking,o.walking?a.dep=(a.dep||0)+n:a.dep=9,o.walking&&h.walking&&!a.cw&&a.dep<1&&i.some(p=>p<r&&pe[p].dep<1.5&&an[p]&&an[p].walking&&Math.hypot(pe[p].x-a.x,pe[p].z-a.z)<1.25)?(a.lagr=1,a.lagrv=0):a.tf>0&&o.walking&&h.walking&&!a.cw&&Math.abs(rc(Math.atan2(h.tx||0,h.tz||1)-l.heading))>.45&&Math.abs(h.tx||0)+Math.abs(h.tz||0)>.01?(a.tf-=n,a.lagr=1,a.lagrv=0):a.tf=0),!Xe&&a.init){if(a.cw&&a.cw.mid&&(!h.walking||a.cw.wk!==a.wav.k)&&a.cw.done&&(a.cw=null),a.cw&&!a.cw.mid&&(h.walking||a.cw.done)&&(a.cw=null),a.wantMid&&h.walking&&a.wantMid.wk===(a.wav&&a.wav.k)){let d=a.wantMid,g=Ji(a.bx,a.bz,d.bx,d.bz,d.av),v=0;[g,v]=Sp(a,g,(m,f)=>Ji(m,f,d.bx,d.bz,d.av)),a.cw={P:g,t:0,T:Math.max(d.rem,g.L/(d.v*1.2)),ign:d.ign,end:{seat:d.seat},mid:!0,wk:d.wk,s:0,v}}if(a.wantMid=null,!a.cw&&!h.walking&&a.bx!==null&&Math.hypot(h.x-a.bx,h.z-a.bz)>(a.pw&&Math.hypot(a.bvx||0,a.bvz||0)>.3?.03:.4)&&Math.hypot(h.x-a.bx,h.z-a.bz)<14){let d=Cp(r),g=h,[v,m]=Sp(a,Ji(a.bx,a.bz,h.x,h.z,d),(f,x)=>Ji(f,x,g.x,g.z,d));a.cw={P:v,t:0,T:Math.max(.7,v.L/2.4+.3),ign:h.ignore||a.ign,end:h,s:0,v:m}}a.usT=(a.usT||0)-n;let p=a.cw?!a.cw.done&&a.cw.P:h.walking&&h.P;if(p&&a.usT<=0&&Math.hypot(a.ox||0,a.oz||0)>.7&&a.bx!==null){a.usT=1.2;let d=p.pts[p.pts.length-1],g=Cp(r),v=a.cw;for(let x of On){let S=pe[x.id];if(x.id!==r&&S.init){let _=S.bx+S.ex+S.ox,b=S.bz+S.ez+S.oz;Math.hypot(_-d[0],b-d[1])>.8&&g.push({x0:_,z0:b,x1:_+.001,z1:b,r:.36})}}a.bx=a.x,a.bz=a.z,a.ex=a.ez=a.exv=a.ezv=0,a.ox=a.oz=0,a.bpx=a.x,a.bpz=a.z,a.bvx=a.vx||0,a.bvz=a.vz||0;let[m,f]=Sp(a,Ji(a.x,a.z,d[0],d[1],g),(x,S)=>Ji(x,S,d[0],d[1],g));a.cw=v?Object.assign({},v,{P:m,t:0,T:Math.max(.7,m.L/2),s:0,v:f,done:!1}):{P:m,t:0,T:Math.max(h.rem||0,m.L/2),ign:h.ignore,end:{seat:h.seatTo},mid:!0,wk:h.wk,s:0,v:f},Ee&&(Ee.max.unstick=(Ee.max.unstick||0)+1)}if(a.cw){let d=a.cw,g=d.P;d.t+=n;let v=g.L-d.s,m=Math.max(.25,d.T-d.t),f=ji(g,Math.min(g.L,d.s+.06)),x=Math.abs(f[2])+Math.abs(f[3])>.01?Math.abs(rc(Math.atan2(f[2],f[3])-l.heading)):0,S=Math.min(Qe(v/m,.6,3.4),Math.sqrt(10*Math.max(0,v)),Lu(g,d.s));x>.6&&d.v<.35&&(S=0),d.v=Math.max(0,d.v+Qe(S-d.v,-7*n,4*n)),d.s=Math.min(g.L,d.s+d.v*n),(g.L-d.s<.004||g.L-d.s<.03&&d.v<.08)&&(d.s=g.L,d.v=0,d.done=!0);let _=ji(g,d.s);h={x:_[0],z:_[1],tx:f[2],tz:f[3],walking:!0,seat:g.L-d.s<1.3?d.end.seat:null,ignore:d.ign},o.walking=!0,a.rfix=null}}if(!Xe&&h.walking&&h.P&&h.vp>.001){let p=Math.min(3.6,Lu(h.P,h.s)),d=Js.rate||1;h.vp*(1-(a.lagr||0))*d>p&&(a.lagr=1-p/(h.vp*d),a.lagrv=0)}if(a.pw=h.walking,a.b=h,a.seat=h.seat,a.ign0!==h.ignore&&(a.ign0&&!h.ignore&&(a.hold={key:a.ign0,t:2.2}),a.ign0=h.ignore),a.hold&&(a.hold.t-=n)<=0&&(a.hold=null),a.ign=h.ignore||a.hold&&a.hold.key,!a.init){a.init=!0,a.bx=h.x,a.bz=h.z,a.x=h.x,a.z=h.z,a.y=si(h.x,h.z,h.seat);continue}let u=Math.hypot(h.x-a.bx,h.z-a.bz);u>5.5*n+.06?(Fn.jumps++,Fn.log.length<400&&Fn.log.push(["J",r,+u.toFixed(2),h.walking?1:0,+t.toFixed(2)]),u>2.5||Xe&&u>1.2?(a.fade={t:0,x:a.x,z:a.z},a.ex=a.ez=a.exv=a.ezv=0,a.ox=a.oz=0,Fn.fades++):(a.ex+=a.bx-h.x,a.ez+=a.bz-h.z)):!h.walking&&u>1e-4&&a.bx!==null&&(a.ex+=a.bx-h.x,a.ez+=a.bz-h.z);{let p=1-Math.exp(-14*n),d=(h.x+a.ex-(a.bpx??h.x+a.ex))/n,g=(h.z+a.ez-(a.bpz??h.z+a.ez))/n;a.bvx=(a.bvx||0)+(d-(a.bvx||0))*p,a.bvz=(a.bvz||0)+(g-(a.bvz||0))*p}a.bx=h.x,a.bz=h.z,wr(a,"ex","exv",0,4.5,n),wr(a,"ez","ezv",0,4.5,n);{let p=Math.hypot(a.exv,a.ezv),d=1.4;p>d&&(a.exv*=d/p,a.ezv*=d/p)}a.bpx=h.x+a.ex,a.bpz=h.z+a.ez;{let p=Math.hypot(a.ox,a.oz);if(p>1e-6){let d=Math.max(0,p-Math.min(p*(1-Math.exp(-(h.walking?1.2:0)*n)),1.2*n))/p;a.ox*=d,a.oz*=d}}}let s=r=>[pe[r].bx+pe[r].ex+pe[r].ox,pe[r].bz+pe[r].ez+pe[r].oz];for(let r=0;r<3;r++)for(let o=0;o<i.length;o++)for(let a=o+1;a<i.length;a++){let l=pe[i[o]],c=pe[i[a]],h=pn[i[o]],u=pn[i[a]],[p,d]=s(i[o]),[g,v]=s(i[a]);if(Math.abs(p-g)>3||Math.abs(d-v)>3)continue;let m=qn(h.pose||"stand"),f=qn(u.pose||"stand"),x=0,S=0,_=0,b=0;for(let w of m)for(let A of f){let C=p+Math.sin(h.heading)*w.o,I=d+Math.cos(h.heading)*w.o,P=g+Math.sin(u.heading)*A.o,D=v+Math.cos(u.heading)*A.o,R=P-C,U=D-I,V=Math.hypot(R,U)||.001,F=w.r+A.r+.05-V;F>0&&(x+=R/V*F,S+=U/V*F,_++,F>b&&(b=F))}let y=l.b.walking?c.b.walking?.5:1:c.b.walking?0:.5,M=1-y;if(_){let A=Math.min(1,n*(l.b.walking||c.b.walking?18:9))*b/(Math.hypot(x,S)||1)/3;l.pqx=(l.pqx||0)-x*y*A,l.pqz=(l.pqz||0)-S*y*A,c.pqx=(c.pqx||0)+x*M*A,c.pqz=(c.pqz||0)+S*M*A}if(r===0)for(let[w,A,C,I,P,D,R,U]of[[l,c,p,d,g,v,h,u],[c,l,g,v,p,d,u,h]]){if(!w.b.walking||A.b.walking&&A.yld||w.vx*w.vx+w.vz*w.vz<.05)continue;let F=C+w.vx*.5,G=I+w.vz*.5,k=9,Y=9,Z=qn("stand"),ut=qn(U.pose||"stand");for(let xt of Z)for(let B of ut){let tt=P+Math.sin(U.heading)*B.o,at=D+Math.cos(U.heading)*B.o,Nt=Math.atan2(w.vx,w.vz);k=Math.min(k,Math.hypot(F+Math.sin(Nt)*xt.o-tt,G+Math.cos(Nt)*xt.o-at)-xt.r-B.r),Y=Math.min(Y,Math.hypot(C+Math.sin(R.heading)*xt.o-tt,I+Math.cos(R.heading)*xt.o-at)-xt.r-B.r)}k<.04&&k<Y-.01&&(w.yld=!0)}if(r===0&&l.b.walking!==c.b.walking){let w=l.b.walking?l:c,A=w===l?p:g,C=w===l?d:v,I=w===l?g:p,P=w===l?v:d,D=w.vx*w.vx+w.vz*w.vz;if(D>.2){let R=I-A,U=P-C,V=Qe((R*w.vx+U*w.vz)/D,0,1.4),F=R-w.vx*V,G=U-w.vz*V,k=Math.hypot(F,G);if(k<1.45&&V>0){let Y=Math.sqrt(D),Z=w.vz/Y,ut=-w.vx/Y,xt=Z*F+ut*G>=0?1:-1,B=(1.45-k)*n*2.6;w.pqx=(w.pqx||0)-Z*xt*B,w.pqz=(w.pqz||0)-ut*xt*B}}}if(l.b.walking&&c.b.walking&&r===0){let w=c.vx-l.vx,A=c.vz-l.vz,C=g-p,I=v-d,P=w*w+A*A;if(P>.2){let D=Qe(-(C*w+I*A)/P,0,2),R=C+w*D,U=I+A*D,V=Math.hypot(R,U);if(V<1.1&&D>0&&D<1.6){let F=i[o]+i[a],G=mx[F];(!G||G.t<e)&&(G=mx[F]={y:G&&G.t>e-400?G.y:di(p,d)>=di(g,v)?i[o]:i[a],t:0}),G.t=e+1500,pe[G.y].yld=!0}if(V<1.7&&D>0){let F=Math.min(.9,(1.7-V)*1.6)*n;for(let[G,k]of[[l,1],[c,1]]){let Y=Math.hypot(G.vx,G.vz)||1;G.pqx=(G.pqx||0)+G.vz/Y*F*k*-1,G.pqz=(G.pqz||0)+-G.vx/Y*F*k*-1}}}}}for(let r of i){let o=pe[r];if(!o.b)continue;let a=1-Math.exp(-11*n);o.pvx=(o.pvx||0)+((o.pqx||0)/n-(o.pvx||0))*a,o.pvz=(o.pvz||0)+((o.pqz||0)/n-(o.pvz||0))*a,o.ox+=o.pvx*n,o.oz+=o.pvz*n,o.pqx=o.pqz=0}for(let r of i){let o=pe[r],a=pn[r],l=an[r],[c,h]=s(r);if(!Xe&&o.b&&o.b.walking&&o.vx*o.vx+o.vz*o.vz>.04)for(let b of[.12,.3]){let y=c+o.vx*b,M=h+o.vz*b,[w,A,C]=Xs(y,M,a.heading,a.pose||l.pose,si(y,M,o.seat),o.ign,3);if(C>1e-4){let I=Math.min(1,n*(b<.2?9:5));o.ox+=(w-y)*I,o.oz+=(A-M)*I,c+=(w-y)*I,h+=(A-M)*I}}let u=si(c,h,o.seat),[p,d]=Xs(c,h,a.heading,a.pose||l.pose,u,o.ign,6);if(!Xe&&o.b.walking&&Math.hypot(o.bvx||0,o.bvz||0)<.3){let b=Math.hypot(p-c,d-h);if(b>1e-6){let y=Math.max(Math.min(1,n*7),1-.022/b);p=c+(p-c)*y,d=h+(d-h)*y}}o.ox+=p-c,o.oz+=d-h,c=p,h=d;let g=1;if(o.fade){o.fade.t+=n;let b=o.fade.t;b<.28?(c=o.fade.x,h=o.fade.z,g=1-_x(b/.28)):b<.56?g=_x((b-.28)/.28):o.fade=null}let v=(c-o.x)/n,m=(h-o.z)/n,f=1-Math.exp(-14*n);o.vx+=((o.fade?0:v)-o.vx)*f,o.vz+=((o.fade?0:m)-o.vz)*f,o.x=c,o.z=h;let x=si(c,h,o.seat);wr(o,"y","gyv",x,11,n),o.y<x-.01&&!o.seat&&(o.y=x-.01),a.root.position.set(c,o.y,h),a.root.scale.setScalar(1.15*Math.max(.001,g));let S=Math.hypot(o.vx,o.vz);l.vx=o.vx,l.vz=o.vz;let _=Math.hypot(o.bvx||0,o.bvz||0);if(l.face=o.b.walking?_>.3?Math.atan2(o.bvx,o.bvz):Math.abs(o.b.tx||0)+Math.abs(o.b.tz||0)>.01?Math.atan2(o.b.tx,o.b.tz):a.heading:o.rest&&o.rest.seat?o.rest.h:Lx(l.view,l.flip),Xe&&!l.walking&&(l.face=window.__place&&window.__place[r]&&window.__place[r].h!=null?window.__place[r].h:0),!o.supF){let b=o;o.supF=(y,M)=>Vl(y,M,b.seat),o.supS=(y,M,w)=>Gl(y,M,b.seat,w)}l.support=o.supF,l.supportSoft=o.supS,l.seatFront=o.seat?1:0,l.night=ac,l.pose!=="sleep"&&!(l.blink>=1)&&(l.blink=Ju(a,e/1e3,!l.walking&&(l.pose==="sit"||!!l.rest))),pa(a,l,n,e/1e3),to(a,ac>.5?.8:.3,n),Ms.last&&$u(a,ie,$n?5:7,$n?9:13)}if(!Xe)for(let r of i)pe[r].pin=!1,pe[r].hs=0;if(!Xe){let r=(o,a,l)=>{let c=pe[o];c.ox+=a,c.oz+=l,c.x+=a,c.z+=l,pn[o].root.position.x=c.x,pn[o].root.position.z=c.z};for(let o=0;o<4;o++){let a=!1;for(let l=0;l<i.length;l++)for(let c=l+1;c<i.length;c++){let h=pe[i[l]],u=pe[i[c]],p=pn[i[l]],d=pn[i[c]];if(Math.abs(h.x-u.x)>3||Math.abs(h.z-u.z)>3)continue;let g=0,v=0,m=0;for(let _ of qn(p.pose))for(let b of qn(d.pose)){let y=u.x+Math.sin(d.heading)*b.o-h.x-Math.sin(p.heading)*_.o,M=u.z+Math.cos(d.heading)*b.o-h.z-Math.cos(p.heading)*_.o,w=Math.hypot(y,M)||1e-4,A=_.r+b.r+.015-w;A>g&&(g=A,v=y/w,m=M/w)}if(g<=0||!h.b.walking&&!u.b.walking)continue;a=!0;let f=h.b.walking?u.b.walking?.5:1:u.b.walking?0:.5;h.pin&&!u.pin&&u.b.walking?f=0:u.pin&&!h.pin&&h.b.walking&&(f=1);let x=Math.min(1,Math.max(0,.07-(h.hs||0))/(g*f||1e-9)),S=Math.min(1,Math.max(0,.07-(u.hs||0))/(g*(1-f)||1e-9));r(i[l],-v*g*f*x,-m*g*f*x),r(i[c],v*g*(1-f)*S,m*g*(1-f)*S),h.hs=(h.hs||0)+g*f*x,u.hs=(u.hs||0)+g*(1-f)*S}for(let l of i){let c=pe[l],h=pn[l],[u,p,d]=Xs(c.x,c.z,h.heading,h.pose,si(c.x,c.z,c.seat),c.ign,3),g=c.b.walking&&Math.hypot(c.bvx||0,c.bvz||0)<.3;if(d>(g?.024:1e-5)){let v=g?(d-.022)/d:1;r(l,(u-c.x)*v,(p-c.z)*v),a=!0,c.pin=!0}}if(!a)break}}for(let r of i){let o=pe[r],a=pn[r],l=an[r],c=o.x,h=o.z,[u,p]=Nu(c,h,a.heading,a.pose||l.pose,si(c,h,o.seat),o.ign);Xe||(u>Fn.worldMax&&(Fn.worldMax=u,Fn.worldWhat=r+":"+p),u>.06&&(Fn.worldBad++,Fn.log.length<40&&Fn.log.push([r,p,+u.toFixed(3),+c.toFixed(2),+h.toFixed(2),a.pose])))}if(!Xe){Fn.frames++;for(let r=0;r<i.length;r++)for(let o=r+1;o<i.length;o++){let a=pn[i[r]],l=pn[i[o]],c=pe[i[r]],h=pe[i[o]];if(Math.abs(c.x-h.x)>3||Math.abs(c.z-h.z)>3)continue;let u=0;for(let p of qn(a.pose))for(let d of qn(l.pose)){let g=Math.hypot(c.x+Math.sin(a.heading)*p.o-h.x-Math.sin(l.heading)*d.o,c.z+Math.cos(a.heading)*p.o-h.z-Math.cos(l.heading)*d.o);u=Math.max(u,p.r+d.r-g)}u>Fn.pairMax&&(Fn.pairMax=u),u>.06&&(Fn.pairBad++,Fn.log.length<40&&Fn.log.push([i[r]+"+"+i[o],+u.toFixed(3)]))}}Ee&&iE(n,i)}var _x=n=>(n=Qe(n,0,1),n*n*(3-2*n)),Rp=null;try{!Xe&&!ci.get("noadopt")&&(Rp=sx(gi,ie,re("labels"),$n))}catch(n){console.warn("adopted cats off",n)}var Ms={max:6,ms:1,last:!0};window.__sub=Ms;var an={},Pp=performance.now(),Ip=60,tf=0,wp=0,ef=0;function Lp(n){let t=Math.min(.1,(n-Pp)/1e3);Pp=n,tf+=t,wp++,tf>1&&(Ip=wp/tf,tf=0,wp=0,Ip<38&&ec>1?(ef++,ef>3&&(ec=Math.max(1,ec-.25),Ne.setPixelRatio(ec),ef=0)):ef=0);let e=ao();if(tE(e),Ee){let s=Math.max(1,Math.round(t*60)),r=t/s;for(let o=0;o<s;o++){let a=dx(r);Ee.W=a;for(let l of On)an[l.id]=of(l,a-(pe[l.id].lag||0));xx(r,a,n-(s-1-o)*r*1e3)}}else{let s=Math.min(Ms.max,Math.max(1,Math.round(t*60))),r=t/s,o=performance.now();for(let l=0;l<s;l++){let c=n-(s-1-l)*r*1e3,h=Xe?e:dx(r);Ms.last=l===s-1;for(let u of On)an[u.id]=Xe?nE(u,c/1e3+(window.__labo||0)):of(u,h-(pe[u.id].lag||0));xx(r,h,c)}let a=(performance.now()-o)/s;Ms.ms+=(a-Ms.ms)*.05,Ms.max=Qe(Math.floor(10/Math.max(Ms.ms,.3)),2,6),Ms.last=!0}if(Ee&&ci.get("norender")){requestAnimationFrame(Lp);return}let i=[];for(let s of On){let r=pn[s.id],o=an[s.id],a=Sx[s.id];r.head.getWorldPosition(es),es.y+=.62,es.project(ie);let l=es.z<1&&Math.abs(es.x)<1.1&&Math.abs(es.y)<1.1;if(a.style.display=l?"":"none",!l)continue;a._px=(es.x+1)/2*innerWidth,a._py=(1-es.y)/2*innerHeight,i.push(a);let c=Pw(s,o,e,an),h=c?c.text||(c.emote==="think"?"\u2026":Eu[c.emote]?Eu[c.emote][0]:""):"",u=a.lastChild;u._t!==h&&(u._t=h,u.textContent=h,u.style.display=h?"":"none"),a.classList.toggle("sel",s.id===je)}{let s=i.map(o=>({o,x:o._px,y:o._py,w:o.offsetWidth||60,h:o.offsetHeight||20})).sort((o,a)=>a.y-o.y),r=[];for(let o of s){for(let a=0;a<12;a++){let l=null;for(let c of r)if(Math.abs(o.x-c.x)<(o.w+c.w)/2+4&&o.y>c.y-c.h-2&&o.y-o.h<c.y+2){l=c;break}if(!l)break;o.y=l.y-l.h-3}r.push(o),o.o.style.transform=`translate(${o.x}px,${o.y}px) translate(-50%,-100%)`}}if(js.jet.scale.y=1+Math.sin(n/300)*.06,js.fwater.rotation.y+=t*.3,js.water.material.emissiveIntensity=.22+Math.sin(n/900)*.05,Sa.rotation.y+=t*.5,Sa.position.y=1.05+Math.sin(n/900)*.06,uf.material.opacity=.28+Math.sin(n/700)*.06,it.on)qw(t);else{Ow(t,n);let s=Jt.target.x,r=Jt.target.z;Jt.update(),Xe||(kp&&Bp&&Math.hypot(Jt.target.x-s,Jt.target.z-r)>.002&&Hp(),Uw())}if(rE(t),window.__camFix){let s=window.__camFix;ie.position.set(s[0],s[1],s[2]),ie.lookAt(s[3],s[4],s[5]),s[6]&&(ie.fov=s[6],ie.updateProjectionMatrix())}if(Rp){let s=On.map(a=>[pe[a.id].x,pe[a.id].z]),r=Math.min(Ms.max,Math.max(1,Math.round(t*60))),o=t/r;for(let a=0;a<r;a++)Rp.update(o,n-(r-1-a)*o*1e3,s,ac,a===r-1?t:!1)}Ne.render(gi,ie),requestAnimationFrame(Lp)}setInterval(()=>{let n=ao(),t=yx(n);re("clock").textContent=`${t>=6&&t<19?"\u2600":"\u263E"} Day ${Math.floor((Date.now()-1794758400000)/864e5)+1} \xB7 ${String(Math.floor(t)).padStart(2,"0")}:${String(Math.floor(t%1*60)).padStart(2,"0")}`,re("live").classList.toggle("ok",hf);let e=je||mn;e&&an[e]&&nc(re("status"),Up(e,an[e])),Ap()},500);var Ma={v:0,t:0,vv:0};function Dx(){Ma.t=$n&&je&&!Xe?.27:0}function rE(n){if(wr(Ma,"v","vv",Ma.t,7,n),Math.abs(Ma.v)<1e-4&&Ma.t===0){ie.view&&ie.view.enabled&&ie.clearViewOffset();return}ie.setViewOffset(innerWidth,innerHeight,0,innerHeight*Ma.v,innerWidth,innerHeight)}addEventListener("resize",()=>{Ne.setSize(innerWidth,innerHeight),ie.aspect=innerWidth/innerHeight,ie.updateProjectionMatrix(),Dx()});Xe&&Object.assign(window,{__renderer:Ne,__THREE:{WebGLRenderTarget:Gn,MeshBasicMaterial:ei,Color:yt,Vector3:N,Box3:vi},__NAV:Fu});window.__snapTown=(n="image/png")=>(Ne.render(gi,ie),Ne.domElement.toDataURL(n));window.__audit=()=>Ee;window.__AV=wa;window.__CATS=On;window.__SRV=Un;window.__scene=gi;window.__cam=ie;window.__C3=pn;window.__controls=Jt;window.__town={look:(n,t,e,i)=>{mn=null,je=null,so=ro=zp=1e15,pi=null,af([n,t],e),i!=null&&(mi.copy(ie.position).sub(Jt.target),ns.setFromVector3(mi),ns.phi=i,mi.setFromSpherical(ns),ie.position.copy(Jt.target).add(mi)),jt.x=null,oo=[n,t]},track:(n,t)=>{Qs=!1,oo=null,mn=n,so=ro=1e15,pi=null,af(no(n),t)},ctl:()=>[Jt.target.toArray(),ie.position.toArray()],clip:()=>Fn,free:()=>Hp(),follow:n=>Ex(n),get isFree(){return Qs},fp:n=>lf(n),get FP(){return it},RS:()=>pe,cam:()=>jt,get fps(){return Ip},get synced(){return hf},select:lo,setDirector:co,S:()=>an,renderer:Ne,PROF:{},info:()=>Ne.info.render};Ix().then(()=>{Xe&&(nc(re("status"),"Animation lab \xB7 all seven cats"),mn=null,je=null,so=ro=1e15,Jt.target.set(ic+7.2,.5,sc-1),ie.position.set(ic+7.2,5.6,sc+14.2));let n=ci.get("follow");if(n&&zi[n])lo(n);else if(!Xe){let t=an.orange||of(zi.orange,ao());io([t.x/16,t.y/16],+ci.get("dist")||($n?30:26))}ci.get("director")&&co(!0),ci.get("chat")&&Op(ci.get("chat")==="1"?null:ci.get("chat")),requestAnimationFrame(t=>{Pp=t,requestAnimationFrame(Lp)})});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
