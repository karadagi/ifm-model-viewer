(()=>{var Ri={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ld=0,zc=1,Fd=2;var Hc=1,To=2,Jn=3,jt=0,Rt=1,Kt=2,hi=0,qi=1,Vc=2,Gc=3,Wc=4,Ud=5,wi=100,Nd=101,Od=102,Bd=103,kd=104,zd=200,Hd=201,Vd=202,Gd=203,io=204,ro=205,Wd=206,qd=207,Xd=208,Yd=209,jd=210,Kd=211,Zd=212,Jd=213,Qd=214,wo=0,Ao=1,Eo=2,Xi=3,Co=4,Ro=5,Po=6,Io=7,Do=0,$d=1,eh=2,pi=0,th=1,nh=2,ih=3,rh=4,sh=5,ah=6,oh=7,Ec="attached",lh="detached",qc=300,nr=301,ir=302,Lo=303,Fo=304,aa=306,Ai=1e3,Gn=1001,Dr=1002,kt=1003,Uo=1004;var rr=1005;var $t=1006,Yr=1007;var On=1008;var Bn=1009,Xc=1010,Yc=1011,jr=1012,No=1013,mi=1014,cn=1015,Kr=1016,Oo=1017,Bo=1018,Zr=1020,jc=35902,Kc=35899,Zc=1021,Jc=1022,en=1023,Lr=1026,Jr=1027,Qr=1028,oa=1029,Qc=1030,ko=1031;var zo=1033,la=33776,ca=33777,ua=33778,fa=33779,Ho=35840,Vo=35841,Go=35842,Wo=35843,qo=36196,Xo=37492,Yo=37496,jo=37808,Ko=37809,Zo=37810,Jo=37811,Qo=37812,$o=37813,el=37814,tl=37815,nl=37816,il=37817,rl=37818,sl=37819,al=37820,ol=37821,ll=36492,cl=36494,ul=36495,fl=36283,dl=36284,hl=36285,pl=36286;var Yi=2300,ji=2301,no=2302,Cc=2400,Rc=2401,Pc=2402,ch=2500;var $c=0,da=1,$r=2,uh=3200,fh=3201;var ml=0,dh=1,gi="",St="srgb",zt="srgb-linear",Is="linear",et="srgb";var Wi=7680;var Ic=519,hh=512,ph=513,mh=514,eu=515,gh=516,xh=517,bh=518,_h=519,so=35044;var tu="300 es",Tn=2e3,Ds=2001;var Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xf=1234567,Rs=Math.PI/180,Ki=180/Math.PI;function Nn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[r&255]+Gt[r>>8&255]+Gt[r>>16&255]+Gt[r>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Oe(r,e,t){return Math.max(e,Math.min(t,r))}function nu(r,e){return(r%e+e)%e}function gm(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function xm(r,e,t){return r!==e?(t-r)/(e-r):0}function Ps(r,e,t){return(1-t)*r+t*e}function bm(r,e,t,n){return Ps(r,e,1-Math.exp(-t*n))}function _m(r,e=1){return e-Math.abs(nu(r,e*2)-e)}function ym(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function vm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Sm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Mm(r,e){return r+Math.random()*(e-r)}function Tm(r){return r*(.5-Math.random())}function wm(r){r!==void 0&&(Xf=r);let e=Xf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Am(r){return r*Rs}function Em(r){return r*Ki}function Cm(r){return(r&r-1)===0&&r!==0}function Rm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Pm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Im(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),f=s((e-n)/2),d=a((e-n)/2),h=s((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":r.set(o*u,l*f,l*d,o*c);break;case"YZY":r.set(l*d,o*u,l*f,o*c);break;case"ZXZ":r.set(l*f,l*d,o*u,o*c);break;case"XZX":r.set(o*u,l*g,l*h,o*c);break;case"YXY":r.set(l*h,o*u,l*g,o*c);break;case"ZYZ":r.set(l*g,l*h,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Fn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function $e(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var En={DEG2RAD:Rs,RAD2DEG:Ki,generateUUID:Nn,clamp:Oe,euclideanModulo:nu,mapLinear:gm,inverseLerp:xm,lerp:Ps,damp:bm,pingpong:_m,smoothstep:ym,smootherstep:vm,randInt:Sm,randFloat:Mm,randFloatSpread:Tm,seededRandom:wm,degToRad:Am,radToDeg:Em,isPowerOfTwo:Cm,ceilPowerOfTwo:Rm,floorPowerOfTwo:Pm,setQuaternionFromProperEuler:Im,normalize:$e,denormalize:Fn},xe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],d=s[a+0],h=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=_;return}if(f!==_||l!==d||c!==h||u!==g){let m=1-o,p=l*d+c*h+u*g+f*_,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let v=Math.sqrt(b),T=Math.atan2(v,p*y);m=Math.sin(m*T)/v,o=Math.sin(o*T)/v}let x=o*y;if(l=l*m+d*x,c=c*m+h*x,u=u*m+g*x,f=f*m+_*x,m===1-o){let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=s[a],d=s[a+1],h=s[a+2],g=s[a+3];return e[t]=o*g+u*f+l*h-c*d,e[t+1]=l*g+u*d+c*f-o*h,e[t+2]=c*g+u*h+o*d-l*f,e[t+3]=u*g-o*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),f=o(s/2),d=l(n/2),h=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"YZX":this._x=d*u*f+c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f-d*h*g;break;case"XZY":this._x=d*u*f-c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+o+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-i)*h}else if(n>o&&n>f){let h=2*Math.sqrt(1+n-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(i+a)/h,this._z=(s+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-n-f);this._w=(s-c)/h,this._x=(i+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-o);this._w=(a-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-t;return this._w=h*a+t*this._w,this._x=h*n+t*this._x,this._y=h*i+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-s*i),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-s*f,this.z=i+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jl.copy(this).projectOnVector(e),this.sub(Jl)}reflect(e){return this.sub(Jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jl=new P,Yf=new tn,He=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],g=n[8],_=i[0],m=i[3],p=i[6],y=i[1],b=i[4],x=i[7],v=i[2],T=i[5],A=i[8];return s[0]=a*_+o*y+l*v,s[3]=a*m+o*b+l*T,s[6]=a*p+o*x+l*A,s[1]=c*_+u*y+f*v,s[4]=c*m+u*b+f*T,s[7]=c*p+u*x+f*A,s[2]=d*_+h*y+g*v,s[5]=d*m+h*b+g*T,s[8]=d*p+h*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*s,h=c*s-a*l,g=t*f+n*d+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(i*c-u*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new He;function iu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Fr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function yh(){let r=Fr("canvas");return r.style.display="block",r}var jf={};function Ur(r){r in jf||(jf[r]=!0,console.warn(r))}function vh(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Kf=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zf=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dm(){let r={enabled:!0,workingColorSpace:zt,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===et&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===et&&(i.r=Ir(i.r),i.g=Ir(i.g),i.b=Ir(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gi?Is:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[zt]:{primaries:e,whitePoint:n,transfer:Is,toXYZ:Kf,fromXYZ:Zf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:e,whitePoint:n,transfer:et,toXYZ:Kf,fromXYZ:Zf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:St}}}),r}var qe=Dm();function oi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ir(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var mr,ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Fr("canvas")),mr.width=e.width,mr.height=e.height;let i=mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=oi(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lm=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push($l(i[a].image)):s.push($l(i[a]))}else s=$l(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function $l(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ao.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fm=0,ec=new P,Ut=class r extends Xn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Gn,i=Gn,s=$t,a=On,o=en,l=Bn,c=r.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Nn(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ai:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ai:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=qc;Ut.DEFAULT_ANISOTROPY=1;var Ze=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,x=(h+1)/2,v=(p+1)/2,T=(u+d)/4,A=(f+_)/4,C=(g+m)/4;return b>x&&b>v?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=T/n,s=A/n):x>v?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=T/i,s=C/i):v<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(v),n=A/s,i=C/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this.w=Oe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this.w=Oe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oo=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Ut(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends oo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ls=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(s,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),Pa.subVectors(this.max,ys),gr.subVectors(e.a,ys),xr.subVectors(e.b,ys),br.subVectors(e.c,ys),_i.subVectors(xr,gr),yi.subVectors(br,xr),Bi.subVectors(gr,br);let t=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-Bi.z,Bi.y,_i.z,0,-_i.x,yi.z,0,-yi.x,Bi.z,0,-Bi.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-Bi.y,Bi.x,0];return!tc(t,gr,xr,br,Pa)||(t=[1,0,0,0,1,0,0,0,1],!tc(t,gr,xr,br,Pa))?!1:(Ia.crossVectors(_i,yi),t=[Ia.x,Ia.y,Ia.z],tc(t,gr,xr,br,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new P,new P,new P,new P,new P,new P,new P,new P],In=new P,Ra=new Je,gr=new P,xr=new P,br=new P,_i=new P,yi=new P,Bi=new P,ys=new P,Pa=new P,Ia=new P,ki=new P;function tc(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ki.fromArray(r,s);let o=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),u=n.dot(ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Um=new Je,vs=new P,nc=new P,At=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Um.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(vs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(nc)),this.expandByPoint(vs.copy(e.center).sub(nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ni=new P,ic=new P,Da=new P,vi=new P,rc=new P,La=new P,sc=new P,wn=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ic.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(ic);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Da),o=vi.dot(this.direction),l=-vi.dot(Da),c=vi.lengthSq(),u=Math.abs(1-a*a),f,d,h,g;if(u>0)if(f=a*l-o,d=a*o-l,g=s*u,f>=0)if(d>=-g)if(d<=g){let _=1/u;f*=_,d*=_,h=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ic).addScaledVector(Da,d),h}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),i=ni.dot(ni)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,i,s){rc.subVectors(t,e),La.subVectors(n,e),sc.crossVectors(rc,La);let a=this.direction.dot(sc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vi.subVectors(this.origin,e);let l=o*this.direction.dot(La.crossVectors(vi,La));if(l<0)return null;let c=o*this.direction.dot(rc.cross(vi));if(c<0||l+c>a)return null;let u=-o*vi.dot(sc);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class r{constructor(e,t,n,i,s,a,o,l,c,u,f,d,h,g,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,u,f,d,h,g,_,m)}set(e,t,n,i,s,a,o,l,c,u,f,d,h,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/_r.setFromMatrixColumn(e,0).length(),s=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=a*u,h=a*f,g=o*u,_=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,h=l*f,g=c*u,_=c*f;t[0]=d+_*o,t[4]=g*o-h,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=h*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,h=l*f,g=c*u,_=c*f;t[0]=d-_*o,t[4]=-a*f,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,h=a*f,g=o*u,_=o*f;t[0]=l*u,t[4]=g*c-h,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=h*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-d*f,t[8]=g*f+h,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*f+g,t[10]=d-_*f}else if(e.order==="XZY"){let d=a*l,h=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+_,t[5]=a*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=o*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nm,e,Om)}lookAt(e,t,n){let i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Si.crossVectors(n,xn),Si.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Si.crossVectors(n,xn)),Si.normalize(),Fa.crossVectors(xn,Si),i[0]=Si.x,i[4]=Fa.x,i[8]=xn.x,i[1]=Si.y,i[5]=Fa.y,i[9]=xn.y,i[2]=Si.z,i[6]=Fa.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],b=n[7],x=n[11],v=n[15],T=i[0],A=i[4],C=i[8],M=i[12],S=i[1],R=i[5],I=i[9],F=i[13],N=i[2],V=i[6],G=i[10],Q=i[14],W=i[3],z=i[7],Y=i[11],J=i[15];return s[0]=a*T+o*S+l*N+c*W,s[4]=a*A+o*R+l*V+c*z,s[8]=a*C+o*I+l*G+c*Y,s[12]=a*M+o*F+l*Q+c*J,s[1]=u*T+f*S+d*N+h*W,s[5]=u*A+f*R+d*V+h*z,s[9]=u*C+f*I+d*G+h*Y,s[13]=u*M+f*F+d*Q+h*J,s[2]=g*T+_*S+m*N+p*W,s[6]=g*A+_*R+m*V+p*z,s[10]=g*C+_*I+m*G+p*Y,s[14]=g*M+_*F+m*Q+p*J,s[3]=y*T+b*S+x*N+v*W,s[7]=y*A+b*R+x*V+v*z,s[11]=y*C+b*I+x*G+v*Y,s[15]=y*M+b*F+x*Q+v*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*l*f-i*c*f-s*o*d+n*c*d+i*o*h-n*l*h)+_*(+t*l*h-t*c*d+s*a*d-i*a*h+i*c*u-s*l*u)+m*(+t*c*f-t*o*h-s*a*f+n*a*h+s*o*u-n*c*u)+p*(-i*o*u-t*l*f+t*o*d+i*a*f-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=f*m*c-_*d*c+_*l*h-o*m*h-f*l*p+o*d*p,b=g*d*c-u*m*c-g*l*h+a*m*h+u*l*p-a*d*p,x=u*_*c-g*f*c+g*o*h-a*_*h-u*o*p+a*f*p,v=g*f*l-u*_*l-g*o*d+a*_*d+u*o*m-a*f*m,T=t*y+n*b+i*x+s*v;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=y*A,e[1]=(_*d*s-f*m*s-_*i*h+n*m*h+f*i*p-n*d*p)*A,e[2]=(o*m*s-_*l*s+_*i*c-n*m*c-o*i*p+n*l*p)*A,e[3]=(f*l*s-o*d*s-f*i*c+n*d*c+o*i*h-n*l*h)*A,e[4]=b*A,e[5]=(u*m*s-g*d*s+g*i*h-t*m*h-u*i*p+t*d*p)*A,e[6]=(g*l*s-a*m*s-g*i*c+t*m*c+a*i*p-t*l*p)*A,e[7]=(a*d*s-u*l*s+u*i*c-t*d*c-a*i*h+t*l*h)*A,e[8]=x*A,e[9]=(g*f*s-u*_*s-g*n*h+t*_*h+u*n*p-t*f*p)*A,e[10]=(a*_*s-g*o*s+g*n*c-t*_*c-a*n*p+t*o*p)*A,e[11]=(u*o*s-a*f*s-u*n*c+t*f*c+a*n*h-t*o*h)*A,e[12]=v*A,e[13]=(u*_*i-g*f*i+g*n*d-t*_*d-u*n*m+t*f*m)*A,e[14]=(g*o*i-a*_*i-g*n*l+t*_*l+a*n*m-t*o*m)*A,e[15]=(a*f*i-u*o*i+u*n*l-t*f*l-a*n*d+t*o*d)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,d=s*c,h=s*u,g=s*f,_=a*u,m=a*f,p=o*f,y=l*c,b=l*u,x=l*f,v=n.x,T=n.y,A=n.z;return i[0]=(1-(_+p))*v,i[1]=(h+x)*v,i[2]=(g-b)*v,i[3]=0,i[4]=(h-x)*T,i[5]=(1-(d+p))*T,i[6]=(m+y)*T,i[7]=0,i[8]=(g+b)*A,i[9]=(m-y)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=_r.set(i[0],i[1],i[2]).length(),a=_r.set(i[4],i[5],i[6]).length(),o=_r.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Dn.copy(this);let c=1/s,u=1/a,f=1/o;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=f,Dn.elements[9]*=f,Dn.elements[10]*=f,t.setFromRotationMatrix(Dn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Tn,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i),g,_;if(l)g=s/(a-s),_=a*s/(a-s);else if(o===Tn)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Ds)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Tn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),h=-(n+i)/(n-i),g,_;if(l)g=1/(a-s),_=a/(a-s);else if(o===Tn)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===Ds)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new P,Dn=new Te,Nm=new P(0,0,0),Om=new P(1,1,1),Si=new P,Fa=new P,xn=new P,Jf=new Te,Qf=new tn,An=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],f=i[2],d=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bm=0,$f=new P,yr=new tn,ii=new Te,Ua=new P,Ss=new P,km=new P,zm=new tn,ed=new P(1,0,0),td=new P(0,1,0),nd=new P(0,0,1),id={type:"added"},Hm={type:"removed"},vr={type:"childadded",child:null},ac={type:"childremoved",child:null},mt=class r extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new An,n=new tn,i=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Te},normalMatrix:{value:new He}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return $f.copy(e).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ua.copy(e):Ua.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Ss,Ua,this.up):ii.lookAt(Ua,Ss,this.up),this.quaternion.setFromRotationMatrix(ii),i&&(ii.extractRotation(i.matrixWorld),yr.setFromRotationMatrix(ii),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),vr.child=e,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hm),ac.child=e,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};mt.DEFAULT_UP=new P(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new P,ri=new P,oc=new P,si=new P,Sr=new P,Mr=new P,rd=new P,lc=new P,cc=new P,uc=new P,fc=new Ze,dc=new Ze,hc=new Ze,Yt=class r{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ln.subVectors(e,t),i.cross(Ln);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ln.subVectors(i,t),ri.subVectors(n,t),oc.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(ri),l=Ln.dot(oc),c=ri.dot(ri),u=ri.dot(oc),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(c*l-o*u)*d,g=(a*u-o*l)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return fc.setScalar(0),dc.setScalar(0),hc.setScalar(0),fc.fromBufferAttribute(e,t),dc.fromBufferAttribute(e,n),hc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(fc,s.x),a.addScaledVector(dc,s.y),a.addScaledVector(hc,s.z),a}static isFrontFacing(e,t,n,i){return Ln.subVectors(n,t),ri.subVectors(e,t),Ln.cross(ri).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Ln.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Sr.subVectors(i,n),Mr.subVectors(s,n),lc.subVectors(e,n);let l=Sr.dot(lc),c=Mr.dot(lc);if(l<=0&&c<=0)return t.copy(n);cc.subVectors(e,i);let u=Sr.dot(cc),f=Mr.dot(cc);if(u>=0&&f<=u)return t.copy(i);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Sr,a);uc.subVectors(e,s);let h=Sr.dot(uc),g=Mr.dot(uc);if(g>=0&&h<=g)return t.copy(s);let _=h*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Mr,o);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return rd.subVectors(s,i),o=(f-u)/(f-u+(h-g)),t.copy(i).addScaledVector(rd,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(Sr,a).addScaledVector(Mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Na={h:0,s:0,l:0};function pc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=nu(e,1),t=Oe(t,0,1),n=Oe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=pc(a,s,e+1/3),this.g=pc(a,s,e),this.b=pc(a,s,e-1/3)}return qe.colorSpaceToWorking(this,i),this}setStyle(e,t=St){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let n=Sh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return qe.workingToColorSpace(Wt.copy(this),e),Math.round(Oe(Wt.r*255,0,255))*65536+Math.round(Oe(Wt.g*255,0,255))*256+Math.round(Oe(Wt.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,i=Wt.g,s=Wt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=St){qe.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,i=Wt.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Na);let n=Ps(Mi.h,Na.h,t),i=Ps(Mi.s,Na.s,t),s=Ps(Mi.l,Na.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new ve;ve.NAMES=Sh;var Vm=0,nn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=qi,this.side=jt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=ro,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==jt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==io&&(n.blendSrc=this.blendSrc),this.blendDst!==ro&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yn=class extends nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new P,Oa=new xe,Gm=0,ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=so,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==so&&(e.usage=this.usage),e}};var Fs=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Us=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wm=0,Mn=new Te,mc=new mt,Tr=new P,bn=new Je,Ms=new Je,Ft=new P,Nt=class r extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iu(e)?Us:Fs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return mc.lookAt(e),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Je);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new At);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(bn.min,Ms.min),bn.expandByPoint(Ft),Ft.addVectors(bn.max,Ms.max),bn.expandByPoint(Ft)):(bn.expandByPoint(Ms.min),bn.expandByPoint(Ms.max))}bn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Ft.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ft));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ft.fromBufferAttribute(o,c),l&&(Tr.fromBufferAttribute(e,c),Ft.add(Tr)),i=Math.max(i,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ct(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;let c=new P,u=new P,f=new P,d=new xe,h=new xe,g=new xe,_=new P,m=new P;function p(C,M,S){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,S),d.fromBufferAttribute(s,C),h.fromBufferAttribute(s,M),g.fromBufferAttribute(s,S),u.sub(c),f.sub(c),h.sub(d),g.sub(d);let R=1/(h.x*g.y-g.x*h.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(R),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(R),o[C].add(_),o[M].add(_),o[S].add(_),l[C].add(m),l[M].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,M=y.length;C<M;++C){let S=y[C],R=S.start,I=S.count;for(let F=R,N=R+I;F<N;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let b=new P,x=new P,v=new P,T=new P;function A(C){v.fromBufferAttribute(i,C),T.copy(v);let M=o[C];b.copy(M),b.sub(v.multiplyScalar(v.dot(M))).normalize(),x.crossVectors(T,M);let R=x.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,R)}for(let C=0,M=y.length;C<M;++C){let S=y[C],R=S.start,I=S.count;for(let F=R,N=R+I;F<N;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,a=new P,o=new P,l=new P,c=new P,u=new P,f=new P;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(i,s),u.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),f.subVectors(i,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),h=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[h++]}return new ct(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sd=new Te,zi=new wn,Ba=new At,ad=new P,ka=new P,za=new P,Ha=new P,gc=new P,Va=new P,od=new P,Ga=new P,ut=class extends mt{constructor(e=new Nt,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Va.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],f=s[l];u!==0&&(gc.fromBufferAttribute(f,e),a?Va.addScaledVector(gc,u):Va.addScaledVector(gc.sub(t),u))}t.add(Va)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),zi.copy(e.ray).recast(e.near),!(Ba.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Ba,ad)===null||zi.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(sd.copy(s).invert(),zi.copy(e.ray).applyMatrix4(sd),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,v=b;x<v;x+=3){let T=o.getX(x),A=o.getX(x+1),C=o.getX(x+2);i=Wa(this,p,e,n,c,u,f,T,A,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){let y=o.getX(m),b=o.getX(m+1),x=o.getX(m+2);i=Wa(this,a,e,n,c,u,f,y,b,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,v=b;x<v;x+=3){let T=x,A=x+1,C=x+2;i=Wa(this,p,e,n,c,u,f,T,A,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){let y=m,b=m+1,x=m+2;i=Wa(this,a,e,n,c,u,f,y,b,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function qm(r,e,t,n,i,s,a,o){let l;if(e.side===Rt?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===jt,o),l===null)return null;Ga.copy(o),Ga.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Ga);return c<t.near||c>t.far?null:{distance:c,point:Ga.clone(),object:r}}function Wa(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,ka),r.getVertexPosition(l,za),r.getVertexPosition(c,Ha);let u=qm(r,e,t,n,ka,za,Ha,od);if(u){let f=new P;Yt.getBarycoord(od,ka,za,Ha,f),i&&(u.uv=Yt.getInterpolatedAttribute(i,o,l,c,f,new xe)),s&&(u.uv1=Yt.getInterpolatedAttribute(s,o,l,c,f,new xe)),a&&(u.normal=Yt.getInterpolatedAttribute(a,o,l,c,f,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Yt.getNormal(ka,za,Ha,d.normal),u.face=d,u.barycoord=f}return u}var Br=class r extends Nt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,h=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(f,2));function g(_,m,p,y,b,x,v,T,A,C,M){let S=x/A,R=v/C,I=x/2,F=v/2,N=T/2,V=A+1,G=C+1,Q=0,W=0,z=new P;for(let Y=0;Y<G;Y++){let J=Y*R-F;for(let he=0;he<V;he++){let ge=he*S-I;z[_]=ge*y,z[m]=J*b,z[p]=N,c.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[p]=T>0?1:-1,u.push(z.x,z.y,z.z),f.push(he/A),f.push(1-Y/C),Q+=1}}for(let Y=0;Y<C;Y++)for(let J=0;J<A;J++){let he=d+J+V*Y,ge=d+J+V*(Y+1),Be=d+(J+1)+V*(Y+1),Le=d+(J+1)+V*Y;l.push(he,ge,Le),l.push(ge,Be,Le),W+=6}o.addGroup(h,W,M),h+=W,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Zt(r){let e={};for(let t=0;t<r.length;t++){let n=sr(r[t]);for(let i in n)e[i]=n[i]}return e}function Xm(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function ru(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Mh={clone:sr,merge:Zt},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=Xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ns=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new P,ld=new xe,cd=new xe,wt=class extends Ns{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ki*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,ld,cd),t.subVectors(cd,ld)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wr=-90,Ar=1,co=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new wt(wr,Ar,e,t);i.layers=this.layers,this.add(i);let s=new wt(wr,Ar,e,t);s.layers=this.layers,this.add(s);let a=new wt(wr,Ar,e,t);a.layers=this.layers,this.add(a);let o=new wt(wr,Ar,e,t);o.layers=this.layers,this.add(o);let l=new wt(wr,Ar,e,t);l.layers=this.layers,this.add(l);let c=new wt(wr,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Os=class extends Ut{constructor(e=[],t=nr,n,i,s,a,o,l,c,u){super(e,t,n,i,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uo=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Os(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Br(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rt,blending:hi});s.uniforms.tEquirect.value=t;let a=new ut(i,s),o=t.minFilter;return t.minFilter===On&&(t.minFilter=$t),new co(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Un=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Km={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Bs=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ve(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ks=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=so,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qt=new P,Hr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ud=new P,fd=new Ze,dd=new Ze,Zm=new P,hd=new Te,qa=new P,xc=new At,pd=new Te,bc=new wn,zs=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ec,this.bindMatrix=new Te,this.bindMatrixInverse=new Te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Je),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qa),this.boundingBox.expandByPoint(qa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new At),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qa),this.boundingSphere.expandByPoint(qa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xc.copy(this.boundingSphere),xc.applyMatrix4(i),e.ray.intersectsSphere(xc)!==!1&&(pd.copy(i).invert(),bc.copy(e.ray).applyMatrix4(pd),!(this.boundingBox!==null&&bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ec?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;fd.fromBufferAttribute(i.attributes.skinIndex,e),dd.fromBufferAttribute(i.attributes.skinWeight,e),ud.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=dd.getComponent(s);if(a!==0){let o=fd.getComponent(s);hd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Zm.copy(ud).applyMatrix4(hd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Vr=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},qn=class extends Ut{constructor(e=null,t=1,n=1,i,s,a,o,l,c=kt,u=kt,f,d){super(null,a,o,l,c,u,i,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},md=new Te,Jm=new Te,Hs=class r{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Te)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Te;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Jm;md.multiplyMatrices(o,t[s]),md.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qn(t,e,e,en,cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Vr),this.bones.push(a),this.boneInverses.push(new Te().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ei=class extends ct{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new Te,gd=new Te,Xa=[],xd=new Je,Qm=new Te,Ts=new ut,ws=new At,Vs=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Je),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),xd.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new At),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),ws.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),e.ray.intersectsSphere(ws)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Er),gd.multiplyMatrices(n,Er),Ts.matrixWorld=gd,Ts.raycast(e,Xa);for(let a=0,o=Xa.length;a<o;a++){let l=Xa[a];l.instanceId=s,l.object=this,t.push(l)}Xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qn(new Float32Array(i*this.count),i,this.count,Qr,cn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_c=new P,$m=new P,e0=new He,Xt=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=_c.subVectors(n,t).cross($m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_c),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||e0.getNormalMatrix(e),i=this.coplanarPoint(_c).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new At,t0=new xe(.5,.5),Ya=new P,Ci=class{constructor(e=new Xt,t=new Xt,n=new Xt,i=new Xt,s=new Xt,a=new Xt){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],g=s[8],_=s[9],m=s[10],p=s[11],y=s[12],b=s[13],x=s[14],v=s[15];if(i[0].setComponents(c-a,h-u,p-g,v-y).normalize(),i[1].setComponents(c+a,h+u,p+g,v+y).normalize(),i[2].setComponents(c+o,h+f,p+_,v+b).normalize(),i[3].setComponents(c-o,h-f,p-_,v-b).normalize(),n)i[4].setComponents(l,d,m,x).normalize(),i[5].setComponents(c-l,h-d,p-m,v-x).normalize();else if(i[4].setComponents(c-l,h-d,p-m,v-x).normalize(),t===Tn)i[5].setComponents(c+l,h+d,p+m,v+x).normalize();else if(t===Ds)i[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);let t=t0.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ya.x=i.normal.x>0?e.max.x:e.min.x,Ya.y=i.normal.y>0?e.max.y:e.min.y,Ya.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hn=new Te,Vn=new Ci,fo=class r{constructor(){this.coordinateSystem=Tn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Hn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Vn.setFromProjectionMatrix(Hn,i.coordinateSystem,i.reversedDepth),Vn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Hn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Vn.setFromProjectionMatrix(Hn,i.coordinateSystem,i.reversedDepth),Vn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Hn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Vn.setFromProjectionMatrix(Hn,i.coordinateSystem,i.reversedDepth),Vn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Hn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Vn.setFromProjectionMatrix(Hn,i.coordinateSystem,i.reversedDepth),Vn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Hn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Vn.setFromProjectionMatrix(Hn,i.coordinateSystem,i.reversedDepth),Vn.containsPoint(e))return!0}return!1}clone(){return new r}};function yc(r,e){return r-e}function n0(r,e){return r.z-e.z}function i0(r,e){return e.z-r.z}var Dc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},ln=new Te,r0=new ve(1,1,1),bd=new Ci,s0=new fo,ja=new Je,Vi=new At,As=new P,_d=new P,a0=new P,vc=new Dc,qt=new ut,Ka=[];function o0(r,e,t=0){let n=e.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==e.array.constructor){let i=r.count;for(let s=0;s<i;s++)for(let a=0;a<n;a++)e.setComponent(s+t,a,r.getComponent(s,a))}else e.array.set(r.array,t*n);e.needsUpdate=!0}function Gi(r,e){if(r.constructor!==e.constructor){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++)e[n]=r[n]}else{let t=Math.min(r.length,e.length);e.set(new r.constructor(r.buffer,0,t))}}var Gs=class extends ut{constructor(e,t,n=t*2,i){super(new Nt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new qn(t,e,e,en,cn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new qn(t,e,e,oa,mi);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new qn(t,e,e,en,cn);n.colorSpace=qe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let a=e.getAttribute(s),{array:o,itemSize:l,normalized:c}=a,u=new o.constructor(n*l),f=new ct(u,l,c);t.setAttribute(s,f)}if(e.getIndex()!==null){let s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new ct(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Je);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,ln),this.getBoundingBoxAt(s,ja).applyMatrix4(ln),e.union(ja)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new At);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,ln),this.getBoundingSphereAt(s,Vi).applyMatrix4(ln),e.union(Vi)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(yc),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;ln.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;let a=this._colorsTexture;return a&&(r0.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(yc),l=this._availableGeometryIds.shift(),s[l]=i):(l=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let f=t.getAttribute(u),d=n.getAttribute(u);o0(f,d,l);let h=f.itemSize;for(let g=f.count,_=c;g<_;g++){let m=l+g;for(let p=0;p<h;p++)d.setComponent(m,p,0)}d.needsUpdate=!0,d.addUpdateRange(l*h,c*h)}if(i){let u=o.indexStart,f=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let d=0;d<a.count;d++)s.setX(u+d,l+a.getX(d));for(let d=a.count,h=f;d<h;d++)s.setX(u+d,l);s.needsUpdate=!0,s.addUpdateRange(u,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),s=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:f,reservedIndexCount:d}=c,h=s.index,g=h.array,_=e-f;for(let m=u;m<u+d;m++)g[m]=g[m]+_;h.array.copyWithin(t,u,u+d),h.addUpdateRange(t,d),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:f}=c,d=s.attributes;for(let h in d){let g=d[h],{array:_,itemSize:m}=g;_.copyWithin(e*m,u*m,(u+f)*m),g.addUpdateRange(e*m,f*m)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart,this._nextIndexStart=s.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let s=new Je,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let u=l;a&&(u=a.getX(u)),s.expandByPoint(As.fromBufferAttribute(o,u))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let s=new At;this.getBoundingBoxAt(e,ja),ja.getCenter(s.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,u=i.start+i.count;c<u;c++){let f=c;a&&(f=a.getX(f)),As.fromBufferAttribute(o,f),l=Math.max(l,s.center.distanceToSquared(As))}s.radius=Math.sqrt(l),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(yc);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),s=new Int32Array(e);Gi(this._multiDrawCounts,i),Gi(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=e;let a=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;a.dispose(),this._initIndirectTexture(),Gi(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),Gi(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Gi(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Nt,this._initializeGeometry(s));let a=this.geometry;s.index&&Gi(s.index.array,a.index.array);for(let o in s.attributes)Gi(s.attributes[o].array,a.attributes[o].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,a=this.geometry;qt.material=this.material,qt.geometry.index=a.index,qt.geometry.attributes=a.attributes,qt.geometry.boundingBox===null&&(qt.geometry.boundingBox=new Je),qt.geometry.boundingSphere===null&&(qt.geometry.boundingSphere=new At);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,u=i[c];qt.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(o,qt.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,qt.geometry.boundingBox),this.getBoundingSphereAt(c,qt.geometry.boundingSphere),qt.raycast(e,Ka);for(let f=0,d=Ka.length;f<d;f++){let h=Ka[f];h.object=this,h.batchId=o,t.push(h)}Ka.length=0}qt.material=null,qt.geometry.index=null,qt.geometry.attributes={},qt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,f=this._geometryInfo,d=this.perObjectFrustumCulled,h=this._indirectTexture,g=h.image.data,_=n.isArrayCamera?s0:bd;d&&!n.isArrayCamera&&(ln.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),bd.setFromProjectionMatrix(ln,n.coordinateSystem,n.reversedDepth));let m=0;if(this.sortObjects){ln.copy(this.matrixWorld).invert(),As.setFromMatrixPosition(n.matrixWorld).applyMatrix4(ln),_d.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(ln);for(let b=0,x=l.length;b<x;b++)if(l[b].visible&&l[b].active){let v=l[b].geometryIndex;this.getMatrixAt(b,ln),this.getBoundingSphereAt(v,Vi).applyMatrix4(ln);let T=!1;if(d&&(T=!_.intersectsSphere(Vi,n)),!T){let A=f[v],C=a0.subVectors(Vi.center,As).dot(_d);vc.push(A.start,A.count,C,b)}}let p=vc.list,y=this.customSort;y===null?p.sort(s.transparent?i0:n0):y.call(this,p,n);for(let b=0,x=p.length;b<x;b++){let v=p[b];c[m]=v.start*o,u[m]=v.count,g[m]=v.index,m++}vc.reset()}else for(let p=0,y=l.length;p<y;p++)if(l[p].visible&&l[p].active){let b=l[p].geometryIndex,x=!1;if(d&&(this.getMatrixAt(p,ln),this.getBoundingSphereAt(b,Vi).applyMatrix4(ln),x=!_.intersectsSphere(Vi,n)),!x){let v=f[b];c[m]=v.start*o,u[m]=v.count,g[m]=p,m++}}h.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,a){this.onBeforeRender(e,null,i,s,a)}},Gr=class extends nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ho=new P,po=new P,yd=new Te,Es=new wn,Za=new At,Sc=new P,vd=new P,Zi=class extends mt{constructor(e=new Nt,t=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)ho.fromBufferAttribute(t,i-1),po.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ho.distanceTo(po);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(i),Za.radius+=s,e.ray.intersectsSphere(Za)===!1)return;yd.copy(i).invert(),Es.copy(e.ray).applyMatrix4(yd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=h,m=g-1;_<m;_+=c){let p=u.getX(_),y=u.getX(_+1),b=Ja(this,e,Es,l,p,y,_);b&&t.push(b)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(h),p=Ja(this,e,Es,l,_,m,g-1);p&&t.push(p)}}else{let h=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=h,m=g-1;_<m;_+=c){let p=Ja(this,e,Es,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Ja(this,e,Es,l,g-1,h,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ja(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(ho.fromBufferAttribute(o,i),po.fromBufferAttribute(o,s),t.distanceSqToSegment(ho,po,Sc,vd)>n)return;Sc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Sc);if(!(c<e.near||c>e.far))return{distance:c,point:vd.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Sd=new P,Md=new P,Ws=class extends Zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Sd.fromBufferAttribute(t,i),Md.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Sd.distanceTo(Md);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qs=class extends Zi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wr=class extends nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Td=new Te,Lc=new wn,Qa=new At,$a=new P,Xs=class extends mt{constructor(e=new Nt,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(i),Qa.radius+=s,e.ray.intersectsSphere(Qa)===!1)return;Td.copy(i).invert(),Lc.copy(e.ray).applyMatrix4(Td);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let g=d,_=h;g<_;g++){let m=c.getX(g);$a.fromBufferAttribute(f,m),wd($a,m,l,i,e,t,this)}}else{let d=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let g=d,_=h;g<_;g++)$a.fromBufferAttribute(f,g),wd($a,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function wd(r,e,t,n,i,s,a){let o=Lc.distanceSqToPoint(r);if(o<t){let l=new P;Lc.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ji=class extends Ut{constructor(e,t,n=mi,i,s,a,o=kt,l=kt,c,u=Lr,f=1){if(u!==Lr&&u!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,i,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ys=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var js=class r extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,f=e/o,d=t/l,h=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let y=p*d-a;for(let b=0;b<c;b++){let x=b*f-s;g.push(x,-y,0),_.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let b=y+c*p,x=y+c*(p+1),v=y+1+c*(p+1),T=y+1+c*p;h.push(b,x,T),h.push(x,v,T)}this.setIndex(h),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ks=class r extends Nt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new P,d=new P,h=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let y=[],b=p/n,x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let T=v/t;f.x=-e*Math.cos(i+T*s)*Math.sin(a+b*o),f.y=e*Math.cos(a+b*o),f.z=e*Math.sin(i+T*s)*Math.sin(a+b*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(T+x,1-b),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let b=u[p][y+1],x=u[p][y],v=u[p+1][y],T=u[p+1][y+1];(p!==0||a>0)&&h.push(b,x,T),(p!==n-1||l<Math.PI)&&h.push(x,v,T)}this.setIndex(h),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qi=class extends nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},un=class extends Qi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zs=class extends nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mo=class extends nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},go=class extends nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function eo(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function l0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function c0(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ad(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Th(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var li=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xo=class extends li{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rc:s=e,o=2*t-n;break;case Pc:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:a=e,l=2*n-t;break;case Pc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,b=(-1-h)*m+(1.5+h)*_+.5*g,x=h*m-h*_;for(let v=0;v!==o;++v)s[v]=p*a[u+v]+y*a[c+v]+b*a[l+v]+x*a[f+v];return s}},bo=class extends li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),f=1-u;for(let d=0;d!==o;++d)s[d]=a[c+d]*f+a[l+d]*u;return s}},_o=class extends li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=eo(t,this.TimeBufferType),this.values=eo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:eo(e.times,Array),values:eo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yi:t=this.InterpolantFactoryMethodDiscrete;break;case ji:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yi;case this.InterpolantFactoryMethodLinear:return ji;case this.InterpolantFactoryMethodSmooth:return no}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&l0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===no,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let f=o*n,d=f-n,h=f+n;for(let g=0;g!==n;++g){let _=t[f+g];if(_!==t[d+g]||_!==t[h+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let h=0;h!==n;++h)t[d+h]=t[f+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=ji;var ci=class extends fn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Yi;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}};Js.prototype.ValueTypeName="color";var Yn=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}};Yn.prototype.ValueTypeName="number";var yo=class extends li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)tn.slerpFlat(s,0,a,c-o,a,c,l);return s}},jn=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};jn.prototype.ValueTypeName="quaternion";jn.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends fn{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Yi;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}};Kn.prototype.ValueTypeName="vector";var Qs=class{constructor(e="",t=-1,n=[],i=ch){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Nn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(f0(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(fn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=c0(l);l=Ad(l,1,u),c=Ad(c,1,u),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Yn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let f=u[1],d=i[f];d||(i[f]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,d,h,g,_){if(h.length!==0){let m=[],p=[];Th(h,m,p,g),m.length!==0&&_.push(new f(d,m,p))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let f=0;f<c.length;f++){let d=c[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let h={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)h[d[g].morphTargets[_]]=-1;for(let _ in h){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let b=d[g];m.push(b.time),p.push(b.morphTarget===_?1:0)}i.push(new Yn(".morphTargetInfluence["+_+"]",m,p))}l=h.length*a}else{let h=".bones["+t[f].name+"]";n(Kn,h+".position",d,"pos",i),n(jn,h+".quaternion",d,"rot",i),n(Kn,h+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function u0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yn;case"vector":case"vector2":case"vector3":case"vector4":return Kn;case"color":return Js;case"quaternion":return jn;case"bool":case"boolean":return ci;case"string":return ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function f0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=u0(r.type);if(r.times===void 0){let t=[],n=[];Th(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Wn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},vo=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wh=new vo,Zn=class{constructor(e){this.manager=e!==void 0?e:wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ai={},Fc=class extends Error{constructor(e,t){super(e),this.response=t}},qr=class extends Zn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Wn.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(ai[e]!==void 0){ai[e].push({onLoad:t,onProgress:n,onError:i});return}ai[e]=[],ai[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ai[e],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=d?parseInt(d):0,g=h!==0,_=0,m=new ReadableStream({start(p){y();function y(){f.read().then(({done:b,value:x})=>{if(b)p.close();else{_+=x.byteLength;let v=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:h});for(let T=0,A=u.length;T<A;T++){let C=u[T];C.onProgress&&C.onProgress(v)}p.enqueue(x),y()}},b=>{p.error(b)})}}});return new Response(m)}else throw new Fc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,h=new TextDecoder(d);return c.arrayBuffer().then(g=>h.decode(g))}}}).then(c=>{Wn.add(`file:${e}`,c);let u=ai[e];delete ai[e];for(let f=0,d=u.length;f<d;f++){let h=u[f];h.onLoad&&h.onLoad(c)}}).catch(c=>{let u=ai[e];if(u===void 0)throw this.manager.itemError(e),c;delete ai[e];for(let f=0,d=u.length;f<d;f++){let h=u[f];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cr=new WeakMap,So=class extends Zn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Wn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=Cr.get(a);f===void 0&&(f=[],Cr.set(a,f)),f.push({onLoad:t,onError:i})}return a}let o=Fr("img");function l(){u(),t&&t(this);let f=Cr.get(this)||[];for(let d=0;d<f.length;d++){let h=f[d];h.onLoad&&h.onLoad(this)}Cr.delete(this),s.manager.itemEnd(e)}function c(f){u(),i&&i(f),Wn.remove(`image:${e}`);let d=Cr.get(this)||[];for(let h=0;h<d.length;h++){let g=d[h];g.onError&&g.onError(f)}Cr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Wn.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var $s=class extends Zn{constructor(e){super(e)}load(e,t,n,i){let s=new Ut,a=new So(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},$i=class extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ea=class extends $i{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Mc=new Te,Ed=new P,Cd=new P,ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),Cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cd),t.updateMatrixWorld(),Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uc=class extends ta{constructor(){super(new wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ki*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},na=class extends $i{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Uc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Rd=new Te,Cs=new P,Tc=new P,Nc=class extends ta{constructor(){super(new wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Cs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Cs),Tc.copy(n.position),Tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Tc),n.updateMatrixWorld(),i.makeTranslation(-Cs.x,-Cs.y,-Cs.z),Rd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rd,n.coordinateSystem,n.reversedDepth)}},ia=class extends $i{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Nc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fi=class extends Ns{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oc=class extends ta{constructor(){super(new fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends $i{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Oc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var di=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var wc=new WeakMap,ra=class extends Zn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Wn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(wc.has(a)===!0)i&&i(wc.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Wn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),wc.set(l,c),Wn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Wn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mo=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var su="\\[\\]\\.:\\/",d0=new RegExp("["+su+"]","g"),au="[^"+su+"]",h0="[^"+su.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",au),m0=/(WCOD+)?/.source.replace("WCOD",h0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),b0=new RegExp("^"+p0+m0+g0+x0+"$"),_0=["material","materials","bones","map"],Bc=class{constructor(e,t,n){let i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},st=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(e){let t=b0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);_0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=Bc;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);var Pd=new Te,tr=class{constructor(e,t,n=0,i=1/0){this.ray=new wn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pd),this}intersectObject(e,t=!0,n=[]){return kc(e,this,n,t),n.sort(Id),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)kc(e[i],this,n,t);return n.sort(Id),n}};function Id(r,e){return r.distance-e.distance}function kc(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)kc(s[a],e,t,!0)}}var Xr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Oe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Oe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Dd=new P,to=new P,Rr=new P,Pr=new P,Ac=new P,y0=new P,v0=new P,sn=class{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Dd.subVectors(e,this.start),to.subVectors(this.end,this.start);let n=to.dot(to),s=to.dot(Dd)/n;return t&&(s=Oe(s,0,1)),s}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=y0,n=v0){let i=10000000000000001e-32,s,a,o=this.start,l=e.start,c=this.end,u=e.end;Rr.subVectors(c,o),Pr.subVectors(u,l),Ac.subVectors(o,l);let f=Rr.dot(Rr),d=Pr.dot(Pr),h=Pr.dot(Ac);if(f<=i&&d<=i)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(f<=i)s=0,a=h/d,a=Oe(a,0,1);else{let g=Rr.dot(Ac);if(d<=i)a=0,s=Oe(-g/f,0,1);else{let _=Rr.dot(Pr),m=f*d-_*_;m!==0?s=Oe((_*h-g*d)/m,0,1):s=0,a=(_*s+h)/d,a<0?(a=0,s=Oe(-g/f,0,1)):a>1&&(a=1,s=Oe((_-g)/f,0,1))}}return t.copy(o).add(Rr.multiplyScalar(s)),n.copy(l).add(Pr.multiplyScalar(a)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var sa=class extends Xn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ou(r,e,t,n){let i=S0(n);switch(t){case Zc:return r*e;case Qr:return r*e/i.components*i.byteLength;case oa:return r*e/i.components*i.byteLength;case Qc:return r*e*2/i.components*i.byteLength;case ko:return r*e*2/i.components*i.byteLength;case Jc:return r*e*3/i.components*i.byteLength;case en:return r*e*4/i.components*i.byteLength;case zo:return r*e*4/i.components*i.byteLength;case la:case ca:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ua:case fa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Wo:return Math.max(r,16)*Math.max(e,8)/4;case Ho:case Go:return Math.max(r,8)*Math.max(e,8)/2;case qo:case Xo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Yo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ll:case cl:case ul:return Math.ceil(r/4)*Math.ceil(e/4)*16;case fl:case dl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case hl:case pl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S0(r){switch(r){case Bn:case Xc:return{byteLength:1,components:1};case jr:case Yc:case Kr:return{byteLength:2,components:1};case Oo:case Bo:return{byteLength:2,components:4};case mi:case No:case cn:return{byteLength:4,components:1};case jc:case Kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Kh(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function M0(r){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=r.SHORT;else if(c instanceof Uint32Array)h=r.UNSIGNED_INT;else if(c instanceof Int32Array)h=r.INT;else if(c instanceof Int8Array)h=r.BYTE;else if(c instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(r.bindBuffer(c,o),f.length===0)r.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){let g=f[d],_=f[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){let _=f[h];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var T0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D0=`#ifdef USE_BATCHING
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
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Y0=`#define PI 3.141592653589793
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
} // validated`,j0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K0=`vec3 transformedNormal = objectNormal;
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
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,Sg=`struct PhysicalMaterial {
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
}`,Mg=`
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l1=`float getShadowMask() {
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
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,f1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,h1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T1=`uniform sampler2D t2D;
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`#include <common>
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
}`,P1=`#if DEPTH_PACKING == 3200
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
}`,I1=`#define DISTANCE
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
}`,D1=`#define DISTANCE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`uniform float scale;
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
}`,N1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,B1=`uniform vec3 diffuse;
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
}`,k1=`#define LAMBERT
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
}`,z1=`#define LAMBERT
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
}`,H1=`#define MATCAP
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
}`,V1=`#define MATCAP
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
}`,G1=`#define NORMAL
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
}`,W1=`#define NORMAL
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
}`,q1=`#define PHONG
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
}`,X1=`#define PHONG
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
}`,Y1=`#define STANDARD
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
}`,j1=`#define STANDARD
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
}`,K1=`#define TOON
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
}`,Z1=`#define TOON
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
}`,J1=`uniform float size;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,ex=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:T0,alphahash_pars_fragment:w0,alphamap_fragment:A0,alphamap_pars_fragment:E0,alphatest_fragment:C0,alphatest_pars_fragment:R0,aomap_fragment:P0,aomap_pars_fragment:I0,batching_pars_vertex:D0,batching_vertex:L0,begin_vertex:F0,beginnormal_vertex:U0,bsdfs:N0,iridescence_fragment:O0,bumpmap_pars_fragment:B0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:V0,color_fragment:G0,color_pars_fragment:W0,color_pars_vertex:q0,color_vertex:X0,common:Y0,cube_uv_reflection_fragment:j0,defaultnormal_vertex:K0,displacementmap_pars_vertex:Z0,displacementmap_vertex:J0,emissivemap_fragment:Q0,emissivemap_pars_fragment:$0,colorspace_fragment:eg,colorspace_pars_fragment:tg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:rg,envmap_pars_vertex:sg,envmap_physical_pars_fragment:gg,envmap_vertex:ag,fog_vertex:og,fog_pars_vertex:lg,fog_fragment:cg,fog_pars_fragment:ug,gradientmap_pars_fragment:fg,lightmap_pars_fragment:dg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:xg,lights_toon_pars_fragment:bg,lights_phong_fragment:_g,lights_phong_pars_fragment:yg,lights_physical_fragment:vg,lights_physical_pars_fragment:Sg,lights_fragment_begin:Mg,lights_fragment_maps:Tg,lights_fragment_end:wg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Rg,map_fragment:Pg,map_pars_fragment:Ig,map_particle_fragment:Dg,map_particle_pars_fragment:Lg,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Ng,morphcolor_vertex:Og,morphnormal_vertex:Bg,morphtarget_pars_vertex:kg,morphtarget_vertex:zg,normal_fragment_begin:Hg,normal_fragment_maps:Vg,normal_pars_fragment:Gg,normal_pars_vertex:Wg,normal_vertex:qg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:Qg,premultiplied_alpha_fragment:$g,project_vertex:e1,dithering_fragment:t1,dithering_pars_fragment:n1,roughnessmap_fragment:i1,roughnessmap_pars_fragment:r1,shadowmap_pars_fragment:s1,shadowmap_pars_vertex:a1,shadowmap_vertex:o1,shadowmask_pars_fragment:l1,skinbase_vertex:c1,skinning_pars_vertex:u1,skinning_vertex:f1,skinnormal_vertex:d1,specularmap_fragment:h1,specularmap_pars_fragment:p1,tonemapping_fragment:m1,tonemapping_pars_fragment:g1,transmission_fragment:x1,transmission_pars_fragment:b1,uv_pars_fragment:_1,uv_pars_vertex:y1,uv_vertex:v1,worldpos_vertex:S1,background_vert:M1,background_frag:T1,backgroundCube_vert:w1,backgroundCube_frag:A1,cube_vert:E1,cube_frag:C1,depth_vert:R1,depth_frag:P1,distanceRGBA_vert:I1,distanceRGBA_frag:D1,equirect_vert:L1,equirect_frag:F1,linedashed_vert:U1,linedashed_frag:N1,meshbasic_vert:O1,meshbasic_frag:B1,meshlambert_vert:k1,meshlambert_frag:z1,meshmatcap_vert:H1,meshmatcap_frag:V1,meshnormal_vert:G1,meshnormal_frag:W1,meshphong_vert:q1,meshphong_frag:X1,meshphysical_vert:Y1,meshphysical_frag:j1,meshtoon_vert:K1,meshtoon_frag:Z1,points_vert:J1,points_frag:Q1,shadow_vert:$1,shadow_frag:ex,sprite_vert:tx,sprite_frag:nx},ce={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Qn={basic:{uniforms:Zt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Zt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ve(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Zt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Zt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Zt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new ve(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Zt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Zt([ce.points,ce.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Zt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Zt([ce.common,ce.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Zt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Zt([ce.sprite,ce.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Zt([ce.common,ce.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Zt([ce.lights,ce.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Qn.physical={uniforms:Zt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var gl={r:0,b:0,g:0},ar=new An,ix=new Te;function rx(r,e,t,n,i,s,a){let o=new ve(0),l=s===!0?0:1,c,u,f=null,d=0,h=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function _(b){let x=!1,v=g(b);v===null?p(o,l):v&&v.isColor&&(p(v,1),x=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(b,x){let v=g(x);v&&(v.isCubeTexture||v.mapping===aa)?(u===void 0&&(u=new ut(new Br(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:sr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ar.copy(x.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(ar)),u.material.toneMapped=qe.getTransfer(v.colorSpace)!==et,(f!==v||d!==v.version||h!==r.toneMapping)&&(u.material.needsUpdate=!0,f=v,d=v.version,h=r.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ut(new js(2,2),new rn({name:"BackgroundMaterial",uniforms:sr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=qe.getTransfer(v.colorSpace)!==et,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,h=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,x){b.getRGB(gl,ru(r)),n.buffers.color.setClear(gl.r,gl.g,gl.b,x,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:_,addToRenderList:m,dispose:y}}function sx(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,a=!1;function o(S,R,I,F,N){let V=!1,G=f(F,I,R);s!==G&&(s=G,c(s.object)),V=h(S,F,I,N),V&&g(S,F,I,N),N!==null&&e.update(N,r.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(S,R,I,F),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function u(S){return r.deleteVertexArray(S)}function f(S,R,I){let F=I.wireframe===!0,N=n[S.id];N===void 0&&(N={},n[S.id]=N);let V=N[R.id];V===void 0&&(V={},N[R.id]=V);let G=V[F];return G===void 0&&(G=d(l()),V[F]=G),G}function d(S){let R=[],I=[],F=[];for(let N=0;N<t;N++)R[N]=0,I[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:F,object:S,attributes:{},index:null}}function h(S,R,I,F){let N=s.attributes,V=R.attributes,G=0,Q=I.getAttributes();for(let W in Q)if(Q[W].location>=0){let Y=N[W],J=V[W];if(J===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),Y===void 0||Y.attribute!==J||J&&Y.data!==J.data)return!0;G++}return s.attributesNum!==G||s.index!==F}function g(S,R,I,F){let N={},V=R.attributes,G=0,Q=I.getAttributes();for(let W in Q)if(Q[W].location>=0){let Y=V[W];Y===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));let J={};J.attribute=Y,Y&&Y.data&&(J.data=Y.data),N[W]=J,G++}s.attributes=N,s.attributesNum=G,s.index=F}function _(){let S=s.newAttributes;for(let R=0,I=S.length;R<I;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){let I=s.newAttributes,F=s.enabledAttributes,N=s.attributeDivisors;I[S]=1,F[S]===0&&(r.enableVertexAttribArray(S),F[S]=1),N[S]!==R&&(r.vertexAttribDivisor(S,R),N[S]=R)}function y(){let S=s.newAttributes,R=s.enabledAttributes;for(let I=0,F=R.length;I<F;I++)R[I]!==S[I]&&(r.disableVertexAttribArray(I),R[I]=0)}function b(S,R,I,F,N,V,G){G===!0?r.vertexAttribIPointer(S,R,I,N,V):r.vertexAttribPointer(S,R,I,F,N,V)}function x(S,R,I,F){_();let N=F.attributes,V=I.getAttributes(),G=R.defaultAttributeValues;for(let Q in V){let W=V[Q];if(W.location>=0){let z=N[Q];if(z===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(z=S.instanceColor)),z!==void 0){let Y=z.normalized,J=z.itemSize,he=e.get(z);if(he===void 0)continue;let ge=he.buffer,Be=he.type,Le=he.bytesPerElement,K=Be===r.INT||Be===r.UNSIGNED_INT||z.gpuType===No;if(z.isInterleavedBufferAttribute){let O=z.data,ee=O.stride,pe=z.offset;if(O.isInstancedInterleavedBuffer){for(let le=0;le<W.locationSize;le++)p(W.location+le,O.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let le=0;le<W.locationSize;le++)m(W.location+le);r.bindBuffer(r.ARRAY_BUFFER,ge);for(let le=0;le<W.locationSize;le++)b(W.location+le,J/W.locationSize,Be,Y,ee*Le,(pe+J/W.locationSize*le)*Le,K)}else{if(z.isInstancedBufferAttribute){for(let O=0;O<W.locationSize;O++)p(W.location+O,z.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let O=0;O<W.locationSize;O++)m(W.location+O);r.bindBuffer(r.ARRAY_BUFFER,ge);for(let O=0;O<W.locationSize;O++)b(W.location+O,J/W.locationSize,Be,Y,J*Le,J/W.locationSize*O*Le,K)}}else if(G!==void 0){let Y=G[Q];if(Y!==void 0)switch(Y.length){case 2:r.vertexAttrib2fv(W.location,Y);break;case 3:r.vertexAttrib3fv(W.location,Y);break;case 4:r.vertexAttrib4fv(W.location,Y);break;default:r.vertexAttrib1fv(W.location,Y)}}}}y()}function v(){C();for(let S in n){let R=n[S];for(let I in R){let F=R[I];for(let N in F)u(F[N].object),delete F[N];delete R[I]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let I in R){let F=R[I];for(let N in F)u(F[N].object),delete F[N];delete R[I]}delete n[S.id]}function A(S){for(let R in n){let I=n[R];if(I[S.id]===void 0)continue;let F=I[S.id];for(let N in F)u(F[N].object),delete F[N];delete I[S.id]}}function C(){M(),a=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:v,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function ax(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,f){f!==0&&(r.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];t.update(h,n,1)}function l(c,u,f,d){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ox(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==en&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===Kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Bn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==cn&&!C)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),v=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:v,maxSamples:T}}function lx(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Xt,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||i;return i=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=r.get(f);if(!i||g===null||g.length===0||s&&!m)s?u(null):c();else{let y=s?0:n,b=y*4,x=p.clippingState||null;l.value=x,x=u(g,d,b,h);for(let v=0;v!==b;++v)x[v]=t[v];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=h+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,x=h;b!==_;++b,x+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function cx(r){let e=new WeakMap;function t(a,o){return o===Lo?a.mapping=nr:o===Fo&&(a.mapping=ir),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Lo||o===Fo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new uo(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ts=4,Ah=[.125,.215,.35,.446,.526,.582],cr=20,lu=new fi,Eh=new ve,cu=null,uu=0,fu=0,du=!1,lr=(1+Math.sqrt(5))/2,es=1/lr,Ch=[new P(-lr,es,0),new P(lr,es,0),new P(-es,0,lr),new P(es,0,lr),new P(0,lr,-es),new P(0,lr,es),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ux=new P,_l=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=ux}=s;cu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cu,uu,fu),this._renderer.xr.enabled=du,e.scissorTest=!1,xl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Kr,format:en,colorSpace:zt,depthBuffer:!1},i=Rh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fx(s)),this._blurMaterial=dx(s,e,t)}return i}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,lu)}_sceneToCubeUV(e,t,n,i,s){let l=new wt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Eh),f.toneMapping=pi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));let _=new yn({name:"PMREM.Background",side:Rt,depthWrite:!1,depthTest:!1}),m=new ut(new Br,_),p=!1,y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,p=!0):(_.color.copy(Eh),p=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[b],s.y,s.z)):x===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[b]));let v=this._cubeSize;xl(i,x*v,b>2?v:0,v,v),f.setRenderTarget(i),p&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===nr||e.mapping===ir;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new ut(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;xl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,lu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ch[(i-s-1)%Ch.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ut(this._lodPlanes[i],c),d=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*cr-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):cr;m>cr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cr}`);let p=[],y=0;for(let A=0;A<cr;++A){let C=A/_,M=Math.exp(-C*C/2);p.push(M),A===0?y+=M:A<m&&(y+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let x=this._sizeLods[i],v=3*x*(i>b-ts?i-b+ts:0),T=4*(this._cubeSize-x);xl(t,v,T,3*x,2*x),l.setRenderTarget(t),l.render(f,lu)}};function fx(r){let e=[],t=[],n=[],i=r,s=r-ts+1+Ah.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>r-ts?l=Ah[a-r+ts-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*h),b=new Float32Array(m*g*h),x=new Float32Array(p*g*h);for(let T=0;T<h;T++){let A=T%3*2/3-1,C=T>2?0:-1,M=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(M,_*g*T),b.set(d,m*g*T);let S=[T,T,T,T,T,T];x.set(S,p*g*T)}let v=new Nt;v.setAttribute("position",new ct(y,_)),v.setAttribute("uv",new ct(b,m)),v.setAttribute("faceIndex",new ct(x,p)),e.push(v),i>ts&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rh(r,e,t){let n=new _n(r,e,t);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xl(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function dx(r,e,t){let n=new Float32Array(cr),i=new P(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Su(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ph(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ih(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Su(){return`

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
	`}function hx(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Lo||l===Fo,u=l===nr||l===ir;if(c||u){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new _l(r)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let h=o.image;return c&&h&&h.height>0||u&&h&&i(h)?(t===null&&(t=new _l(r)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function i(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function px(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function mx(r,e,t,n){let i={},s=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];let h=s.get(d);h&&(e.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let h in d)e.update(d[h],r.ARRAY_BUFFER)}function c(f){let d=[],h=f.index,g=f.attributes.position,_=0;if(h!==null){let y=h.array;_=h.version;for(let b=0,x=y.length;b<x;b+=3){let v=y[b+0],T=y[b+1],A=y[b+2];d.push(v,T,T,A,A,v)}}else if(g!==void 0){let y=g.array;_=g.version;for(let b=0,x=y.length/3-1;b<x;b+=3){let v=b+0,T=b+1,A=b+2;d.push(v,T,T,A,A,v)}}else return;let m=new(iu(d)?Us:Fs)(d,1);m.version=_;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){let d=s.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function gx(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*a),t.update(h,n,1)}function c(d,h,g){g!==0&&(r.drawElementsInstanced(n,h,s,d*a,g),t.update(h,n,g))}function u(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,n,1)}function f(d,h,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,h[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=h[y]*_[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function xx(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function bx(r,e,t){let n=new WeakMap,i=new Ze;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;h===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let x=o.attributes.position.count*b,v=1;x>e.maxTextureSize&&(v=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*v*4*f),A=new Ls(T,x,v,f);A.type=cn,A.needsUpdate=!0;let C=b*4;for(let S=0;S<f;S++){let R=m[S],I=p[S],F=y[S],N=x*v*4*S;for(let V=0;V<R.count;V++){let G=V*C;h===!0&&(i.fromBufferAttribute(R,V),T[N+G+0]=i.x,T[N+G+1]=i.y,T[N+G+2]=i.z,T[N+G+3]=0),g===!0&&(i.fromBufferAttribute(I,V),T[N+G+4]=i.x,T[N+G+5]=i.y,T[N+G+6]=i.z,T[N+G+7]=0),_===!0&&(i.fromBufferAttribute(F,V),T[N+G+8]=i.x,T[N+G+9]=i.y,T[N+G+10]=i.z,T[N+G+11]=F.itemSize===4?i.w:1)}}d={count:f,texture:A,size:new xe(x,v)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function _x(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(i.get(f)!==c&&(e.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return f}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Zh=new Ut,Dh=new Ji(1,1),Jh=new Ls,Qh=new lo,$h=new Os,Lh=[],Fh=[],Uh=new Float32Array(16),Nh=new Float32Array(9),Oh=new Float32Array(4);function rs(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Lh[i];if(s===void 0&&(s=new Float32Array(i),Lh[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Pt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function It(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function vl(r,e){let t=Fh[e];t===void 0&&(t=new Int32Array(e),Fh[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function yx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function vx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2fv(this.addr,e),It(t,e)}}function Sx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;r.uniform3fv(this.addr,e),It(t,e)}}function Mx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4fv(this.addr,e),It(t,e)}}function Tx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Oh.set(n),r.uniformMatrix2fv(this.addr,!1,Oh),It(t,n)}}function wx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Nh.set(n),r.uniformMatrix3fv(this.addr,!1,Nh),It(t,n)}}function Ax(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Uh.set(n),r.uniformMatrix4fv(this.addr,!1,Uh),It(t,n)}}function Ex(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Cx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2iv(this.addr,e),It(t,e)}}function Rx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3iv(this.addr,e),It(t,e)}}function Px(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4iv(this.addr,e),It(t,e)}}function Ix(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Dx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2uiv(this.addr,e),It(t,e)}}function Lx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3uiv(this.addr,e),It(t,e)}}function Fx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4uiv(this.addr,e),It(t,e)}}function Ux(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Dh.compareFunction=eu,s=Dh):s=Zh,t.setTexture2D(e||s,i)}function Nx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Qh,i)}function Ox(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||$h,i)}function Bx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Jh,i)}function kx(r){switch(r){case 5126:return yx;case 35664:return vx;case 35665:return Sx;case 35666:return Mx;case 35674:return Tx;case 35675:return wx;case 35676:return Ax;case 5124:case 35670:return Ex;case 35667:case 35671:return Cx;case 35668:case 35672:return Rx;case 35669:case 35673:return Px;case 5125:return Ix;case 36294:return Dx;case 36295:return Lx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}function zx(r,e){r.uniform1fv(this.addr,e)}function Hx(r,e){let t=rs(e,this.size,2);r.uniform2fv(this.addr,t)}function Vx(r,e){let t=rs(e,this.size,3);r.uniform3fv(this.addr,t)}function Gx(r,e){let t=rs(e,this.size,4);r.uniform4fv(this.addr,t)}function Wx(r,e){let t=rs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function qx(r,e){let t=rs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Xx(r,e){let t=rs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Yx(r,e){r.uniform1iv(this.addr,e)}function jx(r,e){r.uniform2iv(this.addr,e)}function Kx(r,e){r.uniform3iv(this.addr,e)}function Zx(r,e){r.uniform4iv(this.addr,e)}function Jx(r,e){r.uniform1uiv(this.addr,e)}function Qx(r,e){r.uniform2uiv(this.addr,e)}function $x(r,e){r.uniform3uiv(this.addr,e)}function eb(r,e){r.uniform4uiv(this.addr,e)}function tb(r,e,t){let n=this.cache,i=e.length,s=vl(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Zh,s[a])}function nb(r,e,t){let n=this.cache,i=e.length,s=vl(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Qh,s[a])}function ib(r,e,t){let n=this.cache,i=e.length,s=vl(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||$h,s[a])}function rb(r,e,t){let n=this.cache,i=e.length,s=vl(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Jh,s[a])}function sb(r){switch(r){case 5126:return zx;case 35664:return Hx;case 35665:return Vx;case 35666:return Gx;case 35674:return Wx;case 35675:return qx;case 35676:return Xx;case 5124:case 35670:return Yx;case 35667:case 35671:return jx;case 35668:case 35672:return Kx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return Qx;case 36295:return $x;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return rb}}var pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kx(t.type)}},mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sb(t.type)}},gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},hu=/(\w+)(\])?(\[|\.)?/g;function Bh(r,e){r.seq.push(e),r.map[e.id]=e}function ab(r,e,t){let n=r.name,i=n.length;for(hu.lastIndex=0;;){let s=hu.exec(n),a=hu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Bh(t,c===void 0?new pu(o,r,e):new mu(o,r,e));break}else{let f=t.map[o];f===void 0&&(f=new gu(o),Bh(t,f)),t=f}}}var ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);ab(s,a,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function kh(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var ob=37297,lb=0;function cb(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var zh=new He;function ub(r){qe._getMatrix(zh,qe.workingColorSpace,r);let e=`mat3( ${zh.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(r)){case Is:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Hh(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+cb(r.getShaderSource(e),o)}else return s}function fb(r,e){let t=ub(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function db(r,e){let t;switch(e){case th:t="Linear";break;case nh:t="Reinhard";break;case ih:t="Cineon";break;case rh:t="ACESFilmic";break;case ah:t="AgX";break;case oh:t="Neutral";break;case sh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bl=new P;function hb(){qe.getLuminanceCoefficients(bl);let r=bl.x.toFixed(4),e=bl.y.toFixed(4),t=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pb(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function mb(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gb(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function ha(r){return r!==""}function Vh(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xb=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(r){return r.replace(xb,_b)}var bb=new Map;function _b(r,e){let t=We[e];if(t===void 0){let n=bb.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xu(t)}var yb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(r){return r.replace(yb,vb)}function vb(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function qh(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Sb(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Hc?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===To?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function Mb(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case nr:case ir:e="ENVMAP_TYPE_CUBE";break;case aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tb(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===ir&&(e="ENVMAP_MODE_REFRACTION"),e}function wb(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Do:e="ENVMAP_BLENDING_MULTIPLY";break;case $d:e="ENVMAP_BLENDING_MIX";break;case eh:e="ENVMAP_BLENDING_ADD";break}return e}function Ab(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Eb(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Sb(t),c=Mb(t),u=Tb(t),f=wb(t),d=Ab(t),h=pb(t),g=mb(s),_=i.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ha).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ha).join(`
`),p.length>0&&(p+=`
`)):(m=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),p=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?We.tonemapping_pars_fragment:"",t.toneMapping!==pi?db("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,fb("linearToOutputTexel",t.outputColorSpace),hb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),a=xu(a),a=Vh(a,t),a=Gh(a,t),o=xu(o),o=Vh(o,t),o=Gh(o,t),a=Wh(a),o=Wh(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+m+a,x=y+p+o,v=kh(i,i.VERTEX_SHADER,b),T=kh(i,i.FRAGMENT_SHADER,x);i.attachShader(_,v),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(R){if(r.debug.checkShaderErrors){let I=i.getProgramInfoLog(_)||"",F=i.getShaderInfoLog(v)||"",N=i.getShaderInfoLog(T)||"",V=I.trim(),G=F.trim(),Q=N.trim(),W=!0,z=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,v,T);else{let Y=Hh(i,v,"vertex"),J=Hh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+Y+`
`+J)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||Q==="")&&(z=!1);z&&(R.diagnostics={runnable:W,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:Q,prefix:p}})}i.deleteShader(v),i.deleteShader(T),C=new ns(i,_),M=gb(i,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,ob)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=T,this}var Cb=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _u(e),t.set(e,n)),n}},_u=class{constructor(e){this.id=Cb++,this.code=e,this.usedTimes=0}};function Rb(r,e,t,n,i,s,a){let o=new Or,l=new bu,c=new Set,u=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures,h=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,R,I,F){let N=I.fog,V=F.geometry,G=M.isMeshStandardMaterial?I.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),W=Q&&Q.mapping===aa?Q.image.height:null,z=g[M.type];M.precision!==null&&(h=i.getMaxPrecision(M.precision),h!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));let Y=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,J=Y!==void 0?Y.length:0,he=0;V.morphAttributes.position!==void 0&&(he=1),V.morphAttributes.normal!==void 0&&(he=2),V.morphAttributes.color!==void 0&&(he=3);let ge,Be,Le,K;if(z){let Qe=Qn[z];ge=Qe.vertexShader,Be=Qe.fragmentShader}else ge=M.vertexShader,Be=M.fragmentShader,l.update(M),Le=l.getVertexShaderID(M),K=l.getFragmentShaderID(M);let O=r.getRenderTarget(),ee=r.state.buffers.depth.getReversed(),pe=F.isInstancedMesh===!0,le=F.isBatchedMesh===!0,Ne=!!M.map,dt=!!M.matcap,L=!!Q,tt=!!M.aoMap,ze=!!M.lightMap,Fe=!!M.bumpMap,Se=!!M.normalMap,pt=!!M.displacementMap,Me=!!M.emissiveMap,Ge=!!M.metalnessMap,Lt=!!M.roughnessMap,vt=M.anisotropy>0,D=M.clearcoat>0,w=M.dispersion>0,H=M.iridescence>0,Z=M.sheen>0,te=M.transmission>0,j=vt&&!!M.anisotropyMap,Ce=D&&!!M.clearcoatMap,ae=D&&!!M.clearcoatNormalMap,we=D&&!!M.clearcoatRoughnessMap,Ae=H&&!!M.iridescenceMap,re=H&&!!M.iridescenceThicknessMap,de=Z&&!!M.sheenColorMap,De=Z&&!!M.sheenRoughnessMap,Ee=!!M.specularMap,ue=!!M.specularColorMap,Ve=!!M.specularIntensityMap,U=te&&!!M.transmissionMap,se=te&&!!M.thicknessMap,oe=!!M.gradientMap,be=!!M.alphaMap,ne=M.alphaTest>0,$=!!M.alphaHash,ye=!!M.extensions,ke=pi;M.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ke=r.toneMapping);let lt={shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:ge,fragmentShader:Be,defines:M.defines,customVertexShaderID:Le,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:le,batchingColor:le&&F._colorsTexture!==null,instancing:pe,instancingColor:pe&&F.instanceColor!==null,instancingMorph:pe&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:O===null?r.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:zt,alphaToCoverage:!!M.alphaToCoverage,map:Ne,matcap:dt,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:W,aoMap:tt,lightMap:ze,bumpMap:Fe,normalMap:Se,displacementMap:d&&pt,emissiveMap:Me,normalMapObjectSpace:Se&&M.normalMapType===dh,normalMapTangentSpace:Se&&M.normalMapType===ml,metalnessMap:Ge,roughnessMap:Lt,anisotropy:vt,anisotropyMap:j,clearcoat:D,clearcoatMap:Ce,clearcoatNormalMap:ae,clearcoatRoughnessMap:we,dispersion:w,iridescence:H,iridescenceMap:Ae,iridescenceThicknessMap:re,sheen:Z,sheenColorMap:de,sheenRoughnessMap:De,specularMap:Ee,specularColorMap:ue,specularIntensityMap:Ve,transmission:te,transmissionMap:U,thicknessMap:se,gradientMap:oe,opaque:M.transparent===!1&&M.blending===qi&&M.alphaToCoverage===!1,alphaMap:be,alphaTest:ne,alphaHash:$,combine:M.combine,mapUv:Ne&&_(M.map.channel),aoMapUv:tt&&_(M.aoMap.channel),lightMapUv:ze&&_(M.lightMap.channel),bumpMapUv:Fe&&_(M.bumpMap.channel),normalMapUv:Se&&_(M.normalMap.channel),displacementMapUv:pt&&_(M.displacementMap.channel),emissiveMapUv:Me&&_(M.emissiveMap.channel),metalnessMapUv:Ge&&_(M.metalnessMap.channel),roughnessMapUv:Lt&&_(M.roughnessMap.channel),anisotropyMapUv:j&&_(M.anisotropyMap.channel),clearcoatMapUv:Ce&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ae&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:de&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&_(M.sheenRoughnessMap.channel),specularMapUv:Ee&&_(M.specularMap.channel),specularColorMapUv:ue&&_(M.specularColorMap.channel),specularIntensityMapUv:Ve&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:se&&_(M.thicknessMap.channel),alphaMapUv:be&&_(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Se||vt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(Ne||be),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ee,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:he,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:ke,decodeVideoTexture:Ne&&M.map.isVideoTexture===!0&&qe.getTransfer(M.map.colorSpace)===et,decodeVideoTextureEmissive:Me&&M.emissiveMap.isVideoTexture===!0&&qe.getTransfer(M.emissiveMap.colorSpace)===et,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Kt,flipSided:M.side===Rt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ye&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&M.extensions.multiDraw===!0||le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(y(S,M),b(S,M),S.push(r.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function b(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let S=g[M.type],R;if(S){let I=Qn[S];R=Mh.clone(I.uniforms)}else R=M.uniforms;return R}function v(M,S){let R;for(let I=0,F=u.length;I<F;I++){let N=u[I];if(N.cacheKey===S){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Eb(r,S,M,s),u.push(R)),R}function T(M){if(--M.usedTimes===0){let S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:v,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:C}}function Pb(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Ib(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Xh(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Yh(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(f,d,h,g,_,m){let p=r[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},r[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=m),e++,p}function o(f,d,h,g,_,m){let p=a(f,d,h,g,_,m);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):t.push(p)}function l(f,d,h,g,_,m){let p=a(f,d,h,g,_,m);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):t.unshift(p)}function c(f,d){t.length>1&&t.sort(f||Ib),n.length>1&&n.sort(d||Xh),i.length>1&&i.sort(d||Xh)}function u(){for(let f=e,d=r.length;f<d;f++){let h=r[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:u,sort:c}}function Db(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new Yh,r.set(n,[a])):i>=s.length?(a=new Yh,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Lb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ve};break;case"SpotLight":t={position:new P,direction:new P,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new P,halfWidth:new P,halfHeight:new P};break}return r[e.id]=t,t}}}function Fb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Ub=0;function Nb(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Ob(r){let e=new Lb,t=Fb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,s=new Te,a=new Te;function o(c){let u=0,f=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let h=0,g=0,_=0,m=0,p=0,y=0,b=0,x=0,v=0,T=0,A=0;c.sort(Nb);for(let M=0,S=c.length;M<S;M++){let R=c[M],I=R.color,F=R.intensity,N=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=I.r*F,f+=I.g*F,d+=I.b*F;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],F);A++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,W=t.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[h]=W,n.directionalShadowMap[h]=V,n.directionalShadowMatrix[h]=R.shadow.matrix,y++}n.directional[h]=G,h++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(I).multiplyScalar(F),G.distance=N,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[_]=G;let Q=R.shadow;if(R.map&&(n.spotLightMap[v]=R.map,v++,Q.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[_]=Q.matrix,R.castShadow){let W=t.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=V,x++}_++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(I).multiplyScalar(F),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=G,m++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let Q=R.shadow,W=t.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=G,g++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(F),G.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[p]=G,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==h||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==v||C.numLightProbes!==A)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,C.directionalLength=h,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=v,C.numLightProbes=A,n.version=Ub++)}function l(c,u){let f=0,d=0,h=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let b=c[p];if(b.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(b.isSpotLight){let x=n.spot[h];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(b.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function jh(r){let e=new Ob(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Bb(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new jh(r),e.set(i,[o])):s>=a.length?(o=new jh(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zb=`uniform sampler2D shadow_pass;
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
}`;function Hb(r,e,t){let n=new Ci,i=new xe,s=new xe,a=new Ze,o=new mo({depthPacking:fh}),l=new go,c={},u=t.maxTextureSize,f={[jt]:Rt,[Rt]:jt,[Kt]:Kt},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:kb,fragmentShader:zb}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ut(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let p=this.type;this.render=function(T,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=r.getRenderTarget(),S=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),I=r.state;I.setBlending(hi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=p!==Jn&&this.type===Jn,N=p===Jn&&this.type!==Jn;for(let V=0,G=T.length;V<G;V++){let Q=T[V],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let z=W.getFrameExtents();if(i.multiply(z),s.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/z.x),i.x=s.x*z.x,W.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/z.y),i.y=s.y*z.y,W.mapSize.y=s.y)),W.map===null||F===!0||N===!0){let J=this.type!==Jn?{minFilter:kt,magFilter:kt}:{};W.map!==null&&W.map.dispose(),W.map=new _n(i.x,i.y,J),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();let Y=W.getViewportCount();for(let J=0;J<Y;J++){let he=W.getViewport(J);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),I.viewport(a),W.updateMatrices(Q,J),n=W.getFrustum(),x(A,C,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===Jn&&y(W,C),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,S,R)};function y(T,A){let C=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new _n(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(A,null,C,d,_,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(A,null,C,h,_,null)}function b(T,A,C,M){let S=null,R=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)S=R;else if(S=C.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=S.uuid,F=A.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let V=N[F];V===void 0&&(V=S.clone(),N[F]=V,A.addEventListener("dispose",v)),S=V}if(S.visible=A.visible,S.wireframe=A.wireframe,M===Jn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:f[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=r.properties.get(S);I.light=C}return S}function x(T,A,C,M,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Jn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let F=e.update(T),N=T.material;if(Array.isArray(N)){let V=F.groups;for(let G=0,Q=V.length;G<Q;G++){let W=V[G],z=N[W.materialIndex];if(z&&z.visible){let Y=b(T,z,M,S);T.onBeforeShadow(r,T,A,C,F,Y,W),r.renderBufferDirect(C,null,F,Y,T,W),T.onAfterShadow(r,T,A,C,F,Y,W)}}}else if(N.visible){let V=b(T,N,M,S);T.onBeforeShadow(r,T,A,C,F,V,null),r.renderBufferDirect(C,null,F,V,T,null),T.onAfterShadow(r,T,A,C,F,V,null)}}let I=T.children;for(let F=0,N=I.length;F<N;F++)x(I[F],A,C,M,S)}function v(T){T.target.removeEventListener("dispose",v);for(let C in c){let M=c[C],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var Vb={[wo]:Ao,[Eo]:Po,[Co]:Io,[Xi]:Ro,[Ao]:wo,[Po]:Eo,[Io]:Co,[Ro]:Xi};function Gb(r,e){function t(){let U=!1,se=new Ze,oe=null,be=new Ze(0,0,0,0);return{setMask:function(ne){oe!==ne&&!U&&(r.colorMask(ne,ne,ne,ne),oe=ne)},setLocked:function(ne){U=ne},setClear:function(ne,$,ye,ke,lt){lt===!0&&(ne*=ke,$*=ke,ye*=ke),se.set(ne,$,ye,ke),be.equals(se)===!1&&(r.clearColor(ne,$,ye,ke),be.copy(se))},reset:function(){U=!1,oe=null,be.set(-1,0,0,0)}}}function n(){let U=!1,se=!1,oe=null,be=null,ne=null;return{setReversed:function($){if(se!==$){let ye=e.get("EXT_clip_control");$?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),se=$;let ke=ne;ne=null,this.setClear(ke)}},getReversed:function(){return se},setTest:function($){$?O(r.DEPTH_TEST):ee(r.DEPTH_TEST)},setMask:function($){oe!==$&&!U&&(r.depthMask($),oe=$)},setFunc:function($){if(se&&($=Vb[$]),be!==$){switch($){case wo:r.depthFunc(r.NEVER);break;case Ao:r.depthFunc(r.ALWAYS);break;case Eo:r.depthFunc(r.LESS);break;case Xi:r.depthFunc(r.LEQUAL);break;case Co:r.depthFunc(r.EQUAL);break;case Ro:r.depthFunc(r.GEQUAL);break;case Po:r.depthFunc(r.GREATER);break;case Io:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}be=$}},setLocked:function($){U=$},setClear:function($){ne!==$&&(se&&($=1-$),r.clearDepth($),ne=$)},reset:function(){U=!1,oe=null,be=null,ne=null,se=!1}}}function i(){let U=!1,se=null,oe=null,be=null,ne=null,$=null,ye=null,ke=null,lt=null;return{setTest:function(Qe){U||(Qe?O(r.STENCIL_TEST):ee(r.STENCIL_TEST))},setMask:function(Qe){se!==Qe&&!U&&(r.stencilMask(Qe),se=Qe)},setFunc:function(Qe,ei,zn){(oe!==Qe||be!==ei||ne!==zn)&&(r.stencilFunc(Qe,ei,zn),oe=Qe,be=ei,ne=zn)},setOp:function(Qe,ei,zn){($!==Qe||ye!==ei||ke!==zn)&&(r.stencilOp(Qe,ei,zn),$=Qe,ye=ei,ke=zn)},setLocked:function(Qe){U=Qe},setClear:function(Qe){lt!==Qe&&(r.clearStencil(Qe),lt=Qe)},reset:function(){U=!1,se=null,oe=null,be=null,ne=null,$=null,ye=null,ke=null,lt=null}}}let s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,h=[],g=null,_=!1,m=null,p=null,y=null,b=null,x=null,v=null,T=null,A=new ve(0,0,0),C=0,M=!1,S=null,R=null,I=null,F=null,N=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=Q>=2);let z=null,Y={},J=r.getParameter(r.SCISSOR_BOX),he=r.getParameter(r.VIEWPORT),ge=new Ze().fromArray(J),Be=new Ze().fromArray(he);function Le(U,se,oe,be){let ne=new Uint8Array(4),$=r.createTexture();r.bindTexture(U,$),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ye=0;ye<oe;ye++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(se,0,r.RGBA,1,1,be,0,r.RGBA,r.UNSIGNED_BYTE,ne):r.texImage2D(se+ye,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ne);return $}let K={};K[r.TEXTURE_2D]=Le(r.TEXTURE_2D,r.TEXTURE_2D,1),K[r.TEXTURE_CUBE_MAP]=Le(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[r.TEXTURE_2D_ARRAY]=Le(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),K[r.TEXTURE_3D]=Le(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),O(r.DEPTH_TEST),a.setFunc(Xi),Fe(!1),Se(zc),O(r.CULL_FACE),tt(hi);function O(U){u[U]!==!0&&(r.enable(U),u[U]=!0)}function ee(U){u[U]!==!1&&(r.disable(U),u[U]=!1)}function pe(U,se){return f[U]!==se?(r.bindFramebuffer(U,se),f[U]=se,U===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=se),U===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=se),!0):!1}function le(U,se){let oe=h,be=!1;if(U){oe=d.get(se),oe===void 0&&(oe=[],d.set(se,oe));let ne=U.textures;if(oe.length!==ne.length||oe[0]!==r.COLOR_ATTACHMENT0){for(let $=0,ye=ne.length;$<ye;$++)oe[$]=r.COLOR_ATTACHMENT0+$;oe.length=ne.length,be=!0}}else oe[0]!==r.BACK&&(oe[0]=r.BACK,be=!0);be&&r.drawBuffers(oe)}function Ne(U){return g!==U?(r.useProgram(U),g=U,!0):!1}let dt={[wi]:r.FUNC_ADD,[Nd]:r.FUNC_SUBTRACT,[Od]:r.FUNC_REVERSE_SUBTRACT};dt[Bd]=r.MIN,dt[kd]=r.MAX;let L={[zd]:r.ZERO,[Hd]:r.ONE,[Vd]:r.SRC_COLOR,[io]:r.SRC_ALPHA,[jd]:r.SRC_ALPHA_SATURATE,[Xd]:r.DST_COLOR,[Wd]:r.DST_ALPHA,[Gd]:r.ONE_MINUS_SRC_COLOR,[ro]:r.ONE_MINUS_SRC_ALPHA,[Yd]:r.ONE_MINUS_DST_COLOR,[qd]:r.ONE_MINUS_DST_ALPHA,[Kd]:r.CONSTANT_COLOR,[Zd]:r.ONE_MINUS_CONSTANT_COLOR,[Jd]:r.CONSTANT_ALPHA,[Qd]:r.ONE_MINUS_CONSTANT_ALPHA};function tt(U,se,oe,be,ne,$,ye,ke,lt,Qe){if(U===hi){_===!0&&(ee(r.BLEND),_=!1);return}if(_===!1&&(O(r.BLEND),_=!0),U!==Ud){if(U!==m||Qe!==M){if((p!==wi||x!==wi)&&(r.blendEquation(r.FUNC_ADD),p=wi,x=wi),Qe)switch(U){case qi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Vc:r.blendFunc(r.ONE,r.ONE);break;case Gc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Wc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case qi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Vc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,b=null,v=null,T=null,A.set(0,0,0),C=0,m=U,M=Qe}return}ne=ne||se,$=$||oe,ye=ye||be,(se!==p||ne!==x)&&(r.blendEquationSeparate(dt[se],dt[ne]),p=se,x=ne),(oe!==y||be!==b||$!==v||ye!==T)&&(r.blendFuncSeparate(L[oe],L[be],L[$],L[ye]),y=oe,b=be,v=$,T=ye),(ke.equals(A)===!1||lt!==C)&&(r.blendColor(ke.r,ke.g,ke.b,lt),A.copy(ke),C=lt),m=U,M=!1}function ze(U,se){U.side===Kt?ee(r.CULL_FACE):O(r.CULL_FACE);let oe=U.side===Rt;se&&(oe=!oe),Fe(oe),U.blending===qi&&U.transparent===!1?tt(hi):tt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let be=U.stencilWrite;o.setTest(be),be&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Me(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?O(r.SAMPLE_ALPHA_TO_COVERAGE):ee(r.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(U){S!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),S=U)}function Se(U){U!==Ld?(O(r.CULL_FACE),U!==R&&(U===zc?r.cullFace(r.BACK):U===Fd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ee(r.CULL_FACE),R=U}function pt(U){U!==I&&(G&&r.lineWidth(U),I=U)}function Me(U,se,oe){U?(O(r.POLYGON_OFFSET_FILL),(F!==se||N!==oe)&&(r.polygonOffset(se,oe),F=se,N=oe)):ee(r.POLYGON_OFFSET_FILL)}function Ge(U){U?O(r.SCISSOR_TEST):ee(r.SCISSOR_TEST)}function Lt(U){U===void 0&&(U=r.TEXTURE0+V-1),z!==U&&(r.activeTexture(U),z=U)}function vt(U,se,oe){oe===void 0&&(z===null?oe=r.TEXTURE0+V-1:oe=z);let be=Y[oe];be===void 0&&(be={type:void 0,texture:void 0},Y[oe]=be),(be.type!==U||be.texture!==se)&&(z!==oe&&(r.activeTexture(oe),z=oe),r.bindTexture(U,se||K[U]),be.type=U,be.texture=se)}function D(){let U=Y[z];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(U){ge.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),ge.copy(U))}function De(U){Be.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),Be.copy(U))}function Ee(U,se){let oe=c.get(se);oe===void 0&&(oe=new WeakMap,c.set(se,oe));let be=oe.get(U);be===void 0&&(be=r.getUniformBlockIndex(se,U.name),oe.set(U,be))}function ue(U,se){let be=c.get(se).get(U);l.get(se)!==be&&(r.uniformBlockBinding(se,be,U.__bindingPointIndex),l.set(se,be))}function Ve(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},z=null,Y={},f={},d=new WeakMap,h=[],g=null,_=!1,m=null,p=null,y=null,b=null,x=null,v=null,T=null,A=new ve(0,0,0),C=0,M=!1,S=null,R=null,I=null,F=null,N=null,ge.set(0,0,r.canvas.width,r.canvas.height),Be.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:O,disable:ee,bindFramebuffer:pe,drawBuffers:le,useProgram:Ne,setBlending:tt,setMaterial:ze,setFlipSided:Fe,setCullFace:Se,setLineWidth:pt,setPolygonOffset:Me,setScissorTest:Ge,activeTexture:Lt,bindTexture:vt,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:H,texImage2D:Ae,texImage3D:re,updateUBOMapping:Ee,uniformBlockBinding:ue,texStorage2D:ae,texStorage3D:we,texSubImage2D:Z,texSubImage3D:te,compressedTexSubImage2D:j,compressedTexSubImage3D:Ce,scissor:de,viewport:De,reset:Ve}}function Wb(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return h?new OffscreenCanvas(D,w):Fr("canvas")}function _(D,w,H){let Z=1,te=vt(D);if((te.width>H||te.height>H)&&(Z=H/Math.max(te.width,te.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let j=Math.floor(Z*te.width),Ce=Math.floor(Z*te.height);f===void 0&&(f=g(j,Ce));let ae=w?g(j,Ce):f;return ae.width=j,ae.height=Ce,ae.getContext("2d").drawImage(D,0,0,j,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+j+"x"+Ce+")."),ae}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){r.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(D,w,H,Z,te=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j=w;if(w===r.RED&&(H===r.FLOAT&&(j=r.R32F),H===r.HALF_FLOAT&&(j=r.R16F),H===r.UNSIGNED_BYTE&&(j=r.R8)),w===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.R8UI),H===r.UNSIGNED_SHORT&&(j=r.R16UI),H===r.UNSIGNED_INT&&(j=r.R32UI),H===r.BYTE&&(j=r.R8I),H===r.SHORT&&(j=r.R16I),H===r.INT&&(j=r.R32I)),w===r.RG&&(H===r.FLOAT&&(j=r.RG32F),H===r.HALF_FLOAT&&(j=r.RG16F),H===r.UNSIGNED_BYTE&&(j=r.RG8)),w===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RG8UI),H===r.UNSIGNED_SHORT&&(j=r.RG16UI),H===r.UNSIGNED_INT&&(j=r.RG32UI),H===r.BYTE&&(j=r.RG8I),H===r.SHORT&&(j=r.RG16I),H===r.INT&&(j=r.RG32I)),w===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGB8UI),H===r.UNSIGNED_SHORT&&(j=r.RGB16UI),H===r.UNSIGNED_INT&&(j=r.RGB32UI),H===r.BYTE&&(j=r.RGB8I),H===r.SHORT&&(j=r.RGB16I),H===r.INT&&(j=r.RGB32I)),w===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),H===r.UNSIGNED_INT&&(j=r.RGBA32UI),H===r.BYTE&&(j=r.RGBA8I),H===r.SHORT&&(j=r.RGBA16I),H===r.INT&&(j=r.RGBA32I)),w===r.RGB&&(H===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(j=r.R11F_G11F_B10F)),w===r.RGBA){let Ce=te?Is:qe.getTransfer(Z);H===r.FLOAT&&(j=r.RGBA32F),H===r.HALF_FLOAT&&(j=r.RGBA16F),H===r.UNSIGNED_BYTE&&(j=Ce===et?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(D,w){let H;return D?w===null||w===mi||w===Zr?H=r.DEPTH24_STENCIL8:w===cn?H=r.DEPTH32F_STENCIL8:w===jr&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===mi||w===Zr?H=r.DEPTH_COMPONENT24:w===cn?H=r.DEPTH_COMPONENT32F:w===jr&&(H=r.DEPTH_COMPONENT16),H}function v(D,w){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==kt&&D.minFilter!==$t?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function T(D){let w=D.target;w.removeEventListener("dispose",T),C(w),w.isVideoTexture&&u.delete(w)}function A(D){let w=D.target;w.removeEventListener("dispose",A),S(w)}function C(D){let w=n.get(D);if(w.__webglInit===void 0)return;let H=D.source,Z=d.get(H);if(Z){let te=Z[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(D),Object.keys(Z).length===0&&d.delete(H)}n.remove(D)}function M(D){let w=n.get(D);r.deleteTexture(w.__webglTexture);let H=D.source,Z=d.get(H);delete Z[w.__cacheKey],a.memory.textures--}function S(D){let w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let te=0;te<w.__webglFramebuffer[Z].length;te++)r.deleteFramebuffer(w.__webglFramebuffer[Z][te]);else r.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)r.deleteFramebuffer(w.__webglFramebuffer[Z]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=D.textures;for(let Z=0,te=H.length;Z<te;Z++){let j=n.get(H[Z]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(H[Z])}n.remove(D)}let R=0;function I(){R=0}function F(){let D=R;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),R+=1,D}function N(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function V(D,w){let H=n.get(D);if(D.isVideoTexture&&Ge(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&H.__version!==D.version){let Z=D.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,D,w);return}}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+w)}function G(D,w){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){K(H,D,w);return}t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+w)}function Q(D,w){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){K(H,D,w);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+w)}function W(D,w){let H=n.get(D);if(D.version>0&&H.__version!==D.version){O(H,D,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+w)}let z={[Ai]:r.REPEAT,[Gn]:r.CLAMP_TO_EDGE,[Dr]:r.MIRRORED_REPEAT},Y={[kt]:r.NEAREST,[Uo]:r.NEAREST_MIPMAP_NEAREST,[rr]:r.NEAREST_MIPMAP_LINEAR,[$t]:r.LINEAR,[Yr]:r.LINEAR_MIPMAP_NEAREST,[On]:r.LINEAR_MIPMAP_LINEAR},J={[hh]:r.NEVER,[_h]:r.ALWAYS,[ph]:r.LESS,[eu]:r.LEQUAL,[mh]:r.EQUAL,[bh]:r.GEQUAL,[gh]:r.GREATER,[xh]:r.NOTEQUAL};function he(D,w){if(w.type===cn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===$t||w.magFilter===Yr||w.magFilter===rr||w.magFilter===On||w.minFilter===$t||w.minFilter===Yr||w.minFilter===rr||w.minFilter===On)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,z[w.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,z[w.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,z[w.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,Y[w.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,Y[w.minFilter]),w.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===kt||w.minFilter!==rr&&w.minFilter!==On||w.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ge(D,w){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",T));let Z=w.source,te=d.get(Z);te===void 0&&(te={},d.set(Z,te));let j=N(w);if(j!==D.__cacheKey){te[j]===void 0&&(te[j]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),te[j].usedTimes++;let Ce=te[D.__cacheKey];Ce!==void 0&&(te[D.__cacheKey].usedTimes--,Ce.usedTimes===0&&M(w)),D.__cacheKey=j,D.__webglTexture=te[j].texture}return H}function Be(D,w,H){return Math.floor(Math.floor(D/H)/w)}function Le(D,w,H,Z){let j=D.updateRanges;if(j.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,H,Z,w.data);else{j.sort((re,de)=>re.start-de.start);let Ce=0;for(let re=1;re<j.length;re++){let de=j[Ce],De=j[re],Ee=de.start+de.count,ue=Be(De.start,w.width,4),Ve=Be(de.start,w.width,4);De.start<=Ee+1&&ue===Ve&&Be(De.start+De.count-1,w.width,4)===ue?de.count=Math.max(de.count,De.start+De.count-de.start):(++Ce,j[Ce]=De)}j.length=Ce+1;let ae=r.getParameter(r.UNPACK_ROW_LENGTH),we=r.getParameter(r.UNPACK_SKIP_PIXELS),Ae=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let re=0,de=j.length;re<de;re++){let De=j[re],Ee=Math.floor(De.start/4),ue=Math.ceil(De.count/4),Ve=Ee%w.width,U=Math.floor(Ee/w.width),se=ue,oe=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ve),r.pixelStorei(r.UNPACK_SKIP_ROWS,U),t.texSubImage2D(r.TEXTURE_2D,0,Ve,U,se,oe,H,Z,w.data)}D.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ae),r.pixelStorei(r.UNPACK_SKIP_PIXELS,we),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ae)}}function K(D,w,H){let Z=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=r.TEXTURE_3D);let te=ge(D,w),j=w.source;t.bindTexture(Z,D.__webglTexture,r.TEXTURE0+H);let Ce=n.get(j);if(j.version!==Ce.__version||te===!0){t.activeTexture(r.TEXTURE0+H);let ae=qe.getPrimaries(qe.workingColorSpace),we=w.colorSpace===gi?null:qe.getPrimaries(w.colorSpace),Ae=w.colorSpace===gi||ae===we?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let re=_(w.image,!1,i.maxTextureSize);re=Lt(w,re);let de=s.convert(w.format,w.colorSpace),De=s.convert(w.type),Ee=b(w.internalFormat,de,De,w.colorSpace,w.isVideoTexture);he(Z,w);let ue,Ve=w.mipmaps,U=w.isVideoTexture!==!0,se=Ce.__version===void 0||te===!0,oe=j.dataReady,be=v(w,re);if(w.isDepthTexture)Ee=x(w.format===Jr,w.type),se&&(U?t.texStorage2D(r.TEXTURE_2D,1,Ee,re.width,re.height):t.texImage2D(r.TEXTURE_2D,0,Ee,re.width,re.height,0,de,De,null));else if(w.isDataTexture)if(Ve.length>0){U&&se&&t.texStorage2D(r.TEXTURE_2D,be,Ee,Ve[0].width,Ve[0].height);for(let ne=0,$=Ve.length;ne<$;ne++)ue=Ve[ne],U?oe&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,ue.width,ue.height,de,De,ue.data):t.texImage2D(r.TEXTURE_2D,ne,Ee,ue.width,ue.height,0,de,De,ue.data);w.generateMipmaps=!1}else U?(se&&t.texStorage2D(r.TEXTURE_2D,be,Ee,re.width,re.height),oe&&Le(w,re,de,De)):t.texImage2D(r.TEXTURE_2D,0,Ee,re.width,re.height,0,de,De,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,be,Ee,Ve[0].width,Ve[0].height,re.depth);for(let ne=0,$=Ve.length;ne<$;ne++)if(ue=Ve[ne],w.format!==en)if(de!==null)if(U){if(oe)if(w.layerUpdates.size>0){let ye=ou(ue.width,ue.height,w.format,w.type);for(let ke of w.layerUpdates){let lt=ue.data.subarray(ke*ye/ue.data.BYTES_PER_ELEMENT,(ke+1)*ye/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,ke,ue.width,ue.height,1,de,lt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,0,ue.width,ue.height,re.depth,de,ue.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ne,Ee,ue.width,ue.height,re.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,0,ue.width,ue.height,re.depth,de,De,ue.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ne,Ee,ue.width,ue.height,re.depth,0,de,De,ue.data)}else{U&&se&&t.texStorage2D(r.TEXTURE_2D,be,Ee,Ve[0].width,Ve[0].height);for(let ne=0,$=Ve.length;ne<$;ne++)ue=Ve[ne],w.format!==en?de!==null?U?oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ne,0,0,ue.width,ue.height,de,ue.data):t.compressedTexImage2D(r.TEXTURE_2D,ne,Ee,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?oe&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,ue.width,ue.height,de,De,ue.data):t.texImage2D(r.TEXTURE_2D,ne,Ee,ue.width,ue.height,0,de,De,ue.data)}else if(w.isDataArrayTexture)if(U){if(se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,be,Ee,re.width,re.height,re.depth),oe)if(w.layerUpdates.size>0){let ne=ou(re.width,re.height,w.format,w.type);for(let $ of w.layerUpdates){let ye=re.data.subarray($*ne/re.data.BYTES_PER_ELEMENT,($+1)*ne/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,$,re.width,re.height,1,de,De,ye)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,de,De,re.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ee,re.width,re.height,re.depth,0,de,De,re.data);else if(w.isData3DTexture)U?(se&&t.texStorage3D(r.TEXTURE_3D,be,Ee,re.width,re.height,re.depth),oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,de,De,re.data)):t.texImage3D(r.TEXTURE_3D,0,Ee,re.width,re.height,re.depth,0,de,De,re.data);else if(w.isFramebufferTexture){if(se)if(U)t.texStorage2D(r.TEXTURE_2D,be,Ee,re.width,re.height);else{let ne=re.width,$=re.height;for(let ye=0;ye<be;ye++)t.texImage2D(r.TEXTURE_2D,ye,Ee,ne,$,0,de,De,null),ne>>=1,$>>=1}}else if(Ve.length>0){if(U&&se){let ne=vt(Ve[0]);t.texStorage2D(r.TEXTURE_2D,be,Ee,ne.width,ne.height)}for(let ne=0,$=Ve.length;ne<$;ne++)ue=Ve[ne],U?oe&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,de,De,ue):t.texImage2D(r.TEXTURE_2D,ne,Ee,de,De,ue);w.generateMipmaps=!1}else if(U){if(se){let ne=vt(re);t.texStorage2D(r.TEXTURE_2D,be,Ee,ne.width,ne.height)}oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,de,De,re)}else t.texImage2D(r.TEXTURE_2D,0,Ee,de,De,re);m(w)&&p(Z),Ce.__version=j.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function O(D,w,H){if(w.image.length!==6)return;let Z=ge(D,w),te=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+H);let j=n.get(te);if(te.version!==j.__version||Z===!0){t.activeTexture(r.TEXTURE0+H);let Ce=qe.getPrimaries(qe.workingColorSpace),ae=w.colorSpace===gi?null:qe.getPrimaries(w.colorSpace),we=w.colorSpace===gi||Ce===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ae=w.isCompressedTexture||w.image[0].isCompressedTexture,re=w.image[0]&&w.image[0].isDataTexture,de=[];for(let $=0;$<6;$++)!Ae&&!re?de[$]=_(w.image[$],!0,i.maxCubemapSize):de[$]=re?w.image[$].image:w.image[$],de[$]=Lt(w,de[$]);let De=de[0],Ee=s.convert(w.format,w.colorSpace),ue=s.convert(w.type),Ve=b(w.internalFormat,Ee,ue,w.colorSpace),U=w.isVideoTexture!==!0,se=j.__version===void 0||Z===!0,oe=te.dataReady,be=v(w,De);he(r.TEXTURE_CUBE_MAP,w);let ne;if(Ae){U&&se&&t.texStorage2D(r.TEXTURE_CUBE_MAP,be,Ve,De.width,De.height);for(let $=0;$<6;$++){ne=de[$].mipmaps;for(let ye=0;ye<ne.length;ye++){let ke=ne[ye];w.format!==en?Ee!==null?U?oe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,0,0,ke.width,ke.height,Ee,ke.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,Ve,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,0,0,ke.width,ke.height,Ee,ue,ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,Ve,ke.width,ke.height,0,Ee,ue,ke.data)}}}else{if(ne=w.mipmaps,U&&se){ne.length>0&&be++;let $=vt(de[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,be,Ve,$.width,$.height)}for(let $=0;$<6;$++)if(re){U?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,de[$].width,de[$].height,Ee,ue,de[$].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ve,de[$].width,de[$].height,0,Ee,ue,de[$].data);for(let ye=0;ye<ne.length;ye++){let lt=ne[ye].image[$].image;U?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,0,0,lt.width,lt.height,Ee,ue,lt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,Ve,lt.width,lt.height,0,Ee,ue,lt.data)}}else{U?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ee,ue,de[$]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ve,Ee,ue,de[$]);for(let ye=0;ye<ne.length;ye++){let ke=ne[ye];U?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,0,0,Ee,ue,ke.image[$]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,Ve,Ee,ue,ke.image[$])}}}m(w)&&p(r.TEXTURE_CUBE_MAP),j.__version=te.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ee(D,w,H,Z,te,j){let Ce=s.convert(H.format,H.colorSpace),ae=s.convert(H.type),we=b(H.internalFormat,Ce,ae,H.colorSpace),Ae=n.get(w),re=n.get(H);if(re.__renderTarget=w,!Ae.__hasExternalTextures){let de=Math.max(1,w.width>>j),De=Math.max(1,w.height>>j);te===r.TEXTURE_3D||te===r.TEXTURE_2D_ARRAY?t.texImage3D(te,j,we,de,De,w.depth,0,Ce,ae,null):t.texImage2D(te,j,we,de,De,0,Ce,ae,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),Me(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,te,re.__webglTexture,0,pt(w)):(te===r.TEXTURE_2D||te>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,te,re.__webglTexture,j),t.bindFramebuffer(r.FRAMEBUFFER,null)}function pe(D,w,H){if(r.bindRenderbuffer(r.RENDERBUFFER,D),w.depthBuffer){let Z=w.depthTexture,te=Z&&Z.isDepthTexture?Z.type:null,j=x(w.stencilBuffer,te),Ce=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ae=pt(w);Me(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ae,j,w.width,w.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,j,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,j,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ce,r.RENDERBUFFER,D)}else{let Z=w.textures;for(let te=0;te<Z.length;te++){let j=Z[te],Ce=s.convert(j.format,j.colorSpace),ae=s.convert(j.type),we=b(j.internalFormat,Ce,ae,j.colorSpace),Ae=pt(w);H&&Me(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ae,we,w.width,w.height):Me(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ae,we,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,we,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function le(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);let te=Z.__webglTexture,j=pt(w);if(w.depthTexture.format===Lr)Me(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,te,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,te,0);else if(w.depthTexture.format===Jr)Me(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,te,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ne(D){let w=n.get(D),H=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let Z=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",te)};Z.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=Z}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Z=D.texture.mipmaps;Z&&Z.length>0?le(w.__webglFramebuffer[0],D):le(w.__webglFramebuffer,D)}else if(H){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=r.createRenderbuffer(),pe(w.__webglDepthbuffer[Z],D,!1);else{let te=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,j)}}else{let Z=D.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),pe(w.__webglDepthbuffer,D,!1);else{let te=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,j)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function dt(D,w,H){let Z=n.get(D);w!==void 0&&ee(Z.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Ne(D)}function L(D){let w=D.texture,H=n.get(D),Z=n.get(w);D.addEventListener("dispose",A);let te=D.textures,j=D.isWebGLCubeRenderTarget===!0,Ce=te.length>1;if(Ce||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=w.version,a.memory.textures++),j){H.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[ae]=[];for(let we=0;we<w.mipmaps.length;we++)H.__webglFramebuffer[ae][we]=r.createFramebuffer()}else H.__webglFramebuffer[ae]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ae=0;ae<w.mipmaps.length;ae++)H.__webglFramebuffer[ae]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(Ce)for(let ae=0,we=te.length;ae<we;ae++){let Ae=n.get(te[ae]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=r.createTexture(),a.memory.textures++)}if(D.samples>0&&Me(D)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ae=0;ae<te.length;ae++){let we=te[ae];H.__webglColorRenderbuffer[ae]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[ae]);let Ae=s.convert(we.format,we.colorSpace),re=s.convert(we.type),de=b(we.internalFormat,Ae,re,we.colorSpace,D.isXRRenderTarget===!0),De=pt(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,De,de,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ae,r.RENDERBUFFER,H.__webglColorRenderbuffer[ae])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),pe(H.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),he(r.TEXTURE_CUBE_MAP,w);for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)ee(H.__webglFramebuffer[ae][we],D,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,we);else ee(H.__webglFramebuffer[ae],D,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(w)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ae=0,we=te.length;ae<we;ae++){let Ae=te[ae],re=n.get(Ae),de=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(de=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(de,re.__webglTexture),he(de,Ae),ee(H.__webglFramebuffer,D,Ae,r.COLOR_ATTACHMENT0+ae,de,0),m(Ae)&&p(de)}t.unbindTexture()}else{let ae=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ae=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ae,Z.__webglTexture),he(ae,w),w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)ee(H.__webglFramebuffer[we],D,w,r.COLOR_ATTACHMENT0,ae,we);else ee(H.__webglFramebuffer,D,w,r.COLOR_ATTACHMENT0,ae,0);m(w)&&p(ae),t.unbindTexture()}D.depthBuffer&&Ne(D)}function tt(D){let w=D.textures;for(let H=0,Z=w.length;H<Z;H++){let te=w[H];if(m(te)){let j=y(D),Ce=n.get(te).__webglTexture;t.bindTexture(j,Ce),p(j),t.unbindTexture()}}}let ze=[],Fe=[];function Se(D){if(D.samples>0){if(Me(D)===!1){let w=D.textures,H=D.width,Z=D.height,te=r.COLOR_BUFFER_BIT,j=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ce=n.get(D),ae=w.length>1;if(ae)for(let Ae=0;Ae<w.length;Ae++)t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let we=D.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<w.length;Ae++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(te|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(te|=r.STENCIL_BUFFER_BIT)),ae){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let re=n.get(w[Ae]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,re,0)}r.blitFramebuffer(0,0,H,Z,0,0,H,Z,te,r.NEAREST),l===!0&&(ze.length=0,Fe.length=0,ze.push(r.COLOR_ATTACHMENT0+Ae),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ze.push(j),Fe.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Fe)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ae)for(let Ae=0;Ae<w.length;Ae++){t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let re=n.get(w[Ae]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.TEXTURE_2D,re,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let w=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function pt(D){return Math.min(i.maxSamples,D.samples)}function Me(D){let w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ge(D){let w=a.render.frame;u.get(D)!==w&&(u.set(D,w),D.update())}function Lt(D,w){let H=D.colorSpace,Z=D.format,te=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==zt&&H!==gi&&(qe.getTransfer(H)===et?(Z!==en||te!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function vt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=dt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Me}function qb(r,e){function t(n,i=gi){let s,a=qe.getTransfer(i);if(n===Bn)return r.UNSIGNED_BYTE;if(n===Oo)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Bo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===jc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Kc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xc)return r.BYTE;if(n===Yc)return r.SHORT;if(n===jr)return r.UNSIGNED_SHORT;if(n===No)return r.INT;if(n===mi)return r.UNSIGNED_INT;if(n===cn)return r.FLOAT;if(n===Kr)return r.HALF_FLOAT;if(n===Zc)return r.ALPHA;if(n===Jc)return r.RGB;if(n===en)return r.RGBA;if(n===Lr)return r.DEPTH_COMPONENT;if(n===Jr)return r.DEPTH_STENCIL;if(n===Qr)return r.RED;if(n===oa)return r.RED_INTEGER;if(n===Qc)return r.RG;if(n===ko)return r.RG_INTEGER;if(n===zo)return r.RGBA_INTEGER;if(n===la||n===ca||n===ua||n===fa)if(a===et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===la)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===la)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Vo||n===Go||n===Wo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ho)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===Xo||n===Yo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===qo||n===Xo)return a===et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Yo)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jo||n===Ko||n===Zo||n===Jo||n===Qo||n===$o||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===al||n===ol)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===jo)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===ul)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ll)return a===et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===dl||n===hl||n===pl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===fl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yb=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ys(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:Xb,fragmentShader:Yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends Xn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,g=null,_=typeof XRWebGLBinding<"u",m=new yu,p={},y=t.getContextAttributes(),b=null,x=null,v=[],T=[],A=new xe,C=null,M=new wt;M.viewport=new Ze;let S=new wt;S.viewport=new Ze;let R=[M,S],I=new Mo,F=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let O=v[K];return O===void 0&&(O=new kr,v[K]=O),O.getTargetRaySpace()},this.getControllerGrip=function(K){let O=v[K];return O===void 0&&(O=new kr,v[K]=O),O.getGripSpace()},this.getHand=function(K){let O=v[K];return O===void 0&&(O=new kr,v[K]=O),O.getHandSpace()};function V(K){let O=T.indexOf(K.inputSource);if(O===-1)return;let ee=v[O];ee!==void 0&&(ee.update(K.inputSource,K.frame,c||a),ee.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",Q);for(let K=0;K<v.length;K++){let O=T[K];O!==null&&(T[K]=null,v[K].disconnect(O))}F=null,N=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(b),h=null,d=null,f=null,i=null,x=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",G),i.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,pe=null,le=null;y.depth&&(le=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=y.stencil?Jr:Lr,pe=y.stencil?Zr:mi);let Ne={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Ne),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new _n(d.textureWidth,d.textureHeight,{format:en,type:Bn,depthTexture:new Ji(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new _n(h.framebufferWidth,h.framebufferHeight,{format:en,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Le.setContext(i),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let O=0;O<K.removed.length;O++){let ee=K.removed[O],pe=T.indexOf(ee);pe>=0&&(T[pe]=null,v[pe].disconnect(ee))}for(let O=0;O<K.added.length;O++){let ee=K.added[O],pe=T.indexOf(ee);if(pe===-1){for(let Ne=0;Ne<v.length;Ne++)if(Ne>=T.length){T.push(ee),pe=Ne;break}else if(T[Ne]===null){T[Ne]=ee,pe=Ne;break}if(pe===-1)break}let le=v[pe];le&&le.connect(ee)}}let W=new P,z=new P;function Y(K,O,ee){W.setFromMatrixPosition(O.matrixWorld),z.setFromMatrixPosition(ee.matrixWorld);let pe=W.distanceTo(z),le=O.projectionMatrix.elements,Ne=ee.projectionMatrix.elements,dt=le[14]/(le[10]-1),L=le[14]/(le[10]+1),tt=(le[9]+1)/le[5],ze=(le[9]-1)/le[5],Fe=(le[8]-1)/le[0],Se=(Ne[8]+1)/Ne[0],pt=dt*Fe,Me=dt*Se,Ge=pe/(-Fe+Se),Lt=Ge*-Fe;if(O.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Lt),K.translateZ(Ge),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),le[10]===-1)K.projectionMatrix.copy(O.projectionMatrix),K.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let vt=dt+Ge,D=L+Ge,w=pt-Lt,H=Me+(pe-Lt),Z=tt*L/D*vt,te=ze*L/D*vt;K.projectionMatrix.makePerspective(w,H,Z,te,vt,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function J(K,O){O===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(O.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let O=K.near,ee=K.far;m.texture!==null&&(m.depthNear>0&&(O=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),I.near=S.near=M.near=O,I.far=S.far=M.far=ee,(F!==I.near||N!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,N=I.far),I.layers.mask=K.layers.mask|6,M.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;let pe=K.parent,le=I.cameras;J(I,pe);for(let Ne=0;Ne<le.length;Ne++)J(le[Ne],pe);le.length===2?Y(I,M,S):I.projectionMatrix.copy(M.projectionMatrix),he(K,I,pe)};function he(K,O,ee){ee===null?K.matrix.copy(O.matrixWorld):(K.matrix.copy(ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(O.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(O.projectionMatrix),K.projectionMatrixInverse.copy(O.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ki*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return p[K]};let ge=null;function Be(K,O){if(u=O.getViewerPose(c||a),g=O,u!==null){let ee=u.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let pe=!1;ee.length!==I.cameras.length&&(I.cameras.length=0,pe=!0);for(let L=0;L<ee.length;L++){let tt=ee[L],ze=null;if(h!==null)ze=h.getViewport(tt);else{let Se=f.getViewSubImage(d,tt);ze=Se.viewport,L===0&&(e.setRenderTargetTextures(x,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(x))}let Fe=R[L];Fe===void 0&&(Fe=new wt,Fe.layers.enable(L),Fe.viewport=new Ze,R[L]=Fe),Fe.matrix.fromArray(tt.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(tt.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(ze.x,ze.y,ze.width,ze.height),L===0&&(I.matrix.copy(Fe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),pe===!0&&I.cameras.push(Fe)}let le=i.enabledFeatures;if(le&&le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let L=f.getDepthInformation(ee[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(le&&le.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let L=0;L<ee.length;L++){let tt=ee[L].camera;if(tt){let ze=p[tt];ze||(ze=new Ys,p[tt]=ze);let Fe=f.getCameraImage(tt);ze.sourceTexture=Fe}}}}for(let ee=0;ee<v.length;ee++){let pe=T[ee],le=v[ee];pe!==null&&le!==void 0&&le.update(pe,O,c||a)}ge&&ge(K,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}let Le=new Kh;Le.setAnimationLoop(Be),this.setAnimationLoop=function(K){ge=K},this.dispose=function(){}}},or=new An,jb=new Te;function Kb(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ru(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,b,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Rt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Rt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),b=y.envMap,x=y.envMapRotation;b&&(m.envMap.value=b,or.copy(x),or.x*=-1,or.y*=-1,or.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),m.envMapRotation.value.setFromMatrix4(jb.makeRotationFromEuler(or)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zb(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let x=b.program;n.uniformBlockBinding(y,x)}function c(y,b){let x=i[y.id];x===void 0&&(g(y),x=u(y),i[y.id]=x,y.addEventListener("dispose",m));let v=b.program;n.updateUBOMapping(y,v);let T=e.render.frame;s[y.id]!==T&&(d(y),s[y.id]=T)}function u(y){let b=f();y.__bindingPointIndex=b;let x=r.createBuffer(),v=y.__size,T=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,v,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,x),x}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=i[y.id],x=y.uniforms,v=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let T=0,A=x.length;T<A;T++){let C=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,S=C.length;M<S;M++){let R=C[M];if(h(R,T,M,v)===!0){let I=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],N=0;for(let V=0;V<F.length;V++){let G=F[V],Q=_(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,I+N,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,N),N+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(y,b,x,v){let T=y.value,A=b+"_"+x;if(v[A]===void 0)return typeof T=="number"||typeof T=="boolean"?v[A]=T:v[A]=T.clone(),!0;{let C=v[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return v[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(y){let b=y.uniforms,x=0,v=16;for(let A=0,C=b.length;A<C;A++){let M=Array.isArray(b[A])?b[A]:[b[A]];for(let S=0,R=M.length;S<R;S++){let I=M[S],F=Array.isArray(I.value)?I.value:[I.value];for(let N=0,V=F.length;N<V;N++){let G=F[N],Q=_(G),W=x%v,z=W%Q.boundary,Y=W+z;x+=z,Y!==0&&v-Y<Q.storage&&(x+=v-Y),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=Q.storage}}}let T=x%v;return T>0&&(x+=v-T),y.__size=x,y.__cache={},this}function _(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let x=a.indexOf(b.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function p(){for(let y in i)r.deleteBuffer(i[y]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}var yl=class{constructor(e={}){let{canvas:t=yh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,v=!1;this._outputColorSpace=St;let T=0,A=0,C=null,M=-1,S=null,R=new Ze,I=new Ze,F=null,N=new ve(0),V=0,G=t.width,Q=t.height,W=1,z=null,Y=null,J=new Ze(0,0,G,Q),he=new Ze(0,0,G,Q),ge=!1,Be=new Ci,Le=!1,K=!1,O=new Te,ee=new P,pe=new Ze,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function dt(){return C===null?W:1}let L=n;function tt(E,B){return t.getContext(E,B)}try{let E={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ne,!1),L===null){let B="webgl2";if(L=tt(B,E),L===null)throw tt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ze,Fe,Se,pt,Me,Ge,Lt,vt,D,w,H,Z,te,j,Ce,ae,we,Ae,re,de,De,Ee,ue,Ve;function U(){ze=new px(L),ze.init(),Ee=new qb(L,ze),Fe=new ox(L,ze,e,Ee),Se=new Gb(L,ze),Fe.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),pt=new xx(L),Me=new Pb,Ge=new Wb(L,ze,Se,Me,Fe,Ee,pt),Lt=new cx(x),vt=new hx(x),D=new M0(L),ue=new sx(L,D),w=new mx(L,D,pt,ue),H=new _x(L,w,D,pt),re=new bx(L,Fe,Ge),ae=new lx(Me),Z=new Rb(x,Lt,vt,ze,Fe,ue,ae),te=new Kb(x,Me),j=new Db,Ce=new Bb(ze),Ae=new rx(x,Lt,vt,Se,H,h,l),we=new Hb(x,H,Fe),Ve=new Zb(L,pt,Fe,Se),de=new ax(L,ze,pt),De=new gx(L,ze,pt),pt.programs=Z.programs,x.capabilities=Fe,x.extensions=ze,x.properties=Me,x.renderLists=j,x.shadowMap=we,x.state=Se,x.info=pt}U();let se=new vu(x,L);this.xr=se,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(G,Q,!1))},this.getSize=function(E){return E.set(G,Q)},this.setSize=function(E,B,q=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,Q=B,t.width=Math.floor(E*W),t.height=Math.floor(B*W),q===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(G*W,Q*W).floor()},this.setDrawingBufferSize=function(E,B,q){G=E,Q=B,W=q,t.width=Math.floor(E*q),t.height=Math.floor(B*q),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(J)},this.setViewport=function(E,B,q,X){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,B,q,X),Se.viewport(R.copy(J).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(he)},this.setScissor=function(E,B,q,X){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,B,q,X),Se.scissor(I.copy(he).multiplyScalar(W).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(E){Se.setScissorTest(ge=E)},this.setOpaqueSort=function(E){z=E},this.setTransparentSort=function(E){Y=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,q=!0){let X=0;if(E){let k=!1;if(C!==null){let ie=C.texture.format;k=ie===zo||ie===ko||ie===oa}if(k){let ie=C.texture.type,fe=ie===Bn||ie===mi||ie===jr||ie===Zr||ie===Oo||ie===Bo,_e=Ae.getClearColor(),me=Ae.getClearAlpha(),Ie=_e.r,Ue=_e.g,Re=_e.b;fe?(g[0]=Ie,g[1]=Ue,g[2]=Re,g[3]=me,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Ie,_[1]=Ue,_[2]=Re,_[3]=me,L.clearBufferiv(L.COLOR,0,_))}else X|=L.COLOR_BUFFER_BIT}B&&(X|=L.DEPTH_BUFFER_BIT),q&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Ae.dispose(),j.dispose(),Ce.dispose(),Me.dispose(),Lt.dispose(),vt.dispose(),H.dispose(),ue.dispose(),Ve.dispose(),Z.dispose(),se.dispose(),se.removeEventListener("sessionstart",zn),se.removeEventListener("sessionend",zf),Ni.stop()};function oe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let E=pt.autoReset,B=we.enabled,q=we.autoUpdate,X=we.needsUpdate,k=we.type;U(),pt.autoReset=E,we.enabled=B,we.autoUpdate=q,we.needsUpdate=X,we.type=k}function ne(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $(E){let B=E.target;B.removeEventListener("dispose",$),ye(B)}function ye(E){ke(E),Me.remove(E)}function ke(E){let B=Me.get(E).programs;B!==void 0&&(B.forEach(function(q){Z.releaseProgram(q)}),E.isShaderMaterial&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,q,X,k,ie){B===null&&(B=le);let fe=k.isMesh&&k.matrixWorld.determinant()<0,_e=um(E,B,q,X,k);Se.setMaterial(X,fe);let me=q.index,Ie=1;if(X.wireframe===!0){if(me=w.getWireframeAttribute(q),me===void 0)return;Ie=2}let Ue=q.drawRange,Re=q.attributes.position,Ye=Ue.start*Ie,nt=(Ue.start+Ue.count)*Ie;ie!==null&&(Ye=Math.max(Ye,ie.start*Ie),nt=Math.min(nt,(ie.start+ie.count)*Ie)),me!==null?(Ye=Math.max(Ye,0),nt=Math.min(nt,me.count)):Re!=null&&(Ye=Math.max(Ye,0),nt=Math.min(nt,Re.count));let _t=nt-Ye;if(_t<0||_t===1/0)return;ue.setup(k,X,_e,q,me);let ht,rt=de;if(me!==null&&(ht=D.get(me),rt=De,rt.setIndex(ht)),k.isMesh)X.wireframe===!0?(Se.setLineWidth(X.wireframeLinewidth*dt()),rt.setMode(L.LINES)):rt.setMode(L.TRIANGLES);else if(k.isLine){let Pe=X.linewidth;Pe===void 0&&(Pe=1),Se.setLineWidth(Pe*dt()),k.isLineSegments?rt.setMode(L.LINES):k.isLineLoop?rt.setMode(L.LINE_LOOP):rt.setMode(L.LINE_STRIP)}else k.isPoints?rt.setMode(L.POINTS):k.isSprite&&rt.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))rt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Pe=k._multiDrawStarts,gt=k._multiDrawCounts,Ke=k._multiDrawCount,mn=me?D.get(me).bytesPerElement:1,pr=Me.get(X).currentProgram.getUniforms();for(let gn=0;gn<Ke;gn++)pr.setValue(L,"_gl_DrawID",gn),rt.render(Pe[gn]/mn,gt[gn])}else if(k.isInstancedMesh)rt.renderInstances(Ye,_t,k.count);else if(q.isInstancedBufferGeometry){let Pe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,gt=Math.min(q.instanceCount,Pe);rt.renderInstances(Ye,_t,gt)}else rt.render(Ye,_t)};function lt(E,B,q){E.transparent===!0&&E.side===Kt&&E.forceSinglePass===!1?(E.side=Rt,E.needsUpdate=!0,Ca(E,B,q),E.side=jt,E.needsUpdate=!0,Ca(E,B,q),E.side=Kt):Ca(E,B,q)}this.compile=function(E,B,q=null){q===null&&(q=E),p=Ce.get(q),p.init(B),b.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==q&&E.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let X=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ie=k.material;if(ie)if(Array.isArray(ie))for(let fe=0;fe<ie.length;fe++){let _e=ie[fe];lt(_e,q,k),X.add(_e)}else lt(ie,q,k),X.add(ie)}),p=b.pop(),X},this.compileAsync=function(E,B,q=null){let X=this.compile(E,B,q);return new Promise(k=>{function ie(){if(X.forEach(function(fe){Me.get(fe).currentProgram.isReady()&&X.delete(fe)}),X.size===0){k(E);return}setTimeout(ie,10)}ze.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Qe=null;function ei(E){Qe&&Qe(E)}function zn(){Ni.stop()}function zf(){Ni.start()}let Ni=new Kh;Ni.setAnimationLoop(ei),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(E){Qe=E,se.setAnimationLoop(E),E===null?Ni.stop():Ni.start()},se.addEventListener("sessionstart",zn),se.addEventListener("sessionend",zf),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,B,C),p=Ce.get(E,b.length),p.init(B),b.push(p),O.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Be.setFromProjectionMatrix(O,Tn,B.reversedDepth),K=this.localClippingEnabled,Le=ae.init(this.clippingPlanes,K),m=j.get(E,y.length),m.init(),y.push(m),se.enabled===!0&&se.isPresenting===!0){let ie=x.xr.getDepthSensingMesh();ie!==null&&Kl(ie,B,-1/0,x.sortObjects)}Kl(E,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(z,Y),Ne=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ne&&Ae.addToRenderList(m,E),this.info.render.frame++,Le===!0&&ae.beginShadows();let q=p.state.shadowsArray;we.render(q,E,B),Le===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){let ie=B.cameras;if(k.length>0)for(let fe=0,_e=ie.length;fe<_e;fe++){let me=ie[fe];Vf(X,k,E,me)}Ne&&Ae.render(E);for(let fe=0,_e=ie.length;fe<_e;fe++){let me=ie[fe];Hf(m,E,me,me.viewport)}}else k.length>0&&Vf(X,k,E,B),Ne&&Ae.render(E),Hf(m,E,B);C!==null&&A===0&&(Ge.updateMultisampleRenderTarget(C),Ge.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(x,E,B),ue.resetDefaultState(),M=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],Le===!0&&ae.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Kl(E,B,q,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Be.intersectsSprite(E)){X&&pe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(O);let fe=H.update(E),_e=E.material;_e.visible&&m.push(E,fe,_e,q,pe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Be.intersectsObject(E))){let fe=H.update(E),_e=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pe.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),pe.copy(fe.boundingSphere.center)),pe.applyMatrix4(E.matrixWorld).applyMatrix4(O)),Array.isArray(_e)){let me=fe.groups;for(let Ie=0,Ue=me.length;Ie<Ue;Ie++){let Re=me[Ie],Ye=_e[Re.materialIndex];Ye&&Ye.visible&&m.push(E,fe,Ye,q,pe.z,Re)}}else _e.visible&&m.push(E,fe,_e,q,pe.z,null)}}let ie=E.children;for(let fe=0,_e=ie.length;fe<_e;fe++)Kl(ie[fe],B,q,X)}function Hf(E,B,q,X){let k=E.opaque,ie=E.transmissive,fe=E.transparent;p.setupLightsView(q),Le===!0&&ae.setGlobalState(x.clippingPlanes,q),X&&Se.viewport(R.copy(X)),k.length>0&&Ea(k,B,q),ie.length>0&&Ea(ie,B,q),fe.length>0&&Ea(fe,B,q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Vf(E,B,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new _n(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?Kr:Bn,minFilter:On,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let ie=p.state.transmissionRenderTarget[X.id],fe=X.viewport||R;ie.setSize(fe.z*x.transmissionResolutionScale,fe.w*x.transmissionResolutionScale);let _e=x.getRenderTarget(),me=x.getActiveCubeFace(),Ie=x.getActiveMipmapLevel();x.setRenderTarget(ie),x.getClearColor(N),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Ne&&Ae.render(q);let Ue=x.toneMapping;x.toneMapping=pi;let Re=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Le===!0&&ae.setGlobalState(x.clippingPlanes,X),Ea(E,q,X),Ge.updateMultisampleRenderTarget(ie),Ge.updateRenderTargetMipmap(ie),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let nt=0,_t=B.length;nt<_t;nt++){let ht=B[nt],rt=ht.object,Pe=ht.geometry,gt=ht.material,Ke=ht.group;if(gt.side===Kt&&rt.layers.test(X.layers)){let mn=gt.side;gt.side=Rt,gt.needsUpdate=!0,Gf(rt,q,X,Pe,gt,Ke),gt.side=mn,gt.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ge.updateMultisampleRenderTarget(ie),Ge.updateRenderTargetMipmap(ie))}x.setRenderTarget(_e,me,Ie),x.setClearColor(N,V),Re!==void 0&&(X.viewport=Re),x.toneMapping=Ue}function Ea(E,B,q){let X=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ie=E.length;k<ie;k++){let fe=E[k],_e=fe.object,me=fe.geometry,Ie=fe.group,Ue=fe.material;Ue.allowOverride===!0&&X!==null&&(Ue=X),_e.layers.test(q.layers)&&Gf(_e,B,q,me,Ue,Ie)}}function Gf(E,B,q,X,k,ie){E.onBeforeRender(x,B,q,X,k,ie),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(x,B,q,X,E,ie),k.transparent===!0&&k.side===Kt&&k.forceSinglePass===!1?(k.side=Rt,k.needsUpdate=!0,x.renderBufferDirect(q,B,X,k,E,ie),k.side=jt,k.needsUpdate=!0,x.renderBufferDirect(q,B,X,k,E,ie),k.side=Kt):x.renderBufferDirect(q,B,X,k,E,ie),E.onAfterRender(x,B,q,X,k,ie)}function Ca(E,B,q){B.isScene!==!0&&(B=le);let X=Me.get(E),k=p.state.lights,ie=p.state.shadowsArray,fe=k.state.version,_e=Z.getParameters(E,k.state,ie,B,q),me=Z.getProgramCacheKey(_e),Ie=X.programs;X.environment=E.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(E.isMeshStandardMaterial?vt:Lt).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ie===void 0&&(E.addEventListener("dispose",$),Ie=new Map,X.programs=Ie);let Ue=Ie.get(me);if(Ue!==void 0){if(X.currentProgram===Ue&&X.lightsStateVersion===fe)return qf(E,_e),Ue}else _e.uniforms=Z.getUniforms(E),E.onBeforeCompile(_e,x),Ue=Z.acquireProgram(_e,me),Ie.set(me,Ue),X.uniforms=_e.uniforms;let Re=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=ae.uniform),qf(E,_e),X.needsLights=dm(E),X.lightsStateVersion=fe,X.needsLights&&(Re.ambientLightColor.value=k.state.ambient,Re.lightProbe.value=k.state.probe,Re.directionalLights.value=k.state.directional,Re.directionalLightShadows.value=k.state.directionalShadow,Re.spotLights.value=k.state.spot,Re.spotLightShadows.value=k.state.spotShadow,Re.rectAreaLights.value=k.state.rectArea,Re.ltc_1.value=k.state.rectAreaLTC1,Re.ltc_2.value=k.state.rectAreaLTC2,Re.pointLights.value=k.state.point,Re.pointLightShadows.value=k.state.pointShadow,Re.hemisphereLights.value=k.state.hemi,Re.directionalShadowMap.value=k.state.directionalShadowMap,Re.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Re.spotShadowMap.value=k.state.spotShadowMap,Re.spotLightMatrix.value=k.state.spotLightMatrix,Re.spotLightMap.value=k.state.spotLightMap,Re.pointShadowMap.value=k.state.pointShadowMap,Re.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Ue,X.uniformsList=null,Ue}function Wf(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=ns.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function qf(E,B){let q=Me.get(E);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function um(E,B,q,X,k){B.isScene!==!0&&(B=le),Ge.resetTextureUnits();let ie=B.fog,fe=X.isMeshStandardMaterial?B.environment:null,_e=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:zt,me=(X.isMeshStandardMaterial?vt:Lt).get(X.envMap||fe),Ie=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ue=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!q.morphAttributes.position,Ye=!!q.morphAttributes.normal,nt=!!q.morphAttributes.color,_t=pi;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_t=x.toneMapping);let ht=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rt=ht!==void 0?ht.length:0,Pe=Me.get(X),gt=p.state.lights;if(Le===!0&&(K===!0||E!==S)){let Jt=E===S&&X.id===M;ae.setState(X,E,Jt)}let Ke=!1;X.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==gt.state.version||Pe.outputColorSpace!==_e||k.isBatchedMesh&&Pe.batching===!1||!k.isBatchedMesh&&Pe.batching===!0||k.isBatchedMesh&&Pe.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Pe.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Pe.instancing===!1||!k.isInstancedMesh&&Pe.instancing===!0||k.isSkinnedMesh&&Pe.skinning===!1||!k.isSkinnedMesh&&Pe.skinning===!0||k.isInstancedMesh&&Pe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Pe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Pe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Pe.instancingMorph===!1&&k.morphTexture!==null||Pe.envMap!==me||X.fog===!0&&Pe.fog!==ie||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ae.numPlanes||Pe.numIntersection!==ae.numIntersection)||Pe.vertexAlphas!==Ie||Pe.vertexTangents!==Ue||Pe.morphTargets!==Re||Pe.morphNormals!==Ye||Pe.morphColors!==nt||Pe.toneMapping!==_t||Pe.morphTargetsCount!==rt)&&(Ke=!0):(Ke=!0,Pe.__version=X.version);let mn=Pe.currentProgram;Ke===!0&&(mn=Ca(X,B,k));let pr=!1,gn=!1,_s=!1,xt=mn.getUniforms(),vn=Pe.uniforms;if(Se.useProgram(mn.program)&&(pr=!0,gn=!0,_s=!0),X.id!==M&&(M=X.id,gn=!0),pr||S!==E){Se.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xt.setValue(L,"projectionMatrix",E.projectionMatrix),xt.setValue(L,"viewMatrix",E.matrixWorldInverse);let on=xt.map.cameraPosition;on!==void 0&&on.setValue(L,ee.setFromMatrixPosition(E.matrixWorld)),Fe.logarithmicDepthBuffer&&xt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&xt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,gn=!0,_s=!0)}if(k.isSkinnedMesh){xt.setOptional(L,k,"bindMatrix"),xt.setOptional(L,k,"bindMatrixInverse");let Jt=k.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),xt.setValue(L,"boneTexture",Jt.boneTexture,Ge))}k.isBatchedMesh&&(xt.setOptional(L,k,"batchingTexture"),xt.setValue(L,"batchingTexture",k._matricesTexture,Ge),xt.setOptional(L,k,"batchingIdTexture"),xt.setValue(L,"batchingIdTexture",k._indirectTexture,Ge),xt.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&xt.setValue(L,"batchingColorTexture",k._colorsTexture,Ge));let Sn=q.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&re.update(k,q,mn),(gn||Pe.receiveShadow!==k.receiveShadow)&&(Pe.receiveShadow=k.receiveShadow,xt.setValue(L,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(vn.envMap.value=me,vn.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(vn.envMapIntensity.value=B.environmentIntensity),gn&&(xt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Pe.needsLights&&fm(vn,_s),ie&&X.fog===!0&&te.refreshFogUniforms(vn,ie),te.refreshMaterialUniforms(vn,X,W,Q,p.state.transmissionRenderTarget[E.id]),ns.upload(L,Wf(Pe),vn,Ge)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ns.upload(L,Wf(Pe),vn,Ge),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&xt.setValue(L,"center",k.center),xt.setValue(L,"modelViewMatrix",k.modelViewMatrix),xt.setValue(L,"normalMatrix",k.normalMatrix),xt.setValue(L,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Jt=X.uniformsGroups;for(let on=0,Zl=Jt.length;on<Zl;on++){let Oi=Jt[on];Ve.update(Oi,mn),Ve.bind(Oi,mn)}}return mn}function fm(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function dm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,B,q){let X=Me.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Me.get(E.texture).__webglTexture=B,Me.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let q=Me.get(E);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};let hm=L.createFramebuffer();this.setRenderTarget=function(E,B=0,q=0){C=E,T=B,A=q;let X=!0,k=null,ie=!1,fe=!1;if(E){let me=Me.get(E);if(me.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(me.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(me.__hasExternalTextures)Ge.rebindTextures(E,Me.get(E.texture).__webglTexture,Me.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Re=E.depthTexture;if(me.__boundDepthTexture!==Re){if(Re!==null&&Me.has(Re)&&(E.width!==Re.image.width||E.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}let Ie=E.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(fe=!0);let Ue=Me.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ue[B])?k=Ue[B][q]:k=Ue[B],ie=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?k=Me.get(E).__webglMultisampledFramebuffer:Array.isArray(Ue)?k=Ue[q]:k=Ue,R.copy(E.viewport),I.copy(E.scissor),F=E.scissorTest}else R.copy(J).multiplyScalar(W).floor(),I.copy(he).multiplyScalar(W).floor(),F=ge;if(q!==0&&(k=hm),Se.bindFramebuffer(L.FRAMEBUFFER,k)&&X&&Se.drawBuffers(E,k),Se.viewport(R),Se.scissor(I),Se.setScissorTest(F),ie){let me=Me.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,me.__webglTexture,q)}else if(fe){let me=B;for(let Ie=0;Ie<E.textures.length;Ie++){let Ue=Me.get(E.textures[Ie]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ie,Ue.__webglTexture,q,me)}}else if(E!==null&&q!==0){let me=Me.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,me.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(E,B,q,X,k,ie,fe,_e=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Me.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(me=me[fe]),me){Se.bindFramebuffer(L.FRAMEBUFFER,me);try{let Ie=E.textures[_e],Ue=Ie.format,Re=Ie.type;if(!Fe.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&q>=0&&q<=E.height-k&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_e),L.readPixels(B,q,X,k,Ee.convert(Ue),Ee.convert(Re),ie))}finally{let Ie=C!==null?Me.get(C).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(E,B,q,X,k,ie,fe,_e=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Me.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(me=me[fe]),me)if(B>=0&&B<=E.width-X&&q>=0&&q<=E.height-k){Se.bindFramebuffer(L.FRAMEBUFFER,me);let Ie=E.textures[_e],Ue=Ie.format,Re=Ie.type;if(!Fe.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ye),L.bufferData(L.PIXEL_PACK_BUFFER,ie.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_e),L.readPixels(B,q,X,k,Ee.convert(Ue),Ee.convert(Re),0);let nt=C!==null?Me.get(C).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,nt);let _t=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await vh(L,_t,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ye),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ie),L.deleteBuffer(Ye),L.deleteSync(_t),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,q=0){let X=Math.pow(2,-q),k=Math.floor(E.image.width*X),ie=Math.floor(E.image.height*X),fe=B!==null?B.x:0,_e=B!==null?B.y:0;Ge.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,fe,_e,k,ie),Se.unbindTexture()};let pm=L.createFramebuffer(),mm=L.createFramebuffer();this.copyTextureToTexture=function(E,B,q=null,X=null,k=0,ie=null){ie===null&&(k!==0?(Ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=k,k=0):ie=0);let fe,_e,me,Ie,Ue,Re,Ye,nt,_t,ht=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(q!==null)fe=q.max.x-q.min.x,_e=q.max.y-q.min.y,me=q.isBox3?q.max.z-q.min.z:1,Ie=q.min.x,Ue=q.min.y,Re=q.isBox3?q.min.z:0;else{let Sn=Math.pow(2,-k);fe=Math.floor(ht.width*Sn),_e=Math.floor(ht.height*Sn),E.isDataArrayTexture?me=ht.depth:E.isData3DTexture?me=Math.floor(ht.depth*Sn):me=1,Ie=0,Ue=0,Re=0}X!==null?(Ye=X.x,nt=X.y,_t=X.z):(Ye=0,nt=0,_t=0);let rt=Ee.convert(B.format),Pe=Ee.convert(B.type),gt;B.isData3DTexture?(Ge.setTexture3D(B,0),gt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ge.setTexture2DArray(B,0),gt=L.TEXTURE_2D_ARRAY):(Ge.setTexture2D(B,0),gt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let Ke=L.getParameter(L.UNPACK_ROW_LENGTH),mn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),pr=L.getParameter(L.UNPACK_SKIP_PIXELS),gn=L.getParameter(L.UNPACK_SKIP_ROWS),_s=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ht.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ht.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ie),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ue),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Re);let xt=E.isDataArrayTexture||E.isData3DTexture,vn=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Sn=Me.get(E),Jt=Me.get(B),on=Me.get(Sn.__renderTarget),Zl=Me.get(Jt.__renderTarget);Se.bindFramebuffer(L.READ_FRAMEBUFFER,on.__webglFramebuffer),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,Zl.__webglFramebuffer);for(let Oi=0;Oi<me;Oi++)xt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.get(E).__webglTexture,k,Re+Oi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.get(B).__webglTexture,ie,_t+Oi)),L.blitFramebuffer(Ie,Ue,fe,_e,Ye,nt,fe,_e,L.DEPTH_BUFFER_BIT,L.NEAREST);Se.bindFramebuffer(L.READ_FRAMEBUFFER,null),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||Me.has(E)){let Sn=Me.get(E),Jt=Me.get(B);Se.bindFramebuffer(L.READ_FRAMEBUFFER,pm),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,mm);for(let on=0;on<me;on++)xt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Sn.__webglTexture,k,Re+on):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Sn.__webglTexture,k),vn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Jt.__webglTexture,ie,_t+on):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Jt.__webglTexture,ie),k!==0?L.blitFramebuffer(Ie,Ue,fe,_e,Ye,nt,fe,_e,L.COLOR_BUFFER_BIT,L.NEAREST):vn?L.copyTexSubImage3D(gt,ie,Ye,nt,_t+on,Ie,Ue,fe,_e):L.copyTexSubImage2D(gt,ie,Ye,nt,Ie,Ue,fe,_e);Se.bindFramebuffer(L.READ_FRAMEBUFFER,null),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else vn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(gt,ie,Ye,nt,_t,fe,_e,me,rt,Pe,ht.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(gt,ie,Ye,nt,_t,fe,_e,me,rt,ht.data):L.texSubImage3D(gt,ie,Ye,nt,_t,fe,_e,me,rt,Pe,ht):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ie,Ye,nt,fe,_e,rt,Pe,ht.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ie,Ye,nt,ht.width,ht.height,rt,ht.data):L.texSubImage2D(L.TEXTURE_2D,ie,Ye,nt,fe,_e,rt,Pe,ht);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ke),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,pr),L.pixelStorei(L.UNPACK_SKIP_ROWS,gn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,_s),ie===0&&B.generateMipmaps&&L.generateMipmap(gt),Se.unbindTexture()},this.initRenderTarget=function(E){Me.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),Se.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,Se.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var Jb=new fi(-1,1,1,-1,0,1),Mu=class extends Nt{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}},Qb=new Mu,Sl=class{constructor(e){this._mesh=new ut(Qb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Jb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function ep(r,e,t,n,i,s){let a=document.getElementById("clay"),o={value:!0},l=e.children.find(x=>x.isMesh&&x.material.isShaderMaterial),c=e.background,u=e.fog.color.clone(),f=new ve(16119025);n.traverse(x=>{if(!x.isMesh)return;let v=x.material,T=v.onBeforeCompile.bind(v),A=v.customProgramCacheKey();v.customProgramCacheKey=()=>A+"-clay",v.onBeforeCompile=(C,M)=>{T(C,M),C.uniforms.clay=o,C.fragmentShader=`uniform bool clay;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
 if(clay${C.uniforms.windMap?" && !windSample":""}){
   vec3 n=normalize(inverseTransformDirection(normal,viewMatrix));
   float dome=.50+.29*n.y+.16*dot(n,normalize(vec3(-.65,.42,-.55)));
   outgoingLight=vec3(1.,.975,.93)*max(.12,dome);
 }
 #include <opaque_fragment>`)}});function d(){a.setAttribute("aria-pressed",o.value),l.visible=i.visible=!o.value,e.background=o.value?f:c,e.fog.color.copy(o.value?f:u),r.shadowMap.enabled=!o.value,r.shadowMap.needsUpdate=!o.value,s()}a.onclick=()=>{o.value=!o.value,d()},d();let h=new xe,g=new _n(1,1,{samples:Math.min(4,r.capabilities.maxSamples),depthTexture:new Ji(1,1)}),_=new _n(1,1,{depthBuffer:!1,format:Qr}),m={depthMap:{value:g.depthTexture},base:{value:g.texture},shade:{value:_.texture},size:{value:h},lens:{value:new xe},logFar:{value:Math.log2(1+t.far)}},p=x=>new Sl(new rn({uniforms:m,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 q;
 uniform sampler2D depthMap,base,shade;
 uniform vec2 size,lens;
 uniform float logFar;
 float depthAt(vec2 p){return exp2(texture2D(depthMap,p).r*logFar)-1.;}
 vec3 pointAt(vec2 p){float z=depthAt(p);return vec3((p*2.-1.)*lens,-1.)*z;}
 `+x})),y=p(`
 void main(){
 vec3 p=pointAt(q);
 if(p.z < -23000.){gl_FragColor=vec4(1.);return;}
 vec2 dx=vec2(1./size.x,0.),dy=vec2(0.,1./size.y);
 vec3 a=pointAt(q+dx)-p,b=p-pointAt(q-dx),d=pointAt(q+dy)-p,e=p-pointAt(q-dy);
 vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(d.z)<abs(e.z)?d:e));
 float mpp=-p.z*2.*lens.y/size.y;
 float radius=clamp(size.y*.058,22.,75.);
 float phase=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 vec2 v=vec2(cos(phase),sin(phase));
 float sum=0.;
 for(int i=0;i<24;i++){
 float t=(float(i)+.5)/24.;
 vec2 offset=round(v*(1.4+radius*t*t));
 vec3 delta=pointAt(q+offset/size)-p;
 float len=max(length(delta),.00001);
 sum+=max(0.,(dot(n,delta)-.05*mpp)/len-.045)*(1.-smoothstep(.08,1.,len/(radius*mpp*1.6)));
 v=mat2(-.737369,.67549,-.67549,-.737369)*v;
 }
 gl_FragColor=vec4(max(.24,1.-sum*.118));
 }`),b=p(`
 void main(){
 vec3 rgb=texture2D(base,q).rgb;
 float z=depthAt(q);
 float total=0.,weight=0.;
 for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
 vec2 stepPx=vec2(float(i),float(j));
 vec2 u=q+stepPx/size;
 float diff=abs(depthAt(u)-z)*size.y/(max(.0001,z)*lens.y);
 float w=1./(1.+dot(stepPx,stepPx)*.35+diff*diff*.03);
 total+=texture2D(shade,u).r*w;weight+=w;
 }
 float factor=total/weight;
 if(max(rgb.r,max(rgb.g,rgb.b))-min(rgb.r,min(rgb.g,rgb.b))<.095) rgb*=factor;
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
 }`);return()=>{if(!o.value){r.render(e,t);return}r.getDrawingBufferSize(h),g.setSize(h.x,h.y),_.setSize(h.x,h.y),m.lens.value.set(1/t.projectionMatrix.elements[0],1/t.projectionMatrix.elements[5]),r.setRenderTarget(g),r.render(e,t),r.setRenderTarget(_),y.render(r),r.setRenderTarget(null),b.render(r)}}var tp=[[0,327],[1,2],[0,1],[1,9],[0,1],[1,1],[0,443],[1,28],[0,432],[1,41],[0,420],[1,55],[0,406],[1,70],[0,391],[1,81],[0,381],[1,87],[0,375],[1,93],[0,369],[1,99],[0,364],[1,70],[0,2],[1,32],[0,358],[1,23],[0,1],[1,49],[0,1],[1,36],[0,352],[1,25],[0,2],[1,9],[0,2],[1,35],[0,1],[1,2],[0,4],[1,36],[0,347],[1,4],[0,25],[1,5],[0,1],[1,1],[0,25],[1,19],[0,3],[1,38],[0,341],[1,5],[0,57],[1,24],[0,1],[1,12],[0,1],[1,27],[0,335],[1,6],[0,28],[1,5],[0,26],[1,25],[0,1],[1,11],[0,1],[1,3],[0,1],[1,26],[0,330],[1,6],[0,29],[1,5],[0,26],[1,27],[0,1],[1,3],[0,3],[1,1],[0,1],[1,4],[0,3],[1,1],[0,2],[1,26],[0,324],[1,8],[0,29],[1,6],[0,25],[1,17],[0,1],[1,11],[0,6],[1,11],[0,1],[1,29],[0,318],[1,9],[0,29],[1,7],[0,25],[1,16],[0,4],[1,11],[0,3],[1,12],[0,2],[1,32],[0,313],[1,9],[0,30],[1,7],[0,25],[1,16],[0,6],[1,25],[0,4],[1,33],[0,307],[1,10],[0,31],[1,7],[0,24],[1,16],[0,8],[1,25],[0,2],[1,4],[0,3],[1,31],[0,302],[1,7],[0,1],[1,2],[0,32],[1,7],[0,24],[1,16],[0,10],[1,20],[0,2],[1,8],[0,7],[1,28],[2,2],[0,296],[1,12],[0,32],[1,7],[0,24],[1,15],[0,13],[1,18],[0,6],[1,11],[0,4],[1,24],[2,6],[0,290],[1,28],[0,13],[1,2],[0,2],[1,9],[0,2],[1,1],[0,20],[1,15],[0,12],[1,19],[0,11],[1,11],[0,4],[1,19],[2,5],[3,2],[0,288],[1,29],[0,12],[1,19],[0,18],[1,14],[0,13],[1,19],[0,15],[1,9],[0,3],[1,1],[0,2],[1,15],[2,5],[3,3],[0,285],[1,64],[0,10],[1,20],[0,12],[1,20],[0,20],[1,6],[0,2],[1,3],[0,2],[1,1],[0,1],[1,11],[2,3],[3,5],[0,282],[1,94],[0,14],[1,19],[0,26],[1,2],[0,2],[1,1],[0,3],[1,2],[0,1],[1,1],[0,2],[1,3],[0,2],[1,3],[2,3],[3,5],[0,280],[1,91],[0,1],[1,5],[0,11],[1,13],[0,2],[1,5],[0,29],[1,6],[0,3],[1,11],[2,3],[3,5],[0,277],[1,46],[0,2],[1,41],[0,1],[1,2],[0,4],[1,2],[0,12],[1,20],[0,35],[1,12],[2,1],[1,2],[2,3],[3,5],[0,275],[1,47],[0,2],[1,41],[0,1],[1,1],[0,18],[1,21],[0,34],[1,17],[2,2],[3,6],[0,272],[1,91],[0,1],[1,2],[0,18],[1,20],[0,37],[1,11],[2,4],[1,1],[2,2],[3,6],[0,269],[1,29],[0,1],[1,4],[0,1],[1,4],[0,1],[1,23],[0,9],[1,21],[0,1],[1,1],[0,4],[1,3],[0,11],[1,23],[0,35],[1,9],[2,4],[3,2],[1,1],[2,2],[3,6],[0,268],[1,64],[0,9],[1,23],[0,3],[1,2],[0,2],[1,1],[0,8],[1,1],[0,1],[1,27],[0,31],[1,10],[2,3],[3,1],[1,1],[3,1],[1,1],[2,1],[3,7],[0,265],[1,66],[0,9],[1,24],[0,5],[1,3],[0,6],[1,34],[0,28],[1,5],[0,1],[1,2],[2,1],[1,1],[2,2],[3,2],[2,1],[3,1],[1,1],[2,1],[3,7],[0,262],[1,84],[0,2],[1,17],[0,4],[1,4],[0,4],[1,4],[0,1],[1,34],[0,23],[1,5],[0,1],[1,2],[2,3],[3,1],[2,1],[3,3],[1,1],[2,1],[3,7],[0,261],[1,84],[0,4],[1,18],[0,2],[1,6],[0,1],[1,5],[0,2],[1,38],[0,18],[1,5],[0,1],[1,3],[2,2],[3,6],[1,1],[3,8],[0,258],[1,86],[0,3],[1,32],[0,3],[1,41],[0,15],[1,5],[0,1],[1,3],[2,2],[3,4],[4,1],[3,1],[1,1],[2,1],[3,7],[0,256],[1,89],[0,1],[1,6],[0,2],[1,25],[0,2],[1,46],[0,12],[1,9],[2,1],[3,2],[4,3],[3,1],[0,1],[2,1],[3,7],[0,255],[1,87],[0,2],[1,7],[0,4],[1,18],[0,2],[1,3],[0,3],[1,47],[0,11],[1,9],[2,1],[3,1],[4,6],[1,1],[3,8],[0,252],[1,20],[0,1],[1,3],[0,3],[1,1],[0,1],[1,2],[0,2],[1,55],[0,3],[1,8],[0,4],[1,17],[0,2],[1,3],[0,2],[1,36],[0,3],[1,9],[0,12],[1,8],[2,1],[3,1],[4,6],[1,1],[3,8],[0,251],[1,36],[0,1],[1,6],[0,1],[1,4],[0,1],[1,4],[0,1],[1,35],[0,2],[1,10],[0,2],[1,22],[0,3],[1,36],[0,7],[1,6],[0,11],[1,2],[0,1],[1,5],[2,1],[4,6],[3,1],[0,1],[3,4],[4,3],[3,1],[0,249],[1,106],[0,2],[1,19],[0,2],[1,36],[0,10],[1,4],[0,11],[1,2],[0,1],[1,6],[3,1],[4,7],[3,3],[4,4],[3,1],[0,247],[1,7],[0,2],[1,81],[0,2],[1,16],[0,3],[1,19],[0,1],[1,13],[0,6],[1,17],[0,11],[1,4],[0,11],[1,7],[2,1],[4,7],[0,1],[2,1],[3,7],[0,246],[1,8],[0,2],[1,24],[0,42],[1,14],[0,3],[1,8],[0,3],[1,5],[0,4],[1,30],[0,8],[1,17],[0,11],[1,4],[0,11],[1,7],[2,1],[4,6],[2,1],[0,1],[2,1],[3,7],[0,244],[1,36],[0,42],[1,14],[0,2],[1,8],[0,5],[1,5],[0,2],[1,31],[0,8],[1,1],[2,3],[1,13],[0,11],[1,5],[0,11],[1,6],[2,1],[4,7],[1,1],[2,1],[3,7],[0,243],[1,37],[0,42],[1,23],[0,6],[1,38],[0,8],[1,1],[2,3],[1,13],[0,12],[1,4],[0,11],[1,6],[2,1],[4,6],[3,1],[0,1],[3,8],[0,241],[1,4],[0,1],[1,14],[0,2],[1,18],[0,42],[1,22],[0,6],[1,39],[0,8],[1,1],[2,1],[3,1],[2,1],[1,13],[0,12],[1,4],[0,12],[1,5],[3,1],[4,8],[3,2],[4,3],[3,3],[0,240],[1,19],[0,4],[1,17],[0,42],[1,21],[0,6],[1,40],[0,8],[1,1],[2,1],[3,2],[1,13],[0,13],[1,4],[0,11],[1,4],[2,1],[0,1],[4,7],[1,1],[3,2],[4,4],[3,1],[0,240],[1,10],[0,1],[1,9],[0,3],[1,18],[0,42],[1,20],[0,6],[1,41],[0,9],[2,1],[3,2],[1,13],[0,13],[1,4],[0,12],[1,2],[0,2],[1,1],[4,7],[2,1],[3,1],[4,6],[0,238],[1,12],[0,2],[1,9],[0,1],[1,19],[0,42],[1,19],[0,7],[1,18],[0,2],[1,22],[0,8],[1,1],[3,2],[2,1],[1,13],[0,10],[1,7],[0,14],[4,9],[2,1],[3,1],[4,6],[0,237],[1,14],[0,2],[1,32],[0,38],[1,18],[0,6],[1,19],[0,5],[1,5],[0,1],[1,14],[0,8],[1,1],[4,1],[3,1],[2,1],[1,3],[0,1],[1,9],[0,8],[1,9],[0,12],[1,2],[4,7],[2,1],[4,8],[0,236],[1,4],[0,1],[1,45],[0,38],[1,17],[0,6],[1,19],[0,6],[1,4],[0,3],[1,13],[0,8],[1,1],[4,2],[2,1],[1,13],[0,6],[1,10],[0,13],[3,1],[4,1],[3,1],[4,2],[5,1],[4,2],[3,1],[4,1],[1,1],[4,7],[0,235],[1,4],[0,3],[1,44],[0,38],[1,16],[0,7],[1,19],[0,7],[1,3],[0,4],[1,12],[0,8],[1,1],[4,2],[2,1],[1,14],[0,3],[1,10],[0,12],[1,1],[0,2],[3,1],[0,1],[4,8],[3,1],[4,6],[0,235],[1,4],[0,4],[1,24],[0,2],[1,18],[0,38],[1,16],[0,6],[1,21],[0,5],[1,5],[0,4],[1,11],[0,8],[1,1],[4,2],[2,1],[1,14],[0,1],[1,10],[0,12],[1,4],[0,1],[1,1],[4,2],[1,1],[4,4],[3,1],[4,7],[0,235],[1,4],[0,4],[1,25],[0,2],[1,18],[0,38],[1,15],[0,6],[1,23],[0,3],[1,7],[0,2],[1,12],[0,8],[4,3],[2,1],[1,22],[0,15],[1,3],[0,2],[1,1],[4,7],[0,1],[4,7],[0,233],[1,6],[0,3],[1,44],[2,1],[1,2],[0,1],[1,25],[0,11],[1,15],[0,5],[1,29],[0,3],[1,14],[2,1],[1,1],[0,2],[1,6],[3,1],[4,2],[2,1],[1,20],[0,14],[1,6],[0,1],[3,1],[0,1],[4,6],[0,1],[2,1],[4,6],[0,233],[1,8],[0,1],[1,44],[0,1],[1,29],[0,11],[1,16],[0,2],[1,30],[0,5],[1,14],[2,1],[1,8],[3,1],[4,2],[2,1],[1,18],[0,16],[1,7],[0,1],[2,1],[0,1],[1,1],[4,4],[1,1],[3,1],[4,5],[0,233],[1,59],[0,1],[1,24],[0,11],[1,30],[0,1],[1,16],[0,7],[1,20],[2,1],[3,1],[4,3],[2,1],[1,16],[0,18],[1,1],[0,1],[1,4],[0,1],[1,4],[4,3],[1,1],[3,2],[4,4],[0,233],[1,3],[0,2],[1,55],[0,2],[1,23],[0,11],[1,30],[0,2],[1,15],[0,7],[1,19],[2,1],[3,2],[4,3],[3,1],[1,14],[0,20],[1,2],[0,3],[1,1],[0,2],[2,1],[1,1],[0,1],[4,1],[0,1],[2,1],[3,1],[4,5],[0,233],[1,3],[0,4],[1,47],[2,1],[1,7],[0,1],[1,23],[0,11],[1,31],[0,2],[1,14],[0,7],[1,18],[2,1],[3,2],[4,4],[3,1],[1,12],[0,25],[1,1],[0,1],[2,1],[1,1],[4,1],[0,1],[1,2],[0,1],[2,1],[4,6],[0,233],[1,3],[0,6],[1,23],[0,2],[1,27],[0,1],[1,1],[0,1],[1,23],[0,11],[1,32],[0,2],[1,14],[0,5],[1,18],[2,2],[3,2],[4,5],[1,10],[0,24],[1,1],[0,3],[1,1],[4,1],[3,1],[4,2],[0,2],[3,1],[4,6],[0,233],[1,3],[0,7],[1,22],[0,4],[1,28],[0,1],[1,2],[0,1],[1,20],[0,11],[1,28],[0,1],[1,4],[0,1],[1,15],[0,3],[1,19],[2,2],[3,2],[4,5],[1,2],[0,30],[1,3],[0,3],[1,2],[2,1],[0,2],[2,1],[3,1],[4,6],[0,232],[1,5],[0,6],[1,22],[0,6],[1,51],[0,11],[1,29],[0,1],[1,27],[0,1],[1,13],[2,2],[3,2],[4,5],[2,1],[1,1],[0,28],[1,6],[0,1],[1,2],[0,2],[1,1],[2,1],[3,2],[4,4],[0,233],[1,7],[0,4],[1,22],[0,8],[1,28],[0,1],[1,20],[0,12],[1,72],[2,1],[3,2],[4,6],[1,2],[0,25],[1,8],[3,1],[0,2],[1,2],[2,1],[3,2],[4,4],[0,233],[1,9],[0,2],[1,22],[0,10],[1,24],[0,3],[1,20],[0,13],[1,72],[2,1],[3,2],[4,6],[0,25],[1,2],[0,1],[1,9],[2,2],[3,3],[4,2],[0,235],[1,34],[0,11],[1,45],[0,14],[1,73],[2,1],[3,2],[4,5],[3,1],[0,21],[1,5],[0,1],[1,7],[2,1],[3,4],[4,1],[0,237],[1,35],[0,12],[1,8],[0,2],[1,33],[0,15],[1,73],[2,2],[3,2],[4,5],[0,19],[1,14],[2,1],[3,3],[0,239],[1,37],[0,12],[1,6],[0,3],[1,32],[0,16],[3,1],[2,1],[1,72],[2,1],[3,4],[4,2],[3,1],[4,1],[0,16],[1,15],[2,2],[0,241],[1,9],[0,1],[1,28],[0,13],[1,4],[0,5],[1,20],[0,3],[1,1],[0,1],[1,5],[0,16],[3,1],[2,1],[1,74],[2,1],[3,7],[0,14],[1,15],[0,244],[1,12],[0,1],[1,16],[0,1],[1,8],[0,15],[1,2],[0,1],[1,1],[0,5],[1,19],[0,1],[1,1],[0,1],[1,2],[0,1],[1,3],[0,16],[3,2],[2,1],[1,74],[2,2],[3,6],[2,1],[0,11],[1,14],[0,246],[1,13],[0,1],[1,24],[0,17],[1,4],[0,2],[1,22],[0,3],[1,4],[0,16],[3,2],[2,1],[1,76],[2,2],[3,6],[0,6],[1,1],[0,1],[1,14],[0,249],[1,29],[0,1],[1,7],[0,20],[1,1],[0,1],[1,31],[0,15],[3,2],[2,1],[1,40],[0,29],[1,9],[2,7],[1,1],[0,5],[1,12],[0,252],[1,32],[0,27],[1,1],[0,4],[1,20],[2,1],[1,7],[0,13],[3,3],[2,1],[1,36],[0,2],[1,1],[0,30],[1,16],[2,1],[0,1],[1,4],[0,1],[1,9],[0,253],[1,32],[0,28],[1,2],[0,3],[1,20],[0,2],[1,6],[0,13],[1,1],[3,1],[2,1],[1,36],[0,35],[1,4],[2,1],[0,2],[1,10],[0,1],[1,3],[0,1],[1,7],[0,254],[1,6],[0,2],[1,12],[0,1],[1,11],[0,30],[1,2],[0,1],[1,1],[0,2],[1,17],[0,4],[1,7],[0,11],[1,1],[2,2],[1,14],[0,1],[1,20],[0,36],[1,6],[0,1],[1,10],[0,1],[1,1],[0,1],[1,7],[0,255],[1,6],[0,3],[1,12],[0,2],[1,9],[0,32],[1,2],[0,1],[1,1],[0,2],[1,10],[0,1],[1,4],[0,6],[1,5],[0,1],[1,1],[0,11],[1,15],[0,3],[1,18],[0,37],[1,5],[2,1],[0,2],[1,7],[0,1],[1,9],[0,256],[1,6],[0,4],[1,12],[0,2],[1,9],[0,33],[1,3],[0,3],[1,15],[0,6],[1,4],[0,1],[1,2],[0,11],[1,13],[0,5],[1,16],[0,39],[1,22],[0,257],[1,7],[0,2],[1,15],[0,1],[1,10],[0,33],[1,2],[0,4],[1,6],[0,1],[1,9],[0,6],[1,3],[0,1],[1,2],[0,9],[1,14],[0,6],[1,15],[0,39],[1,20],[0,258],[1,7],[0,3],[1,15],[0,1],[1,2],[0,2],[1,7],[0,33],[1,1],[0,5],[1,16],[0,7],[1,1],[0,1],[1,2],[0,8],[1,6],[0,2],[1,8],[0,6],[1,15],[0,39],[1,2],[2,2],[1,14],[0,258],[1,7],[0,1],[1,1],[0,2],[1,28],[0,33],[1,8],[0,1],[1,14],[0,6],[1,3],[0,7],[1,6],[0,4],[1,8],[0,4],[1,15],[0,40],[1,2],[3,2],[1,12],[0,259],[1,8],[0,1],[1,1],[0,1],[1,30],[0,33],[1,7],[0,2],[1,14],[0,15],[1,5],[0,6],[1,8],[0,2],[1,15],[0,41],[1,1],[4,2],[1,11],[0,260],[1,7],[0,1],[1,1],[0,2],[1,24],[0,1],[1,7],[0,33],[1,6],[0,3],[1,14],[0,14],[1,4],[0,8],[1,23],[0,41],[1,14],[0,260],[1,6],[0,3],[1,36],[0,33],[1,6],[0,3],[1,14],[0,5],[1,2],[0,5],[1,4],[0,10],[1,21],[0,39],[1,15],[0,261],[1,5],[0,5],[1,24],[0,1],[1,12],[0,33],[1,5],[0,4],[1,12],[0,5],[1,4],[0,4],[3,2],[1,1],[0,12],[1,19],[0,39],[1,15],[0,261],[1,35],[0,2],[1,4],[0,1],[1,7],[0,33],[1,4],[0,5],[1,10],[0,5],[1,9],[3,1],[4,1],[0,15],[1,16],[0,39],[1,15],[0,261],[1,10],[0,1],[1,24],[0,4],[1,12],[0,33],[1,4],[0,5],[1,8],[0,5],[1,8],[2,1],[3,2],[4,2],[0,15],[1,14],[0,21],[1,16],[0,2],[1,14],[0,262],[1,8],[0,1],[1,1],[0,1],[1,23],[0,8],[1,10],[0,34],[1,4],[0,5],[1,6],[0,5],[1,9],[2,1],[3,3],[4,2],[0,15],[1,12],[0,21],[1,32],[0,262],[1,34],[0,9],[1,4],[0,1],[1,5],[0,35],[1,4],[0,5],[1,4],[0,3],[1,12],[2,3],[0,1],[2,1],[3,2],[0,15],[1,11],[0,20],[1,24],[0,1],[1,7],[0,262],[1,35],[0,10],[1,12],[0,34],[1,3],[0,5],[1,2],[0,3],[1,13],[0,1],[1,1],[0,4],[3,2],[0,15],[1,9],[0,20],[1,24],[0,2],[1,5],[0,263],[1,20],[0,2],[1,13],[0,13],[1,11],[0,34],[1,3],[0,8],[1,13],[0,6],[1,1],[3,3],[0,15],[1,7],[0,20],[1,14],[0,2],[1,8],[0,2],[1,5],[0,263],[1,21],[0,3],[1,10],[0,15],[1,12],[0,33],[1,4],[0,6],[1,13],[0,3],[1,2],[0,1],[1,1],[0,1],[3,1],[4,1],[3,1],[4,1],[0,15],[1,5],[0,20],[1,14],[0,2],[1,1],[0,2],[1,5],[0,3],[1,3],[0,264],[1,21],[0,5],[1,10],[0,15],[1,12],[0,33],[1,4],[0,6],[1,11],[0,3],[1,5],[2,1],[3,1],[4,2],[3,2],[0,15],[1,3],[0,20],[1,13],[0,2],[1,2],[0,2],[1,5],[0,5],[1,1],[0,264],[1,5],[0,1],[1,15],[0,7],[1,8],[0,18],[1,11],[0,33],[1,4],[0,4],[1,11],[0,9],[1,1],[2,1],[4,2],[3,3],[0,15],[1,1],[0,20],[1,18],[0,1],[1,5],[0,270],[1,21],[0,9],[1,6],[0,19],[1,12],[0,33],[1,4],[0,2],[1,11],[0,11],[1,1],[4,2],[3,2],[2,2],[0,34],[1,15],[0,1],[1,7],[0,3],[1,1],[0,267],[1,8],[0,3],[1,10],[0,11],[1,4],[0,21],[1,12],[0,33],[1,16],[0,12],[1,1],[3,3],[2,1],[1,2],[0,32],[1,14],[0,1],[1,1],[0,1],[1,4],[0,1],[1,1],[0,4],[1,2],[0,265],[1,7],[0,1],[1,2],[0,1],[1,10],[0,13],[1,2],[0,23],[1,12],[0,33],[1,12],[0,1],[1,3],[0,10],[1,3],[2,4],[1,3],[0,29],[1,17],[0,2],[1,5],[0,2],[1,1],[0,267],[1,8],[0,1],[1,12],[0,40],[1,12],[0,31],[1,13],[0,2],[1,3],[0,8],[1,4],[0,1],[2,3],[1,4],[0,27],[1,18],[0,1],[1,1],[0,1],[1,5],[0,268],[1,9],[0,1],[1,11],[0,42],[1,12],[0,29],[1,15],[0,2],[1,3],[0,6],[1,8],[2,1],[1,1],[2,1],[1,1],[2,1],[0,26],[1,27],[0,267],[1,7],[0,1],[1,1],[0,2],[1,10],[0,44],[1,12],[0,22],[1,2],[0,3],[1,12],[2,1],[1,4],[0,2],[1,3],[0,5],[1,6],[2,3],[0,1],[2,3],[3,1],[0,24],[1,23],[0,1],[1,4],[0,266],[1,6],[0,2],[1,1],[0,3],[1,9],[0,46],[1,12],[0,20],[1,17],[0,2],[2,3],[1,2],[0,2],[1,3],[0,3],[1,1],[2,1],[1,5],[2,2],[3,1],[0,1],[3,2],[2,2],[3,1],[0,22],[1,27],[0,267],[1,7],[0,3],[1,1],[0,2],[1,8],[0,48],[1,12],[0,18],[1,18],[0,3],[2,1],[3,3],[1,6],[0,1],[2,1],[1,2],[2,1],[1,4],[2,2],[0,2],[3,3],[2,2],[3,1],[0,20],[1,27],[0,267],[1,9],[0,1],[1,1],[0,1],[1,3],[0,3],[1,3],[0,50],[1,12],[0,16],[1,20],[0,3],[2,1],[3,7],[0,1],[1,1],[2,1],[1,1],[2,2],[0,1],[1,3],[2,2],[1,2],[3,4],[2,3],[0,19],[1,26],[0,267],[1,15],[0,2],[1,4],[0,52],[1,12],[0,14],[1,10],[0,1],[1,8],[0,1],[1,2],[0,3],[2,1],[3,5],[1,3],[2,1],[1,1],[2,2],[1,4],[2,1],[1,2],[2,1],[3,4],[2,4],[0,17],[1,19],[0,1],[1,7],[0,266],[1,16],[0,3],[1,2],[0,54],[1,11],[0,13],[1,10],[0,3],[1,6],[0,2],[1,3],[0,1],[1,2],[2,2],[3,2],[1,4],[2,1],[1,1],[2,2],[1,5],[2,1],[1,1],[2,2],[3,3],[2,3],[1,2],[0,16],[1,25],[0,267],[1,18],[0,3],[1,2],[0,54],[1,11],[0,11],[1,10],[0,4],[1,5],[0,4],[1,6],[2,3],[1,6],[2,1],[1,8],[3,2],[2,1],[3,2],[2,3],[1,4],[0,15],[1,24],[0,266],[1,6],[0,1],[1,12],[0,2],[1,4],[0,55],[1,11],[0,9],[1,9],[0,4],[1,4],[0,7],[1,7],[2,2],[0,1],[1,5],[2,1],[1,1],[2,1],[1,7],[3,1],[2,6],[1,4],[0,15],[1,14],[0,1],[1,7],[0,266],[1,6],[0,3],[1,12],[0,1],[1,8],[0,34],[1,2],[0,15],[1,12],[0,9],[1,8],[0,3],[1,5],[0,8],[1,13],[2,1],[1,11],[2,6],[1,5],[0,15],[1,12],[0,1],[1,7],[0,266],[1,33],[0,31],[1,4],[0,15],[1,12],[0,9],[1,8],[0,1],[1,7],[0,8],[1,13],[2,1],[1,10],[2,1],[1,1],[2,5],[1,5],[0,14],[1,19],[0,266],[1,11],[0,1],[1,23],[0,29],[1,6],[0,16],[1,11],[0,7],[1,17],[0,9],[1,8],[0,1],[1,2],[0,1],[1,16],[2,1],[1,7],[0,14],[1,9],[0,1],[1,7],[0,266],[1,12],[0,2],[1,21],[0,29],[1,8],[0,15],[1,6],[0,1],[1,5],[0,5],[1,6],[0,1],[1,12],[0,9],[1,36],[0,14],[1,15],[0,266],[1,35],[0,29],[1,10],[0,15],[1,6],[0,1],[1,5],[0,3],[1,7],[0,2],[1,10],[0,11],[1,7],[0,1],[1,17],[0,1],[1,10],[0,12],[1,15],[0,266],[1,34],[0,32],[1,10],[0,16],[1,11],[0,1],[1,11],[0,1],[1,7],[0,13],[1,24],[0,1],[1,11],[0,10],[1,7],[0,1],[1,7],[0,266],[1,8],[0,1],[1,26],[0,30],[1,13],[0,15],[1,23],[0,1],[1,6],[0,15],[1,6],[0,1],[1,15],[0,1],[1,5],[0,2],[1,6],[0,8],[1,15],[0,266],[1,8],[0,2],[1,25],[0,30],[1,15],[0,15],[1,22],[0,23],[1,6],[0,1],[1,15],[2,3],[1,11],[0,6],[1,16],[0,265],[1,8],[0,2],[1,24],[0,32],[1,16],[0,16],[1,4],[0,2],[1,5],[0,2],[1,8],[0,23],[1,6],[0,1],[1,11],[2,1],[1,3],[2,1],[3,3],[1,10],[0,4],[1,6],[0,2],[1,8],[0,265],[1,9],[0,2],[1,3],[0,2],[1,19],[0,30],[1,19],[0,15],[1,10],[0,4],[1,5],[0,26],[1,5],[0,2],[1,11],[2,2],[1,2],[3,2],[2,1],[1,11],[0,2],[1,7],[0,1],[1,8],[0,265],[1,14],[0,3],[1,18],[0,31],[1,20],[0,12],[1,11],[0,5],[1,4],[0,29],[1,4],[0,2],[1,11],[2,2],[1,1],[0,1],[1,12],[0,1],[1,1],[0,1],[1,16],[0,264],[1,16],[0,2],[1,4],[0,2],[1,10],[0,32],[1,22],[0,10],[1,11],[0,5],[1,4],[0,31],[1,3],[0,3],[1,10],[2,3],[1,31],[0,264],[1,18],[0,3],[1,2],[0,2],[1,10],[0,33],[1,22],[0,8],[1,13],[0,3],[1,3],[0,34],[1,3],[0,3],[1,26],[0,1],[1,5],[0,1],[1,9],[0,264],[1,8],[0,1],[1,29],[0,29],[1,25],[0,7],[1,14],[0,1],[1,5],[0,34],[1,5],[0,1],[1,1],[0,1],[1,6],[0,1],[1,16],[0,1],[1,14],[0,264],[1,30],[0,2],[1,8],[0,27],[1,27],[0,4],[1,23],[0,34],[1,6],[0,2],[1,23],[0,1],[1,4],[0,1],[1,1],[0,2],[1,5],[0,263],[1,30],[0,3],[1,9],[0,26],[1,28],[0,2],[1,25],[0,34],[1,4],[0,4],[1,28],[0,2],[1,5],[0,263],[1,29],[0,2],[1,1],[0,2],[1,9],[0,24],[1,31],[0,1],[1,26],[0,34],[1,3],[0,6],[1,22],[0,1],[1,9],[0,263],[1,29],[0,2],[1,3],[0,2],[1,10],[0,21],[1,60],[0,34],[1,2],[0,5],[1,32],[0,263],[1,30],[0,1],[1,2],[0,2],[1,1],[0,2],[1,2],[2,1],[1,7],[0,20],[1,61],[0,34],[1,2],[0,3],[1,32],[0,263],[1,21],[0,3],[1,6],[0,2],[1,1],[0,1],[1,2],[0,2],[1,3],[2,2],[1,7],[0,17],[1,58],[2,2],[1,4],[0,34],[1,36],[0,262],[1,19],[0,3],[1,1],[0,1],[1,18],[2,3],[1,7],[0,15],[1,59],[2,3],[1,4],[0,34],[1,34],[0,262],[1,18],[0,3],[1,3],[0,1],[1,18],[2,4],[1,7],[0,14],[1,60],[2,4],[1,3],[0,34],[1,16],[0,1],[1,16],[0,261],[1,17],[0,2],[1,6],[0,1],[1,18],[2,5],[1,7],[0,10],[1,2],[0,1],[1,55],[0,1],[1,4],[2,5],[1,3],[0,35],[1,13],[0,3],[1,15],[0,260],[1,25],[0,1],[1,11],[2,4],[1,5],[2,4],[1,7],[0,9],[1,22],[0,2],[1,34],[0,3],[1,4],[2,5],[1,4],[0,33],[1,12],[0,3],[1,15],[0,260],[1,26],[0,1],[1,10],[0,1],[1,2],[2,3],[1,1],[0,1],[1,4],[2,1],[1,10],[0,6],[1,23],[0,3],[1,32],[0,5],[1,4],[2,5],[1,4],[0,33],[1,12],[0,1],[1,1],[0,1],[1,14],[0,259],[1,27],[0,1],[1,7],[0,7],[1,1],[2,3],[1,16],[0,4],[1,25],[0,3],[1,30],[0,8],[1,2],[2,3],[3,1],[2,2],[1,4],[0,33],[1,12],[0,3],[1,12],[0,259],[1,23],[0,1],[1,3],[0,1],[1,7],[0,9],[1,2],[2,2],[1,16],[0,2],[1,22],[0,1],[1,2],[0,5],[1,28],[0,9],[1,3],[2,2],[3,2],[2,3],[1,3],[0,33],[1,11],[0,4],[1,11],[0,258],[1,28],[0,1],[1,6],[0,11],[1,3],[2,1],[1,15],[0,1],[1,22],[0,10],[1,26],[0,11],[1,3],[2,2],[3,2],[2,3],[1,3],[0,33],[1,11],[0,4],[1,9],[0,258],[1,35],[0,13],[1,40],[0,10],[1,26],[0,14],[1,2],[2,2],[3,2],[2,2],[1,4],[0,33],[1,11],[0,2],[1,10],[0,257],[1,27],[0,1],[1,7],[0,15],[1,38],[0,10],[1,26],[0,15],[1,2],[2,7],[1,4],[0,33],[1,21],[0,257],[1,22],[0,5],[1,8],[0,17],[1,14],[0,1],[1,21],[0,10],[1,24],[0,1],[1,3],[0,15],[1,2],[2,6],[1,5],[0,33],[1,20],[0,256],[1,22],[0,7],[1,2],[0,1],[1,1],[0,1],[1,1],[0,19],[1,3],[2,1],[1,8],[0,2],[1,20],[0,10],[1,25],[0,2],[1,3],[0,16],[1,2],[2,5],[1,3],[0,1],[1,1],[0,33],[1,15],[0,1],[1,2],[0,256],[1,22],[0,9],[1,4],[0,21],[1,3],[2,1],[1,6],[0,4],[1,19],[0,9],[1,27],[0,2],[1,3],[0,15],[1,3],[2,5],[1,5],[0,31],[1,4],[2,1],[1,10],[0,3],[1,1],[0,255],[1,22],[0,11],[1,3],[0,22],[1,8],[0,6],[1,19],[0,7],[1,29],[0,1],[1,4],[0,15],[1,3],[2,4],[1,6],[0,29],[1,5],[2,1],[1,11],[0,1],[1,1],[0,255],[1,22],[0,38],[1,8],[0,5],[1,16],[0,2],[1,2],[0,5],[1,31],[0,2],[1,3],[0,16],[1,12],[0,27],[1,5],[2,1],[1,14],[0,254],[1,22],[0,39],[1,9],[0,3],[1,16],[0,4],[1,2],[0,3],[1,33],[0,2],[1,3],[0,15],[1,13],[0,25],[1,4],[0,1],[1,15],[0,254],[1,22],[0,41],[2,1],[1,7],[0,2],[1,16],[0,6],[1,2],[0,1],[1,6],[0,3],[1,26],[0,2],[1,3],[0,15],[1,12],[0,20],[1,2],[0,2],[1,21],[0,253],[1,22],[0,42],[1,9],[0,1],[1,16],[0,7],[1,8],[0,2],[1,33],[0,15],[1,12],[0,18],[1,7],[0,1],[1,18],[0,252],[1,23],[0,42],[1,10],[0,1],[1,16],[0,7],[1,5],[0,3],[1,30],[0,2],[1,3],[0,15],[1,13],[0,15],[1,26],[0,252],[1,23],[0,42],[1,29],[0,7],[1,3],[0,3],[1,32],[0,2],[1,3],[0,15],[1,13],[0,13],[1,27],[0,251],[1,24],[0,41],[1,31],[0,5],[1,3],[0,3],[1,34],[0,2],[1,3],[0,15],[1,13],[0,12],[1,26],[0,251],[1,26],[0,39],[1,33],[0,3],[1,3],[0,3],[1,10],[0,1],[1,8],[0,1],[1,21],[0,15],[1,13],[0,11],[1,26],[0,250],[1,27],[0,38],[1,24],[0,2],[1,9],[0,1],[1,4],[0,3],[1,8],[0,2],[1,8],[0,3],[1,21],[0,15],[1,13],[0,10],[1,25],[0,250],[1,29],[0,36],[1,24],[0,4],[1,12],[0,2],[1,9],[0,3],[1,7],[0,3],[1,23],[0,16],[1,12],[0,9],[1,25],[0,249],[1,31],[0,35],[1,23],[0,6],[1,21],[0,3],[1,7],[0,3],[1,25],[0,16],[1,12],[0,8],[1,3],[0,1],[1,20],[0,249],[1,33],[0,32],[1,24],[0,8],[1,19],[0,3],[1,7],[0,4],[1,26],[0,16],[1,12],[0,6],[1,25],[0,248],[1,35],[0,30],[1,24],[0,9],[1,18],[0,4],[1,6],[0,6],[1,26],[0,16],[1,12],[0,4],[1,2],[0,1],[1,22],[0,248],[1,37],[0,28],[1,24],[0,9],[1,18],[0,3],[1,7],[0,8],[1,24],[0,18],[1,12],[0,2],[1,26],[0,247],[1,39],[0,26],[1,25],[0,8],[1,4],[0,2],[1,13],[0,3],[1,6],[0,9],[1,23],[0,20],[1,38],[0,247],[1,39],[0,26],[1,27],[0,6],[1,4],[0,4],[1,11],[0,2],[1,7],[0,9],[1,23],[0,22],[1,13],[0,1],[1,23],[0,246],[1,39],[0,26],[1,29],[0,4],[1,4],[0,5],[1,19],[0,9],[1,24],[0,24],[1,10],[0,1],[1,23],[0,246],[1,39],[0,27],[1,22],[0,2],[1,6],[0,2],[1,4],[0,5],[1,20],[0,8],[1,22],[0,27],[1,34],[0,245],[1,40],[0,25],[1,23],[0,4],[1,10],[0,5],[1,22],[0,6],[1,22],[0,30],[1,9],[0,1],[1,22],[0,244],[1,40],[0,25],[1,23],[0,6],[1,8],[0,5],[1,24],[0,4],[1,22],[0,31],[1,9],[0,2],[1,20],[0,244],[1,40],[0,25],[1,23],[0,8],[1,6],[0,6],[1,25],[0,2],[1,22],[0,31],[1,2],[0,3],[1,7],[0,1],[1,19],[0,243],[1,33],[0,3],[1,4],[0,25],[1,24],[0,9],[1,5],[0,4],[1,10],[0,1],[1,39],[0,31],[1,4],[0,3],[1,7],[0,1],[1,17],[0,243],[1,32],[0,7],[1,1],[0,25],[1,24],[0,9],[1,6],[0,3],[1,10],[0,3],[1,37],[0,31],[1,6],[0,3],[1,24],[0,242],[1,32],[0,32],[1,25],[0,9],[1,8],[0,1],[1,10],[0,4],[1,36],[0,31],[1,8],[0,3],[1,22],[0,242],[1,32],[0,29],[1,28],[0,9],[1,18],[0,6],[1,35],[0,32],[1,9],[0,2],[1,8],[0,2],[1,12],[0,241],[1,32],[0,29],[1,28],[0,9],[1,19],[0,5],[1,35],[0,31],[1,12],[0,1],[1,10],[0,1],[1,10],[0,241],[1,32],[0,29],[1,28],[0,9],[1,4],[0,3],[1,12],[0,5],[1,4],[0,1],[1,30],[0,31],[1,14],[0,3],[1,8],[0,1],[1,9],[0,240],[1,32],[0,29],[1,30],[0,8],[1,4],[0,3],[1,11],[0,5],[1,4],[0,3],[1,29],[0,30],[1,16],[0,3],[1,8],[0,1],[1,7],[0,240],[1,32],[0,29],[1,32],[0,6],[1,5],[0,3],[1,10],[0,5],[1,4],[0,5],[1,27],[0,30],[1,18],[0,3],[1,8],[0,1],[1,6],[0,239],[1,32],[0,29],[1,34],[0,4],[1,7],[0,2],[1,10],[0,4],[1,4],[0,7],[1,24],[0,31],[1,20],[0,2],[1,9],[0,1],[1,4],[0,239],[1,33],[0,28],[1,28],[0,2],[1,6],[0,2],[1,22],[0,1],[1,4],[0,9],[1,23],[0,30],[1,22],[0,2],[1,5],[0,3],[1,5],[0,238],[1,33],[0,28],[1,28],[0,4],[1,33],[0,10],[1,22],[0,30],[1,24],[0,1],[1,4],[0,4],[1,4],[0,238],[1,33],[0,28],[1,28],[0,6],[1,31],[0,10],[1,21],[0,32],[1,28],[0,4],[1,5],[0,237],[1,33],[0,28],[1,28],[0,8],[1,20],[0,2],[1,9],[0,8],[1,23],[0,31],[1,26],[0,5],[1,6],[0,236],[1,34],[0,29],[1,26],[0,9],[1,19],[0,4],[1,9],[0,6],[1,25],[0,29],[1,28],[0,3],[1,6],[0,236],[1,35],[0,30],[1,24],[0,9],[1,6],[0,3],[1,11],[0,4],[1,10],[0,4],[1,27],[0,27],[1,38],[0,235],[1,36],[0,31],[1,22],[0,9],[1,6],[0,3],[1,13],[0,2],[1,12],[0,2],[1,15],[0,3],[1,11],[0,25],[1,38],[0,235],[1,33],[0,1],[1,3],[0,32],[1,20],[0,9],[1,7],[0,3],[1,44],[0,3],[1,12],[0,22],[1,8],[0,1],[1,19],[0,1],[1,10],[0,235],[1,32],[0,1],[1,6],[0,32],[1,18],[0,9],[1,6],[0,4],[1,43],[0,7],[1,11],[0,20],[1,39],[0,235],[1,32],[0,1],[1,5],[0,1],[1,1],[0,33],[1,16],[0,9],[1,7],[0,3],[1,44],[0,7],[1,12],[0,18],[1,10],[0,1],[1,28],[0,235],[1,43],[0,32],[1,16],[0,7],[1,6],[0,4],[1,44],[0,9],[1,12],[0,16],[1,9],[0,2],[1,28],[0,235],[1,45],[0,32],[1,16],[0,5],[1,7],[0,3],[1,9],[0,2],[1,32],[0,13],[1,11],[0,14],[1,30],[0,2],[1,7],[0,235],[1,46],[0,33],[1,16],[0,3],[1,7],[0,3],[1,9],[0,3],[1,15],[0,1],[1,16],[0,13],[1,12],[0,12],[1,30],[0,4],[1,5],[0,235],[1,49],[0,32],[1,16],[0,1],[1,8],[0,1],[1,10],[0,3],[1,31],[0,17],[1,11],[0,10],[1,15],[0,1],[1,16],[0,2],[1,5],[0,235],[1,51],[0,32],[1,23],[0,2],[1,9],[0,3],[1,31],[0,18],[1,12],[0,8],[1,18],[0,1],[1,20],[0,235],[1,50],[0,1],[1,1],[0,33],[1,32],[0,3],[1,13],[0,1],[1,18],[0,19],[1,7],[0,3],[1,2],[0,7],[1,19],[0,1],[1,18],[0,235],[1,3],[0,1],[1,49],[0,1],[1,1],[0,32],[1,30],[0,3],[1,13],[0,3],[1,16],[0,21],[1,5],[0,2],[1,2],[0,1],[1,3],[0,3],[1,39],[0,235],[1,3],[0,2],[1,6],[0,2],[1,44],[0,32],[1,28],[0,3],[1,14],[0,2],[1,16],[0,23],[1,2],[0,3],[1,7],[0,5],[1,20],[0,1],[1,4],[0,1],[1,10],[0,235],[1,4],[0,1],[1,7],[0,3],[1,43],[0,33],[1,26],[0,3],[1,6],[0,2],[1,24],[0,25],[1,8],[2,2],[1,3],[0,2],[1,25],[0,4],[1,7],[0,235],[1,14],[0,2],[1,45],[0,32],[1,24],[0,2],[1,7],[0,4],[1,22],[0,27],[1,8],[3,4],[2,1],[1,26],[0,2],[1,8],[0,235],[1,33],[0,2],[1,27],[0,33],[1,23],[0,1],[1,7],[0,6],[1,20],[0,29],[1,8],[2,3],[1,36],[0,235],[1,36],[0,1],[1,27],[0,33],[1,29],[0,8],[1,18],[0,31],[1,5],[0,1],[2,1],[1,38],[0,235],[1,33],[0,1],[1,33],[0,32],[1,27],[0,10],[1,16],[0,33],[1,3],[0,3],[1,37],[0,235],[1,33],[0,1],[1,35],[0,31],[1,26],[0,10],[1,16],[0,35],[1,3],[0,1],[1,37],[0,235],[1,60],[0,1],[1,10],[0,30],[1,25],[0,10],[1,16],[0,37],[1,1],[2,2],[1,36],[0,235],[1,35],[0,2],[1,23],[0,4],[1,9],[0,29],[1,24],[0,10],[1,16],[0,39],[1,37],[0,235],[1,35],[0,4],[1,23],[0,2],[1,11],[0,27],[1,24],[0,10],[1,16],[0,41],[1,35],[0,235],[1,35],[0,6],[1,23],[0,2],[1,11],[0,26],[1,23],[0,10],[1,16],[0,43],[1,4],[0,2],[1,27],[0,235],[1,35],[0,8],[1,36],[0,25],[1,23],[0,9],[1,16],[0,45],[1,3],[0,2],[1,26],[0,235],[1,4],[0,2],[1,29],[0,10],[1,21],[0,2],[1,1],[0,1],[1,11],[0,22],[1,26],[0,7],[1,16],[0,47],[1,5],[0,1],[1,23],[0,235],[1,6],[0,2],[1,27],[0,12],[1,20],[0,3],[1,13],[0,20],[1,28],[0,5],[1,16],[0,49],[1,3],[0,3],[1,21],[0,235],[1,8],[0,2],[1,25],[0,14],[1,17],[0,6],[1,13],[0,18],[1,30],[0,3],[1,15],[0,53],[1,2],[0,1],[1,21],[0,235],[1,10],[0,2],[1,23],[0,16],[1,16],[0,1],[1,1],[0,4],[1,2],[2,3],[1,9],[0,16],[1,17],[0,2],[1,13],[0,1],[1,15],[0,55],[1,22],[0,235],[1,35],[0,18],[1,13],[0,2],[1,3],[0,1],[1,2],[0,4],[2,2],[1,9],[0,14],[1,18],[0,2],[1,29],[0,55],[1,4],[0,2],[1,15],[0,235],[1,8],[0,3],[1,23],[0,21],[1,11],[0,2],[1,3],[0,1],[1,4],[0,4],[2,1],[1,10],[0,12],[1,18],[0,4],[1,26],[0,59],[1,2],[0,2],[1,14],[0,235],[1,8],[0,5],[1,22],[0,22],[1,9],[0,2],[1,4],[0,1],[1,5],[0,4],[1,11],[0,10],[1,18],[0,6],[1,25],[0,59],[1,5],[0,1],[1,11],[0,235],[1,8],[0,6],[1,21],[0,24],[1,7],[0,2],[1,12],[0,4],[1,5],[0,1],[1,5],[0,9],[1,7],[0,1],[1,9],[0,8],[1,23],[0,61],[1,3],[0,3],[1,9],[0,235],[1,9],[0,7],[1,18],[0,27],[1,5],[0,2],[1,3],[0,2],[1,9],[0,4],[1,5],[0,15],[1,5],[0,3],[1,7],[0,10],[1,20],[0,65],[1,2],[0,1],[1,9],[0,235],[1,12],[0,4],[1,19],[0,28],[1,4],[0,1],[1,16],[0,4],[1,4],[0,2],[1,5],[0,8],[1,4],[0,4],[1,6],[0,12],[1,19],[0,65],[1,11],[0,235],[1,35],[0,30],[1,3],[0,1],[1,2],[0,1],[1,14],[0,4],[1,3],[0,2],[1,6],[0,7],[1,3],[0,4],[1,6],[0,14],[1,16],[0,69],[1,8],[0,235],[1,35],[0,32],[1,21],[0,4],[1,3],[0,2],[1,6],[0,6],[1,3],[0,3],[1,6],[0,16],[1,14],[0,70],[1,6],[2,1],[0,235],[1,26],[0,1],[1,8],[0,34],[1,21],[0,4],[1,4],[0,2],[1,5],[0,5],[1,4],[0,1],[1,6],[0,19],[1,13],[0,69],[1,1],[2,1],[1,1],[2,3],[0,235],[1,26],[0,2],[1,9],[0,34],[1,21],[0,4],[1,4],[0,2],[1,3],[0,5],[1,11],[0,20],[1,15],[0,65],[1,3],[2,4],[0,235],[1,26],[0,2],[1,11],[0,34],[1,21],[0,4],[1,5],[0,1],[1,2],[0,4],[1,11],[0,22],[1,14],[0,65],[1,4],[2,2],[0,235],[1,41],[0,34],[1,3],[0,1],[1,17],[0,4],[1,8],[0,2],[1,11],[0,24],[1,1],[0,1],[1,5],[0,2],[1,6],[0,49],[1,2],[0,10],[1,6],[2,1],[0,235],[1,43],[0,34],[1,3],[0,1],[1,17],[0,4],[1,19],[0,27],[1,14],[0,47],[1,4],[0,8],[1,6],[2,1],[0,235],[1,45],[0,34],[1,3],[0,1],[1,17],[0,2],[1,2],[0,1],[1,16],[0,29],[1,6],[0,2],[1,5],[0,46],[1,6],[0,7],[1,6],[0,235],[1,47],[0,34],[1,3],[0,1],[1,17],[0,4],[1,15],[0,30],[1,15],[0,43],[1,8],[0,4],[1,7],[0,235],[1,49],[0,34],[1,22],[0,1],[1,15],[0,32],[1,7],[0,2],[1,5],[0,42],[1,10],[0,3],[1,6],[0,235],[1,21],[0,1],[1,10],[0,2],[1,17],[0,34],[1,17],[0,1],[1,21],[0,31],[1,7],[0,1],[1,6],[0,40],[1,12],[0,1],[1,6],[0,235],[1,21],[0,3],[1,8],[0,4],[1,17],[0,34],[1,16],[0,1],[1,22],[0,31],[1,15],[0,37],[1,19],[0,235],[1,21],[0,3],[1,8],[0,4],[1,19],[0,34],[1,16],[0,1],[1,22],[0,31],[1,15],[0,35],[1,5],[0,1],[1,13],[0,235],[1,22],[0,2],[1,10],[0,2],[1,21],[0,34],[1,11],[0,3],[1,2],[0,1],[1,22],[0,32],[1,3],[0,1],[1,10],[0,33],[1,19],[0,235],[1,59],[0,34],[1,31],[0,1],[1,7],[0,31],[1,15],[0,32],[1,18],[0,235],[1,61],[0,34],[1,29],[0,3],[1,7],[0,32],[1,14],[0,29],[1,19],[0,235],[1,9],[0,1],[1,53],[0,34],[1,27],[0,6],[1,6],[0,30],[1,16],[0,27],[1,19],[0,235],[1,9],[0,2],[1,54],[0,35],[1,24],[0,8],[1,3],[2,1],[1,2],[0,28],[1,18],[0,25],[1,19],[0,235],[1,67],[0,34],[1,3],[0,1],[1,19],[0,10],[1,2],[2,2],[1,2],[0,26],[1,20],[0,23],[1,5],[0,1],[1,13],[0,235],[1,9],[0,1],[1,59],[0,34],[1,2],[0,1],[1,19],[0,11],[1,1],[3,1],[2,1],[1,3],[0,24],[1,22],[0,21],[1,19],[0,235],[1,9],[0,1],[1,61],[0,35],[1,19],[0,13],[2,1],[1,5],[0,22],[1,5],[0,1],[1,18],[0,19],[1,19],[0,235],[1,9],[0,1],[1,10],[0,2],[1,51],[0,34],[1,18],[0,13],[1,8],[0,20],[1,6],[0,2],[1,18],[0,18],[1,4],[0,1],[1,13],[0,235],[1,73],[0,33],[1,19],[0,13],[1,10],[0,18],[1,6],[0,3],[1,19],[0,18],[1,16],[0,235],[1,73],[0,33],[1,19],[0,13],[1,12],[0,16],[1,8],[0,1],[1,14],[0,2],[1,5],[0,18],[1,14],[0,235],[1,73],[0,33],[1,19],[0,13],[1,14],[0,14],[1,13],[0,3],[1,8],[0,3],[1,5],[0,18],[1,12],[0,235],[1,4],[0,1],[1,68],[0,35],[1,18],[0,13],[1,6],[0,1],[1,8],[0,12],[1,15],[0,3],[1,8],[0,1],[1,7],[0,18],[1,10],[0,235],[1,73],[0,33],[1,22],[0,11],[1,6],[0,3],[1,8],[0,10],[1,17],[0,2],[1,10],[0,2],[1,5],[0,18],[1,8],[0,235],[1,15],[0,1],[1,57],[0,33],[1,25],[0,8],[1,6],[0,6],[1,7],[0,8],[1,19],[0,1],[1,1],[0,3],[1,6],[0,3],[1,4],[0,18],[1,7],[0,235],[1,13],[0,2],[1,58],[0,34],[1,26],[0,6],[1,6],[0,8],[1,7],[0,6],[1,21],[0,5],[1,3],[0,1],[1,2],[0,1],[1,6],[0,17],[1,6],[0,235],[1,11],[0,3],[1,1],[0,2],[1,56],[0,34],[1,15],[0,2],[1,11],[0,4],[1,9],[0,5],[1,9],[0,4],[1,23],[0,4],[1,15],[0,13],[1,7],[0,235],[1,10],[0,1],[1,2],[0,3],[1,3],[0,1],[1,17],[0,1],[1,3],[0,1],[1,4],[0,1],[1,3],[0,1],[1,3],[0,1],[1,4],[0,1],[1,13],[0,34],[1,15],[0,4],[1,11],[0,2],[1,7],[0,1],[1,3],[0,4],[1,1],[2,1],[1,8],[0,2],[1,25],[0,3],[1,15],[0,13],[1,6],[0,235],[1,11],[0,1],[1,62],[0,34],[1,14],[0,6],[1,19],[0,1],[1,4],[0,3],[2,4],[1,5],[0,1],[1,1],[0,1],[1,27],[0,2],[1,1],[0,2],[1,7],[0,1],[1,5],[0,9],[1,7],[0,235],[1,8],[0,1],[1,65],[0,32],[1,16],[0,8],[1,10],[3,1],[2,1],[1,6],[0,2],[1,3],[0,2],[1,1],[3,1],[2,4],[1,4],[0,2],[1,29],[0,4],[1,6],[0,3],[1,5],[0,7],[1,7],[0,235],[1,8],[0,3],[1,3],[0,1],[1,59],[0,32],[1,16],[0,10],[1,8],[2,2],[1,2],[0,1],[1,3],[0,1],[1,5],[0,1],[1,2],[2,5],[1,4],[2,1],[1,31],[0,2],[1,8],[0,3],[1,4],[0,7],[1,6],[0,235],[1,8],[0,5],[1,8],[0,86],[1,4],[0,2],[1,9],[0,12],[1,10],[0,3],[1,3],[2,2],[1,2],[0,1],[1,4],[0,1],[2,3],[1,4],[2,1],[1,32],[0,2],[1,8],[0,2],[1,6],[0,3],[1,7],[0,235],[1,9],[0,6],[1,7],[0,84],[1,5],[0,4],[1,7],[0,14],[1,8],[0,6],[1,1],[2,1],[1,2],[0,1],[1,1],[0,1],[1,4],[2,3],[1,41],[0,1],[1,7],[0,2],[1,4],[0,3],[1,6],[0,235],[1,11],[0,4],[1,7],[0,84],[1,5],[0,4],[1,7],[0,16],[1,7],[0,7],[2,1],[1,1],[0,1],[1,1],[0,1],[1,6],[0,1],[1,41],[0,3],[1,6],[0,3],[1,5],[2,3],[1,3],[0,235],[1,12],[0,6],[1,4],[0,84],[1,7],[0,2],[1,7],[0,18],[1,6],[0,6],[1,2],[0,1],[1,1],[0,2],[1,18],[0,1],[1,29],[0,2],[1,3],[0,2],[1,3],[0,2],[1,3],[2,5],[1,2],[0,235],[1,13],[0,8],[1,1],[0,84],[1,16],[0,20],[1,6],[0,4],[1,4],[0,1],[1,14],[0,1],[1,3],[0,3],[1,9],[0,2],[1,24],[0,1],[1,9],[2,5],[0,235],[1,3],[0,1],[1,10],[0,8],[1,1],[0,83],[1,4],[0,1],[1,11],[0,22],[1,6],[0,2],[1,18],[0,8],[1,10],[0,1],[1,35],[2,4],[0,235],[1,3],[0,1],[1,11],[0,8],[1,1],[0,82],[1,4],[0,3],[1,9],[0,24],[1,3],[2,1],[1,7],[2,2],[1,14],[0,6],[1,3],[0,1],[1,32],[0,2],[1,10],[2,1],[0,235],[1,3],[0,1],[1,12],[0,8],[1,1],[0,81],[1,4],[0,5],[1,7],[0,26],[1,3],[2,2],[1,5],[2,2],[1,15],[0,4],[1,3],[0,2],[1,30],[0,4],[1,2],[2,1],[1,7],[0,236],[1,16],[0,8],[1,1],[0,80],[1,4],[0,5],[1,7],[0,29],[1,7],[2,5],[1,14],[0,2],[1,37],[0,3],[1,2],[2,2],[1,5],[0,236],[1,17],[0,8],[1,1],[0,79],[1,5],[0,4],[1,7],[0,30],[1,5],[2,7],[0,1],[1,5],[0,1],[1,46],[0,4],[1,1],[2,1],[1,5],[0,236],[1,18],[0,8],[1,1],[0,79],[1,6],[0,2],[1,7],[0,32],[1,5],[2,2],[3,4],[0,1],[1,12],[0,1],[1,40],[0,3],[1,6],[0,236],[1,19],[0,8],[1,1],[0,77],[1,16],[0,34],[1,5],[2,1],[3,3],[2,1],[1,62],[0,236],[1,21],[0,7],[1,1],[0,76],[1,16],[0,38],[1,2],[2,1],[3,3],[2,2],[1,2],[0,1],[1,53],[2,1],[1,3],[0,236],[1,22],[0,7],[1,1],[0,76],[1,15],[0,38],[1,3],[0,1],[2,1],[3,2],[2,2],[1,2],[0,2],[1,5],[0,1],[1,46],[2,1],[1,2],[0,236],[1,23],[0,7],[1,1],[0,74],[1,16],[0,43],[1,1],[3,2],[2,2],[1,3],[0,2],[1,50],[2,3],[0,236],[1,32],[0,73],[1,15],[0,17],[1,1],[0,28],[1,1],[2,2],[1,5],[0,2],[1,49],[2,2],[0,236],[1,1],[0,1],[1,29],[0,1],[1,1],[0,72],[1,15],[0,17],[1,3],[0,27],[3,1],[2,1],[1,7],[0,2],[1,49],[0,236],[1,1],[0,1],[1,6],[0,1],[1,20],[0,4],[1,1],[0,71],[1,15],[0,17],[1,5],[0,25],[3,1],[2,1],[1,7],[0,2],[1,35],[0,2],[1,12],[0,236],[1,28],[0,6],[1,1],[0,70],[1,16],[0,16],[1,7],[0,23],[2,2],[1,44],[0,4],[1,10],[0,236],[1,29],[0,6],[1,1],[0,69],[1,5],[0,2],[1,9],[0,16],[1,9],[0,21],[1,2],[0,1],[1,7],[0,1],[1,37],[0,2],[1,10],[0,236],[1,30],[0,6],[1,1],[0,68],[1,5],[0,4],[1,7],[0,16],[1,11],[0,19],[1,4],[0,1],[1,55],[0,236],[1,32],[0,5],[1,1],[0,67],[1,6],[0,4],[1,6],[0,16],[1,13],[0,17],[1,43],[0,2],[1,15],[0,236],[1,4],[0,1],[1,28],[0,5],[1,1],[0,66],[1,8],[0,2],[1,6],[0,16],[1,15],[0,15],[1,60],[0,236],[1,11],[0,2],[1,21],[0,5],[1,1],[0,66],[1,15],[0,16],[1,17],[0,13],[1,12],[0,1],[1,6],[0,1],[1,29],[0,1],[1,10],[0,236],[1,28],[0,1],[1,7],[0,4],[1,1],[0,4],[1,6],[0,1],[1,6],[0,1],[1,32],[0,1],[1,7],[0,1],[1,21],[0,16],[1,19],[0,11],[1,19],[0,3],[1,27],[0,2],[1,9],[0,236],[1,28],[0,3],[1,90],[0,16],[1,21],[0,9],[1,16],[0,1],[1,2],[0,4],[1,37],[0,236],[1,29],[0,1],[1,1],[0,2],[1,88],[0,16],[1,23],[0,7],[1,6],[0,2],[1,12],[0,3],[1,3],[0,1],[1,33],[0,236],[1,7],[0,2],[1,22],[0,3],[1,87],[0,17],[1,24],[0,5],[1,22],[0,1],[1,5],[0,1],[1,31],[0,236],[1,121],[0,18],[1,25],[0,3],[1,28],[0,3],[1,28],[0,237],[1,121],[0,19],[1,26],[0,1],[1,24],[0,1],[1,4],[0,4],[1,26],[0,237],[1,61],[0,12],[1,4],[0,12],[1,30],[0,1],[1,2],[0,19],[1,56],[0,5],[1,6],[0,1],[1,17],[0,237],[1,62],[0,12],[1,4],[0,12],[1,31],[0,21],[1,31],[0,2],[1,21],[0,6],[1,6],[0,3],[1,15],[0,237],[1,63],[0,12],[1,4],[0,12],[1,31],[0,21],[1,31],[0,1],[1,22],[0,7],[1,4],[0,5],[1,13],[0,237],[1,33],[0,1],[1,30],[0,12],[1,4],[0,12],[1,30],[0,22],[1,55],[0,7],[1,3],[0,6],[1,8],[0,1],[1,2],[0,237],[1,34],[0,1],[1,1],[0,1],[1,9],[0,11],[1,8],[0,12],[1,4],[0,12],[1,3],[0,6],[1,21],[0,22],[1,28],[0,2],[1,26],[0,7],[1,3],[0,6],[1,6],[0,2],[1,1],[0,237],[1,37],[0,1],[1,9],[0,11],[1,8],[0,12],[1,4],[0,12],[1,3],[0,6],[1,21],[0,22],[1,57],[0,7],[1,3],[0,4],[1,9],[0,237],[1,35],[0,1],[1,12],[0,11],[1,39],[0,6],[1,7],[0,2],[1,12],[0,28],[1,33],[0,3],[1,16],[0,6],[1,4],[0,4],[1,7],[0,237],[1,31],[0,2],[1,3],[0,1],[1,1],[0,2],[1,9],[0,11],[1,39],[0,6],[1,21],[0,28],[1,32],[0,1],[1,2],[0,1],[1,17],[0,4],[1,6],[0,4],[1,5],[0,237],[1,40],[0,1],[1,9],[0,11],[1,21],[0,1],[1,43],[0,29],[1,54],[0,4],[1,6],[0,3],[1,4],[0,237],[1,42],[0,1],[1,85],[0,28],[1,16],[0,2],[1,11],[0,1],[1,25],[0,2],[1,13],[0,238],[1,42],[0,1],[1,29],[0,4],[1,4],[0,1],[1,12],[0,5],[1,30],[0,28],[1,17],[0,1],[1,10],[0,3],[1,7],[0,1],[1,17],[0,1],[1,12],[0,238],[1,41],[0,3],[1,9],[0,11],[1,6],[0,9],[1,15],[0,5],[1,9],[0,5],[1,16],[0,28],[1,29],[0,4],[1,6],[0,1],[1,28],[0,238],[1,26],[0,1],[1,27],[0,11],[1,6],[0,9],[1,3],[0,1],[1,11],[0,6],[1,8],[0,6],[1,15],[0,28],[1,30],[0,4],[1,6],[0,1],[1,26],[0,239],[1,25],[0,2],[1,27],[0,11],[1,6],[0,10],[1,3],[0,1],[1,11],[0,5],[1,8],[0,5],[1,16],[0,28],[1,31],[0,4],[1,31],[0,240],[1,36],[0,1],[1,6],[0,1],[1,10],[0,11],[1,6],[0,10],[1,16],[0,5],[1,28],[0,28],[1,13],[0,1],[1,17],[0,5],[1,26],[0,1],[1,2],[0,240],[1,37],[0,1],[1,4],[0,1],[1,12],[0,11],[1,6],[0,10],[1,16],[0,5],[1,28],[0,28],[1,12],[0,2],[1,18],[0,4],[1,26],[0,243],[1,75],[0,2],[1,1],[0,2],[1,19],[0,2],[1,30],[0,28],[1,33],[0,2],[1,28],[0,242],[1,41],[0,1],[1,4],[0,1],[1,82],[0,30],[1,62],[0,243],[1,27],[0,1],[1,79],[0,7],[1,17],[0,28],[1,8],[0,2],[1,28],[0,2],[1,21],[0,244],[1,107],[0,7],[1,17],[0,28],[1,7],[0,2],[1,28],[0,4],[1,19],[0,246],[1,37],[0,1],[1,68],[0,7],[1,17],[0,28],[1,37],[0,5],[1,17],[0,247],[1,37],[0,1],[1,15],[0,8],[1,16],[0,18],[1,8],[0,10],[1,4],[0,1],[1,11],[0,29],[1,17],[0,2],[1,19],[0,5],[1,15],[0,249],[1,36],[0,1],[1,3],[0,1],[1,11],[0,8],[1,16],[0,18],[1,8],[0,10],[1,4],[0,1],[1,12],[0,28],[1,17],[0,1],[1,21],[0,4],[1,14],[0,250],[1,40],[0,1],[1,11],[0,8],[1,16],[0,18],[1,8],[0,6],[1,21],[0,20],[1,1],[0,1],[1,5],[0,1],[1,16],[0,1],[1,23],[0,4],[1,12],[0,252],[1,51],[0,8],[1,16],[0,17],[1,9],[0,6],[1,13],[2,1],[1,8],[0,15],[1,1],[0,2],[1,1],[0,2],[1,21],[0,1],[1,26],[0,3],[1,10],[0,254],[1,41],[0,4],[1,5],[0,8],[1,16],[0,17],[1,9],[0,6],[1,6],[0,3],[1,4],[2,2],[1,7],[0,5],[1,1],[0,1],[1,7],[0,1],[1,17],[0,1],[1,8],[0,1],[1,28],[0,1],[1,10],[0,257],[1,41],[0,2],[1,5],[0,8],[1,16],[0,17],[1,9],[0,6],[1,6],[0,3],[1,4],[2,1],[1,6],[2,1],[3,1],[4,1],[3,5],[1,13],[0,1],[1,11],[0,3],[1,6],[0,3],[1,37],[0,259],[1,41],[0,1],[1,1],[0,2],[1,2],[0,8],[1,33],[3,1],[1,2],[2,1],[3,4],[2,1],[1,17],[2,4],[1,8],[0,6],[1,4],[0,6],[1,1],[0,2],[1,11],[0,4],[1,6],[0,3],[1,35],[0,261],[1,43],[0,1],[1,34],[2,5],[3,3],[4,1],[3,9],[2,1],[1,9],[2,8],[3,3],[2,2],[1,6],[0,6],[1,4],[0,6],[1,1],[0,1],[1,13],[0,4],[1,6],[0,1],[1,35],[0,263],[1,14],[0,1],[1,55],[2,10],[3,10],[4,2],[3,3],[2,2],[1,3],[2,7],[3,12],[2,2],[1,3],[0,5],[1,5],[0,6],[1,16],[0,2],[1,42],[0,265],[1,12],[0,3],[1,61],[2,5],[3,13],[2,2],[1,1],[2,9],[3,17],[2,1],[1,1],[0,2],[1,6],[0,3],[1,62],[0,267],[1,12],[0,2],[1,26],[0,4],[1,43],[2,6],[1,6],[2,8],[3,12],[2,1],[0,16],[1,32],[0,1],[1,27],[0,269],[1,38],[0,6],[1,63],[2,5],[3,3],[2,1],[3,2],[1,1],[0,17],[1,5],[0,3],[1,23],[0,2],[1,25],[0,271],[1,38],[0,6],[1,11],[0,6],[1,5],[0,22],[1,30],[0,18],[1,4],[0,2],[1,24],[0,4],[1,22],[0,273],[1,13],[0,1],[1,22],[0,1],[1,1],[0,5],[1,10],[0,36],[1,3],[0,3],[1,5],[0,7],[1,4],[0,33],[1,15],[0,1],[1,7],[0,1],[1,1],[0,1],[1,20],[0,275],[1,12],[0,1],[1,23],[0,1],[1,2],[0,2],[1,10],[0,37],[1,3],[0,3],[1,5],[0,44],[1,15],[0,2],[1,28],[0,277],[1,37],[0,1],[1,11],[0,38],[1,3],[0,3],[1,5],[0,44],[1,16],[0,2],[1,26],[0,279],[1,47],[0,39],[1,3],[0,3],[1,5],[0,44],[1,17],[0,2],[1,24],[0,281],[1,45],[0,40],[1,3],[0,3],[1,5],[0,44],[1,18],[0,2],[1,22],[0,283],[1,43],[0,41],[1,4],[0,2],[1,5],[0,44],[1,19],[0,2],[1,20],[0,285],[1,38],[0,1],[1,2],[0,42],[1,4],[0,2],[1,5],[0,44],[1,20],[0,2],[1,2],[0,1],[1,3],[0,3],[1,9],[0,287],[1,6],[0,1],[1,29],[0,1],[1,2],[0,43],[1,3],[0,3],[1,5],[0,45],[1,20],[0,5],[1,3],[0,1],[1,9],[0,289],[1,4],[0,2],[1,28],[0,1],[1,3],[0,43],[1,3],[0,3],[1,5],[0,44],[1,22],[0,5],[1,11],[0,291],[1,4],[0,2],[1,26],[0,2],[1,3],[0,43],[1,3],[0,3],[1,5],[0,44],[1,23],[0,3],[1,11],[0,293],[1,3],[0,1],[1,26],[0,3],[1,3],[0,43],[1,3],[0,3],[1,5],[0,44],[1,36],[0,295],[1,28],[0,4],[1,2],[0,44],[1,3],[0,3],[1,5],[0,44],[1,35],[0,297],[1,26],[0,4],[1,3],[0,44],[1,1],[2,1],[1,9],[0,45],[1,33],[0,299],[1,24],[0,5],[1,3],[0,44],[2,2],[1,1],[0,3],[2,2],[1,3],[0,44],[1,33],[0,301],[1,7],[0,1],[1,16],[0,4],[1,4],[0,41],[1,5],[0,3],[3,1],[2,1],[1,3],[0,44],[1,32],[0,303],[1,20],[0,2],[1,3],[0,1],[1,5],[0,41],[1,5],[0,3],[3,1],[2,1],[1,3],[0,44],[1,31],[0,305],[1,18],[0,4],[1,2],[0,1],[1,5],[0,41],[1,5],[0,3],[3,1],[2,2],[1,2],[0,44],[1,30],[0,307],[1,16],[0,6],[2,1],[1,5],[0,42],[1,8],[2,3],[1,2],[0,44],[1,29],[0,309],[1,15],[0,7],[3,1],[1,1],[2,3],[0,1],[1,3],[0,1],[1,4],[0,1],[1,4],[0,1],[1,10],[0,1],[1,2],[2,1],[1,1],[2,2],[1,1],[2,1],[1,16],[2,2],[3,1],[1,2],[0,44],[1,28],[0,311],[1,12],[4,1],[3,2],[1,1],[0,5],[1,1],[4,5],[3,4],[2,4],[3,1],[2,4],[3,1],[2,19],[1,15],[2,2],[3,4],[0,44],[1,27],[0,313],[1,10],[4,1],[3,3],[4,2],[1,1],[0,2],[1,2],[3,1],[4,6],[3,22],[2,11],[1,11],[2,3],[3,3],[4,3],[2,1],[1,29],[0,8],[1,31],[0,315],[1,8],[0,1],[2,1],[3,2],[4,5],[1,2],[3,1],[4,10],[3,20],[2,11],[1,8],[2,5],[3,3],[4,3],[3,2],[2,2],[1,64],[0,317],[1,7],[0,1],[1,1],[3,1],[4,7],[3,1],[4,13],[3,19],[2,23],[3,9],[2,3],[1,61],[0,319],[1,2],[2,1],[1,2],[3,1],[0,3],[2,1],[3,1],[4,20],[3,18],[2,24],[3,9],[2,5],[1,57],[0,321],[1,1],[2,2],[1,1],[0,5],[1,1],[3,1],[4,19],[3,17],[2,9],[1,4],[2,13],[3,9],[2,5],[1,55],[0,323],[1,3],[0,1],[1,1],[0,5],[2,1],[3,1],[4,17],[3,17],[2,7],[1,10],[2,4],[1,1],[2,5],[3,8],[2,7],[1,52],[0,325],[1,4],[0,6],[1,1],[3,1],[4,17],[3,15],[2,6],[1,14],[2,1],[1,4],[2,4],[3,7],[2,9],[1,49],[0,327],[1,3],[0,6],[1,1],[3,2],[4,16],[3,14],[2,6],[1,11],[0,4],[1,6],[2,4],[3,6],[2,11],[1,12],[0,1],[1,33],[0,329],[1,3],[0,4],[1,1],[3,6],[4,12],[3,15],[2,5],[1,12],[0,4],[1,6],[2,4],[3,7],[2,12],[1,13],[0,1],[1,1],[0,1],[1,1],[0,1],[1,1],[0,3],[1,21],[0,331],[1,3],[0,3],[3,10],[4,8],[3,15],[2,5],[1,13],[0,4],[1,6],[2,5],[3,7],[2,15],[1,38],[0,333],[1,3],[0,1],[2,1],[0,1],[1,1],[3,29],[2,6],[1,14],[0,4],[1,6],[2,6],[3,7],[2,20],[1,31],[0,335],[1,3],[0,3],[1,1],[3,27],[2,6],[1,15],[0,4],[1,6],[2,7],[3,6],[2,21],[1,8],[0,1],[1,20],[0,337],[1,1],[0,3],[1,1],[3,14],[2,4],[3,8],[2,7],[1,16],[0,4],[1,6],[2,8],[3,7],[2,21],[1,26],[0,340],[1,2],[2,3],[3,8],[1,7],[0,1],[3,7],[2,7],[1,21],[3,1],[1,6],[2,1],[0,1],[1,4],[2,6],[3,4],[2,19],[1,25],[0,341],[1,3],[2,5],[0,1],[2,1],[3,2],[0,1],[3,1],[0,7],[3,3],[2,10],[1,19],[2,3],[3,1],[2,2],[1,4],[0,1],[1,1],[0,7],[1,2],[2,1],[3,5],[2,18],[1,24],[0,343],[1,4],[2,3],[0,1],[2,3],[0,1],[1,1],[0,6],[1,1],[2,2],[0,1],[1,1],[2,9],[1,14],[2,6],[3,3],[2,1],[1,3],[0,1],[1,1],[2,1],[1,1],[0,9],[1,1],[2,1],[3,4],[2,17],[1,7],[0,1],[1,16],[0,346],[1,2],[2,3],[0,1],[2,3],[0,1],[1,1],[0,6],[1,1],[2,2],[0,1],[1,5],[2,8],[1,1],[2,14],[3,4],[2,1],[1,2],[0,3],[2,1],[1,1],[2,1],[0,9],[1,1],[3,4],[2,18],[1,2],[0,1],[1,6],[0,1],[1,13],[0,348],[1,2],[2,3],[0,1],[2,1],[0,3],[1,1],[0,5],[1,1],[2,1],[0,2],[1,1],[0,3],[1,3],[2,20],[3,4],[2,1],[1,1],[0,5],[2,1],[0,1],[2,1],[0,8],[1,1],[2,1],[3,2],[2,18],[1,3],[0,1],[1,3],[0,1],[1,16],[0,349],[1,2],[0,1],[1,2],[0,1],[2,1],[0,9],[1,1],[2,1],[0,1],[1,1],[0,6],[1,1],[2,20],[3,4],[1,1],[0,5],[2,1],[0,2],[2,1],[0,8],[2,1],[3,1],[2,8],[0,2],[1,1],[2,7],[1,4],[0,1],[1,2],[0,2],[1,1],[0,2],[1,13],[0,351],[1,2],[0,1],[1,1],[0,1],[1,1],[0,9],[1,1],[0,2],[1,1],[0,6],[1,1],[2,5],[0,3],[1,4],[2,8],[3,1],[2,3],[1,1],[0,5],[2,1],[0,2],[1,1],[0,7],[1,1],[2,6],[0,1],[2,2],[1,1],[0,5],[1,1],[2,3],[1,7],[0,4],[1,1],[0,1],[1,12],[0,353],[1,40],[3,6],[1,20],[2,4],[3,1],[2,2],[1,9],[2,1],[1,1],[2,2],[1,24],[0,355],[1,33],[2,1],[1,4],[2,1],[3,5],[2,2],[1,18],[2,8],[1,1],[2,1],[1,34],[0,357],[1,27],[2,1],[1,7],[2,4],[3,2],[2,3],[1,19],[2,8],[1,35],[0,359],[1,19],[2,1],[1,7],[0,3],[1,1],[0,5],[1,5],[0,20],[1,8],[0,9],[1,1],[0,4],[1,1],[0,1],[1,19],[0,361],[1,12],[0,7],[1,4],[2,2],[1,1],[0,3],[1,2],[0,1],[1,1],[0,12],[1,5],[0,12],[1,5],[0,13],[1,12],[0,6],[2,1],[1,3],[0,363],[1,11],[2,1],[0,4],[1,10],[0,1],[1,5],[0,12],[1,5],[0,12],[1,5],[0,12],[1,2],[0,3],[1,11],[0,3],[1,1],[2,1],[1,1],[0,365],[1,10],[0,1],[1,20],[0,12],[1,5],[0,12],[1,5],[0,12],[1,2],[0,3],[1,12],[0,3],[1,1],[0,367],[1,9],[0,1],[1,20],[0,12],[1,5],[0,12],[1,5],[0,12],[1,2],[0,3],[1,12],[0,372],[1,29],[0,12],[1,5],[0,12],[1,5],[0,12],[1,1],[0,4],[1,12],[0,374],[1,19],[0,4],[1,4],[0,12],[1,5],[0,12],[1,5],[0,12],[1,1],[0,4],[1,12],[0,375],[1,18],[0,4],[1,4],[0,12],[1,5],[0,12],[1,5],[0,12],[1,1],[0,4],[1,12],[0,376],[1,17],[0,4],[1,4],[0,12],[1,5],[0,12],[1,5],[0,12],[1,1],[0,4],[1,11],[0,378],[1,24],[0,12],[1,5],[0,12],[1,5],[0,12],[1,15],[0,380],[1,23],[0,12],[1,5],[0,12],[1,5],[0,12],[1,14],[0,383],[1,21],[0,12],[1,5],[0,12],[1,5],[0,12],[1,13],[0,385],[1,20],[0,12],[1,5],[0,12],[1,5],[0,12],[1,12],[0,387],[1,19],[0,12],[1,5],[0,12],[1,5],[0,12],[1,11],[0,390],[1,17],[0,12],[1,5],[0,12],[1,5],[0,12],[1,10],[0,392],[1,16],[0,12],[1,5],[0,12],[1,5],[0,12],[1,9],[0,395],[1,14],[0,12],[1,5],[0,12],[1,5],[0,12],[1,7],[0,398],[1,13],[0,12],[1,5],[0,12],[1,5],[0,12],[1,6],[0,401],[1,11],[0,12],[1,5],[0,12],[1,5],[0,12],[1,5],[0,404],[1,7],[2,2],[1,50],[0,407],[1,4],[2,4],[1,48],[0,410],[2,6],[1,45],[0,420],[1,41],[0,330]];var tp1=[[0,327],[1,2],[0,1],[1,9],[0,1],[1,1],[0,443],[1,28],[0,432],[1,41],[0,420],[1,55],[0,406],[1,70],[0,391],[1,81],[0,381],[1,87],[0,375],[1,93],[0,369],[1,99],[0,364],[1,70],[0,2],[1,32],[0,358],[1,23],[0,1],[1,49],[0,1],[1,36],[0,352],[1,25],[0,2],[1,9],[0,2],[1,35],[0,1],[1,2],[0,4],[1,36],[0,347],[1,4],[0,25],[1,5],[0,1],[1,1],[0,25],[1,19],[0,3],[1,38],[0,341],[1,5],[0,57],[1,24],[0,1],[1,12],[0,1],[1,27],[0,335],[1,6],[0,28],[1,5],[0,26],[1,25],[0,1],[1,11],[0,1],[1,3],[0,1],[1,26],[0,330],[1,6],[0,29],[1,5],[0,26],[1,27],[0,1],[1,3],[0,3],[1,1],[0,1],[1,4],[0,3],[1,1],[0,2],[1,26],[0,324],[1,8],[0,29],[1,6],[0,25],[1,17],[0,1],[1,11],[0,6],[1,11],[0,1],[1,29],[0,318],[1,9],[0,29],[1,7],[0,25],[1,16],[0,4],[1,11],[0,3],[1,12],[0,2],[1,32],[0,313],[1,9],[0,30],[1,7],[0,25],[1,16],[0,6],[1,25],[0,4],[1,33],[0,307],[1,10],[0,31],[1,7],[0,24],[1,16],[0,8],[1,25],[0,2],[1,4],[0,3],[1,31],[0,302],[1,7],[0,1],[1,2],[0,32],[1,7],[0,24],[1,16],[0,10],[1,20],[0,2],[1,8],[0,7],[1,28],[2,2],[0,296],[1,12],[0,32],[1,7],[0,24],[1,15],[0,13],[1,18],[0,6],[1,11],[0,4],[1,24],[2,6],[0,290],[1,28],[0,13],[1,2],[0,2],[1,9],[0,2],[1,1],[0,20],[1,15],[0,12],[1,19],[0,11],[1,11],[0,4],[1,19],[2,5],[3,2],[0,288],[1,29],[0,12],[1,19],[0,18],[1,14],[0,13],[1,19],[0,15],[1,9],[0,3],[1,1],[0,2],[1,15],[2,5],[3,3],[0,285],[1,64],[0,10],[1,20],[0,12],[1,20],[0,20],[1,6],[0,2],[1,3],[0,2],[1,1],[0,1],[1,11],[2,3],[3,5],[0,282],[1,94],[0,14],[1,19],[0,26],[1,2],[0,2],[1,1],[0,3],[1,2],[0,1],[1,1],[0,2],[1,3],[0,2],[1,3],[2,3],[3,5],[0,280],[1,91],[0,1],[1,5],[0,11],[1,13],[0,2],[1,5],[0,29],[1,6],[0,3],[1,11],[2,3],[3,5],[0,277],[1,46],[0,2],[1,41],[0,1],[1,2],[0,4],[1,2],[0,12],[1,20],[0,35],[1,12],[2,1],[1,2],[2,3],[3,5],[0,275],[1,47],[0,2],[1,41],[0,1],[1,1],[0,18],[1,21],[0,34],[1,17],[2,2],[3,6],[0,272],[1,91],[0,1],[1,2],[0,18],[1,20],[0,37],[1,11],[2,4],[1,1],[2,2],[3,6],[0,269],[1,29],[0,1],[1,4],[0,1],[1,4],[0,1],[1,23],[0,9],[1,21],[0,1],[1,1],[0,4],[1,3],[0,11],[1,23],[0,35],[1,10],[2,3],[3,2],[1,1],[2,2],[3,6],[0,268],[1,64],[0,9],[1,23],[0,3],[1,2],[0,2],[1,1],[0,8],[1,1],[0,1],[1,27],[0,31],[1,10],[2,3],[3,1],[1,1],[3,1],[1,1],[2,1],[3,7],[0,265],[1,66],[0,9],[1,24],[0,5],[1,3],[0,6],[1,34],[0,28],[1,5],[0,1],[1,2],[2,1],[1,1],[2,2],[3,2],[2,1],[3,1],[1,1],[2,1],[3,7],[0,262],[1,84],[0,2],[1,17],[0,4],[1,4],[0,4],[1,4],[0,1],[1,34],[0,23],[1,5],[0,1],[1,2],[2,5],[3,3],[1,1],[2,1],[3,7],[0,261],[1,84],[0,4],[1,18],[0,2],[1,6],[0,1],[1,5],[0,2],[1,38],[0,18],[1,5],[0,1],[1,4],[2,1],[3,6],[1,1],[3,8],[0,258],[1,86],[0,3],[1,32],[0,3],[1,41],[0,15],[1,5],[0,1],[1,4],[2,1],[3,4],[4,1],[3,1],[1,1],[2,1],[3,7],[0,256],[1,89],[0,1],[1,6],[0,2],[1,25],[0,2],[1,46],[0,12],[1,9],[2,1],[3,2],[4,3],[3,1],[0,1],[2,1],[3,7],[0,255],[1,87],[0,2],[1,7],[0,4],[1,18],[0,2],[1,3],[0,3],[1,47],[0,11],[1,9],[2,1],[3,2],[4,5],[1,1],[3,8],[0,252],[1,20],[0,1],[1,3],[0,3],[1,1],[0,1],[1,2],[0,2],[1,55],[0,3],[1,8],[0,4],[1,17],[0,2],[1,3],[0,2],[1,36],[0,3],[1,9],[0,12],[1,8],[2,1],[3,1],[4,6],[1,1],[3,4],[4,3],[3,1],[0,251],[1,36],[0,1],[1,6],[0,1],[1,4],[0,1],[1,4],[0,1],[1,35],[0,2],[1,10],[0,2],[1,22],[0,3],[1,36],[0,7],[1,6],[0,11],[1,2],[0,1],[1,5],[2,1],[4,6],[3,1],[0,1],[3,4],[4,3],[3,1],[0,249],[1,106],[0,2],[1,19],[0,2],[1,36],[0,10],[1,4],[0,11],[1,2],[0,1],[1,6],[3,1],[4,7],[3,3],[4,4],[3,1],[0,247],[1,7],[0,2],[1,81],[0,2],[1,16],[0,3],[1,19],[0,1],[1,13],[0,6],[1,17],[0,11],[1,4],[0,11],[1,7],[2,1],[4,7],[0,1],[2,1],[3,3],[4,2],[3,2],[0,246],[1,8],[0,2],[1,24],[0,42],[1,14],[0,3],[1,8],[0,3],[1,5],[0,4],[1,30],[0,8],[1,17],[0,11],[1,4],[0,11],[1,7],[2,1],[4,6],[2,1],[0,1],[2,1],[3,7],[0,244],[1,36],[0,42],[1,14],[0,2],[1,8],[0,5],[1,5],[0,2],[1,31],[0,8],[1,17],[0,11],[1,5],[0,11],[1,6],[2,1],[4,7],[1,1],[2,1],[3,7],[0,243],[1,37],[0,42],[1,23],[0,6],[1,38],[0,8],[1,17],[0,12],[1,4],[0,11],[1,6],[2,1],[4,6],[3,1],[0,1],[3,2],[4,3],[3,3],[0,241],[1,4],[0,1],[1,14],[0,2],[1,18],[0,42],[1,22],[0,6],[1,39],[0,8],[1,17],[0,12],[1,4],[0,12],[1,5],[3,1],[4,8],[3,2],[4,4],[3,2],[0,240],[1,19],[0,4],[1,17],[0,42],[1,21],[0,6],[1,40],[0,8],[1,17],[0,13],[1,4],[0,11],[1,4],[2,1],[0,1],[4,7],[1,1],[3,2],[4,4],[3,1],[0,240],[1,10],[0,1],[1,9],[0,3],[1,18],[0,42],[1,20],[0,6],[1,41],[0,9],[1,16],[0,13],[1,4],[0,12],[1,2],[0,2],[1,1],[4,7],[2,1],[3,1],[4,6],[0,238],[1,12],[0,2],[1,9],[0,1],[1,19],[0,42],[1,19],[0,7],[1,18],[0,2],[1,22],[0,8],[1,17],[0,10],[1,7],[0,14],[4,9],[3,2],[4,6],[0,237],[1,14],[0,2],[1,32],[0,38],[1,18],[0,6],[1,19],[0,5],[1,5],[0,1],[1,14],[0,8],[1,7],[0,1],[1,9],[0,8],[1,9],[0,12],[1,2],[4,7],[2,1],[4,8],[0,236],[1,4],[0,1],[1,45],[0,38],[1,17],[0,6],[1,19],[0,6],[1,4],[0,3],[1,13],[0,9],[1,16],[0,6],[1,10],[0,13],[3,1],[4,1],[1,1],[4,2],[5,1],[4,2],[3,1],[4,1],[1,1],[4,7],[0,235],[1,4],[0,3],[1,44],[0,38],[1,16],[0,7],[1,19],[0,7],[1,3],[0,4],[1,12],[0,8],[1,2],[2,2],[1,14],[0,3],[1,10],[0,12],[1,1],[0,2],[3,1],[0,1],[4,8],[3,1],[4,6],[0,235],[1,4],[0,4],[1,24],[0,2],[1,18],[0,38],[1,16],[0,6],[1,21],[0,5],[1,5],[0,4],[1,11],[0,8],[1,2],[3,1],[2,1],[1,14],[0,1],[1,10],[0,12],[1,4],[0,1],[1,1],[4,2],[1,1],[4,4],[3,1],[4,7],[0,235],[1,4],[0,4],[1,25],[0,2],[1,15],[2,2],[1,1],[0,38],[1,15],[0,6],[1,23],[0,3],[1,7],[0,2],[1,12],[0,8],[1,2],[3,1],[1,23],[0,15],[1,3],[0,2],[1,1],[4,7],[0,1],[4,7],[0,233],[1,6],[0,3],[1,44],[2,1],[1,2],[0,1],[1,25],[0,11],[1,15],[0,5],[1,29],[0,3],[1,16],[0,2],[1,7],[2,2],[1,21],[0,14],[1,6],[0,1],[3,1],[0,1],[4,6],[0,1],[2,1],[4,6],[0,233],[1,8],[0,1],[1,44],[0,1],[1,29],[0,11],[1,16],[0,2],[1,30],[0,5],[1,23],[2,1],[3,1],[2,1],[1,19],[0,16],[1,7],[0,1],[2,1],[0,1],[1,1],[4,4],[1,1],[3,1],[4,5],[0,233],[1,59],[0,1],[1,24],[0,11],[1,30],[0,1],[1,16],[0,7],[1,21],[2,1],[3,2],[2,1],[1,17],[0,18],[1,1],[0,1],[1,4],[0,1],[1,4],[4,3],[1,1],[3,2],[4,4],[0,233],[1,3],[0,2],[1,55],[0,2],[1,23],[0,11],[1,30],[0,2],[1,15],[0,7],[1,21],[2,1],[3,1],[4,1],[3,1],[1,15],[0,20],[1,2],[0,3],[1,1],[0,2],[2,1],[1,1],[0,1],[4,1],[0,1],[2,1],[3,1],[4,5],[0,233],[1,3],[0,4],[1,47],[2,1],[1,7],[0,1],[1,23],[0,11],[1,31],[0,2],[1,14],[0,7],[1,21],[2,1],[3,1],[4,1],[3,1],[1,13],[0,25],[1,1],[0,1],[2,1],[1,1],[4,1],[0,1],[1,2],[0,1],[2,1],[4,6],[0,233],[1,3],[0,6],[1,23],[0,2],[1,27],[0,1],[1,1],[0,1],[1,23],[0,11],[1,32],[0,2],[1,14],[0,5],[1,23],[4,2],[3,1],[1,11],[0,24],[1,1],[0,3],[1,1],[4,1],[3,1],[4,2],[0,2],[3,1],[4,6],[0,233],[1,3],[0,7],[1,22],[0,4],[1,28],[0,1],[1,2],[0,1],[1,20],[0,11],[1,28],[0,1],[1,4],[0,1],[1,15],[0,3],[1,24],[3,1],[4,1],[3,1],[1,3],[0,30],[1,3],[0,3],[1,2],[2,1],[0,2],[2,1],[3,1],[4,6],[0,232],[1,5],[0,6],[1,22],[0,6],[1,51],[0,11],[1,29],[0,1],[1,27],[0,1],[1,18],[3,1],[4,2],[2,1],[1,2],[0,28],[1,6],[0,1],[1,2],[0,2],[1,1],[2,1],[3,2],[4,4],[0,233],[1,7],[0,4],[1,22],[0,8],[1,28],[0,1],[1,20],[0,12],[1,76],[3,1],[4,2],[3,1],[1,3],[0,25],[1,8],[3,1],[0,2],[1,2],[2,1],[3,2],[4,4],[0,233],[1,9],[0,2],[1,22],[0,10],[1,24],[0,3],[1,20],[0,13],[1,75],[0,1],[2,1],[3,1],[4,2],[1,1],[0,25],[1,2],[0,1],[1,9],[2,2],[3,3],[4,2],[0,235],[1,34],[0,11],[1,45],[0,14],[1,77],[3,1],[4,1],[3,1],[2,1],[1,1],[0,21],[1,5],[0,1],[1,7],[2,1],[3,4],[4,1],[0,237],[1,35],[0,12],[1,8],[0,2],[1,33],[0,15],[1,77],[3,3],[2,1],[1,1],[0,19],[1,14],[2,1],[3,3],[0,239],[1,37],[0,12],[1,6],[0,3],[1,32],[0,16],[2,1],[1,76],[2,1],[3,3],[1,1],[0,17],[1,15],[2,2],[0,241],[1,9],[0,1],[1,28],[0,13],[1,4],[0,5],[1,20],[0,3],[1,1],[0,1],[1,5],[0,16],[2,2],[1,75],[0,1],[1,1],[2,1],[3,2],[2,1],[1,1],[0,14],[1,15],[0,244],[1,12],[0,1],[1,16],[0,1],[1,8],[0,15],[1,2],[0,1],[1,1],[0,5],[1,19],[0,1],[1,1],[0,1],[1,2],[0,1],[1,3],[0,16],[2,2],[1,79],[3,3],[1,2],[0,11],[1,14],[0,246],[1,13],[0,1],[1,24],[0,17],[1,4],[0,2],[1,22],[0,3],[1,4],[0,16],[2,2],[1,80],[2,1],[3,2],[2,1],[1,1],[0,6],[1,1],[0,1],[1,14],[0,249],[1,29],[0,1],[1,7],[0,20],[1,1],[0,1],[1,31],[0,15],[2,2],[1,41],[0,29],[1,12],[2,3],[1,2],[0,5],[1,12],[0,252],[1,32],[0,27],[1,1],[0,4],[1,20],[2,1],[1,7],[0,13],[1,2],[2,1],[1,37],[0,2],[1,1],[0,30],[1,17],[0,1],[1,4],[0,1],[1,9],[0,253],[1,32],[0,28],[1,2],[0,3],[1,20],[0,2],[1,6],[0,13],[1,39],[0,35],[1,4],[2,1],[0,2],[1,10],[0,1],[1,3],[0,1],[1,7],[0,254],[1,6],[0,2],[1,12],[0,1],[1,11],[0,30],[1,2],[0,1],[1,1],[0,2],[1,17],[0,4],[1,7],[0,11],[1,17],[0,1],[1,20],[0,36],[1,4],[2,1],[1,1],[0,1],[1,3],[0,1],[1,6],[0,1],[1,1],[0,1],[1,7],[0,255],[1,6],[0,3],[1,12],[0,2],[1,9],[0,32],[1,2],[0,1],[1,1],[0,2],[1,10],[0,1],[1,4],[0,6],[1,5],[0,1],[1,1],[0,11],[1,15],[0,3],[1,18],[0,37],[1,5],[2,1],[0,2],[1,7],[0,1],[1,9],[0,256],[1,6],[0,4],[1,12],[0,2],[1,9],[0,33],[1,3],[0,3],[1,15],[0,6],[1,4],[0,1],[1,2],[0,11],[1,13],[0,5],[1,16],[0,39],[1,22],[0,257],[1,7],[0,2],[1,15],[0,1],[1,10],[0,33],[1,2],[0,4],[1,6],[0,1],[1,9],[0,6],[1,3],[0,1],[1,2],[0,9],[1,14],[0,6],[1,15],[0,39],[1,4],[2,1],[1,15],[0,258],[1,7],[0,3],[1,15],[0,1],[1,2],[0,2],[1,7],[0,33],[1,1],[0,5],[1,16],[0,7],[1,1],[0,1],[1,2],[0,8],[1,6],[0,2],[1,8],[0,6],[1,15],[0,39],[1,2],[2,1],[1,15],[0,258],[1,7],[0,1],[1,1],[0,2],[1,28],[0,33],[1,8],[0,1],[1,14],[0,6],[1,3],[0,7],[1,6],[0,4],[1,8],[0,4],[1,15],[0,40],[1,2],[3,2],[1,12],[0,259],[1,8],[0,1],[1,1],[0,1],[1,30],[0,33],[1,7],[0,2],[1,14],[0,15],[1,5],[0,6],[1,8],[0,2],[1,15],[0,41],[1,1],[4,2],[1,11],[0,260],[1,7],[0,1],[1,1],[0,2],[1,24],[0,1],[1,7],[0,33],[1,6],[0,3],[1,14],[0,14],[1,4],[0,8],[1,23],[0,41],[1,14],[0,260],[1,6],[0,3],[1,36],[0,33],[1,6],[0,3],[1,14],[0,5],[1,2],[0,5],[1,4],[0,10],[1,21],[0,39],[1,15],[0,261],[1,5],[0,5],[1,24],[0,1],[1,12],[0,33],[1,5],[0,4],[1,12],[0,5],[1,4],[0,4],[1,3],[0,12],[1,19],[0,39],[1,15],[0,261],[1,35],[0,2],[1,4],[0,1],[1,7],[0,33],[1,4],[0,5],[1,10],[0,5],[1,11],[0,15],[1,16],[0,39],[1,15],[0,261],[1,10],[0,1],[1,24],[0,4],[1,12],[0,33],[1,4],[0,5],[1,8],[0,5],[1,8],[2,2],[3,1],[1,2],[0,15],[1,14],[0,21],[1,16],[0,2],[1,14],[0,262],[1,8],[0,1],[1,1],[0,1],[1,23],[0,8],[1,10],[0,34],[1,4],[0,5],[1,6],[0,5],[1,9],[2,2],[3,1],[1,3],[0,15],[1,12],[0,21],[1,32],[0,262],[1,34],[0,9],[1,4],[0,1],[1,5],[0,35],[1,4],[0,5],[1,4],[0,3],[1,13],[2,1],[1,1],[0,1],[1,3],[0,15],[1,11],[0,20],[1,24],[0,1],[1,7],[0,262],[1,35],[0,10],[1,12],[0,34],[1,3],[0,5],[1,2],[0,3],[1,13],[0,1],[1,1],[0,4],[1,2],[0,15],[1,9],[0,20],[1,24],[0,2],[1,5],[0,263],[1,20],[0,2],[1,13],[0,13],[1,11],[0,34],[1,3],[0,8],[1,13],[0,6],[1,1],[2,1],[1,2],[0,15],[1,7],[0,20],[1,14],[0,2],[1,8],[0,2],[1,5],[0,263],[1,21],[0,3],[1,10],[0,15],[1,12],[0,33],[1,4],[0,6],[1,13],[0,3],[1,2],[0,1],[1,1],[0,1],[3,3],[1,1],[0,15],[1,5],[0,20],[1,14],[0,2],[1,1],[0,2],[1,5],[0,3],[1,3],[0,264],[1,21],[0,5],[1,10],[0,15],[1,12],[0,33],[1,4],[0,6],[1,11],[0,3],[1,6],[3,2],[2,1],[1,2],[0,15],[1,3],[0,20],[1,13],[0,2],[1,2],[0,2],[1,5],[0,5],[1,1],[0,264],[1,5],[0,1],[1,15],[0,7],[1,8],[0,18],[1,11],[0,33],[1,4],[0,4],[1,11],[0,9],[1,1],[2,1],[3,2],[1,3],[0,15],[1,1],[0,20],[1,18],[0,1],[1,5],[0,270],[1,21],[0,9],[1,6],[0,19],[1,12],[0,33],[1,4],[0,2],[1,11],[0,11],[1,1],[3,2],[2,1],[1,3],[0,34],[1,15],[0,1],[1,7],[0,3],[1,1],[0,267],[1,8],[0,3],[1,10],[0,11],[1,4],[0,21],[1,12],[0,33],[1,16],[0,12],[1,1],[2,2],[1,4],[0,32],[1,14],[0,1],[1,1],[0,1],[1,4],[0,1],[1,1],[0,4],[1,2],[0,265],[1,7],[0,1],[1,2],[0,1],[1,10],[0,13],[1,2],[0,23],[1,12],[0,33],[1,12],[0,1],[1,3],[0,10],[1,10],[0,29],[1,17],[0,2],[1,5],[0,2],[1,1],[0,267],[1,8],[0,1],[1,12],[0,40],[1,12],[0,31],[1,13],[0,2],[1,3],[0,8],[1,4],[0,1],[1,7],[0,27],[1,18],[0,1],[1,1],[0,1],[1,5],[0,268],[1,9],[0,1],[1,11],[0,42],[1,12],[0,29],[1,15],[0,2],[1,3],[0,6],[1,13],[0,26],[1,27],[0,267],[1,7],[0,1],[1,1],[0,2],[1,10],[0,44],[1,12],[0,22],[1,2],[0,3],[1,17],[0,2],[1,3],[0,5],[1,9],[0,1],[1,4],[0,24],[1,23],[0,1],[1,4],[0,266],[1,6],[0,2],[1,1],[0,3],[1,9],[0,46],[1,12],[0,20],[1,17],[0,2],[1,5],[0,2],[1,3],[0,3],[1,9],[2,1],[0,1],[1,5],[0,22],[1,27],[0,267],[1,7],[0,3],[1,1],[0,2],[1,8],[0,48],[1,12],[0,18],[1,18],[0,3],[1,10],[0,1],[1,10],[0,2],[2,2],[1,3],[0,21],[1,27],[0,267],[1,9],[0,1],[1,1],[0,1],[1,3],[0,3],[1,3],[0,50],[1,12],[0,16],[1,20],[0,3],[1,7],[3,1],[0,1],[1,3],[2,1],[1,1],[0,1],[1,7],[2,5],[1,2],[0,19],[1,26],[0,267],[1,15],[0,2],[1,4],[0,52],[1,12],[0,14],[1,10],[0,1],[1,8],[0,1],[1,2],[0,3],[1,6],[0,1],[1,4],[2,1],[1,5],[2,1],[1,3],[2,4],[1,4],[0,17],[1,19],[0,1],[1,7],[0,266],[1,16],[0,3],[1,2],[0,54],[1,11],[0,13],[1,10],[0,3],[1,6],[0,2],[1,3],[0,1],[1,12],[2,1],[1,10],[2,3],[1,5],[0,16],[1,25],[0,267],[1,18],[0,3],[1,2],[0,54],[1,11],[0,11],[1,10],[0,4],[1,5],[0,4],[1,7],[2,2],[1,17],[2,3],[1,7],[0,15],[1,24],[0,266],[1,6],[0,1],[1,12],[0,2],[1,4],[0,55],[1,11],[0,9],[1,9],[0,4],[1,4],[0,7],[1,9],[0,1],[1,5],[2,1],[1,1],[2,1],[1,18],[0,15],[1,14],[0,1],[1,7],[0,266],[1,6],[0,3],[1,12],[0,1],[1,8],[0,34],[1,2],[0,15],[1,12],[0,9],[1,8],[0,3],[1,5],[0,8],[1,13],[2,1],[1,22],[0,15],[1,12],[0,1],[1,7],[0,266],[1,33],[0,31],[1,4],[0,15],[1,12],[0,9],[1,8],[0,1],[1,7],[0,8],[1,13],[2,1],[1,22],[0,14],[1,19],[0,266],[1,11],[0,1],[1,23],[0,29],[1,6],[0,16],[1,11],[0,7],[1,17],[0,9],[1,8],[0,1],[1,2],[0,1],[1,16],[2,1],[1,7],[0,14],[1,9],[0,1],[1,7],[0,266],[1,12],[0,2],[1,21],[0,29],[1,8],[0,15],[1,6],[0,1],[1,5],[0,5],[1,6],[0,1],[1,12],[0,9],[1,36],[0,14],[1,15],[0,266],[1,35],[0,29],[1,10],[0,15],[1,6],[0,1],[1,5],[0,3],[1,7],[0,2],[1,10],[0,11],[1,7],[0,1],[1,17],[0,1],[1,10],[0,12],[1,15],[0,266],[1,34],[0,32],[1,10],[0,16],[1,11],[0,1],[1,11],[0,1],[1,7],[0,13],[1,24],[0,1],[1,11],[0,10],[1,7],[0,1],[1,7],[0,266],[1,8],[0,1],[1,26],[0,30],[1,13],[0,15],[1,23],[0,1],[1,6],[0,15],[1,6],[0,1],[1,15],[0,1],[1,5],[0,2],[1,6],[0,8],[1,15],[0,266],[1,8],[0,2],[1,25],[0,30],[1,15],[0,15],[1,22],[0,23],[1,6],[0,1],[1,15],[2,3],[1,11],[0,6],[1,16],[0,265],[1,8],[0,2],[1,24],[0,32],[1,16],[0,16],[1,4],[0,2],[1,5],[0,2],[1,8],[0,23],[1,6],[0,1],[1,11],[2,1],[1,3],[2,1],[3,3],[2,1],[1,9],[0,4],[1,6],[0,2],[1,8],[0,265],[1,9],[0,2],[1,3],[0,2],[1,19],[0,30],[1,19],[0,15],[1,10],[0,4],[1,5],[0,26],[1,5],[0,2],[1,11],[3,1],[2,1],[1,2],[3,2],[2,1],[1,11],[0,2],[1,7],[0,1],[1,8],[0,265],[1,14],[0,3],[1,18],[0,31],[1,20],[0,12],[1,11],[0,5],[1,4],[0,29],[1,4],[0,2],[1,10],[2,3],[1,1],[0,1],[1,12],[0,1],[1,1],[0,1],[1,16],[0,264],[1,16],[0,2],[1,4],[0,2],[1,10],[0,32],[1,22],[0,10],[1,11],[0,5],[1,4],[0,31],[1,3],[0,3],[1,10],[2,3],[1,31],[0,264],[1,18],[0,3],[1,2],[0,2],[1,10],[0,33],[1,22],[0,8],[1,13],[0,3],[1,3],[0,34],[1,3],[0,3],[1,10],[2,1],[1,15],[0,1],[1,5],[0,1],[1,9],[0,264],[1,8],[0,1],[1,29],[0,29],[1,25],[0,7],[1,14],[0,1],[1,5],[0,34],[1,5],[0,1],[1,1],[0,1],[1,6],[0,1],[1,16],[0,1],[1,14],[0,264],[1,30],[0,2],[1,8],[0,27],[1,27],[0,4],[1,23],[0,34],[1,6],[0,2],[1,23],[0,1],[1,4],[0,1],[1,1],[0,2],[1,5],[0,263],[1,30],[0,3],[1,9],[0,26],[1,28],[0,2],[1,25],[0,34],[1,4],[0,4],[1,28],[0,2],[1,5],[0,263],[1,29],[0,2],[1,1],[0,2],[1,9],[0,24],[1,31],[0,1],[1,26],[0,34],[1,3],[0,6],[1,22],[0,1],[1,9],[0,263],[1,29],[0,2],[1,3],[0,2],[1,10],[0,21],[1,60],[0,34],[1,2],[0,5],[1,32],[0,263],[1,30],[0,1],[1,2],[0,2],[1,1],[0,2],[1,10],[0,20],[1,61],[0,34],[1,2],[0,3],[1,32],[0,263],[1,21],[0,3],[1,6],[0,2],[1,1],[0,1],[1,2],[0,2],[1,12],[0,17],[1,64],[0,34],[1,36],[0,262],[1,19],[0,3],[1,1],[0,1],[1,28],[0,15],[1,64],[0,1],[1,1],[0,34],[1,34],[0,262],[1,18],[0,3],[1,3],[0,1],[1,29],[0,14],[1,56],[0,1],[1,10],[0,34],[1,16],[0,1],[1,16],[0,261],[1,17],[0,2],[1,6],[0,1],[1,30],[0,10],[1,2],[0,1],[1,55],[0,1],[1,6],[2,3],[1,3],[0,35],[1,13],[0,3],[1,15],[0,260],[1,25],[0,1],[1,11],[2,4],[1,16],[0,9],[1,22],[0,2],[1,34],[0,3],[1,1],[0,1],[1,3],[2,4],[1,4],[0,33],[1,12],[0,3],[1,15],[0,260],[1,26],[0,1],[1,10],[0,1],[1,2],[2,3],[1,1],[0,1],[1,15],[0,6],[1,23],[0,3],[1,32],[0,5],[1,5],[2,4],[1,4],[0,33],[1,12],[0,1],[1,1],[0,1],[1,14],[0,259],[1,27],[0,1],[1,7],[0,7],[1,1],[2,3],[1,16],[0,4],[1,25],[0,3],[1,30],[0,8],[1,3],[2,5],[1,4],[0,33],[1,12],[0,3],[1,12],[0,259],[1,23],[0,1],[1,3],[0,1],[1,7],[0,9],[1,2],[2,2],[1,9],[0,1],[1,6],[0,2],[1,22],[0,1],[1,2],[0,5],[1,28],[0,9],[1,4],[2,5],[1,4],[0,33],[1,11],[0,4],[1,11],[0,258],[1,28],[0,1],[1,6],[0,11],[1,3],[2,1],[1,15],[0,1],[1,22],[0,10],[1,26],[0,11],[1,4],[2,5],[1,4],[0,33],[1,11],[0,4],[1,9],[0,258],[1,35],[0,13],[1,40],[0,10],[1,26],[0,14],[1,2],[2,6],[1,4],[0,33],[1,11],[0,2],[1,10],[0,257],[1,27],[0,1],[1,7],[0,15],[1,38],[0,10],[1,26],[0,15],[1,4],[2,4],[1,5],[0,33],[1,21],[0,257],[1,22],[0,5],[1,8],[0,17],[1,14],[0,1],[1,21],[0,10],[1,24],[0,1],[1,3],[0,15],[1,4],[2,4],[1,5],[0,33],[1,20],[0,256],[1,22],[0,7],[1,2],[0,1],[1,1],[0,1],[1,1],[0,19],[1,3],[2,1],[1,8],[0,2],[1,20],[0,10],[1,25],[0,2],[1,3],[0,16],[1,3],[2,4],[1,3],[0,1],[1,1],[0,33],[1,15],[0,1],[1,2],[0,256],[1,22],[0,9],[1,4],[0,21],[1,3],[2,1],[1,6],[0,4],[1,19],[0,9],[1,27],[0,2],[1,3],[0,15],[1,3],[2,4],[1,6],[0,31],[1,15],[0,3],[1,1],[0,255],[1,22],[0,11],[1,3],[0,22],[1,8],[0,6],[1,19],[0,7],[1,29],[0,1],[1,4],[0,15],[1,4],[2,2],[1,7],[0,29],[1,5],[2,1],[1,11],[0,1],[1,1],[0,255],[1,22],[0,38],[1,8],[0,5],[1,16],[0,2],[1,2],[0,5],[1,31],[0,2],[1,3],[0,16],[1,12],[0,27],[1,5],[2,1],[1,14],[0,254],[1,22],[0,39],[1,9],[0,3],[1,16],[0,4],[1,2],[0,3],[1,33],[0,2],[1,3],[0,15],[1,13],[0,25],[1,4],[0,1],[1,15],[0,254],[1,22],[0,41],[1,8],[0,2],[1,16],[0,6],[1,2],[0,1],[1,6],[0,3],[1,26],[0,2],[1,3],[0,15],[1,12],[0,20],[1,2],[0,2],[1,21],[0,253],[1,22],[0,42],[1,9],[0,1],[1,16],[0,7],[1,8],[0,2],[1,33],[0,15],[1,12],[0,18],[1,7],[0,1],[1,18],[0,252],[1,23],[0,42],[1,10],[0,1],[1,16],[0,7],[1,5],[0,3],[1,30],[0,2],[1,3],[0,15],[1,13],[0,15],[1,26],[0,252],[1,23],[0,42],[1,29],[0,7],[1,3],[0,3],[1,32],[0,2],[1,3],[0,15],[1,13],[0,13],[1,27],[0,251],[1,24],[0,41],[1,31],[0,5],[1,3],[0,3],[1,34],[0,2],[1,3],[0,15],[1,13],[0,12],[1,26],[0,251],[1,26],[0,39],[1,33],[0,3],[1,3],[0,3],[1,10],[0,1],[1,8],[0,1],[1,21],[0,15],[1,13],[0,11],[1,26],[0,250],[1,27],[0,38],[1,24],[0,2],[1,9],[0,1],[1,4],[0,3],[1,8],[0,2],[1,8],[0,3],[1,21],[0,15],[1,13],[0,10],[1,25],[0,250],[1,29],[0,36],[1,24],[0,4],[1,12],[0,2],[1,9],[0,3],[1,7],[0,3],[1,23],[0,16],[1,12],[0,9],[1,25],[0,249],[1,31],[0,35],[1,23],[0,6],[1,21],[0,3],[1,7],[0,3],[1,25],[0,16],[1,12],[0,8],[1,3],[0,1],[1,20],[0,249],[1,33],[0,32],[1,24],[0,8],[1,19],[0,3],[1,7],[0,4],[1,26],[0,16],[1,12],[0,6],[1,25],[0,248],[1,35],[0,30],[1,24],[0,9],[1,18],[0,4],[1,6],[0,6],[1,26],[0,16],[1,12],[0,4],[1,2],[0,1],[1,22],[0,248],[1,37],[0,28],[1,24],[0,9],[1,18],[0,3],[1,7],[0,8],[1,24],[0,18],[1,12],[0,2],[1,26],[0,247],[1,39],[0,26],[1,25],[0,8],[1,4],[0,2],[1,13],[0,3],[1,6],[0,9],[1,23],[0,20],[1,38],[0,247],[1,39],[0,26],[1,27],[0,6],[1,4],[0,4],[1,11],[0,2],[1,7],[0,9],[1,23],[0,22],[1,13],[0,1],[1,23],[0,246],[1,39],[0,26],[1,29],[0,4],[1,4],[0,5],[1,19],[0,9],[1,24],[0,24],[1,10],[0,1],[1,23],[0,246],[1,39],[0,27],[1,22],[0,2],[1,6],[0,2],[1,4],[0,5],[1,20],[0,8],[1,22],[0,27],[1,34],[0,245],[1,40],[0,25],[1,23],[0,4],[1,10],[0,5],[1,22],[0,6],[1,22],[0,30],[1,9],[0,1],[1,22],[0,244],[1,40],[0,25],[1,23],[0,6],[1,8],[0,5],[1,24],[0,4],[1,22],[0,31],[1,9],[0,2],[1,20],[0,244],[1,40],[0,25],[1,23],[0,8],[1,6],[0,6],[1,25],[0,2],[1,22],[0,31],[1,2],[0,3],[1,7],[0,1],[1,19],[0,243],[1,33],[0,3],[1,4],[0,25],[1,24],[0,9],[1,5],[0,4],[1,10],[0,1],[1,39],[0,31],[1,4],[0,3],[1,7],[0,1],[1,17],[0,243],[1,32],[0,7],[1,1],[0,25],[1,24],[0,9],[1,6],[0,3],[1,10],[0,3],[1,37],[0,31],[1,6],[0,3],[1,24],[0,242],[1,32],[0,32],[1,25],[0,9],[1,8],[0,1],[1,10],[0,4],[1,36],[0,31],[1,8],[0,3],[1,22],[0,242],[1,32],[0,29],[1,28],[0,9],[1,18],[0,6],[1,35],[0,32],[1,9],[0,2],[1,8],[0,2],[1,12],[0,241],[1,32],[0,29],[1,28],[0,9],[1,19],[0,5],[1,35],[0,31],[1,12],[0,1],[1,10],[0,1],[1,10],[0,241],[1,32],[0,29],[1,28],[0,9],[1,4],[0,3],[1,12],[0,5],[1,4],[0,1],[1,30],[0,31],[1,14],[0,3],[1,8],[0,1],[1,9],[0,240],[1,32],[0,29],[1,30],[0,8],[1,4],[0,3],[1,11],[0,5],[1,4],[0,3],[1,29],[0,30],[1,16],[0,3],[1,8],[0,1],[1,7],[0,240],[1,32],[0,29],[1,32],[0,6],[1,5],[0,3],[1,10],[0,5],[1,4],[0,5],[1,27],[0,30],[1,18],[0,3],[1,8],[0,1],[1,6],[0,239],[1,32],[0,29],[1,34],[0,4],[1,7],[0,2],[1,10],[0,4],[1,4],[0,7],[1,24],[0,31],[1,20],[0,2],[1,9],[0,1],[1,4],[0,239],[1,33],[0,28],[1,28],[0,2],[1,6],[0,2],[1,22],[0,1],[1,4],[0,9],[1,23],[0,30],[1,22],[0,2],[1,5],[0,3],[1,5],[0,238],[1,33],[0,28],[1,28],[0,4],[1,33],[0,10],[1,22],[0,30],[1,24],[0,1],[1,4],[0,4],[1,4],[0,238],[1,33],[0,28],[1,28],[0,6],[1,31],[0,10],[1,21],[0,32],[1,28],[0,4],[1,5],[0,237],[1,33],[0,28],[1,28],[0,8],[1,20],[0,2],[1,9],[0,8],[1,23],[0,31],[1,26],[0,5],[1,6],[0,236],[1,34],[0,29],[1,26],[0,9],[1,19],[0,4],[1,9],[0,6],[1,25],[0,29],[1,28],[0,3],[1,6],[0,236],[1,35],[0,30],[1,24],[0,9],[1,6],[0,3],[1,11],[0,4],[1,10],[0,4],[1,27],[0,27],[1,38],[0,235],[1,36],[0,31],[1,22],[0,9],[1,6],[0,3],[1,13],[0,2],[1,12],[0,2],[1,15],[0,3],[1,11],[0,25],[1,38],[0,235],[1,33],[0,1],[1,3],[0,32],[1,20],[0,9],[1,7],[0,3],[1,44],[0,3],[1,12],[0,22],[1,8],[0,1],[1,19],[0,1],[1,10],[0,235],[1,32],[0,1],[1,6],[0,32],[1,18],[0,9],[1,6],[0,4],[1,43],[0,7],[1,11],[0,20],[1,39],[0,235],[1,32],[0,1],[1,5],[0,1],[1,1],[0,33],[1,16],[0,9],[1,7],[0,3],[1,44],[0,7],[1,12],[0,18],[1,10],[0,1],[1,28],[0,235],[1,43],[0,32],[1,16],[0,7],[1,6],[0,4],[1,44],[0,9],[1,12],[0,16],[1,9],[0,2],[1,28],[0,235],[1,45],[0,32],[1,16],[0,5],[1,7],[0,3],[1,9],[0,2],[1,32],[0,13],[1,11],[0,14],[1,30],[0,2],[1,7],[0,235],[1,46],[0,33],[1,16],[0,3],[1,7],[0,3],[1,9],[0,3],[1,15],[0,1],[1,16],[0,13],[1,12],[0,12],[1,30],[0,4],[1,5],[0,235],[1,49],[0,32],[1,16],[0,1],[1,8],[0,1],[1,10],[0,3],[1,31],[0,17],[1,11],[0,10],[1,15],[0,1],[1,16],[0,2],[1,5],[0,235],[1,51],[0,32],[1,23],[0,2],[1,9],[0,3],[1,31],[0,18],[1,12],[0,8],[1,18],[0,1],[1,20],[0,235],[1,50],[0,1],[1,1],[0,33],[1,32],[0,3],[1,13],[0,1],[1,18],[0,19],[1,7],[0,3],[1,2],[0,7],[1,19],[0,1],[1,18],[0,235],[1,3],[0,1],[1,49],[0,1],[1,1],[0,32],[1,30],[0,3],[1,13],[0,3],[1,16],[0,21],[1,5],[0,2],[1,2],[0,1],[1,3],[0,3],[1,39],[0,235],[1,3],[0,2],[1,6],[0,2],[1,44],[0,32],[1,28],[0,3],[1,14],[0,2],[1,16],[0,23],[1,2],[0,3],[1,7],[0,5],[1,20],[0,1],[1,4],[0,1],[1,10],[0,235],[1,4],[0,1],[1,7],[0,3],[1,43],[0,33],[1,26],[0,3],[1,6],[0,2],[1,24],[0,25],[1,8],[2,2],[1,3],[0,2],[1,25],[0,4],[1,7],[0,235],[1,14],[0,2],[1,45],[0,32],[1,24],[0,2],[1,7],[0,4],[1,22],[0,27],[1,8],[3,4],[2,1],[1,26],[0,2],[1,8],[0,235],[1,33],[0,2],[1,27],[0,33],[1,23],[0,1],[1,7],[0,6],[1,20],[0,29],[1,8],[2,3],[1,36],[0,235],[1,36],[0,1],[1,27],[0,33],[1,29],[0,8],[1,18],[0,31],[1,5],[0,1],[2,1],[1,38],[0,235],[1,33],[0,1],[1,33],[0,32],[1,27],[0,10],[1,16],[0,33],[1,3],[0,3],[1,37],[0,235],[1,33],[0,1],[1,35],[0,31],[1,26],[0,10],[1,16],[0,35],[1,3],[0,1],[1,37],[0,235],[1,60],[0,1],[1,10],[0,30],[1,25],[0,10],[1,16],[0,37],[1,1],[2,2],[1,36],[0,235],[1,35],[0,2],[1,23],[0,4],[1,9],[0,29],[1,24],[0,10],[1,16],[0,39],[1,37],[0,235],[1,35],[0,4],[1,23],[0,2],[1,11],[0,27],[1,24],[0,10],[1,16],[0,41],[1,35],[0,235],[1,35],[0,6],[1,23],[0,2],[1,11],[0,26],[1,23],[0,10],[1,16],[0,43],[1,4],[0,2],[1,27],[0,235],[1,35],[0,8],[1,36],[0,25],[1,23],[0,9],[1,16],[0,45],[1,3],[0,2],[1,26],[0,235],[1,4],[0,2],[1,29],[0,10],[1,21],[0,2],[1,1],[0,1],[1,11],[0,22],[1,26],[0,7],[1,16],[0,47],[1,5],[0,1],[1,23],[0,235],[1,6],[0,2],[1,27],[0,12],[1,20],[0,3],[1,13],[0,20],[1,28],[0,5],[1,16],[0,49],[1,3],[0,3],[1,21],[0,235],[1,8],[0,2],[1,25],[0,14],[1,17],[0,6],[1,13],[0,18],[1,30],[0,3],[1,15],[0,53],[1,2],[0,1],[1,21],[0,235],[1,10],[0,2],[1,23],[0,16],[1,16],[0,1],[1,1],[0,4],[1,2],[2,3],[1,9],[0,16],[1,17],[0,2],[1,13],[0,1],[1,15],[0,55],[1,22],[0,235],[1,35],[0,18],[1,13],[0,2],[1,3],[0,1],[1,2],[0,4],[2,2],[1,9],[0,14],[1,18],[0,2],[1,29],[0,55],[1,4],[0,2],[1,15],[0,235],[1,8],[0,3],[1,23],[0,21],[1,11],[0,2],[1,3],[0,1],[1,4],[0,4],[2,1],[1,10],[0,12],[1,18],[0,4],[1,26],[0,59],[1,2],[0,2],[1,14],[0,235],[1,8],[0,5],[1,22],[0,22],[1,9],[0,2],[1,4],[0,1],[1,5],[0,4],[1,11],[0,10],[1,18],[0,6],[1,25],[0,59],[1,5],[0,1],[1,11],[0,235],[1,8],[0,6],[1,21],[0,24],[1,7],[0,2],[1,12],[0,4],[1,5],[0,1],[1,5],[0,9],[1,7],[0,1],[1,9],[0,8],[1,23],[0,61],[1,3],[0,3],[1,9],[0,235],[1,9],[0,7],[1,18],[0,27],[1,5],[0,2],[1,3],[0,2],[1,9],[0,4],[1,5],[0,15],[1,5],[0,3],[1,7],[0,10],[1,20],[0,65],[1,2],[0,1],[1,9],[0,235],[1,12],[0,4],[1,19],[0,28],[1,4],[0,1],[1,16],[0,4],[1,4],[0,2],[1,5],[0,8],[1,4],[0,4],[1,6],[0,12],[1,19],[0,65],[1,11],[0,235],[1,35],[0,30],[1,3],[0,1],[1,2],[0,1],[1,14],[0,4],[1,3],[0,2],[1,6],[0,7],[1,3],[0,4],[1,6],[0,14],[1,16],[0,69],[1,8],[0,235],[1,35],[0,32],[1,21],[0,4],[1,3],[0,2],[1,6],[0,6],[1,3],[0,3],[1,6],[0,16],[1,14],[0,70],[1,6],[2,1],[0,235],[1,26],[0,1],[1,8],[0,34],[1,21],[0,4],[1,4],[0,2],[1,5],[0,5],[1,4],[0,1],[1,6],[0,19],[1,13],[0,69],[1,1],[2,1],[1,1],[2,3],[0,235],[1,26],[0,2],[1,9],[0,34],[1,21],[0,4],[1,4],[0,2],[1,3],[0,5],[1,11],[0,20],[1,15],[0,65],[1,2],[2,5],[0,235],[1,26],[0,2],[1,11],[0,34],[1,21],[0,4],[1,5],[0,1],[1,2],[0,4],[1,11],[0,22],[1,14],[0,65],[1,4],[2,2],[0,235],[1,41],[0,34],[1,3],[0,1],[1,17],[0,4],[1,8],[0,2],[1,11],[0,24],[1,1],[0,1],[1,5],[0,2],[1,6],[0,49],[1,2],[0,10],[1,6],[2,1],[0,235],[1,43],[0,34],[1,3],[0,1],[1,17],[0,4],[1,19],[0,27],[1,14],[0,47],[1,4],[0,8],[1,6],[2,1],[0,235],[1,45],[0,34],[1,3],[0,1],[1,17],[0,2],[1,2],[0,1],[1,16],[0,29],[1,6],[0,2],[1,5],[0,46],[1,6],[0,7],[1,6],[0,235],[1,47],[0,34],[1,3],[0,1],[1,17],[0,4],[1,15],[0,30],[1,15],[0,43],[1,8],[0,4],[1,7],[0,235],[1,49],[0,34],[1,22],[0,1],[1,15],[0,32],[1,7],[0,2],[1,5],[0,42],[1,10],[0,3],[1,6],[0,235],[1,21],[0,1],[1,10],[0,2],[1,17],[0,34],[1,17],[0,1],[1,21],[0,31],[1,7],[0,1],[1,6],[0,40],[1,12],[0,1],[1,6],[0,235],[1,21],[0,3],[1,8],[0,4],[1,17],[0,34],[1,16],[0,1],[1,22],[0,31],[1,15],[0,37],[1,19],[0,235],[1,21],[0,3],[1,8],[0,4],[1,19],[0,34],[1,16],[0,1],[1,22],[0,31],[1,15],[0,35],[1,5],[0,1],[1,13],[0,235],[1,22],[0,2],[1,10],[0,2],[1,21],[0,34],[1,11],[0,3],[1,2],[0,1],[1,22],[0,32],[1,3],[0,1],[1,10],[0,33],[1,19],[0,235],[1,59],[0,34],[1,31],[0,1],[1,7],[0,31],[1,15],[0,32],[1,18],[0,235],[1,61],[0,34],[1,29],[0,3],[1,7],[0,32],[1,14],[0,29],[1,19],[0,235],[1,9],[0,1],[1,53],[0,34],[1,27],[0,6],[1,6],[0,30],[1,16],[0,27],[1,19],[0,235],[1,9],[0,2],[1,54],[0,35],[1,24],[0,8],[1,6],[0,28],[1,18],[0,25],[1,19],[0,235],[1,67],[0,34],[1,3],[0,1],[1,19],[0,10],[1,3],[2,1],[1,2],[0,26],[1,20],[0,23],[1,5],[0,1],[1,13],[0,235],[1,9],[0,1],[1,59],[0,34],[1,2],[0,1],[1,19],[0,11],[1,6],[0,24],[1,22],[0,21],[1,19],[0,235],[1,9],[0,1],[1,61],[0,35],[1,19],[0,13],[1,6],[0,22],[1,5],[0,1],[1,18],[0,19],[1,19],[0,235],[1,9],[0,1],[1,10],[0,2],[1,51],[0,34],[1,18],[0,13],[1,8],[0,20],[1,6],[0,2],[1,18],[0,18],[1,4],[0,1],[1,13],[0,235],[1,73],[0,33],[1,19],[0,13],[1,10],[0,18],[1,6],[0,3],[1,19],[0,18],[1,16],[0,235],[1,73],[0,33],[1,19],[0,13],[1,12],[0,16],[1,8],[0,1],[1,14],[0,2],[1,5],[0,18],[1,14],[0,235],[1,73],[0,33],[1,19],[0,13],[1,14],[0,14],[1,13],[0,3],[1,8],[0,3],[1,5],[0,18],[1,12],[0,235],[1,4],[0,1],[1,68],[0,35],[1,18],[0,13],[1,6],[0,1],[1,8],[0,12],[1,15],[0,3],[1,8],[0,1],[1,7],[0,18],[1,10],[0,235],[1,73],[0,33],[1,22],[0,11],[1,6],[0,3],[1,8],[0,10],[1,17],[0,2],[1,10],[0,2],[1,5],[0,18],[1,8],[0,235],[1,15],[0,1],[1,57],[0,33],[1,25],[0,8],[1,6],[0,6],[1,7],[0,8],[1,19],[0,1],[1,1],[0,3],[1,6],[0,3],[1,4],[0,18],[1,7],[0,235],[1,13],[0,2],[1,58],[0,34],[1,26],[0,6],[1,6],[0,8],[1,7],[0,6],[1,21],[0,5],[1,3],[0,1],[1,2],[0,1],[1,6],[0,17],[1,6],[0,235],[1,11],[0,3],[1,1],[0,2],[1,56],[0,34],[1,15],[0,2],[1,11],[0,4],[1,9],[0,5],[1,9],[0,4],[1,23],[0,4],[1,15],[0,13],[1,7],[0,235],[1,10],[0,1],[1,2],[0,3],[1,3],[0,1],[1,17],[0,1],[1,3],[0,1],[1,4],[0,1],[1,3],[0,1],[1,3],[0,1],[1,4],[0,1],[1,13],[0,34],[1,15],[0,4],[1,11],[0,2],[1,7],[0,1],[1,3],[0,4],[1,10],[0,2],[1,25],[0,3],[1,15],[0,13],[1,6],[0,235],[1,11],[0,1],[1,62],[0,34],[1,14],[0,6],[1,19],[0,1],[1,4],[0,3],[1,9],[0,1],[1,1],[0,1],[1,27],[0,2],[1,1],[0,2],[1,7],[0,1],[1,5],[0,9],[1,7],[0,235],[1,8],[0,1],[1,65],[0,32],[1,16],[0,8],[1,10],[3,1],[2,1],[1,6],[0,2],[1,3],[0,2],[1,10],[0,2],[1,29],[0,4],[1,6],[0,3],[1,5],[0,7],[1,7],[0,235],[1,8],[0,3],[1,3],[0,1],[1,59],[0,32],[1,16],[0,10],[1,8],[2,2],[1,2],[0,1],[1,3],[0,1],[1,5],[0,1],[1,11],[2,1],[1,31],[0,2],[1,8],[0,3],[1,4],[0,7],[1,6],[0,235],[1,8],[0,5],[1,8],[0,86],[1,4],[0,2],[1,9],[0,12],[1,10],[0,3],[1,3],[2,1],[1,3],[0,1],[1,4],[0,1],[1,40],[0,2],[1,8],[0,2],[1,6],[0,3],[1,7],[0,235],[1,9],[0,6],[1,7],[0,84],[1,5],[0,4],[1,7],[0,14],[1,8],[0,6],[1,1],[2,1],[1,2],[0,1],[1,1],[0,1],[1,48],[0,1],[1,7],[0,2],[1,4],[0,3],[1,6],[0,235],[1,11],[0,4],[1,7],[0,84],[1,5],[0,4],[1,7],[0,16],[1,7],[0,7],[1,2],[0,1],[1,1],[0,1],[1,6],[0,1],[1,41],[0,3],[1,6],[0,3],[1,5],[2,3],[1,3],[0,235],[1,12],[0,6],[1,4],[0,84],[1,7],[0,2],[1,7],[0,18],[1,6],[0,6],[1,2],[0,1],[1,1],[0,2],[1,18],[0,1],[1,29],[0,2],[1,3],[0,2],[1,3],[0,2],[1,3],[2,5],[1,2],[0,235],[1,13],[0,8],[1,1],[0,84],[1,16],[0,20],[1,6],[0,4],[1,4],[0,1],[1,14],[0,1],[1,3],[0,3],[1,9],[0,2],[1,24],[0,1],[1,9],[2,5],[0,235],[1,3],[0,1],[1,10],[0,8],[1,1],[0,83],[1,4],[0,1],[1,11],[0,22],[1,6],[0,2],[1,18],[0,4],[1,1],[0,3],[1,10],[0,1],[1,35],[2,4],[0,235],[1,3],[0,1],[1,11],[0,8],[1,1],[0,82],[1,4],[0,3],[1,9],[0,24],[1,27],[0,6],[1,3],[0,1],[1,32],[0,2],[1,10],[2,1],[0,235],[1,3],[0,1],[1,12],[0,8],[1,1],[0,81],[1,4],[0,5],[1,7],[0,26],[1,27],[0,4],[1,3],[0,2],[1,30],[0,4],[1,2],[2,1],[1,7],[0,236],[1,16],[0,8],[1,1],[0,80],[1,4],[0,5],[1,7],[0,29],[1,26],[0,2],[1,37],[0,3],[1,2],[2,2],[1,5],[0,236],[1,17],[0,8],[1,1],[0,79],[1,5],[0,4],[1,7],[0,30],[1,11],[2,1],[0,1],[1,5],[0,1],[1,46],[0,4],[1,1],[2,1],[1,5],[0,236],[1,18],[0,8],[1,1],[0,79],[1,6],[0,2],[1,7],[0,32],[1,10],[2,1],[0,1],[1,12],[0,1],[1,40],[0,3],[1,6],[0,236],[1,19],[0,8],[1,1],[0,77],[1,16],[0,34],[1,72],[0,236],[1,21],[0,7],[1,1],[0,76],[1,16],[0,38],[1,2],[2,2],[1,2],[2,1],[1,3],[0,1],[1,53],[2,1],[1,3],[0,236],[1,22],[0,7],[1,1],[0,76],[1,15],[0,38],[1,3],[0,1],[2,1],[3,1],[1,5],[0,2],[1,5],[0,1],[1,46],[2,1],[1,2],[0,236],[1,23],[0,7],[1,1],[0,74],[1,16],[0,43],[1,1],[3,1],[1,6],[0,2],[1,50],[2,2],[1,1],[0,236],[1,32],[0,73],[1,15],[0,17],[1,1],[0,28],[1,1],[2,1],[1,2],[0,1],[1,3],[0,2],[1,49],[2,1],[1,1],[0,236],[1,1],[0,1],[1,29],[0,1],[1,1],[0,72],[1,15],[0,17],[1,3],[0,27],[3,1],[2,1],[1,7],[0,2],[1,49],[0,236],[1,1],[0,1],[1,6],[0,1],[1,20],[0,4],[1,1],[0,71],[1,15],[0,17],[1,5],[0,25],[3,1],[2,1],[1,7],[0,2],[1,35],[0,2],[1,12],[0,236],[1,28],[0,6],[1,1],[0,70],[1,16],[0,16],[1,7],[0,23],[2,2],[1,44],[0,4],[1,10],[0,236],[1,29],[0,6],[1,1],[0,69],[1,5],[0,2],[1,9],[0,16],[1,9],[0,21],[1,2],[0,1],[1,7],[0,1],[1,37],[0,2],[1,10],[0,236],[1,30],[0,6],[1,1],[0,68],[1,5],[0,4],[1,7],[0,16],[1,11],[0,19],[1,4],[0,1],[1,55],[0,236],[1,32],[0,5],[1,1],[0,67],[1,6],[0,4],[1,6],[0,16],[1,13],[0,17],[1,43],[0,2],[1,15],[0,236],[1,4],[0,1],[1,28],[0,5],[1,1],[0,66],[1,8],[0,2],[1,6],[0,16],[1,15],[0,15],[1,60],[0,236],[1,11],[0,2],[1,21],[0,5],[1,1],[0,66],[1,15],[0,16],[1,17],[0,13],[1,12],[0,1],[1,6],[0,1],[1,29],[0,1],[1,10],[0,236],[1,28],[0,1],[1,7],[0,4],[1,1],[0,4],[1,6],[0,1],[1,6],[0,1],[1,32],[0,1],[1,7],[0,1],[1,21],[0,16],[1,19],[0,11],[1,19],[0,3],[1,27],[0,2],[1,9],[0,236],[1,28],[0,3],[1,90],[0,16],[1,21],[0,9],[1,16],[0,1],[1,2],[0,4],[1,37],[0,236],[1,29],[0,1],[1,1],[0,2],[1,88],[0,16],[1,23],[0,7],[1,6],[0,2],[1,12],[0,3],[1,3],[0,1],[1,33],[0,236],[1,7],[0,2],[1,22],[0,3],[1,87],[0,17],[1,24],[0,5],[1,22],[0,1],[1,5],[0,1],[1,31],[0,236],[1,121],[0,18],[1,25],[0,3],[1,28],[0,3],[1,28],[0,237],[1,121],[0,19],[1,26],[0,1],[1,24],[0,1],[1,4],[0,4],[1,26],[0,237],[1,61],[0,12],[1,4],[0,12],[1,30],[0,1],[1,2],[0,19],[1,56],[0,5],[1,6],[0,1],[1,17],[0,237],[1,62],[0,12],[1,4],[0,12],[1,31],[0,21],[1,31],[0,2],[1,21],[0,7],[1,5],[0,3],[1,15],[0,237],[1,63],[0,12],[1,4],[0,12],[1,31],[0,21],[1,31],[0,1],[1,22],[0,7],[1,4],[0,5],[1,13],[0,237],[1,33],[0,1],[1,30],[0,12],[1,4],[0,12],[1,30],[0,22],[1,55],[0,7],[1,3],[0,6],[1,8],[0,1],[1,2],[0,237],[1,34],[0,1],[1,1],[0,1],[1,9],[0,11],[1,8],[0,12],[1,4],[0,12],[1,3],[0,6],[1,21],[0,22],[1,28],[0,2],[1,26],[0,7],[1,3],[0,6],[1,6],[0,2],[1,1],[0,237],[1,37],[0,1],[1,9],[0,11],[1,8],[0,12],[1,4],[0,12],[1,3],[0,6],[1,21],[0,22],[1,57],[0,7],[1,3],[0,4],[1,9],[0,237],[1,35],[0,1],[1,12],[0,11],[1,39],[0,6],[1,7],[0,2],[1,12],[0,28],[1,33],[0,3],[1,16],[0,6],[1,4],[0,4],[1,7],[0,237],[1,31],[0,2],[1,3],[0,1],[1,1],[0,2],[1,9],[0,11],[1,39],[0,6],[1,21],[0,28],[1,32],[0,1],[1,2],[0,1],[1,17],[0,4],[1,6],[0,4],[1,5],[0,237],[1,40],[0,1],[1,9],[0,11],[1,21],[0,1],[1,43],[0,29],[1,54],[0,4],[1,6],[0,3],[1,4],[0,237],[1,42],[0,1],[1,85],[0,28],[1,16],[0,2],[1,11],[0,1],[1,25],[0,2],[1,13],[0,238],[1,42],[0,1],[1,29],[0,4],[1,4],[0,1],[1,12],[0,5],[1,30],[0,28],[1,17],[0,1],[1,10],[0,3],[1,7],[0,1],[1,17],[0,1],[1,12],[0,238],[1,41],[0,3],[1,9],[0,11],[1,6],[0,9],[1,15],[0,5],[1,9],[0,5],[1,16],[0,28],[1,29],[0,4],[1,6],[0,1],[1,28],[0,238],[1,26],[0,1],[1,27],[0,11],[1,6],[0,9],[1,3],[0,1],[1,11],[0,6],[1,8],[0,6],[1,15],[0,28],[1,30],[0,4],[1,6],[0,1],[1,26],[0,239],[1,25],[0,2],[1,27],[0,11],[1,6],[0,10],[1,3],[0,1],[1,11],[0,5],[1,8],[0,5],[1,16],[0,28],[1,31],[0,4],[1,31],[0,240],[1,36],[0,1],[1,6],[0,1],[1,10],[0,11],[1,6],[0,10],[1,16],[0,5],[1,28],[0,28],[1,13],[0,1],[1,17],[0,5],[1,26],[0,1],[1,2],[0,240],[1,37],[0,1],[1,4],[0,1],[1,12],[0,11],[1,6],[0,10],[1,16],[0,5],[1,28],[0,28],[1,12],[0,2],[1,18],[0,4],[1,26],[0,243],[1,75],[0,2],[1,1],[0,2],[1,19],[0,2],[1,30],[0,28],[1,33],[0,2],[1,28],[0,242],[1,41],[0,1],[1,4],[0,1],[1,82],[0,30],[1,62],[0,243],[1,27],[0,1],[1,79],[0,7],[1,17],[0,28],[1,8],[0,2],[1,28],[0,2],[1,21],[0,244],[1,95],[2,2],[1,10],[0,7],[1,17],[0,28],[1,7],[0,2],[1,28],[0,4],[1,19],[0,246],[1,37],[0,1],[1,68],[0,7],[1,17],[0,28],[1,37],[0,5],[1,17],[0,247],[1,37],[0,1],[1,15],[0,8],[1,16],[0,18],[1,8],[0,10],[1,4],[0,1],[1,11],[0,29],[1,17],[0,2],[1,19],[0,5],[1,15],[0,249],[1,36],[0,1],[1,3],[0,1],[1,11],[0,8],[1,16],[0,18],[1,8],[0,10],[1,4],[0,1],[1,12],[0,28],[1,17],[0,1],[1,21],[0,4],[1,14],[0,250],[1,40],[0,1],[1,11],[0,8],[1,16],[0,18],[1,8],[0,6],[1,21],[0,20],[1,1],[0,1],[1,5],[0,1],[1,16],[0,1],[1,23],[0,4],[1,12],[0,252],[1,51],[0,8],[1,16],[0,17],[1,9],[0,6],[1,12],[2,3],[1,7],[0,15],[1,1],[0,2],[1,1],[0,2],[1,21],[0,1],[1,26],[0,3],[1,10],[0,254],[1,41],[0,4],[1,5],[0,8],[1,16],[0,17],[1,9],[0,6],[1,6],[0,3],[1,4],[2,2],[1,7],[0,5],[1,1],[0,1],[1,7],[0,1],[1,17],[0,1],[1,8],[0,1],[1,28],[0,1],[1,10],[0,257],[1,41],[0,2],[1,5],[0,8],[1,16],[0,17],[1,5],[2,1],[1,3],[0,6],[1,6],[0,3],[1,12],[3,1],[4,1],[3,5],[1,13],[0,1],[1,11],[0,3],[1,6],[0,3],[1,37],[0,259],[1,41],[0,1],[1,1],[0,2],[1,2],[0,8],[1,20],[0,1],[1,16],[2,3],[1,31],[0,6],[1,4],[0,6],[1,1],[0,2],[1,11],[0,4],[1,6],[0,3],[1,35],[0,261],[1,43],[0,1],[1,48],[2,2],[3,1],[2,1],[1,29],[0,6],[1,4],[0,6],[1,1],[0,1],[1,13],[0,4],[1,6],[0,1],[1,35],[0,263],[1,14],[0,1],[1,71],[0,1],[1,5],[2,2],[1,25],[2,1],[1,4],[0,5],[1,5],[0,6],[1,16],[0,2],[1,42],[0,265],[1,12],[0,3],[1,74],[2,1],[1,2],[2,1],[1,10],[0,1],[1,2],[0,1],[1,13],[2,1],[3,2],[2,1],[1,1],[0,2],[1,6],[0,3],[1,62],[0,267],[1,12],[0,2],[1,26],[0,4],[1,67],[2,2],[3,1],[2,1],[3,2],[1,1],[2,1],[1,1],[0,16],[1,32],[0,1],[1,27],[0,269],[1,38],[0,6],[1,23],[0,1],[1,4],[0,1],[1,37],[2,2],[3,3],[2,3],[1,1],[0,17],[1,5],[0,3],[1,23],[0,2],[1,25],[0,271],[1,38],[0,6],[1,11],[0,6],[1,5],[0,22],[1,30],[0,18],[1,4],[0,2],[1,24],[0,4],[1,22],[0,273],[1,13],[0,1],[1,22],[0,1],[1,1],[0,5],[1,10],[0,36],[1,3],[0,3],[1,5],[0,7],[1,4],[0,33],[1,15],[0,1],[1,7],[0,1],[1,22],[0,275],[1,12],[0,1],[1,23],[0,1],[1,2],[0,2],[1,10],[0,37],[1,3],[0,3],[1,5],[0,44],[1,15],[0,2],[1,28],[0,277],[1,37],[0,1],[1,11],[0,38],[1,3],[0,3],[1,5],[0,44],[1,16],[0,2],[1,26],[0,279],[1,47],[0,39],[1,3],[0,3],[1,5],[0,44],[1,17],[0,2],[1,24],[0,281],[1,45],[0,40],[1,3],[0,3],[1,5],[0,44],[1,18],[0,2],[1,22],[0,283],[1,43],[0,41],[1,4],[0,2],[1,5],[0,44],[1,19],[0,2],[1,20],[0,285],[1,38],[0,1],[1,2],[0,42],[1,4],[0,2],[1,5],[0,44],[1,20],[0,2],[1,2],[0,1],[1,3],[0,3],[1,9],[0,287],[1,6],[0,1],[1,29],[0,1],[1,2],[0,43],[1,3],[0,3],[1,5],[0,45],[1,20],[0,5],[1,3],[0,1],[1,9],[0,289],[1,4],[0,2],[1,28],[0,1],[1,3],[0,43],[1,3],[0,3],[1,5],[0,44],[1,22],[0,5],[1,11],[0,291],[1,4],[0,2],[1,26],[0,2],[1,3],[0,43],[1,3],[0,3],[1,5],[0,44],[1,23],[0,3],[1,11],[0,293],[1,3],[0,1],[1,26],[0,3],[1,3],[0,43],[1,3],[0,3],[1,5],[0,44],[1,36],[0,295],[1,28],[0,4],[1,2],[0,44],[1,1],[2,1],[1,1],[0,3],[1,5],[0,44],[1,35],[0,297],[1,26],[0,4],[1,3],[0,44],[1,1],[2,1],[1,9],[0,45],[1,33],[0,299],[1,24],[0,5],[1,3],[0,44],[2,2],[1,1],[0,3],[1,5],[0,44],[1,33],[0,301],[1,7],[0,1],[1,16],[0,4],[1,4],[0,41],[1,5],[0,3],[1,5],[0,44],[1,32],[0,303],[1,20],[0,2],[1,3],[0,1],[1,5],[0,41],[1,5],[0,3],[1,5],[0,44],[1,31],[0,305],[1,18],[0,4],[1,2],[0,1],[1,5],[0,41],[1,5],[0,3],[1,1],[2,1],[1,3],[0,44],[1,30],[0,307],[1,16],[0,6],[2,1],[1,5],[0,42],[1,13],[0,44],[1,29],[0,309],[1,15],[0,7],[3,1],[1,1],[2,3],[0,1],[1,3],[0,1],[1,4],[0,1],[1,4],[0,1],[1,10],[0,1],[1,2],[2,1],[1,1],[2,2],[1,23],[0,44],[1,28],[0,311],[1,12],[4,1],[3,2],[2,1],[0,5],[1,1],[4,5],[3,4],[2,4],[3,1],[2,4],[3,1],[2,12],[1,1],[2,5],[1,17],[2,2],[3,1],[1,1],[0,45],[1,27],[0,313],[1,10],[4,1],[3,2],[4,3],[1,1],[0,2],[1,2],[3,1],[4,7],[3,21],[2,11],[1,11],[2,4],[3,2],[4,2],[3,1],[2,1],[1,29],[0,8],[1,31],[0,315],[1,8],[0,1],[2,1],[3,1],[4,6],[1,2],[3,1],[4,11],[3,19],[2,10],[1,11],[2,3],[3,4],[4,1],[3,3],[2,2],[1,64],[0,317],[1,7],[0,1],[1,1],[3,1],[4,22],[3,18],[2,10],[1,8],[2,6],[3,8],[2,3],[1,61],[0,319],[1,2],[2,1],[1,2],[3,1],[0,3],[2,1],[4,22],[3,17],[2,10],[1,4],[2,11],[3,6],[2,5],[1,59],[0,321],[1,1],[2,2],[1,1],[0,5],[1,1],[3,1],[4,20],[3,17],[2,8],[1,5],[2,6],[1,4],[2,4],[3,1],[2,7],[1,59],[0,323],[1,3],[0,1],[1,1],[0,5],[2,1],[3,1],[4,18],[3,16],[2,7],[1,11],[2,2],[1,7],[2,7],[1,60],[0,325],[1,4],[0,6],[1,1],[3,1],[4,17],[3,16],[2,6],[1,13],[2,1],[1,73],[0,327],[1,3],[0,6],[1,1],[3,1],[4,18],[3,14],[2,5],[1,11],[0,4],[1,24],[0,1],[1,14],[0,1],[1,33],[0,329],[1,3],[0,4],[1,1],[3,4],[4,15],[3,14],[2,5],[1,12],[0,4],[1,10],[2,1],[1,31],[0,1],[1,1],[0,1],[1,1],[0,1],[1,1],[0,3],[1,21],[0,331],[1,3],[0,3],[3,8],[4,11],[3,14],[2,5],[1,13],[0,4],[1,10],[2,1],[1,1],[2,10],[1,49],[0,333],[1,3],[0,1],[2,1],[0,1],[1,1],[3,11],[4,3],[3,16],[2,5],[1,14],[0,4],[1,10],[2,14],[1,46],[0,335],[1,3],[0,3],[1,1],[3,28],[2,5],[1,15],[0,4],[1,11],[2,2],[1,2],[2,3],[1,1],[2,4],[1,7],[2,6],[1,12],[0,1],[1,20],[0,337],[1,1],[0,3],[1,1],[3,15],[2,3],[3,9],[2,6],[1,16],[0,4],[1,26],[2,14],[1,28],[0,340],[1,2],[2,2],[3,9],[1,7],[0,1],[3,8],[2,6],[1,21],[2,1],[1,7],[0,1],[1,3],[0,1],[1,12],[2,16],[1,26],[0,341],[1,3],[2,5],[0,1],[3,3],[0,1],[3,1],[0,7],[3,3],[2,1],[3,1],[2,8],[1,21],[2,2],[1,6],[0,1],[1,1],[0,7],[1,5],[2,20],[1,25],[0,343],[1,3],[2,4],[0,1],[2,3],[0,1],[2,1],[0,6],[1,1],[3,1],[2,1],[0,1],[1,1],[2,9],[1,17],[2,6],[1,4],[0,1],[1,3],[0,9],[1,2],[2,21],[1,7],[0,1],[1,16],[0,346],[1,2],[2,3],[0,1],[2,3],[0,1],[1,1],[0,6],[1,1],[2,2],[0,1],[1,5],[2,5],[1,13],[2,9],[1,3],[0,3],[1,3],[0,9],[1,1],[2,21],[1,3],[0,1],[1,6],[0,1],[1,13],[0,348],[1,2],[2,3],[0,1],[2,1],[0,3],[1,1],[0,5],[1,1],[2,1],[0,2],[1,1],[0,3],[1,3],[2,24],[1,2],[0,5],[2,1],[0,1],[2,1],[0,8],[1,1],[2,21],[1,3],[0,1],[1,3],[0,1],[1,16],[0,349],[1,2],[0,1],[1,2],[0,1],[2,1],[0,9],[1,1],[2,1],[0,1],[1,1],[0,6],[1,1],[2,2],[1,2],[2,20],[1,1],[0,5],[2,1],[0,2],[1,1],[0,8],[2,10],[0,2],[1,1],[2,7],[1,4],[0,1],[1,2],[0,2],[1,1],[0,2],[1,13],[0,351],[1,2],[0,1],[1,1],[0,1],[1,1],[0,9],[1,1],[0,2],[1,1],[0,6],[1,5],[2,1],[0,3],[1,4],[2,12],[1,1],[0,5],[2,1],[0,2],[1,1],[0,7],[1,1],[2,6],[0,1],[2,2],[1,1],[0,5],[1,1],[2,3],[1,7],[0,4],[1,1],[0,1],[1,12],[0,353],[1,40],[3,5],[2,1],[1,20],[2,4],[3,1],[2,2],[1,9],[2,1],[1,1],[2,1],[1,25],[0,355],[1,38],[2,1],[3,4],[2,3],[1,18],[2,8],[1,1],[2,1],[1,34],[0,357],[1,27],[2,1],[1,7],[2,9],[1,19],[2,8],[1,35],[0,359],[1,27],[0,3],[1,1],[0,5],[1,5],[0,20],[1,8],[0,9],[1,1],[0,4],[1,1],[0,1],[1,19],[0,361],[1,12],[0,7],[1,5],[2,1],[1,1],[0,3],[1,2],[0,1],[1,1],[0,12],[1,5],[0,12],[1,5],[0,13],[1,12],[0,6],[2,1],[1,3],[0,363],[1,11],[2,1],[0,4],[1,10],[0,1],[1,5],[0,12],[1,5],[0,12],[1,5],[0,12],[1,2],[0,3],[1,11],[0,3],[1,1],[2,1],[1,1],[0,365],[1,10],[0,1],[1,20],[0,12],[1,5],[0,12],[1,5],[0,12],[1,2],[0,3],[1,12],[0,3],[1,1],[0,367],[1,9],[0,1],[1,20],[0,12],[1,5],[0,12],[1,5],[0,12],[1,2],[0,3],[1,12],[0,372],[1,29],[0,12],[1,5],[0,12],[1,5],[0,12],[1,1],[0,4],[1,12],[0,374],[1,19],[0,4],[1,4],[0,12],[1,5],[0,12],[1,5],[0,12],[1,1],[0,4],[1,12],[0,375],[1,18],[0,4],[1,4],[0,12],[1,5],[0,12],[1,5],[0,12],[1,1],[0,4],[1,12],[0,376],[1,17],[0,4],[1,4],[0,12],[1,5],[0,12],[1,5],[0,12],[1,1],[0,4],[1,11],[0,378],[1,24],[0,12],[1,5],[0,12],[1,5],[0,12],[1,15],[0,380],[1,23],[0,12],[1,5],[0,12],[1,5],[0,12],[1,14],[0,383],[1,21],[0,12],[1,5],[0,12],[1,5],[0,12],[1,13],[0,385],[1,20],[0,12],[1,5],[0,12],[1,5],[0,12],[1,12],[0,387],[1,19],[0,12],[1,5],[0,12],[1,5],[0,12],[1,11],[0,390],[1,17],[0,12],[1,5],[0,12],[1,5],[0,12],[1,10],[0,392],[1,16],[0,12],[1,5],[0,12],[1,5],[0,12],[1,9],[0,395],[1,14],[0,12],[1,5],[0,12],[1,5],[0,12],[1,7],[0,398],[1,13],[0,12],[1,5],[0,12],[1,5],[0,12],[1,6],[0,401],[1,11],[0,12],[1,5],[0,12],[1,5],[0,12],[1,5],[0,404],[1,7],[2,2],[1,50],[0,407],[1,4],[2,4],[1,48],[0,410],[2,6],[1,45],[0,420],[1,41],[0,330]];function np(r,e){let t=document.getElementById("wind"),n=document.getElementById("windLegend"),s=[0,11663069,5299107,16766504,16755713,16729659];function mk(u){let i=new Uint8Array(464*372*4),a=0;for(let[g,_]of u){let m=s[g];for(let p=0;p<_;p++)i[a++]=m>>16,i[a++]=m>>8,i[a++]=m,i[a++]=g?255:0}let o=new qn(i,464,372);return o.colorSpace=St,o.needsUpdate=!0,o}let o0=mk(tp),o1=mk(tp1),wm={value:o0};let l={value:!1},c=document.getElementById("cutaway"),u=[],f=new yn({color:4676721,transparent:!0,opacity:.4,depthWrite:!1,side:jt});function d(g){c.setAttribute("aria-pressed",g);for(let[_,m]of u)_.material=g?f:m,_.userData.ghost=g;e()}c.onclick=()=>d(c.getAttribute("aria-pressed")!=="true"),r.traverse(g=>{if(!(!g.isMesh||g.material.name==="DSK_CEVRE")){if(!/^DSK_(ARAZI|YOL|YESIL|SAHA|YAYA|TOPRAK)$/.test(g.material.name)){u.push([g,g.material]);return}g.material.customProgramCacheKey=()=>"nen8100",g.material.onBeforeCompile=_=>{_.uniforms.windMap=wm,_.uniforms.windOn=l,_.vertexShader=`varying vec2 windUV;
`+_.vertexShader.replace("#include <project_vertex>",`
 #include <project_vertex>
 vec3 worldPt=(modelMatrix*vec4(transformed,1.)).xyz;
 windUV=(vec2(worldPt.x+110.,1127.-worldPt.z)-vec2(-361.005,751.973))/vec2(928.,744.);
 `),_.fragmentShader=`varying vec2 windUV;uniform sampler2D windMap;uniform bool windOn;
`+_.fragmentShader.replace("#include <opaque_fragment>",`
 bool windSample=false;
 if(windOn && all(greaterThanEqual(windUV,vec2(0.))) && all(lessThan(windUV,vec2(1.)))){
 vec4 zone=texture2D(windMap,windUV);
 if(zone.a>.5 && abs(inverseTransformDirection(normal,viewMatrix).y)>.55){outgoingLight=zone.rgb;windSample=true;}
 }
 #include <opaque_fragment>`)}}});function h(g){l.value=g,t.setAttribute("aria-pressed",l.value),n.hidden=!l.value,c.hidden=!l.value,l.value||d(!1),l.value&&(n.open=innerWidth>800&&innerHeight>550),e()}return t.onclick=()=>h(!l.value),h(t.getAttribute("aria-pressed")==="true"),v=>{wm.value=v?o1:o0;let wt=document.getElementById("windTitle"),wc=document.getElementById("windChart");wt&&(wt.textContent=v?"NEN 8100 · Scenario 1":"NEN 8100 · Wind comfort"),wc&&(wc.href=v?"nen8100_s1.png?v=1":"nen8100.png?v=2",wc.textContent=v?"Open Scenario 1 chart ↗":"Open original chart ↗"),e()}}var wb1=[[433.393,839.702,435.38,839.473,435.426,839.871,433.439,840.1,83.94,87.94],[435.638,859.179,437.624,858.95,437.67,859.348,435.683,859.577,83.94,87.94],[432.625,833.243,434.612,833.014,434.658,833.411,432.671,833.64,84.1,88.1],[434.123,846.237,436.11,846.008,436.155,846.405,434.169,846.634,84.1,88.1],[434.866,852.69,436.853,852.461,436.899,852.858,434.912,853.087,84.1,88.1],[443.987,879.168,445.793,878.308,445.965,878.669,444.159,879.529,83.977,87.977],[446.615,885.519,448.421,884.659,448.593,885.02,446.787,885.88,83.7,87.7],[449.388,891.471,451.194,890.611,451.366,890.972,449.56,891.832,83.7,87.7],[435.447,887.033,437.253,886.174,437.425,886.535,435.619,887.394,83.977,87.977],[438.075,893.384,439.881,892.525,440.053,892.886,438.247,893.745,83.7,87.7],[440.848,899.336,442.654,898.477,442.826,898.838,441.02,899.697,83.7,87.7],[432.727,878.591,434.714,878.362,434.759,878.759,432.773,878.988,83.94,87.94],[431.956,872.101,433.942,871.872,433.988,872.27,432.001,872.499,84.1,88.1],[431.212,865.648,433.199,865.419,433.245,865.817,431.258,866.046,84.1,88.1],[272.084,920.735,273.47,919.293,273.758,919.57,272.373,921.012,83.962,87.962],[303.497,951.486,304.882,950.043,305.171,950.32,303.785,951.763,83.962,87.962],[314.397,962.085,315.782,960.643,316.071,960.92,314.685,962.363,83.962,87.962],[282.072,930.345,283.458,928.903,283.746,929.18,282.361,930.622,83.844,87.844],[293.535,941.897,294.921,940.455,295.209,940.732,293.824,942.174,83.962,87.962],[325.022,972.302,326.408,970.859,326.696,971.137,325.311,972.579,83.962,87.962],[333.246,980.045,334.632,978.602,334.92,978.88,333.535,980.322,83.962,87.962],[296.742,962.744,298.127,961.301,298.416,961.579,297.03,963.021,83.962,87.962],[263.366,955.674,264.752,954.231,265.04,954.509,263.655,955.951,83.962,87.962],[260.283,952.639,261.669,951.197,261.957,951.474,260.572,952.916,83.962,87.962],[287.575,953.755,288.961,952.313,289.249,952.59,287.863,954.032,83.962,87.962],[281.465,959.947,282.851,958.504,283.139,958.781,281.754,960.224,84.112,88.112],[275.355,966.138,276.741,964.696,277.029,964.973,275.644,966.415,84.262,88.262],[269.245,972.33,270.631,970.888,270.919,971.165,269.534,972.607,84.412,88.412],[306.046,971.951,307.431,970.509,307.72,970.786,306.334,972.229,83.962,87.962],[299.936,978.143,301.321,976.701,301.61,976.978,300.224,978.42,84.112,88.112],[293.826,984.335,295.211,982.892,295.5,983.169,294.114,984.612,84.262,88.262],[287.716,990.526,289.102,989.084,289.39,989.361,288.004,990.803,84.412,88.412],[218.209,1022.25,219.595,1020.808,219.883,1021.085,218.498,1022.527,83.962,87.962],[201.127,1005.392,202.513,1003.95,202.801,1004.227,201.416,1005.669,83.962,87.962],[213.939,1018.035,215.325,1016.593,215.613,1016.87,214.228,1018.312,83.962,87.962],[209.668,1013.821,211.054,1012.379,211.342,1012.656,209.957,1014.098,83.962,87.962],[205.397,1009.606,206.783,1008.164,207.071,1008.441,205.686,1009.883,83.962,87.962],[209.005,994.793,210.391,993.351,210.679,993.628,209.294,995.07,83.962,87.962],[213.276,999.008,214.662,997.566,214.95,997.843,213.565,999.285,83.962,87.962],[217.547,1003.222,218.933,1001.78,219.221,1002.057,217.836,1003.499,83.962,87.962],[204.735,990.579,206.121,989.137,206.409,989.414,205.024,990.856,83.962,87.962],[221.817,1007.437,223.203,1005.995,223.491,1006.272,222.106,1007.714,83.962,87.962],[34.717,993.454,36.103,992.012,36.391,992.289,35.006,993.731,83.962,87.962],[42.353,1000.878,43.739,999.436,44.027,999.713,42.642,1001.155,83.962,87.962],[49.827,1008.253,51.213,1006.811,51.501,1007.088,50.116,1008.53,83.962,87.962],[57.229,1015.558,58.615,1014.116,58.903,1014.393,57.518,1015.835,83.962,87.962],[27.6,1262.65,28.986,1261.208,29.274,1261.485,27.889,1262.927,83.964,87.964],[32.92,1267.891,34.305,1266.449,34.594,1266.726,33.208,1268.169,83.964,87.964],[22.281,1257.408,23.666,1255.966,23.955,1256.243,22.569,1257.686,83.964,87.964],[37.264,1234.75,38.649,1233.308,38.938,1233.585,37.552,1235.027,83.964,87.964],[51.356,1246.781,52.741,1245.339,53.03,1245.616,51.644,1247.059,83.964,87.964],[44.31,1240.766,45.695,1239.323,45.984,1239.601,44.598,1241.043,83.964,87.964],[24.823,1208.628,26.208,1207.186,26.497,1207.463,25.111,1208.906,83.964,87.964],[10.006,1195.631,11.391,1194.189,11.68,1194.466,10.294,1195.909,83.964,87.964],[17.414,1202.13,18.8,1200.688,19.088,1200.965,17.703,1202.407,83.964,87.964],[-152.92,1350.917,-152.92,1352.917,-153.32,1352.917,-153.32,1350.917,83.886,87.886],[-141.52,1350.917,-141.52,1352.917,-141.92,1352.917,-141.92,1350.917,83.886,87.886],[-146.42,1350.867,-146.42,1352.867,-146.82,1352.867,-146.82,1350.867,83.886,87.886],[-204.43,1350.212,-204.43,1352.212,-204.83,1352.212,-204.83,1350.212,83.886,87.886],[-187.23,1350.287,-187.23,1352.287,-187.63,1352.287,-187.63,1350.287,83.886,87.886],[-201.677,1359.631,-201.677,1361.631,-202.077,1361.631,-202.077,1359.631,83.994,87.994],[-191.88,1359.839,-191.88,1361.839,-192.28,1361.839,-192.28,1359.839,83.994,87.994],[-133.811,1356.371,-133.811,1358.371,-134.211,1358.371,-134.211,1356.371,83.886,87.886],[-128.061,1356.371,-128.061,1358.371,-128.461,1358.371,-128.461,1356.371,83.886,87.886],[-122.311,1356.371,-122.311,1358.371,-122.711,1358.371,-122.711,1356.371,83.886,87.886],[-116.561,1356.371,-116.561,1358.371,-116.961,1358.371,-116.961,1356.371,83.886,87.886],[-110.811,1356.371,-110.811,1358.371,-111.211,1358.371,-111.211,1356.371,83.886,87.886],[-105.061,1356.371,-105.061,1358.371,-105.461,1358.371,-105.461,1356.371,83.886,87.886],[-178.63,1350.325,-178.63,1352.325,-179.03,1352.325,-179.03,1350.325,83.886,87.886],[-195.83,1350.25,-195.83,1352.25,-196.23,1352.25,-196.23,1350.25,83.886,87.886],[-170.03,1354.371,-170.03,1356.371,-170.43,1356.371,-170.43,1354.371,83.886,87.886],[-161.268,1354.371,-161.268,1356.371,-161.668,1356.371,-161.668,1354.371,83.886,87.886],[-60.215,1348.181,-60.215,1350.181,-60.615,1350.181,-60.615,1348.181,83.886,87.886],[-135.383,1402.963,-133.383,1402.963,-133.383,1403.363,-135.383,1403.363,83.826,87.826],[-143.6,1397.6,-141.6,1397.6,-141.6,1398.0,-143.6,1398.0,83.826,87.826],[-143.6,1389.7,-141.6,1389.7,-141.6,1390.1,-143.6,1390.1,83.826,87.826],[-135.389,1393.864,-133.389,1393.864,-133.389,1394.264,-135.389,1394.264,83.826,87.826],[-132.727,1417.0,-132.727,1419.0,-133.127,1419.0,-133.127,1417.0,83.68,87.68],[-123.132,1416.994,-123.132,1418.994,-123.532,1418.994,-123.532,1416.994,83.68,87.68],[-113.538,1416.988,-113.538,1418.988,-113.938,1418.988,-113.938,1416.988,83.68,87.68],[-127.924,1429.0,-127.924,1431.0,-128.324,1431.0,-128.324,1429.0,83.68,87.68],[-118.328,1428.994,-118.328,1430.994,-118.729,1430.994,-118.729,1428.994,83.68,87.68],[-108.734,1428.988,-108.734,1430.988,-109.134,1430.988,-109.134,1428.988,83.68,87.68],[-103.944,1416.982,-103.944,1418.982,-104.344,1418.982,-104.344,1416.982,83.68,87.68]];function wp1(r,e,k){let t=document.getElementById("scenario1"),n=document.getElementById("wbLegend");if(!t)return;let p=new Float32Array(wb1.length*36*3),q=new Float32Array(wb1.length*24*3),pi=0,qi=0,F=[[0,2,1],[0,3,2],[4,5,6],[4,6,7],[0,1,5],[0,5,4],[1,2,6],[1,6,5],[2,3,7],[2,7,6],[3,0,4],[3,4,7]],E=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(let b of wb1){let c=[[b[0],b[8],-b[1]],[b[2],b[8],-b[3]],[b[4],b[8],-b[5]],[b[6],b[8],-b[7]],[b[0],b[9],-b[1]],[b[2],b[9],-b[3]],[b[4],b[9],-b[5]],[b[6],b[9],-b[7]]];for(let f of F)for(let k of f){let v=c[k];p[pi++]=v[0],p[pi++]=v[1],p[pi++]=v[2]}for(let d of E)for(let k of d){let v=c[k];q[qi++]=v[0],q[qi++]=v[1],q[qi++]=v[2]}}let bg=new Nt;bg.setAttribute("position",new ct(p,3)),bg.computeVertexNormals();let bm=new ut(bg,new yn({color:1345699,transparent:!0,opacity:.78,side:Kt}));bm.renderOrder=1;let lg=new Nt;lg.setAttribute("position",new ct(q,3));let lm=new Ws(lg,new Gr({color:473927}));lm.renderOrder=2;let g=new Un;g.position.set(-110,-150,1127),g.visible=!1,g.add(bm,lm),r.add(g);function h(v){g.visible=v,t.setAttribute("aria-pressed",v),n&&(n.hidden=!v),k?k(v):e()}t.onclick=()=>h(!g.visible),h(t.getAttribute("aria-pressed")==="true")}var ip=(r,e,t=[])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",r);return Object.keys(e).forEach(i=>{n.setAttribute(i,String(e[i]))}),t.length&&t.forEach(i=>{let s=ip(...i);n.appendChild(s)}),n},Tu=([r,e,t])=>ip(r,e,t);var ft={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var wu=["svg",ft,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var Au=["svg",ft,[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"}],["path",{d:"M10 6h4"}],["path",{d:"M10 10h4"}],["path",{d:"M10 14h4"}],["path",{d:"M10 18h4"}]]];var Eu=["svg",ft,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Cu=["svg",ft,[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]]];var Ru=["svg",ft,[["path",{d:"m12 8 6-3-6-3v10"}],["path",{d:"m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12"}],["path",{d:"m6.49 12.85 11.02 6.3"}],["path",{d:"M17.51 12.85 6.5 19.15"}]]];var Pu=["svg",ft,[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Iu=["svg",ft,[["path",{d:"M19.914 11.105A7.298 7.298 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"M16 18h6"}],["path",{d:"M19 15v6"}]]];var Du=["svg",ft,[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]]];var Lu=["svg",ft,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var Fu=["svg",ft,[["path",{d:"M5 12h14"}]]];var Uu=["svg",ft,[["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M9.5 8h5"}],["path",{d:"M9.5 12H16"}],["path",{d:"M9.5 16H14"}]]];var Nu=["svg",ft,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var Ou=["svg",ft,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];for(let[r,e]of Object.entries({walk:Cu,spot:Pu,add:Iu,list:Uu,togglePins:Eu,overview:wu,skyline:Au,plan:Ru,district:Du,plus:Nu,minus:Fu,reset:Ou,full:Lu})){let t=document.getElementById(r),n=Tu(e);n.setAttribute("stroke-width","1.8"),t.style.setProperty("--icon",'url("data:image/svg+xml,'+encodeURIComponent(n.outerHTML)+'")'),t.classList.add("icon")}var rp={DSK_CEVRE:15198437,DSK_ARAZI:12964295,DSK_TOPRAK:12435382,DSK_YOL:7700615,DSK_YAYA:14800316,DSK_SAHA:14076083,DSK_YESIL:9087852,DSK_DUVAR:12298640,AGAC_GOVDE:8748395,AGAC_GOVDE_IFM:6639933,AGAC_TAC:10399640,AGAC_TAC_IFM:5406034,IFM_MERKEZ_C16:5608342,IFM_K123456_G1909:7379117,IFM_K_C5489:6652820,IFM_BORSA_C2017:7902886,IFM_TAO_C166:13281410,IFM_IS_G430:8231335,IFM_SPK:12363395,IFM_HALK_C8203:5406620,IFM_K_C8135:13215098,IFM_K_C7001:8427937,IFM_ZIRAAT_C77:6850973,IFM_BDDK_C2570:9874868};function sp(r,e,t,n,i,s,a){let o={value:new ve},l={value:new ve},c={value:new P},u=new ut(new Ks(18e3,48,24),new rn({uniforms:{horizon:o,zenith:l,sun:c},side:Rt,depthWrite:!1,vertexShader:`varying vec3 dir;
 #include <common>
 #include <logdepthbuf_pars_vertex>
 void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 #include <logdepthbuf_vertex>
 }`,fragmentShader:`uniform vec3 horizon,zenith,sun;varying vec3 dir;
 #include <common>
 #include <logdepthbuf_pars_fragment>
 void main(){
 #include <logdepthbuf_fragment>
 vec3 d=normalize(dir);float facing=max(dot(d,sun),0.);
 vec3 sky=mix(horizon,zenith,pow(clamp(d.y*1.45,0.,1.),.65));
 sky+=vec3(1.,.79,.48)*(.23*pow(facing,9.)+.6*pow(facing,160.)+2.*smoothstep(.99989,.99993,facing));
 gl_FragColor=vec4(sky,1.);
 #include <colorspace_fragment>
 }`}));return u.renderOrder=-99,u.frustumCulled=!1,r.add(u),r.fog=new Bs(15135478,650,3500),e.traverse(f=>{if(!f.isMesh)return;let d=f.material,h=d.name,g=d.color.clone(),_=rp[h]?new ve(rp[h]):g;d.color.copy(_),h.startsWith("IFM_")&&(d.customProgramCacheKey=()=>"ifm-glass",d.onBeforeCompile=m=>{m.vertexShader=`varying vec3 wp;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
wp=(modelMatrix*vec4(transformed,1.)).xyz;`),m.fragmentShader=`varying vec3 wp;
`+m.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 N=normalize(inverseTransformDirection(normal,viewMatrix));
 vec3 V=normalize(cameraPosition-wp);
 vec3 R=reflect(-V,N);
 float wall=1.-smoothstep(.05,.52,abs(N.y));
 float fres=pow(1.-max(dot(V,N),0.),3.);
 float height=smoothstep(-68.,125.,wp.y);
 vec3 tint=vec3(.29,.54,.73);
 vec3 skyColor=mix(tint,vec3(.93,.94,.91),1.-smoothstep(0.,.75,abs(R.y)));
 vec3 glass=outgoingLight*(.57+.54*height);
 float shine=.5+.5*sin(4.1*R.x+2.3*R.z);
 glass+=skyColor*(.025+.23*height+.25*fres)*(.36+.64*shine);
 vec2 local=vec2(wp.x+wp.z,wp.x-wp.z)*.707107;
 float panel=abs(N.x-N.z)>abs(N.x+N.z)?local.x:local.y;
 vec2 grid=vec2(panel*.5,(wp.y+66.)*.24);
 vec2 aa=max(fwidth(grid),vec2(.0001));
 vec2 seam=abs(fract(grid+.5)-.5);
 vec2 frame=(1.-smoothstep(vec2(.01),vec2(.045,.14)+aa*.5,seam))*(1.-smoothstep(vec2(.24),vec2(.85),aa));
 glass=mix(glass,glass*.53,frame.y*.82);
 glass+=vec3(.16,.17,.16)*(frame.x*.45+frame.y*.36);
 float podium=1.-smoothstep(-56.,-45.,wp.y);
 glass=mix(glass,outgoingLight*vec3(1.18,1.04,.89),.42*podium);
 outgoingLight=mix(outgoingLight,glass,wall);
 #include <opaque_fragment>`)})}),o.value.set(14872307),l.value.set(6462155),r.fog.color.copy(o.value),r.background=o.value,t.position.set(120,1290,1150),c.value.copy(t.position).normalize(),t.color.set(16773080),t.intensity=2.46,n.color.set(14479359),n.groundColor.set(16771278),n.intensity=1.32,i.shadowMap.needsUpdate=!0,a(),()=>{u.position.copy(s.position);let f=Math.max(0,s.position.length()-1250);r.fog.near=760+f*.99,r.fog.far=3150+f*1.24}}function ap(r,e,t,n,i,s){let a=z=>document.getElementById(z),o=a("add"),l=a("list"),c=a("dialog"),u=a("note"),f=a("tips"),d=f.textContent,h=(location.hostname==="karadagi.github.io"||location.hostname==="htmlpreview.github.io"||location.protocol==="file:"?"https://ifm-site-notes.blackcastle512.chatgpt.site":"")+"/api/notes",g=!1,_,m=[],p,y=0,b,x,v=a("editPassword"),T=`
\u2713`,A=a("statusPassword");function C(z){a("pins").hidden=!z,a("togglePins").setAttribute("aria-pressed",z),a("togglePins").textContent=z?"Hide pins":"Show pins",z&&N()}a("togglePins").onclick=()=>C(a("pins").hidden);function M(z){try{let Y=new URL(z);if(["http:","https:"].includes(Y.protocol)&&!Y.username&&!Y.password&&Y.href.length<=2048)return Y.href}catch{}return""}function S(z){g=z,o.textContent=z?"Cancel":"Add note",o.setAttribute("aria-pressed",z),r.style.cursor=z?"crosshair":"",f.textContent=z?"Tap a surface to pin a public note":s.tip()}o.onclick=()=>S(!g),window.addEventListener("keydown",z=>{z.key==="Escape"&&S(!1)}),r.addEventListener("pointerdown",z=>{_=g&&z.isPrimary&&z.button===0?z:null}),r.addEventListener("pointermove",z=>{_&&Math.hypot(_.clientX-z.clientX,_.clientY-z.clientY)>6&&(_=null)}),r.addEventListener("pointerup",z=>{if(!_||!g||_.pointerId!==z.pointerId)return;_=null;let Y=new tr;Y.setFromCamera({x:z.clientX/innerWidth*2-1,y:1-z.clientY/innerHeight*2},t);let J=Y.intersectObject(e,!0).find(he=>!he.object.userData.ghost);if(!J){f.textContent="Choose a building or the ground";return}S(!1),p=[...J.point.toArray(),...t.position.toArray(),...n.target.toArray()],R(null)});function R(z){b=z,I(z?"Edit note #"+z.number:"New public note","compose"),u.value=z?.body??"",a("noteUrl").value=z?.url??"",v.value="",a("save").textContent=z?"Save changes":"Post public note",u.focus()}function I(z,Y){a("title").textContent=z,a("error").textContent="";for(let J of["compose","details","items","deletion","statusForm"])a(J).hidden=Y!==J;c.open||c.showModal()}a("close").onclick=()=>c.close(),c.addEventListener("close",()=>{a("password").value="",v.value="",A.value=""}),a("deletion").onsubmit=async z=>{if(z.preventDefault(),!a("confirm").disabled){a("confirm").disabled=!0;try{await W({remove:x,password:a("password").value})}finally{a("password").value="",a("confirm").disabled=!1,c.open&&a("password").focus()}}};function F(z){x=z.id,I("Note #"+z.number,"details"),a("confirmedBadge").hidden=!z.confirmed;let Y=z.confirmed?"Reopen note":"Confirm note";a("statusAction").textContent=Y,a("statusAction").onclick=()=>{I(Y+" #"+z.number,"statusForm"),a("statusText").textContent=z.body,a("applyStatus").textContent=Y,A.value="",A.focus(),a("statusForm").onsubmit=async he=>{if(he.preventDefault(),a("applyStatus").disabled)return;a("applyStatus").disabled=!0;let ge=A.value;A.value="";try{await W({edit:z.id,body:z.confirmed?z.body:z.body+T,original:z.raw,url:z.url,originalUrl:z.url,password:ge})}finally{a("applyStatus").disabled=!1,c.open&&A.focus()}}},a("message").textContent=z.body;let J=M(z.url);a("attachment").hidden=!J,a("link").textContent=J,J?a("link").href=J:a("link").removeAttribute("href"),a("date").textContent=new Date(z.created).toLocaleString(),a("edit").hidden=!1,a("edit").onclick=()=>R(z),a("remove").onclick=()=>{I("Delete note #"+z.number+"?","deletion"),a("password").value="",a("password").focus()},a("locate").onclick=()=>{C(!0),s.exit(),t.position.fromArray(z.coords,3),n.target.fromArray(z.coords,6),n.update(),i(-1),c.close(),z.pin.animate([{scale:"1.5"},{scale:"1"}],800)}}function N(){if(a("pins").hidden)return;let z=[];for(let Y of m){let J=new P().fromArray(Y.coords).project(t);if(Y.line.hidden=Y.pin.hidden=Math.abs(J.z)>1||Math.abs(J.x)>1||Math.abs(J.y)>1,Y.pin.hidden)continue;let he=(J.x+1)*innerWidth/2,ge=(1-J.y)*innerHeight/2,Be,Le;for(let K=0;K<=72;K++){let O=K===0?0:35*Math.ceil(K/12),ee=(K-1)*Math.PI/6-Math.PI/2;if(Be=En.clamp(he+O*Math.cos(ee),18,innerWidth-18),Le=En.clamp(ge-22+O*Math.sin(ee),18,innerHeight-18),!z.some(pe=>(pe.x-Be)**2+(pe.y-Le)**2<1122))break}z.push({x:Be,y:Le}),Y.pin.style.left=Be+"px",Y.pin.style.top=Le+"px",Y.line.style.left=he+"px",Y.line.style.top=ge+"px",Y.line.style.width=Math.hypot(Be-he,Le-ge)+"px",Y.line.style.transform="rotate("+Math.atan2(Le-ge,Be-he)+"rad)"}}function V(z){m=z.slice().sort((Y,J)=>Y.id-J.id),a("pins").replaceChildren(),a("items").replaceChildren(),l.textContent="Notes ("+m.length+")",m.length||(a("items").textContent="No public notes yet. Choose \u201CAdd note\u201D to leave the first one.");for(let[Y,J]of m.entries()){J.number=Y+1,J.raw=J.body,J.confirmed=J.raw.endsWith(T),J.confirmed&&(J.body=J.raw.slice(0,-T.length)),J.coords=JSON.parse(J.point);let he=document.createElement("button"),ge=document.createElement("button");if(J.pin=ge,ge.className="pin",ge.textContent=J.number,ge.title="Note #"+J.number+" \xB7 "+J.body,J.confirmed&&(ge.title="Confirmed \xB7 "+ge.title),ge.setAttribute("aria-label",ge.title),he.textContent="#"+J.number+"  "+(J.confirmed?"\u2713 Confirmed \xB7 ":"")+J.body,ge.onclick=he.onclick=()=>{S(!1),F(J)},J.line=document.createElement("i"),J.confirmed)for(let Be of[ge,he,J.line])Be.classList.add("confirmed");a("pins").append(J.line,ge),a("items").append(he)}N()}let G="";async function Q(){let z=++y;try{let Y=await fetch(h,{cache:"no-store"});if(!Y.ok)throw Error();let J=await Y.json();if(z!==y)return;let he=JSON.stringify(J);if(he!==G&&(V(J),G=he,c.open&&!a("remove").disabled)){let ge=m.find(Be=>Be.id===x);a("details").hidden?a("statusForm").hidden?a("deletion").hidden?!a("compose").hidden&&b&&(a("title").textContent=ge?"Edit note #"+ge.number:"Note removed"):ge?a("title").textContent="Delete note #"+ge.number+"?":c.close():ge?a("title").textContent=a("applyStatus").textContent+" #"+ge.number:c.close():ge?F(ge):c.close()}l.textContent="Notes ("+m.length+")"}catch{l.textContent="Retry notes",c.open&&!a("items").hidden&&(a("error").textContent="Could not load shared notes. Reopen to retry.")}}async function W(z){a("edit").disabled=a("save").disabled=a("remove").disabled=a("close").disabled=!0,c.oncancel=Y=>Y.preventDefault();try{let Y=await fetch(h,{method:"POST",body:JSON.stringify(z)});if(!Y.ok){if(z.remove){a("error").textContent=Y.status===403?"Incorrect password. Note kept.":Y.status===404?"This note has already been removed.":"Could not delete the note. Try again.";return}a("error").textContent={409:"This note changed. Copy your draft and reopen the note to see the latest text.",403:"Incorrect password. Your changes were not saved.",404:"This note has been removed.",429:"Too many notes. Try again in a minute."}[Y.status]||"Unable to save. Please try again.",Y.status===403&&a("statusForm").hidden&&v.focus(),(Y.status===409||Y.status===404)&&Q();return}z.remove||C(!0),c.close(),await Q()}catch{a("error").textContent="Check your connection and try again."}finally{a("edit").disabled=a("save").disabled=a("remove").disabled=a("close").disabled=!1,c.oncancel=null}}return a("compose").onsubmit=z=>{z.preventDefault();let Y=u.value.trim();if(!Y){a("error").textContent="Enter a note before saving.",u.focus();return}if(Y.endsWith(T)){a("error").textContent="A final line containing only \u2713 is reserved for confirmation.";return}if(Y.length>498){a("error").textContent="Use up to 498 characters to leave room for confirmation.";return}let J=a("noteUrl").value.trim(),he=M(J);if(J&&!he){a("error").textContent="Use an HTTP or HTTPS link without embedded credentials.",a("noteUrl").focus();return}let ge=v.value;v.value="",W(b?{body:Y+(b.confirmed?T:""),url:he,edit:b.id,original:b.raw,originalUrl:b.url??null,password:ge}:{body:Y,url:he,point:p,key:crypto.randomUUID(),password:ge})},l.onclick=()=>{S(!1),I("Public notes","items"),Q()},Q(),setInterval(()=>{document.hidden||Q()},2e4),N}var op=Math.pow(2,-24),Ml=Symbol("SKIP_GENERATION");function e_(r){return r.index?r.index.count:r.attributes.position.count}function dn(r){return e_(r)/3}function t_(r,e=ArrayBuffer){return r>65535?new Uint32Array(new e(4*r)):new Uint16Array(new e(2*r))}function lp(r,e){if(!r.index){let t=r.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=t_(t,n);r.setIndex(new ct(i,1));for(let s=0;s<t;s++)i[s]=s}}function Bu(r,e){let t=dn(r),n=e||r.drawRange,i=n.start/3,s=(n.start+n.count)/3,a=Math.max(0,i),o=Math.min(t,s)-a;return[{offset:Math.floor(a),count:Math.floor(o)}]}function ku(r,e){if(!r.groups||!r.groups.length)return Bu(r,e);let t=[],n=new Set,i=e||r.drawRange,s=i.start/3,a=(i.start+i.count)/3;for(let l of r.groups){let c=l.start/3,u=(l.start+l.count)/3;n.add(Math.max(s,c)),n.add(Math.min(a,u))}let o=Array.from(n.values()).sort((l,c)=>l-c);for(let l=0;l<o.length-1;l++){let c=o[l],u=o[l+1];t.push({offset:Math.floor(c),count:Math.floor(u-c)})}return t}function cp(r,e){let t=dn(r),n=ku(r,e).sort((a,o)=>a.offset-o.offset),i=n[n.length-1];i.count=Math.min(t-i.offset,i.count);let s=0;return n.forEach(({count:a})=>s+=a),t!==s}function Tl(r,e,t,n,i){let s=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,u=-1/0,f=1/0,d=1/0,h=1/0,g=-1/0,_=-1/0,m=-1/0;for(let p=e*6,y=(e+t)*6;p<y;p+=6){let b=r[p+0],x=r[p+1],v=b-x,T=b+x;v<s&&(s=v),T>l&&(l=T),b<f&&(f=b),b>g&&(g=b);let A=r[p+2],C=r[p+3],M=A-C,S=A+C;M<a&&(a=M),S>c&&(c=S),A<d&&(d=A),A>_&&(_=A);let R=r[p+4],I=r[p+5],F=R-I,N=R+I;F<o&&(o=F),N>u&&(u=N),R<h&&(h=R),R>m&&(m=R)}n[0]=s,n[1]=a,n[2]=o,n[3]=l,n[4]=c,n[5]=u,i[0]=f,i[1]=d,i[2]=h,i[3]=g,i[4]=_,i[5]=m}function up(r,e=null,t=null,n=null){let i=r.attributes.position,s=r.index?r.index.array:null,a=dn(r),o=i.normalized,l;e===null?l=new Float32Array(a*6):l=e,t=t||0,n=n||a;let c=i.array,u=i.offset||0,f=3;i.isInterleavedBufferAttribute&&(f=i.data.stride);let d=["getX","getY","getZ"];for(let h=t;h<t+n;h++){let g=h*3,_=h*6,m=g+0,p=g+1,y=g+2;s&&(m=s[m],p=s[p],y=s[y]),o||(m=m*f+u,p=p*f+u,y=y*f+u);for(let b=0;b<3;b++){let x,v,T;o?(x=i[d[b]](m),v=i[d[b]](p),T=i[d[b]](y)):(x=c[m+b],v=c[p+b],T=c[y+b]);let A=x;v<A&&(A=v),T<A&&(A=T);let C=x;v>C&&(C=v),T>C&&(C=T);let M=(C-A)/2,S=b*2;l[_+S+0]=A+M,l[_+S+1]=M+(Math.abs(A)+M)*op}}return l}function at(r,e,t){return t.min.x=e[r],t.min.y=e[r+1],t.min.z=e[r+2],t.max.x=e[r+3],t.max.y=e[r+4],t.max.z=e[r+5],t}function zu(r){let e=-1,t=-1/0;for(let n=0;n<3;n++){let i=r[n+3]-r[n];i>t&&(t=i,e=n)}return e}function Hu(r,e){e.set(r)}function Vu(r,e,t){let n,i;for(let s=0;s<3;s++){let a=s+3;n=r[s],i=e[s],t[s]=n<i?n:i,n=r[a],i=e[a],t[a]=n>i?n:i}}function pa(r,e,t){for(let n=0;n<3;n++){let i=e[r+2*n],s=e[r+2*n+1],a=i-s,o=i+s;a<t[n]&&(t[n]=a),o>t[n+3]&&(t[n+3]=o)}}function as(r){let e=r[3]-r[0],t=r[4]-r[1],n=r[5]-r[2];return 2*(e*t+t*n+n*e)}var xi=32,i_=(r,e)=>r.candidate-e.candidate,Ii=new Array(xi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),wl=new Float32Array(6);function hp(r,e,t,n,i,s){let a=-1,o=0;if(s===0)a=zu(e),a!==-1&&(o=(e[a]+e[a+3])/2);else if(s===1)a=zu(r),a!==-1&&(o=r_(t,n,i,a));else if(s===2){let l=as(r),c=1.25*i,u=n*6,f=(n+i)*6;for(let d=0;d<3;d++){let h=e[d],m=(e[d+3]-h)/xi;if(i<xi/4){let p=[...Ii];p.length=i;let y=0;for(let x=u;x<f;x+=6,y++){let v=p[y];v.candidate=t[x+2*d],v.count=0;let{bounds:T,leftCacheBounds:A,rightCacheBounds:C}=v;for(let M=0;M<3;M++)C[M]=1/0,C[M+3]=-1/0,A[M]=1/0,A[M+3]=-1/0,T[M]=1/0,T[M+3]=-1/0;pa(x,t,T)}p.sort(i_);let b=i;for(let x=0;x<b;x++){let v=p[x];for(;x+1<b&&p[x+1].candidate===v.candidate;)p.splice(x+1,1),b--}for(let x=u;x<f;x+=6){let v=t[x+2*d];for(let T=0;T<b;T++){let A=p[T];v>=A.candidate?pa(x,t,A.rightCacheBounds):(pa(x,t,A.leftCacheBounds),A.count++)}}for(let x=0;x<b;x++){let v=p[x],T=v.count,A=i-v.count,C=v.leftCacheBounds,M=v.rightCacheBounds,S=0;T!==0&&(S=as(C)/l);let R=0;A!==0&&(R=as(M)/l);let I=1+1.25*(S*T+R*A);I<c&&(a=d,c=I,o=v.candidate)}}else{for(let b=0;b<xi;b++){let x=Ii[b];x.count=0,x.candidate=h+m+b*m;let v=x.bounds;for(let T=0;T<3;T++)v[T]=1/0,v[T+3]=-1/0}for(let b=u;b<f;b+=6){let T=~~((t[b+2*d]-h)/m);T>=xi&&(T=xi-1);let A=Ii[T];A.count++,pa(b,t,A.bounds)}let p=Ii[xi-1];Hu(p.bounds,p.rightCacheBounds);for(let b=xi-2;b>=0;b--){let x=Ii[b],v=Ii[b+1];Vu(x.bounds,v.rightCacheBounds,x.rightCacheBounds)}let y=0;for(let b=0;b<xi-1;b++){let x=Ii[b],v=x.count,T=x.bounds,C=Ii[b+1].rightCacheBounds;v!==0&&(y===0?Hu(T,wl):Vu(T,wl,wl)),y+=v;let M=0,S=0;y!==0&&(M=as(wl)/l);let R=i-y;R!==0&&(S=as(C)/l);let I=1+1.25*(M*y+S*R);I<c&&(a=d,c=I,o=x.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${s} used.`);return{axis:a,pos:o}}function r_(r,e,t,n){let i=0;for(let s=e,a=e+t;s<a;s++)i+=r[s*6+n*2];return i/t}var os=class{constructor(){this.boundingData=new Float32Array(6)}};function pp(r,e,t,n,i,s){let a=n,o=n+i-1,l=s.pos,c=s.axis*2;for(;;){for(;a<=o&&t[a*6+c]<l;)a++;for(;a<=o&&t[o*6+c]>=l;)o--;if(a<o){for(let u=0;u<3;u++){let f=e[a*3+u];e[a*3+u]=e[o*3+u],e[o*3+u]=f}for(let u=0;u<6;u++){let f=t[a*6+u];t[a*6+u]=t[o*6+u],t[o*6+u]=f}a++,o--}else return a}}function mp(r,e,t,n,i,s){let a=n,o=n+i-1,l=s.pos,c=s.axis*2;for(;;){for(;a<=o&&t[a*6+c]<l;)a++;for(;a<=o&&t[o*6+c]>=l;)o--;if(a<o){let u=r[a];r[a]=r[o],r[o]=u;for(let f=0;f<6;f++){let d=t[a*6+f];t[a*6+f]=t[o*6+f],t[o*6+f]=d}a++,o--}else return a}}function bt(r,e){return e[r+15]===65535}function Mt(r,e){return e[r+6]}function Et(r,e){return e[r+14]}function Ot(r){return r+8}function Bt(r,e){return e[r+6]}function Al(r,e){return e[r+7]}var gp,ma,El,xp,s_=Math.pow(2,32);function Cl(r){return"count"in r?1:1+Cl(r.left)+Cl(r.right)}function bp(r,e,t){return gp=new Float32Array(t),ma=new Uint32Array(t),El=new Uint16Array(t),xp=new Uint8Array(t),Gu(r,e)}function Gu(r,e){let t=r/4,n=r/2,i="count"in e,s=e.boundingData;for(let a=0;a<6;a++)gp[t+a]=s[a];if(i)if(e.buffer){let a=e.buffer;xp.set(new Uint8Array(a),r);for(let o=r,l=r+a.byteLength;o<l;o+=32){let c=o/2;bt(c,El)||(ma[o/4+6]+=t)}return r+a.byteLength}else{let a=e.offset,o=e.count;return ma[t+6]=a,El[n+14]=o,El[n+15]=65535,r+32}else{let a=e.left,o=e.right,l=e.splitAxis,c;if(c=Gu(r+32,a),c/4>s_)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return ma[t+6]=c/4,c=Gu(c,o),ma[t+7]=l,c}}function a_(r,e){let t=(r.index?r.index.count:r.attributes.position.count)/3,n=t>2**16,i=n?4:2,s=e?new SharedArrayBuffer(t*i):new ArrayBuffer(t*i),a=n?new Uint32Array(s):new Uint16Array(s);for(let o=0,l=a.length;o<l;o++)a[o]=o;return a}function o_(r,e,t,n,i){let{maxDepth:s,verbose:a,maxLeafTris:o,strategy:l,onProgress:c,indirect:u}=i,f=r._indirectBuffer,d=r.geometry,h=d.index?d.index.array:null,g=u?mp:pp,_=dn(d),m=new Float32Array(6),p=!1,y=new os;return Tl(e,t,n,y.boundingData,m),x(y,t,n,m),y;function b(v){c&&c(v/_)}function x(v,T,A,C=null,M=0){if(!p&&M>=s&&(p=!0,a&&(console.warn(`MeshBVH: Max depth of ${s} reached when generating BVH. Consider increasing maxDepth.`),console.warn(d))),A<=o||M>=s)return b(T+A),v.offset=T,v.count=A,v;let S=hp(v.boundingData,C,e,T,A,l);if(S.axis===-1)return b(T+A),v.offset=T,v.count=A,v;let R=g(f,h,e,T,A,S);if(R===T||R===T+A)b(T+A),v.offset=T,v.count=A;else{v.splitAxis=S.axis;let I=new os,F=T,N=R-T;v.left=I,Tl(e,F,N,I.boundingData,m),x(I,F,N,m,M+1);let V=new os,G=R,Q=A-N;v.right=V,Tl(e,G,Q,V.boundingData,m),x(V,G,Q,m,M+1)}return v}}function _p(r,e){let t=r.geometry;e.indirect&&(r._indirectBuffer=a_(t,e.useSharedArrayBuffer),cp(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),r._indirectBuffer||lp(t,e);let n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=Bu(t,e.range),s=up(t,null,i[0].offset,i[0].count),a=e.indirect?i:ku(t,e.range);r._roots=a.map(o=>{let l=o_(r,s,o.offset,o.count,e),c=Cl(l),u=new n(32*c);return bp(0,l,u),u})}var hn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let s=0,a=e.length;s<a;s++){let l=e[s][t];n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let s=0,a=t.length;s<a;s++){let o=t[s],l=e.dot(o);n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}};hn.prototype.setFromBox=(function(){let r=new P;return function(t,n){let i=n.min,s=n.max,a=1/0,o=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){r.x=i.x*l+s.x*(1-l),r.y=i.y*c+s.y*(1-c),r.z=i.z*u+s.z*(1-u);let f=t.dot(r);a=Math.min(f,a),o=Math.max(f,o)}this.min=a,this.max=o}})();var m2=(function(){let r=new hn;return function(t,n){let i=t.points,s=t.satAxes,a=t.satBounds,o=n.points,l=n.satAxes,c=n.satBounds;for(let u=0;u<3;u++){let f=a[u],d=s[u];if(r.setFromPoints(d,o),f.isSeparated(r))return!1}for(let u=0;u<3;u++){let f=c[u],d=l[u];if(r.setFromPoints(d,i),f.isSeparated(r))return!1}}})();var l_=(function(){let r=new P,e=new P,t=new P;return function(i,s,a){let o=i.start,l=r,c=s.start,u=e;t.subVectors(o,c),r.subVectors(i.end,i.start),e.subVectors(s.end,s.start);let f=t.dot(u),d=u.dot(l),h=u.dot(u),g=t.dot(l),m=l.dot(l)*h-d*d,p,y;m!==0?p=(f*d-g*h)/m:p=0,y=(f+p*d)/h,a.x=p,a.y=y}})(),xa=(function(){let r=new xe,e=new P,t=new P;return function(i,s,a,o){l_(i,s,r);let l=r.x,c=r.y;if(l>=0&&l<=1&&c>=0&&c<=1){i.at(l,a),s.at(c,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),i.closestPointToPoint(o,!0,a);return}else if(c>=0&&c<=1){l<0?i.at(0,a):i.at(1,a),s.closestPointToPoint(a,!0,o);return}else{let u;l<0?u=i.start:u=i.end;let f;c<0?f=s.start:f=s.end;let d=e,h=t;if(i.closestPointToPoint(f,!0,e),s.closestPointToPoint(u,!0,t),d.distanceToSquared(f)<=h.distanceToSquared(u)){a.copy(d),o.copy(f);return}else{a.copy(u),o.copy(h);return}}}})(),yp=(function(){let r=new P,e=new P,t=new Xt,n=new sn;return function(s,a){let{radius:o,center:l}=s,{a:c,b:u,c:f}=a;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,r).distanceTo(l)<=o||(n.start=c,n.end=f,n.closestPointToPoint(l,!0,r).distanceTo(l)<=o)||(n.start=u,n.end=f,n.closestPointToPoint(l,!0,r).distanceTo(l)<=o))return!0;let _=a.getPlane(t);if(Math.abs(_.distanceToPoint(l))<=o){let p=_.projectPoint(l,e);if(a.containsPoint(p))return!0}return!1}})();var c_=["x","y","z"],bi=1e-15,vp=bi*bi;function Cn(r){return Math.abs(r)<bi}var Ht=class extends Yt{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new P),this.satBounds=new Array(4).fill().map(()=>new hn),this.points=[this.a,this.b,this.c],this.plane=new Xt,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new sn,this.needsUpdate=!0}intersectsSphere(e){return yp(e,this)}update(){let e=this.a,t=this.b,n=this.c,i=this.points,s=this.satAxes,a=this.satBounds,o=s[0],l=a[0];this.getNormal(o),l.setFromPoints(o,i);let c=s[1],u=a[1];c.subVectors(e,t),u.setFromPoints(c,i);let f=s[2],d=a[2];f.subVectors(t,n),d.setFromPoints(f,i);let h=s[3],g=a[3];h.subVectors(n,e),g.setFromPoints(h,i);let _=c.length(),m=f.length(),p=h.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<bi?m<bi||p<bi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<bi?p<bi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):p<bi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};Ht.prototype.closestPointToSegment=(function(){let r=new P,e=new P,t=new sn;return function(i,s=null,a=null){let{start:o,end:l}=i,c=this.points,u,f=1/0;for(let d=0;d<3;d++){let h=(d+1)%3;t.start.copy(c[d]),t.end.copy(c[h]),xa(t,i,r,e),u=r.distanceToSquared(e),u<f&&(f=u,s&&s.copy(r),a&&a.copy(e))}return this.closestPointToPoint(o,r),u=o.distanceToSquared(r),u<f&&(f=u,s&&s.copy(r),a&&a.copy(o)),this.closestPointToPoint(l,r),u=l.distanceToSquared(r),u<f&&(f=u,s&&s.copy(r),a&&a.copy(l)),Math.sqrt(f)}})();Ht.prototype.intersectsTriangle=(function(){let r=new Ht,e=new hn,t=new hn,n=new P,i=new P,s=new P,a=new P,o=new sn,l=new sn,c=new P,u=new xe,f=new xe;function d(b,x,v,T){let A=n;!b.isDegenerateIntoPoint&&!b.isDegenerateIntoSegment?A.copy(b.plane.normal):A.copy(x.plane.normal);let C=b.satBounds,M=b.satAxes;for(let I=1;I<4;I++){let F=C[I],N=M[I];if(e.setFromPoints(N,x.points),F.isSeparated(e)||(a.copy(A).cross(N),e.setFromPoints(a,b.points),t.setFromPoints(a,x.points),e.isSeparated(t)))return!1}let S=x.satBounds,R=x.satAxes;for(let I=1;I<4;I++){let F=S[I],N=R[I];if(e.setFromPoints(N,b.points),F.isSeparated(e)||(a.crossVectors(A,N),e.setFromPoints(a,b.points),t.setFromPoints(a,x.points),e.isSeparated(t)))return!1}return v&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),v.start.set(0,0,0),v.end.set(0,0,0)),!0}function h(b,x,v,T,A,C,M,S,R,I,F){let N=M/(M-S);I.x=T+(A-T)*N,F.start.subVectors(x,b).multiplyScalar(N).add(b),N=M/(M-R),I.y=T+(C-T)*N,F.end.subVectors(v,b).multiplyScalar(N).add(b)}function g(b,x,v,T,A,C,M,S,R,I,F){if(A>0)h(b.c,b.a,b.b,T,x,v,R,M,S,I,F);else if(C>0)h(b.b,b.a,b.c,v,x,T,S,M,R,I,F);else if(S*R>0||M!=0)h(b.a,b.b,b.c,x,v,T,M,S,R,I,F);else if(S!=0)h(b.b,b.a,b.c,v,x,T,S,M,R,I,F);else if(R!=0)h(b.c,b.a,b.b,T,x,v,R,M,S,I,F);else return!0;return!1}function _(b,x,v,T){let A=x.degenerateSegment,C=b.plane.distanceToPoint(A.start),M=b.plane.distanceToPoint(A.end);return Cn(C)?Cn(M)?d(b,x,v,T):(v&&(v.start.copy(A.start),v.end.copy(A.start)),b.containsPoint(A.start)):Cn(M)?(v&&(v.start.copy(A.end),v.end.copy(A.end)),b.containsPoint(A.end)):b.plane.intersectLine(A,n)!=null?(v&&(v.start.copy(n),v.end.copy(n)),b.containsPoint(n)):!1}function m(b,x,v){let T=x.a;return Cn(b.plane.distanceToPoint(T))&&b.containsPoint(T)?(v&&(v.start.copy(T),v.end.copy(T)),!0):!1}function p(b,x,v){let T=b.degenerateSegment,A=x.a;return T.closestPointToPoint(A,!0,n),A.distanceToSquared(n)<vp?(v&&(v.start.copy(A),v.end.copy(A)),!0):!1}function y(b,x,v,T){if(b.isDegenerateIntoSegment)if(x.isDegenerateIntoSegment){let A=b.degenerateSegment,C=x.degenerateSegment,M=i,S=s;A.delta(M),C.delta(S);let R=n.subVectors(C.start,A.start),I=M.x*S.y-M.y*S.x;if(Cn(I))return!1;let F=(R.x*S.y-R.y*S.x)/I,N=-(M.x*R.y-M.y*R.x)/I;if(F<0||F>1||N<0||N>1)return!1;let V=A.start.z+M.z*F,G=C.start.z+S.z*N;return Cn(V-G)?(v&&(v.start.copy(A.start).addScaledVector(M,F),v.end.copy(A.start).addScaledVector(M,F)),!0):!1}else return x.isDegenerateIntoPoint?p(b,x,v):_(x,b,v,T);else{if(b.isDegenerateIntoPoint)return x.isDegenerateIntoPoint?x.a.distanceToSquared(b.a)<vp?(v&&(v.start.copy(b.a),v.end.copy(b.a)),!0):!1:x.isDegenerateIntoSegment?p(x,b,v):m(x,b,v);if(x.isDegenerateIntoPoint)return m(b,x,v);if(x.isDegenerateIntoSegment)return _(b,x,v,T)}}return function(x,v=null,T=!1){this.needsUpdate&&this.update(),x.isExtendedTriangle?x.needsUpdate&&x.update():(r.copy(x),r.update(),x=r);let A=y(this,x,v,T);if(A!==void 0)return A;let C=this.plane,M=x.plane,S=M.distanceToPoint(this.a),R=M.distanceToPoint(this.b),I=M.distanceToPoint(this.c);Cn(S)&&(S=0),Cn(R)&&(R=0),Cn(I)&&(I=0);let F=S*R,N=S*I;if(F>0&&N>0)return!1;let V=C.distanceToPoint(x.a),G=C.distanceToPoint(x.b),Q=C.distanceToPoint(x.c);Cn(V)&&(V=0),Cn(G)&&(G=0),Cn(Q)&&(Q=0);let W=V*G,z=V*Q;if(W>0&&z>0)return!1;i.copy(C.normal),s.copy(M.normal);let Y=i.cross(s),J=0,he=Math.abs(Y.x),ge=Math.abs(Y.y);ge>he&&(he=ge,J=1),Math.abs(Y.z)>he&&(J=2);let Le=c_[J],K=this.a[Le],O=this.b[Le],ee=this.c[Le],pe=x.a[Le],le=x.b[Le],Ne=x.c[Le];if(g(this,K,O,ee,F,N,S,R,I,u,o))return d(this,x,v,T);if(g(x,pe,le,Ne,W,z,V,G,Q,f,l))return d(this,x,v,T);if(u.y<u.x){let dt=u.y;u.y=u.x,u.x=dt,c.copy(o.start),o.start.copy(o.end),o.end.copy(c)}if(f.y<f.x){let dt=f.y;f.y=f.x,f.x=dt,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<f.x||f.y<u.x?!1:(v&&(f.x>u.x?v.start.copy(l.start):v.start.copy(o.start),f.y<u.y?v.end.copy(l.end):v.end.copy(o.end)),!0)}})();Ht.prototype.distanceToPoint=(function(){let r=new P;return function(t){return this.closestPointToPoint(t,r),t.distanceTo(r)}})();Ht.prototype.distanceToTriangle=(function(){let r=new P,e=new P,t=["a","b","c"],n=new sn,i=new sn;return function(a,o=null,l=null){let c=o||l?n:null;if(this.intersectsTriangle(a,c))return(o||l)&&(o&&c.getCenter(o),l&&c.getCenter(l)),0;let u=1/0;for(let f=0;f<3;f++){let d,h=t[f],g=a[h];this.closestPointToPoint(g,r),d=g.distanceToSquared(r),d<u&&(u=d,o&&o.copy(r),l&&l.copy(g));let _=this[h];a.closestPointToPoint(_,r),d=_.distanceToSquared(r),d<u&&(u=d,o&&o.copy(_),l&&l.copy(r))}for(let f=0;f<3;f++){let d=t[f],h=t[(f+1)%3];n.set(this[d],this[h]);for(let g=0;g<3;g++){let _=t[g],m=t[(g+1)%3];i.set(a[_],a[m]),xa(n,i,r,e);let p=r.distanceToSquared(e);p<u&&(u=p,o&&o.copy(r),l&&l.copy(e))}}return Math.sqrt(u)}})();var yt=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new P,this.max=new P,this.matrix=new Te,this.invMatrix=new Te,this.points=new Array(8).fill().map(()=>new P),this.satAxes=new Array(3).fill().map(()=>new P),this.satBounds=new Array(3).fill().map(()=>new hn),this.alignedSatBounds=new Array(3).fill().map(()=>new hn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};yt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,i=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let d=1*c|2*u|4*f,h=i[d];h.x=c?n.x:t.x,h.y=u?n.y:t.y,h.z=f?n.z:t.z,h.applyMatrix4(e)}let s=this.satBounds,a=this.satAxes,o=i[0];for(let c=0;c<3;c++){let u=a[c],f=s[c],d=1<<c,h=i[d];u.subVectors(o,h),f.setFromPoints(u,i)}let l=this.alignedSatBounds;l[0].setFromPointsField(i,"x"),l[1].setFromPointsField(i,"y"),l[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();yt.prototype.intersectsBox=(function(){let r=new hn;return function(t){this.needsUpdate&&this.update();let n=t.min,i=t.max,s=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(r.min=n.x,r.max=i.x,o[0].isSeparated(r)||(r.min=n.y,r.max=i.y,o[1].isSeparated(r))||(r.min=n.z,r.max=i.z,o[2].isSeparated(r)))return!1;for(let l=0;l<3;l++){let c=a[l],u=s[l];if(r.setFromBox(c,t),u.isSeparated(r))return!1}return!0}})();yt.prototype.intersectsTriangle=(function(){let r=new Ht,e=new Array(3),t=new hn,n=new hn,i=new P;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(r.copy(a),r.update(),a=r);let o=this.satBounds,l=this.satAxes;e[0]=a.a,e[1]=a.b,e[2]=a.c;for(let d=0;d<3;d++){let h=o[d],g=l[d];if(t.setFromPoints(g,e),h.isSeparated(t))return!1}let c=a.satBounds,u=a.satAxes,f=this.points;for(let d=0;d<3;d++){let h=c[d],g=u[d];if(t.setFromPoints(g,f),h.isSeparated(t))return!1}for(let d=0;d<3;d++){let h=l[d];for(let g=0;g<4;g++){let _=u[g];if(i.crossVectors(h,_),t.setFromPoints(i,e),n.setFromPoints(i,f),t.isSeparated(n))return!1}}return!0}})();yt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();yt.prototype.distanceToPoint=(function(){let r=new P;return function(t){return this.closestPointToPoint(t,r),t.distanceTo(r)}})();yt.prototype.distanceToBox=(function(){let r=["x","y","z"],e=new Array(12).fill().map(()=>new sn),t=new Array(12).fill().map(()=>new sn),n=new P,i=new P;return function(a,o=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(l||c)&&(a.getCenter(i),this.closestPointToPoint(i,n),a.closestPointToPoint(n,i),l&&l.copy(n),c&&c.copy(i)),0;let u=o*o,f=a.min,d=a.max,h=this.points,g=1/0;for(let m=0;m<8;m++){let p=h[m];i.copy(p).clamp(f,d);let y=p.distanceToSquared(i);if(y<g&&(g=y,l&&l.copy(p),c&&c.copy(i),y<u))return Math.sqrt(y)}let _=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let y=0;y<=1;y++){let b=(m+1)%3,x=(m+2)%3,v=p<<b|y<<x,T=1<<m|p<<b|y<<x,A=h[v],C=h[T];e[_].set(A,C);let S=r[m],R=r[b],I=r[x],F=t[_],N=F.start,V=F.end;N[S]=f[S],N[R]=p?f[R]:d[R],N[I]=y?f[I]:d[R],V[S]=d[S],V[R]=p?f[R]:d[R],V[I]=y?f[I]:d[R],_++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let y=0;y<=1;y++){i.x=m?d.x:f.x,i.y=p?d.y:f.y,i.z=y?d.z:f.z,this.closestPointToPoint(i,n);let b=i.distanceToSquared(n);if(b<g&&(g=b,l&&l.copy(n),c&&c.copy(i),b<u))return Math.sqrt(b)}for(let m=0;m<12;m++){let p=e[m];for(let y=0;y<12;y++){let b=t[y];xa(p,b,n,i);let x=n.distanceToSquared(i);if(x<g&&(g=x,l&&l.copy(n),c&&c.copy(i),x<u))return Math.sqrt(x)}}return Math.sqrt(g)}})();var Di=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var Wu=class extends Di{constructor(){super(()=>new Ht)}},an=new Wu;var qu=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},je=new qu;var Li,cs,ls=[],Pl=new Di(()=>new Je);function Sp(r,e,t,n,i,s){Li=Pl.getPrimitive(),cs=Pl.getPrimitive(),ls.push(Li,cs),je.setBuffer(r._roots[e]);let a=Xu(0,r.geometry,t,n,i,s);je.clearBuffer(),Pl.releasePrimitive(Li),Pl.releasePrimitive(cs),ls.pop(),ls.pop();let o=ls.length;return o>0&&(cs=ls[o-1],Li=ls[o-2]),a}function Xu(r,e,t,n,i=null,s=0,a=0){let{float32Array:o,uint16Array:l,uint32Array:c}=je,u=r*2;if(bt(u,l)){let d=Mt(r,c),h=Et(u,l);return at(r,o,Li),n(d,h,!1,a,s+r,Li)}else{let S=function(I){let{uint16Array:F,uint32Array:N}=je,V=I*2;for(;!bt(V,F);)I=Ot(I),V=I*2;return Mt(I,N)},R=function(I){let{uint16Array:F,uint32Array:N}=je,V=I*2;for(;!bt(V,F);)I=Bt(I,N),V=I*2;return Mt(I,N)+Et(V,F)},d=Ot(r),h=Bt(r,c),g=d,_=h,m,p,y,b;if(i&&(y=Li,b=cs,at(g,o,y),at(_,o,b),m=i(y),p=i(b),p<m)){g=h,_=d;let I=m;m=p,p=I,y=b}y||(y=Li,at(g,o,y));let x=bt(g*2,l),v=t(y,x,m,a+1,s+g),T;if(v===2){let I=S(g),N=R(g)-I;T=n(I,N,!0,a+1,s+g,y)}else T=v&&Xu(g,e,t,n,i,s,a+1);if(T)return!0;b=cs,at(_,o,b);let A=bt(_*2,l),C=t(b,A,p,a+1,s+_),M;if(C===2){let I=S(_),N=R(_)-I;M=n(I,N,!0,a+1,s+_,b)}else M=C&&Xu(_,e,t,n,i,s,a+1);return!!M}}var ba=new P,ju=new P;function Mp(r,e,t={},n=0,i=1/0){let s=n*n,a=i*i,o=1/0,l=null;if(r.shapecast({boundsTraverseOrder:u=>(ba.copy(e).clamp(u.min,u.max),ba.distanceToSquared(e)),intersectsBounds:(u,f,d)=>d<o&&d<a,intersectsTriangle:(u,f)=>{u.closestPointToPoint(e,ba);let d=e.distanceToSquared(ba);return d<o&&(ju.copy(ba),o=d,l=f),d<s}}),o===1/0)return null;let c=Math.sqrt(o);return t.point?t.point.copy(ju):t.point=ju.clone(),t.distance=c,t.faceIndex=l,t}var Il=parseInt("180")>=169,f_=parseInt("180")<=161,ur=new P,fr=new P,dr=new P,Dl=new xe,Ll=new xe,Fl=new xe,Tp=new P,wp=new P,Ap=new P,_a=new P;function d_(r,e,t,n,i,s,a,o){let l;if(s===Rt?l=r.intersectTriangle(n,t,e,!0,i):l=r.intersectTriangle(e,t,n,s!==Kt,i),l===null)return null;let c=r.origin.distanceTo(i);return c<a||c>o?null:{distance:c,point:i.clone()}}function h_(r,e,t,n,i,s,a,o,l,c,u){ur.fromBufferAttribute(e,s),fr.fromBufferAttribute(e,a),dr.fromBufferAttribute(e,o);let f=d_(r,ur,fr,dr,_a,l,c,u);if(f){if(n){Dl.fromBufferAttribute(n,s),Ll.fromBufferAttribute(n,a),Fl.fromBufferAttribute(n,o),f.uv=new xe;let h=Yt.getInterpolation(_a,ur,fr,dr,Dl,Ll,Fl,f.uv);Il||(f.uv=h)}if(i){Dl.fromBufferAttribute(i,s),Ll.fromBufferAttribute(i,a),Fl.fromBufferAttribute(i,o),f.uv1=new xe;let h=Yt.getInterpolation(_a,ur,fr,dr,Dl,Ll,Fl,f.uv1);Il||(f.uv1=h),f_&&(f.uv2=f.uv1)}if(t){Tp.fromBufferAttribute(t,s),wp.fromBufferAttribute(t,a),Ap.fromBufferAttribute(t,o),f.normal=new P;let h=Yt.getInterpolation(_a,ur,fr,dr,Tp,wp,Ap,f.normal);f.normal.dot(r.direction)>0&&f.normal.multiplyScalar(-1),Il||(f.normal=h)}let d={a:s,b:a,c:o,normal:new P,materialIndex:0};if(Yt.getNormal(ur,fr,dr,d.normal),f.face=d,f.faceIndex=s,Il){let h=new P;Yt.getBarycoord(_a,ur,fr,dr,h),f.barycoord=h}}return f}function us(r,e,t,n,i,s,a){let o=n*3,l=o+0,c=o+1,u=o+2,f=r.index;r.index&&(l=f.getX(l),c=f.getX(c),u=f.getX(u));let{position:d,normal:h,uv:g,uv1:_}=r.attributes,m=h_(t,d,h,g,_,l,c,u,e,s,a);return m?(m.faceIndex=n,i&&i.push(m),m):null}function ot(r,e,t,n){let i=r.a,s=r.b,a=r.c,o=e,l=e+1,c=e+2;t&&(o=t.getX(o),l=t.getX(l),c=t.getX(c)),i.x=n.getX(o),i.y=n.getY(o),i.z=n.getZ(o),s.x=n.getX(l),s.y=n.getY(l),s.z=n.getZ(l),a.x=n.getX(c),a.y=n.getY(c),a.z=n.getZ(c)}function Ep(r,e,t,n,i,s,a,o){let{geometry:l,_indirectBuffer:c}=r;for(let u=n,f=n+i;u<f;u++)us(l,e,t,u,s,a,o)}function Cp(r,e,t,n,i,s,a){let{geometry:o,_indirectBuffer:l}=r,c=1/0,u=null;for(let f=n,d=n+i;f<d;f++){let h;h=us(o,e,t,f,null,s,a),h&&h.distance<c&&(u=h,c=h.distance)}return u}function Rp(r,e,t,n,i,s,a){let{geometry:o}=t,{index:l}=o,c=o.attributes.position;for(let u=r,f=e+r;u<f;u++){let d;if(d=u,ot(a,d*3,l,c),a.needsUpdate=!0,n(a,d,i,s))return!0}return!1}function Pp(r,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=r.geometry,n=t.index?t.index.array:null,i=t.attributes.position,s,a,o,l,c=0,u=r._roots;for(let d=0,h=u.length;d<h;d++)s=u[d],a=new Uint32Array(s),o=new Uint16Array(s),l=new Float32Array(s),f(0,c),c+=s.byteLength;function f(d,h,g=!1){let _=d*2;if(o[_+15]===65535){let p=a[d+6],y=o[_+14],b=1/0,x=1/0,v=1/0,T=-1/0,A=-1/0,C=-1/0;for(let M=3*p,S=3*(p+y);M<S;M++){let R=n[M],I=i.getX(R),F=i.getY(R),N=i.getZ(R);I<b&&(b=I),I>T&&(T=I),F<x&&(x=F),F>A&&(A=F),N<v&&(v=N),N>C&&(C=N)}return l[d+0]!==b||l[d+1]!==x||l[d+2]!==v||l[d+3]!==T||l[d+4]!==A||l[d+5]!==C?(l[d+0]=b,l[d+1]=x,l[d+2]=v,l[d+3]=T,l[d+4]=A,l[d+5]=C,!0):!1}else{let p=d+8,y=a[d+6],b=p+h,x=y+h,v=g,T=!1,A=!1;e?v||(T=e.has(b),A=e.has(x),v=!T&&!A):(T=!0,A=!0);let C=v||T,M=v||A,S=!1;C&&(S=f(p,h,v));let R=!1;M&&(R=f(y,h,v));let I=S||R;if(I)for(let F=0;F<3;F++){let N=p+F,V=y+F,G=l[N],Q=l[N+3],W=l[V],z=l[V+3];l[d+F]=G<W?G:W,l[d+F+3]=Q>z?Q:z}return I}}}function Rn(r,e,t,n,i){let s,a,o,l,c,u,f=1/t.direction.x,d=1/t.direction.y,h=1/t.direction.z,g=t.origin.x,_=t.origin.y,m=t.origin.z,p=e[r],y=e[r+3],b=e[r+1],x=e[r+3+1],v=e[r+2],T=e[r+3+2];return f>=0?(s=(p-g)*f,a=(y-g)*f):(s=(y-g)*f,a=(p-g)*f),d>=0?(o=(b-_)*d,l=(x-_)*d):(o=(x-_)*d,l=(b-_)*d),s>l||o>a||((o>s||isNaN(s))&&(s=o),(l<a||isNaN(a))&&(a=l),h>=0?(c=(v-m)*h,u=(T-m)*h):(c=(T-m)*h,u=(v-m)*h),s>u||c>a)?!1:((c>s||s!==s)&&(s=c),(u<a||a!==a)&&(a=u),s<=i&&a>=n)}function Ip(r,e,t,n,i,s,a,o){let{geometry:l,_indirectBuffer:c}=r;for(let u=n,f=n+i;u<f;u++){let d=c?c[u]:u;us(l,e,t,d,s,a,o)}}function Dp(r,e,t,n,i,s,a){let{geometry:o,_indirectBuffer:l}=r,c=1/0,u=null;for(let f=n,d=n+i;f<d;f++){let h;h=us(o,e,t,l?l[f]:f,null,s,a),h&&h.distance<c&&(u=h,c=h.distance)}return u}function Lp(r,e,t,n,i,s,a){let{geometry:o}=t,{index:l}=o,c=o.attributes.position;for(let u=r,f=e+r;u<f;u++){let d;if(d=t.resolveTriangleIndex(u),ot(a,d*3,l,c),a.needsUpdate=!0,n(a,d,i,s))return!0}return!1}function Fp(r,e,t,n,i,s,a){je.setBuffer(r._roots[e]),Ku(0,r,t,n,i,s,a),je.clearBuffer()}function Ku(r,e,t,n,i,s,a){let{float32Array:o,uint16Array:l,uint32Array:c}=je,u=r*2;if(bt(u,l)){let d=Mt(r,c),h=Et(u,l);Ep(e,t,n,d,h,i,s,a)}else{let d=Ot(r);Rn(d,o,n,s,a)&&Ku(d,e,t,n,i,s,a);let h=Bt(r,c);Rn(h,o,n,s,a)&&Ku(h,e,t,n,i,s,a)}}var p_=["x","y","z"];function Up(r,e,t,n,i,s){je.setBuffer(r._roots[e]);let a=Zu(0,r,t,n,i,s);return je.clearBuffer(),a}function Zu(r,e,t,n,i,s){let{float32Array:a,uint16Array:o,uint32Array:l}=je,c=r*2;if(bt(c,o)){let f=Mt(r,l),d=Et(c,o);return Cp(e,t,n,f,d,i,s)}else{let f=Al(r,l),d=p_[f],g=n.direction[d]>=0,_,m;g?(_=Ot(r),m=Bt(r,l)):(_=Bt(r,l),m=Ot(r));let y=Rn(_,a,n,i,s)?Zu(_,e,t,n,i,s):null;if(y){let v=y.point[d];if(g?v<=a[m+f]:v>=a[m+f+3])return y}let x=Rn(m,a,n,i,s)?Zu(m,e,t,n,i,s):null;return y&&x?y.distance<=x.distance?y:x:y||x||null}}var Ul=new Je,fs=new Ht,ds=new Ht,ya=new Te,Np=new yt,Nl=new yt;function Op(r,e,t,n){je.setBuffer(r._roots[e]);let i=Ju(0,r,t,n);return je.clearBuffer(),i}function Ju(r,e,t,n,i=null){let{float32Array:s,uint16Array:a,uint32Array:o}=je,l=r*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Np.set(t.boundingBox.min,t.boundingBox.max,n),i=Np),bt(l,a)){let u=e.geometry,f=u.index,d=u.attributes.position,h=t.index,g=t.attributes.position,_=Mt(r,o),m=Et(l,a);if(ya.copy(n).invert(),t.boundsTree)return at(r,s,Nl),Nl.matrix.copy(ya),Nl.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>Nl.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let b=_*3,x=(m+_)*3;b<x;b+=3)if(ot(ds,b,f,d),ds.needsUpdate=!0,y.intersectsTriangle(ds))return!0;return!1}});{let p=dn(t);for(let y=_*3,b=(m+_)*3;y<b;y+=3){ot(fs,y,f,d),fs.a.applyMatrix4(ya),fs.b.applyMatrix4(ya),fs.c.applyMatrix4(ya),fs.needsUpdate=!0;for(let x=0,v=p*3;x<v;x+=3)if(ot(ds,x,h,g),ds.needsUpdate=!0,fs.intersectsTriangle(ds))return!0}}}else{let u=r+8,f=o[r+6];return at(u,s,Ul),!!(i.intersectsBox(Ul)&&Ju(u,e,t,n,i)||(at(f,s,Ul),i.intersectsBox(Ul)&&Ju(f,e,t,n,i)))}}var Ol=new Te,Qu=new yt,va=new yt,m_=new P,g_=new P,x_=new P,b_=new P;function Bp(r,e,t,n={},i={},s=0,a=1/0){e.boundingBox||e.computeBoundingBox(),Qu.set(e.boundingBox.min,e.boundingBox.max,t),Qu.needsUpdate=!0;let o=r.geometry,l=o.attributes.position,c=o.index,u=e.attributes.position,f=e.index,d=an.getPrimitive(),h=an.getPrimitive(),g=m_,_=g_,m=null,p=null;i&&(m=x_,p=b_);let y=1/0,b=null,x=null;return Ol.copy(t).invert(),va.matrix.copy(Ol),r.shapecast({boundsTraverseOrder:v=>Qu.distanceToBox(v),intersectsBounds:(v,T,A)=>A<y&&A<a?(T&&(va.min.copy(v.min),va.max.copy(v.max),va.needsUpdate=!0),!0):!1,intersectsRange:(v,T)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:C=>va.distanceToBox(C),intersectsBounds:(C,M,S)=>S<y&&S<a,intersectsRange:(C,M)=>{for(let S=C,R=C+M;S<R;S++){ot(h,3*S,f,u),h.a.applyMatrix4(t),h.b.applyMatrix4(t),h.c.applyMatrix4(t),h.needsUpdate=!0;for(let I=v,F=v+T;I<F;I++){ot(d,3*I,c,l),d.needsUpdate=!0;let N=d.distanceToTriangle(h,g,m);if(N<y&&(_.copy(g),p&&p.copy(m),y=N,b=I,x=S),N<s)return!0}}}});{let A=dn(e);for(let C=0,M=A;C<M;C++){ot(h,3*C,f,u),h.a.applyMatrix4(t),h.b.applyMatrix4(t),h.c.applyMatrix4(t),h.needsUpdate=!0;for(let S=v,R=v+T;S<R;S++){ot(d,3*S,c,l),d.needsUpdate=!0;let I=d.distanceToTriangle(h,g,m);if(I<y&&(_.copy(g),p&&p.copy(m),y=I,b=S,x=C),I<s)return!0}}}}}),an.releasePrimitive(d),an.releasePrimitive(h),y===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=y,n.faceIndex=b,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Ol),_.applyMatrix4(Ol),i.distance=_.sub(i.point).length(),i.faceIndex=x),n)}function kp(r,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=r.geometry,n=t.index?t.index.array:null,i=t.attributes.position,s,a,o,l,c=0,u=r._roots;for(let d=0,h=u.length;d<h;d++)s=u[d],a=new Uint32Array(s),o=new Uint16Array(s),l=new Float32Array(s),f(0,c),c+=s.byteLength;function f(d,h,g=!1){let _=d*2;if(o[_+15]===65535){let p=a[d+6],y=o[_+14],b=1/0,x=1/0,v=1/0,T=-1/0,A=-1/0,C=-1/0;for(let M=p,S=p+y;M<S;M++){let R=3*r.resolveTriangleIndex(M);for(let I=0;I<3;I++){let F=R+I;F=n?n[F]:F;let N=i.getX(F),V=i.getY(F),G=i.getZ(F);N<b&&(b=N),N>T&&(T=N),V<x&&(x=V),V>A&&(A=V),G<v&&(v=G),G>C&&(C=G)}}return l[d+0]!==b||l[d+1]!==x||l[d+2]!==v||l[d+3]!==T||l[d+4]!==A||l[d+5]!==C?(l[d+0]=b,l[d+1]=x,l[d+2]=v,l[d+3]=T,l[d+4]=A,l[d+5]=C,!0):!1}else{let p=d+8,y=a[d+6],b=p+h,x=y+h,v=g,T=!1,A=!1;e?v||(T=e.has(b),A=e.has(x),v=!T&&!A):(T=!0,A=!0);let C=v||T,M=v||A,S=!1;C&&(S=f(p,h,v));let R=!1;M&&(R=f(y,h,v));let I=S||R;if(I)for(let F=0;F<3;F++){let N=p+F,V=y+F,G=l[N],Q=l[N+3],W=l[V],z=l[V+3];l[d+F]=G<W?G:W,l[d+F+3]=Q>z?Q:z}return I}}}function zp(r,e,t,n,i,s,a){je.setBuffer(r._roots[e]),$u(0,r,t,n,i,s,a),je.clearBuffer()}function $u(r,e,t,n,i,s,a){let{float32Array:o,uint16Array:l,uint32Array:c}=je,u=r*2;if(bt(u,l)){let d=Mt(r,c),h=Et(u,l);Ip(e,t,n,d,h,i,s,a)}else{let d=Ot(r);Rn(d,o,n,s,a)&&$u(d,e,t,n,i,s,a);let h=Bt(r,c);Rn(h,o,n,s,a)&&$u(h,e,t,n,i,s,a)}}var __=["x","y","z"];function Hp(r,e,t,n,i,s){je.setBuffer(r._roots[e]);let a=ef(0,r,t,n,i,s);return je.clearBuffer(),a}function ef(r,e,t,n,i,s){let{float32Array:a,uint16Array:o,uint32Array:l}=je,c=r*2;if(bt(c,o)){let f=Mt(r,l),d=Et(c,o);return Dp(e,t,n,f,d,i,s)}else{let f=Al(r,l),d=__[f],g=n.direction[d]>=0,_,m;g?(_=Ot(r),m=Bt(r,l)):(_=Bt(r,l),m=Ot(r));let y=Rn(_,a,n,i,s)?ef(_,e,t,n,i,s):null;if(y){let v=y.point[d];if(g?v<=a[m+f]:v>=a[m+f+3])return y}let x=Rn(m,a,n,i,s)?ef(m,e,t,n,i,s):null;return y&&x?y.distance<=x.distance?y:x:y||x||null}}var Bl=new Je,hs=new Ht,ps=new Ht,Sa=new Te,Vp=new yt,kl=new yt;function Gp(r,e,t,n){je.setBuffer(r._roots[e]);let i=tf(0,r,t,n);return je.clearBuffer(),i}function tf(r,e,t,n,i=null){let{float32Array:s,uint16Array:a,uint32Array:o}=je,l=r*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Vp.set(t.boundingBox.min,t.boundingBox.max,n),i=Vp),bt(l,a)){let u=e.geometry,f=u.index,d=u.attributes.position,h=t.index,g=t.attributes.position,_=Mt(r,o),m=Et(l,a);if(Sa.copy(n).invert(),t.boundsTree)return at(r,s,kl),kl.matrix.copy(Sa),kl.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>kl.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let b=_,x=m+_;b<x;b++)if(ot(ps,3*e.resolveTriangleIndex(b),f,d),ps.needsUpdate=!0,y.intersectsTriangle(ps))return!0;return!1}});{let p=dn(t);for(let y=_,b=m+_;y<b;y++){let x=e.resolveTriangleIndex(y);ot(hs,3*x,f,d),hs.a.applyMatrix4(Sa),hs.b.applyMatrix4(Sa),hs.c.applyMatrix4(Sa),hs.needsUpdate=!0;for(let v=0,T=p*3;v<T;v+=3)if(ot(ps,v,h,g),ps.needsUpdate=!0,hs.intersectsTriangle(ps))return!0}}}else{let u=r+8,f=o[r+6];return at(u,s,Bl),!!(i.intersectsBox(Bl)&&tf(u,e,t,n,i)||(at(f,s,Bl),i.intersectsBox(Bl)&&tf(f,e,t,n,i)))}}var zl=new Te,nf=new yt,Ma=new yt,y_=new P,v_=new P,S_=new P,M_=new P;function Wp(r,e,t,n={},i={},s=0,a=1/0){e.boundingBox||e.computeBoundingBox(),nf.set(e.boundingBox.min,e.boundingBox.max,t),nf.needsUpdate=!0;let o=r.geometry,l=o.attributes.position,c=o.index,u=e.attributes.position,f=e.index,d=an.getPrimitive(),h=an.getPrimitive(),g=y_,_=v_,m=null,p=null;i&&(m=S_,p=M_);let y=1/0,b=null,x=null;return zl.copy(t).invert(),Ma.matrix.copy(zl),r.shapecast({boundsTraverseOrder:v=>nf.distanceToBox(v),intersectsBounds:(v,T,A)=>A<y&&A<a?(T&&(Ma.min.copy(v.min),Ma.max.copy(v.max),Ma.needsUpdate=!0),!0):!1,intersectsRange:(v,T)=>{if(e.boundsTree){let A=e.boundsTree;return A.shapecast({boundsTraverseOrder:C=>Ma.distanceToBox(C),intersectsBounds:(C,M,S)=>S<y&&S<a,intersectsRange:(C,M)=>{for(let S=C,R=C+M;S<R;S++){let I=A.resolveTriangleIndex(S);ot(h,3*I,f,u),h.a.applyMatrix4(t),h.b.applyMatrix4(t),h.c.applyMatrix4(t),h.needsUpdate=!0;for(let F=v,N=v+T;F<N;F++){let V=r.resolveTriangleIndex(F);ot(d,3*V,c,l),d.needsUpdate=!0;let G=d.distanceToTriangle(h,g,m);if(G<y&&(_.copy(g),p&&p.copy(m),y=G,b=F,x=S),G<s)return!0}}}})}else{let A=dn(e);for(let C=0,M=A;C<M;C++){ot(h,3*C,f,u),h.a.applyMatrix4(t),h.b.applyMatrix4(t),h.c.applyMatrix4(t),h.needsUpdate=!0;for(let S=v,R=v+T;S<R;S++){let I=r.resolveTriangleIndex(S);ot(d,3*I,c,l),d.needsUpdate=!0;let F=d.distanceToTriangle(h,g,m);if(F<y&&(_.copy(g),p&&p.copy(m),y=F,b=S,x=C),F<s)return!0}}}}}),an.releasePrimitive(d),an.releasePrimitive(h),y===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=y,n.faceIndex=b,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(zl),_.applyMatrix4(zl),i.distance=_.sub(i.point).length(),i.faceIndex=x),n)}function qp(){return typeof SharedArrayBuffer<"u"}var Ta=new je.constructor,Hl=new je.constructor,Fi=new Di(()=>new Je),ms=new Je,gs=new Je,rf=new Je,sf=new Je,af=!1;function Xp(r,e,t,n){if(af)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");af=!0;let i=r._roots,s=e._roots,a,o=0,l=0,c=new Te().copy(t).invert();for(let u=0,f=i.length;u<f;u++){Ta.setBuffer(i[u]),l=0;let d=Fi.getPrimitive();at(0,Ta.float32Array,d),d.applyMatrix4(c);for(let h=0,g=s.length;h<g&&(Hl.setBuffer(s[h]),a=kn(0,0,t,c,n,o,l,0,0,d),Hl.clearBuffer(),l+=s[h].length,!a);h++);if(Fi.releasePrimitive(d),Ta.clearBuffer(),o+=i[u].length,a)break}return af=!1,a}function kn(r,e,t,n,i,s=0,a=0,o=0,l=0,c=null,u=!1){let f,d;u?(f=Hl,d=Ta):(f=Ta,d=Hl);let h=f.float32Array,g=f.uint32Array,_=f.uint16Array,m=d.float32Array,p=d.uint32Array,y=d.uint16Array,b=r*2,x=e*2,v=bt(b,_),T=bt(x,y),A=!1;if(T&&v)u?A=i(Mt(e,p),Et(e*2,y),Mt(r,g),Et(r*2,_),l,a+e,o,s+r):A=i(Mt(r,g),Et(r*2,_),Mt(e,p),Et(e*2,y),o,s+r,l,a+e);else if(T){let C=Fi.getPrimitive();at(e,m,C),C.applyMatrix4(t);let M=Ot(r),S=Bt(r,g);at(M,h,ms),at(S,h,gs);let R=C.intersectsBox(ms),I=C.intersectsBox(gs);A=R&&kn(e,M,n,t,i,a,s,l,o+1,C,!u)||I&&kn(e,S,n,t,i,a,s,l,o+1,C,!u),Fi.releasePrimitive(C)}else{let C=Ot(e),M=Bt(e,p);at(C,m,rf),at(M,m,sf);let S=c.intersectsBox(rf),R=c.intersectsBox(sf);if(S&&R)A=kn(r,C,t,n,i,s,a,o,l+1,c,u)||kn(r,M,t,n,i,s,a,o,l+1,c,u);else if(S)if(v)A=kn(r,C,t,n,i,s,a,o,l+1,c,u);else{let I=Fi.getPrimitive();I.copy(rf).applyMatrix4(t);let F=Ot(r),N=Bt(r,g);at(F,h,ms),at(N,h,gs);let V=I.intersectsBox(ms),G=I.intersectsBox(gs);A=V&&kn(C,F,n,t,i,a,s,l,o+1,I,!u)||G&&kn(C,N,n,t,i,a,s,l,o+1,I,!u),Fi.releasePrimitive(I)}else if(R)if(v)A=kn(r,M,t,n,i,s,a,o,l+1,c,u);else{let I=Fi.getPrimitive();I.copy(sf).applyMatrix4(t);let F=Ot(r),N=Bt(r,g);at(F,h,ms),at(N,h,gs);let V=I.intersectsBox(ms),G=I.intersectsBox(gs);A=V&&kn(M,F,n,t,i,a,s,l,o+1,I,!u)||G&&kn(M,N,n,t,i,a,s,l,o+1,I,!u),Fi.releasePrimitive(I)}}return A}var Vl=new yt,Yp=new Je,T_={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},wa=class r{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,i=e._roots,s=e._indirectBuffer,a=n.getIndex(),o;return t.cloneBuffers?o={roots:i.map(l=>l.slice()),index:a?a.array.slice():null,indirectBuffer:s?s.slice():null}:o={roots:i,index:a?a.array:null,indirectBuffer:s},o}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:i,roots:s,indirectBuffer:a}=e,o=new r(t,{...n,[Ml]:!0});if(o._roots=s,o._indirectBuffer=a||null,n.setIndex){let l=t.getIndex();if(l===null){let c=new ct(e.index,1,!1);t.setIndex(c)}else l.array!==i&&(l.array.set(i),l.needsUpdate=!0)}return o}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...T_,[Ml]:!1},t),t.useSharedArrayBuffer&&!qp())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[Ml]||(_p(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new Je))),this.resolveTriangleIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n}refit(e=null){return(this.indirect?kp:Pp)(this,e)}traverse(e,t=0){let n=this._roots[t],i=new Uint32Array(n),s=new Uint16Array(n);a(0);function a(o,l=0){let c=o*2,u=s[c+15]===65535;if(u){let f=i[o+6],d=s[c+14];e(l,u,new Float32Array(n,o*4,6),f,d)}else{let f=o+32/4,d=i[o+6],h=i[o+7];e(l,u,new Float32Array(n,o*4,6),h)||(a(f,l+1),a(d,l+1))}}}raycast(e,t=jt,n=0,i=1/0){let s=this._roots,a=this.geometry,o=[],l=t.isMaterial,c=Array.isArray(t),u=a.groups,f=l?t.side:t,d=this.indirect?zp:Fp;for(let h=0,g=s.length;h<g;h++){let _=c?t[u[h].materialIndex].side:f,m=o.length;if(d(this,h,_,e,o,n,i),c){let p=u[h].materialIndex;for(let y=m,b=o.length;y<b;y++)o[y].face.materialIndex=p}}return o}raycastFirst(e,t=jt,n=0,i=1/0){let s=this._roots,a=this.geometry,o=t.isMaterial,l=Array.isArray(t),c=null,u=a.groups,f=o?t.side:t,d=this.indirect?Hp:Up;for(let h=0,g=s.length;h<g;h++){let _=l?t[u[h].materialIndex].side:f,m=d(this,h,_,e,n,i);m!=null&&(c==null||m.distance<c.distance)&&(c=m,l&&(m.face.materialIndex=u[h].materialIndex))}return c}intersectsGeometry(e,t){let n=!1,i=this._roots,s=this.indirect?Gp:Op;for(let a=0,o=i.length;a<o&&(n=s(this,a,e,t),!n);a++);return n}shapecast(e){let t=an.getPrimitive(),n=this.indirect?Lp:Rp,{boundsTraverseOrder:i,intersectsBounds:s,intersectsRange:a,intersectsTriangle:o}=e;if(a&&o){let f=a;a=(d,h,g,_,m)=>f(d,h,g,_,m)?!0:n(d,h,this,o,g,_,t)}else a||(o?a=(f,d,h,g)=>n(f,d,this,o,h,g,t):a=(f,d,h)=>h);let l=!1,c=0,u=this._roots;for(let f=0,d=u.length;f<d;f++){let h=u[f];if(l=Sp(this,f,s,a,i,c),l)break;c+=h.byteLength}return an.releasePrimitive(t),l}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:s}=n,a=an.getPrimitive(),o=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let _=this.resolveTriangleIndex(g);ot(a,_*3,o,l)}:g=>{ot(a,g*3,o,l)},u=an.getPrimitive(),f=e.geometry.index,d=e.geometry.attributes.position,h=e.indirect?g=>{let _=e.resolveTriangleIndex(g);ot(u,_*3,f,d)}:g=>{ot(u,g*3,f,d)};if(s){let g=(_,m,p,y,b,x,v,T)=>{for(let A=p,C=p+y;A<C;A++){h(A),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let M=_,S=_+m;M<S;M++)if(c(M),a.needsUpdate=!0,s(a,u,M,A,b,x,v,T))return!0}return!1};if(i){let _=i;i=function(m,p,y,b,x,v,T,A){return _(m,p,y,b,x,v,T,A)?!0:g(m,p,y,b,x,v,T,A)}}else i=g}return Xp(this,e,t,i)}intersectsBox(e,t){return Vl.set(e.min,e.max,t),Vl.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Vl.intersectsBox(n),intersectsTriangle:n=>Vl.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},s=0,a=1/0){return(this.indirect?Wp:Bp)(this,e,t,n,i,s,a)}closestPointToPoint(e,t={},n=0,i=1/0){return Mp(this,e,t,n,i)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{at(0,new Float32Array(n),Yp),e.union(Yp)}),e}};function of(r,e,t){return r===null?null:(r.point.applyMatrix4(e.matrixWorld),r.distance=r.point.distanceTo(t.ray.origin),r.object=e,r)}var Rw=parseInt("180")>=166,Gl=new wn,jp=new P,Kp=new Te,w_=ut.prototype.raycast,A_=Gs.prototype.raycast,Zp=new P,Vt=new ut,Wl=[];function Jp(r,e){this.isBatchedMesh?E_.call(this,r,e):C_.call(this,r,e)}function E_(r,e){if(this.boundsTrees){let t=this.boundsTrees,n=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,s=this.matrixWorld;Vt.material=this.material,Vt.geometry=this.geometry;let a=Vt.geometry.boundsTree,o=Vt.geometry.drawRange;Vt.geometry.boundingSphere===null&&(Vt.geometry.boundingSphere=new At);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let u=n[l].geometryIndex;if(Vt.geometry.boundsTree=t[u],this.getMatrixAt(l,Vt.matrixWorld).premultiply(s),!Vt.geometry.boundsTree){this.getBoundingBoxAt(u,Vt.geometry.boundingBox),this.getBoundingSphereAt(u,Vt.geometry.boundingSphere);let f=i[u];Vt.geometry.setDrawRange(f.start,f.count)}Vt.raycast(r,Wl);for(let f=0,d=Wl.length;f<d;f++){let h=Wl[f];h.object=this,h.batchId=l,e.push(h)}Wl.length=0}Vt.geometry.boundsTree=a,Vt.geometry.drawRange=o,Vt.material=null,Vt.geometry=null}else A_.call(this,r,e)}function C_(r,e){if(this.geometry.boundsTree){if(this.material===void 0)return;Kp.copy(this.matrixWorld).invert(),Gl.copy(r.ray).applyMatrix4(Kp),Zp.setFromMatrixScale(this.matrixWorld),jp.copy(Gl.direction).multiply(Zp);let t=jp.length(),n=r.near/t,i=r.far/t,s=this.geometry.boundsTree;if(r.firstHitOnly===!0){let a=of(s.raycastFirst(Gl,this.material,n,i),this,r);a&&e.push(a)}else{let a=s.raycast(Gl,this.material,n,i);for(let o=0,l=a.length;o<l;o++){let c=of(a[o],this,r);c&&e.push(c)}}}else w_.call(this,r,e)}var Qp=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var $p=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var Uw=`
	${Qp}
	${$p}
`;function em(r,e,t,n,i,s,a){let o=O=>document.getElementById(O),l=o("tips"),c=l.textContent,u=matchMedia("(pointer: coarse)").matches,f=[],d=[],h=[];e.updateMatrixWorld(!0),e.traverse(O=>{O.isMesh&&(O.geometry.boundsTree=new wa(O.geometry),O.raycast=Jp,f.push(O),/^DSK_(ARAZI|YOL|YESIL|SAHA|YAYA|TOPRAK)$/.test(O.material.name)?d.push(O):O.material.name.startsWith("AGAC_TAC")||h.push(O))});let g=new tr,_=new P,m=new P(0,-1,0);g.firstHitOnly=!0;function p(O,ee,pe,le){return g.set(ee,pe),g.far=le,g.intersectObjects(O,!1)[0]}let y=n._updateZoomParameters.bind(n);n._updateZoomParameters=(O,ee)=>{y(O,ee);let pe=p(f.filter(le=>!le.userData.ghost),t.position,n._dollyDirection,12e3);pe&&n.target.copy(t.position).addScaledVector(t.getWorldDirection(_),Math.max(n.minDistance,pe.distance))};let b=!1,x=!1,v,T=0,A=0,C,M,S,R=new Set,I=new Map,F={KeyW:"forward",ArrowUp:"forward",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyQ:"turnLeft",KeyE:"turnRight",ShiftLeft:"fast",ShiftRight:"fast"},N=1.65;function V(O){b?(t.fov=En.clamp(t.fov*O,22,95),t.updateProjectionMatrix(),s()):(n._updateZoomParameters(innerWidth/2,innerHeight/2),n._scale=O,n.update(),i(-1))}for(let[O,ee]of[["plus",.78],["minus",1/.78]])o(O).onclick=()=>V(ee);r.addEventListener("wheel",O=>{b&&(O.preventDefault(),V(Math.exp(En.clamp(O.deltaY*.001,-.3,.3))))},{passive:!1});function G(){t.rotation.set(A,T,0,"YXZ"),n.target.copy(t.position).addScaledVector(t.getWorldDirection(_),5),s()}function Q(){R.clear(),I.clear(),C=null,cancelAnimationFrame(M),M=0;for(let O of document.querySelectorAll("#pad button"))O.classList.remove("held")}function W(){Q(),document.body.classList.toggle("walking",b),document.body.classList.toggle("picking",x),o("walk").setAttribute("aria-pressed",b||x),o("walk").textContent=b?"Exit walk":x?"Cancel":"Walk",n.enabled=!b,t.fov=b?72:39,t.updateProjectionMatrix(),r.style.cursor=x?"crosshair":"",l.textContent=x?"Tap a road, path or open ground":b?u?"Drag to look \xB7 Hold arrows to move":"WASD or arrows to move \xB7 Drag to look \xB7 Shift for speed":c,s()}function z(O=!1){!b&&!x||(b=x=!1,W(),O&&v&&(t.position.copy(v.eye),n.target.copy(v.target),n.update()))}function Y(O){x||(v={eye:t.position.clone(),target:n.target.clone()});let ee=O||p(d,new P(0,400,0),m,800)?.point;ee&&(T=O?Math.atan2(t.position.x-n.target.x,t.position.z-n.target.z):-Math.PI*.75,A=.12,b=!0,x=!1,W(),i(-1),t.position.copy(ee),t.position.y+=N,G())}o("walk").onclick=()=>{o("add").getAttribute("aria-pressed")==="true"&&o("add").click(),b||x?z(!0):Y()},o("spot").onclick=()=>{z(),a(2),x=!0,W()};let J=new P,he=new P;function ge(O,ee){let pe=Math.hypot(O,ee);if(pe<1e-7)return!1;J.set(O/pe,0,ee/pe);let le=t.position;for(let dt of[.42,1.55])if(he.set(le.x,le.y-N+dt,le.z),p(h,he,J,pe+.28))return!1;he.set(le.x+O,le.y-N+.45,le.z+ee);let Ne=p(d,he,m,1.1);return!Ne||Math.abs(Ne.face.normal.y)<.6?!1:(le.set(he.x,Ne.point.y+N,he.z),!0)}function Be(O){return Array.from(R).some(ee=>F[ee]===O)||Array.from(I.values()).includes(O)}function Le(O){if(M=0,!b||o("dialog").open||document.hidden){Q();return}let ee=Math.min(.08,Math.max(0,(O-S)/1e3));S=O;let pe=Be("turnLeft")-Be("turnRight");T+=pe*ee*1.65;let le=Be("forward")-Be("back"),Ne=Be("right")-Be("left"),dt=ee*(Be("fast")?6:2.1)/Math.max(1,Math.hypot(le,Ne)),L=(Ne*Math.cos(T)-le*Math.sin(T))*dt,tt=(-Ne*Math.sin(T)-le*Math.cos(T))*dt;(le||Ne)&&!ge(L,tt)&&Math.abs(L)>1e-5&&Math.abs(tt)>1e-5&&(ge(L,0)||ge(0,tt)),(le||Ne||pe)&&G(),(R.size||I.size)&&(M=requestAnimationFrame(Le))}function K(){M||(S=performance.now()-16,Le(performance.now()))}window.addEventListener("keydown",O=>{if(!(o("dialog").open||O.altKey||O.ctrlKey||O.metaKey)){if(O.key==="Escape"&&o("add").getAttribute("aria-pressed")!=="true"){z(!0);return}if(!(!F[O.code]||x)){if(!b){if(!["forward","back","left","right"].includes(F[O.code])||o("add").getAttribute("aria-pressed")==="true")return;Y()}O.preventDefault(),R.add(O.code),K()}}}),window.addEventListener("keyup",O=>R.delete(O.code)),window.addEventListener("blur",Q),document.addEventListener("visibilitychange",Q);for(let O of document.querySelectorAll("#pad button"))O.onpointerdown=ee=>{ee.preventDefault(),O.setPointerCapture(ee.pointerId),I.set(ee.pointerId,O.dataset.move),O.classList.add("held"),K()},O.onlostpointercapture=O.onpointercancel=O.onpointerup=ee=>{I.delete(ee.pointerId),O.classList.remove("held")},O.oncontextmenu=ee=>ee.preventDefault();return r.addEventListener("pointerdown",O=>{!(b||x)||O.button!==0||!O.isPrimary||(C={id:O.pointerId,x:O.clientX,y:O.clientY},b&&r.setPointerCapture(O.pointerId))}),r.addEventListener("pointermove",O=>{if(C?.id!==O.pointerId)return;let ee=O.clientX-C.x,pe=O.clientY-C.y;if(x){Math.hypot(ee,pe)>5&&(C=null);return}b&&(T-=ee*.004,A=En.clamp(A-pe*.004,-1.49,1.49),C.x=O.clientX,C.y=O.clientY,G())}),r.addEventListener("pointercancel",()=>C=null),r.addEventListener("pointerup",O=>{if(C?.id!==O.pointerId||(C=null,!x))return;t.updateMatrixWorld(),g.setFromCamera({x:O.clientX/innerWidth*2-1,y:1-O.clientY/innerHeight*2},t),g.far=17e3;let ee=g.intersectObjects(f,!1).find(pe=>!pe.object.userData.ghost);ee&&d.includes(ee.object)&&Math.abs(ee.face.normal.y)>.6?Y(ee.point):l.textContent="Choose open ground away from buildings"}),{exit:z,tip:()=>b?u?"Drag to look \xB7 Hold arrows to move":"WASD or arrows to move \xB7 Drag to look \xB7 Shift for speed":c}}var tm={type:"change"},cf={type:"start"},im={type:"end"},ql=new wn,nm=new Xt,P_=Math.cos(70*En.DEG2RAD),Dt=new P,pn=2*Math.PI,it={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lf=1e-6,Xl=class extends sa{constructor(e,t=null){super(e,t),this.state=it.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ri.ROTATE,MIDDLE:Ri.DOLLY,RIGHT:Ri.PAN},this.touches={ONE:Pi.ROTATE,TWO:Pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new tn,this._lastTargetPosition=new P,this._quat=new tn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xr,this._sphericalDelta=new Xr,this._scale=1,this._panOffset=new P,this._rotateStart=new xe,this._rotateEnd=new xe,this._rotateDelta=new xe,this._panStart=new xe,this._panEnd=new xe,this._panDelta=new xe,this._dollyStart=new xe,this._dollyEnd=new xe,this._dollyDelta=new xe,this._dollyDirection=new P,this._mouse=new xe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=D_.bind(this),this._onPointerDown=I_.bind(this),this._onPointerUp=L_.bind(this),this._onContextMenu=z_.bind(this),this._onMouseWheel=N_.bind(this),this._onKeyDown=O_.bind(this),this._onTouchStart=B_.bind(this),this._onTouchMove=k_.bind(this),this._onMouseDown=F_.bind(this),this._onMouseMove=U_.bind(this),this._interceptControlDown=H_.bind(this),this._interceptControlUp=V_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tm),this.update(),this.state=it.NONE}update(e=null){let t=this.object.position;Dt.copy(t).sub(this.target),Dt.applyQuaternion(this._quat),this._spherical.setFromVector3(Dt),this.autoRotate&&this.state===it.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=pn:n>Math.PI&&(n-=pn),i<-Math.PI?i+=pn:i>Math.PI&&(i-=pn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Dt.setFromSpherical(this._spherical),Dt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Dt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Dt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Dt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ql.origin.copy(this.object.position),ql.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ql.direction))<P_?this.object.lookAt(this.target):(nm.setFromNormalAndCoplanarPoint(this.object.up,this.target),ql.intersectPlane(nm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>lf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lf||this._lastTargetPosition.distanceToSquared(this.target)>lf?(this.dispatchEvent(tm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?pn/60*this.autoRotateSpeed*e:pn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Dt.setFromMatrixColumn(t,0),Dt.multiplyScalar(-e),this._panOffset.add(Dt)}_panUp(e,t){this.screenSpacePanning===!0?Dt.setFromMatrixColumn(t,1):(Dt.setFromMatrixColumn(t,0),Dt.crossVectors(this.object.up,Dt)),Dt.multiplyScalar(e),this._panOffset.add(Dt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Dt.copy(i).sub(this.target);let s=Dt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new xe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function I_(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function D_(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function L_(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(im),this.state=it.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function F_(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=it.DOLLY;break;case Ri.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=it.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=it.ROTATE}break;case Ri.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=it.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=it.PAN}break;default:this.state=it.NONE}this.state!==it.NONE&&this.dispatchEvent(cf)}function U_(r){switch(this.state){case it.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case it.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case it.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function N_(r){this.enabled===!1||this.enableZoom===!1||this.state!==it.NONE||(r.preventDefault(),this.dispatchEvent(cf),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(im))}function O_(r){this.enabled!==!1&&this._handleKeyDown(r)}function B_(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Pi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=it.TOUCH_ROTATE;break;case Pi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=it.TOUCH_PAN;break;default:this.state=it.NONE}break;case 2:switch(this.touches.TWO){case Pi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=it.TOUCH_DOLLY_PAN;break;case Pi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=it.TOUCH_DOLLY_ROTATE;break;default:this.state=it.NONE}break;default:this.state=it.NONE}this.state!==it.NONE&&this.dispatchEvent(cf)}function k_(r){switch(this._trackPointer(r),this.state){case it.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case it.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case it.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case it.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=it.NONE}}function z_(r){this.enabled!==!1&&r.preventDefault()}function H_(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function V_(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function uf(r,e){if(e===$c)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===$r||e===da){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===$r)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Yl=class extends Zn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new If(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=di.extractUrlBase(e);a=di.resolveURL(c,this.path)}else a=di.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new qr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===lm){try{a[Xe.KHR_BINARY_GLTF]=new Df(e)}catch(f){i&&i(f);return}s=JSON.parse(a[Xe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let f=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(f){case Xe.KHR_MATERIALS_UNLIT:a[f]=new mf;break;case Xe.KHR_DRACO_MESH_COMPRESSION:a[f]=new Lf(s,this.dracoLoader);break;case Xe.KHR_TEXTURE_TRANSFORM:a[f]=new Ff;break;case Xe.KHR_MESH_QUANTIZATION:a[f]=new Uf;break;default:d.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function G_(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},pf=class{constructor(e){this.parser=e,this.name=Xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new ve(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],zt);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new er(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ia(u),c.distance=f;break;case"spot":c=new na(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),$n(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},mf=class{constructor(){this.name=Xe.KHR_MATERIALS_UNLIT}getMaterialType(){return yn}extendParams(e,t,n){let i=[];e.color=new ve(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],zt),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,St))}return Promise.all(i)}},gf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},xf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(o,o)}return Promise.all(s)}},bf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},_f=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},yf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],zt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,St)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},vf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Sf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ve().setRGB(o[0],o[1],o[2],zt),Promise.all(s)}},Mf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Tf=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ve().setRGB(o[0],o[1],o[2],zt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,St)),Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=Xe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Af=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Ef=class{constructor(e){this.parser=e,this.name=Xe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Cf=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Rf=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Pf=class{constructor(e){this.name=Xe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,f=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,d,i.mode,i.filter).then(function(h){return h.buffer}):a.ready.then(function(){let h=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(h),u,f,d,i.mode,i.filter),h})})}else return null}},If=class{constructor(e){this.name=Xe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Pn.TRIANGLES&&c.mode!==Pn.TRIANGLE_STRIP&&c.mode!==Pn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],d=c[0].count,h=[];for(let g of f){let _=new Te,m=new P,p=new tn,y=new P(1,1,1),b=new Vs(g.geometry,g.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),b.setMatrixAt(x,_.compose(m,p,y));for(let x in l)if(x==="_COLOR_0"){let v=l[x];b.instanceColor=new Ei(v.array,v.itemSize,v.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);mt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),h.push(b)}return u.isGroup?(u.clear(),u.add(...h),u):h[0]}))}},lm="glTF",Aa=12,rm={JSON:1313821514,BIN:5130562},Df=class{constructor(e){this.name=Xe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Aa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==lm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Aa,s=new DataView(e,Aa),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===rm.JSON){let c=new Uint8Array(e,Aa+a,o);this.content=n.decode(c)}else if(l===rm.BIN){let c=Aa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Lf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let f=Of[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=Of[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],h=xs[d.componentType];c[f]=h.name,l[f]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(f,d){i.decodeDracoFile(u,function(h){for(let g in h.attributes){let _=h.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}f(h)},o,c,zt,d)})})}},Ff=class{constructor(){this.name=Xe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Uf=class{constructor(){this.name=Xe.KHR_MESH_QUANTIZATION}},jl=class extends li{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,f=(n-t)/u,d=f*f,h=d*f,g=e*c,_=g-c,m=-2*h+3*d,p=h-d,y=1-m,b=p-d+f;for(let x=0;x!==o;x++){let v=a[_+x+o],T=a[_+x+l]*u,A=a[g+x+o],C=a[g+x]*u;s[x]=y*v+b*T+m*A+p*C}return s}},W_=new tn,Nf=class extends jl{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return W_.fromArray(s).normalize().toArray(s),s}},Pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sm={9728:kt,9729:$t,9984:Uo,9985:Yr,9986:rr,9987:On},am={33071:Gn,33648:Dr,10497:Ai},ff={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Of={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},q_={CUBICSPLINE:void 0,LINEAR:ji,STEP:Yi},df={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function X_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Qi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jt})),r.DefaultMaterial}function hr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $n(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Y_(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):r.attributes.position;a.push(d)}if(i){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],d=c[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=f),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function j_(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function K_(r){let e,t=r.extensions&&r.extensions[Xe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hf(t.attributes):e=r.indices+":"+hf(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+hf(r.targets[n]);return e}function hf(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Bf(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Z_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var J_=new Te,kf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new G_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new $s(this.options.manager):this.textureLoader=new ra(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return hr(s,o,i),$n(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())s(u,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Xe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(di.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=ff[i.type],o=xs[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new ct(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=ff[i.type],c=xs[i.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,d=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(h&&h!==f){let p=Math.floor(d/h),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=t.cache.get(y);b||(_=new c(o,p*h,i.count*h/u),b=new zr(_,h/u),t.cache.add(y,b)),m=new Hr(b,l,d%h/u,g)}else o===null?_=new c(i.count*l):_=new c(o,d,i.count*l),m=new ct(_,l,g);if(i.sparse!==void 0){let p=ff.SCALAR,y=xs[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,v=new y(a[1],b,i.sparse.count*p),T=new c(a[2],x,i.sparse.count*l);o!==null&&(m=new ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,C=v.length;A<C;A++){let M=v[A];if(m.setX(M,T[A*l]),l>=2&&m.setY(M,T[A*l+1]),l>=3&&m.setZ(M,T[A*l+2]),l>=4&&m.setW(M,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return u.magFilter=sm[d.magFilter]||$t,u.minFilter=sm[d.minFilter]||On,u.wrapS=am[d.wrapS]||Ai,u.wrapT=am[d.wrapT]||Ai,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==kt&&u.minFilter!==$t,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(f){return new Promise(function(d,h){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Ut(_);m.needsUpdate=!0,d(m)}),t.load(di.resolveURL(f,s.path),g,void 0,h)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),$n(f,a),f.userData.mimeType=a.mimeType||Z_(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Xe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Xe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Xe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Wr,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Gr,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Qi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[Xe.KHR_MATERIALS_UNLIT]){let f=i[Xe.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,s,t))}else{let f=s.pbrMetallicRoughness||{};if(o.color=new ve(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],zt),o.opacity=d[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,St)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Kt);let u=s.alphaMode||df.OPAQUE;if(u===df.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===df.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==yn&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new xe(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;o.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&a!==yn&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==yn){let f=s.emissiveFactor;o.emissive=new ve().setRGB(f[0],f[1],f[2],zt)}return s.emissiveTexture!==void 0&&a!==yn&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,St)),Promise.all(c).then(function(){let f=new a(o);return s.name&&(f.name=s.name),$n(f,s),t.associations.set(f,{materials:e}),s.extensions&&hr(i,f,s),f})}createUniqueName(e){let t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return om(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=K_(c),f=i[u];if(f)a.push(f.promise);else{let d;c.extensions&&c.extensions[Xe.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=om(new Nt,c,t),i[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?X_(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let h=0,g=u.length;h<g;h++){let _=u[h],m=a[h],p,y=c[h];if(m.mode===Pn.TRIANGLES||m.mode===Pn.TRIANGLE_STRIP||m.mode===Pn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new zs(_,y):new ut(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Pn.TRIANGLE_STRIP?p.geometry=uf(p.geometry,da):m.mode===Pn.TRIANGLE_FAN&&(p.geometry=uf(p.geometry,$r));else if(m.mode===Pn.LINES)p=new Ws(_,y);else if(m.mode===Pn.LINE_STRIP)p=new Zi(_,y);else if(m.mode===Pn.LINE_LOOP)p=new qs(_,y);else if(m.mode===Pn.POINTS)p=new Xs(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&j_(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),$n(p,s),m.extensions&&hr(i,p,m),t.assignFinalMaterial(p),f.push(p)}for(let h=0,g=f.length;h<g;h++)t.associations.set(f[h],{meshes:e,primitives:h});if(f.length===1)return s.extensions&&hr(i,f[0],s),f[0];let d=new Un;s.extensions&&hr(i,d,s),t.associations.set(d,{meshes:e});for(let h=0,g=f.length;h<g;h++)d.add(f[h]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new wt(En.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new fi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$n(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let f=a[c];if(f){o.push(f);let d=new Te;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hs(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let f=0,d=i.channels.length;f<d;f++){let h=i.channels[f],g=i.samplers[h.sampler],_=h.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let d=f[0],h=f[1],g=f[2],_=f[3],m=f[4],p=[];for(let b=0,x=d.length;b<x;b++){let v=d[b],T=h[b],A=g[b],C=_[b],M=m[b];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let S=n._createAnimationTracks(v,T,A,C,M);if(S)for(let R=0;R<S.length;R++)p.push(S[R])}let y=new Qs(s,void 0,p);return $n(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let u=c[0],f=c[1],d=c[2];d!==null&&u.traverse(function(h){h.isSkinnedMesh&&h.bind(d,J_)});for(let h=0,g=f.length;h<g;h++)u.add(f[h]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new Vr:c.length>1?u=new Un:c.length===1?u=c[0]:u=new mt,u!==c[0])for(let f=0,d=c.length;f<d;f++)u.add(c[f]);if(s.name&&(u.userData.name=s.name,u.name=a),$n(u,s),s.extensions&&hr(n,u,s),s.matrix!==void 0){let f=new Te;f.fromArray(s.matrix),u.applyMatrix4(f)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Un;n.name&&(s.name=i.createUniqueName(n.name)),$n(s,n),n.extensions&&hr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,f=l.length;u<f;u++)s.add(l[u]);let c=u=>{let f=new Map;for(let[d,h]of i.associations)(d instanceof nn||d instanceof Ut)&&f.set(d,h);return u.traverse(d=>{let h=i.associations.get(d);h!=null&&f.set(d,h)}),f};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];Ui[s.path]===Ui.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Ui[s.path]){case Ui.weights:c=Yn;break;case Ui.rotation:c=jn;break;case Ui.translation:case Ui.scale:c=Kn;break;default:n.itemSize===1?c=Yn:c=Kn;break}let u=i.interpolation!==void 0?q_[i.interpolation]:ji,f=this._getArrayFromAccessor(n);for(let d=0,h=l.length;d<h;d++){let g=new c(l[d]+"."+Ui[s.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Bf(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof jn?Nf:jl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Q_(r,e,t){let n=e.attributes,i=new Je;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let u=Bf(xs[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new P,l=new P;for(let c=0,u=s.length;c<u;c++){let f=s[c];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],h=d.min,g=d.max;if(h!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(h[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(h[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(h[2]),Math.abs(g[2]))),d.normalized){let _=Bf(xs[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new At;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function om(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=Of[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return qe.workingColorSpace!==zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),$n(r,e),Q_(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Y_(r,e.targets,t):r})}var cm=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(i,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),b=0;b<p.length;++b){var x=p.charCodeAt(b);y[b]=x>96?x-97:x>64?x-39:x+4}for(var v=0,b=0;b<p.length;++b)y[v++]=y[b]<60?n[y[b]]:(y[b]-60)*64+y[++b];return y.buffer.slice(0,v)}function l(p,y,b,x,v,T,A){var C=p.exports.sbrk,M=x+3&-4,S=C(M*v),R=C(T.length),I=new Uint8Array(p.exports.memory.buffer);I.set(T,R);var F=y(S,x,v,R,T.length);if(F==0&&A&&A(S,M,v),b.set(I.subarray(S,S+x*v)),C(S-C(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],d=0;function h(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(b){var x=b.data;y.pending-=x.count,y.requests[x.id][x.action](x.value),delete y.requests[x.id]},y}function g(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),b=new Blob([y],{type:"text/javascript"}),x=URL.createObjectURL(b),v=f.length;v<p;++v)f[v]=h(x);for(var v=p;v<f.length;++v)f[v].object.postMessage({});f.length=p,URL.revokeObjectURL(x)}function _(p,y,b,x,v){for(var T=f[0],A=1;A<f.length;++A)f[A].pending<T.pending&&(T=f[A]);return new Promise(function(C,M){var S=new Uint8Array(b),R=++d;T.pending+=p,T.requests[R]={resolve:C,reject:M},T.object.postMessage({id:R,count:p,size:y,source:S,mode:x,filter:v},[S.buffer])})}function m(p){var y=p.data;if(!y.id)return self.close();self.ready.then(function(b){try{var x=new Uint8Array(y.count*y.size);l(b,b.exports[y.mode],x,y.count,y.size,y.source,b.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(v){self.postMessage({id:y.id,count:y.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,y,b,x,v){l(s,s.exports.meshopt_decodeVertexBuffer,p,y,b,x,s.exports[c[v]])},decodeIndexBuffer:function(p,y,b,x){l(s,s.exports.meshopt_decodeIndexBuffer,p,y,b,x)},decodeIndexSequence:function(p,y,b,x){l(s,s.exports.meshopt_decodeIndexSequence,p,y,b,x)},decodeGltfBuffer:function(p,y,b,x,v,T){l(s,s.exports[u[v]],p,y,b,x,s.exports[c[T]])},decodeGltfBufferAsync:function(p,y,b,x,v){return f.length>0?_(p,y,b,u[x],c[v]):a.then(function(){var T=new Uint8Array(p*y);return l(s,s.exports[u[x]],T,p,y,b,s.exports[c[v]]),T})}}})();var bs=r=>document.getElementById(r);async function $_(){let r=new yl({antialias:!0,logarithmicDepthBuffer:!0}),e=new ks,t=new wt(39,1,.012,25e3);document.body.append(r.domElement);let n=new Xl(t,r.domElement);n.maxPolarAngle=Math.PI-.04,n.minDistance=.045,n.maxDistance=12e3,n.zoomToCursor=!0,e.background=new ve(14871535);let i=new er(16774365,1.91);i.position.set(-900,1300,550),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-940,right:940,top:940,bottom:-940,near:10,far:3600}),i.shadow.mapSize.setScalar(innerWidth<700?2048:4096),i.shadow.normalBias=.65,i.shadow.bias=-12e-5,r.shadowMap.enabled=!0,r.shadowMap.type=To,r.shadowMap.autoUpdate=!1;let s=new ea;e.add(i,s);let a=(await new Yl().setMeshoptDecoder(cm).loadAsync("model.glb")).scene;a.position.set(-110,-150,1127),a.traverse(p=>{if(p.isMesh){p.castShadow=p.receiveShadow=!0;let y=p.material;p.material=new Zs({color:y.color.clone().convertSRGBToLinear(),side:Kt}),p.material.name=y.name}}),e.add(a),r.shadowMap.needsUpdate=!0;let o=!1;function l(){o||(o=!0,requestAnimationFrame(()=>{o=!1,c(),u(),m()}))}let c=sp(e,a,i,s,r,t,l);wp1(e,l,np(a,l));let u=ep(r,e,t,a,i,l),f,d=[...document.querySelectorAll("nav button")];function h(p){d.forEach((y,b)=>y.setAttribute("aria-pressed",p===b))}function g(p){f?.exit(),n.target.set(0,[27,75,-24,-65][p],0),t.position.fromArray([[-580,510,1100],[-850,190,710],[0,1480,1],[1340,2820,2250]][p]).multiplyScalar(Math.max(1,Math.min(3.8,[1.19,1.53,1.05,1.2][p]/t.aspect))).add(n.target),n.update(),h(p),l()}d.forEach((p,y)=>p.onclick=()=>g(y)),n.addEventListener("start",()=>h(-1)),n.addEventListener("change",l);function _(){r.setPixelRatio(Math.min(devicePixelRatio,1.75)),r.setSize(innerWidth,innerHeight),t.aspect=innerWidth/innerHeight,t.updateProjectionMatrix(),l()}window.onresize=_,_(),g(0),bs("reset").onclick=()=>g(0),bs("full").hidden=!document.fullscreenEnabled,bs("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),matchMedia("(pointer: coarse)").matches&&(bs("tips").textContent="Drag to orbit \xB7 Two fingers to pan or pinch"),f=em(r.domElement,a,t,n,h,l,g);let m=ap(r.domElement,a,t,n,h,f);requestAnimationFrame(()=>bs("loading").remove())}$_().catch(r=>{console.error(r),bs("loading").textContent="Unable to load. Check WebGL and reload."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/createElement.js:
lucide/dist/esm/defaultAttributes.js:
lucide/dist/esm/icons/box.js:
lucide/dist/esm/icons/building-2.js:
lucide/dist/esm/icons/eye.js:
lucide/dist/esm/icons/footprints.js:
lucide/dist/esm/icons/land-plot.js:
lucide/dist/esm/icons/locate-fixed.js:
lucide/dist/esm/icons/map-pin-plus.js:
lucide/dist/esm/icons/map.js:
lucide/dist/esm/icons/maximize.js:
lucide/dist/esm/icons/minus.js:
lucide/dist/esm/icons/notebook-text.js:
lucide/dist/esm/icons/plus.js:
lucide/dist/esm/icons/rotate-ccw.js:
lucide/dist/esm/lucide.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
