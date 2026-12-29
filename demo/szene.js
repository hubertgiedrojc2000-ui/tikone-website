var Yf=0,qc=1,Zf=2;var au=1,Kf=2,li=3,fi=0,Xt=1,st=2,Ri=0,Mr=1,yn=2,$c=3,Yc=4,Nn=5,ci=100,Jf=101,jf=102,Qf=103,ed=104,td=200,kn=201,nd=202,id=203,Xo=204,_n=205,rd=206,sd=207,ad=208,od=209,ld=210,cd=211,hd=212,ud=213,fd=214,qo=0,$o=1,Yo=2,Ar=3,Zo=4,Ko=5,Jo=6,jo=7,ou=0,dd=1,pd=2,Wn=0,md=1,gd=2,vd=3,lc=4,xd=5,yd=6,_d=7,Zc="attached",bd="detached",lu=300,Er=301,Rr=302,Qo=303,el=304,Fa=306,en=1e3,Zi=1001,ps=1002,xn=1003,Md=1004;var Os=1005;var _t=1006,fo=1007;var Pt=1008;var bn=1009,cu=1010,hu=1011,ms=1012,cc=1013,di=1014,Qt=1015,pi=1016,hc=1017,uc=1018,Cr=1020,uu=35902,fu=1021,du=1022,Ot=1023,pu=1024,mu=1025,wr=1026,Ir=1027,fc=1028,dc=1029,gu=1030,pc=1031;var mc=1033,ua=33776,fa=33777,da=33778,pa=33779,tl=35840,nl=35841,il=35842,rl=35843,sl=36196,al=37492,ol=37496,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,vl=37817,xl=37818,yl=37819,_l=37820,bl=37821,ma=36492,Ml=36494,wl=36495,vu=36283,Sl=36284,Tl=36285,Al=36286;var ga=2300,El=2301,po=2302,Kc=2400,Jc=2401,jc=2402;var wd=3200,Sd=3201;var xu=0,Td=1,vn="",Ct="srgb",Nr="srgb-linear",Ua="linear",ct="srgb";var ar=7680;var Qc=519,Ad=512,Ed=513,Rd=514,yu=515,Cd=516,Id=517,Pd=518,zd=519,Rl=35044,Tt=35048;var eh="300 es",hi=2e3,va=2001,Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],th=1234567,us=Math.PI/180,gs=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function jt(i,e,t){return Math.max(e,Math.min(t,i))}function gc(i,e){return(i%e+e)%e}function Ld(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Dd(i,e,t){return i!==e?(t-i)/(e-i):0}function fs(i,e,t){return(1-t)*i+t*e}function Fd(i,e,t,n){return fs(i,e,1-Math.exp(-t*n))}function Ud(i,e=1){return e-Math.abs(gc(i,e*2)-e)}function Nd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function kd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Od(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bd(i,e){return i+Math.random()*(e-i)}function Vd(i){return i*(.5-Math.random())}function Hd(i){i!==void 0&&(th=i);let e=th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gd(i){return i*us}function Wd(i){return i*gs}function Xd(i){return(i&i-1)===0&&i!==0}function qd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $d(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yd(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),d=o((e+n)/2),f=s((e-n)/2),u=o((e-n)/2),m=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*d,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*d,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*d,a*c);break;case"XZX":i.set(a*d,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*d,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Fn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var An={DEG2RAD:us,RAD2DEG:gs,generateUUID:Xn,clamp:jt,euclideanModulo:gc,mapLinear:Ld,inverseLerp:Dd,lerp:fs,damp:Fd,pingpong:Ud,smoothstep:Nd,smootherstep:kd,randInt:Od,randFloat:Bd,randFloatSpread:Vd,seededRandom:Hd,degToRad:Gd,radToDeg:Wd,isPowerOfTwo:Xd,ceilPowerOfTwo:qd,floorPowerOfTwo:$d,setQuaternionFromProperEuler:Yd,normalize:lt,denormalize:Fn},He=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],f=n[7],u=n[2],m=n[5],g=n[8],v=r[0],p=r[3],h=r[6],M=r[1],y=r[4],x=r[7],z=r[2],R=r[5],S=r[8];return s[0]=o*v+a*M+l*z,s[3]=o*p+a*y+l*R,s[6]=o*h+a*x+l*S,s[1]=c*v+d*M+f*z,s[4]=c*p+d*y+f*R,s[7]=c*h+d*x+f*S,s[2]=u*v+m*M+g*z,s[5]=u*p+m*y+g*R,s[8]=u*h+m*x+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*s*d+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=d*o-a*c,u=a*l-d*s,m=c*s-o*l,g=t*f+n*u+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(r*c-d*n)*v,e[2]=(a*n-r*o)*v,e[3]=u*v,e[4]=(d*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(mo.makeScale(e,t)),this}rotate(e){return this.premultiply(mo.makeRotation(-e)),this}translate(e,t){return this.premultiply(mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mo=new Je;function _u(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zd(){let i=vs("canvas");return i.style.display="block",i}var nh={};function cs(i){i in nh||(nh[i]=!0,console.warn(i))}function Kd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Jd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function jd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var et={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ct&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ct&&(i.r=Sr(i.r),i.g=Sr(i.g),i.b=Sr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vn?Ua:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ih=[.64,.33,.3,.6,.15,.06],rh=[.2126,.7152,.0722],sh=[.3127,.329],ah=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[Nr]:{primaries:ih,whitePoint:sh,transfer:Ua,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:rh,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:ih,whitePoint:sh,transfer:ct,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:rh,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}});var or,Cl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{or===void 0&&(or=vs("canvas")),or.width=e.width,or.height=e.height;let n=or.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=or}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ui(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qd=0,xa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(go(r[o].image)):s.push(go(r[o]))}else s=go(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ep=0,tn=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zi,r=Zi,s=_t,o=Pt,a=Ot,l=bn,c=i.DEFAULT_ANISOTROPY,d=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Xn(),this.name="",this.source=new xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case en:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case ps:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case en:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case ps:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=lu;tn.DEFAULT_ANISOTROPY=1;var Ge=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],m=l[5],g=l[9],v=l[2],p=l[6],h=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(m+1)/2,z=(h+1)/2,R=(d+u)/4,S=(f+v)/4,P=(g+p)/4;return y>x&&y>z?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=R/n,s=S/n):x>z?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=R/r,s=P/r):z<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(z),n=S/s,r=P/s),this.set(n,r,s,t),this}let M=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-v)/M,this.z=(u-d)/M,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Il=class extends Ci{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ge(0,0,e,t),this.scissorTest=!1,this.viewport=new Ge(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new tn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Il{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],d=n[r+2],f=n[r+3],u=s[o+0],m=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(f!==v||l!==u||c!==m||d!==g){let p=1-a,h=l*u+c*m+d*g+f*v,M=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let z=Math.sqrt(y),R=Math.atan2(z,h*M);p=Math.sin(p*R)/z,a=Math.sin(a*R)/z}let x=a*M;if(l=l*p+u*x,c=c*p+m*x,d=d*p+g*x,f=f*p+v*x,p===1-a){let z=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=z,c*=z,d*=z,f*=z}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],d=n[r+3],f=s[o],u=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+d*f+l*m-c*u,e[t+1]=l*g+d*u+c*f-a*m,e[t+2]=c*g+d*m+a*u-l*f,e[t+3]=d*g-a*f-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(r/2),f=a(s/2),u=l(n/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=u*d*f+c*m*g,this._y=c*m*f-u*d*g,this._z=c*d*g+u*m*f,this._w=c*d*f-u*m*g;break;case"YXZ":this._x=u*d*f+c*m*g,this._y=c*m*f-u*d*g,this._z=c*d*g-u*m*f,this._w=c*d*f+u*m*g;break;case"ZXY":this._x=u*d*f-c*m*g,this._y=c*m*f+u*d*g,this._z=c*d*g+u*m*f,this._w=c*d*f-u*m*g;break;case"ZYX":this._x=u*d*f-c*m*g,this._y=c*m*f+u*d*g,this._z=c*d*g-u*m*f,this._w=c*d*f+u*m*g;break;case"YZX":this._x=u*d*f+c*m*g,this._y=c*m*f+u*d*g,this._z=c*d*g-u*m*f,this._w=c*d*f-u*m*g;break;case"XZY":this._x=u*d*f-c*m*g,this._y=c*m*f-u*d*g,this._z=c*d*g+u*m*f,this._w=c*d*f+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],f=t[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(d-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(d-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+d)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+r*c-s*l,this._y=r*d+o*l+s*a-n*c,this._z=s*d+o*c+n*l-r*a,this._w=o*d-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),f=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),d=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*d,this.y=n+l*d+a*c-s*f,this.z=r+l*f+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vo.copy(this).projectOnVector(e),this.sub(vo)}reflect(e){return this.sub(vo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vo=new X,lh=new rn,qn=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pn):Pn.fromBufferAttribute(s,o),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bs.copy(n.boundingBox)),Bs.applyMatrix4(e.matrixWorld),this.union(Bs)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ns),Vs.subVectors(this.max,ns),lr.subVectors(e.a,ns),cr.subVectors(e.b,ns),hr.subVectors(e.c,ns),bi.subVectors(cr,lr),Mi.subVectors(hr,cr),Bi.subVectors(lr,hr);let t=[0,-bi.z,bi.y,0,-Mi.z,Mi.y,0,-Bi.z,Bi.y,bi.z,0,-bi.x,Mi.z,0,-Mi.x,Bi.z,0,-Bi.x,-bi.y,bi.x,0,-Mi.y,Mi.x,0,-Bi.y,Bi.x,0];return!xo(t,lr,cr,hr,Vs)||(t=[1,0,0,0,1,0,0,0,1],!xo(t,lr,cr,hr,Vs))?!1:(Hs.crossVectors(bi,Mi),t=[Hs.x,Hs.y,Hs.z],xo(t,lr,cr,hr,Vs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ii=[new X,new X,new X,new X,new X,new X,new X,new X],Pn=new X,Bs=new qn,lr=new X,cr=new X,hr=new X,bi=new X,Mi=new X,Bi=new X,ns=new X,Vs=new X,Hs=new X,Vi=new X;function xo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Vi.fromArray(i,s);let a=r.x*Math.abs(Vi.x)+r.y*Math.abs(Vi.y)+r.z*Math.abs(Vi.z),l=e.dot(Vi),c=t.dot(Vi),d=n.dot(Vi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var tp=new qn,is=new X,yo=new X,cn=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;is.subVectors(e,this.center);let t=is.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(is,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(is.copy(e.center).add(yo)),this.expandByPoint(is.copy(e.center).sub(yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new X,_o=new X,Gs=new X,wi=new X,bo=new X,Ws=new X,Mo=new X,xs=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_o.copy(e).add(t).multiplyScalar(.5),Gs.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(_o);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Gs),a=wi.dot(this.direction),l=-wi.dot(Gs),c=wi.lengthSq(),d=Math.abs(1-o*o),f,u,m,g;if(d>0)if(f=o*l-a,u=o*a-l,g=s*d,f>=0)if(u>=-g)if(u<=g){let v=1/d;f*=v,u*=v,m=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(_o).addScaledVector(Gs,u),m}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),r=ri.dot(ri)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),d>=0?(s=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(s=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,r,s){bo.subVectors(t,e),Ws.subVectors(n,e),Mo.crossVectors(bo,Ws);let o=this.direction.dot(Mo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wi.subVectors(this.origin,e);let l=a*this.direction.dot(Ws.crossVectors(wi,Ws));if(l<0)return null;let c=a*this.direction.dot(bo.cross(wi));if(c<0||l+c>o)return null;let d=-a*wi.dot(Mo);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(e,t,n,r,s,o,a,l,c,d,f,u,m,g,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,d,f,u,m,g,v,p)}set(e,t,n,r,s,o,a,l,c,d,f,u,m,g,v,p){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=d,h[10]=f,h[14]=u,h[3]=m,h[7]=g,h[11]=v,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),s=1/ur.setFromMatrixColumn(e,1).length(),o=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=o*d,m=o*f,g=a*d,v=a*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*d,m=l*f,g=c*d,v=c*f;t[0]=u+v*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*d,t[9]=-a,t[2]=m*a-g,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*d,m=l*f,g=c*d,v=c*f;t[0]=u-v*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*d,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*d,m=o*f,g=a*d,v=a*f;t[0]=l*d,t[4]=g*c-m,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*d,t[4]=v-u*f,t[8]=g*f+m,t[1]=f,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=m*f+g,t[10]=u-v*f}else if(e.order==="XZY"){let u=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=u*f+v,t[5]=o*d,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*d,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(np,e,ip)}lookAt(e,t,n){let r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Si.crossVectors(n,mn),Si.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Si.crossVectors(n,mn)),Si.normalize(),Xs.crossVectors(mn,Si),r[0]=Si.x,r[4]=Xs.x,r[8]=mn.x,r[1]=Si.y,r[5]=Xs.y,r[9]=mn.y,r[2]=Si.z,r[6]=Xs.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],f=n[5],u=n[9],m=n[13],g=n[2],v=n[6],p=n[10],h=n[14],M=n[3],y=n[7],x=n[11],z=n[15],R=r[0],S=r[4],P=r[8],_=r[12],b=r[1],T=r[5],I=r[9],U=r[13],Y=r[2],V=r[6],B=r[10],ue=r[14],W=r[3],Z=r[7],j=r[11],re=r[15];return s[0]=o*R+a*b+l*Y+c*W,s[4]=o*S+a*T+l*V+c*Z,s[8]=o*P+a*I+l*B+c*j,s[12]=o*_+a*U+l*ue+c*re,s[1]=d*R+f*b+u*Y+m*W,s[5]=d*S+f*T+u*V+m*Z,s[9]=d*P+f*I+u*B+m*j,s[13]=d*_+f*U+u*ue+m*re,s[2]=g*R+v*b+p*Y+h*W,s[6]=g*S+v*T+p*V+h*Z,s[10]=g*P+v*I+p*B+h*j,s[14]=g*_+v*U+p*ue+h*re,s[3]=M*R+y*b+x*Y+z*W,s[7]=M*S+y*T+x*V+z*Z,s[11]=M*P+y*I+x*B+z*j,s[15]=M*_+y*U+x*ue+z*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],m=e[14],g=e[3],v=e[7],p=e[11],h=e[15];return g*(+s*l*f-r*c*f-s*a*u+n*c*u+r*a*m-n*l*m)+v*(+t*l*m-t*c*u+s*o*u-r*o*m+r*c*d-s*l*d)+p*(+t*c*f-t*a*m-s*o*f+n*o*m+s*a*d-n*c*d)+h*(-r*a*d-t*l*f+t*a*u+r*o*f-n*o*u+n*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],m=e[11],g=e[12],v=e[13],p=e[14],h=e[15],M=f*p*c-v*u*c+v*l*m-a*p*m-f*l*h+a*u*h,y=g*u*c-d*p*c-g*l*m+o*p*m+d*l*h-o*u*h,x=d*v*c-g*f*c+g*a*m-o*v*m-d*a*h+o*f*h,z=g*f*l-d*v*l-g*a*u+o*v*u+d*a*p-o*f*p,R=t*M+n*y+r*x+s*z;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/R;return e[0]=M*S,e[1]=(v*u*s-f*p*s-v*r*m+n*p*m+f*r*h-n*u*h)*S,e[2]=(a*p*s-v*l*s+v*r*c-n*p*c-a*r*h+n*l*h)*S,e[3]=(f*l*s-a*u*s-f*r*c+n*u*c+a*r*m-n*l*m)*S,e[4]=y*S,e[5]=(d*p*s-g*u*s+g*r*m-t*p*m-d*r*h+t*u*h)*S,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*h-t*l*h)*S,e[7]=(o*u*s-d*l*s+d*r*c-t*u*c-o*r*m+t*l*m)*S,e[8]=x*S,e[9]=(g*f*s-d*v*s-g*n*m+t*v*m+d*n*h-t*f*h)*S,e[10]=(o*v*s-g*a*s+g*n*c-t*v*c-o*n*h+t*a*h)*S,e[11]=(d*a*s-o*f*s-d*n*c+t*f*c+o*n*m-t*a*m)*S,e[12]=z*S,e[13]=(d*v*r-g*f*r+g*n*u-t*v*u-d*n*p+t*f*p)*S,e[14]=(g*a*r-o*v*r-g*n*l+t*v*l+o*n*p-t*a*p)*S,e[15]=(o*f*r-d*a*r+d*n*l-t*f*l-o*n*u+t*a*u)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,d=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,d*a+n,d*l-r*o,0,c*l-r*a,d*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,d=o+o,f=a+a,u=s*c,m=s*d,g=s*f,v=o*d,p=o*f,h=a*f,M=l*c,y=l*d,x=l*f,z=n.x,R=n.y,S=n.z;return r[0]=(1-(v+h))*z,r[1]=(m+x)*z,r[2]=(g-y)*z,r[3]=0,r[4]=(m-x)*R,r[5]=(1-(u+h))*R,r[6]=(p+M)*R,r[7]=0,r[8]=(g+y)*S,r[9]=(p-M)*S,r[10]=(1-(u+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),a=ur.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],zn.copy(this);let c=1/s,d=1/o,f=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=d,zn.elements[5]*=d,zn.elements[6]*=d,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,t.setFromRotationMatrix(zn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=hi){let l=this.elements,c=2*s/(t-e),d=2*s/(n-r),f=(t+e)/(t-e),u=(n+r)/(n-r),m,g;if(a===hi)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===va)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=hi){let l=this.elements,c=1/(t-e),d=1/(n-r),f=1/(o-s),u=(t+e)*c,m=(n+r)*d,g,v;if(a===hi)g=(o+s)*f,v=-2*f;else if(a===va)g=s*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new X,zn=new We,np=new X(0,0,0),ip=new X(1,1,1),Si=new X,Xs=new X,mn=new X,ch=new We,hh=new rn,hn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],d=r[9],f=r[2],u=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ch,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hh.setFromEuler(this),this.setFromQuaternion(hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rp=0,uh=new X,fr=new rn,si=new We,qs=new X,rs=new X,sp=new X,ap=new rn,fh=new X(1,0,0),dh=new X(0,1,0),ph=new X(0,0,1),mh={type:"added"},op={type:"removed"},dr={type:"childadded",child:null},wo={type:"childremoved",child:null},un=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new hn,n=new rn,r=new X(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new We},normalMatrix:{value:new Je}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(dh,e)}rotateZ(e){return this.rotateOnAxis(ph,e)}translateOnAxis(e,t){return uh.copy(e).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(dh,e)}translateZ(e){return this.translateOnAxis(ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qs.copy(e):qs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(rs,qs,this.up):si.lookAt(qs,rs,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),fr.setFromRotationMatrix(si),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mh),dr.child=e,this.dispatchEvent(dr),dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(op),wo.child=e,this.dispatchEvent(wo),wo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mh),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};un.DEFAULT_UP=new X(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new X,ai=new X,So=new X,oi=new X,pr=new X,mr=new X,gh=new X,To=new X,Ao=new X,Eo=new X,Ro=new Ge,Co=new Ge,Io=new Ge,$i=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ln.subVectors(e,t),r.cross(Ln);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ln.subVectors(r,t),ai.subVectors(n,t),So.subVectors(e,t);let o=Ln.dot(Ln),a=Ln.dot(ai),l=Ln.dot(So),c=ai.dot(ai),d=ai.dot(So),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,m=(c*l-a*d)*u,g=(o*d-a*l)*u;return s.set(1-m-g,g,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ro.setScalar(0),Co.setScalar(0),Io.setScalar(0),Ro.fromBufferAttribute(e,t),Co.fromBufferAttribute(e,n),Io.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ro,s.x),o.addScaledVector(Co,s.y),o.addScaledVector(Io,s.z),o}static isFrontFacing(e,t,n,r){return Ln.subVectors(n,t),ai.subVectors(e,t),Ln.cross(ai).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Ln.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;pr.subVectors(r,n),mr.subVectors(s,n),To.subVectors(e,n);let l=pr.dot(To),c=mr.dot(To);if(l<=0&&c<=0)return t.copy(n);Ao.subVectors(e,r);let d=pr.dot(Ao),f=mr.dot(Ao);if(d>=0&&f<=d)return t.copy(r);let u=l*f-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(pr,o);Eo.subVectors(e,s);let m=pr.dot(Eo),g=mr.dot(Eo);if(g>=0&&m<=g)return t.copy(s);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(mr,a);let p=d*g-m*f;if(p<=0&&f-d>=0&&m-g>=0)return gh.subVectors(s,r),a=(f-d)/(f-d+(m-g)),t.copy(r).addScaledVector(gh,a);let h=1/(p+v+u);return o=v*h,a=u*h,t.copy(n).addScaledVector(pr,o).addScaledVector(mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Po(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=et.workingColorSpace){if(e=gc(e,1),t=jt(t,0,1),n=jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Po(o,s,e+1/3),this.g=Po(o,s,e),this.b=Po(o,s,e-1/3)}return et.toWorkingColorSpace(this,r),this}setStyle(e,t=Ct){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return et.fromWorkingColorSpace(Wt.copy(this),e),Math.round(jt(Wt.r*255,0,255))*65536+Math.round(jt(Wt.g*255,0,255))*256+Math.round(jt(Wt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Wt.copy(this),t);let n=Wt.r,r=Wt.g,s=Wt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=d<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Ct){et.fromWorkingColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,r=Wt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL($s);let n=fs(Ti.h,$s.h,t),r=fs(Ti.s,$s.s,t),s=fs(Ti.l,$s.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Ie;Ie.NAMES=bu;var lp=0,Ii=class extends Ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Xn(),this.name="",this.blending=Mr,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=_n,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xo&&(n.blendSrc=this.blendSrc),this.blendDst!==_n&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ki=class extends Ii{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new X,Ys=new He,nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rl,this.updateRanges=[],this.gpuType=Qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rl&&(e.usage=this.usage),e}};var ba=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ma=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},cp=0,Tn=new We,zo=new un,gr=new X,gn=new qn,ss=new qn,Nt=new X,xt=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_u(e)?Ma:ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(gn.min,ss.min),gn.expandByPoint(Nt),Nt.addVectors(gn.max,ss.max),gn.expandByPoint(Nt)):(gn.expandByPoint(ss.min),gn.expandByPoint(ss.max))}gn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Nt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Nt.fromBufferAttribute(a,c),l&&(gr.fromBufferAttribute(e,c),Nt.add(gr)),r=Math.max(r,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new X,l[P]=new X;let c=new X,d=new X,f=new X,u=new He,m=new He,g=new He,v=new X,p=new X;function h(P,_,b){c.fromBufferAttribute(n,P),d.fromBufferAttribute(n,_),f.fromBufferAttribute(n,b),u.fromBufferAttribute(s,P),m.fromBufferAttribute(s,_),g.fromBufferAttribute(s,b),d.sub(c),f.sub(c),m.sub(u),g.sub(u);let T=1/(m.x*g.y-g.x*m.y);isFinite(T)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(T),p.copy(f).multiplyScalar(m.x).addScaledVector(d,-g.x).multiplyScalar(T),a[P].add(v),a[_].add(v),a[b].add(v),l[P].add(p),l[_].add(p),l[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,_=M.length;P<_;++P){let b=M[P],T=b.start,I=b.count;for(let U=T,Y=T+I;U<Y;U+=3)h(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new X,x=new X,z=new X,R=new X;function S(P){z.fromBufferAttribute(r,P),R.copy(z);let _=a[P];y.copy(_),y.sub(z.multiplyScalar(z.dot(_))).normalize(),x.crossVectors(R,_);let T=x.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,T)}for(let P=0,_=M.length;P<_;++P){let b=M[P],T=b.start,I=b.count;for(let U=T,Y=T+I;U<Y;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let r=new X,s=new X,o=new X,a=new X,l=new X,c=new X,d=new X,f=new X;if(e)for(let u=0,m=e.count;u<m;u+=3){let g=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),d.subVectors(o,s),f.subVectors(r,s),d.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,s),f.subVectors(r,s),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,f=a.normalized,u=new c.constructor(l.length*d),m=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*d;for(let h=0;h<d;h++)u[g++]=c[m++]}return new nt(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let d=0,f=c.length;d<f;d++){let u=c[d],m=e(u,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];d.push(m.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let s=e.morphAttributes;for(let c in s){let d=[],f=s[c];for(let u=0,m=f.length;u<m;u++)d.push(f[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new We,Hi=new xs,Zs=new cn,xh=new X,Ks=new X,Js=new X,js=new X,Lo=new X,Qs=new X,yh=new X,ea=new X,Ne=class extends un{constructor(e=new xt,t=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Qs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=a[l],f=s[l];d!==0&&(Lo.fromBufferAttribute(f,e),o?Qs.addScaledVector(Lo,d):Qs.addScaledVector(Lo.sub(t),d))}t.add(Qs)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),Hi.copy(e.ray).recast(e.near),!(Zs.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Zs,xh)===null||Hi.origin.distanceToSquared(xh)>(e.far-e.near)**2))&&(vh.copy(s).invert(),Hi.copy(e.ray).applyMatrix4(vh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,f=s.attributes.normal,u=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],h=o[p.materialIndex],M=Math.max(p.start,m.start),y=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,z=y;x<z;x+=3){let R=a.getX(x),S=a.getX(x+1),P=a.getX(x+2);r=ta(this,h,e,n,c,d,f,R,S,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){let M=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);r=ta(this,o,e,n,c,d,f,M,y,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],h=o[p.materialIndex],M=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,z=y;x<z;x+=3){let R=x,S=x+1,P=x+2;r=ta(this,h,e,n,c,d,f,R,S,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){let M=p,y=p+1,x=p+2;r=ta(this,o,e,n,c,d,f,M,y,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function hp(i,e,t,n,r,s,o,a){let l;if(e.side===Xt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===fi,a),l===null)return null;ea.copy(a),ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ea);return c<t.near||c>t.far?null:{distance:c,point:ea.clone(),object:i}}function ta(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Ks),i.getVertexPosition(l,Js),i.getVertexPosition(c,js);let d=hp(i,e,t,n,Ks,Js,js,yh);if(d){let f=new X;$i.getBarycoord(yh,Ks,Js,js,f),r&&(d.uv=$i.getInterpolatedAttribute(r,a,l,c,f,new He)),s&&(d.uv1=$i.getInterpolatedAttribute(s,a,l,c,f,new He)),o&&(d.normal=$i.getInterpolatedAttribute(o,a,l,c,f,new X),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new X,materialIndex:0};$i.getNormal(Ks,Js,js,u.normal),d.face=u,d.barycoord=f}return d}var ys=class i extends xt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],d=[],f=[],u=0,m=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function g(v,p,h,M,y,x,z,R,S,P,_){let b=x/S,T=z/P,I=x/2,U=z/2,Y=R/2,V=S+1,B=P+1,ue=0,W=0,Z=new X;for(let j=0;j<B;j++){let re=j*T-U;for(let F=0;F<V;F++){let O=F*b-I;Z[v]=O*M,Z[p]=re*y,Z[h]=Y,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[p]=0,Z[h]=R>0?1:-1,d.push(Z.x,Z.y,Z.z),f.push(F/S),f.push(1-j/P),ue+=1}}for(let j=0;j<P;j++)for(let re=0;re<S;re++){let F=u+re+V*j,O=u+re+V*(j+1),k=u+(re+1)+V*(j+1),ne=u+(re+1)+V*j;l.push(F,O,ne),l.push(O,k,ne),W+=6}a.addGroup(m,W,_),m+=W,u+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Pr(i[t]);for(let r in n)e[r]=n[r]}return e}function up(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var fp={clone:Pr,merge:Jt},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Ii{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=up(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Pi=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new X,_h=new He,bh=new He,kt=class extends Pi{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,_h,bh),t.subVectors(bh,_h)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(us*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vr=-90,xr=1,zl=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kt(vr,xr,e,t);r.layers=this.layers,this.add(r);let s=new kt(vr,xr,e,t);s.layers=this.layers,this.add(s);let o=new kt(vr,xr,e,t);o.layers=this.layers,this.add(o);let a=new kt(vr,xr,e,t);a.layers=this.layers,this.add(a);let l=new kt(vr,xr,e,t);l.layers=this.layers,this.add(l);let c=new kt(vr,xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(f,u,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wa=class extends tn{constructor(e,t,n,r,s,o,a,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Er,super(e,t,n,r,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ll=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wa(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ys(5,5,5),s=new qe({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Ri});s.uniforms.tEquirect.value=t;let o=new Ne(r,s),a=t.minFilter;return t.minFilter===Pt&&(t.minFilter=_t),new zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Do=new X,mp=new X,gp=new Je,Dn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Do.subVectors(n,t).cross(mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Do),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gp.getNormalMatrix(e),r=this.coplanarPoint(Do).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new cn,na=new X,_s=class{constructor(e=new Dn,t=new Dn,n=new Dn,r=new Dn,s=new Dn,o=new Dn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],d=r[5],f=r[6],u=r[7],m=r[8],g=r[9],v=r[10],p=r[11],h=r[12],M=r[13],y=r[14],x=r[15];if(n[0].setComponents(l-s,u-c,p-m,x-h).normalize(),n[1].setComponents(l+s,u+c,p+m,x+h).normalize(),n[2].setComponents(l+o,u+d,p+g,x+M).normalize(),n[3].setComponents(l-o,u-d,p-g,x-M).normalize(),n[4].setComponents(l-a,u-f,p-v,x-y).normalize(),t===hi)n[5].setComponents(l+a,u+f,p+v,x+y).normalize();else if(t===va)n[5].setComponents(a,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(na.x=r.normal.x>0?e.max.x:e.min.x,na.y=r.normal.y>0?e.max.y:e.min.y,na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wu(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function vp(i){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let d=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,d);else{f.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<f.length;m++){let g=f[u],v=f[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let m=0,g=f.length;m<g;m++){let v=f[m];i.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var bt=class i extends xt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,d=l+1,f=e/a,u=t/l,m=[],g=[],v=[],p=[];for(let h=0;h<d;h++){let M=h*u-o;for(let y=0;y<c;y++){let x=y*f-s;g.push(x,-M,0),v.push(0,0,1),p.push(y/a),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let M=0;M<a;M++){let y=M+c*h,x=M+c*(h+1),z=M+1+c*(h+1),R=M+1+c*h;m.push(y,x,R),m.push(x,z,R)}this.setIndex(m),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`struct PhysicalMaterial {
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
}`,vm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Fg=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,kg=`#define NORMAL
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
}`,Og=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,Vg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:xp,alphahash_pars_fragment:yp,alphamap_fragment:_p,alphamap_pars_fragment:bp,alphatest_fragment:Mp,alphatest_pars_fragment:wp,aomap_fragment:Sp,aomap_pars_fragment:Tp,batching_pars_vertex:Ap,batching_vertex:Ep,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Ip,iridescence_fragment:Pp,bumpmap_pars_fragment:zp,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Up,color_fragment:Np,color_pars_fragment:kp,color_pars_vertex:Op,color_vertex:Bp,common:Vp,cube_uv_reflection_fragment:Hp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:$p,colorspace_fragment:Yp,colorspace_pars_fragment:Zp,envmap_fragment:Kp,envmap_common_pars_fragment:Jp,envmap_pars_fragment:jp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:hm,envmap_vertex:em,fog_vertex:tm,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:rm,gradientmap_pars_fragment:sm,lightmap_pars_fragment:am,lights_lambert_fragment:om,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:um,lights_toon_pars_fragment:fm,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:vm,lights_fragment_maps:xm,lights_fragment_end:ym,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:bm,logdepthbuf_pars_vertex:Mm,logdepthbuf_vertex:wm,map_fragment:Sm,map_pars_fragment:Tm,map_particle_fragment:Am,map_particle_pars_fragment:Em,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Im,morphcolor_vertex:Pm,morphnormal_vertex:zm,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Fm,normal_fragment_maps:Um,normal_pars_fragment:Nm,normal_pars_vertex:km,normal_vertex:Om,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:$m,project_vertex:Ym,dithering_fragment:Zm,dithering_pars_fragment:Km,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:eg,shadowmap_vertex:tg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:rg,skinning_vertex:sg,skinnormal_vertex:ag,specularmap_fragment:og,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:hg,transmission_fragment:ug,transmission_pars_fragment:fg,uv_pars_fragment:dg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:vg,background_frag:xg,backgroundCube_vert:yg,backgroundCube_frag:_g,cube_vert:bg,cube_frag:Mg,depth_vert:wg,depth_frag:Sg,distanceRGBA_vert:Tg,distanceRGBA_frag:Ag,equirect_vert:Eg,equirect_frag:Rg,linedashed_vert:Cg,linedashed_frag:Ig,meshbasic_vert:Pg,meshbasic_frag:zg,meshlambert_vert:Lg,meshlambert_frag:Dg,meshmatcap_vert:Fg,meshmatcap_frag:Ug,meshnormal_vert:Ng,meshnormal_frag:kg,meshphong_vert:Og,meshphong_frag:Bg,meshphysical_vert:Vg,meshphysical_frag:Hg,meshtoon_vert:Gg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:$g,shadow_frag:Yg,sprite_vert:Zg,sprite_frag:Kg},ze={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Gn={basic:{uniforms:Jt([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Jt([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ie(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Jt([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Jt([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Jt([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Ie(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Jt([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Jt([ze.points,ze.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Jt([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Jt([ze.common,ze.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Jt([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Jt([ze.sprite,ze.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Jt([ze.common,ze.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Jt([ze.lights,ze.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Gn.physical={uniforms:Jt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var ia={r:0,b:0,g:0},Wi=new hn,Jg=new We;function jg(i,e,t,n,r,s,o){let a=new Ie(0),l=s===!0?0:1,c,d,f=null,u=0,m=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function v(M){let y=!1,x=g(M);x===null?h(a,l):x&&x.isColor&&(h(x,1),y=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,o):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===Fa)?(d===void 0&&(d=new Ne(new ys(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Pr(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(z,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Wi.copy(y.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),d.material.uniforms.envMap.value=x,d.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(Wi)),d.material.toneMapped=et.getTransfer(x.colorSpace)!==ct,(f!==x||u!==x.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,f=x,u=x.version,m=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ne(new bt(2,2),new qe({name:"BackgroundMaterial",uniforms:Pr(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=et.getTransfer(x.colorSpace)!==ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,m=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function h(M,y){M.getRGB(ia,Mu(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,h(a,l)},render:v,addToRenderList:p}}function Qg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,o=!1;function a(b,T,I,U,Y){let V=!1,B=f(U,I,T);s!==B&&(s=B,c(s.object)),V=m(b,U,I,Y),V&&g(b,U,I,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(b,T,I,U),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function d(b){return i.deleteVertexArray(b)}function f(b,T,I){let U=I.wireframe===!0,Y=n[b.id];Y===void 0&&(Y={},n[b.id]=Y);let V=Y[T.id];V===void 0&&(V={},Y[T.id]=V);let B=V[U];return B===void 0&&(B=u(l()),V[U]=B),B}function u(b){let T=[],I=[],U=[];for(let Y=0;Y<t;Y++)T[Y]=0,I[Y]=0,U[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:U,object:b,attributes:{},index:null}}function m(b,T,I,U){let Y=s.attributes,V=T.attributes,B=0,ue=I.getAttributes();for(let W in ue)if(ue[W].location>=0){let j=Y[W],re=V[W];if(re===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),j===void 0||j.attribute!==re||re&&j.data!==re.data)return!0;B++}return s.attributesNum!==B||s.index!==U}function g(b,T,I,U){let Y={},V=T.attributes,B=0,ue=I.getAttributes();for(let W in ue)if(ue[W].location>=0){let j=V[W];j===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(j=b.instanceColor));let re={};re.attribute=j,j&&j.data&&(re.data=j.data),Y[W]=re,B++}s.attributes=Y,s.attributesNum=B,s.index=U}function v(){let b=s.newAttributes;for(let T=0,I=b.length;T<I;T++)b[T]=0}function p(b){h(b,0)}function h(b,T){let I=s.newAttributes,U=s.enabledAttributes,Y=s.attributeDivisors;I[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),Y[b]!==T&&(i.vertexAttribDivisor(b,T),Y[b]=T)}function M(){let b=s.newAttributes,T=s.enabledAttributes;for(let I=0,U=T.length;I<U;I++)T[I]!==b[I]&&(i.disableVertexAttribArray(I),T[I]=0)}function y(b,T,I,U,Y,V,B){B===!0?i.vertexAttribIPointer(b,T,I,Y,V):i.vertexAttribPointer(b,T,I,U,Y,V)}function x(b,T,I,U){v();let Y=U.attributes,V=I.getAttributes(),B=T.defaultAttributeValues;for(let ue in V){let W=V[ue];if(W.location>=0){let Z=Y[ue];if(Z===void 0&&(ue==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),ue==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){let j=Z.normalized,re=Z.itemSize,F=e.get(Z);if(F===void 0)continue;let O=F.buffer,k=F.type,ne=F.bytesPerElement,se=k===i.INT||k===i.UNSIGNED_INT||Z.gpuType===cc;if(Z.isInterleavedBufferAttribute){let A=Z.data,G=A.stride,w=Z.offset;if(A.isInstancedInterleavedBuffer){for(let te=0;te<W.locationSize;te++)h(W.location+te,A.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let te=0;te<W.locationSize;te++)p(W.location+te);i.bindBuffer(i.ARRAY_BUFFER,O);for(let te=0;te<W.locationSize;te++)y(W.location+te,re/W.locationSize,k,j,G*ne,(w+re/W.locationSize*te)*ne,se)}else{if(Z.isInstancedBufferAttribute){for(let A=0;A<W.locationSize;A++)h(W.location+A,Z.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let A=0;A<W.locationSize;A++)p(W.location+A);i.bindBuffer(i.ARRAY_BUFFER,O);for(let A=0;A<W.locationSize;A++)y(W.location+A,re/W.locationSize,k,j,re*ne,re/W.locationSize*A*ne,se)}}else if(B!==void 0){let j=B[ue];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(W.location,j);break;case 3:i.vertexAttrib3fv(W.location,j);break;case 4:i.vertexAttrib4fv(W.location,j);break;default:i.vertexAttrib1fv(W.location,j)}}}}M()}function z(){P();for(let b in n){let T=n[b];for(let I in T){let U=T[I];for(let Y in U)d(U[Y].object),delete U[Y];delete T[I]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;let T=n[b.id];for(let I in T){let U=T[I];for(let Y in U)d(U[Y].object),delete U[Y];delete T[I]}delete n[b.id]}function S(b){for(let T in n){let I=n[T];if(I[b.id]===void 0)continue;let U=I[b.id];for(let Y in U)d(U[Y].object),delete U[Y];delete I[b.id]}}function P(){_(),o=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:_,dispose:z,releaseStatesOfGeometry:R,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function e0(i,e,t){let n;function r(c){n=c}function s(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,f){f!==0&&(i.drawArraysInstanced(n,c,d,f),t.update(d,n,f))}function a(c,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,f);let m=0;for(let g=0;g<f;g++)m+=d[g];t.update(m,n,1)}function l(c,d,f,u){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],d[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v]*u[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function t0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Ot&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let P=S===pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==bn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Qt&&!P)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:z,maxSamples:R}}function n0(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Dn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||r;return r=u,n=f.length,m},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,m){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,h=i.get(f);if(!r||g===null||g.length===0||s&&!p)s?d(null):c();else{let M=s?0:n,y=M*4,x=h.clippingState||null;l.value=x,x=d(g,u,y,m);for(let z=0;z!==y;++z)x[z]=t[z];h.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,u,m,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let h=m+v*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<h)&&(p=new Float32Array(h));for(let y=0,x=m;y!==v;++y,x+=4)o.copy(f[y]).applyMatrix4(M,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function i0(i){let e=new WeakMap;function t(o,a){return a===Qo?o.mapping=Er:a===el&&(o.mapping=Rr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qo||a===el)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ll(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Dl=class extends Pi{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},br=4,Mh=[.125,.215,.35,.446,.526,.582],Yi=20,Fo=new Dl,wh=new Ie,Uo=null,No=0,ko=0,Oo=!1,qi=(1+Math.sqrt(5))/2,yr=1/qi,Sh=[new X(-qi,yr,0),new X(qi,yr,0),new X(-yr,0,qi),new X(yr,0,qi),new X(0,qi,-yr),new X(0,qi,yr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],zr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uo,No,ko),this._renderer.xr.enabled=Oo,e.scissorTest=!1,ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Er||e.mapping===Rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:pi,format:Ot,colorSpace:Nr,depthBuffer:!1},r=Th(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r0(s)),this._blurMaterial=s0(s,e,t)}return r}_compileMaterial(e){let t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,Fo)}_sceneToCubeUV(e,t,n,r){let a=new kt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(wh),d.toneMapping=Wn,d.autoClear=!1;let m=new Ki({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),g=new Ne(new ys,m),v=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,v=!0):(m.color.copy(wh),v=!0);for(let h=0;h<6;h++){let M=h%3;M===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):M===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));let y=this._cubeSize;ra(r,M*y,h>2?y:0,y,y),d.setRenderTarget(r),v&&d.render(g,a),d.render(e,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=f,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Er||e.mapping===Rr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;ra(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Fo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Sh[(r-s-1)%Sh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new Ne(this._lodPlanes[r],c),u=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Yi-1),v=s/g,p=isFinite(s)?1+Math.floor(d*v):Yi;p>Yi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Yi}`);let h=[],M=0;for(let S=0;S<Yi;++S){let P=S/v,_=Math.exp(-P*P/2);h.push(_),S===0?M+=_:S<p&&(M+=2*_)}for(let S=0;S<h.length;S++)h[S]=h[S]/M;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=h,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;let x=this._sizeLods[r],z=3*x*(r>y-br?r-y+br:0),R=4*(this._cubeSize-x);ra(t,z,R,3*x,2*x),l.setRenderTarget(t),l.render(f,Fo)}};function r0(i){let e=[],t=[],n=[],r=i,s=i-br+1+Mh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-br?l=Mh[o-i+br-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),d=-c,f=1+c,u=[d,d,f,d,f,f,d,d,f,f,d,f],m=6,g=6,v=3,p=2,h=1,M=new Float32Array(v*g*m),y=new Float32Array(p*g*m),x=new Float32Array(h*g*m);for(let R=0;R<m;R++){let S=R%3*2/3-1,P=R>2?0:-1,_=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];M.set(_,v*g*R),y.set(u,p*g*R);let b=[R,R,R,R,R,R];x.set(b,h*g*R)}let z=new xt;z.setAttribute("position",new nt(M,v)),z.setAttribute("uv",new nt(y,p)),z.setAttribute("faceIndex",new nt(x,h)),e.push(z),r>br&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Th(i,e,t){let n=new nn(i,e,t);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ra(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function s0(i,e,t){let n=new Float32Array(Yi),r=new X(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Ah(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Eh(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function a0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Qo||l===el,d=l===Er||l===Rr;if(c||d){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new zr(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return c&&m&&m.height>0||d&&m&&r(m)?(t===null&&(t=new zr(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function o0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&cs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function l0(i,e,t,n){let r={},s=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let v=u.morphAttributes[g];for(let p=0,h=v.length;p<h;p++)e.remove(v[p])}u.removeEventListener("dispose",o),delete r[u.id];let m=s.get(u);m&&(e.remove(m),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let g in u)e.update(u[g],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let g in m){let v=m[g];for(let p=0,h=v.length;p<h;p++)e.update(v[p],i.ARRAY_BUFFER)}}function c(f){let u=[],m=f.index,g=f.attributes.position,v=0;if(m!==null){let M=m.array;v=m.version;for(let y=0,x=M.length;y<x;y+=3){let z=M[y+0],R=M[y+1],S=M[y+2];u.push(z,R,R,S,S,z)}}else if(g!==void 0){let M=g.array;v=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){let z=y+0,R=y+1,S=y+2;u.push(z,R,R,S,S,z)}}else return;let p=new(_u(u)?Ma:ba)(u,1);p.version=v;let h=s.get(f);h&&e.remove(h),s.set(f,p)}function d(f){let u=s.get(f);if(u){let m=f.index;m!==null&&u.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:d}}function c0(i,e,t){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,m){i.drawElements(n,m,s,u*o),t.update(m,n,1)}function c(u,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,u*o,g),t.update(m,n,g))}function d(u,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,u,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,n,1)}function f(u,m,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<u.length;h++)c(u[h]/o,m[h],v[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,u,0,v,0,g);let h=0;for(let M=0;M<g;M++)h+=m[M]*v[M];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function h0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function u0(i,e,t){let n=new WeakMap,r=new Ge;function s(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0,u=n.get(a);if(u===void 0||u.count!==f){let _=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,z=1;x>e.maxTextureSize&&(z=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*z*4*f),S=new ya(R,x,z,f);S.type=Qt,S.needsUpdate=!0;let P=y*4;for(let b=0;b<f;b++){let T=p[b],I=h[b],U=M[b],Y=x*z*4*b;for(let V=0;V<T.count;V++){let B=V*P;m===!0&&(r.fromBufferAttribute(T,V),R[Y+B+0]=r.x,R[Y+B+1]=r.y,R[Y+B+2]=r.z,R[Y+B+3]=0),g===!0&&(r.fromBufferAttribute(I,V),R[Y+B+4]=r.x,R[Y+B+5]=r.y,R[Y+B+6]=r.z,R[Y+B+7]=0),v===!0&&(r.fromBufferAttribute(U,V),R[Y+B+8]=r.x,R[Y+B+9]=r.y,R[Y+B+10]=r.z,R[Y+B+11]=U.itemSize===4?r.w:1)}}u={count:f,texture:S,size:new He(x,z)},n.set(a,u),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function f0(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,d=l.geometry,f=e.get(l,d);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Lr=class extends tn{constructor(e,t,n,r,s,o,a,l,c,d=wr){if(d!==wr&&d!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===wr&&(n=di),n===void 0&&d===Ir&&(n=Cr),super(null,r,s,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Su=new tn,Rh=new Lr(1,1),Tu=new ya,Au=new Pl,Eu=new wa,Ch=[],Ih=[],Ph=new Float32Array(16),zh=new Float32Array(9),Lh=new Float32Array(4);function kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Ch[r];if(s===void 0&&(s=new Float32Array(r),Ch[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Na(i,e){let t=Ih[e];t===void 0&&(t=new Int32Array(e),Ih[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function d0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function g0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function v0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(zt(t,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),Lt(t,n)}}function x0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(zt(t,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),Lt(t,n)}}function y0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(zt(t,n))return;Ph.set(n),i.uniformMatrix4fv(this.addr,!1,Ph),Lt(t,n)}}function _0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function b0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function M0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function S0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function T0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function R0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Rh.compareFunction=yu,s=Rh):s=Su,t.setTexture2D(e||s,r)}function C0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Au,r)}function I0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Eu,r)}function P0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Tu,r)}function z0(i){switch(i){case 5126:return d0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return v0;case 35675:return x0;case 35676:return y0;case 5124:case 35670:return _0;case 35667:case 35671:return b0;case 35668:case 35672:return M0;case 35669:case 35673:return w0;case 5125:return S0;case 36294:return T0;case 36295:return A0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return P0}}function L0(i,e){i.uniform1fv(this.addr,e)}function D0(i,e){let t=kr(e,this.size,2);i.uniform2fv(this.addr,t)}function F0(i,e){let t=kr(e,this.size,3);i.uniform3fv(this.addr,t)}function U0(i,e){let t=kr(e,this.size,4);i.uniform4fv(this.addr,t)}function N0(i,e){let t=kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function k0(i,e){let t=kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function O0(i,e){let t=kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function B0(i,e){i.uniform1iv(this.addr,e)}function V0(i,e){i.uniform2iv(this.addr,e)}function H0(i,e){i.uniform3iv(this.addr,e)}function G0(i,e){i.uniform4iv(this.addr,e)}function W0(i,e){i.uniform1uiv(this.addr,e)}function X0(i,e){i.uniform2uiv(this.addr,e)}function q0(i,e){i.uniform3uiv(this.addr,e)}function $0(i,e){i.uniform4uiv(this.addr,e)}function Y0(i,e,t){let n=this.cache,r=e.length,s=Na(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Su,s[o])}function Z0(i,e,t){let n=this.cache,r=e.length,s=Na(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Au,s[o])}function K0(i,e,t){let n=this.cache,r=e.length,s=Na(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Eu,s[o])}function J0(i,e,t){let n=this.cache,r=e.length,s=Na(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Tu,s[o])}function j0(i){switch(i){case 5126:return L0;case 35664:return D0;case 35665:return F0;case 35666:return U0;case 35674:return N0;case 35675:return k0;case 35676:return O0;case 5124:case 35670:return B0;case 35667:case 35671:return V0;case 35668:case 35672:return H0;case 35669:case 35673:return G0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return J0}}var Fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z0(t.type)}},Ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j0(t.type)}},Nl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Bo=/(\w+)(\])?(\[|\.)?/g;function Dh(i,e){i.seq.push(e),i.map[e.id]=e}function Q0(i,e,t){let n=i.name,r=n.length;for(Bo.lastIndex=0;;){let s=Bo.exec(n),o=Bo.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Dh(t,c===void 0?new Fl(a,i,e):new Ul(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Nl(a),Dh(t,f)),t=f}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Q0(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ev=37297,tv=0;function nv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Uh=new Je;function iv(i){et._getMatrix(Uh,et.workingColorSpace,i);let e=`mat3( ${Uh.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case Ua:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+nv(i.getShaderSource(e),o)}else return r}function rv(i,e){let t=iv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sv(i,e){let t;switch(e){case md:t="Linear";break;case gd:t="Reinhard";break;case vd:t="Cineon";break;case lc:t="ACESFilmic";break;case yd:t="AgX";break;case _d:t="Neutral";break;case xd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sa=new X;function av(){et.getLuminanceCoefficients(sa);let i=sa.x.toFixed(4),e=sa.y.toFixed(4),t=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function lv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function hs(i){return i!==""}function kh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Oh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(hv,fv)}var uv=new Map;function fv(i,e){let t=je[e];if(t===void 0){let n=uv.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kl(t)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(i){return i.replace(dv,pv)}function pv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Vh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function mv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===au?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function gv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Er:case Rr:e="ENVMAP_TYPE_CUBE";break;case Fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rr&&(e="ENVMAP_MODE_REFRACTION"),e}function xv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ou:e="ENVMAP_BLENDING_MULTIPLY";break;case dd:e="ENVMAP_BLENDING_MIX";break;case pd:e="ENVMAP_BLENDING_ADD";break}return e}function yv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _v(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=mv(t),c=gv(t),d=vv(t),f=xv(t),u=yv(t),m=ov(t),g=lv(s),v=r.createProgram(),p,h,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hs).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hs).join(`
`),h.length>0&&(h+=`
`)):(p=[Vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),h=[Vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?je.tonemapping_pars_fragment:"",t.toneMapping!==Wn?sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,rv("linearToOutputTexel",t.outputColorSpace),av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hs).join(`
`)),o=kl(o),o=kh(o,t),o=Oh(o,t),a=kl(a),a=kh(a,t),a=Oh(a,t),o=Bh(o),a=Bh(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=M+p+o,x=M+h+a,z=Fh(r,r.VERTEX_SHADER,y),R=Fh(r,r.FRAGMENT_SHADER,x);r.attachShader(v,z),r.attachShader(v,R),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function S(T){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(v).trim(),U=r.getShaderInfoLog(z).trim(),Y=r.getShaderInfoLog(R).trim(),V=!0,B=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,z,R);else{let ue=Nh(r,z,"vertex"),W=Nh(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+ue+`
`+W)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||Y==="")&&(B=!1);B&&(T.diagnostics={runnable:V,programLog:I,vertexShader:{log:U,prefix:p},fragmentShader:{log:Y,prefix:h}})}r.deleteShader(z),r.deleteShader(R),P=new Tr(r,v),_=cv(r,v)}let P;this.getUniforms=function(){return P===void 0&&S(this),P};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,ev)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=z,this.fragmentShader=R,this}var bv=0,Ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bl(e),t.set(e,n)),n}},Bl=class{constructor(e){this.id=bv++,this.code=e,this.usedTimes=0}};function Mv(i,e,t,n,r,s,o){let a=new _a,l=new Ol,c=new Set,d=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,b,T,I,U){let Y=I.fog,V=U.geometry,B=_.isMeshStandardMaterial?I.environment:null,ue=(_.isMeshStandardMaterial?t:e).get(_.envMap||B),W=ue&&ue.mapping===Fa?ue.image.height:null,Z=g[_.type];_.precision!==null&&(m=r.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));let j=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,re=j!==void 0?j.length:0,F=0;V.morphAttributes.position!==void 0&&(F=1),V.morphAttributes.normal!==void 0&&(F=2),V.morphAttributes.color!==void 0&&(F=3);let O,k,ne,se;if(Z){let ot=Gn[Z];O=ot.vertexShader,k=ot.fragmentShader}else O=_.vertexShader,k=_.fragmentShader,l.update(_),ne=l.getVertexShaderID(_),se=l.getFragmentShaderID(_);let A=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),w=U.isInstancedMesh===!0,te=U.isBatchedMesh===!0,q=!!_.map,oe=!!_.matcap,fe=!!ue,D=!!_.aoMap,Re=!!_.lightMap,Se=!!_.bumpMap,Ee=!!_.normalMap,be=!!_.displacementMap,Xe=!!_.emissiveMap,_e=!!_.metalnessMap,L=!!_.roughnessMap,E=_.anisotropy>0,Q=_.clearcoat>0,pe=_.dispersion>0,ge=_.iridescence>0,de=_.sheen>0,N=_.transmission>0,ee=E&&!!_.anisotropyMap,ie=Q&&!!_.clearcoatMap,we=Q&&!!_.clearcoatNormalMap,he=Q&&!!_.clearcoatRoughnessMap,H=ge&&!!_.iridescenceMap,ye=ge&&!!_.iridescenceThicknessMap,Me=de&&!!_.sheenColorMap,xe=de&&!!_.sheenRoughnessMap,Fe=!!_.specularMap,Ue=!!_.specularColorMap,Ze=!!_.specularIntensityMap,$=N&&!!_.transmissionMap,Te=N&&!!_.thicknessMap,ae=!!_.gradientMap,me=!!_.alphaMap,Ce=_.alphaTest>0,Pe=!!_.alphaHash,Ye=!!_.extensions,ht=Wn;_.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Ht={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:O,fragmentShader:k,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:te,batchingColor:te&&U._colorsTexture!==null,instancing:w,instancingColor:w&&U.instanceColor!==null,instancingMorph:w&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:A===null?i.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Nr,alphaToCoverage:!!_.alphaToCoverage,map:q,matcap:oe,envMap:fe,envMapMode:fe&&ue.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:Re,bumpMap:Se,normalMap:Ee,displacementMap:u&&be,emissiveMap:Xe,normalMapObjectSpace:Ee&&_.normalMapType===Td,normalMapTangentSpace:Ee&&_.normalMapType===xu,metalnessMap:_e,roughnessMap:L,anisotropy:E,anisotropyMap:ee,clearcoat:Q,clearcoatMap:ie,clearcoatNormalMap:we,clearcoatRoughnessMap:he,dispersion:pe,iridescence:ge,iridescenceMap:H,iridescenceThicknessMap:ye,sheen:de,sheenColorMap:Me,sheenRoughnessMap:xe,specularMap:Fe,specularColorMap:Ue,specularIntensityMap:Ze,transmission:N,transmissionMap:$,thicknessMap:Te,gradientMap:ae,opaque:_.transparent===!1&&_.blending===Mr&&_.alphaToCoverage===!1,alphaMap:me,alphaTest:Ce,alphaHash:Pe,combine:_.combine,mapUv:q&&v(_.map.channel),aoMapUv:D&&v(_.aoMap.channel),lightMapUv:Re&&v(_.lightMap.channel),bumpMapUv:Se&&v(_.bumpMap.channel),normalMapUv:Ee&&v(_.normalMap.channel),displacementMapUv:be&&v(_.displacementMap.channel),emissiveMapUv:Xe&&v(_.emissiveMap.channel),metalnessMapUv:_e&&v(_.metalnessMap.channel),roughnessMapUv:L&&v(_.roughnessMap.channel),anisotropyMapUv:ee&&v(_.anisotropyMap.channel),clearcoatMapUv:ie&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:we&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:H&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(_.sheenRoughnessMap.channel),specularMapUv:Fe&&v(_.specularMap.channel),specularColorMapUv:Ue&&v(_.specularColorMap.channel),specularIntensityMapUv:Ze&&v(_.specularIntensityMap.channel),transmissionMapUv:$&&v(_.transmissionMap.channel),thicknessMapUv:Te&&v(_.thicknessMap.channel),alphaMapUv:me&&v(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ee||E),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(q||me),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:G,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:F,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:q&&_.map.isVideoTexture===!0&&et.getTransfer(_.map.colorSpace)===ct,decodeVideoTextureEmissive:Xe&&_.emissiveMap.isVideoTexture===!0&&et.getTransfer(_.emissiveMap.colorSpace)===ct,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===st,flipSided:_.side===Xt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ye&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&_.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function h(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)b.push(T),b.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(M(b,_),y(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function M(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function y(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){let b=g[_.type],T;if(b){let I=Gn[b];T=fp.clone(I.uniforms)}else T=_.uniforms;return T}function z(_,b){let T;for(let I=0,U=d.length;I<U;I++){let Y=d[I];if(Y.cacheKey===b){T=Y,++T.usedTimes;break}}return T===void 0&&(T=new _v(i,b,_,s),d.push(T)),T}function R(_){if(--_.usedTimes===0){let b=d.indexOf(_);d[b]=d[d.length-1],d.pop(),_.destroy()}}function S(_){l.remove(_)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:x,acquireProgram:z,releaseProgram:R,releaseShaderCache:S,programs:d,dispose:P}}function wv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Sv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,u,m,g,v,p){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:u,material:m,groupOrder:g,renderOrder:f.renderOrder,z:v,group:p},i[e]=h):(h.id=f.id,h.object=f,h.geometry=u,h.material=m,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=v,h.group=p),e++,h}function a(f,u,m,g,v,p){let h=o(f,u,m,g,v,p);m.transmission>0?n.push(h):m.transparent===!0?r.push(h):t.push(h)}function l(f,u,m,g,v,p){let h=o(f,u,m,g,v,p);m.transmission>0?n.unshift(h):m.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,u){t.length>1&&t.sort(f||Sv),n.length>1&&n.sort(u||Hh),r.length>1&&r.sort(u||Hh)}function d(){for(let f=e,u=i.length;f<u;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:d,sort:c}}function Tv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Gh,i.set(n,[o])):r>=s.length?(o=new Gh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Av(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new Ie};break;case"SpotLight":t={position:new X,direction:new X,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function Ev(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Rv=0;function Cv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Iv(i){let e=new Av,t=Ev(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let r=new X,s=new We,o=new We;function a(c){let d=0,f=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let m=0,g=0,v=0,p=0,h=0,M=0,y=0,x=0,z=0,R=0,S=0;c.sort(Cv);for(let _=0,b=c.length;_<b;_++){let T=c[_],I=T.color,U=T.intensity,Y=T.distance,V=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=I.r*U,f+=I.g*U,u+=I.b*U;else if(T.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(T.sh.coefficients[B],U);S++}else if(T.isDirectionalLight){let B=e.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ue=T.shadow,W=t.get(T);W.shadowIntensity=ue.intensity,W.shadowBias=ue.bias,W.shadowNormalBias=ue.normalBias,W.shadowRadius=ue.radius,W.shadowMapSize=ue.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=T.shadow.matrix,M++}n.directional[m]=B,m++}else if(T.isSpotLight){let B=e.get(T);B.position.setFromMatrixPosition(T.matrixWorld),B.color.copy(I).multiplyScalar(U),B.distance=Y,B.coneCos=Math.cos(T.angle),B.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),B.decay=T.decay,n.spot[v]=B;let ue=T.shadow;if(T.map&&(n.spotLightMap[z]=T.map,z++,ue.updateMatrices(T),T.castShadow&&R++),n.spotLightMatrix[v]=ue.matrix,T.castShadow){let W=t.get(T);W.shadowIntensity=ue.intensity,W.shadowBias=ue.bias,W.shadowNormalBias=ue.normalBias,W.shadowRadius=ue.radius,W.shadowMapSize=ue.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=V,x++}v++}else if(T.isRectAreaLight){let B=e.get(T);B.color.copy(I).multiplyScalar(U),B.halfWidth.set(T.width*.5,0,0),B.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=B,p++}else if(T.isPointLight){let B=e.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),B.distance=T.distance,B.decay=T.decay,T.castShadow){let ue=T.shadow,W=t.get(T);W.shadowIntensity=ue.intensity,W.shadowBias=ue.bias,W.shadowNormalBias=ue.normalBias,W.shadowRadius=ue.radius,W.shadowMapSize=ue.mapSize,W.shadowCameraNear=ue.camera.near,W.shadowCameraFar=ue.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=T.shadow.matrix,y++}n.point[g]=B,g++}else if(T.isHemisphereLight){let B=e.get(T);B.skyColor.copy(T.color).multiplyScalar(U),B.groundColor.copy(T.groundColor).multiplyScalar(U),n.hemi[h]=B,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==p||P.hemiLength!==h||P.numDirectionalShadows!==M||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==z||P.numLightProbes!==S)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+z-R,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=S,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=p,P.hemiLength=h,P.numDirectionalShadows=M,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=z,P.numLightProbes=S,n.version=Rv++)}function l(c,d){let f=0,u=0,m=0,g=0,v=0,p=d.matrixWorldInverse;for(let h=0,M=c.length;h<M;h++){let y=c[h];if(y.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),f++}else if(y.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),u++}else if(y.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function Wh(i){let e=new Iv(i),t=[],n=[];function r(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Pv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Wh(i),e.set(r,[a])):s>=o.length?(a=new Wh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Vl=class extends Ii{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends Ii{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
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
}`;function Dv(i,e,t){let n=new _s,r=new He,s=new He,o=new Ge,a=new Vl({depthPacking:Sd}),l=new Hl,c={},d=t.maxTextureSize,f={[fi]:Xt,[Xt]:fi,[st]:st},u=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:zv,fragmentShader:Lv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let h=this.type;this.render=function(R,S,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let _=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ri),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=h!==li&&this.type===li,Y=h===li&&this.type!==li;for(let V=0,B=R.length;V<B;V++){let ue=R[V],W=ue.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let Z=W.getFrameExtents();if(r.multiply(Z),s.copy(W.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/Z.x),r.x=s.x*Z.x,W.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/Z.y),r.y=s.y*Z.y,W.mapSize.y=s.y)),W.map===null||U===!0||Y===!0){let re=this.type!==li?{minFilter:xn,magFilter:xn}:{};W.map!==null&&W.map.dispose(),W.map=new nn(r.x,r.y,re),W.map.texture.name=ue.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let j=W.getViewportCount();for(let re=0;re<j;re++){let F=W.getViewport(re);o.set(s.x*F.x,s.y*F.y,s.x*F.z,s.y*F.w),I.viewport(o),W.updateMatrices(ue,re),n=W.getFrustum(),x(S,P,W.camera,ue,this.type)}W.isPointLightShadow!==!0&&this.type===li&&M(W,P),W.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(_,b,T)};function M(R,S){let P=e.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new nn(r.x,r.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(S,null,P,u,v,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(S,null,P,m,v,null)}function y(R,S,P,_){let b=null,T=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)b=T;else if(b=P.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let I=b.uuid,U=S.uuid,Y=c[I];Y===void 0&&(Y={},c[I]=Y);let V=Y[U];V===void 0&&(V=b.clone(),Y[U]=V,S.addEventListener("dispose",z)),b=V}if(b.visible=S.visible,b.wireframe=S.wireframe,_===li?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:f[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=i.properties.get(b);I.light=P}return b}function x(R,S,P,_,b){if(R.visible===!1)return;if(R.layers.test(S.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===li)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);let U=e.update(R),Y=R.material;if(Array.isArray(Y)){let V=U.groups;for(let B=0,ue=V.length;B<ue;B++){let W=V[B],Z=Y[W.materialIndex];if(Z&&Z.visible){let j=y(R,Z,_,b);R.onBeforeShadow(i,R,S,P,U,j,W),i.renderBufferDirect(P,null,U,j,R,W),R.onAfterShadow(i,R,S,P,U,j,W)}}}else if(Y.visible){let V=y(R,Y,_,b);R.onBeforeShadow(i,R,S,P,U,V,null),i.renderBufferDirect(P,null,U,V,R,null),R.onAfterShadow(i,R,S,P,U,V,null)}}let I=R.children;for(let U=0,Y=I.length;U<Y;U++)x(I[U],S,P,_,b)}function z(R){R.target.removeEventListener("dispose",z);for(let P in c){let _=c[P],b=R.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}var Fv={[qo]:$o,[Yo]:Jo,[Zo]:jo,[Ar]:Ko,[$o]:qo,[Jo]:Yo,[jo]:Zo,[Ko]:Ar};function Uv(i,e){function t(){let $=!1,Te=new Ge,ae=null,me=new Ge(0,0,0,0);return{setMask:function(Ce){ae!==Ce&&!$&&(i.colorMask(Ce,Ce,Ce,Ce),ae=Ce)},setLocked:function(Ce){$=Ce},setClear:function(Ce,Pe,Ye,ht,Ht){Ht===!0&&(Ce*=ht,Pe*=ht,Ye*=ht),Te.set(Ce,Pe,Ye,ht),me.equals(Te)===!1&&(i.clearColor(Ce,Pe,Ye,ht),me.copy(Te))},reset:function(){$=!1,ae=null,me.set(-1,0,0,0)}}}function n(){let $=!1,Te=!1,ae=null,me=null,Ce=null;return{setReversed:function(Pe){if(Te!==Pe){let Ye=e.get("EXT_clip_control");Te?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);let ht=Ce;Ce=null,this.setClear(ht)}Te=Pe},getReversed:function(){return Te},setTest:function(Pe){Pe?A(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(Pe){ae!==Pe&&!$&&(i.depthMask(Pe),ae=Pe)},setFunc:function(Pe){if(Te&&(Pe=Fv[Pe]),me!==Pe){switch(Pe){case qo:i.depthFunc(i.NEVER);break;case $o:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Pe}},setLocked:function(Pe){$=Pe},setClear:function(Pe){Ce!==Pe&&(Te&&(Pe=1-Pe),i.clearDepth(Pe),Ce=Pe)},reset:function(){$=!1,ae=null,me=null,Ce=null,Te=!1}}}function r(){let $=!1,Te=null,ae=null,me=null,Ce=null,Pe=null,Ye=null,ht=null,Ht=null;return{setTest:function(ot){$||(ot?A(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(ot){Te!==ot&&!$&&(i.stencilMask(ot),Te=ot)},setFunc:function(ot,Cn,ti){(ae!==ot||me!==Cn||Ce!==ti)&&(i.stencilFunc(ot,Cn,ti),ae=ot,me=Cn,Ce=ti)},setOp:function(ot,Cn,ti){(Pe!==ot||Ye!==Cn||ht!==ti)&&(i.stencilOp(ot,Cn,ti),Pe=ot,Ye=Cn,ht=ti)},setLocked:function(ot){$=ot},setClear:function(ot){Ht!==ot&&(i.clearStencil(ot),Ht=ot)},reset:function(){$=!1,Te=null,ae=null,me=null,Ce=null,Pe=null,Ye=null,ht=null,Ht=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,d={},f={},u=new WeakMap,m=[],g=null,v=!1,p=null,h=null,M=null,y=null,x=null,z=null,R=null,S=new Ie(0,0,0),P=0,_=!1,b=null,T=null,I=null,U=null,Y=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ue=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=ue>=1):W.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=ue>=2);let Z=null,j={},re=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),O=new Ge().fromArray(re),k=new Ge().fromArray(F);function ne($,Te,ae,me){let Ce=new Uint8Array(4),Pe=i.createTexture();i.bindTexture($,Pe),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ae;Ye++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(Te+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Pe}let se={};se[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),A(i.DEPTH_TEST),o.setFunc(Ar),Se(!1),Ee(qc),A(i.CULL_FACE),D(Ri);function A($){d[$]!==!0&&(i.enable($),d[$]=!0)}function G($){d[$]!==!1&&(i.disable($),d[$]=!1)}function w($,Te){return f[$]!==Te?(i.bindFramebuffer($,Te),f[$]=Te,$===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Te),$===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function te($,Te){let ae=m,me=!1;if($){ae=u.get(Te),ae===void 0&&(ae=[],u.set(Te,ae));let Ce=$.textures;if(ae.length!==Ce.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,Ye=Ce.length;Pe<Ye;Pe++)ae[Pe]=i.COLOR_ATTACHMENT0+Pe;ae.length=Ce.length,me=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,me=!0);me&&i.drawBuffers(ae)}function q($){return g!==$?(i.useProgram($),g=$,!0):!1}let oe={[ci]:i.FUNC_ADD,[Jf]:i.FUNC_SUBTRACT,[jf]:i.FUNC_REVERSE_SUBTRACT};oe[Qf]=i.MIN,oe[ed]=i.MAX;let fe={[td]:i.ZERO,[kn]:i.ONE,[nd]:i.SRC_COLOR,[Xo]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[rd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[_n]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[sd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function D($,Te,ae,me,Ce,Pe,Ye,ht,Ht,ot){if($===Ri){v===!0&&(G(i.BLEND),v=!1);return}if(v===!1&&(A(i.BLEND),v=!0),$!==Nn){if($!==p||ot!==_){if((h!==ci||x!==ci)&&(i.blendEquation(i.FUNC_ADD),h=ci,x=ci),ot)switch($){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}M=null,y=null,z=null,R=null,S.set(0,0,0),P=0,p=$,_=ot}return}Ce=Ce||Te,Pe=Pe||ae,Ye=Ye||me,(Te!==h||Ce!==x)&&(i.blendEquationSeparate(oe[Te],oe[Ce]),h=Te,x=Ce),(ae!==M||me!==y||Pe!==z||Ye!==R)&&(i.blendFuncSeparate(fe[ae],fe[me],fe[Pe],fe[Ye]),M=ae,y=me,z=Pe,R=Ye),(ht.equals(S)===!1||Ht!==P)&&(i.blendColor(ht.r,ht.g,ht.b,Ht),S.copy(ht),P=Ht),p=$,_=!1}function Re($,Te){$.side===st?G(i.CULL_FACE):A(i.CULL_FACE);let ae=$.side===Xt;Te&&(ae=!ae),Se(ae),$.blending===Mr&&$.transparent===!1?D(Ri):D($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),s.setMask($.colorWrite);let me=$.stencilWrite;a.setTest(me),me&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Xe($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?A(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se($){b!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),b=$)}function Ee($){$!==Yf?(A(i.CULL_FACE),$!==T&&($===qc?i.cullFace(i.BACK):$===Zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),T=$}function be($){$!==I&&(B&&i.lineWidth($),I=$)}function Xe($,Te,ae){$?(A(i.POLYGON_OFFSET_FILL),(U!==Te||Y!==ae)&&(i.polygonOffset(Te,ae),U=Te,Y=ae)):G(i.POLYGON_OFFSET_FILL)}function _e($){$?A(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function L($){$===void 0&&($=i.TEXTURE0+V-1),Z!==$&&(i.activeTexture($),Z=$)}function E($,Te,ae){ae===void 0&&(Z===null?ae=i.TEXTURE0+V-1:ae=Z);let me=j[ae];me===void 0&&(me={type:void 0,texture:void 0},j[ae]=me),(me.type!==$||me.texture!==Te)&&(Z!==ae&&(i.activeTexture(ae),Z=ae),i.bindTexture($,Te||se[$]),me.type=$,me.texture=Te)}function Q(){let $=j[Z];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function pe(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function de(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function N(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ee(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function we(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function he(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function H(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ye(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Me($){O.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),O.copy($))}function xe($){k.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),k.copy($))}function Fe($,Te){let ae=c.get(Te);ae===void 0&&(ae=new WeakMap,c.set(Te,ae));let me=ae.get($);me===void 0&&(me=i.getUniformBlockIndex(Te,$.name),ae.set($,me))}function Ue($,Te){let me=c.get(Te).get($);l.get(Te)!==me&&(i.uniformBlockBinding(Te,me,$.__bindingPointIndex),l.set(Te,me))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Z=null,j={},f={},u=new WeakMap,m=[],g=null,v=!1,p=null,h=null,M=null,y=null,x=null,z=null,R=null,S=new Ie(0,0,0),P=0,_=!1,b=null,T=null,I=null,U=null,Y=null,O.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:A,disable:G,bindFramebuffer:w,drawBuffers:te,useProgram:q,setBlending:D,setMaterial:Re,setFlipSided:Se,setCullFace:Ee,setLineWidth:be,setPolygonOffset:Xe,setScissorTest:_e,activeTexture:L,bindTexture:E,unbindTexture:Q,compressedTexImage2D:pe,compressedTexImage3D:ge,texImage2D:H,texImage3D:ye,updateUBOMapping:Fe,uniformBlockBinding:Ue,texStorage2D:we,texStorage3D:he,texSubImage2D:de,texSubImage3D:N,compressedTexSubImage2D:ee,compressedTexSubImage3D:ie,scissor:Me,viewport:xe,reset:Ze}}function Xh(i,e,t,n){let r=Nv(n);switch(t){case fu:return i*e;case pu:return i*e;case mu:return i*e*2;case fc:return i*e/r.components*r.byteLength;case dc:return i*e/r.components*r.byteLength;case gu:return i*e*2/r.components*r.byteLength;case pc:return i*e*2/r.components*r.byteLength;case du:return i*e*3/r.components*r.byteLength;case Ot:return i*e*4/r.components*r.byteLength;case mc:return i*e*4/r.components*r.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:case rl:return Math.max(i,16)*Math.max(e,8)/4;case tl:case il:return Math.max(i,8)*Math.max(e,8)/2;case sl:case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ma:case Ml:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vu:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Tl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nv(i){switch(i){case bn:case cu:return{byteLength:1,components:1};case ms:case hu:case pi:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case di:case cc:case Qt:return{byteLength:4,components:1};case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function kv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,d=new WeakMap,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return m?new OffscreenCanvas(L,E):vs("canvas")}function v(L,E,Q){let pe=1,ge=_e(L);if((ge.width>Q||ge.height>Q)&&(pe=Q/Math.max(ge.width,ge.height)),pe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let de=Math.floor(pe*ge.width),N=Math.floor(pe*ge.height);f===void 0&&(f=g(de,N));let ee=E?g(de,N):f;return ee.width=de,ee.height=N,ee.getContext("2d").drawImage(L,0,0,de,N),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+de+"x"+N+")."),ee}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),L;return L}function p(L){return L.generateMipmaps}function h(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,E,Q,pe,ge=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let de=E;if(E===i.RED&&(Q===i.FLOAT&&(de=i.R32F),Q===i.HALF_FLOAT&&(de=i.R16F),Q===i.UNSIGNED_BYTE&&(de=i.R8)),E===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(de=i.R8UI),Q===i.UNSIGNED_SHORT&&(de=i.R16UI),Q===i.UNSIGNED_INT&&(de=i.R32UI),Q===i.BYTE&&(de=i.R8I),Q===i.SHORT&&(de=i.R16I),Q===i.INT&&(de=i.R32I)),E===i.RG&&(Q===i.FLOAT&&(de=i.RG32F),Q===i.HALF_FLOAT&&(de=i.RG16F),Q===i.UNSIGNED_BYTE&&(de=i.RG8)),E===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(de=i.RG8UI),Q===i.UNSIGNED_SHORT&&(de=i.RG16UI),Q===i.UNSIGNED_INT&&(de=i.RG32UI),Q===i.BYTE&&(de=i.RG8I),Q===i.SHORT&&(de=i.RG16I),Q===i.INT&&(de=i.RG32I)),E===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(de=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(de=i.RGB16UI),Q===i.UNSIGNED_INT&&(de=i.RGB32UI),Q===i.BYTE&&(de=i.RGB8I),Q===i.SHORT&&(de=i.RGB16I),Q===i.INT&&(de=i.RGB32I)),E===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),Q===i.UNSIGNED_INT&&(de=i.RGBA32UI),Q===i.BYTE&&(de=i.RGBA8I),Q===i.SHORT&&(de=i.RGBA16I),Q===i.INT&&(de=i.RGBA32I)),E===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),E===i.RGBA){let N=ge?Ua:et.getTransfer(pe);Q===i.FLOAT&&(de=i.RGBA32F),Q===i.HALF_FLOAT&&(de=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(de=N===ct?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function x(L,E){let Q;return L?E===null||E===di||E===Cr?Q=i.DEPTH24_STENCIL8:E===Qt?Q=i.DEPTH32F_STENCIL8:E===ms&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===di||E===Cr?Q=i.DEPTH_COMPONENT24:E===Qt?Q=i.DEPTH_COMPONENT32F:E===ms&&(Q=i.DEPTH_COMPONENT16),Q}function z(L,E){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==xn&&L.minFilter!==_t?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function R(L){let E=L.target;E.removeEventListener("dispose",R),P(E),E.isVideoTexture&&d.delete(E)}function S(L){let E=L.target;E.removeEventListener("dispose",S),b(E)}function P(L){let E=n.get(L);if(E.__webglInit===void 0)return;let Q=L.source,pe=u.get(Q);if(pe){let ge=pe[E.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&_(L),Object.keys(pe).length===0&&u.delete(Q)}n.remove(L)}function _(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let Q=L.source,pe=u.get(Q);delete pe[E.__cacheKey],o.memory.textures--}function b(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(E.__webglFramebuffer[pe]))for(let ge=0;ge<E.__webglFramebuffer[pe].length;ge++)i.deleteFramebuffer(E.__webglFramebuffer[pe][ge]);else i.deleteFramebuffer(E.__webglFramebuffer[pe]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[pe])}else{if(Array.isArray(E.__webglFramebuffer))for(let pe=0;pe<E.__webglFramebuffer.length;pe++)i.deleteFramebuffer(E.__webglFramebuffer[pe]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let pe=0;pe<E.__webglColorRenderbuffer.length;pe++)E.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[pe]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Q=L.textures;for(let pe=0,ge=Q.length;pe<ge;pe++){let de=n.get(Q[pe]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),n.remove(Q[pe])}n.remove(L)}let T=0;function I(){T=0}function U(){let L=T;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),T+=1,L}function Y(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function V(L,E){let Q=n.get(L);if(L.isVideoTexture&&be(L),L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){let pe=L.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(Q,L,E);return}}t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+E)}function B(L,E){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){k(Q,L,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+E)}function ue(L,E){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){k(Q,L,E);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+E)}function W(L,E){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){ne(Q,L,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+E)}let Z={[en]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[ps]:i.MIRRORED_REPEAT},j={[xn]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[Os]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[Pt]:i.LINEAR_MIPMAP_LINEAR},re={[Ad]:i.NEVER,[zd]:i.ALWAYS,[Ed]:i.LESS,[yu]:i.LEQUAL,[Rd]:i.EQUAL,[Pd]:i.GEQUAL,[Cd]:i.GREATER,[Id]:i.NOTEQUAL};function F(L,E){if(E.type===Qt&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===_t||E.magFilter===fo||E.magFilter===Os||E.magFilter===Pt||E.minFilter===_t||E.minFilter===fo||E.minFilter===Os||E.minFilter===Pt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Z[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Z[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Z[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,j[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,j[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,re[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===xn||E.minFilter!==Os&&E.minFilter!==Pt||E.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function O(L,E){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",R));let pe=E.source,ge=u.get(pe);ge===void 0&&(ge={},u.set(pe,ge));let de=Y(E);if(de!==L.__cacheKey){ge[de]===void 0&&(ge[de]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ge[de].usedTimes++;let N=ge[L.__cacheKey];N!==void 0&&(ge[L.__cacheKey].usedTimes--,N.usedTimes===0&&_(E)),L.__cacheKey=de,L.__webglTexture=ge[de].texture}return Q}function k(L,E,Q){let pe=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pe=i.TEXTURE_3D);let ge=O(L,E),de=E.source;t.bindTexture(pe,L.__webglTexture,i.TEXTURE0+Q);let N=n.get(de);if(de.version!==N.__version||ge===!0){t.activeTexture(i.TEXTURE0+Q);let ee=et.getPrimaries(et.workingColorSpace),ie=E.colorSpace===vn?null:et.getPrimaries(E.colorSpace),we=E.colorSpace===vn||ee===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let he=v(E.image,!1,r.maxTextureSize);he=Xe(E,he);let H=s.convert(E.format,E.colorSpace),ye=s.convert(E.type),Me=y(E.internalFormat,H,ye,E.colorSpace,E.isVideoTexture);F(pe,E);let xe,Fe=E.mipmaps,Ue=E.isVideoTexture!==!0,Ze=N.__version===void 0||ge===!0,$=de.dataReady,Te=z(E,he);if(E.isDepthTexture)Me=x(E.format===Ir,E.type),Ze&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,Me,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Me,he.width,he.height,0,H,ye,null));else if(E.isDataTexture)if(Fe.length>0){Ue&&Ze&&t.texStorage2D(i.TEXTURE_2D,Te,Me,Fe[0].width,Fe[0].height);for(let ae=0,me=Fe.length;ae<me;ae++)xe=Fe[ae],Ue?$&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,xe.width,xe.height,H,ye,xe.data):t.texImage2D(i.TEXTURE_2D,ae,Me,xe.width,xe.height,0,H,ye,xe.data);E.generateMipmaps=!1}else Ue?(Ze&&t.texStorage2D(i.TEXTURE_2D,Te,Me,he.width,he.height),$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,H,ye,he.data)):t.texImage2D(i.TEXTURE_2D,0,Me,he.width,he.height,0,H,ye,he.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ue&&Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Me,Fe[0].width,Fe[0].height,he.depth);for(let ae=0,me=Fe.length;ae<me;ae++)if(xe=Fe[ae],E.format!==Ot)if(H!==null)if(Ue){if($)if(E.layerUpdates.size>0){let Ce=Xh(xe.width,xe.height,E.format,E.type);for(let Pe of E.layerUpdates){let Ye=xe.data.subarray(Pe*Ce/xe.data.BYTES_PER_ELEMENT,(Pe+1)*Ce/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Pe,xe.width,xe.height,1,H,Ye)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,xe.width,xe.height,he.depth,H,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Me,xe.width,xe.height,he.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?$&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,xe.width,xe.height,he.depth,H,ye,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Me,xe.width,xe.height,he.depth,0,H,ye,xe.data)}else{Ue&&Ze&&t.texStorage2D(i.TEXTURE_2D,Te,Me,Fe[0].width,Fe[0].height);for(let ae=0,me=Fe.length;ae<me;ae++)xe=Fe[ae],E.format!==Ot?H!==null?Ue?$&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,xe.width,xe.height,H,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Me,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?$&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,xe.width,xe.height,H,ye,xe.data):t.texImage2D(i.TEXTURE_2D,ae,Me,xe.width,xe.height,0,H,ye,xe.data)}else if(E.isDataArrayTexture)if(Ue){if(Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Me,he.width,he.height,he.depth),$)if(E.layerUpdates.size>0){let ae=Xh(he.width,he.height,E.format,E.type);for(let me of E.layerUpdates){let Ce=he.data.subarray(me*ae/he.data.BYTES_PER_ELEMENT,(me+1)*ae/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,he.width,he.height,1,H,ye,Ce)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,H,ye,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,he.width,he.height,he.depth,0,H,ye,he.data);else if(E.isData3DTexture)Ue?(Ze&&t.texStorage3D(i.TEXTURE_3D,Te,Me,he.width,he.height,he.depth),$&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,H,ye,he.data)):t.texImage3D(i.TEXTURE_3D,0,Me,he.width,he.height,he.depth,0,H,ye,he.data);else if(E.isFramebufferTexture){if(Ze)if(Ue)t.texStorage2D(i.TEXTURE_2D,Te,Me,he.width,he.height);else{let ae=he.width,me=he.height;for(let Ce=0;Ce<Te;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Me,ae,me,0,H,ye,null),ae>>=1,me>>=1}}else if(Fe.length>0){if(Ue&&Ze){let ae=_e(Fe[0]);t.texStorage2D(i.TEXTURE_2D,Te,Me,ae.width,ae.height)}for(let ae=0,me=Fe.length;ae<me;ae++)xe=Fe[ae],Ue?$&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,H,ye,xe):t.texImage2D(i.TEXTURE_2D,ae,Me,H,ye,xe);E.generateMipmaps=!1}else if(Ue){if(Ze){let ae=_e(he);t.texStorage2D(i.TEXTURE_2D,Te,Me,ae.width,ae.height)}$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,H,ye,he)}else t.texImage2D(i.TEXTURE_2D,0,Me,H,ye,he);p(E)&&h(pe),N.__version=de.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ne(L,E,Q){if(E.image.length!==6)return;let pe=O(L,E),ge=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Q);let de=n.get(ge);if(ge.version!==de.__version||pe===!0){t.activeTexture(i.TEXTURE0+Q);let N=et.getPrimaries(et.workingColorSpace),ee=E.colorSpace===vn?null:et.getPrimaries(E.colorSpace),ie=E.colorSpace===vn||N===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let we=E.isCompressedTexture||E.image[0].isCompressedTexture,he=E.image[0]&&E.image[0].isDataTexture,H=[];for(let me=0;me<6;me++)!we&&!he?H[me]=v(E.image[me],!0,r.maxCubemapSize):H[me]=he?E.image[me].image:E.image[me],H[me]=Xe(E,H[me]);let ye=H[0],Me=s.convert(E.format,E.colorSpace),xe=s.convert(E.type),Fe=y(E.internalFormat,Me,xe,E.colorSpace),Ue=E.isVideoTexture!==!0,Ze=de.__version===void 0||pe===!0,$=ge.dataReady,Te=z(E,ye);F(i.TEXTURE_CUBE_MAP,E);let ae;if(we){Ue&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Fe,ye.width,ye.height);for(let me=0;me<6;me++){ae=H[me].mipmaps;for(let Ce=0;Ce<ae.length;Ce++){let Pe=ae[Ce];E.format!==Ot?Me!==null?Ue?$&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ce,0,0,Pe.width,Pe.height,Me,Pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ce,Fe,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ce,0,0,Pe.width,Pe.height,Me,xe,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ce,Fe,Pe.width,Pe.height,0,Me,xe,Pe.data)}}}else{if(ae=E.mipmaps,Ue&&Ze){ae.length>0&&Te++;let me=_e(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Fe,me.width,me.height)}for(let me=0;me<6;me++)if(he){Ue?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,H[me].width,H[me].height,Me,xe,H[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Fe,H[me].width,H[me].height,0,Me,xe,H[me].data);for(let Ce=0;Ce<ae.length;Ce++){let Ye=ae[Ce].image[me].image;Ue?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ce+1,0,0,Ye.width,Ye.height,Me,xe,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ce+1,Fe,Ye.width,Ye.height,0,Me,xe,Ye.data)}}else{Ue?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Me,xe,H[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Fe,Me,xe,H[me]);for(let Ce=0;Ce<ae.length;Ce++){let Pe=ae[Ce];Ue?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ce+1,0,0,Me,xe,Pe.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ce+1,Fe,Me,xe,Pe.image[me])}}}p(E)&&h(i.TEXTURE_CUBE_MAP),de.__version=ge.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function se(L,E,Q,pe,ge,de){let N=s.convert(Q.format,Q.colorSpace),ee=s.convert(Q.type),ie=y(Q.internalFormat,N,ee,Q.colorSpace),we=n.get(E),he=n.get(Q);if(he.__renderTarget=E,!we.__hasExternalTextures){let H=Math.max(1,E.width>>de),ye=Math.max(1,E.height>>de);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,de,ie,H,ye,E.depth,0,N,ee,null):t.texImage2D(ge,de,ie,H,ye,0,N,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Ee(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ge,he.__webglTexture,0,Se(E)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,ge,he.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function A(L,E,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let pe=E.depthTexture,ge=pe&&pe.isDepthTexture?pe.type:null,de=x(E.stencilBuffer,ge),N=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=Se(E);Ee(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,de,E.width,E.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,de,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,de,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,L)}else{let pe=E.textures;for(let ge=0;ge<pe.length;ge++){let de=pe[ge],N=s.convert(de.format,de.colorSpace),ee=s.convert(de.type),ie=y(de.internalFormat,N,ee,de.colorSpace),we=Se(E);Q&&Ee(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,ie,E.width,E.height):Ee(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,ie,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ie,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function G(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=n.get(E.depthTexture);pe.__renderTarget=E,(!pe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);let ge=pe.__webglTexture,de=Se(E);if(E.depthTexture.format===wr)Ee(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(E.depthTexture.format===Ir)Ee(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function w(L){let E=n.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let pe=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pe){let ge=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pe.removeEventListener("dispose",ge)};pe.addEventListener("dispose",ge),E.__depthDisposeCallback=ge}E.__boundDepthTexture=pe}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");G(E.__webglFramebuffer,L)}else if(Q){E.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[pe]),E.__webglDepthbuffer[pe]===void 0)E.__webglDepthbuffer[pe]=i.createRenderbuffer(),A(E.__webglDepthbuffer[pe],L,!1);else{let ge=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,de)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),A(E.__webglDepthbuffer,L,!1);else{let pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(L,E,Q){let pe=n.get(L);E!==void 0&&se(pe.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&w(L)}function q(L){let E=L.texture,Q=n.get(L),pe=n.get(E);L.addEventListener("dispose",S);let ge=L.textures,de=L.isWebGLCubeRenderTarget===!0,N=ge.length>1;if(N||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=E.version,o.memory.textures++),de){Q.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(E.mipmaps&&E.mipmaps.length>0){Q.__webglFramebuffer[ee]=[];for(let ie=0;ie<E.mipmaps.length;ie++)Q.__webglFramebuffer[ee][ie]=i.createFramebuffer()}else Q.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ee=0;ee<E.mipmaps.length;ee++)Q.__webglFramebuffer[ee]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(N)for(let ee=0,ie=ge.length;ee<ie;ee++){let we=n.get(ge[ee]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Ee(L)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ee=0;ee<ge.length;ee++){let ie=ge[ee];Q.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[ee]);let we=s.convert(ie.format,ie.colorSpace),he=s.convert(ie.type),H=y(ie.internalFormat,we,he,ie.colorSpace,L.isXRRenderTarget===!0),ye=Se(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,H,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),A(Q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),F(i.TEXTURE_CUBE_MAP,E);for(let ee=0;ee<6;ee++)if(E.mipmaps&&E.mipmaps.length>0)for(let ie=0;ie<E.mipmaps.length;ie++)se(Q.__webglFramebuffer[ee][ie],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else se(Q.__webglFramebuffer[ee],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);p(E)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(N){for(let ee=0,ie=ge.length;ee<ie;ee++){let we=ge[ee],he=n.get(we);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),F(i.TEXTURE_2D,we),se(Q.__webglFramebuffer,L,we,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,0),p(we)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ee=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,pe.__webglTexture),F(ee,E),E.mipmaps&&E.mipmaps.length>0)for(let ie=0;ie<E.mipmaps.length;ie++)se(Q.__webglFramebuffer[ie],L,E,i.COLOR_ATTACHMENT0,ee,ie);else se(Q.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,ee,0);p(E)&&h(ee),t.unbindTexture()}L.depthBuffer&&w(L)}function oe(L){let E=L.textures;for(let Q=0,pe=E.length;Q<pe;Q++){let ge=E[Q];if(p(ge)){let de=M(L),N=n.get(ge).__webglTexture;t.bindTexture(de,N),h(de),t.unbindTexture()}}}let fe=[],D=[];function Re(L){if(L.samples>0){if(Ee(L)===!1){let E=L.textures,Q=L.width,pe=L.height,ge=i.COLOR_BUFFER_BIT,de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=n.get(L),ee=E.length>1;if(ee)for(let ie=0;ie<E.length;ie++)t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,N.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,N.__webglFramebuffer);for(let ie=0;ie<E.length;ie++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,N.__webglColorRenderbuffer[ie]);let we=n.get(E[ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,Q,pe,0,0,Q,pe,ge,i.NEAREST),l===!0&&(fe.length=0,D.length=0,fe.push(i.COLOR_ATTACHMENT0+ie),L.depthBuffer&&L.resolveDepthBuffer===!1&&(fe.push(de),D.push(de),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ie=0;ie<E.length;ie++){t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,N.__webglColorRenderbuffer[ie]);let we=n.get(E[ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,N.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Se(L){return Math.min(r.maxSamples,L.samples)}function Ee(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function be(L){let E=o.render.frame;d.get(L)!==E&&(d.set(L,E),L.update())}function Xe(L,E){let Q=L.colorSpace,pe=L.format,ge=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==Nr&&Q!==vn&&(et.getTransfer(Q)===ct?(pe!==Ot||ge!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),E}function _e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=ue,this.setTextureCube=W,this.rebindTextures=te,this.setupRenderTarget=q,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=w,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Ee}function Ov(i,e){function t(n,r=vn){let s,o=et.getTransfer(r);if(n===bn)return i.UNSIGNED_BYTE;if(n===hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.BYTE;if(n===hu)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===cc)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Qt)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===fu)return i.ALPHA;if(n===du)return i.RGB;if(n===Ot)return i.RGBA;if(n===pu)return i.LUMINANCE;if(n===mu)return i.LUMINANCE_ALPHA;if(n===wr)return i.DEPTH_COMPONENT;if(n===Ir)return i.DEPTH_STENCIL;if(n===fc)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===gu)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===ua||n===fa||n===da||n===pa)if(o===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===nl||n===il||n===rl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===al||n===ol)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===sl||n===al)return o===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ol)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===vl||n===xl||n===yl||n===_l||n===bl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ll)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===Ml||n===wl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ma)return o===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vu||n===Sl||n===Tl||n===Al)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ma)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Gl=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ei=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bv={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),h=this._getHandJoint(c,v);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`,Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new tn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qe({vertexShader:Vv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xl=class extends Ci{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,f=null,u=null,m=null,g=null,v=new Wl,p=t.getContextAttributes(),h=null,M=null,y=[],x=[],z=new He,R=null,S=new kt;S.viewport=new Ge;let P=new kt;P.viewport=new Ge;let _=[S,P],b=new Gl,T=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ne=y[k];return ne===void 0&&(ne=new ds,y[k]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(k){let ne=y[k];return ne===void 0&&(ne=new ds,y[k]=ne),ne.getGripSpace()},this.getHand=function(k){let ne=y[k];return ne===void 0&&(ne=new ds,y[k]=ne),ne.getHandSpace()};function U(k){let ne=x.indexOf(k.inputSource);if(ne===-1)return;let se=y[ne];se!==void 0&&(se.update(k.inputSource,k.frame,c||o),se.dispatchEvent({type:k.type,data:k.inputSource}))}function Y(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",V);for(let k=0;k<y.length;k++){let ne=x[k];ne!==null&&(x[k]=null,y[k].disconnect(ne))}T=null,I=null,v.reset(),e.setRenderTarget(h),m=null,u=null,f=null,r=null,M=null,O.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",V),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(z),r.renderState.layers===void 0){let ne={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new nn(m.framebufferWidth,m.framebufferHeight,{format:Ot,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ne=null,se=null,A=null;p.depth&&(A=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=p.stencil?Ir:wr,se=p.stencil?Cr:di);let G={colorFormat:t.RGBA8,depthFormat:A,scaleFactor:s};f=new XRWebGLBinding(r,t),u=f.createProjectionLayer(G),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new nn(u.textureWidth,u.textureHeight,{format:Ot,type:bn,depthTexture:new Lr(u.textureWidth,u.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),O.setContext(r),O.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(k){for(let ne=0;ne<k.removed.length;ne++){let se=k.removed[ne],A=x.indexOf(se);A>=0&&(x[A]=null,y[A].disconnect(se))}for(let ne=0;ne<k.added.length;ne++){let se=k.added[ne],A=x.indexOf(se);if(A===-1){for(let w=0;w<y.length;w++)if(w>=x.length){x.push(se),A=w;break}else if(x[w]===null){x[w]=se,A=w;break}if(A===-1)break}let G=y[A];G&&G.connect(se)}}let B=new X,ue=new X;function W(k,ne,se){B.setFromMatrixPosition(ne.matrixWorld),ue.setFromMatrixPosition(se.matrixWorld);let A=B.distanceTo(ue),G=ne.projectionMatrix.elements,w=se.projectionMatrix.elements,te=G[14]/(G[10]-1),q=G[14]/(G[10]+1),oe=(G[9]+1)/G[5],fe=(G[9]-1)/G[5],D=(G[8]-1)/G[0],Re=(w[8]+1)/w[0],Se=te*D,Ee=te*Re,be=A/(-D+Re),Xe=be*-D;if(ne.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Xe),k.translateZ(be),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),G[10]===-1)k.projectionMatrix.copy(ne.projectionMatrix),k.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let _e=te+be,L=q+be,E=Se-Xe,Q=Ee+(A-Xe),pe=oe*q/L*_e,ge=fe*q/L*_e;k.projectionMatrix.makePerspective(E,Q,pe,ge,_e,L),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Z(k,ne){ne===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ne.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let ne=k.near,se=k.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(se=v.depthFar)),b.near=P.near=S.near=ne,b.far=P.far=S.far=se,(T!==b.near||I!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,I=b.far),S.layers.mask=k.layers.mask|2,P.layers.mask=k.layers.mask|4,b.layers.mask=S.layers.mask|P.layers.mask;let A=k.parent,G=b.cameras;Z(b,A);for(let w=0;w<G.length;w++)Z(G[w],A);G.length===2?W(b,S,P):b.projectionMatrix.copy(S.projectionMatrix),j(k,b,A)};function j(k,ne,se){se===null?k.matrix.copy(ne.matrixWorld):(k.matrix.copy(se.matrixWorld),k.matrix.invert(),k.matrix.multiply(ne.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ne.projectionMatrix),k.projectionMatrixInverse.copy(ne.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=gs*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let re=null;function F(k,ne){if(d=ne.getViewerPose(c||o),g=ne,d!==null){let se=d.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let A=!1;se.length!==b.cameras.length&&(b.cameras.length=0,A=!0);for(let w=0;w<se.length;w++){let te=se[w],q=null;if(m!==null)q=m.getViewport(te);else{let fe=f.getViewSubImage(u,te);q=fe.viewport,w===0&&(e.setRenderTargetTextures(M,fe.colorTexture,u.ignoreDepthValues?void 0:fe.depthStencilTexture),e.setRenderTarget(M))}let oe=_[w];oe===void 0&&(oe=new kt,oe.layers.enable(w),oe.viewport=new Ge,_[w]=oe),oe.matrix.fromArray(te.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(te.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(q.x,q.y,q.width,q.height),w===0&&(b.matrix.copy(oe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),A===!0&&b.cameras.push(oe)}let G=r.enabledFeatures;if(G&&G.includes("depth-sensing")){let w=f.getDepthInformation(se[0]);w&&w.isValid&&w.texture&&v.init(e,w,r.renderState)}}for(let se=0;se<y.length;se++){let A=x[se],G=y[se];A!==null&&G!==void 0&&G.update(A,ne,c||o)}re&&re(k,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let O=new wu;O.setAnimationLoop(F),this.setAnimationLoop=function(k){re=k},this.dispose=function(){}}},Xi=new hn,Gv=new We;function Wv(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Mu(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,M,y,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),f(p,h)):h.isMeshPhongMaterial?(s(p,h),d(p,h)):h.isMeshStandardMaterial?(s(p,h),u(p,h),h.isMeshPhysicalMaterial&&m(p,h,x)):h.isMeshMatcapMaterial?(s(p,h),g(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),v(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?l(p,h,M,y):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Xt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Xt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let M=e.get(h),y=M.envMap,x=M.envMapRotation;y&&(p.envMap.value=y,Xi.copy(x),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),p.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(Xi)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,M,y){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*M,p.scale.value=y*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function d(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function u(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,M){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Xt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){let M=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Xv(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){let x=y.program;n.uniformBlockBinding(M,x)}function c(M,y){let x=r[M.id];x===void 0&&(g(M),x=d(M),r[M.id]=x,M.addEventListener("dispose",p));let z=y.program;n.updateUBOMapping(M,z);let R=e.render.frame;s[M.id]!==R&&(u(M),s[M.id]=R)}function d(M){let y=f();M.__bindingPointIndex=y;let x=i.createBuffer(),z=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,z,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let y=r[M.id],x=M.uniforms,z=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,S=x.length;R<S;R++){let P=Array.isArray(x[R])?x[R]:[x[R]];for(let _=0,b=P.length;_<b;_++){let T=P[_];if(m(T,R,_,z)===!0){let I=T.__offset,U=Array.isArray(T.value)?T.value:[T.value],Y=0;for(let V=0;V<U.length;V++){let B=U[V],ue=v(B);typeof B=="number"||typeof B=="boolean"?(T.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,I+Y,T.__data)):B.isMatrix3?(T.__data[0]=B.elements[0],T.__data[1]=B.elements[1],T.__data[2]=B.elements[2],T.__data[3]=0,T.__data[4]=B.elements[3],T.__data[5]=B.elements[4],T.__data[6]=B.elements[5],T.__data[7]=0,T.__data[8]=B.elements[6],T.__data[9]=B.elements[7],T.__data[10]=B.elements[8],T.__data[11]=0):(B.toArray(T.__data,Y),Y+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,y,x,z){let R=M.value,S=y+"_"+x;if(z[S]===void 0)return typeof R=="number"||typeof R=="boolean"?z[S]=R:z[S]=R.clone(),!0;{let P=z[S];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return z[S]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(M){let y=M.uniforms,x=0,z=16;for(let S=0,P=y.length;S<P;S++){let _=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,T=_.length;b<T;b++){let I=_[b],U=Array.isArray(I.value)?I.value:[I.value];for(let Y=0,V=U.length;Y<V;Y++){let B=U[Y],ue=v(B),W=x%z,Z=W%ue.boundary,j=W+Z;x+=Z,j!==0&&z-j<ue.storage&&(x+=z-j),I.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=ue.storage}}}let R=x%z;return R>0&&(x+=z-R),M.__size=x,M.__cache={},this}function v(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function p(M){let y=M.target;y.removeEventListener("dispose",p);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function h(){for(let M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var Sa=class{constructor(e={}){let{canvas:t=Zd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,h=null,M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=Wn,this.toneMappingExposure=1;let x=this,z=!1,R=0,S=0,P=null,_=-1,b=null,T=new Ge,I=new Ge,U=null,Y=new Ie(0),V=0,B=t.width,ue=t.height,W=1,Z=null,j=null,re=new Ge(0,0,B,ue),F=new Ge(0,0,B,ue),O=!1,k=new _s,ne=!1,se=!1,A=new We,G=new We,w=new X,te=new Ge,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function fe(){return P===null?W:1}let D=n;function Re(C,K){return t.getContext(C,K)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),D===null){let K="webgl2";if(D=Re(K,C),D===null)throw Re(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Se,Ee,be,Xe,_e,L,E,Q,pe,ge,de,N,ee,ie,we,he,H,ye,Me,xe,Fe,Ue,Ze,$;function Te(){Se=new o0(D),Se.init(),Ue=new Ov(D,Se),Ee=new t0(D,Se,e,Ue),be=new Uv(D,Se),Ee.reverseDepthBuffer&&u&&be.buffers.depth.setReversed(!0),Xe=new h0(D),_e=new wv,L=new kv(D,Se,be,_e,Ee,Ue,Xe),E=new i0(x),Q=new a0(x),pe=new vp(D),Ze=new Qg(D,pe),ge=new l0(D,pe,Xe,Ze),de=new f0(D,ge,pe,Xe),Me=new u0(D,Ee,L),he=new n0(_e),N=new Mv(x,E,Q,Se,Ee,Ze,he),ee=new Wv(x,_e),ie=new Tv,we=new Pv(Se),ye=new jg(x,E,Q,be,de,m,l),H=new Dv(x,de,Ee),$=new Xv(D,Xe,Ee,be),xe=new e0(D,Se,Xe),Fe=new c0(D,Se,Xe),Xe.programs=N.programs,x.capabilities=Ee,x.extensions=Se,x.properties=_e,x.renderLists=ie,x.shadowMap=H,x.state=be,x.info=Xe}Te();let ae=new Xl(x,D);this.xr=ae,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=Se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(B,ue,!1))},this.getSize=function(C){return C.set(B,ue)},this.setSize=function(C,K,le=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,ue=K,t.width=Math.floor(C*W),t.height=Math.floor(K*W),le===!0&&(t.style.width=C+"px",t.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(B*W,ue*W).floor()},this.setDrawingBufferSize=function(C,K,le){B=C,ue=K,W=le,t.width=Math.floor(C*le),t.height=Math.floor(K*le),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(re)},this.setViewport=function(C,K,le,ce){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,K,le,ce),be.viewport(T.copy(re).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(F)},this.setScissor=function(C,K,le,ce){C.isVector4?F.set(C.x,C.y,C.z,C.w):F.set(C,K,le,ce),be.scissor(I.copy(F).multiplyScalar(W).round())},this.getScissorTest=function(){return O},this.setScissorTest=function(C){be.setScissorTest(O=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){j=C},this.getClearColor=function(C){return C.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor.apply(ye,arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha.apply(ye,arguments)},this.clear=function(C=!0,K=!0,le=!0){let ce=0;if(C){let J=!1;if(P!==null){let Ae=P.texture.format;J=Ae===mc||Ae===pc||Ae===dc}if(J){let Ae=P.texture.type,De=Ae===bn||Ae===di||Ae===ms||Ae===Cr||Ae===hc||Ae===uc,Oe=ye.getClearColor(),ke=ye.getClearAlpha(),$e=Oe.r,Ke=Oe.g,Be=Oe.b;De?(g[0]=$e,g[1]=Ke,g[2]=Be,g[3]=ke,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=$e,v[1]=Ke,v[2]=Be,v[3]=ke,D.clearBufferiv(D.COLOR,0,v))}else ce|=D.COLOR_BUFFER_BIT}K&&(ce|=D.DEPTH_BUFFER_BIT),le&&(ce|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),ie.dispose(),we.dispose(),_e.dispose(),E.dispose(),Q.dispose(),de.dispose(),Ze.dispose(),$.dispose(),N.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",kc),ae.removeEventListener("sessionend",Oc),Oi.stop()};function me(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let C=Xe.autoReset,K=H.enabled,le=H.autoUpdate,ce=H.needsUpdate,J=H.type;Te(),Xe.autoReset=C,H.enabled=K,H.autoUpdate=le,H.needsUpdate=ce,H.type=J}function Pe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ye(C){let K=C.target;K.removeEventListener("dispose",Ye),ht(K)}function ht(C){Ht(C),_e.remove(C)}function Ht(C){let K=_e.get(C).programs;K!==void 0&&(K.forEach(function(le){N.releaseProgram(le)}),C.isShaderMaterial&&N.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,le,ce,J,Ae){K===null&&(K=q);let De=J.isMesh&&J.matrixWorld.determinant()<0,Oe=Xf(C,K,le,ce,J);be.setMaterial(ce,De);let ke=le.index,$e=1;if(ce.wireframe===!0){if(ke=ge.getWireframeAttribute(le),ke===void 0)return;$e=2}let Ke=le.drawRange,Be=le.attributes.position,tt=Ke.start*$e,ft=(Ke.start+Ke.count)*$e;Ae!==null&&(tt=Math.max(tt,Ae.start*$e),ft=Math.min(ft,(Ae.start+Ae.count)*$e)),ke!==null?(tt=Math.max(tt,0),ft=Math.min(ft,ke.count)):Be!=null&&(tt=Math.max(tt,0),ft=Math.min(ft,Be.count));let pt=ft-tt;if(pt<0||pt===1/0)return;Ze.setup(J,ce,Oe,le,ke);let ln,it=xe;if(ke!==null&&(ln=pe.get(ke),it=Fe,it.setIndex(ln)),J.isMesh)ce.wireframe===!0?(be.setLineWidth(ce.wireframeLinewidth*fe()),it.setMode(D.LINES)):it.setMode(D.TRIANGLES);else if(J.isLine){let Ve=ce.linewidth;Ve===void 0&&(Ve=1),be.setLineWidth(Ve*fe()),J.isLineSegments?it.setMode(D.LINES):J.isLineLoop?it.setMode(D.LINE_LOOP):it.setMode(D.LINE_STRIP)}else J.isPoints?it.setMode(D.POINTS):J.isSprite&&it.setMode(D.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)it.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))it.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ve=J._multiDrawStarts,ni=J._multiDrawCounts,rt=J._multiDrawCount,In=ke?pe.get(ke).bytesPerElement:1,sr=_e.get(ce).currentProgram.getUniforms();for(let pn=0;pn<rt;pn++)sr.setValue(D,"_gl_DrawID",pn),it.render(Ve[pn]/In,ni[pn])}else if(J.isInstancedMesh)it.renderInstances(tt,pt,J.count);else if(le.isInstancedBufferGeometry){let Ve=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,ni=Math.min(le.instanceCount,Ve);it.renderInstances(tt,pt,ni)}else it.render(tt,pt)};function ot(C,K,le){C.transparent===!0&&C.side===st&&C.forceSinglePass===!1?(C.side=Xt,C.needsUpdate=!0,ks(C,K,le),C.side=fi,C.needsUpdate=!0,ks(C,K,le),C.side=st):ks(C,K,le)}this.compile=function(C,K,le=null){le===null&&(le=C),h=we.get(le),h.init(K),y.push(h),le.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(h.pushLight(J),J.castShadow&&h.pushShadow(J))}),C!==le&&C.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(h.pushLight(J),J.castShadow&&h.pushShadow(J))}),h.setupLights();let ce=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ae=J.material;if(Ae)if(Array.isArray(Ae))for(let De=0;De<Ae.length;De++){let Oe=Ae[De];ot(Oe,le,J),ce.add(Oe)}else ot(Ae,le,J),ce.add(Ae)}),y.pop(),h=null,ce},this.compileAsync=function(C,K,le=null){let ce=this.compile(C,K,le);return new Promise(J=>{function Ae(){if(ce.forEach(function(De){let ke=_e.get(De).currentProgram;(ke===void 0||ke.isReady())&&ce.delete(De)}),ce.size===0){J(C);return}setTimeout(Ae,10)}Se.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Cn=null;function ti(C){Cn&&Cn(C)}function kc(){Oi.stop()}function Oc(){Oi.start()}let Oi=new wu;Oi.setAnimationLoop(ti),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(C){Cn=C,ae.setAnimationLoop(C),C===null?Oi.stop():Oi.start()},ae.addEventListener("sessionstart",kc),ae.addEventListener("sessionend",Oc),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(K),K=ae.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,K,P),h=we.get(C,y.length),h.init(K),y.push(h),G.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k.setFromProjectionMatrix(G),se=this.localClippingEnabled,ne=he.init(this.clippingPlanes,se),p=ie.get(C,M.length),p.init(),M.push(p),ae.enabled===!0&&ae.isPresenting===!0){let Ae=x.xr.getDepthSensingMesh();Ae!==null&&uo(Ae,K,-1/0,x.sortObjects)}uo(C,K,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Z,j),oe=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,oe&&ye.addToRenderList(p,C),this.info.render.frame++,ne===!0&&he.beginShadows();let le=h.state.shadowsArray;H.render(le,C,K),ne===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=p.opaque,J=p.transmissive;if(h.setupLights(),K.isArrayCamera){let Ae=K.cameras;if(J.length>0)for(let De=0,Oe=Ae.length;De<Oe;De++){let ke=Ae[De];Vc(ce,J,C,ke)}oe&&ye.render(C);for(let De=0,Oe=Ae.length;De<Oe;De++){let ke=Ae[De];Bc(p,C,ke,ke.viewport)}}else J.length>0&&Vc(ce,J,C,K),oe&&ye.render(C),Bc(p,C,K);P!==null&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(x,C,K),Ze.resetDefaultState(),_=-1,b=null,y.pop(),y.length>0?(h=y[y.length-1],ne===!0&&he.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function uo(C,K,le,ce){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)le=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)h.pushLight(C),C.castShadow&&h.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||k.intersectsSprite(C)){ce&&te.setFromMatrixPosition(C.matrixWorld).applyMatrix4(G);let De=de.update(C),Oe=C.material;Oe.visible&&p.push(C,De,Oe,le,te.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||k.intersectsObject(C))){let De=de.update(C),Oe=C.material;if(ce&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),te.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),te.copy(De.boundingSphere.center)),te.applyMatrix4(C.matrixWorld).applyMatrix4(G)),Array.isArray(Oe)){let ke=De.groups;for(let $e=0,Ke=ke.length;$e<Ke;$e++){let Be=ke[$e],tt=Oe[Be.materialIndex];tt&&tt.visible&&p.push(C,De,tt,le,te.z,Be)}}else Oe.visible&&p.push(C,De,Oe,le,te.z,null)}}let Ae=C.children;for(let De=0,Oe=Ae.length;De<Oe;De++)uo(Ae[De],K,le,ce)}function Bc(C,K,le,ce){let J=C.opaque,Ae=C.transmissive,De=C.transparent;h.setupLightsView(le),ne===!0&&he.setGlobalState(x.clippingPlanes,le),ce&&be.viewport(T.copy(ce)),J.length>0&&Ns(J,K,le),Ae.length>0&&Ns(Ae,K,le),De.length>0&&Ns(De,K,le),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Vc(C,K,le,ce){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ce.id]===void 0&&(h.state.transmissionRenderTarget[ce.id]=new nn(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?pi:bn,minFilter:Pt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let Ae=h.state.transmissionRenderTarget[ce.id],De=ce.viewport||T;Ae.setSize(De.z,De.w);let Oe=x.getRenderTarget();x.setRenderTarget(Ae),x.getClearColor(Y),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),oe&&ye.render(le);let ke=x.toneMapping;x.toneMapping=Wn;let $e=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),h.setupLightsView(ce),ne===!0&&he.setGlobalState(x.clippingPlanes,ce),Ns(C,le,ce),L.updateMultisampleRenderTarget(Ae),L.updateRenderTargetMipmap(Ae),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Be=0,tt=K.length;Be<tt;Be++){let ft=K[Be],pt=ft.object,ln=ft.geometry,it=ft.material,Ve=ft.group;if(it.side===st&&pt.layers.test(ce.layers)){let ni=it.side;it.side=Xt,it.needsUpdate=!0,Hc(pt,le,ce,ln,it,Ve),it.side=ni,it.needsUpdate=!0,Ke=!0}}Ke===!0&&(L.updateMultisampleRenderTarget(Ae),L.updateRenderTargetMipmap(Ae))}x.setRenderTarget(Oe),x.setClearColor(Y,V),$e!==void 0&&(ce.viewport=$e),x.toneMapping=ke}function Ns(C,K,le){let ce=K.isScene===!0?K.overrideMaterial:null;for(let J=0,Ae=C.length;J<Ae;J++){let De=C[J],Oe=De.object,ke=De.geometry,$e=ce===null?De.material:ce,Ke=De.group;Oe.layers.test(le.layers)&&Hc(Oe,K,le,ke,$e,Ke)}}function Hc(C,K,le,ce,J,Ae){C.onBeforeRender(x,K,le,ce,J,Ae),C.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(x,K,le,ce,C,Ae),J.transparent===!0&&J.side===st&&J.forceSinglePass===!1?(J.side=Xt,J.needsUpdate=!0,x.renderBufferDirect(le,K,ce,J,C,Ae),J.side=fi,J.needsUpdate=!0,x.renderBufferDirect(le,K,ce,J,C,Ae),J.side=st):x.renderBufferDirect(le,K,ce,J,C,Ae),C.onAfterRender(x,K,le,ce,J,Ae)}function ks(C,K,le){K.isScene!==!0&&(K=q);let ce=_e.get(C),J=h.state.lights,Ae=h.state.shadowsArray,De=J.state.version,Oe=N.getParameters(C,J.state,Ae,K,le),ke=N.getProgramCacheKey(Oe),$e=ce.programs;ce.environment=C.isMeshStandardMaterial?K.environment:null,ce.fog=K.fog,ce.envMap=(C.isMeshStandardMaterial?Q:E).get(C.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,$e===void 0&&(C.addEventListener("dispose",Ye),$e=new Map,ce.programs=$e);let Ke=$e.get(ke);if(Ke!==void 0){if(ce.currentProgram===Ke&&ce.lightsStateVersion===De)return Wc(C,Oe),Ke}else Oe.uniforms=N.getUniforms(C),C.onBeforeCompile(Oe,x),Ke=N.acquireProgram(Oe,ke),$e.set(ke,Ke),ce.uniforms=Oe.uniforms;let Be=ce.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Be.clippingPlanes=he.uniform),Wc(C,Oe),ce.needsLights=$f(C),ce.lightsStateVersion=De,ce.needsLights&&(Be.ambientLightColor.value=J.state.ambient,Be.lightProbe.value=J.state.probe,Be.directionalLights.value=J.state.directional,Be.directionalLightShadows.value=J.state.directionalShadow,Be.spotLights.value=J.state.spot,Be.spotLightShadows.value=J.state.spotShadow,Be.rectAreaLights.value=J.state.rectArea,Be.ltc_1.value=J.state.rectAreaLTC1,Be.ltc_2.value=J.state.rectAreaLTC2,Be.pointLights.value=J.state.point,Be.pointLightShadows.value=J.state.pointShadow,Be.hemisphereLights.value=J.state.hemi,Be.directionalShadowMap.value=J.state.directionalShadowMap,Be.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Be.spotShadowMap.value=J.state.spotShadowMap,Be.spotLightMatrix.value=J.state.spotLightMatrix,Be.spotLightMap.value=J.state.spotLightMap,Be.pointShadowMap.value=J.state.pointShadowMap,Be.pointShadowMatrix.value=J.state.pointShadowMatrix),ce.currentProgram=Ke,ce.uniformsList=null,Ke}function Gc(C){if(C.uniformsList===null){let K=C.currentProgram.getUniforms();C.uniformsList=Tr.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function Wc(C,K){let le=_e.get(C);le.outputColorSpace=K.outputColorSpace,le.batching=K.batching,le.batchingColor=K.batchingColor,le.instancing=K.instancing,le.instancingColor=K.instancingColor,le.instancingMorph=K.instancingMorph,le.skinning=K.skinning,le.morphTargets=K.morphTargets,le.morphNormals=K.morphNormals,le.morphColors=K.morphColors,le.morphTargetsCount=K.morphTargetsCount,le.numClippingPlanes=K.numClippingPlanes,le.numIntersection=K.numClipIntersection,le.vertexAlphas=K.vertexAlphas,le.vertexTangents=K.vertexTangents,le.toneMapping=K.toneMapping}function Xf(C,K,le,ce,J){K.isScene!==!0&&(K=q),L.resetTextureUnits();let Ae=K.fog,De=ce.isMeshStandardMaterial?K.environment:null,Oe=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Nr,ke=(ce.isMeshStandardMaterial?Q:E).get(ce.envMap||De),$e=ce.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Ke=!!le.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Be=!!le.morphAttributes.position,tt=!!le.morphAttributes.normal,ft=!!le.morphAttributes.color,pt=Wn;ce.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(pt=x.toneMapping);let ln=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,it=ln!==void 0?ln.length:0,Ve=_e.get(ce),ni=h.state.lights;if(ne===!0&&(se===!0||C!==b)){let Sn=C===b&&ce.id===_;he.setState(ce,C,Sn)}let rt=!1;ce.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==ni.state.version||Ve.outputColorSpace!==Oe||J.isBatchedMesh&&Ve.batching===!1||!J.isBatchedMesh&&Ve.batching===!0||J.isBatchedMesh&&Ve.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ve.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ve.instancing===!1||!J.isInstancedMesh&&Ve.instancing===!0||J.isSkinnedMesh&&Ve.skinning===!1||!J.isSkinnedMesh&&Ve.skinning===!0||J.isInstancedMesh&&Ve.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ve.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ve.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ve.instancingMorph===!1&&J.morphTexture!==null||Ve.envMap!==ke||ce.fog===!0&&Ve.fog!==Ae||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==he.numPlanes||Ve.numIntersection!==he.numIntersection)||Ve.vertexAlphas!==$e||Ve.vertexTangents!==Ke||Ve.morphTargets!==Be||Ve.morphNormals!==tt||Ve.morphColors!==ft||Ve.toneMapping!==pt||Ve.morphTargetsCount!==it)&&(rt=!0):(rt=!0,Ve.__version=ce.version);let In=Ve.currentProgram;rt===!0&&(In=ks(ce,K,J));let sr=!1,pn=!1,es=!1,mt=In.getUniforms(),Hn=Ve.uniforms;if(be.useProgram(In.program)&&(sr=!0,pn=!0,es=!0),ce.id!==_&&(_=ce.id,pn=!0),sr||b!==C){be.buffers.depth.getReversed()?(A.copy(C.projectionMatrix),Jd(A),jd(A),mt.setValue(D,"projectionMatrix",A)):mt.setValue(D,"projectionMatrix",C.projectionMatrix),mt.setValue(D,"viewMatrix",C.matrixWorldInverse);let yi=mt.map.cameraPosition;yi!==void 0&&yi.setValue(D,w.setFromMatrixPosition(C.matrixWorld)),Ee.logarithmicDepthBuffer&&mt.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&mt.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,pn=!0,es=!0)}if(J.isSkinnedMesh){mt.setOptional(D,J,"bindMatrix"),mt.setOptional(D,J,"bindMatrixInverse");let Sn=J.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),mt.setValue(D,"boneTexture",Sn.boneTexture,L))}J.isBatchedMesh&&(mt.setOptional(D,J,"batchingTexture"),mt.setValue(D,"batchingTexture",J._matricesTexture,L),mt.setOptional(D,J,"batchingIdTexture"),mt.setValue(D,"batchingIdTexture",J._indirectTexture,L),mt.setOptional(D,J,"batchingColorTexture"),J._colorsTexture!==null&&mt.setValue(D,"batchingColorTexture",J._colorsTexture,L));let ts=le.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&Me.update(J,le,In),(pn||Ve.receiveShadow!==J.receiveShadow)&&(Ve.receiveShadow=J.receiveShadow,mt.setValue(D,"receiveShadow",J.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Hn.envMap.value=ke,Hn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&K.environment!==null&&(Hn.envMapIntensity.value=K.environmentIntensity),pn&&(mt.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ve.needsLights&&qf(Hn,es),Ae&&ce.fog===!0&&ee.refreshFogUniforms(Hn,Ae),ee.refreshMaterialUniforms(Hn,ce,W,ue,h.state.transmissionRenderTarget[C.id]),Tr.upload(D,Gc(Ve),Hn,L)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Tr.upload(D,Gc(Ve),Hn,L),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&mt.setValue(D,"center",J.center),mt.setValue(D,"modelViewMatrix",J.modelViewMatrix),mt.setValue(D,"normalMatrix",J.normalMatrix),mt.setValue(D,"modelMatrix",J.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let Sn=ce.uniformsGroups;for(let yi=0,_i=Sn.length;yi<_i;yi++){let Xc=Sn[yi];$.update(Xc,In),$.bind(Xc,In)}}return In}function qf(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function $f(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,K,le){_e.get(C.texture).__webglTexture=K,_e.get(C.depthTexture).__webglTexture=le;let ce=_e.get(C);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=le===void 0,ce.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,K){let le=_e.get(C);le.__webglFramebuffer=K,le.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(C,K=0,le=0){P=C,R=K,S=le;let ce=!0,J=null,Ae=!1,De=!1;if(C){let ke=_e.get(C);if(ke.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(D.FRAMEBUFFER,null),ce=!1;else if(ke.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(ke.__hasExternalTextures)L.rebindTextures(C,_e.get(C.texture).__webglTexture,_e.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Be=C.depthTexture;if(ke.__boundDepthTexture!==Be){if(Be!==null&&_e.has(Be)&&(C.width!==Be.image.width||C.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}let $e=C.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(De=!0);let Ke=_e.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[K])?J=Ke[K][le]:J=Ke[K],Ae=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?J=_e.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?J=Ke[le]:J=Ke,T.copy(C.viewport),I.copy(C.scissor),U=C.scissorTest}else T.copy(re).multiplyScalar(W).floor(),I.copy(F).multiplyScalar(W).floor(),U=O;if(be.bindFramebuffer(D.FRAMEBUFFER,J)&&ce&&be.drawBuffers(C,J),be.viewport(T),be.scissor(I),be.setScissorTest(U),Ae){let ke=_e.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+K,ke.__webglTexture,le)}else if(De){let ke=_e.get(C.texture),$e=K||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.__webglTexture,le||0,$e)}_=-1},this.readRenderTargetPixels=function(C,K,le,ce,J,Ae,De){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){be.bindFramebuffer(D.FRAMEBUFFER,Oe);try{let ke=C.texture,$e=ke.format,Ke=ke.type;if(!Ee.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-ce&&le>=0&&le<=C.height-J&&D.readPixels(K,le,ce,J,Ue.convert($e),Ue.convert(Ke),Ae)}finally{let ke=P!==null?_e.get(P).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(C,K,le,ce,J,Ae,De){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){let ke=C.texture,$e=ke.format,Ke=ke.type;if(!Ee.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=C.width-ce&&le>=0&&le<=C.height-J){be.bindFramebuffer(D.FRAMEBUFFER,Oe);let Be=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Be),D.bufferData(D.PIXEL_PACK_BUFFER,Ae.byteLength,D.STREAM_READ),D.readPixels(K,le,ce,J,Ue.convert($e),Ue.convert(Ke),0);let tt=P!==null?_e.get(P).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,tt);let ft=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Kd(D,ft,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Be),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ae),D.deleteBuffer(Be),D.deleteSync(ft),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,K=null,le=0){C.isTexture!==!0&&(cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1]);let ce=Math.pow(2,-le),J=Math.floor(C.image.width*ce),Ae=Math.floor(C.image.height*ce),De=K!==null?K.x:0,Oe=K!==null?K.y:0;L.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,le,0,0,De,Oe,J,Ae),be.unbindTexture()},this.copyTextureToTexture=function(C,K,le=null,ce=null,J=0){C.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,C=arguments[1],K=arguments[2],J=arguments[3]||0,le=null);let Ae,De,Oe,ke,$e,Ke,Be,tt,ft,pt=C.isCompressedTexture?C.mipmaps[J]:C.image;le!==null?(Ae=le.max.x-le.min.x,De=le.max.y-le.min.y,Oe=le.isBox3?le.max.z-le.min.z:1,ke=le.min.x,$e=le.min.y,Ke=le.isBox3?le.min.z:0):(Ae=pt.width,De=pt.height,Oe=pt.depth||1,ke=0,$e=0,Ke=0),ce!==null?(Be=ce.x,tt=ce.y,ft=ce.z):(Be=0,tt=0,ft=0);let ln=Ue.convert(K.format),it=Ue.convert(K.type),Ve;K.isData3DTexture?(L.setTexture3D(K,0),Ve=D.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(L.setTexture2DArray(K,0),Ve=D.TEXTURE_2D_ARRAY):(L.setTexture2D(K,0),Ve=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,K.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,K.unpackAlignment);let ni=D.getParameter(D.UNPACK_ROW_LENGTH),rt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),In=D.getParameter(D.UNPACK_SKIP_PIXELS),sr=D.getParameter(D.UNPACK_SKIP_ROWS),pn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,pt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),D.pixelStorei(D.UNPACK_SKIP_ROWS,$e),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ke);let es=C.isDataArrayTexture||C.isData3DTexture,mt=K.isDataArrayTexture||K.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Hn=_e.get(C),ts=_e.get(K),Sn=_e.get(Hn.__renderTarget),yi=_e.get(ts.__renderTarget);be.bindFramebuffer(D.READ_FRAMEBUFFER,Sn.__webglFramebuffer),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let _i=0;_i<Oe;_i++)es&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.get(C).__webglTexture,J,Ke+_i),C.isDepthTexture?(mt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.get(K).__webglTexture,J,ft+_i),D.blitFramebuffer(ke,$e,Ae,De,Be,tt,Ae,De,D.DEPTH_BUFFER_BIT,D.NEAREST)):mt?D.copyTexSubImage3D(Ve,J,Be,tt,ft+_i,ke,$e,Ae,De):D.copyTexSubImage2D(Ve,J,Be,tt,ft+_i,ke,$e,Ae,De);be.bindFramebuffer(D.READ_FRAMEBUFFER,null),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else mt?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Ve,J,Be,tt,ft,Ae,De,Oe,ln,it,pt.data):K.isCompressedArrayTexture?D.compressedTexSubImage3D(Ve,J,Be,tt,ft,Ae,De,Oe,ln,pt.data):D.texSubImage3D(Ve,J,Be,tt,ft,Ae,De,Oe,ln,it,pt):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,J,Be,tt,Ae,De,ln,it,pt.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,J,Be,tt,pt.width,pt.height,ln,pt.data):D.texSubImage2D(D.TEXTURE_2D,J,Be,tt,Ae,De,ln,it,pt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ni),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,In),D.pixelStorei(D.UNPACK_SKIP_ROWS,sr),D.pixelStorei(D.UNPACK_SKIP_IMAGES,pn),J===0&&K.generateMipmaps&&D.generateMipmap(Ve),be.unbindTexture()},this.copyTextureToTexture3D=function(C,K,le=null,ce=null,J=0){return C.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ce=arguments[1]||null,C=arguments[2],K=arguments[3],J=arguments[4]||0),cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,K,le,ce,J)},this.initRenderTarget=function(C){_e.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),be.unbindTexture()},this.resetState=function(){R=0,S=0,P=null,be.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var $n=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ql=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rl,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kt=new X,Ta=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var qh=new X,$h=new Ge,Yh=new Ge,qv=new X,Zh=new We,aa=new X,Vo=new cn,Kh=new We,Ho=new xs,Aa=class extends Ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zc,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,aa),this.boundingBox.expandByPoint(aa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,aa),this.boundingSphere.expandByPoint(aa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(r),e.ray.intersectsSphere(Vo)!==!1&&(Kh.copy(r).invert(),Ho.copy(e.ray).applyMatrix4(Kh),!(this.boundingBox!==null&&Ho.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ho)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ge,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;$h.fromBufferAttribute(r.attributes.skinIndex,e),Yh.fromBufferAttribute(r.attributes.skinWeight,e),qh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Yh.getComponent(s);if(o!==0){let a=$h.getComponent(s);Zh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(qv.copy(qh).applyMatrix4(Zh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Dr=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},qt=class extends tn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=xn,d=xn,f,u){super(null,o,a,l,c,d,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jh=new We,$v=new We,Ea=class i{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:$v;Jh.multiplyMatrices(a,t[s]),Jh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qt(t,e,e,Ot,Qt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Dr),this.bones.push(o),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},at=class extends nt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new We,jh=new We,oa=[],Qh=new qn,Yv=new We,as=new Ne,os=new cn,Fr=class extends Ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new at(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Yv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),Qh.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(Qh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),os.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),e.ray.intersectsSphere(os)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_r),jh.multiplyMatrices(n,_r),as.matrixWorld=jh,as.raycast(e,oa);for(let o=0,a=oa.length;o<a;o++){let l=oa[o];l.instanceId=s,l.object=this,t.push(l)}oa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new at(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new qt(new Float32Array(r*this.count),r,this.count,fc,Qt));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var $l=class extends Ii{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eu=new We,Yl=new xs,la=new cn,ca=new X,Ra=class extends un{constructor(e=new xt,t=new $l){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),la.radius+=s,e.ray.intersectsSphere(la)===!1)return;eu.copy(r).invert(),Yl.copy(e.ray).applyMatrix4(eu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=u,v=m;g<v;g++){let p=c.getX(g);ca.fromBufferAttribute(f,p),tu(ca,p,l,r,e,t,this)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=u,v=m;g<v;g++)ca.fromBufferAttribute(f,g),tu(ca,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function tu(i,e,t,n,r,s,o){let a=Yl.distanceSqToPoint(i);if(a<t){let l=new X;Yl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var zi=class extends tn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ca=class i extends xt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new X,d=new He;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let m=n+f/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[u]/e+1)/2,d.y=(o[u+1]/e+1)/2,l.push(d.x,d.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ia=class i extends xt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let d=[],f=[],u=[],m=[],g=0,v=[],p=n/2,h=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new Qe(f,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(m,2));function M(){let x=new X,z=new X,R=0,S=(t-e)/n;for(let P=0;P<=s;P++){let _=[],b=P/s,T=b*(t-e)+e;for(let I=0;I<=r;I++){let U=I/r,Y=U*l+a,V=Math.sin(Y),B=Math.cos(Y);z.x=T*V,z.y=-b*n+p,z.z=T*B,f.push(z.x,z.y,z.z),x.set(V,S,B).normalize(),u.push(x.x,x.y,x.z),m.push(U,1-b),_.push(g++)}v.push(_)}for(let P=0;P<r;P++)for(let _=0;_<s;_++){let b=v[_][P],T=v[_+1][P],I=v[_+1][P+1],U=v[_][P+1];(e>0||_!==0)&&(d.push(b,T,U),R+=3),(t>0||_!==s-1)&&(d.push(T,I,U),R+=3)}c.addGroup(h,R,0),h+=R}function y(x){let z=g,R=new He,S=new X,P=0,_=x===!0?e:t,b=x===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,p*b,0),u.push(0,b,0),m.push(.5,.5),g++;let T=g;for(let I=0;I<=r;I++){let Y=I/r*l+a,V=Math.cos(Y),B=Math.sin(Y);S.x=_*B,S.y=p*b,S.z=_*V,f.push(S.x,S.y,S.z),u.push(0,b,0),R.x=V*.5+.5,R.y=B*.5*b+.5,m.push(R.x,R.y),g++}for(let I=0;I<r;I++){let U=z+I,Y=T+I;x===!0?d.push(Y,Y+1,U):d.push(Y+1,Y,U),P+=3}c.addGroup(h,P,x===!0?1:2),h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pa=class i extends xt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],f=new X,u=new X,m=[],g=[],v=[],p=[];for(let h=0;h<=n;h++){let M=[],y=h/n,x=0;h===0&&o===0?x=.5/t:h===n&&l===Math.PI&&(x=-.5/t);for(let z=0;z<=t;z++){let R=z/t;f.x=-e*Math.cos(r+R*s)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(r+R*s)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),p.push(R+x,1-y),M.push(c++)}d.push(M)}for(let h=0;h<n;h++)for(let M=0;M<t;M++){let y=d[h][M+1],x=d[h][M],z=d[h+1][M],R=d[h+1][M+1];(h!==0||o>0)&&m.push(y,x,R),(h!==n-1||l<Math.PI)&&m.push(x,z,R)}this.setIndex(m),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $t=class extends Ii{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xu,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ha(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ur=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zl=class extends Ur{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jc:s=e,a=2*t-n;break;case jc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:o=e,l=2*n-t;break;case jc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-t)/(r-t),v=g*g,p=v*g,h=-u*p+2*u*v-u*g,M=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,y=(-1-m)*p+(1.5+m)*v+.5*g,x=m*p-m*v;for(let z=0;z!==a;++z)s[z]=h*o[d+z]+M*o[c+z]+y*o[l+z]+x*o[f+z];return s}},Kl=class extends Ur{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(r-t),f=1-d;for(let u=0;u!==a;++u)s[u]=o[c+u]*f+o[l+u]*d;return s}},Jl=class extends Ur{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ha(t,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ga:t=this.InterpolantFactoryMethodDiscrete;break;case El:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return po}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Zv(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===po,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,u=f-n,m=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[u+g]||v!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)t[u+m]=t[f+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=El;var Ji=class extends Un{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=ga;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Un{};jl.prototype.ValueTypeName="color";var Ql=class extends Un{};Ql.prototype.ValueTypeName="number";var ec=class extends Ur{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let d=c+a;c!==d;c+=4)rn.slerpFlat(s,0,o,c-a,o,c,l);return s}},za=class extends Un{InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Un{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=ga;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Un{};tc.prototype.ValueTypeName="vector";var nu={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},nc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){let f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(d))return g}return null}}},Kv=new nc,bs=class{constructor(e){this.manager=e!==void 0?e:Kv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ic=class extends bs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=nu.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=vs("img");function l(){d(),nu.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(f){d(),r&&r(f),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Yn=class extends bs{constructor(e){super(e)}load(e,t,n,r){let s=new tn,o=new ic(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},rc=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Go=new We,iu=new X,ru=new X,sc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(iu),ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ru),t.updateMatrixWorld(),Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var su=new We,ls=new X,Wo=new X,ac=class extends sc{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new Ge(2,1,1,1),new Ge(0,1,1,1),new Ge(3,1,1,1),new Ge(1,1,1,1),new Ge(3,0,1,1),new Ge(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ls.setFromMatrixPosition(e.matrixWorld),n.position.copy(ls),Wo.copy(n.position),Wo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wo),n.updateMatrixWorld(),r.makeTranslation(-ls.x,-ls.y,-ls.z),su.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(su)}},La=class extends rc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ac}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};var Mt=class extends xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var xc="\\[\\]\\.:\\/",Jv=new RegExp("["+xc+"]","g"),yc="[^"+xc+"]",jv="[^"+xc.replace("\\.","")+"]",Qv=/((?:WC+[\/:])*)/.source.replace("WC",yc),ex=/(WCOD+)?/.source.replace("WCOD",jv),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),ix=new RegExp("^"+Qv+ex+tx+nx+"$"),rx=["material","materials","bones","map"],oc=class{constructor(e,t,n){let r=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jv,"")}static parseTrackName(e){let t=ix.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);rx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=oc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ry=new Float32Array(1);var Da=class extends ql{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var sx="varying vec2 ort; void main() { ort = uv; gl_Position = vec4(position.xy, 0., 1.); }";function ka(i){for(let e of i.info.programs)e.bleibt||(e.bleibt=!0,e.usedTimes++)}function ax(i,e,t){let n=[],r=[],s=o=>{let a=!1;return o.traverse(l=>{a||=l.isLight}),a};e.traverse(o=>{!o.visible&&!s(o)&&n.push(o),o.frustumCulled&&r.push(o)});for(let o of n)o.visible=!0;for(let o of r)o.frustumCulled=!1;i.shadowMap.needsUpdate=!0;try{t()}finally{for(let o of n)o.visible=!1;for(let o of r)o.frustumCulled=!0;i.shadowMap.needsUpdate=!0,ka(i)}}function Ru(i,e,t){let n=i.extensions.has("EXT_color_buffer_float")?pi:bn,r=new nn(1,1,{type:n,samples:4,depthTexture:new Lr(1,1,di)}),s=()=>new nn(1,1,{type:n,depthBuffer:!1}),o=s(),a=s(),l=[s(),s(),s()],c=[s(),s(),s()],d=new Ne(new bt(2,2)),f=new $n,u=new Pi;d.frustumCulled=!1,f.add(d);let m=(T,I)=>new qe({uniforms:T,vertexShader:sx,fragmentShader:I,depthTest:!1,depthWrite:!1}),g=`uniform sampler2D tiefe; uniform float nahE, fernE, fokus, blende; varying vec2 ort;
    float weit(vec2 p) { float z = texture2D(tiefe, p).x; return nahE * fernE / (fernE - z * (fernE - nahE)); }
    float kreis(vec2 p) { float d = weit(p); return clamp((1. - fokus / d) * blende, -1., 1.); }`,v={tiefe:{value:r.depthTexture},nahE:{value:.01},fernE:{value:30},fokus:{value:1},blende:{value:0}},p=m({...v,bild:{value:r.texture}},g+"uniform sampler2D bild; void main() { gl_FragColor = vec4(min(texture2D(bild, ort).rgb, vec3(24.)), kreis(ort)); }"),h=m({halb:{value:o.texture},schritt:{value:new He}},`uniform sampler2D halb; uniform vec2 schritt; varying vec2 ort;
    void main() { vec4 m = texture2D(halb, ort); float r = abs(m.a); vec3 c = m.rgb; float s = 1.; float rad = max(r, .02);
      for (int i = 0; i < 40; i++) { float w = float(i) * 2.39996, q = sqrt((float(i) + .5) / 40.); vec4 p = texture2D(halb, ort + vec2(cos(w), sin(w)) * q * schritt);
        float zaehlt = smoothstep(q - .12, q + .12, abs(p.a)) * (p.a > m.a + .04 && p.a > 0. ? smoothstep(0., 1., r * 3.) : 1.); c += p.rgb * zaehlt; s += zaehlt; rad = max(rad, abs(p.a) * zaehlt * step(p.a, 0.)); }
      gl_FragColor = vec4(c / s, max(r, rad)); }`),M=m({bild:{value:null},schwelle:{value:1.6}},"uniform sampler2D bild; uniform float schwelle; varying vec2 ort; void main() { vec3 c = min(texture2D(bild, ort).rgb, vec3(12.)); float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * max(0., l - schwelle) / max(l, 1e-3), 1.); }"),y=m({bild:{value:null},r:{value:new He}},"uniform sampler2D bild; uniform vec2 r; varying vec2 ort; void main() { vec3 c = texture2D(bild, ort).rgb * .227; c += (texture2D(bild, ort + r * 1.385).rgb + texture2D(bild, ort - r * 1.385).rgb) * .316; c += (texture2D(bild, ort + r * 3.231).rgb + texture2D(bild, ort - r * 3.231).rgb) * .0703; gl_FragColor = vec4(c, 1.); }"),x=m({...v,bild:{value:r.texture},weich:{value:a.texture},h0:{value:l[0].texture},h1:{value:l[1].texture},h2:{value:l[2].texture},dunkel:{value:0},zeit:{value:0},unscharf:{value:0}},g+`uniform sampler2D bild, weich, h0, h1, h2; uniform float dunkel, zeit, unscharf;
    float hz(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + zeit) * 43758.5453); }
    void main() { vec3 c = texture2D(bild, ort).rgb;
      if (unscharf > .001) { vec4 w = texture2D(weich, ort); float k = max(abs(kreis(ort)), w.a * step(.0, w.a)); c = mix(c, w.rgb, smoothstep(.04, .22, k)); }
      c += texture2D(h0, ort).rgb * .10 + texture2D(h1, ort).rgb * .10 + texture2D(h2, ort).rgb * .12;
      vec2 r = ort - .5; c *= 1. - .55 * dot(r, r); c *= 1. - dunkel;
      c += (hz(gl_FragCoord.xy) - .5) * .012 * sqrt(max(c, vec3(0.)));
      gl_FragColor = vec4(max(c, vec3(0.)), 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`),z=(T,I)=>{d.material=T,i.setRenderTarget(I),i.render(f,u)},R=new He,S=0,P=0;function _(){if(i.getDrawingBufferSize(R),R.x===S&&R.y===P)return;S=R.x,P=R.y,r.setSize(S,P);let T=(I,U)=>I.setSize(Math.max(1,Math.round(S/U)),Math.max(1,Math.round(P/U)));T(o,2),T(a,2),[4,8,16].forEach((I,U)=>{T(l[U],I),T(c[U],I)})}let b=4;return{werte:{fokus:1,blende:0,dunkel:0},sparsam(T){let I=T?2:4;I!==b&&(b=I,r.samples=I,r.dispose())},uebersetzen(){_();let T=i.getRenderTarget();i.setRenderTarget(r),i.compile(e,t),i.setRenderTarget(T),ka(i)},async vorbereiten(T=[()=>{}]){_();let I=i.getRenderTarget();for(let U of T){U(),i.setRenderTarget(r);let Y=i.compileAsync(e,t);i.setRenderTarget(I),await Y,ka(i)}ax(i,e,()=>{i.setRenderTarget(r),i.clear(),i.render(e,t),this.vordergrund?.(),i.setRenderTarget(I)})},zeichnen(T){_(),v.nahE.value=t.near,v.fernE.value=t.far,v.fokus.value=this.werte.fokus,v.blende.value=this.werte.blende,i.setRenderTarget(r),i.clear(),i.render(e,t),this.vordergrund?.();let I=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1;let U=this.werte.blende>.001;if(U){z(p,o);let V=Math.min(S,P)*.5*.02;h.uniforms.schritt.value.set(V/(S/2),V/(P/2)),z(h,a)}let Y=r.texture;for(let V=0;V<3;V++){let B=l[V],ue=c[V],W=y.uniforms;V===0?(M.uniforms.bild.value=Y,z(M,B)):(W.bild.value=Y,W.r.value.set(0,0),z(y,B));for(let Z=0;Z<2;Z++)W.bild.value=B.texture,W.r.value.set(1/B.width,0),z(y,ue),W.bild.value=ue.texture,W.r.value.set(0,1/B.height),z(y,B);Y=B.texture}x.uniforms.dunkel.value=this.werte.dunkel,x.uniforms.zeit.value=T%10,x.uniforms.unscharf.value=U?1:0,z(x,null),i.shadowMap.needsUpdate=I,ka(i)}}}var wt={x:0,y:1.62,z:.35},St=-2.2,Mn=-250,bc={breit:8.6,hinten:2.2,vorn:-3.75},fn=[{r:1.9,y:.25,weit:.38},{r:2.4,y:.42,weit:.46},{r:2.9,y:.6,weit:.54}],_c=9,sn=fn.flatMap((i,e)=>Array.from({length:_c},(t,n)=>{let r=wt.x+(n-(_c-1)/2)*i.weit;return{nr:e*_c+n,reihe:e,spalte:n,x:r,y:i.y,z:wt.z-i.r,dreh:-Math.atan2(r,i.r)*.7}}));var Or={x:0,y:.72,z:-3.05},Oa=i=>sn.filter(e=>!i||e.spalte>1&&e.spalte<7).map(e=>e.nr),On={z:[-190,-130],y:i=>i?[36,92]:[30,66],x:i=>i?38:112},Cu=i=>i<1?{fov:80,neigung:.06}:{fov:66,neigung:-.07},Dt=2;var At=6,Ba=80,yt={uBlitzOrt:{value:Array.from({length:At},()=>new Ge(0,60,-130,0))},uBlitzFarbe:{value:Array.from({length:At},()=>new Ie(0,0,0))}},Zn={farbe:new Ie(0,0,0),staerke:0},Li=Array.from({length:At},()=>({an:!1,t:0,kraft:0,dauer:1,glimmen:0,jetzt:0,farbe:new Ie}));function Ms(i,e,t,n,r=1,s=1.8,o=.3){let a=Li.findIndex(l=>!l.an);if(a<0){a=0;for(let l=1;l<At;l++)Li[l].jetzt<Li[a].jetzt&&(a=l);if(Li[a].jetzt>r)return}Object.assign(Li[a],{an:!0,t:0,kraft:r,dauer:s,glimmen:o}).farbe.set(n),yt.uBlitzOrt.value[a].set(i,e,t,0),yt.uBlitzFarbe.value[a].copy(Li[a].farbe)}function Iu(i){Zn.farbe.setRGB(0,0,0),Zn.staerke=0;for(let e=0;e<At;e++){let t=Li[e];if(t.an){t.t+=i;let n=t.t/t.dauer;n>=1&&(t.an=!1),t.jetzt=t.an?t.kraft*Math.min(1,t.t/.04)*((1-t.glimmen)*Math.exp(-t.t*7)+t.glimmen*(1-n)**1.5):0}else t.jetzt=0;yt.uBlitzOrt.value[e].w=t.jetzt,Zn.staerke+=t.jetzt,Zn.farbe.r+=t.farbe.r*t.jetzt,Zn.farbe.g+=t.farbe.g*t.jetzt,Zn.farbe.b+=t.farbe.b*t.jetzt}}var Pu=()=>{for(let i of Li)i.an=!1},an=`uniform vec4 uBlitzOrt[${At}]; uniform vec3 uBlitzFarbe[${At}];
vec3 feuerLicht(vec3 ort, vec3 n) { vec3 s = vec3(0.); for (int i = 0; i < ${At}; i++) { vec3 w = uBlitzOrt[i].xyz - ort; float d = length(w); s += uBlitzFarbe[i] * uBlitzOrt[i].w * max(0., dot(n, w / max(d, .01))) / (1. + d * d / ${(Ba*Ba).toFixed(1)}); } return s; }
`;function zu(i,e=1){let t=i.onBeforeCompile,n=i.customProgramCacheKey?.()||"";return i.onBeforeCompile=(r,s)=>{t?.call(i,r,s),Object.assign(r.uniforms,yt),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBlitzWelt;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 bw = vec4(transformed, 1.);
#ifdef USE_INSTANCING
bw = instanceMatrix * bw;
#endif
vBlitzWelt = (modelMatrix * bw).xyz; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBlitzWelt; uniform vec4 uBlitzOrt[${At}]; uniform vec3 uBlitzFarbe[${At}];`).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
for (int bi = 0; bi < ${At}; bi++) { if (uBlitzOrt[bi].w > .002) { vec3 bw = uBlitzOrt[bi].xyz - vBlitzWelt; float bd = length(bw); IncidentLight bl; bl.direction = normalize((viewMatrix * vec4(bw, 0.)).xyz); bl.color = uBlitzFarbe[bi] * uBlitzOrt[bi].w * ${e.toFixed(3)} / (1. + bd * bd / ${(Ba*Ba).toFixed(1)}); bl.visible = true; RE_Direct(bl, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); } }`)},i.customProgramCacheKey=()=>n+"|blitz"+e,i.needsUpdate=!0,i}var ut=(i,e,t)=>new Ie(i,e,t),lx=(i,e,t)=>new X(i,e,t).normalize(),Qi=Math.PI/180,ws=(i,e)=>new X(Math.sin(i*Qi)*Math.cos(e*Qi),Math.sin(e*Qi),-Math.cos(i*Qi)*Math.cos(e*Qi)),Br={klar:{zenit:ut(.0036,.0068,.02),mitte:ut(.008,.0145,.037),rand:ut(.02,.0275,.048),glut:ut(0,0,0),glutOrt:ws(-30,0),stadt:ut(.024,.0145,.0068),wolke:ut(.008,.011,.0215),wolkeHell:ut(.06,.07,.096),menge:.4,sterne:1,mond:1,scheibe:1,dunst:.55,tiefe:ut(.0016,.0042,.0085),licht:ut(.55,.66,.95),nass:0,schnee:0},schnee:{zenit:ut(.019,.0215,.03),mitte:ut(.032,.0345,.045),rand:ut(.054,.052,.06),glut:ut(0,0,0),glutOrt:ws(-30,0),stadt:ut(.042,.026,.014),wolke:ut(.023,.025,.033),wolkeHell:ut(.052,.053,.064),menge:.95,sterne:0,mond:0,scheibe:0,dunst:1,tiefe:ut(.0036,.0058,.0088),licht:ut(.75,.8,.95),nass:0,schnee:1},blau:{zenit:ut(.014,.032,.098),mitte:ut(.046,.083,.19),rand:ut(.195,.16,.195),glut:ut(1.05,.4,.14),glutOrt:ws(-25,0),stadt:ut(.02,.012,.005),wolke:ut(.046,.055,.108),wolkeHell:ut(.52,.215,.14),menge:.46,sterne:.1,mond:.55,scheibe:0,dunst:.5,tiefe:ut(.005,.0135,.0285),licht:ut(.8,.7,.85),nass:0,schnee:0}},Bn=null;function Ss(){if(Bn)return Bn;let i=256,e=new Uint8Array(i*i*4),t=90210,n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<4;r++){let s=new Float32Array(i*i),o=1;for(let l=4<<(r>1?1:0);l<=128;l*=2,o*=.52){let c=Float32Array.from({length:l*l},n),d=i/l;for(let f=0;f<i;f++)for(let u=0;u<i;u++){let m=u/d,g=f/d,v=Math.floor(m),p=Math.floor(g);m-=v,g-=p,m=m*m*(3-2*m),g=g*g*(3-2*g);let h=(M,y)=>c[(p+y)%l*l+(v+M)%l];s[f*i+u]+=o*((h(0,0)*(1-m)+h(1,0)*m)*(1-g)+(h(0,1)*(1-m)+h(1,1)*m)*g-.5)}}let a=0;for(let l of s)a+=l*l;a=Math.sqrt(a/s.length);for(let l=0;l<s.length;l++)e[l*4+r]=Math.max(0,Math.min(255,127.5+s[l]/a*46))}return Bn=new qt(e,i,i,Ot),Bn.wrapS=Bn.wrapT=en,Bn.magFilter=_t,Bn.minFilter=Pt,Bn.generateMipmaps=!0,Bn.anisotropy=4,Bn.needsUpdate=!0,Bn}var Yt=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,Mc=`uniform vec4 uBlitzOrt[${At}]; uniform vec3 uBlitzFarbe[${At}];
vec3 luftSchein(vec3 von, vec3 d, float eng) { vec3 s = vec3(0.); for (int i = 0; i < ${At}; i++) { if (uBlitzOrt[i].w > .002) { vec3 w = normalize(uBlitzOrt[i].xyz - von); float c = max(0., 1. - dot(w, d)); s += uBlitzFarbe[i] * uBlitzOrt[i].w * (1. / (1. + c * eng) + .06); } } return s; }
`;function Lu({szene:i,kamera:e,zeit:t}){let n=["zenit","mitte","rand","glut","stadt","wolke","wolkeHell"],r={zeit:t,rb:{value:Ss()},glutOrt:{value:lx(0,0,-1)},mondOrt:{value:ws(40,20)},scheibe:{value:1},menge:{value:.4},sterne:{value:1},mond:{value:1},dunst:{value:.5},regen:{value:0},...yt};for(let y of n)r[y]={value:new Ie};let s=new qe({side:Xt,depthWrite:!1,uniforms:r,vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.); gl_Position.z = gl_Position.w * .99999; }",fragmentShader:`varying vec3 vR; uniform sampler2D rb; uniform float zeit, menge, sterne, mond, scheibe, dunst, regen; uniform vec3 zenit, mitte, rand, glut, glutOrt, stadt, wolke, wolkeHell, mondOrt; ${Mc}
    float dichte(vec2 p) { return texture2D(rb, p).r * .56 + texture2D(rb, p * 2.7 + .31).g * .27 + texture2D(rb, p * 7.9 + .7).b * .17; }
    void main() { float wolkig = mix(menge, max(menge, .92), regen), frei = 1. - .97 * regen; vec3 d = normalize(vR); float h = max(d.y, 0.); vec2 wa = normalize(d.xz + 1e-5);
      vec3 c = mix(rand, mitte, smoothstep(0., .20, h)); c = mix(c, zenit, smoothstep(.10, .62, h));
      float az = max(0., dot(wa, normalize(glutOrt.xz))), az2 = az * az; c += glut * (exp(-h * 13.) * az2 * az2 * .62 + exp(-h * 34.) * (.25 + .75 * az2)) + glut.brg * vec3(.35, .10, .30) * exp(-h * 7.) * az2 * .35;
      vec3 lz = vec3(0.); float s = max(0., dot(d, mondOrt)), r = acos(min(s, 1.));
      // Milchstraße als schwaches Band
      if (sterne > .5) { vec3 a = normalize(vec3(.62, .38, .55)); float b = dot(d, a); vec2 q = vec2(atan(d.x, -d.z) * .55, b * 1.4); float w = texture2D(rb, q * .8).g, w2 = texture2D(rb, q * 2.6 + .2).r; c += vec3(.0056, .0062, .0088) * exp(-b * b * 26.) * smoothstep(.30, .72, w * .6 + w2 * .4) * smoothstep(.06, .4, h) * sterne; }
      if (mond > 0.) { vec3 dv = mat3(viewMatrix) * d, mv = mat3(viewMatrix) * mondOrt; vec2 q = (dv.xy / -dv.z - mv.xy / -mv.z) / .0150; float l = dv.z < 0. && mv.z < 0. ? length(q) : 9.; // rund im Bild, auch weit am Rand
       
        if (l < 1.05) { vec3 n = vec3(q, sqrt(max(0., 1. - l * l))); float voll = smoothstep(-.10, .34, dot(n, normalize(vec3(.50, .26, .82)))), m = texture2D(rb, q * .11 + .42).r * .62 + texture2D(rb, q * .30 + .1).g * .38, k = texture2D(rb, q * .9).b; lz += vec3(1., .955, .87) * 1.75 * scheibe * smoothstep(1.03, .97, l) * voll * (.30 + .80 * smoothstep(.34, .60, m) + .35 * (k - .5)); }
        lz += vec3(.62, .72, 1.) * mond * (.040 * exp(-r * 26.) + .012 * exp(-r * 6.5)); }
      // Wolken: hohe Schleier auf einer flachen Schicht, der Mond und das letzte Licht scheinen hindurch
      vec2 p = d.xz / (h + .13), wind = vec2(zeit * .00075, zeit * .0002), q = vec2(dot(p, vec2(.95, .31)), dot(p, vec2(-.31, .95))) * vec2(.050, .118) + wind; float a = dichte(q), k = smoothstep(.66 - .42 * wolkig, 1.02 - .42 * wolkig, a + .10) * smoothstep(.015, .16, h);
      float rauf = clamp(.5 + (a - dichte(q + vec2(.012, .022))) * 5., 0., 1.); vec3 wf = mix(wolke, wolkeHell, rauf * (.16 + .84 * max(exp(-r * 5.) * mond * frei, step(.01, glut.r) * az2 * exp(-h * 3.2)))); wf += stadt * exp(-h * 4.) * .5;
      vec3 schein = luftSchein(cameraPosition, d, 34.);
      wf += schein * (.030 + .055 * rauf) * (.6 + .4 * menge);
      c = mix(c, wf, k * (.55 + .40 * wolkig)); c += lz * (1. - k * .82) * frei;
      // Dunst: Lampen der Stadt von unten, Feuerwerk von innen
      c += stadt * exp(-h * 9.) * (.35 + .65 * exp(-pow(atan(d.x, -d.z) - .03, 2.) * 3.)); c += schein * (.011 + .018 * exp(-h * 7.)) * (.45 + .8 * dunst + .8 * regen);
      c *= mix(1., .72, regen * step(sterne, .9)); gl_FragColor = vec4(d.y < -.004 ? rand * .4 : max(c, vec3(0.)), 1.);${Yt}}`}),o=new Ne(new Pa(900,40,24),s);o.frustumCulled=!1,o.renderOrder=-20,o.layers.enable(Dt),i.add(o);let a=4200,l=new Float32Array(a*3),c=new Float32Array(a*4),d=1234,f=()=>(d=d*16807%2147483647)/2147483647;for(let y=0;y<a;y++){let x=.03+.97*f(),z=(f()-.5)*Math.PI*1.35,R=Math.sqrt(1-x*x);l.set([Math.sin(z)*R*880,x*880,-Math.cos(z)*R*880],y*3);let S=Math.pow(f(),7),P=f();c.set([.05+1.5*S,P<.22?1:P<.5?.5:0,f()*6.28,.85+1.15*Math.pow(S,.5)],y*4)}let u=new xt;u.setAttribute("position",new nt(l,3)),u.setAttribute("dat",new nt(c,4));let m={zeit:t,sterne:r.sterne,hoehe:{value:1080},regen:r.regen},g=new Ra(u,new qe({transparent:!0,depthWrite:!1,blending:yn,uniforms:m,vertexShader:`attribute vec4 dat; uniform float zeit, hoehe, sterne, regen; varying vec3 vF; void main() { vec3 d = normalize(position); gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.); gl_Position.z = gl_Position.w * .99998; float f = projectionMatrix[1][1] * hoehe / 1660., g = dat.w * clamp(f, .7, 3.); gl_PointSize = max(g, 1.) + 1.2;
      float fl = 1. + (.10 + .45 * exp(-d.y * 7.)) * sin(zeit * (3. + dat.z) + dat.z * 40.) ; vF = mix(vec3(.80, .89, 1.12), mix(vec3(1.), vec3(1.15, .86, .62), step(.9, dat.y)), min(1., dat.y * 2.)) * dat.x * fl * sterne * smoothstep(.02, .30, d.y) * (1. - regen) * min(1., f); }`,fragmentShader:`varying vec3 vF; void main() { float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vF * exp(-r * r * 3.2) * smoothstep(1., .8, r), 1.);${Yt}}`}));g.frustumCulled=!1,g.renderOrder=-19,g.layers.enable(Dt),g.onBeforeRender=y=>{let x=y.getRenderTarget();m.hoehe.value=x?x.height:y.domElement.height,g.material.uniformsNeedUpdate=!0},i.add(g);let v=Br.klar,p=1,h=0,M=()=>{if(e.aspect===h)return;h=e.aspect;let y=Math.tan(e.fov*Qi/2)*h;r.mondOrt.value.copy(ws(h<1?42:Math.min(40,Math.atan(.76*y)/Qi),20))};return{kugel:o,punkte:g,werte:r,stelle(y){v=y;for(let x of n)r[x].value.copy(v[x]);r.glutOrt.value.copy(v.glutOrt),r.menge.value=v.menge,r.sterne.value=v.sterne,r.mond.value=v.mond*p,r.scheibe.value=v.scheibe*p,r.dunst.value=v.dunst,g.visible=v.sterne>0,M()},tick(y,x){r.regen.value+=(x-r.regen.value)*Math.min(1,y*.8);let z=1/(1+1.1*Zn.staerke);p+=(z-p)*Math.min(1,y*(z<p?5:.9)),r.mond.value=v.mond*(.35+.65*p),r.scheibe.value=v.scheibe*p,M()}}}var cx=6,Du=104,hx=1500,wc=i=>new Promise((e,t)=>new Yn().load(new URL("./material/"+i,import.meta.url).href,n=>{n.colorSpace=vn,n.wrapS=ps,n.anisotropy=4,n.minFilter=Pt,e(n)},void 0,()=>t(new Error("Bild fehlt: "+i)))),Sc=`vec3(${wt.x.toFixed(3)}, ${wt.y.toFixed(3)}, ${wt.z.toFixed(3)})`;async function Fu({szene:i,renderer:e,zeit:t}){let[n,r,s,o,a,l,c]=await Promise.all([wc("see-klar.webp"),null,null,wc("see-farbe.webp"),null,wc("see-feuer.webp"),fetch(new URL("./material/see-orte.json",import.meta.url)).then(_=>{if(!_.ok)throw new Error("see-orte.json fehlt");return _.json()})]),d=Math.PI/180,f={licht:{value:n},farbe:{value:o},feuer:{value:l},feld:{value:new Ge(c.weite*d,c.unten*d,(c.oben-c.unten)*d,0)},dunst:{value:.5},regen:{value:0},rb:{value:Ss()},zeit:t,...yt},u=(_,b,T,I)=>_.setAttribute(b,new at(new Float32Array(T),I)),m=()=>{let _=new Mt;return _.setAttribute("position",new Qe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),_.setIndex([0,1,2,0,2,3]),_},g=(_,b)=>(_.frustumCulled=!1,_.renderOrder=b,_.layers.enable(Dt),i.add(_),_),v=g(new Ne(new bt(hx,Du-St).translate(0,(Du+St)/2,Mn),new qe({transparent:!0,premultipliedAlpha:!0,depthWrite:!1,uniforms:f,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vW; uniform sampler2D licht, farbe, feuer, rb; uniform vec4 feld; uniform float dunst, regen, zeit; ${Mc}
    void main() { vec3 d = vW - ${Sc}; float az = atan(d.x, -d.z), el = atan(d.y, length(d.xz)); vec2 uv = vec2(az / feld.x + .5, clamp((el - feld.y) / feld.z, .001, .999)); d = normalize(d);
      vec4 f = texture2D(farbe, uv); vec3 l = texture2D(licht, uv).rgb; vec4 a = texture2D(feuer, uv); l *= l * ${cx.toFixed(1)}; f.rgb *= f.rgb; a.rgb *= a.rgb * 1.3; float weit = 250. * exp2(clamp((a.a - .2) / .8, 0., 1.) * 6.); vec3 ort = ${Sc} + d * weit, s = vec3(0.);
      for (int i = 0; i < ${At}; i++) { if (uBlitzOrt[i].w > .002) { vec3 w = uBlitzOrt[i].xyz - ort; float x = clamp(uBlitzOrt[i].x / 72., -1., 1.), k = mix(a.g, x < 0. ? a.r : a.b, abs(x)); s += uBlitzFarbe[i] * uBlitzOrt[i].w * k / (1. + dot(w, w) / 9000.); } }
      vec3 c = l * (1. - .25 * regen) + f.rgb * s * .52 * f.a;
      // Feuerwerk leuchtet auch im Dunst vor der Stadt und zwischen den Hügeln
      float tief = 1. - exp(-(weit - 230.) * mix(.00025, .0011, dunst)); c += luftSchein(${Sc}, d, 40.) * tief * (.026 + .012 * regen) * f.a;
      gl_FragColor = vec4(c, f.a);${Yt}}`})),-10),p={zeit:t,hoehe:{value:1080},regen:f.regen,stark:{value:1}},h={ort:[],dat:[],ton:[]},M=5,y=()=>(M=M*16807%2147483647)/2147483647,x=(_,b,T,I,U,Y,V,B=0)=>{h.ort.push(_,b,T,I),h.dat.push(U,Y,y()*6.283,B),h.ton.push(...V)};for(let[_,b,T,I]of c.lampen)x(_,b,T,.27*I,0,21*I,y()<.12?[1,.8,.58]:[1,.6+y()*.06,.25+y()*.06]);for(let[_,b,T]of c.ketten)x(_,b,T,.075,1,9,[1,.64,.3]);for(let _=0;_<9;_++)for(let b=0;b<2;b++)x(0,.95,Mn-9.5-_%2*2.4,.2,2,b?9:22,b?[1,.05,.02]:[1,.9,.74],_+(b?.5:0));let z=(_,b,T,I,U,Y,V,B,ue)=>{for(let W=1;W<B;W++){let Z=W/B;x(_+(I-_)*Z,b+(U-b)*Z-V*4*Z*(1-Z),T+(Y-T)*Z,.11,1,13,ue[W%ue.length])}};for(let _=0;_<5;_++)z(3+_*11,6.2,Mn-3,3+(_+1)*11,6.2,Mn-3,.9,16,[[1,.62,.28],[1,.74,.45]]);{let _=m();u(_,"ort",h.ort,4),u(_,"dat",h.dat,4),u(_,"ton",h.ton,3),_.instanceCount=h.ort.length/4;let b=g(new Ne(_,new qe({transparent:!0,depthWrite:!1,blending:yn,uniforms:p,vertexShader:`attribute vec4 ort, dat; attribute vec3 ton; uniform float zeit, hoehe, regen, stark; varying vec2 vQ; varying vec4 vF; varying float vK;
      void main() { vec3 p = ort.xyz; float hell = dat.y * stark;
        if (dat.x > .5 && dat.x < 1.5) hell *= .55 + .45 * sin(zeit * (1.1 + fract(dat.z * 7.) * 2.2) + dat.z * 9.) * sin(zeit * .7 + dat.z * 3.);
        if (dat.x > 1.5) { float nr = floor(dat.w), hin = mod(nr, 2.) < .5 ? 1. : -1., tempo = 7. + 2.5 * fract(nr * .37), t = zeit * tempo + nr * 57.; p.x = hin * (mod(t, 330.) - 165.) + 60.; bool hinten = fract(dat.w) > .3; p.x += hin * (hinten ? -2. : 2.); p.y += p.x < -88. ? 3.2 : 0.; hell *= smoothstep(-62., -56., p.x) * smoothstep(206., 198., p.x); }
        vec4 v = viewMatrix * vec4(p, 1.); float px = projectionMatrix[1][1] * hoehe * .5 / max(1., -v.z), r = ort.w * px, g = max(r, .62); hell *= (r * r) / (g * g); float hof = dat.x < .5 ? 11. : dat.x < 1.5 ? 3.4 : 6.; vK = hof; vQ = position.xy * hof; vF = vec4(ton, 1.) * hell; v.xy += position.xy * hof * g / px; v.z += .6; gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec2 vQ; varying vec4 vF; varying float vK; uniform float regen; void main() { float r = length(vQ), rand = smoothstep(vK, vK * .35, r); float k = exp(-r * r * 1.1) + (.0085 + .008 * regen) / (.10 + r * r * .06) * rand * step(5., vK) + .012 * exp(-r * .9) * rand; gl_FragColor = vec4(vF.rgb * k, 1.);${Yt}}`})),-6);b.onBeforeRender=T=>{let I=T.getRenderTarget();p.hoehe.value=I?I.height:T.domElement.height,b.material.uniformsNeedUpdate=!0}}{let _=m(),b=[],T=[];for(let[I,U,Y,V,B,ue]of c.fenster)Math.cos(ue)<.6||(b.push(I,U,Y,ue),T.push(V/2,B/2,y(),y()));u(_,"ort",b,4),u(_,"dat",T,4),_.instanceCount=b.length/4,g(new Ne(_,new qe({transparent:!0,depthWrite:!1,blending:yn,side:st,uniforms:{zeit:t},vertexShader:"attribute vec4 ort, dat; uniform float zeit; varying vec2 vQ; varying vec3 vF; void main() { float c = cos(ort.w), s = sin(ort.w); vec2 q = position.xy * dat.xy; vQ = position.xy; vec3 p = ort.xyz + vec3(c * q.x, q.y, -s * q.x); float t = zeit / (26. + 60. * dat.z) + dat.w * 7., an = step(.46, fract(sin(floor(t) * 12.9898 + dat.z * 78.2) * 43758.5)); float tv = step(.90, dat.w); vF = mix(vec3(1., .62, .28) * (.5 + .9 * dat.z), vec3(.35, .55, 1.) * (.35 + .25 * sin(zeit * 5. + dat.z * 9.) * sin(zeit * 13.7) + .2 * step(.6, fract(zeit * .31 + dat.z))), tv) * an; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`varying vec2 vQ; varying vec3 vF; void main() { vec2 a = abs(fract((vQ * .5 + .5) * vec2(2., 3.)) - .5); gl_FragColor = vec4(vF * step(max(a.x, a.y), .44) * (.8 + .25 * vQ.y), 1.);${Yt}}`})),-7)}let R={x:98,y:18.6,z:Mn-6.5,r:15.4},S={zeit:t,hell:{value:1},...yt};{let _=new bt(38,38).translate(R.x,R.y,Mn+.05);g(new Ne(_,new qe({transparent:!0,premultipliedAlpha:!0,depthWrite:!1,uniforms:S,vertexShader:"varying vec2 vQ; varying vec3 vW; void main() { vQ = (uv - .5) * 38.; vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vQ; varying vec3 vW; uniform float zeit, hell; ${an}
      float strich(float d, float b, float px) { return clamp((b - abs(d)) / px + .5, 0., 1.) * min(1., 2. * b / px + .25); }
      void main() { float r = length(vQ), px = max(fwidth(vQ.x), .02), w = atan(vQ.x, vQ.y) + zeit * .055, R = ${R.r.toFixed(2)}; if (r > R + 3.2) discard; const float TAU = 6.2831853, N = 16.;
        float s = (fract(w * N / TAU) - .5) * TAU / N * r, s2 = (fract(w * N / TAU + .5) - .5) * TAU / N * r;
        float a = max(max(strich(r - R, .10, px), strich(r - R + 1.5, .07, px)), max(strich(s, .05, px), strich(s2, .05, px) * .7) * step(r, R)); a = max(a, step(r, 1.1));
        float zick = abs(fract(w * 48. / TAU) - .5) * 2.; a = max(a, strich((r - R + 1.5 * zick) * .8, .05, px) * step(R - 1.5, r) * step(r, R) * .7);
        vec3 stahl = vec3(.62, .64, .68), licht = feuerLicht(vec3(vW.xy, ${(Mn-6).toFixed(1)}), vec3(0., .1, .99)); vec3 c = stahl * (vec3(.030, .024, .020) + licht * .8) * a;
        // Leuchtpunkte auf Ring und Speichen, die Farbe wandert
        float lauf = w * 3. / TAU - zeit * .09 + r * .03; vec3 bunt = mix(vec3(1., .66, .32), mix(vec3(1., .12, .10), vec3(1., .80, .52), .5 + .5 * sin(TAU * lauf)), .5 + .5 * sin(zeit * .11));
        float q = (fract(w * 64. / TAU) - .5) * TAU / 64. * R, p1 = exp(-(q * q + (r - R) * (r - R)) * 9.), sp = (fract(r / 1.15) - .5) * 1.15, p2 = exp(-(s * s + sp * sp) * 13.) * step(1.5, r) * step(r, R - .3);
        vec3 l = bunt * (p1 * 2.5 + p2 * 1.15) + bunt * .05 * exp(-abs(r - R) * 1.1) + vec3(1., .7, .4) * 1.3 * exp(-r * r * 1.4);
        // Gondeln hängen immer gerade
        float nr = floor(w * N / TAU + .5), gw = nr * TAU / N - zeit * .055; vec2 g = vQ - vec2(sin(gw), cos(gw)) * R - vec2(0., -1.35); vec2 b = abs(g) - vec2(.78, .62); float ka = clamp(-(max(b.x, b.y)) / px + .5, 0., 1.), dach = clamp(-(max(abs(g.x) - .95 + (g.y - .8) * 1.1, abs(g.y - .98) - .26)) / px + .5, 0., 1.);
        vec3 gf = mod(nr, 3.) < .5 ? vec3(.55, .05, .06) : mod(nr, 3.) < 1.5 ? vec3(.70, .62, .50) : vec3(.05, .20, .36); c = mix(c, gf * (vec3(.05) + licht) + vec3(1., .60, .27) * .55 * smoothstep(.0, .25, g.y) * step(abs(g.x), .62), ka); c = mix(c, gf * .8 * (vec3(.06) + licht), dach); a = max(a, max(ka, dach));
        gl_FragColor = vec4(c + l * hell, a);${Yt}}`})),-5)}let P={zeit:t,jubel:{value:0},schlag:{value:0},hinten:{value:1},...yt};{let _=m(),b=[],T=[],I=640;for(let Y=0;Y<I;Y++){let V=y(),B,ue=.34,W=Mn+.1+y()*.5;V<.8?(B=-64+266*y(),y()<.45&&(B=26+(y()+y()+y()-1.5)*38),Math.abs(B)<210&&y()<.3&&(B=Math.round(B/7)*7+(y()-.5)*2.6)):V<.93?(B=-172+82*y(),ue=2.45+5.2*(1-((B+131)/45)**2)-1.05+.55):B=-296+112*y(),b.push(B,ue,W,1.52+y()*.36),T.push(y(),y(),y(),y())}u(_,"ort",b,4),u(_,"dat",T,4),_.instanceCount=I,g(new Ne(_,new qe({transparent:!0,premultipliedAlpha:!0,depthWrite:!1,uniforms:P,vertexShader:`attribute vec4 ort, dat; uniform float zeit, jubel, schlag; varying vec2 vQ; varying vec4 vD; varying vec3 vL; varying float vArm, vHandy; ${an}
      void main() { float an = smoothstep(dat.x * .8, dat.x * .8 + .2, jubel); vArm = an; vD = dat; vHandy = step(.80 - .62 * jubel, dat.y) * step(.02, jubel + step(.86, dat.y)); vec2 q = position.xy * vec2(.95, 1.25) + vec2(0., 1.25); vQ = q; float huepf = an * .10 * abs(sin(schlag * 3.14159 + dat.z * .9)); float h = ort.w / 1.75; vec3 p = ort.xyz + vec3(q.x * h, q.y * h + huepf, 0.); p.x += sin(zeit * .5 + dat.z * 40.) * .04 * q.y; vL = feuerLicht(ort.xyz + vec3(0., 1., 0.), vec3(0., .25, .97)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying vec2 vQ; varying vec4 vD; varying vec3 vL; varying float vArm, vHandy; uniform float zeit, schlag, hinten;
      float strecke(vec2 p, vec2 a, vec2 b, float r) { vec2 q = p - a, s = b - a; return length(q - s * clamp(dot(q, s) / dot(s, s), 0., 1.)) - r; }
      void main() { vec2 q = vQ; float px = max(fwidth(q.x), .004), sw = sin(schlag * 1.5708 + vD.z * 2.) * .16;
        float kopf = length((q - vec2(0., 1.58)) * vec2(1.12, 1.)) - .125, rumpf = strecke(q, vec2(0., .92), vec2(0., 1.28), .20 + .03 * vD.w), bein = min(strecke(q, vec2(-.09, .85), vec2(-.11, .06), .085), strecke(q, vec2(.09, .85), vec2(.12, .06), .085));
        vec2 hl = mix(vec2(-.30, .82), vec2(-.34 + sw, 2.02), vArm), hr = mix(vec2(.30, .84), vec2(.32 + sw, 2.06), max(vArm, vHandy * .75)); float arm = min(strecke(q, vec2(-.20, 1.36), hl, .055), strecke(q, vec2(.20, 1.36), hr, .055));
        float d = min(min(kopf, rumpf), min(bein, arm)), a = clamp(-d / px + .5, 0., 1.); vec3 jacke = .5 + .5 * cos(6.283 * (vD.w * .9 + vec3(0., .33, .67))); jacke = mix(vec3(dot(jacke, vec3(.33))), jacke, .38) * (.04 + .20 * vD.x * vD.x); if (kopf < px) jacke = vec3(.24, .15, .11);
        float rand = smoothstep(-.09, 0., d); vec3 c = jacke * (vL * 1.1 + vec3(.012, .011, .012) * hinten) + vec3(1., .58, .25) * .085 * rand * hinten;
        vec2 h = q - hr - vec2(0., .07); float hd = length(h), lp = vHandy * (exp(-hd * hd * 260.) * 15. + .30 * exp(-hd * 11.)); gl_FragColor = vec4(c * a + vec3(.86, .93, 1.) * lp, a);${Yt}}`})),-4).layers.enable(Dt)}return{wand:v,werte:f,orte:c,RAD:R,stelle(_,b){f.licht.value={klar:n,schnee:r,blau:s}[_],f.farbe.value=_==="schnee"?a:o,f.dunst.value=b.dunst,p.stark.value=_==="blau"?.82:1,P.hinten.value=_==="blau"?1.6:1},bilder:[n,o,l],laden(){for(let _ of this.bilder)e.initTexture(_)},tick(_,b,T){P.jubel.value+=(T-P.jubel.value)*Math.min(1,_*2.5),P.schlag.value=b.schlag||t.value*2.07,f.regen.value+=((b.regen||0)-f.regen.value)*Math.min(1,_)}}}var ux=[.92,.6,.36],Va=[512,256,256],Ts=38,As=[[3,.02],[6,.052],[12,.125]],Uu="varying vec2 ort; void main() { ort = uv; gl_Position = vec4(position.xy, 0., 1.); }";function Nu({szene:i,kamera:e,renderer:t,zeit:n}){let r=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float")?pi:bn,s=Math.min(16,t.capabilities.getMaxAnisotropy()),o=new Ne(new bt(2,2)),a=new $n,l=new Pi;o.frustumCulled=!1,a.add(o);let c=(O,k)=>{o.material=O,t.setRenderTarget(k),t.render(a,l)},d=31,f=()=>(d=d*16807%2147483647)/2147483647,u=(O,k,ne,se)=>Array.from({length:Ts},(A,G)=>{let w,te,q;do{let oe=(f()-.5)*se+(f()<.25?Math.PI*.5:0)+.5,fe=k*(ne/k)**((G+f())/Ts);w=Math.round(Math.cos(oe)*fe),te=Math.round(Math.sin(oe)*fe),q=Math.hypot(w,te)}while(q<k*.8);return{x:w,y:te,l:q,w:Math.sqrt(9.81*Math.PI*2*q/O),p:f()*6.283,a:Math.sqrt(2/Ts)*(.75+.5*f())}}),m=47,g=7.3,v=[[m,2,24,2.4],[g,2.2,30,3.4]].map(([O,k,ne,se])=>{let A=u(O,k,ne,se);return{m:O,W:A,uni:{w:{value:A.map(G=>new Ge(G.x*Math.PI*2,G.y*Math.PI*2,G.a,0))}},ziel:new nn(Va[0],Va[0],{type:r,depthBuffer:!1,generateMipmaps:!0,minFilter:Pt,magFilter:_t,wrapS:en,wrapT:en,anisotropy:s})}});for(let O of v)O.stoff=new qe({uniforms:O.uni,depthTest:!1,depthWrite:!1,vertexShader:Uu,fragmentShader:`varying vec2 ort; uniform vec4 w[${Ts}]; void main() { vec2 s = vec2(0.); for (int i = 0; i < ${Ts}; i++) s += normalize(w[i].xy) * w[i].z * cos(dot(w[i].xy, ort) + w[i].w); gl_FragColor = vec4(s, dot(s, s), 1.); }`});let p=O=>new nn(64,64,{type:r,depthBuffer:O,generateMipmaps:!1,minFilter:_t,magFilter:_t}),h=p(!0),M=As.map(()=>[p(!1),p(!1)]),y=new kt;y.matrixAutoUpdate=!0,y.layers.set(Dt);let x={value:new We},z={bild:{value:null},dy:{value:0},s:{value:3}},R=new qe({uniforms:z,depthTest:!1,depthWrite:!1,vertexShader:Uu,fragmentShader:"varying vec2 ort; uniform sampler2D bild; uniform float dy, s; void main() { vec3 c = vec3(0.); float g = 0.; for (int i = -7; i <= 7; i++) { float x = float(i), q = exp(-x * x / (2. * s * s)), y = ort.y + x * dy; c += min(texture2D(bild, vec2(ort.x, abs(y))).rgb, vec3(60.)) * q; g += q; } gl_FragColor = vec4(c / g, 1.); }"}),S={zeit:n,rb:{value:Ss()},wA:{value:v[0].ziel.texture},wB:{value:v[1].ziel.texture},s0:{value:h.texture},s1:{value:M[0][1].texture},s2:{value:M[1][1].texture},s3:{value:M[2][1].texture},spiegelM:x,tief:{value:new Ie},licht:{value:new Ie},regen:{value:0},wind:{value:0},proTan:{value:1},proBreit:{value:1},bahn:{value:.42},drift:{value:new He},boote:{value:Array.from({length:9},()=>new Ge(0,0,0,0))},...yt},P=new Ne(new bt(1800,300).rotateX(-Math.PI/2).translate(0,St,Mn+149.6),new qe({uniforms:S,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vW; uniform sampler2D rb, wA, wB, s0, s1, s2, s3; uniform mat4 spiegelM; uniform float zeit, regen, wind, proTan, proBreit, bahn; uniform vec2 drift; uniform vec3 tief, licht; uniform vec4 boote[9]; ${an}
    vec3 hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
    // Ring eines Regentropfens je Zelle: läuft auseinander und wird schwächer
    vec2 ring(vec2 p, float t) { vec2 i = floor(p), f = fract(p) - .5; vec3 h = hash(i); float a = t * (.9 + .5 * h.x) + h.y * 9., k = floor(a); a -= k; h = hash(i + k * 13.7); vec2 d = f - (h.xy - .5) * .42; float r = max(length(d), 1e-3), q = r - a * .40; return d / r * sin(q * 70.) * exp(-q * q * 260.) * (1. - a) * (1. - a) * smoothstep(.5, .38, r) * step(h.z, .25 + .75 * regen); }
    mat2 dreh(float w) { float c = cos(w), s = sin(w); return mat2(c, s, -s, c); }
    vec3 stufe(vec2 q, float sp) { vec3 a = texture2D(s0, q).rgb, b = texture2D(s1, q).rgb; if (sp < .020) return mix(a, b, sp / .020); vec3 c = texture2D(s2, q).rgb; if (sp < .052) return mix(b, c, (sp - .020) / .032); return mix(c, texture2D(s3, q).rgb, min(1., (sp - .052) / .073)); }
    void main() { vec2 p = vW.xz + drift; vec3 blick = cameraPosition - vW; float weit = length(blick); vec3 V = blick / weit;
      // Böen: Streifen mit rauem und fast glattem Wasser treiben langsam über den See
      vec4 n = texture2D(rb, p * vec2(.0021, .0056) + vec2(zeit * .0012, zeit * .0006)), n2 = texture2D(rb, p * vec2(.011, .021) - vec2(zeit * .003, 0.)); float boe = smoothstep(.34, .68, n.r * .7 + n2.g * .3), rau = mix(mix(.42, 1.15, boe), 1.5 + .7 * boe, wind) + .25 * regen;
      mat2 d1 = dreh(.35), d2 = dreh(-.62), d3 = dreh(1.17); vec4 a = texture2D(wA, d1 * p / ${m.toFixed(1)}), b = texture2D(wB, d2 * p / ${g.toFixed(1)}), c = texture2D(wB, d3 * p / 17.9 + .37);
      float ka = .0125 + .048 * wind, kb = .0240 * rau, kc = .0165 * rau; vec2 m = (a.xy * d1) * ka + (b.xy * d2) * kb + (c.xy * d3) * kc;
      float streu = max(0., a.z - dot(a.xy, a.xy)) * .5 * ka * ka + max(0., b.z - dot(b.xy, b.xy)) * .5 * kb * kb + max(0., c.z - dot(c.xy, c.xy)) * .5 * kc * kc + (.000105 + .0011 * regen + .0004 * wind) * rau;
      if (regen > .01) { float nah = smoothstep(34., 9., weit); if (nah > 0.) m += (ring(p * 2.3, zeit) + ring(p * 3.7 + 5.3, zeit * 1.13) + ring(p * 6.1 + 1.7, zeit * 1.31) * .8) * .62 * nah * min(1., regen * 1.6); }
      // Flach über das Wasser gesehen zeigen sich vor allem die Wellenseiten, die sich zum Betrachter neigen: Das Spiegelbild greift höher in den Himmel
      vec2 hin = normalize(V.xz); float alle = streu + .5 * (ka * ka + kb * kb + kc * kc); m -= hin * min(.045, alle * .9 / (V.y + .035));
      vec3 N = normalize(vec3(-m.x, 1., -m.y)), R = reflect(-V, N); R.y = abs(R.y) + .0005; R = normalize(R);
      // Wo trifft der gespiegelte Strahl auf? Das Ufer steht bei z ${Mn}, Boote sind näher
      float d = clamp((vW.z - ${Mn.toFixed(1)}) / max(.05, -R.z), 8., 600.); for (int i = 0; i < 9; i++) { vec2 w = boote[i].xy - vW.xz; float l = dot(w, R.xz), quer = length(w - R.xz * l); d = mix(d, clamp(l, 1., d), smoothstep(boote[i].z * 1.5, boote[i].z * .8, quer) * step(-boote[i].z * .3, l) * step(.1, boote[i].z)); }
      vec4 q = spiegelM * vec4(vW + R * d, 1.); vec2 ort = clamp(q.xy / q.w, vec2(.001, .002), vec2(.999));
      float sp = .0035 + 2.3 * sqrt(streu) * d / (weit + d), sq = sp * V.y * proBreit; vec3 bild; // je näher das Gespiegelte am Wasser steht, desto schärfer
      if (weit < 110.) { sq *= smoothstep(110., 70., weit); bild = (stufe(ort - vec2(sq * 1.9, 0.), sp) + stufe(ort - vec2(sq * .6, 0.), sp) + stufe(ort + vec2(sq * .6, 0.), sp) + stufe(ort + vec2(sq * 1.9, 0.), sp)) * .25; } else bild = stufe(ort, sp); // schräg von oben gesehen streuen kleine Wellen auch zur Seite
      // Einzelne steile Wellen fangen das Feuerwerk weit oben ein und ziehen seine Farben als Bahnen über den See
      vec2 hoch = vec2(ort.x, min(ort.y + .17 * proTan * d / (weit + d), .97)); bild += min(texture2D(s3, hoch).rgb, vec3(6.)) * bahn * (.55 + .45 * boe);
      float cosv = clamp(dot(V, N), 0., 1.), f = .055 + .945 * pow(1. - clamp(cosv + sqrt(streu) * .8, 0., 1.), 4.2); f *= 1. - .22 * regen;
      vec3 blitz = feuerLicht(vW, vec3(0., 1., 0.)); vec3 koerper = tief * (1. + 6. * dot(m, vec2(.3, .7))) + blitz * vec3(.0045, .0125, .0165) + bild * vec3(.004, .010, .012);
      vec3 erg = bild * f * vec3(.96, .985, 1.) + koerper * (1. - f);
      // Dunst über dem Wasser in der Ferne
      erg += (licht * .0016 + blitz * .010) * smoothstep(60., 250., weit) * (1. + 1.5 * regen);
      gl_FragColor = vec4(max(erg, vec3(0.)), 1.);${Yt}}`}));P.frustumCulled=!1,P.renderOrder=4,i.add(P);let _=0,b=0,T=0,I=-1,U=0,Y=new He,V=new X,B=new Dn,ue=new Ge,W=new Ge,Z=[[-1,-1],[1,-1],[-1,.2],[1,.2]];function j(){e.updateMatrixWorld(),V.set(0,0,-1).transformDirection(e.matrixWorld);let O=Math.atan2(-V.x,-V.z),k=Math.cos(O),ne=Math.sin(O),se=e.matrixWorld.elements;y.position.set(se[12],2*St-se[13],se[14]),y.rotation.set(0,O,0),y.updateMatrixWorld(),y.matrixWorldInverse.copy(y.matrixWorld).invert();let A=.05,G=.02;for(let[Se,Ee]of Z){V.set(Se,Ee,.5).unproject(e).sub(e.position);let be=-(V.x*ne+V.z*k),Xe=V.x*k-V.z*ne;be>.01&&(A=Math.max(A,Math.abs(Xe)/be),G=Math.max(G,-V.y/be))}A=Math.min(A*1.05+.015,3);let w=Math.tan(Math.min(Math.atan(G),.42)+Math.min(.19,Math.atan(G)*.8+.03)),te=.3;y.projectionMatrix.makePerspective(-A*te,A*te,w*te,0,te,1700),t.getDrawingBufferSize(Y);let oe=Y.y*.5*e.projectionMatrix.elements[5]*ux[_],fe=Math.min(2560,Math.ceil(2*A*oe/64)*64),D=Math.min(1280,Math.ceil(w*oe/32)*32);(fe>b||D>T||fe<b*.7||D<T*.7)&&(b=fe,T=D,h.setSize(fe,D),M.forEach((Se,Ee)=>{for(let be of Se)be.setSize(Math.round(fe*(_?.75:1)),Math.max(12,Math.round(D/As[Ee][0])))})),As.forEach(Se=>{Se[2]=Se[1]/w}),S.proTan.value=1/w,S.proBreit.value=.5/A,x.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(y.projectionMatrix).multiply(y.matrixWorldInverse),B.set(V.set(0,1,0),-(St-.01)).applyMatrix4(y.matrixWorldInverse),ue.set(B.normal.x,B.normal.y,B.normal.z,B.constant);let Re=y.projectionMatrix.elements;W.set((Math.sign(ue.x)+Re[8])/Re[0],(Math.sign(ue.y)+Re[9])/Re[5],-1,(1+Re[10])/Re[14]),ue.multiplyScalar(2/ue.dot(W)),Re[2]=ue.x,Re[6]=ue.y,Re[10]=ue.z+1-.003,Re[14]=ue.w,y.projectionMatrixInverse.copy(y.projectionMatrix).invert()}function re(){for(let O of v)O.W.forEach((k,ne)=>{O.uni.w.value[ne].w=(k.p-k.w*n.value)%6.2831853}),c(O.stoff,O.ziel)}function F(){i.children.length!==I&&(I=i.children.length,i.traverse(A=>{A.isLight&&A.layers.enable(Dt)}));let O=t.getRenderTarget(),k=t.autoClear,ne=t.shadowMap.needsUpdate;t.autoClear=!0,t.shadowMap.needsUpdate=!1,(_<2||U++%2===0)&&re(),j(),P.visible=!1,t.setRenderTarget(h),t.render(i,y),P.visible=!0;let se=h;for(let A=0;A<3;A++){let[G,w]=M[A],te=A?As[A-1][2]:0,q=Math.sqrt(Math.max(1e-6,As[A][2]**2-te**2));z.bild.value=se.texture,z.dy.value=q*.25,z.s.value=2.6,c(R,G),z.bild.value=G.texture,z.dy.value=q*.32,z.s.value=2.4,c(R,w),se=w}t.setRenderTarget(O),t.autoClear=k,t.shadowMap.needsUpdate=ne}return{netz:P,werte:S,spiegel:h,streifen:M,kam:y,spiegeln:F,tafeln:v,stelle(O){S.tief.value.copy(O.tiefe),S.licht.value.copy(O.stadt).multiplyScalar(3).add(O.rand)},guete(O){_=O,b=T=0;for(let k of v)k.ziel.setSize(Va[O],Va[O])},tick(O,k){let ne=Math.min(1,O*1.2);S.regen.value+=((k.regen||0)-S.regen.value)*ne,S.wind.value+=(Math.min(1,k.wind||0)-S.wind.value)*ne,S.drift.value.x-=(k.windX||0)*O*.35}}}var fx=[1,.6,.35];function ku({szene:i,zeit:e}){let t=77,n=()=>(t=t*16807%2147483647)/2147483647,r={zeit:e,menge:{value:0},luft:{value:new X},licht:{value:new Ie},seite:{value:1},...yt},s=(d,f,u)=>{let m=new Mt;m.setAttribute("position",new Qe([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),m.setIndex([0,1,2,0,2,3]),m.setAttribute("los",new at(Float32Array.from({length:d*4},n),4)),m.instanceCount=d;let g={...r,menge:{value:0}},v=new Ne(m,new qe({transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:st,uniforms:g,vertexShader:`attribute vec4 los; uniform float zeit, menge, seite; uniform vec3 luft, licht; centroid varying vec2 vQ; varying vec4 vF; ${an}
${f}`,fragmentShader:`centroid varying vec2 vQ; varying vec4 vF;
${u}`}));return v.frustumCulled=!1,v.renderOrder=60,v.visible=!1,i.add(v),{m:v,n:d,g:m,uni:g}},o=`(p.y < .02 && p.z > ${(bc.vorn-.05).toFixed(2)} && abs(p.x) < ${(bc.breit/2+.05).toFixed(2)}) || p.y < ${St.toFixed(2)}`,a=s(4200,`void main() { vec3 kasten = vec3(0., 19., 30.), fall = vec3(luft.x * 4.5, -9.4 - 1.6 * los.w, luft.z); vec3 p = vec3(los.x, los.y, los.z * los.z) ; float z = -(.9 + p.z * 29.); p = vec3((p.x - .5) * 2. * (1. - z * 1.25 * seite), fract(p.y + zeit * fall.y / kasten.y) * kasten.y - 2.6, z + ${wt.z.toFixed(2)}); p.x += fall.x * (p.y / -fall.y) * -1.; float an = step(fract(los.w * 17.3 + los.x * 5.1), menge); if (${o}) an = 0.;
      vec3 r = normalize(fall), zu = normalize(cameraPosition - p), s = normalize(cross(r, zu)); float weit = distance(cameraPosition, p), b = max(.0010, weit * .00050); float lang = .24 + .22 * los.w; vQ = position.xy; vec3 o = p + s * position.x * b - r * position.y * lang * an; gl_Position = projectionMatrix * viewMatrix * vec4(o, 1.);
      vec3 l = licht * .85 + (feuerLicht(p, -zu) * .8 + feuerLicht(p, vec3(0., 1., 0.)) * .3) * .62; vF = vec4(l, .10) * an * smoothstep(.7, 1.6, weit) * mix(1., .55, smoothstep(6., 28., weit)); }`,`void main() { float a = clamp(1. - vQ.x * vQ.x, .25, 1.) * smoothstep(0., .18, vQ.y) * (1. - smoothstep(.55, 1., vQ.y)); gl_FragColor = vec4(vF.rgb * a, vF.a * a);${Yt}}`),l=s(9e3,`void main() { vec3 kasten = vec3(0., 30., 46.); float t = zeit * (.62 + .5 * los.w), tz = los.z * sqrt(los.z); vec3 p = vec3(0.); p.y = fract(los.y - t / kasten.y) * kasten.y - 2.6; float z = 1.1 + tz * 45.; p.z = ${wt.z.toFixed(2)} - z; p.x = (fract(los.x + zeit * luft.x * .8 / (2. + 2.5 * z * seite)) - .5) * (2. + 2.5 * z * seite); p.x += sin(zeit * (.7 + los.w) + los.x * 40.) * .16 + luft.x * .3 * sin(zeit * 1.7 + los.y * 9.); p.z += cos(zeit * (.6 + los.x) + los.w * 30.) * .12; float an = step(fract(los.w * 13.7 + los.x * 3.3), menge); if (${o}) an = 0.;
      vec4 v = viewMatrix * vec4(p, 1.); float weit = -v.z, r = .0060 + .0095 * los.w * los.w , un = .0020 * max(0., 3.0 - weit); float g = max(r + un, weit * .00072); vQ = vec2(position.x, position.y * 2. - 1.); v.xy += vQ * g * an; gl_Position = projectionMatrix * v; vec3 l = licht * .95 + (feuerLicht(p, vec3(0., .5, -.86)) * .8 + feuerLicht(p, vec3(0., 1., 0.)) * .4) * .9; float d = r * r / (g * g); vF = vec4(l, .55) * min(1., d * 1.6) * an * smoothstep(.7, 1.5, weit); }`,`void main() { float r = dot(vQ, vQ); float a = 1. - smoothstep(.25, 1., r); gl_FragColor = vec4(vF.rgb * a, vF.a * a);${Yt}}`),c=0;return{regen:a,schnee:l,stelle(d){r.licht.value.copy(d.licht).multiplyScalar(d.schnee?.3:.2),c=d.schnee},guete(d){for(let f of[a,l])f.g.instanceCount=Math.round(f.n*fx[d])},tick(d,f){let u=Math.min(1,d*1.4),m=(f.regen||0)*(c?0:1);a.uni.menge.value+=(m-a.uni.menge.value)*u,l.uni.menge.value+=(Math.min(1,c*(.72+.5*(f.regen||0)))-l.uni.menge.value)*(d>.5?1:u),a.m.visible=a.uni.menge.value>.01,l.m.visible=l.uni.menge.value>.01;let g=(f.windX||0)*(.35+(f.wind||0));r.luft.value.x+=(g+.12-r.luft.value.x)*u,r.seite.value=f.hochkant?.62:1}}}var dx={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},px={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},mx={POSITION:"position",NORMAL:"normal",TEXCOORD_0:"uv"};async function Ou(i){let e=await gx(i);if(!e.ok)throw new Error("Modell fehlt: "+i);let t=await e.arrayBuffer(),n=new DataView(t).getUint32(12,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,20,n))),s=28+n,o={},a=l=>{let c=r.accessors[l],d=r.bufferViews[c.bufferView],f=px[c.type];return new nt(new dx[c.componentType](t,s+(d.byteOffset||0)+(c.byteOffset||0),c.count*f),f,!!c.normalized)};for(let l of r.nodes){if(l.mesh==null)continue;let c=r.meshes[l.mesh].primitives[0],d=new xt;for(let[f,u]of Object.entries(c.attributes))d.setAttribute(mx[f]||"a"+f[1]+f.slice(2).toLowerCase(),a(u));d.setIndex(a(c.indices)),o[l.name]=d}return o.extras=r.asset.extras||{},o}var wy=new Yn;var Sy=new $t({color:"#ffe2ac",emissive:"#ffb45a",emissiveIntensity:3.2,roughness:.3});async function gx(i){let e=i.split("/").pop(),t=await fetch(new URL("./modelle/"+e+".bin",import.meta.url));if(!t.ok)throw Error("Modell fehlt: "+e);return new Response(t.body.pipeThrough(new DecompressionStream("gzip")))}var Vr=[[0,-20,-64,.35,4],[2,14.5,-84,-.5,2.4],[3,45,-172,.09,14],[1,-50,-124,-.3,4.2],[0,60,-98,2.75,4],[1,92,-150,2.9,4.2],[2,-70,-80,.8,2.4],[0,-7,-136,3,4]],Bu=i=>new Promise((e,t)=>new Yn().load(new URL("./material/"+i,import.meta.url).href,n=>{n.colorSpace=vn,n.flipY=!1,n.anisotropy=4,e(n)},void 0,()=>t(new Error("Bild fehlt: "+i))));async function Vu({szene:i,zeit:e}){let[t,n,r]=await Promise.all([Ou("../feuerwerk/modelle/see.glb"),Bu("see-boote-farbe.webp"),Bu("see-boote-licht.webp")]),s=t.Boote,{bereiche:o,lichter:a,handys:l}=t.extras,c=Vr.length,d={farbe:{value:n},licht:{value:r},ort:{value:Vr.map(m=>new Ge(m[1],St,m[2],m[3]))},neig:{value:Vr.map(()=>new He)},oben:{value:new Ie},stadt:{value:new Ie},...yt},f=`uniform vec4 ort[${c}]; uniform vec2 neig[${c}];
    vec3 lage(vec3 p, int i, float t) { vec2 k = neig[i]; vec4 o = ort[i]; p = vec3(p.x - p.y * k.y, p.y + p.x * k.y + p.z * k.x, p.z - p.y * k.x); float c = cos(o.w), s = sin(o.w); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z) + o.xyz * t; }`;{let m=[],g=[],v=[],p=[],h=[];Vr.forEach(([x],z)=>{let[R,S]=o[x],P=new Map;for(let _=R;_<R+S;_++){let b=s.index.array[_],T=P.get(b);if(T===void 0){T=m.length/3,P.set(b,T);for(let I=0;I<3;I++)m.push(s.attributes.position.array[b*3+I]),g.push(s.attributes.normal.array[b*3+I]);v.push(s.attributes.uv.array[b*2],s.attributes.uv.array[b*2+1]),p.push(z)}h.push(T)}});let M=new xt;M.setAttribute("position",new Qe(m,3)),M.setAttribute("normal",new Qe(g,3)),M.setAttribute("uv",new Qe(v,2)),M.setAttribute("boot",new Qe(p,1)),M.setIndex(h);let y=new Ne(M,new qe({side:st,uniforms:d,vertexShader:`attribute float boot; varying vec2 vUv; varying vec3 vN, vW; ${f} void main() { int i = int(boot + .5); vUv = uv; vW = lage(position, i, 1.); vN = lage(normal, i, 0.); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,fragmentShader:`varying vec2 vUv; varying vec3 vN, vW; uniform sampler2D farbe, licht; uniform vec3 oben, stadt; ${an}
      void main() { vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; vec3 a = texture2D(farbe, vUv).rgb, l = texture2D(licht, vUv).rgb; a *= a; l *= l * 6.; vec3 V = normalize(cameraPosition - vW);
        vec3 c = l + a * (oben * (.55 + .45 * n.y) + stadt * (.35 + .65 * max(0., -n.z)) + feuerLicht(vW, n) * .75); float rand = pow(1. - clamp(dot(n, V), 0., 1.), 4.); c += rand * (oben * .5 + feuerLicht(vW, reflect(-V, n)) * .12) * .5; c += a * stadt * 1.6 * smoothstep(${(St+1.4).toFixed(2)}, ${St.toFixed(2)}, vW.y); c *= smoothstep(${(St-.12).toFixed(2)}, ${(St+.16).toFixed(2)}, vW.y) * .5 + .5; gl_FragColor = vec4(c, 1.);${Yt}}`}));y.frustumCulled=!1,y.layers.enable(Dt),i.add(y)}let u={zeit:e,ort:d.ort,neig:d.neig,jubel:{value:0},schlag:{value:0},hoehe:{value:1080}};{let m=[],g=[],v=[],p=9,h=()=>(p=p*16807%2147483647)/2147483647;Vr.forEach(([x],z)=>{for(let[R,S,P,_,b,T,I,U]of a[x])U>0&&(m.push(R,S,P,z),g.push(_*(_>.12?.8:1),(_>.12?3.2:_>.08?9:14)*U,0,h()),v.push(b,T,I));for(let[R,S,P]of l[x])m.push(R,S,P,z),g.push(.05,26,1,h()),v.push(.84,.92,1)});let M=new Mt;M.setAttribute("position",new Qe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),M.setIndex([0,1,2,0,2,3]),M.setAttribute("platz",new at(new Float32Array(m),4)),M.setAttribute("dat",new at(new Float32Array(g),4)),M.setAttribute("ton",new at(new Float32Array(v),3)),M.instanceCount=m.length/4;let y=new Ne(M,new qe({transparent:!0,depthWrite:!1,blending:yn,uniforms:u,vertexShader:`attribute vec4 platz, dat; attribute vec3 ton; uniform float zeit, jubel, schlag, hoehe; varying vec2 vQ; varying vec3 vF; ${f}
      void main() { vec3 q = platz.xyz; float hell = dat.y * (1. + .08 * sin(zeit * 2.3 + dat.w * 40.)); if (dat.z > .5) { q.x += sin(schlag * 1.5708 + dat.w * 3.) * .22 * jubel; hell *= smoothstep(dat.w * .8, dat.w * .8 + .2, jubel); } vec4 v = viewMatrix * vec4(lage(q, int(platz.w + .5), 1.), 1.); float px = projectionMatrix[1][1] * hoehe * .5 / max(1., -v.z), r = dat.x * px, g = max(r, .62); hell *= r * r / (g * g); vF = ton * hell; vQ = position.xy * 7.; v.xy += vQ * g / px; v.z += .25; gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec2 vQ; varying vec3 vF; void main() { float r = length(vQ), rand = smoothstep(7., 2., r); gl_FragColor = vec4(vF * (exp(-r * r * 1.1) + (.05 * exp(-r * .9) + .010 / (.2 + r * r * .1)) * rand), 1.);${Yt}}`}));y.frustumCulled=!1,y.renderOrder=5,y.layers.enable(Dt),y.onBeforeRender=x=>{let z=x.getRenderTarget();u.hoehe.value=z?z.height:x.domElement.height,y.material.uniformsNeedUpdate=!0},i.add(y)}return{werte:d,stelle(m){d.oben.value.copy(m.mitte).multiplyScalar(1.5),d.stadt.value.copy(m.stadt).multiplyScalar(1.1)},tick(m,g,v,p){let h=e.value,M=1+1.6*(g.wind||0);u.jubel.value+=(v-u.jubel.value)*Math.min(1,m*2.5),u.schlag.value=g.schlag||h*2.07,Vr.forEach(([y,x,z,R,S],P)=>{let _=y===3?.25:y===1?.8:1,b=d.ort.value[P],T=d.neig.value[P],I=P*2.17;b.set(x+Math.sin(h*.05+I)*(y===3?4:1.2),St+.05*_*M*Math.sin(h*1.05+I)+.02*M*Math.sin(h*1.9+I*2),z+Math.cos(h*.043+I)*.9,R+Math.sin(h*.07+I)*.1*(y===3?.15:1)),T.set(.03*_*M*Math.sin(h*.93+I*1.4),.014*_*M*Math.sin(h*.77+I)),p&&p[P].set(b.x,b.z,S,0)})}}}async function Hu({szene:i,kamera:e,renderer:t,zeit:n}){let r=Lu({szene:i,kamera:e,zeit:n}),[s,o]=await Promise.all([Fu({szene:i,renderer:t,zeit:n}),Vu({szene:i,zeit:n})]),a=Nu({szene:i,kamera:e,renderer:t,zeit:n}),l=ku({szene:i,zeit:n});s.laden();let c={namen:Object.keys(Br),jetzt:"klar",umgebung:null,teile:{himmel:r,ufer:s,wasser:a,wetter:l,boote:o}},d={},f=0;{let u=new $n,m=new zr(t),g=t.toneMapping,v=new Ne(s.wand.geometry,s.wand.material),p=new Ne(new Ca(850,32).rotateX(-Math.PI/2).translate(0,-30,0),new Ki),h=new Ne(new Ia(500,500,60,24,1,!0,Math.PI*.72,Math.PI*.56).translate(0,14,0),new Ki({side:st}));t.toneMapping=Wn;let M=r.kugel.parent;v.scale.z=1,u.add(r.kugel,p,h,v);for(let[y,x]of[["klar",Br.klar]])r.stelle(x),s.stelle(y,x),p.material.color.copy(x.tiefe).multiplyScalar(1.6).add(new Ie(.004,.003,.002)),h.material.color.copy(x.stadt).multiplyScalar(3.2),d[y]=m.fromScene(u,.01,.1,1600).texture;t.toneMapping=g,M.add(r.kugel),m.dispose(),p.geometry.dispose(),p.material.dispose(),h.geometry.dispose(),h.material.dispose()}return c.stelle=u=>{let m=Br[u]?u:"klar",g=Br[m];c.jetzt=m,c.werte=g,r.stelle(g),s.stelle(m,g),a.stelle(g),l.stelle(g),o.stelle(g,m),c.umgebung=i.environment=d[m]},c.jubel=u=>{f=Math.min(1,Math.max(0,u))},c.guete=u=>{a.guete(u),l.guete(u)},c.spiegeln=()=>a.spiegeln(),c.tick=(u,m={})=>{r.tick(u,m.regen||0),s.tick(u,m,f),a.tick(u,m),l.tick(u,m),o.tick(u,m,f,a.werte.boote.value)},c.stelle("klar"),c}var Gu=[{id:"rakete_klein",name:"Kleine Rakete",ab:1,bis:1,haeufig:5,wo:"himmel",gross:[.45,.65],formen:["kugel","ring","knister","pfingstrose"]},{id:"rakete_bunt",name:"Bunte Rakete",ab:1,bis:1,haeufig:5,wo:"himmel",gross:[.7,.95],formen:["chrysantheme","doppel","farbwechsel","kreuz","schwarm"]},{id:"rakete_gross",name:"Große Rakete",ab:1,bis:6,haeufig:4,wo:"himmel",gross:[1.05,1.4],formen:["weide","palme","chrysantheme","saturn","blinker"]},{id:"rakete_form",name:"Bilder Rakete",ab:1,bis:1,haeufig:4,wo:"himmel",gross:[.8,1.05],formen:["herz","stern","smiley","spirale"]},{id:"kugelbombe",name:"Kugelbombe",ab:1,bis:8,haeufig:4,wo:"himmel",gross:[1.35,1.75],formen:["pfingstrose","weide","saturn","doppel","chrysantheme"]},{id:"roemer",name:"Römisches Licht",ab:1,bis:8,haeufig:3,wo:"himmel",schuesse:5,gross:[.3,.4],formen:["kometen"]},{id:"vulkan",name:"Vulkan",ab:1,bis:3,haeufig:2,wo:"boden",brennt:3.2},{id:"sonne",name:"Feuerrad",ab:1,bis:3,haeufig:2,wo:"boden",brennt:3.2},{id:"batterie_klein",name:"Kleine Batterie",ab:2,bis:5,haeufig:5,wo:"himmel",schuesse:5,gross:[.5,.75],formen:["kugel","ring","knister","schwarm","kreuz","blinker"]},{id:"batterie_gross",name:"Große Batterie",ab:5,bis:10,haeufig:6,wo:"himmel",schuesse:9,gross:[.65,1],formen:["chrysantheme","weide","doppel","farbwechsel","knister","palme","herz"]}],Wu=i=>Gu.find(e=>e.id===i),ve={rot:"#ff2a1c",orange:"#ff7a1a",gold:"#ffb24a",gelb:"#ffd84a",gruen:"#3cff5a",tuerkis:"#3affd2",blau:"#3f6bff",violett:"#a64bff",rosa:"#ff5ab4",silber:"#dfe9ff",weiss:"#fff4e2"};var Es=512,Rs=7,Ha=()=>{Rs=Rs+1831565813|0;let i=Math.imul(Rs^Rs>>>15,1|Rs);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},Zt=i=>(Ha()-.5)*2*i,gi=i=>{for(let e=i.length-1;e>0;e--){let t=Math.floor(Ha()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i},Is=(i,e,t,n=0,r=1,s=1)=>({x:i,y:e,z:t,f:n,b:r,k:s}),Ft=(i,e=1,t=0,n=.05,r=1,s=1)=>gi(Array.from({length:i},(o,a)=>{let l=1-2*(a+.5)/i,c=Math.sqrt(Math.max(0,1-l*l)),d=a*2.399963,f=e*(1+Zt(n*.7)),u=1.1/Math.sqrt(i);return Is((c*Math.cos(d)+Zt(u))*f,(l+Zt(u))*f,(c*Math.sin(d)+Zt(u))*f,t,r,s)}));function Hr(i,e,t=!0){let n=t?[...i,i[0]]:i,r=[0];for(let s=1;s<n.length;s++)r.push(r[s-1]+Math.hypot(n[s][0]-n[s-1][0],n[s][1]-n[s-1][1]));return Array.from({length:e},(s,o)=>{let a=r.at(-1)*(o+(t?0:.5))/e,l=1;for(;l<r.length-1&&r[l]<a;)l++;let c=(a-r[l-1])/Math.max(1e-6,r[l]-r[l-1]);return[n[l-1][0]+(n[l][0]-n[l-1][0])*c,n[l-1][1]+(n[l][1]-n[l-1][1])*c]})}var mi=(i,e=0,t=1,n=1)=>i.map(([r,s])=>Is(r*t,s*t,Zt(.02),e,1,n)),Cs=(i,e=1,t=0,n=0)=>Array.from({length:i},(r,s)=>[t+Math.cos(s/i*Math.PI*2)*e,n+Math.sin(s/i*Math.PI*2)*e]),Xu=Array.from({length:200},(i,e)=>{let t=e/200*Math.PI*2;return[Math.sin(t)**3*.98,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16.5+.12]}),qu=Array.from({length:10},(i,e)=>{let t=Math.PI/2+e*Math.PI/5,n=e%2?.42:1.05;return[Math.cos(t)*n,Math.sin(t)*n]}),$u={kugel:()=>Ft(230,1,0,.05),pfingstrose:()=>gi([...Ft(416,1,0,.055),...Ft(84,.42,1,.1,.9,1.1)]),chrysantheme:()=>gi([...Ft(280,1,0,.07),...Ft(72,.62,0,.1,.85)]),weide:()=>gi(Ft(310,1,0,.16).map(i=>(i.y=i.y*.86+.16,i))),palme:()=>{let i=[];for(let e=0;e<19;e++){let t=e*2.399963,n=-.18+1.16*(e+.5)/19,r=Math.sqrt(Math.max(.05,1-n*n)),s=1+Zt(.1);for(let o=0;o<3;o++)i.push(Is((Math.cos(t)*r+Zt(.05))*s,(n+Zt(.05))*s,(Math.sin(t)*r+Zt(.05))*s,0,1+Zt(.08),o?.7:1.1))}return i},ring:()=>mi(Cs(84),0),saturn:()=>gi([...Ft(280,.6,0,.05),...Cs(128,1.12).map(([i,e])=>Is(i*(1+Zt(.012)),Zt(.012),e*(1+Zt(.012)),1,1.05,1.05))]),herz:()=>[...mi(Hr(Xu,92),0),...mi(Hr(Xu,60),1,.6,.85)],stern:()=>[...mi(Hr(qu,90),0),...mi(Hr(qu,40),1,.46,.85)],smiley:()=>[...mi(Cs(88),0),...mi([...Cs(9,.105,-.34,.3),[-.34,.3],...Cs(9,.105,.34,.3),[.34,.3]],1,1,1.05),...mi(Hr(Array.from({length:30},(i,e)=>{let t=Math.PI*(1.13+.74*e/29);return[Math.cos(t)*.6,Math.sin(t)*.6+.06]}),30,!1),1,1,1.05)],spirale:()=>[0,1].flatMap(i=>mi(Hr(Array.from({length:90},(e,t)=>{let n=t/89,r=n*Math.PI*2.5+i*Math.PI,s=.07+n*.97;return[Math.cos(r)*s,Math.sin(r)*s]}),74,!1),i)),kreuz:()=>Ft(30,1,0,.05).flatMap(i=>[0,1,2,3].map(()=>({...i}))),knister:()=>Ft(200,1,0,.16),blinker:()=>Ft(210,1,0,.16).map(i=>{let e=.45+.55*Math.cbrt(Ha());return i.x*=e,i.y*=e,i.z*=e,i}),schwarm:()=>Ft(96,.74,0,.3),doppel:()=>gi([...Ft(340,1,0,.045),...Ft(160,.5,1,.05,1.05)]),farbwechsel:()=>Ft(440,1,0,.05),kometen:()=>Ft(26,1,0,.2),brokat:()=>gi(Ft(512,1,0,.2).map(i=>(i.y=i.y*.84+.18,i))),brokatquer:()=>gi(Ft(512,1,0,.2).map(i=>(i.x*=1.7,i.z*=1.7,i.y=i.y*.7+.12,i))),bluete:()=>gi([...Ft(330,1,0,.05),...Ft(120,.52,1,.06)]),faecher:()=>Array.from({length:34},(i,e)=>{let t=Zt(.42),n=Zt(.42),r=.62+.4*Ha();return Is(Math.sin(t)*r,Math.cos(t)*Math.cos(n)*r,Math.sin(n)*r,e%2,1+Zt(.15))})},Tc={},Ga={};function Yu(){let i=Object.keys($u),e=new Float32Array(Es*i.length*2*4);i.forEach((n,r)=>{let s=$u[n]().slice(0,Es);Tc[n]=r,Ga[n]=s.length,s.forEach((o,a)=>{e.set([o.x,o.y,o.z,0],(r*2*Es+a)*4),e.set([o.f,o.b,o.k,0],((r*2+1)*Es+a)*4)})});let t=new qt(e,Es,i.length*2,Ot,Qt);return t.needsUpdate=!0,t}var er={normal:0,wechsel:1,blinker:2,kreuz:3,schwarm:4},Et=i=>({weit:1,k:3,g:9.8,brenn:1.9,streu:.16,schweif:0,dicke:.34,breite:.16,glut:0,glitzer:0,funken:0,knister:0,hell:1,art:er.normal,dreh:"frei",licht:1,rauch:1,...i}),Gr={kugel:Et({brenn:1.7}),pfingstrose:Et({brenn:2.1,dicke:.4}),chrysantheme:Et({k:2.3,brenn:2.15,schweif:1.05,breite:.17,glut:.1,glitzer:.55,funken:2}),weide:Et({k:1.55,brenn:3.7,streu:.2,schweif:2.3,breite:.17,glut:1,glitzer:.85,funken:6,hell:.9,dicke:.26,licht:1.1}),palme:Et({k:1.35,brenn:2.5,streu:.1,schweif:1.9,breite:.33,glut:.9,glitzer:.8,funken:14,dicke:.5,hell:1.05}),ring:Et({k:3,brenn:1.8,streu:.06,dicke:.48,dreh:"schraeg",schweif:.22,breite:.16}),saturn:Et({brenn:2.1,streu:.07,dicke:.37,dreh:"saturn"}),herz:Et({k:3.2,g:6.5,brenn:2.5,streu:.06,dicke:.56,dreh:"vorn",licht:1.1}),stern:Et({k:3.2,g:6.5,brenn:2.5,streu:.06,dicke:.56,dreh:"vorn",licht:1.1}),smiley:Et({k:3.2,g:6.5,brenn:2.6,streu:.05,dicke:.56,dreh:"vorn",licht:1.1}),spirale:Et({k:3.1,g:6.5,brenn:2.4,streu:.06,dicke:.52,dreh:"vorn",schweif:.3,breite:.13,glitzer:.4}),kreuz:Et({k:1.9,brenn:1.9,streu:.05,schweif:.62,breite:.2,glut:.15,glitzer:.35,dicke:.42,art:er.kreuz}),knister:Et({k:2.8,brenn:1.35,streu:.3,schweif:.5,breite:.12,glut:1,glitzer:.7,dicke:.28,knister:12,hell:.9}),blinker:Et({k:2.6,g:6.5,brenn:3.5,streu:.25,dicke:.46,art:er.blinker,licht:.8}),schwarm:Et({k:3.4,g:4.5,brenn:2.7,streu:.2,breite:.13,glut:.75,dicke:.34,hell:1.1,art:er.schwarm,funken:22}),doppel:Et({brenn:2.1,dicke:.37}),farbwechsel:Et({brenn:2.5,dicke:.38,art:er.wechsel}),kometen:Et({k:3,brenn:.9,streu:.3,schweif:.35,breite:.12,glut:.6,glitzer:.6,dicke:.26,licht:.5,rauch:.5}),brokat:Et({k:.95,g:9.2,brenn:5,streu:.16,schweif:3.4,breite:.17,glut:1,glitzer:.92,funken:7,knister:10,hell:1,dicke:.3,licht:1.6}),brokatquer:null,bluete:Et({k:2.4,brenn:2.5,dicke:.62,schweif:.35,breite:.22,art:er.wechsel,licht:1.5}),faecher:Et({k:1.1,g:9.8,brenn:1.7,streu:.15,schweif:1,breite:.24,glut:.55,glitzer:.7,funken:9,dicke:.42,dreh:"fest",licht:.7})};Gr.brokatquer=Gr.brokat;var tr=8,Ac={value:.002},vx=new He;function Wa(i,e,t,n,r){let s=i.getRenderTarget(),o=s?s.height:i.getDrawingBufferSize(vx).y,a=2/Math.max(1,o);(Ac.value!==a||r.userData.w!==a)&&(Ac.value=a,r.userData.w=a,r.uniformsNeedUpdate=!0)}function nr(i,e,t,n={}){return new qe({uniforms:{uBild:Ac,...i},vertexShader:e,fragmentShader:t,transparent:!0,depthWrite:!1,side:st,blending:Nn,blendEquation:ci,blendSrc:kn,blendDst:_n,...n})}var Kn=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`,Xa=`precision highp float; precision highp int; uniform float uBild;
uvec3 mische(uvec3 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v; }
vec3 wurf(int a, int b, int c) { return vec3(mische(uvec3(uint(a), uint(b), uint(c)))) * (1. / 4294967296.); }
vec3 kugel(vec3 r) { float y = r.x * 2. - 1., w = r.y * 6.2831853, q = sqrt(max(0., 1. - y * y)); return vec3(q * cos(w), y, q * sin(w)); }
`,xx=`
varying vec3 vK;
void raus() { gl_Position = vec4(2., 2., 2., 1.); vK = vec3(0.); }
// Strecke a (Kopf) nach b (Ende), r Halbmesser in Metern, mind kleinster Halbmesser in Bildpunkten. Liefert, wie viel vom Licht bleibt, wenn der Punkt kleiner als ein Bildpunkt wäre
float kapsel(vec3 a, vec3 b, float r, vec2 ecke, float mind, float rand) {
  vec3 A = (viewMatrix * vec4(a, 1.)).xyz, B = (viewMatrix * vec4(b, 1.)).xyz; if (A.z > -.06 || B.z > -.06) { raus(); return 0.; }
  float za = -A.z, zb = -B.z, bp = uBild / abs(projectionMatrix[1][1]); vec2 p = A.xy / za, q = B.xy / zb, d = q - p; float l = length(d);
  vec2 e = l > 1e-6 ? d / max(l, 1e-6) : vec2(1., 0.), n = vec2(-e.y, e.x); float ra = max(r / za, mind * bp), voll = min(1., r / za / (mind * bp));
  vec2 o = mix(p - e * ra * rand, q + e * ra * rand, ecke.x) + n * ecke.y * ra * rand; float z = mix(za, zb, ecke.x);
  gl_Position = projectionMatrix * vec4(o * z, -z, 1.); vK = vec3(ecke.x < .5 ? -rand : l / ra + rand, ecke.y * rand, l / ra); return voll;
}`,Wr=Xa+xx,Xr=`varying vec3 vK; float strecke() { return length(vec2(vK.y, vK.x - clamp(vK.x, 0., vK.z))); } float laengs() { return clamp(vK.x / max(vK.z, .001), 0., 1.) * smoothstep(.3, 2., vK.z); }
`,qa=`
uniform highp sampler2D uDaten, uSterne; uniform float uUhr;
struct Schuss { vec3 ort; float t; vec3 f1; float v0; vec3 f2; int samen; vec4 q; float k, g, brenn, schweif; int art; float dicke, breite, glitzer; vec3 wind; float hell; int zeile, zahl; float streu, glut; };
Schuss lies(int z) { vec4 a = texelFetch(uDaten, ivec2(0, z), 0), b = texelFetch(uDaten, ivec2(1, z), 0), c = texelFetch(uDaten, ivec2(2, z), 0), d = texelFetch(uDaten, ivec2(3, z), 0), e = texelFetch(uDaten, ivec2(4, z), 0), f = texelFetch(uDaten, ivec2(5, z), 0), g = texelFetch(uDaten, ivec2(6, z), 0), h = texelFetch(uDaten, ivec2(7, z), 0);
  return Schuss(a.xyz, a.w, b.xyz, b.w, c.xyz, int(c.w), d, e.x, e.y, e.z, e.w, int(f.x), f.y, f.z, f.w, g.xyz, g.w, int(h.x), int(h.y), h.z, h.w); }
struct Stern { vec3 v; float f, brenn, kopf; vec3 r; vec3 quer; float teil; };
Stern stern(Schuss s, int nr) {
  vec4 a = texelFetch(uSterne, ivec2(nr, s.zeile * 2), 0), b = texelFetch(uSterne, ivec2(nr, s.zeile * 2 + 1), 0); int wer = s.art == 3 ? nr / 4 : nr; vec3 r = wurf(wer, s.samen, 11), w = wurf(s.samen, 5, 3) - .5;
  vec3 v = a.xyz * (1. + s.streu * .35 * w); v += 2. * cross(s.q.xyz, cross(s.q.xyz, v) + s.q.w * v); v *= s.v0 * (1. + (r.y * 2. - 1.) * s.streu * .28);
  float brenn = s.brenn * b.y * (1. + s.streu * (r.x * 2. - 1.)); if (r.z > .965 && s.streu > .09) brenn *= .25 + r.x * .5;        // manche Sterne fallen früh aus
  vec3 quer = vec3(0.); if (s.art == 3) { vec3 z = kugel(wurf(wer, s.samen, 4)), n = normalize(v + 1e-3), x = normalize(cross(n, z)), y = cross(n, x); float w = float(nr % 4) * 1.5708; quer = (x * cos(w) + y * sin(w)) * s.v0 * .62; }
  return Stern(v, b.x, brenn, b.z * (.8 + .4 * r.x), r, quer, s.brenn * (.44 + .05 * r.x));
}
vec3 bahn(Schuss s, Stern st, float t) {
  float e = (1. - exp(-s.k * t)) / s.k; vec3 p = s.ort + st.v * e + s.wind * (t - e); p.y -= s.g / s.k * (t - e);
  if (s.art == 3) { float u = max(0., t - st.teil); p += st.quer * (1. - exp(-2.6 * u)) / 2.6; }                                        // Kreuz: jeder Stern teilt sich in vier
  if (s.art == 4) { vec3 a = st.r.zxy, b = st.r.yzx; p += (sin(t * (4. + 5. * a) + b * 6.283) + .5 * sin(t * (10. + 7. * b) + a * 6.283)) * s.v0 * .030 * smoothstep(.12, .9, t); } // Schwarm wuselt
  return p;
}
// Farbe eines Sterns zur Zeit t. Am Anfang glüht alles kurz weiß
vec3 sternFarbe(Schuss s, Stern st, float t, out float licht) {
  vec3 c = st.f < .5 ? s.f1 : st.f < 1.5 ? s.f2 : vec3(1., .95, .88); licht = 1.;
  if (s.art == 1 && st.f < .5) { float w = s.brenn * (.44 + .07 * st.r.y), d = t - w; c = d < 0. ? s.f1 : s.f2; float blitz = exp(-abs(d) * 26.); c = mix(c, vec3(1., .93, .8), blitz * .8); licht += blitz * 1.1; }
  if (s.art == 2) { float an = smoothstep(.35, .9, t), ph = fract(uUhr * (5. + 5. * st.r.x) + st.r.y * 7.); c = mix(c, vec3(1., .96, .9), an * .85); licht = mix(1., ph < .2 ? 2.7 : .10, an); }
  float zuend = exp(-t * 9.); c = mix(c, vec3(1., .86, .62), zuend * .75); licht *= 1. + 1.6 * zuend; licht *= 1. - smoothstep(.80, 1., t / st.brenn); return c;
}
vec3 glutFarbe(float x) { return mix(mix(vec3(1.35, .80, .30), vec3(1.10, .40, .065), smoothstep(0., .38, x)), vec3(.60, .10, .012), smoothstep(.35, 1., x)); }
float ueberWasser(float y) { return smoothstep(${(St-.2).toFixed(2)}, ${(St+1.6).toFixed(2)}, y); }
`,$a="attribute vec4 aTeil; attribute float aNr;",Zu=Xa+qa+$a+`
varying vec4 vB; varying vec3 vFarbe; varying float vAlter; flat varying float vSamen;
void main() {
  Schuss s = lies(int(aTeil.x)); int nr = int(aTeil.y + aNr); gl_Position = vec4(2., 2., 2., 1.); vB = vec4(0.); vFarbe = vec3(0.); vAlter = 0.; vSamen = 0.; if (nr >= s.zahl) return;
  Stern st = stern(s, nr); float lang = s.schweif * (.65 + .7 * st.r.z), kopf = min(s.t, st.brenn), ende = max(0., s.t - lang); if (kopf - ende < .004) return;
  float te = mix(kopf, ende, position.x), a = s.t - te, d = max(.008, (kopf - ende) * .035), vor = te > d ? -1. : 1., t2 = te + vor * d, a2 = s.t - t2;
  float zw = min(s.breite, .22) * .8; vec3 zit = sin(vec3(te * 6., te * 5., te * 7.) + st.r * 20.) * zw, zit2 = sin(vec3(t2 * 6., t2 * 5., t2 * 7.) + st.r * 20.) * zw;
  vec3 p = bahn(s, st, te) + s.wind * a * .9 + zit * a, q = bahn(s, st, t2) + s.wind * a2 * .9 + zit2 * a2; p.y -= 1.1 * a + .7 * a * a; q.y -= 1.1 * a2 + .7 * a2 * a2;
  vec3 A = (viewMatrix * vec4(p, 1.)).xyz, B = (viewMatrix * vec4(q, 1.)).xyz; if (A.z > -.1 || B.z > -.1) return;
  vec2 pa = A.xy / -A.z, pb = B.xy / -B.z, e = (pb - pa) * vor; float l = length(e); e = l > 1e-7 ? e / l : vec2(0., 1.); float bp = uBild / abs(projectionMatrix[1][1]), x = a / lang;
  float r = s.breite * st.kopf * (.6 + 1.3 * x) / -A.z, mind = 1.05 * bp, voll = min(1., r / mind); r = max(r, mind) * 1.6; pa += vec2(-e.y, e.x) * position.y * r; gl_Position = projectionMatrix * vec4(pa * -A.z, A.z, 1.);
  float licht; vec3 c = sternFarbe(s, st, te, licht); if (s.art == 2) licht = .3; c = mix(c * mix(1., .55, x), glutFarbe(x), clamp(s.glut + x * .25 * step(.01, s.glut), 0., 1.));
  float glueh = exp(-x * 2.6) * (1. - smoothstep(.72, 1., x)) * min(licht, 1.6) * (.75 + .5 * st.r.x) * mix(1., .55, smoothstep(st.brenn, st.brenn + lang, s.t));
  vFarbe = c * glueh * s.hell * voll * ueberWasser(p.y) * 1.15; vB = vec4(te * 24. , position.y * 1.6, x, s.glitzer * smoothstep(.02, .30, x)); vAlter = a; vSamen = floor(st.r.y * 4096.);
}`,Ku=`precision highp float; precision highp int; uniform float uUhr; varying vec4 vB; varying vec3 vFarbe; varying float vAlter; flat varying float vSamen;
float h(vec3 p) { uvec3 v = uvec3(ivec3(floor(p))) * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; return float(v.x) * (1. / 4294967296.); }
void main() {
  float quer = exp(-vB.y * vB.y * 2.1); float z = h(vec3(vB.x + 500., vB.y * .8 + 9., vSamen)), blink = h(vec3(vB.x + 500., vSamen, uUhr * (7. + 9. * z)));
  float funk = .30 + 3.2 * z * z * z * (.35 + 1.3 * blink); vec3 c = vFarbe * quer * mix(1., funk, vB.w);
  gl_FragColor = vec4(c, clamp(max(c.r, max(c.g, c.b)) * .72, 0., .94));${Kn}
}`,Ju=Wr+qa+$a+`
varying vec3 vFarbe; varying float vWeiss;
void main() {
  Schuss s = lies(int(aTeil.x)); int nr = int(aTeil.y + aNr); vFarbe = vec3(0.); vWeiss = 0.; if (nr >= s.zahl) { raus(); return; }
  Stern st = stern(s, nr); if (s.t >= st.brenn || s.t < 0.) { raus(); return; }
  float licht; vec3 c = sternFarbe(s, st, s.t, licht); licht *= .82 + .36 * wurf(nr, int(uUhr * 24.), s.samen).x; vec3 a = bahn(s, st, s.t), b = bahn(s, st, max(0., s.t - .07));
  float r = s.dicke * st.kopf * mix(1., .72, s.t / st.brenn), voll = kapsel(a, b, r, position.xy, 1.15, 3.2); vFarbe = c * licht * s.hell * mix(voll, sqrt(voll), .5) * ueberWasser(a.y); vWeiss = clamp(licht - .55, 0., 1.);
}`,ju="precision highp float;"+Xr+`varying vec3 vFarbe; varying float vWeiss;
void main() {
  float d = strecke(), l = laengs(), kern = exp(-d * d * 1.7), schein = exp(-d * 1.6) * .42; float hoch = max(vFarbe.r, max(vFarbe.g, vFarbe.b));
  vec3 c = vFarbe * (kern * 1.55 + schein) + mix(vFarbe, vec3(hoch), .62) * exp(-d * d * 5.) * vWeiss * 1.5; c *= (1. - l * .72) * smoothstep(3.2, 2.2, d);
  gl_FragColor = vec4(c, clamp(max(c.r, max(c.g, c.b)) * .52, 0., .94));${Kn}
}`,Qu=`
struct Flug { vec3 von; float t; vec3 nach; float dauer; vec3 farbe; int samen; int art; float dicke, breite, schweif; vec3 wind; float hell, glut, glitzer, wackel, bogen; };
Flug flug(int z) { vec4 a = texelFetch(uDaten, ivec2(0, z), 0), b = texelFetch(uDaten, ivec2(1, z), 0), c = texelFetch(uDaten, ivec2(2, z), 0), d = texelFetch(uDaten, ivec2(3, z), 0), e = texelFetch(uDaten, ivec2(4, z), 0), f = texelFetch(uDaten, ivec2(5, z), 0);
  return Flug(a.xyz, a.w, b.xyz, b.w, c.xyz, int(c.w), int(d.x), d.y, d.z, d.w, e.xyz, e.w, f.x, f.y, f.z, f.w); }
// Aufstieg: schnell los, oben fast stehen, leichter Bogen, kleines Wackeln
vec3 steigt(Flug f, float t) {
  float x = clamp(t / f.dauer, 0., 1.), s = 1. - pow(max(0., 1. - pow(x, 1.3)), 1.65); vec3 p = mix(f.von, f.nach, s); p.y = f.von.y + (f.nach.y - f.von.y) * mix(s, 1. - (1. - s) * (1. - s), f.bogen);
  float w = f.wackel * smoothstep(.02, .35, x) * (1. - .6 * x); vec3 r = wurf(f.samen, 3, 8); p.x += sin(t * (11. + 6. * r.x) + r.y * 6.28) * w; p.y += cos(t * (13. + 5. * r.z) + r.x * 6.28) * w * .6; return p;
}
float fern(vec3 p) { return clamp(length(p - cameraPosition) / 55., .05, 1.); }
`,ef=Wr+qa+Qu+$a+`
varying vec3 vFarbe;
void main() {
  int typ = int(aTeil.z), nr = int(aTeil.y + aNr); vFarbe = vec3(0.); raus();
  if (typ == 2) {
    Flug f = flug(int(aTeil.x)); if (f.t < 0.) return;
    if (nr == 0) { if (f.t > f.dauer) return; vec3 a = steigt(f, f.t), b = steigt(f, max(0., f.t - .035)); float m = fern(a); kapsel(a, b, f.dicke * m, position.xy, 1.2, 3.); vFarbe = mix(vec3(1., .85, .6), f.farbe, f.art == 2 ? .9 : .25) * f.hell * 1.9 * (.85 + .3 * wurf(int(uUhr * 30.), f.samen, 1).x); return; }
    vec3 r = wurf(nr, f.samen, 21), q = wurf(nr, f.samen, 22); float weg = pow(max(0., 1. - pow(1. - r.x, .606)), .769), te = mix(r.x, weg, .8) * f.dauer, L = f.schweif * (.30 + 1.0 * r.y), a = f.t - te; if (a < 0. || a > L) return;
    vec3 p = steigt(f, te), v = kugel(q) * (.5 + 3.4 * r.z * r.z) * fern(p) * (f.breite / .26); float e = (1. - exp(-2.2 * a)) / 2.2; float m = fern(p); vec3 o = p + v * e + f.wind * a * m; o.y -= (a + 1.6 * a * a) * m;
    vec3 vor = o - (v * exp(-2.2 * a) - vec3(0., (1. + 3.2 * a) * m, 0.)) * .035; float x = a / L, voll = kapsel(o, vor, .12 * m * (.45 + 1.0 * q.z) * (f.art == 3 ? 1.5 : 1.), position.xy, .8, 2.6);
    vFarbe = mix(glutFarbe(x * .9), f.farbe * (1. - x), f.art == 2 ? .45 : f.art == 0 && f.glut < .5 ? .7 : 0.) * f.hell * voll * (1. - x) * (wurf(nr, int(uUhr * 22.), 7).x > .4 ? 2.8 : .5); return;
  }
  Schuss s = lies(int(aTeil.x));
  if (typ == 1) {
    int je = int(aTeil.w); Stern st = stern(s, nr / je); if (nr / je >= s.zahl) return; vec3 r = wurf(nr, s.samen, 31), q = wurf(nr, s.samen, 32); float tn = st.brenn + r.x * (.38 + s.brenn * .16), a = s.t - tn, kurz = s.brenn > 2.6 ? .12 : .085; if (a < 0. || a > kurz) return;
    float wo = s.brenn > 2.6 ? st.brenn * (.35 + .65 * q.z) : st.brenn; vec3 p = bahn(s, st, wo) + kugel(q) * ((tn - st.brenn) * 7.5 + 1.2) * (.3 + .7 * r.y); p.y -= 2. * (tn - st.brenn); float voll = kapsel(p, p, .50 * (.55 + .8 * r.z), position.xy, 1.35, 3.2);
    vFarbe = mix(vec3(1., .82, .48), vec3(1., .97, .92), r.y) * 3.4 * (1. - a / kurz) * max(voll, .5) * ueberWasser(p.y); return;
  }
  vec3 r = wurf(nr, s.samen, 41), q = wurf(nr, s.samen, 42), u = wurf(nr, s.samen, 43); int wer = int(r.x * float(s.zahl)); Stern st = stern(s, wer); float te = pow(r.y, .8) * st.brenn, L = (.30 + .75 * r.z) * clamp(s.schweif * .62, .35, 1.7), a = s.t - te; if (a < 0. || a > L) return;
  vec3 v = kugel(q) * (1.4 + 3.2 * u.x) * (s.breite / .17) ; float e = (1. - exp(-1.9 * a)) / 1.9; vec3 p = bahn(s, st, te) + v * e + s.wind * a; p.y -= 3.9 * (a - e) + .5 * a; float x = a / L, voll = kapsel(p, p + vec3(0., .12, 0.), .13 * (.6 + .9 * u.y), position.xy, .9, 2.6);
  float an = wurf(nr, int(uUhr * (12. + 10. * u.z)), 9).x; vec3 c = mix(mix(s.f1, vec3(1., .9, .75), .3) * (1. - x), glutFarbe(x * .85), max(.35, s.glut)); vFarbe = c * voll * (1. - x * x) * (an > .55 ? 2.4 : .16) * s.hell * ueberWasser(p.y);
}`,tf="precision highp float;"+Xr+`varying vec3 vFarbe;
void main() { float d = strecke(); vec3 c = vFarbe * (exp(-d * d * 2.4) + .14 * exp(-d * 1.5)) * (1. - laengs() * .8) * smoothstep(3., 2., d); gl_FragColor = vec4(c, clamp(max(c.r, max(c.g, c.b)) * .35, 0., .9));${Kn} }`,nf=Xa+qa+Qu+`
attribute vec4 aTeil; varying vec4 vB; varying vec3 vFarbe; varying float vAlter; flat varying float vSamen;
void main() {
  Flug f = flug(int(aTeil.x)); gl_Position = vec4(2., 2., 2., 1.); vB = vec4(0.); vFarbe = vec3(0.); vAlter = 0.; vSamen = float(f.samen % 4096); float kopf = min(f.t, f.dauer), ende = max(0., f.t - f.schweif); if (kopf - ende < .002) return;
  float s = position.x * position.x * .6 + position.x * .4, te = mix(kopf, ende, s), a = f.t - te, d = max(.003, (kopf - ende) * .012), vor = te > d ? -1. : 1., t2 = te + vor * d, a2 = f.t - t2;
  vec3 p = steigt(f, te), q = steigt(f, t2); float m = fern(p); p += f.wind * a * m; q += f.wind * a2 * m; p.y -= (a + a * a) * m; q.y -= (a2 + a2 * a2) * m;
  vec3 A = (viewMatrix * vec4(p, 1.)).xyz, B = (viewMatrix * vec4(q, 1.)).xyz; if (A.z > -.1 || B.z > -.1) return;
  vec2 pa = A.xy / -A.z, pb = B.xy / -B.z, e = (pb - pa) * vor; float l = length(e); e = l > 1e-7 ? e / l : vec2(0., 1.); float bp = uBild / abs(projectionMatrix[1][1]), x = a / f.schweif;
  float r = f.breite * m * (.45 + 2.3 * x) / -A.z, mind = 1.05 * bp, voll = min(1., r / mind); r = max(r, mind) * 1.6; pa += vec2(-e.y, e.x) * position.y * r; gl_Position = projectionMatrix * vec4(pa * -A.z, A.z, 1.);
  vec3 c = mix(f.farbe * mix(1., .5, x), glutFarbe(x), f.glut); vFarbe = c * (1. - smoothstep(.6, 1., x)) * f.hell * voll * 1.5; vB = vec4(smoothstep(0., .06, te / f.dauer), position.y * 1.6, x, f.glitzer); vAlter = a;
}`,rf=`precision highp float; varying vec4 vB; varying vec3 vFarbe; varying float vAlter; flat varying float vSamen;
void main() { float q = vB.y, x = vB.z, eng = 1. + 7. * x; vec3 c = vFarbe * (exp(-q * q * eng * 2.4) * exp(-x * 5.5) * 1.5 + exp(-q * q * 1.6) * exp(-x * 4.) * mix(.6, .16, vB.w)) * vB.x; gl_FragColor = vec4(c, clamp(max(c.r, max(c.g, c.b)) * .5, 0., .9));${Kn} }`,sf=Wr+$a+`
uniform highp sampler2D uDaten; uniform float uUhr; varying vec3 vFarbe;
vec3 glut(float x) { return mix(mix(vec3(1.5, 1.22, .86), vec3(1.4, .74, .22), smoothstep(.05, .45, x)), vec3(.95, .20, .02), smoothstep(.45, 1., x)); }
void main() {
  int z = int(aTeil.x), nr = int(aTeil.y + aNr); vec4 a0 = texelFetch(uDaten, ivec2(0, z), 0), a1 = texelFetch(uDaten, ivec2(1, z), 0), a2 = texelFetch(uDaten, ivec2(2, z), 0), a3 = texelFetch(uDaten, ivec2(3, z), 0);
  float t = a0.w, dauer = a1.w; int samen = int(a2.w); vec3 ort = a0.xyz; vFarbe = vec3(0.); raus(); vec3 r = wurf(nr, samen, 1); float x, voll; vec3 p, v, c;
  if (nr < 20 && a3.x < .5) {                                        // glühender Strahl über der Düse, weich und flackernd
    float kr = smoothstep(0., .35, t) * (1. - smoothstep(dauer - .7, dauer, t)), i = float(nr) / 20.; if (kr <= 0.) return; vec3 w = wurf(nr, int(uUhr * 20.), 6) - .5; p = ort + vec3(w.x * .05 * (.2 + i), .02 + i * .62 * kr, w.z * .05 * (.2 + i)); kapsel(p + vec3(0., .07, 0.), p, .012 + .055 * i, position.xy, 1., 3.);
    vFarbe = mix(mix(vec3(1.3, 1.05, .75), a1.xyz * 1.3, a3.w * .6), vec3(1., .5, .16), i * .6) * kr * (.9 + w.y) * mix(.75, .035, pow(i, .45)); return;
  }
  if (a3.x < .5) {                                                   // Vulkan
    int gruppe = nr / 4; vec3 rg = wurf(gruppe, samen, 2); bool ast = rg.z > .84; float ph = ast ? rg.x : r.x, L = .34 + .60 * (ast ? rg.y : r.y), n = floor(t / L + ph), tb = (n - ph) * L, a = t - tb; if (tb < 0. || tb > dauer) return;
    vec3 q = ast ? wurf(gruppe, int(n) + samen, 3) : wurf(nr, int(n) + samen, 3), u = wurf(nr, int(n) + samen, 4); float kraft = smoothstep(0., .35, tb) * (1. - smoothstep(dauer - .7, dauer, tb)); kraft = mix(.35, 1., kraft) * (.9 + .1 * sin(tb * 9. + float(samen)));
    float winkel = (q.x + q.y - 1.) * mix(.16, .42, rg.x), dreh = q.z * 6.2832; v = vec3(sin(winkel) * cos(dreh), cos(winkel), sin(winkel) * sin(dreh)) * (3.4 + 3.9 * sqrt(ast ? rg.y : u.y)) * kraft; float k = .75, e = (1. - exp(-k * a)) / k; p = v * e; p.y -= 9.8 / k * (a - e); v = v * exp(-k * a); v.y -= 9.8 / k * (1. - exp(-k * a)); x = a / L;
    float teil = L * .66; if (ast && a > teil) { vec3 w = kugel(u) * (.9 + 1.3 * u.z); float b = a - teil, f = (1. - exp(-7. * b)) / 7.; p += w * f; v = v * .4 + w * exp(-7. * b); x = .15 + .85 * b / (L - teil); }
    else if (ast && nr % 4 > 0) return; p.x += a3.z * a * a * .22; float unten = -ort.y + .02; if (p.y < unten) { p.y = unten + (unten - p.y) * .22; v.y *= -.2; }
    p += ort; voll = kapsel(p, p - v * min(a, (.016 + .026 * u.z) * (ast && a > teil ? .5 : 1.)), .0021 * (.5 + 1.3 * u.x * u.x), position.xy, .72, 3.); c = mix(glut(x), a1.xyz * 1.4 * (1. - .6 * x), a3.w * (r.z > .45 ? .85 : .2)); vFarbe = c * voll * (1. - x * x * x) * (3.4 - 1.8 * x) * (.35 + 1.3 * wurf(nr, int(uUhr * 26.), 5).x); return;
  }
  float ring = nr % 16 < 3 ? 1. : 0., L = ring > .5 ? .030 + .05 * r.y : .16 + .36 * r.y * r.y, n = floor(t / L + r.x), tb = (n - r.x) * L, a = t - tb; if (tb < 0. || tb > dauer) return;   // Feuerrad: vier Treibsätze am Rand
  vec3 q = wurf(nr, int(n) + samen, 3), u = wurf(nr, int(n) + samen, 4); float an = tb < .8 ? tb * tb / 1.6 : tb - .4, w = -an * 15. + float(nr % 4) * 1.5708, schwung = smoothstep(0., .8, tb) * (1. - .5 * smoothstep(dauer - .5, dauer, tb)); vec2 ra = vec2(cos(w), sin(w)), ta = vec2(-ra.y, ra.x);
  v = vec3(ra * (.55 + .9 * u.x) + ta * (1.0 + 1.5 * u.y) * mix(.6, 1., schwung), (q.z - .5) * .5) + (q - .5) * .55; v *= mix(.65, 1.15, u.z); if (ring > .5) v = vec3(ta * 1.4 + (q.xy - .5) * .4, 0.); float k = 2.6, e = (1. - exp(-k * a)) / k; p = vec3(ra * .165, .02) + v * e; p.y -= 9.8 / k * (a - e); v = v * exp(-k * a); v.y -= 9.8 / k * (1. - exp(-k * a)); x = a / L;
  p += ort; voll = kapsel(p, p - v * min(a, ring > .5 ? .03 : .034), (ring > .5 ? .0080 : .0022) * (.5 + 1.1 * u.x), position.xy, .8, 3.); vec3 farbe = tb > dauer * .5 ? a2.xyz : a1.xyz; c = mix(glut(x), farbe * 1.7 * (1. - .5 * x), ring > .5 ? .35 : r.z > .42 ? .9 : .1); vFarbe = c * voll * (1. - x * x) * (ring > .5 ? 2.2 : 2.7) * (.6 + .8 * wurf(nr, int(uUhr * 26.), 5).x);
}`,af="precision highp float;"+Xr+`varying vec3 vFarbe;
void main() { float d = strecke(); vec3 c = vFarbe * (exp(-d * d * 2.2) + .10 * exp(-d * 1.3)) * (1. - laengs() * .75) * smoothstep(3., 2., d); gl_FragColor = vec4(c, clamp(max(c.r, max(c.g, c.b)) * .22, 0., .85));${Kn} }`,of=Xa+`attribute vec4 aOrt, aFarbe; varying vec2 vO; varying vec4 vF;
void main() { vO = position.xy; vF = aFarbe; vec4 m = viewMatrix * vec4(aOrt.xyz, 1.); if (aOrt.w <= 0. || m.z > -.05) { gl_Position = vec4(2., 2., 2., 1.); return; } m.xy += position.xy * aOrt.w; gl_Position = projectionMatrix * m; }`,lf=`precision highp float; varying vec2 vO; varying vec4 vF;
void main() { float d = length(vO); if (d >= 1.) discard; float rand = (1. - d * d) * (1. - d * d), l = mix(exp(-d * d * 3.4), 1. / (1. + 140. * d * d), vF.a) * rand; vec3 c = vF.rgb * l; gl_FragColor = vec4(c, clamp(max(c.r, max(c.g, c.b)) * .30, 0., .85));${Kn} }`;var qr=Math.random,Bt=(i,e)=>i+(e-i)*qr(),yx=i=>Math.max(0,Math.min(1,i)),Di=88,Ps=14;function _x(i=256){let e=new Uint8Array(i*i*4),t=11,n=()=>(t=t*16807%2147483647,t/2147483647),r=c=>{let d=Float32Array.from({length:c*c},n);return(f,u)=>{let m=f*c,g=u*c,v=Math.floor(m),p=Math.floor(g),h=m-v,M=g-p,y=h*h*(3-2*h),x=M*M*(3-2*M),z=(R,S)=>d[(S+c)%c*c+(R+c)%c];return(z(v,p)*(1-y)+z(v+1,p)*y)*(1-x)+(z(v,p+1)*(1-y)+z(v+1,p+1)*y)*x}},s=[4,8,16,32,64,128].map(r),o=[16,32,64,128].map(r),a=c=>c-Math.floor(c);for(let c=0;c<i;c++)for(let d=0;d<i;d++){let f=d/i,u=c/i,m=(s[1](f,a(u+.37))-.5)*.11,g=(s[1](a(f+.61),u)-.5)*.11,v=a(f+m+1),p=a(u+g+1),h=0,M=.5,y=0,x=.5;for(let R of s)h+=Math.abs(R(v,p)-.5)*2*M,M*=.56;for(let R of o)y+=R(v,p)*x,x*=.55;let z=(c*i+d)*4;e[z]=Math.min(255,h*255/.82),e[z+1]=Math.min(255,y*255/1),e[z+2]=0,e[z+3]=255}let l=new qt(e,i,i);return l.wrapS=l.wrapT=en,l.magFilter=_t,l.minFilter=Pt,l.generateMipmaps=!0,l.needsUpdate=!0,l}var bx=`attribute vec4 aOrt, aWert, aZug; varying vec2 vO; varying vec3 vLicht; varying vec2 vRicht; varying vec3 vWert; uniform vec4 uBlitzOrt[${At}]; uniform vec3 uBlitzFarbe[${At}], uNacht;
void main() {
  vO = position.xy; vWert = aWert.xyz; vLicht = vec3(0.); vRicht = vec2(0.); vec4 m = viewMatrix * vec4(aOrt.xyz, 1.); if (aWert.x <= .0005 || m.z > -1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
  vec2 zug = (viewMatrix * vec4(aZug.xyz, 0.)).xy; float l = length(zug); vec2 e = l > .01 ? zug / l : vec2(cos(aWert.z), sin(aWert.z)); vec2 o = position.xy * vec2(aOrt.w + l, aOrt.w); o = e * o.x + vec2(-e.y, e.x) * o.y; m.xy += o;
  vec3 ort = aOrt.xyz + (transpose(mat3(viewMatrix)) * vec3(o, 0.)); vec2 r = vec2(0.);
  for (int i = 0; i < ${At}; i++) { vec3 w = uBlitzOrt[i].xyz - ort; float d2 = dot(w, w), k = uBlitzOrt[i].w * (2.4 / (1. + d2 / 380.) + .22 / (1. + d2 / 5200.)); vLicht += uBlitzFarbe[i] * k; r += (viewMatrix * vec4(w, 0.)).xy * k / (sqrt(d2) + 6.); }
  float rl = length(r); r = rl > .001 ? r / rl : vec2(0.); vRicht = vec2(dot(r, e), dot(r, vec2(-e.y, e.x)));  vLicht = vLicht / (1. + .45 * max(vLicht.r, max(vLicht.g, vLicht.b))) + uNacht * (1. + aZug.w); vWert.x *= smoothstep(${St.toFixed(1)}, ${(St+7).toFixed(1)}, ort.y) * clamp((-m.z - 6.) / 24., 0., 1.);
  gl_Position = projectionMatrix * m;
}`,Mx=`precision highp float; varying vec2 vO; varying vec3 vLicht; varying vec2 vRicht; varying vec3 vWert; uniform sampler2D uRauschen;
float dichte(vec2 o) { float d = dot(o, o); if (d > 1.) return 0.; vec4 n = texture2D(uRauschen, o * .27 + vec2(vWert.y, vWert.y * 1.7)); float rand = 1. - d; return smoothstep(.12, .95, rand * (1.35 - n.r * 1.5) + n.g * .22 * rand) * rand; }
void main() {
  float a = dichte(vO); if (a < .004) discard; float vorn = dichte(vO + vRicht * .16), hell = clamp(.62 + (a - vorn) * 2.0, .22, 1.5);
  gl_FragColor = vec4(vLicht * hell * a * vWert.x, a * vWert.x * .85);${Kn}
}`;function cf(i){let e=new Mt,t=new bt(2,2,4,4);e.setAttribute("position",t.attributes.position),e.setIndex(t.index);let n=()=>{let h=new at(new Float32Array((Di+Ps)*4),4);return h.setUsage(Tt),h},r=n(),s=n(),o=n();e.setAttribute("aOrt",r),e.setAttribute("aWert",s),e.setAttribute("aZug",o),e.instanceCount=Di+Ps;let a={value:new Ie(.016,.019,.03)},l=nr({...yt,uRauschen:{value:_x()},uNacht:a},bx,Mx),c=new Ne(e,l);c.frustumCulled=!1,c.renderOrder=20,c.layers.enable(Dt),i.add(c);let d=Array.from({length:Di},()=>({an:!1,t:0,L:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,r0:1,r1:1,a:0,samen:0,w:0,zx:0,zy:0,zz:0})),f=0,u=Di,m=0,g=Array.from({length:Ps},(h,M)=>({x:(M/Ps-.5)*190,y:Bt(-1,20),z:Bt(-62,-28),r:Bt(15,25),samen:qr(),tempo:Bt(2,5)})),v=0;function p(h,M,y,x){let z=d[f];return f=(f+1)%u,Object.assign(z,{an:!0,t:0,L:9,x:h,y:M,z:y,vx:0,vy:0,vz:0,r0:2,r1:8,a:.12,samen:qr(),w:qr()*6.28,zx:0,zy:0,zz:0},x),z}return{netz:c,uNacht:a,knall(h,M,y,x,z=1){let R=Math.max(.35,1-m/(u*.9)),S=Math.round((2+x/9)*z*R),P=Math.round((1+x/8)*z*R);for(let _=0;_<S;_++){let b=qr()*6.28,T=Bt(-.5,.6),I=x*Bt(.08,.42);p(h+Math.cos(b)*I,M+T*I,y+Math.sin(b)*I,{vx:Math.cos(b)*x*.1,vy:Bt(.1,.7),vz:Math.sin(b)*x*.1,r0:x*Bt(.16,.26),r1:x*Bt(.42,.7),a:Bt(.1,.17),L:Bt(6,11)})}for(let _=0;_<P;_++){let b=qr()*6.28,T=Math.cos(b),I=Math.sin(b),U=x*Bt(.5,.72);p(h+T*U,M+I*U*.85-x*.06,y+Bt(-.4,.4)*x,{vx:T*x*.05,vy:I*x*.05-.3,r0:x*.055,r1:x*.15,zx:T*x*.24,zy:I*x*.22-x*.05,a:Bt(.12,.2),L:Bt(3.5,6)})}},faden(h,M,y,x,z,R,S=.14){p(h,M,y,{zx:x,zy:z,zz:R,r0:1,r1:3.4,a:S,L:Bt(2.5,4)})},boden(h,M,y,x=1){p(h,M,y,{vy:Bt(.5,1),vx:Bt(-.1,.1),r0:.18*x,r1:.9*x,a:.1,L:1.8})},tick(h,M){let y=M.windX*7+.8,x=M.rauch,z=r.array,R=s.array,S=o.array,P=0;for(let b=0;b<Di;b++){let T=d[b],I=b*4;if(!T.an){R[I]=0;continue}T.t+=h/(1+x*1.2);let U=T.t/T.L;if(U>=1){T.an=!1,R[I]=0;continue}P++;let Y=Math.exp(-h*.9);T.vx=(T.vx-y)*Y+y,T.vy=(T.vy-.25)*Y+.25,T.vz*=Y,T.x+=T.vx*h,T.y+=T.vy*h,T.z+=T.vz*h;let V=T.r0+(T.r1-T.r0)*(1-(1-U)**2.2);z[I]=T.x,z[I+1]=T.y,z[I+2]=T.z,z[I+3]=V*(1+x*.25),R[I]=T.a*yx((T.t-.12)*2.2)*(1-U)**1.6*(1+x*1.6),R[I+1]=T.samen,R[I+2]=T.w+T.t*.03,S[I]=T.zx,S[I+1]=T.zy,S[I+2]=T.zz}m=P,v+=(x-v)*Math.min(1,h*.8);for(let b=0;b<Ps;b++){let T=g[b],I=(Di+b)*4;T.x+=(y*.8+T.tempo)*h,T.x>115&&(T.x-=230),z[I]=T.x,z[I+1]=T.y,z[I+2]=T.z,z[I+3]=T.r,R[I]=v*.5*Math.min(1,(115-Math.abs(T.x))/40),R[I+1]=T.samen,R[I+2]=T.x*.01,S[I+3]=1.6}let _=P>0||v>.01;c.visible=_,_&&(r.needsUpdate=s.needsUpdate=o.needsUpdate=!0)},guete(h){u=[Di,54,26][h];for(let M=u;M<Di;M++)d[M].an=!1;f%=u},leeren(){for(let h of d)h.an=!1;v=0}}}var wx=6,zs=2700,Sx='"Jakarta", Lilita, Jakarta, "Segoe UI", "Segoe UI Emoji", sans-serif',Ec=.75,hf=`
uniform vec3 uMitte, uWind; uniform float uT, uSteht, uUhr, uR, uWeit, uSamen;
vec3 ort(vec4 z, vec3 r, vec3 d, float t) {
  float f = 1. - exp(-6.2 * max(t, 0.)); vec3 p = uMitte + vec3(z.xy * f, 0.) + d * uWeit * .95 * (exp(-3.4 * max(t, 0.)) - exp(-9. * max(t, 0.)));
  p += vec3(sin(t * 1.7 + r.x * 30.), sin(t * 2.1 + r.y * 30.), 0.) * uR * .16; p.x += uWind.x * .05 * t;
  float u = max(0., t - uSteht - r.x * .75); p.y -= 4.2 * u * u + .8 * u; p.x += (uWind.x * .5 + (r.y - .5) * 2.4) * u; return p;
}`,Tx=Wr+hf+`attribute vec4 aZiel, aFarbe; uniform vec3 uFarbe, uFarbe2; uniform float uBildArt; varying vec3 vFarbe; varying float vDeck;
void main() {
  vec3 r = wurf(int(aZiel.z), int(uSamen), 5), d = kugel(wurf(int(aZiel.z), int(uSamen), 6)); float u = max(0., uT - uSteht - r.x * .75), L = 1.0 + .8 * r.z, x = u / L; vFarbe = vec3(0.); vDeck = 0.; if (x >= 1. || uT < 0.) { raus(); return; }
  float flug = exp(-uT * 4.5); vec3 a = ort(aZiel, r, d, uT), b = ort(aZiel, r, d, max(0., uT - mix(.05, .16, step(.001, u)))); float foto = uBildArt * step(.5, aFarbe.a), ring = uBildArt * (1. - step(.2, aFarbe.a)), g = uR * aZiel.w * (1. - .35 * x) * (1. - .5 * flug) * mix(1., .8, foto);
  vec3 c = aFarbe.a < .2 ? uFarbe : aFarbe.a < .5 ? uFarbe2 : pow(max(aFarbe.rgb, vec3(0.)), vec3(2.2)); float funkel = wurf(int(aZiel.z), int(uUhr * 14. + r.y * 9.), 7).x, bl = mix(.90 + .20 * funkel, 1., foto * .8); if (funkel > .965) bl *= mix(1.9, 1.15, foto); if (ring > .5) bl *= .55 + 1.1 * funkel;
  c = mix(c, vec3(1., .84, .55) * 1.4, clamp(flug * 1.2, 0., .85)); vec3 glut = mix(vec3(1.3, .55, .12), vec3(.8, .14, .02), x); c = mix(c, glut, smoothstep(.0, .35, x)); bl *= (1. - x) * (x > 0. ? .6 + .9 * funkel : 1.); if (r.z > .99) bl *= .4;
  float voll = kapsel(a, b, g, position.xy, 1.0, 2.4); vFarbe = c * bl * mix(1.35, .85, foto); vDeck = mix(.86, .8, foto) * (1. - x) * (1. - flug);
}`,Ax="precision highp float; uniform float uBildArt;"+Xr+`varying vec3 vFarbe; varying float vDeck;
void main() { float d = strecke(), kern = exp(-d * d * 1.55), hoch = max(vFarbe.r, max(vFarbe.g, vFarbe.b)); vec3 c = vFarbe * (kern * 1.12 + .14 * exp(-d * 1.5)) + mix(vFarbe, vec3(hoch), .7) * exp(-d * d * 9.) * mix(.5, .1, step(.5, uBildArt)); c *= (1. - laengs() * .8) * smoothstep(2.4, 1.7, d);
  gl_FragColor = vec4(c, clamp(max(max(c.r, max(c.g, c.b)) * .80, kern * vDeck), 0., .95));${Kn} }`,Ex=Wr+hf+`attribute vec4 aZiel; varying float vDeck; uniform float uHof;
void main() { vec3 r = wurf(int(aZiel.z), int(uSamen), 5), d = kugel(wurf(int(aZiel.z), int(uSamen), 6)); vDeck = uHof * smoothstep(.15, .7, uT) * (1. - smoothstep(uSteht, uSteht + .7, uT)); if (vDeck <= 0.) { raus(); return; } vec3 a = ort(aZiel, r, d, uT); kapsel(a, a, uR * 5., position.xy, 1., 1.); }`,Rx="precision highp float;"+Xr+"varying float vDeck; uniform vec3 uFarbe; void main() { float d = min(1., strecke()); float a = (1. - d * d) * (1. - d * d); gl_FragColor = vec4(uFarbe * vDeck * a * .07, vDeck * a); }";async function uf(i,e){try{if(!(await document.fonts.load('80px "Jakarta"')).length){let u=new FontFace("Jakarta",`url(${new URL("../fonts/plus-jakarta-sans-latin-wght-normal.woff2",import.meta.url)})`);document.fonts.add(await u.load())}}catch{}let t=new nt(new Float32Array([0,-1,0,0,1,0,1,-1,0,1,1,0]),3),n=new nt(new Uint16Array([0,1,2,2,1,3]),1),r=Array.from({length:wx},(u,m)=>{let g={uMitte:{value:new X},uWind:{value:new X},uT:{value:-1},uSteht:{value:3},uUhr:{value:0},uR:{value:.5},uWeit:{value:20},uSamen:{value:1},uFarbe:{value:new Ie},uFarbe2:{value:new Ie},uBildArt:{value:0},uHof:{value:.2}},v=new at(new Float32Array(zs*4),4),p=new at(new Uint8Array(zs*4),4,!0);v.setUsage(Tt),p.setUsage(Tt);let h=(M,y,x)=>{let z=new Mt;z.setAttribute("position",t),z.setIndex(n),z.setAttribute("aZiel",v),z.setAttribute("aFarbe",p),z.instanceCount=1;let R=new Ne(z,nr(g,M,y));return R.frustumCulled=!1,R.renderOrder=x,R.visible=!1,R.layers.enable(Dt),R.onBeforeRender=Wa,i.add(R),R};return{nr:m,u:g,aZiel:v,aFarbe:p,hof:h(Ex,Rx,40+m*2),punkte:h(Tx,Ax,41+m*2),an:!1,ende:0}}),s=document.createElement("canvas"),o=s.getContext("2d",{willReadFrequently:!0}),a=u=>new Ie(ve[u]||u||ve.gold);function l(){let u=r.find(m=>!m.an);if(!u){u=r[0];for(let m of r)m.u.uSteht.value-m.u.uT.value<u.u.uSteht.value-u.u.uT.value&&(u=m)}return u.an=!0,u.u.uT.value=0,u.u.uSamen.value=Math.floor(Math.random()*9999),u}function c(u,m){u.aZiel.clearUpdateRanges(),u.aZiel.addUpdateRange(0,m*4),u.aZiel.needsUpdate=!0,u.aFarbe.clearUpdateRanges(),u.aFarbe.addUpdateRange(0,m*4),u.aFarbe.needsUpdate=!0,u.punkte.geometry.instanceCount=m,u.hof.geometry.instanceCount=Math.ceil(m/4),u.punkte.visible=u.hof.visible=!0,u.ende=u.u.uSteht.value+2.7}let d=new Map;function f(u,m){let g=d.get(u);if(g)return g;let v=92,p=m?[m]:[[[u,0]]];if(!m&&[...u].length>11){let Z=[...u],j=Z.length/2,re=-1;Z.forEach((F,O)=>{/[\s_.\-]/.test(F)&&O>1&&O<Z.length-2&&(re<0||Math.abs(O+.5-j)<Math.abs(re+.5-j))&&(re=O)}),re>0&&Math.abs(re-j)<Z.length*.3?p=[[[Z.slice(0,Z[re]===" "?re:re+1).join(""),0]],[[Z.slice(re+1).join(""),0]]]:Z.length>15&&(p=[[[Z.slice(0,Math.ceil(j)).join(""),0]],[[Z.slice(Math.ceil(j)).join(""),0]]])}let h=`${v}px ${Sx}`;o.font=h;let M=p.map(Z=>Z.reduce((j,[re])=>j+o.measureText(re).width+re.length*3,0)),y=Math.max(8,Math.ceil(Math.max(...M))+16),x=Math.ceil(p.length*v*.98+v*.34);s.width=y,s.height=x,o.font=h,o.textBaseline="alphabetic",o.letterSpacing="3px";let z=[];p.forEach((Z,j)=>{let re=(y-M[j])/2;for(let[F,O]of Z){o.fillStyle="#fff",o.fillText(F,re,v*(.86+j*.98));let k=o.measureText(F).width;z.push([re,re+k,j,O]),re+=k}});let R=o.getImageData(0,0,y,x).data,S=new Float32Array(y*x),P=0;for(let Z=0;Z<S.length;Z++){let j=R[Z*4+3]>110;S[Z]=j?1e4:0,P+=j}for(let Z=1;Z<x;Z++)for(let j=1;j<y-1;j++){let re=Z*y+j;S[re]&&(S[re]=Math.min(S[re],S[re-1]+1,S[re-y]+1,S[re-y-1]+1.41,S[re-y+1]+1.41))}for(let Z=x-2;Z>=0;Z--)for(let j=y-2;j>0;j--){let re=Z*y+j;S[re]&&(S[re]=Math.min(S[re],S[re+1]+1,S[re+y]+1,S[re+y+1]+1.41,S[re+y-1]+1.41))}let _=Math.min(9,Math.max(4.6,Math.sqrt(P/1500/.8))),b=_,T=Math.ceil(y/b)+1,I=new Map,U=[],Y=(Z,j,re)=>{let F=Math.floor(Z/b),O=Math.floor(j/b);for(let k=O-1;k<=O+1;k++)for(let ne=F-1;ne<=F+1;ne++){let se=I.get(k*T+ne);if(se){for(let A of se)if((A[0]-Z)**2+(A[1]-j)**2<re*re)return!1}}return!0},V=(Z,j)=>{let re=Math.floor(j/b)*T+Math.floor(Z/b),F=[Z,j],O=I.get(re);O?O.push(F):I.set(re,[F]),U.push(F)},B=_*.8;for(let Z=1;Z<x-1;Z++)for(let j=1;j<y-1;j++){let re=S[Z*y+j];re>=B&&re<B+1.3&&U.length<zs&&Y(j,Z,_*.84)&&V(j,Z)}for(let Z=0,j=2;j<x-2;j+=_*.5,Z++)for(let re=2+Z%2*_*.5;re<y-2;re+=_*.5)S[Math.round(j)*y+Math.round(re)]>B&&U.length<zs&&Y(re,j,_*.88)&&V(re,j);for(let Z=U.length-1;Z>0;Z--){let j=Math.floor(Math.random()*(Z+1));[U[Z],U[j]]=[U[j],U[Z]]}let W={punkte:U.map(([Z,j])=>{let re=(Math.round(j)*y+Math.round(Z))*4,F=R[re],O=R[re+1],k=R[re+2],ne=Math.max(F,O,k)-Math.min(F,O,k)>24||F+O+k<560,se=z.find(A=>A[3]&&Z>=A[0]-2&&Z<=A[1]+2);return{x:Z-y/2,y:x/2-j,art:ne?1:se?.33:0,r:F,g:O,b:k}}),B:Math.max(...M),s:_,zeilen:p.length,G:v};return d.size>60&&d.delete(d.keys().next().value),d.set(u,W),W}return{bau:r,schrift({text:u,x:m,y:g,z:v,breit:p=50,farbe:h,farbe2:M,dauer:y=3,teile:x}){let z=(String(u??"").trim()||"?").slice(0,40),R=f(z,x),S=l(),P=S.u,_=Math.min(p/R.B,p*.4/(R.G*.72)),b=R.punkte.length;return R.punkte.forEach((T,I)=>{S.aZiel.array.set([T.x*_,T.y*_,I,.9+Math.random()*.22],I*4),S.aFarbe.array.set([T.r,T.g,T.b,T.art*255],I*4)}),P.uMitte.value.set(m,g,v),P.uSteht.value=Ec+y,P.uR.value=R.s*_*.72,P.uWeit.value=Math.min(24,R.B*_*.5),P.uFarbe.value.copy(a(h)),P.uFarbe2.value.copy(a(M||h)),P.uBildArt.value=0,P.uHof.value=.55,c(S,b),{n:b,hoch:R.zeilen*R.G*_,breit:R.B*_}},bild({quelle:u,x:m,y:g,z:v,breit:p=34,dauer:h=4,rund:M=!0,farbe:y="gold"}){let z=l(),R=z.u,S=p/2*.87;s.width=s.height=96;let P=u.naturalWidth||u.videoWidth||u.width||96,_=u.naturalHeight||u.videoHeight||u.height||96,b=M?Math.min(P,_):Math.max(P,_),T;o.imageSmoothingQuality="high";try{o.drawImage(u,(P-b)/2,(_-b)/2,b,b,0,0,96,96),T=o.getImageData(0,0,96,96).data}catch{return z.an=!1,null}let I=2*S*(M?.0212:.0232),U=[];for(let W=0,Z=-S;Z<=S;Z+=I*.866,W++)for(let j=-S+W%2*I*.5;j<=S;j+=I)if(!M||Math.hypot(j,Z)<S){let re=Math.min(95,Math.floor((j/S*.5+.5)*96)),F=Math.min(95,Math.floor((.5-Z/S*.5)*96)),O=(F*96+re)*4;T[O+3]>40&&U.push([j,Z,T[O],T[O+1],T[O+2]])}let Y=M?[1.055,1.12].flatMap((W,Z)=>Array.from({length:128},(j,re)=>{let F=(re+Z*.5)/128*Math.PI*2;return[Math.cos(F)*S*W,Math.sin(F)*S*W]})):[0,1,2,3].flatMap(W=>Array.from({length:60},(Z,j)=>{let re=(j/60-.5)*2*S*1.05,F=S*1.05;return[[re,F],[F,-re],[-re,-F],[-F,re]][W]}));for(;U.length+Y.length>zs;)U.pop();let V=0;for(let[W,Z,j,re,F]of U){let O=j*.3+re*.59+F*.11,k=ne=>An.clamp(O+(ne-O)*1.18,0,255);z.aZiel.array.set([W,Z,V,1],V*4),z.aFarbe.array.set([k(j),k(re),k(F),255],V*4),V++}for(let[W,Z]of Y)z.aZiel.array.set([W,Z,V,1.15],V*4),z.aFarbe.array.set([0,0,0,0],V*4),V++;let B=z.aZiel.array,ue=z.aFarbe.array;for(let W=V-1;W>0;W--){let Z=Math.floor(Math.random()*(W+1));for(let j=0;j<4;j++){let re=B[W*4+j];B[W*4+j]=B[Z*4+j],B[Z*4+j]=re,re=ue[W*4+j],ue[W*4+j]=ue[Z*4+j],ue[Z*4+j]=re}}return R.uMitte.value.set(m,g,v),R.uSteht.value=Ec+h,R.uR.value=I*.62,R.uWeit.value=S,R.uFarbe.value.copy(a(y)),R.uFarbe2.value.copy(R.uFarbe.value),R.uBildArt.value=1,R.uHof.value=.85,c(z,V),{n:V}},tick(u,m,g){let v=0;for(let p of r)p.an&&(p.u.uT.value+=u,p.u.uUhr.value=m,p.u.uWind.value.copy(g),p.u.uT.value>p.ende?(p.an=!1,p.punkte.visible=p.hof.visible=!1):v++);return v},leeren(){for(let u of r)u.an=!1,u.punkte.visible=u.hof.visible=!1}}}var ff=Math.random,Rc=(i,e)=>i+(e-i)*ff();function df(i,e,t){let n=e?42:122,[r,s]=On.y(e),o=[],a=(p,h)=>o.push([p,h]),l=p=>r+(s-r)*p,c=p=>p*Math.max(4,i),d=e?7:11;for(let p=0;p<d;p++){let h=p/(d-1)*2-1;a(.02+Math.abs(h)*.28,()=>t.starten({von:{x:h*n*.22,y:-1.8,z:-112},nach:{x:h*n*1.02,y:l(.92-.42*h*h),z:-150},form:"kometen",farbe:p%2?ve.gold:ve.rot,farbe2:ve.silber,gross:.45,steigt:1.15}))}let f=(p,h,M,y)=>{for(let x of[-1,-.5,0,.5,1])a(p+Math.abs(x)*.16,()=>t.garbe(x*n*.92,-132,h,M,x*.16,y))};f(.1,ve.gold,ve.silber),f(c(.34),ve.rot,ve.gold),f(c(.62),ve.blau,ve.silber),f(c(.86),ve.gold,ve.gold);let u=1.15;a(u-.95,()=>t.starten({von:{x:0,y:-1.8,z:-100},nach:{x:0,y:l(e?.5:.52),z:-124},form:"nichts",farbe:ve.gold,gross:.8,steigt:.95})),a(u,()=>t.schrift({text:"2027",teile:[["20",0],["27",1]],x:0,y:l(e?.5:.52),z:-124,breit:e?84:96,farbe:ve.gold,farbe2:ve.weiss,dauer:Math.max(2.4,i-u-1.5)}));let m=e?[["farbwechsel",ve.rot,ve.gold,.95],["chrysantheme",ve.gold,ve.gold,1.05],["farbwechsel",ve.blau,ve.silber,.95],["kreuz",ve.gruen,ve.gold,1],["palme",ve.gold,ve.rot,1.1],["blinker",ve.weiss,ve.weiss,1],["herz",ve.rot,ve.rosa,.8],["chrysantheme",ve.violett,ve.gold,1.05],["farbwechsel",ve.tuerkis,ve.blau,1],["weide",ve.gold,ve.gold,.95]]:[["pfingstrose",ve.rot,ve.weiss,.95],["chrysantheme",ve.gold,ve.gold,1.05],["farbwechsel",ve.blau,ve.rosa,.95],["saturn",ve.violett,ve.gold,.95],["kreuz",ve.gruen,ve.gold,1],["doppel",ve.tuerkis,ve.violett,.95],["palme",ve.gold,ve.rot,1.15],["blinker",ve.weiss,ve.weiss,1],["pfingstrose",ve.orange,ve.blau,1.05],["chrysantheme",ve.silber,ve.silber,1.05]],g=e?[[.62,1.18],[.7,-.16],[.98,.98],[.3,1.42],[.95,.02],[.34,-.28]]:[[.94,.55],[.74,.95],[.7,.02],[1.12,.9],[.88,.05],[.8,.62]],v=0;for(let p=1.45;p<i-1.6;p+=.44,v++){let[h,M,y,x]=m[v%m.length],[z,R]=g[v%g.length];for(let S of[-1,1])a(p+(S>0?.06:0),()=>t.knall({x:S*z*n,y:l(R)+Rc(-3,3),z:Rc(-185,-150)},{form:h,farbe:M,farbe2:y,gross:x*(e?.84:1)}));v%3===1&&a(p+.2,()=>t.knall({x:Rc(-.25,.25)*n,y:l(e?1.35:1.05),z:-188},{form:"knister",farbe:ve.gold,farbe2:ve.gold,gross:.75}))}for(let[p,h]of[-1,1,-.5,.5,0].entries())a(i-1.55+p*.13,()=>t.knall({x:h*n*.86,y:l(.95-.25*Math.abs(h)),z:-172},{form:"weide",farbe:ve.gold,farbe2:ve.gold,gross:e?1.15:1.4}));return a(i-.75,()=>t.knall({x:0,y:l(.72),z:-170},{form:e?"brokat":"brokatquer",farbe:ve.gold,farbe2:ve.gold,gross:e?1.7:1.6,brenn:.62})),a(i-.73,()=>t.knall({x:0,y:l(.72),z:-168},{form:"bluete",farbe:ve.rot,farbe2:ve.weiss,gross:e?1.3:1.45,leise:!0})),o.sort((p,h)=>p[0]-h[0])}function pf(i,e,t,n){let r=t?2.45:2,s=e===ve.gold?ve.rot:ve.silber,o=[],a=(f,u)=>o.push([f,u]),l=24.5*r;a(0,()=>{n.knall(i,{form:t?"brokat":"brokatquer",farbe:ve.gold,farbe2:ve.gold,gross:r,leise:!0,kraft:7}),n.knall(i,{form:"bluete",farbe:e,farbe2:s,gross:r*(t?.68:.74),leise:!0,kraft:0})});let c=t?8:12,d=ff()*6.28;for(let f=0;f<c;f++){let u=d+f/c*Math.PI*2;a(1.05+f%2*.22+f*.02,()=>n.knall({x:i.x+Math.cos(u)*l*(t?.72:1.95),y:Math.max(16,i.y+Math.sin(u)*l*(t?.72:.56)),z:i.z+8},{form:f%2?"pfingstrose":"kugel",farbe:f%2?e:s,farbe2:ve.weiss,gross:t?.55:.68}))}for(let f of[-1,1])a(3+(f>0?.12:0),()=>n.knall({x:i.x+f*l*(t?.3:1),y:i.y+4,z:i.z-6},{form:"blinker",farbe:ve.silber,farbe2:ve.weiss,gross:r*.52,leise:!0,kraft:.8}));for(let f of[-1,1])a(2.3,()=>n.knall({x:i.x+f*l*(t?.5:1.6),y:i.y-l*.1,z:i.z},{form:"knister",farbe:ve.gold,farbe2:ve.gold,gross:1.1}));return o}var $r=Math.random,En=(i,e)=>i+(e-i)*$r(),Jn=An.clamp,Za=96,Ka=56,Ja=16,Cc=Za+Ka+Ja,Ya=72,mf=32,gf=64,Ic=64,Cx=[15,11,8];async function vf({szene:i,kamera:e,renderer:t,zeit:n}){let r=new Float32Array(Cc*tr*4),s=new qt(r,tr,Cc,Ot,Qt);s.needsUpdate=!0;let o={uDaten:{value:s},uSterne:{value:Yu()},uUhr:{value:0}},a=(N,ee,ie,we,he,H)=>{let ye=(N*tr+ee)*4;r[ye]=ie,r[ye+1]=we,r[ye+2]=he,r[ye+3]=H};function l(N,ee,ie,we,he){let H=new at(new Float32Array(ee*4),4);H.setUsage(Tt),H.array.set([Cc-1,9999,0,1]);let ye=N.map(Fe=>{let Ue=new Mt;for(let Ze of Object.keys(Fe.attributes))Ue.setAttribute(Ze,Fe.attributes[Ze]);return Ue.setIndex(Fe.index),Ue.setAttribute("aTeil",H),Ue.instanceCount=1,Ue}),Me=new Ne(ye[0],nr(o,ie,we));Me.frustumCulled=!1,Me.visible=!1,Me.renderOrder=he,Me.layers.enable(Dt),Me.onBeforeRender=Wa,i.add(Me);let xe=0;return{m:Me,neu(){xe=0},dazu(Fe,Ue,Ze,$=0,Te=1){for(let ae=0;ae<Ue&&xe<ee;ae+=Ze)H.array.set([Fe,ae,$,Te],xe++*4)},fertig(){for(let Fe of ye)Fe.instanceCount=Math.max(1,xe);Me.visible=xe>0,H.clearUpdateRanges(),H.addUpdateRange(0,xe*4),H.needsUpdate=!0},stufe(Fe){Me.geometry=ye[Math.min(Fe,ye.length-1)]},get n(){return xe}}}let c=(N,ee,ie)=>{let we=[],he=[],H=[],ye=ee.length/2;for(let xe=0;xe<N;xe++){for(let Fe=0;Fe<ye;Fe++)we.push(ee[Fe*2],ee[Fe*2+1],0),he.push(xe);for(let Fe of ie)H.push(xe*ye+Fe)}let Me=new xt;return Me.setAttribute("position",new nt(new Float32Array(we),3)),Me.setAttribute("aNr",new nt(new Float32Array(he),1)),Me.setIndex(H),Me},d=(N,ee)=>{let ie=[],we=[];for(let he=0;he<=ee;he++)if(ie.push(he/ee,-1,he/ee,1),he<ee){let H=he*2;we.push(H,H+1,H+2,H+2,H+1,H+3)}return c(N,ie,we)},u=(N=>c(N,[0,-1,0,1,1,-1,1,1],[0,1,2,2,1,3]))(64),m=l(Cx.map(N=>d(mf,N)),900,Zu,Ku,26),g=l([u],700,Ju,ju,28),v=l([u],1900,ef,tf,27),p=l([d(1,48),d(1,34),d(1,24)],Ka,nf,rf,25),h=l([u],420,sf,af,60),M=new Mt,y=new at(new Float32Array(Ya*4),4),x=new at(new Float32Array(Ya*4),4);{let N=new bt(2,2);M.setAttribute("position",N.attributes.position),M.setIndex(N.index),y.setUsage(Tt),x.setUsage(Tt),M.setAttribute("aOrt",y),M.setAttribute("aFarbe",x),M.instanceCount=1}let z=new Ne(M,nr({},of,lf));z.frustumCulled=!1,z.renderOrder=24,z.layers.enable(Dt),z.visible=!1,i.add(z);let R=z.clone(),S=new Mt,P=new at(new Float32Array(Ja*2*4),4),_=new at(new Float32Array(Ja*2*4),4);S.setAttribute("position",M.attributes.position),S.setIndex(M.index),P.setUsage(Tt),_.setUsage(Tt),S.setAttribute("aOrt",P),S.setAttribute("aFarbe",_),S.instanceCount=1,R.geometry=S,R.renderOrder=59,i.add(R);let b=Array.from({length:Ya},()=>({an:!1,t:0,L:1,x:0,y:0,z:0,r:1,c:new Ie,k:1,form:0})),T=0;function I(N,ee,ie,we,he,H,ye,Me=0){let xe=b[T];T=(T+1)%Ya,xe.an=!0,xe.t=0,xe.L=ye,xe.x=N,xe.y=ee,xe.z=ie,xe.r=we,xe.c.copy(he),xe.k=H,xe.form=Me}let U=cf(i),Y=await uf(i,t),V=new X(1,0,0),B=(N,ee)=>Array.from({length:N},(ie,we)=>({zeile:ee+we,an:!1,t:0,ende:0,zahl:0,funken:0,knister:0,band:!1,warten:null,marke:null,x:0,y:0,z:0,gross:1,form:""})),ue=B(Za,0),W=B(Ka,Za),Z=B(Ja,Za+Ka),j=!0,re=0,F=0,O={hochkant:!1,windX:0,rauch:0},k=[],ne=N=>{let ee=N.find(ie=>!ie.an);if(ee)return ee;ee=N[0];for(let ie of N)ie.ende-ie.t<ee.ende-ee.t&&(ee=ie);return ee},se=new rn,A=new hn,G=new Ie,w=new Ie,te=new Ie,q=new Ie(1,.93,.82),oe=new Ie(1,.62,.24);function fe(N,ee){N.set(ve[ee]||ee||ve.gold);let ie=Math.max(N.r,N.g,N.b,.001),he=Math.min(N.r,N.g,N.b)/ie>.6?0:.06;return N.setRGB(Math.max(0,N.r/ie-he),Math.max(0,N.g/ie-he),Math.max(0,N.b/ie-he)),N}let D=null,Re=(N,ee)=>{try{D?.(N,ee)}catch(ie){console.error(ie)}};function Se(N,ee){let ie=Gr[ee.form]||Gr.kugel,we=Gr[ee.form]?ee.form:"kugel",he=Jn(ee.gross||1,.2,4),H=ne(ue),ye=H.zeile,Me=ie.dreh==="vorn"||ie.dreh==="schraeg",xe=Jn(1.5-F/90,.55,1),Fe=Me?1:[1,.74,.5][re]*xe,Ue=24.5*he*ie.weit,Ze=ie.brenn*(ee.brenn||1)*Jn(.7+.3*he,.74,1.12),$=ie.k/Jn(he,.5,1.8)**.22,Te=Math.min(Ga[we],Math.round(Ga[we]*Fe*(he<.62&&!Me?.62:1)/4)*4),ae=Jn(.72+.3*he,.8,1.5);fe(G,ee.farbe),fe(w,ee.farbe2||ee.farbe),we==="schwarm"&&Math.min(G.r,G.g,G.b)>.4&&G.setRGB(1,.52,.14);let me=Math.min(G.r,G.g,G.b)>.6?.35:1,Ce=Math.atan2(e.position.x-N.x,e.position.z-N.z),Pe=Math.atan2(N.y-e.position.y,Math.hypot(N.x,N.z));ie.dreh==="vorn"?A.set(Pe*.6+En(-.16,.16),Ce+En(-.24,.24),En(-.12,.12),"YXZ"):ie.dreh==="schraeg"?A.set(En(-.9,.9),Ce+En(-.9,.9),En(-3,3),"YXZ"):ie.dreh==="saturn"?A.set(En(.22,.5)*($r()<.5?-1:1)-Pe,Ce,En(-.55,.55),"YXZ"):ie.dreh==="fest"?A.set(0,0,ee.roll||0):we==="weide"||we==="palme"||we.startsWith("brokat")?A.set(0,En(0,6.28),0):A.set(En(0,6.28),En(0,6.28),En(0,6.28)),se.setFromEuler(A),a(ye,0,N.x,N.y,N.z,0),a(ye,1,G.r,G.g,G.b,Ue*$/(1-Math.exp(-$*Ze))),a(ye,2,w.r,w.g,w.b,Math.floor($r()*6e4)),a(ye,3,se.x,se.y,se.z,se.w),a(ye,4,$,ie.g,Ze,ie.schweif*Jn(.6+.4*he,.6,1.25)),a(ye,5,ie.art,ie.dicke*ae,ie.breite*ae,ie.glitzer),a(ye,6,V.x*.55,0,V.z*.55,ie.hell*(ee.hell||1)),a(ye,7,Tc[we],Te,ie.streu,ie.glut*me);let Ye=Math.max(ie.schweif*1.35,ie.knister?.5+Ze*.1:0,ie.funken?1.2:0);Object.assign(H,{an:!0,t:0,ende:Ze*(1+ie.streu)*1.1+Ye+.1,zahl:Te,band:ie.schweif>0,funken:Math.round(Te*ie.funken*[1,.5,.22][re]),knister:ie.knister?Math.max(1,Math.round(ie.knister*[1,.6,.35][re])):0,knisterT:ie.knister?Ze*(1-ie.streu*.6):1e9,marke:ee.marke,x:N.x,y:N.y,z:N.z,gross:he,form:we}),j=!0;let ht=ee.kraft??1;return te.copy(G).lerp(q,.55),I(N.x,N.y,N.z,Ue*.62,te,2.6*xe*Math.min(1.6,.7+he*.3)*Math.max(.6,Math.min(1.5,ht)),.26,1),ht>0&&I(N.x,N.y,N.z,Ue*1.55,G,.16*ie.licht,Ze*.8),ht>0&&(te.copy(G),ie.glut*me>.8&&te.lerp(oe,.8),te.lerp(q,.12),Ms(N.x,N.y,N.z,te,.95*ie.licht*ht*he**1.25,Ze*.95+.3,.34)),U.knall(N.x,N.y-Ue*.04,N.z,Ue,ie.rauch*[1,.7,.45][re]),H}let Ee={rakete:[0,.3,.26,.85,1.05,1,.9,.22,832],bombe:[1,.15,.12,.55,.45,1,1,.08,192],komet:[2,.62,.42,1,1.15,.45,.75,.12,1024],riese:[3,.7,.6,1.9,1.15,1,.85,.15,2560],heuler:[0,.34,.24,1,1.1,.3,.7,1.1,832]};function be(N,ee,ie){let we=W.find(Pe=>!Pe.an);if(!we&&(we=ne(W),we.warten)){let Pe=we.warten;we.warten=null,Pe()}let[he,H,ye,Me,xe,Fe,Ue,Ze,$]=Ee[ee],Te=we.zeile,ae=N.von,me=N.nach,Ce=Jn(N.steigt||Jn(.62+Math.hypot(me.x-ae.x,me.y-ae.y)/95,1,1.6),.25,6);return fe(G,ee==="heuler"?ve.silber:N.farbe),a(Te,0,ae.x,ae.y,ae.z,0),a(Te,1,me.x,me.y,me.z,Ce),a(Te,2,G.r,G.g,G.b,Math.floor($r()*6e4)),a(Te,3,he,H,ye,Me),a(Te,4,V.x*.5,0,0,xe),a(Te,5,Fe,Ue,Ze,.3),Object.assign(we,{an:!0,t:0,dauer:Ce,ende:Ce+Me+.1,funken:Math.max(1,Math.round($*[1,.6,.4][re])),warten:ie,x:ae.x,y:ae.y,z:ae.z,gross:N.gross||1,form:N.form,marke:N.marke}),j=!0,Re("steigt",{x:ae.x,y:ae.y,z:ae.z,gross:N.gross||1,form:N.form,marke:N.marke,heult:!!N.heult,leise:!!N.leise,dauer:Ce}),!0}function Xe(N){let ee=N.form,ie=N.gross||1,we={x:N.nach.x,y:N.nach.y,z:N.nach.z},he=N.heult?"heuler":ee==="kometen"?"komet":ie>=1.42?"bombe":"rakete";return be({...N,nach:we},he,()=>{ee!=="nichts"&&(Se(we,{...N,gross:ee==="kometen"?ie*.8:ie,kraft:ee==="kometen"?.5:1}),Re("knall",{...we,gross:ie,form:ee,marke:N.marke,leise:!!N.leise}))})}let _e=(N,ee)=>{Se(N,ee),ee.leise||Re("knall",{...N,gross:ee.gross||1,form:ee.form,marke:ee.marke,leise:!1})},L=N=>{let ee=Y.schrift(N);return fe(G,N.farbe),te.copy(G).lerp(q,.3),I(N.x,N.y,N.z,(N.breit||50)*.32,te,2,.3,1),I(N.x,N.y,N.z-2,(N.breit||50)*.7,G,.07,(N.dauer||3)+1),Ms(N.x,N.y,N.z,te,1.1,(N.dauer||3)+1.2,.3),U.knall(N.x,N.y,N.z-6,(N.breit||50)*.28,.5),Re("schrift",{x:N.x,y:N.y,z:N.z,gross:1,form:"schrift",marke:N.marke}),ee},E=N=>{for(let[ee,ie]of N)k.push({t:ee,f:ie})},Q={starten:Xe,knall:_e,schrift:L,garbe(N,ee,ie,we,he,H){Se({x:N,y:-1.6,z:ee},{form:"faecher",farbe:ie,farbe2:we,gross:O.hochkant?1.15:1.25,roll:-he*1.6,kraft:.4}),!H&&Math.abs(he)<.1&&Re("knall",{x:N,y:4,z:ee,gross:.5,form:"faecher",leise:!1})}};function pe(){j=!1;for(let N of[m,g,v,p,h])N.neu();for(let N of ue)N.an&&(g.dazu(N.zeile,N.zahl,gf),N.band&&m.dazu(N.zeile,N.zahl,mf),N.funken&&v.dazu(N.zeile,N.funken,Ic,0),N.knister&&N.t>N.knisterT-.2&&v.dazu(N.zeile,N.zahl*N.knister,Ic,1,N.knister));for(let N of W)N.an&&(p.dazu(N.zeile,1,1),v.dazu(N.zeile,N.funken,Ic,2));for(let N of Z)N.an&&h.dazu(N.zeile,N.zahl,gf);for(let N of[m,g,v,p,h])N.fertig()}let ge=0;return{starten:Xe,get anzahl(){return F},get beiEreignis(){return D},set beiEreignis(N){D=N},schrift:L,bild(N){let ee=Y.bild(N);return I(N.x,N.y,N.z,(N.breit||34)*.45,oe,1.8,.3,1),I(N.x,N.y,N.z-2,(N.breit||34)*.95,oe,.06,(N.dauer||4)+1),Ms(N.x,N.y,N.z,oe,.9,(N.dauer||4)+1,.3),ee},boden({art:N,ort:ee,dauer:ie=3.2,farbe:we,farbe2:he}){let H=ne(Z),ye=H.zeile,Me=N==="sonne";return fe(G,we),fe(w,he||(Me?ve.gruen:we)),a(ye,0,ee.x,ee.y,ee.z,0),a(ye,1,G.r,G.g,G.b,ie),a(ye,2,w.r,w.g,w.b,Math.floor($r()*6e4)),a(ye,3,Me?1:0,0,V.x,Me?1:.5),Object.assign(H,{an:!0,t:0,dauer:ie,ende:ie+1.2,zahl:[Me?1536:2304,Me?960:1408,Me?512:704][re],x:ee.x,y:ee.y,z:ee.z,form:N,rauchT:0}),(H.farbe||=new Ie).copy(G),j=!0,te.copy(G).lerp(oe,.6),Ms(ee.x,ee.y+.5,ee.z,te,.3,ie+.4,.92),!0},riese({von:N,nach:ee,farbe:ie=ve.gold,marke:we}){let he=e.aspect<1,H={x:ee.x,y:he?ee.y:Math.min(ee.y,46),z:ee.z};return be({von:{x:N.x,y:N.y,z:N.z},nach:H,farbe:ve.gold,gross:4,steigt:2.1,form:"riese",marke:we},"riese",()=>{I(H.x,H.y,H.z,120,q,2.4,.5,1),I(H.x,H.y,H.z,95,oe,.3,2.6),Re("riese",{...H,gross:4,form:"riese",marke:we}),E(pf(H,ie,he,Q))}),!0},finale(N=7){E(df(N,e.aspect<1,Q))},tick(N,ee){if(O=ee,ge=(ge+N)%600,o.uUhr.value=ge,V.x+=((ee.windX||0)*9+.9-V.x)*Math.min(1,N*.8),k.length){for(let H of k)H.t-=N;for(let H=0;H<k.length;)if(k[H].t<=0){let ye=k[H].f;k.splice(H,1),ye()}else H++}let ie=0;for(let H of ue)if(H.an){let ye=H.t;H.t+=N,ie++,r[H.zeile*tr*4+3]=H.t,H.knister&&ye<H.knisterT&&H.t>=H.knisterT&&Re("knister",{x:H.x,y:H.y,z:H.z,gross:H.gross,form:H.form,marke:H.marke}),H.knister&&ye<H.knisterT-.15&&H.t>=H.knisterT-.15&&(j=!0),H.t>H.ende&&(H.an=!1,j=!0)}for(let H of W)if(H.an){if(H.t+=N,ie++,r[H.zeile*tr*4+3]=H.t,H.warten&&H.t>=H.dauer){let ye=H.warten;H.warten=null,ye()}H.t>H.ende&&(H.an=!1,j=!0)}let we=0;for(let H of Z)if(H.an){if(H.t+=N,ie++,r[H.zeile*tr*4+3]=H.t,(H.rauchT-=N)<0&&H.t<H.dauer&&(H.rauchT=.22,U.boden(H.x,H.y+(H.form==="sonne"?0:.5),H.z,1)),H.t>H.ende){H.an=!1,j=!0;continue}let ye=Math.min(1,H.t*5)*Jn((H.dauer-H.t)*2.5,0,1)*(.86+.28*$r()),Me=H.form==="sonne",xe=Me?0:.03,Fe=Me?.07:1.2;P.array.set([H.x,H.y+xe,H.z,Me?.4:.3],we*4),_.array.set([(1+H.farbe.r)*ye*Fe,(.7+H.farbe.g)*ye*Fe,(.34+H.farbe.b)*ye*Fe,Me?0:1],we++*4),P.array.set([H.x,H.y+(Me?0:.5),H.z,Me?.75:.95],we*4),_.array.set([(1+H.farbe.r)*ye*.032,(.55+H.farbe.g)*ye*.032,(.2+H.farbe.b)*ye*.032,0],we++*4)}R.visible=we>0,we&&(S.instanceCount=we,P.needsUpdate=_.needsUpdate=!0);let he=0;for(let H of b)if(H.an){H.t+=N;let ye=H.t/H.L;if(ye>=1){H.an=!1;continue}let Me=H.form?Math.min(1,H.t/.02)*(1-ye)**2.6:Math.min(1,H.t/.06)*(1-ye)**1.4,xe=he*4,Fe=y.array,Ue=x.array;Fe[xe]=H.x,Fe[xe+1]=H.y,Fe[xe+2]=H.z,Fe[xe+3]=H.r*(H.form?.75+.5*ye:1),Ue[xe]=H.c.r*H.k*Me,Ue[xe+1]=H.c.g*H.k*Me,Ue[xe+2]=H.c.b*H.k*Me,Ue[xe+3]=H.form,he++}z.visible=he>0,he&&(M.instanceCount=he,y.needsUpdate=x.needsUpdate=!0),ie+=Y.tick(N,ge,V),U.tick(N,ee),j&&pe(),(ie||F)&&(s.needsUpdate=!0),F=ie},leeren(){for(let N of[...ue,...W,...Z])N.an=!1,N.warten=null;for(let N of b)N.an=!1;k.length=0,Y.leeren(),U.leeren(),j=!0},guete(N){re=Jn(N|0,0,2),m.stufe(re),p.stufe(re),U.guete(re)},_:{baender:m,koepfe:g,funken:v,steigen:p,boden:h,schuesse:ue,fluege:W,schrift:Y,rauch:U,knall:Se,wind:V}}}var Fi={uNahOrt:{value:Array.from({length:3},()=>new Ge(0,1,-2,0))},uNahFarbe:{value:Array.from({length:3},()=>new Ie(0,0,0))}},ja=Array.from({length:3},()=>({jetzt:0,kraft:0,t:0,dauer:1}));function Ls(i,e,t,n,r=1,s=.35){let o=0;for(let l=1;l<3;l++)ja[l].jetzt<ja[o].jetzt&&(o=l);let a=ja[o];a.jetzt>r||(a.kraft=a.jetzt=r,a.t=0,a.dauer=s,Fi.uNahOrt.value[o].set(i,e,t,r),Fi.uNahFarbe.value[o].setRGB(n[0],n[1],n[2]))}var Ix=i=>{for(let e=0;e<3;e++){let t=ja[e];t.t+=i,t.jetzt=t.t<t.dauer?t.kraft*(1-t.t/t.dauer)**2:0,Fi.uNahOrt.value[e].w=t.jetzt}},Yr={uFlammeOrt:{value:new Ge(0,1,-2,0)},uFlammeFarbe:{value:new Ie(1,.55,.2)}},xf=7e3,yf=640,Px=(i,e)=>i+Math.random()*(e-i),jn=null;function ir(){if(jn)return jn;let i=256,e=new Uint8Array(i*i*4),t=(a,l,c,d)=>{let f=c*l/i,u=d*l/i,m=Math.floor(f),g=Math.floor(u),v=f-m,p=u-g,h=v*v*(3-2*v),M=p*p*(3-2*p),y=(x,z)=>a[z%l*l+x%l];return(y(m,g)*(1-h)+y(m+1,g)*h)*(1-M)+(y(m,g+1)*(1-h)+y(m+1,g+1)*h)*M},n={},r=7,s=()=>(r=r*16807%2147483647,r/2147483647);for(let a of[4,8,16,32,64])n[a]=Float32Array.from({length:a*a},s);let o=(a,l,c)=>{let d=0,f=0,u=1;for(let m of c)d+=t(n[m],m,a,l)*u,f+=u,u*=.55;return d/f};for(let a=0;a<i;a++)for(let l=0;l<i;l++){let c=(a*i+l)*4,d=o(l,a,[16,32,64]),f=o(l,a,[8,16,32,64]),u=o(l,a,[4,8,16]),m=1-Math.abs(f*2-1)*1.6;e[c]=d*255,e[c+1]=f*255,e[c+2]=u*255,e[c+3]=Math.max(0,m)*255}return jn=new qt(e,i,i),jn.wrapS=jn.wrapT=en,jn.magFilter=_t,jn.minFilter=Pt,jn.generateMipmaps=!0,jn.needsUpdate=!0,jn}function _f(i,e,t){let n=new Float32Array(i*16).fill(-99),r=new Da(n,16);r.setUsage(Tt),e.forEach((l,c)=>t.setAttribute(l,new Ta(r,4,c*4)));let s=0,o=0,a=0;return{daten:n,platz(){let l=s;return s=(s+1)%i,a++,l*16},laden(){if(a){if(r.updateRanges.length>6&&(a=i),a>=i&&r.clearUpdateRanges(),a>=i)r.addUpdateRange(0,i*16);else{let l=o+a;r.addUpdateRange(o*16,Math.min(a,i-o)*16),l>i&&r.addUpdateRange(0,(l-i)*16)}r.needsUpdate=!0,o=s,a=0}},leeren(){n.fill(-99),o=0,s=0,a=i}}}var bf=()=>{let i=new Mt;return i.setAttribute("position",new Qe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.boundingSphere=new cn(new X,1e4),i},Pc=new WeakMap,Mf=[.62,.6,.58];function Qa(i){if(Pc.has(i))return Pc.get(i);let e={uZeit:{value:0},uWind:{value:new X},uRausch:{value:ir()},uNacht:{value:new Ie(.062,.066,.084)},...yt,...Yr,...Fi},t=bf(),n=_f(xf,["aOrt","aTempo","aFarbe","aArt"],t),r=new qe({uniforms:e,transparent:!0,depthWrite:!1,blending:yn,vertexShader:`attribute vec4 aOrt, aTempo, aFarbe, aArt; uniform float uZeit; uniform vec3 uWind; varying vec2 vP; varying vec3 vF; varying float vArt;
    void main() { float t = uZeit - aOrt.w, a = t / max(aTempo.w, .001); if (a < 0. || a >= 1.) { gl_Position = vec4(0., 0., 5., 1.); return; }
      float k = max(aArt.x, .02), e = (1. - exp(-k * t)) / k; vec3 p = aOrt.xyz + aTempo.xyz * e + (uWind * max(0., t - e) - vec3(0., 9.81 * aArt.y * (t - e) / k, 0.)); vec3 v = aTempo.xyz * exp(-k * t) + uWind * (1. - exp(-k * t)) - vec3(0., 9.81 * aArt.y * e, 0.);
      vP = position.xy; float gr = aFarbe.w; vec4 c = viewMatrix * vec4(p, 1.);
      if (aArt.z > .5) { c.xyz *= 1. - min(.35, gr * 1.1 / max(length(c.xyz), .3)); gr *= 1. - min(.35, gr * 1.1 / max(length(c.xyz), .3)); float s = aArt.z > 1.5 ? (.35 + .65 * sqrt(a)) : 1. - .4 * a; c.xy += position.xy * gr * s; vF = aFarbe.rgb * (aArt.z > 1.5 ? pow(1. - a, 2.) : 1. - a * a); vArt = 1.; }
      else { vec4 h = viewMatrix * vec4(p - v * min(aArt.w, t), 1.); vec2 r = c.xy - h.xy; float l = length(r); vec2 q = l > 1e-5 ? r / l : vec2(0., 1.); float b = gr * (1. - .55 * a) + .0006 * -c.z; vec4 m = mix(h, c, .5 + .5 * position.y); m.xy += (q * position.y + vec2(q.y, -q.x) * position.x) * b; c = m; float fl = .75 + .25 * sin(uZeit * 60. + aOrt.w * 911.); vF = aFarbe.rgb * (1. - a) * (1. - a * .3) * fl; vArt = 0.; }
      if (c.z > -.12) { gl_Position = vec4(0., 0., 5., 1.); return; } gl_Position = projectionMatrix * c; }`,fragmentShader:`varying vec2 vP; varying vec3 vF; varying float vArt;
    void main() { float k; if (vArt > .5) { float r = length(vP); k = max(0., 1. - r); k = k * k * (.30 + 1.9 * k * k * k); } else { float x = 1. - abs(vP.x); k = x * x * smoothstep(-1., .7, vP.y) * smoothstep(1., .75, vP.y); } gl_FragColor = vec4(vF * k, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),s=new Ne(t,r);s.frustumCulled=!1,s.renderOrder=30,t.instanceCount=xf,i.add(s);let o=bf(),a=_f(yf,["aOrt","aTempo","aFarbe","aArt"],o),l=new qe({uniforms:e,transparent:!0,depthWrite:!1,blending:Nn,blendSrc:kn,blendDst:_n,vertexShader:`attribute vec4 aOrt, aTempo, aFarbe, aArt; uniform float uZeit; uniform vec3 uWind; varying vec2 vP, vD; varying vec4 vF; varying vec3 vW; varying float vA, vS, vRing;
    void main() { float t = uZeit - aOrt.w, a = t / max(aTempo.w, .001); if (a < 0. || a >= 1.) { gl_Position = vec4(0., 0., 5., 1.); return; }
      vRing = step(9., aFarbe.w); float k = 2.2, e = (1. - exp(-k * t)) / k; vec3 p = aOrt.xyz + aTempo.xyz * e + uWind * .8 * max(0., t - e) + vec3(0., aArt.w * t, 0.); float gr = mix(aArt.x, aArt.y, sqrt(a)); vec4 c = viewMatrix * vec4(p, 1.); vS = aArt.z; float w = vS * 6.283 + (vS - .5) * t * 1.4, s = sin(w), o = cos(w); vP = position.xy; vD = mat2(o, s, -s, o) * position.xy; c.xy += position.xy * gr; vW = p + (transpose(mat3(viewMatrix)) * vec3(position.xy * gr, 0.)); vA = a; float nah = smoothstep(.5, 1.3, -c.z); vF = vec4(aFarbe.rgb, (aFarbe.w - 10. * vRing) * nah * smoothstep(0., .06, a) * pow(max(0., 1. - a), 1.4)); if (c.z > -.2) { gl_Position = vec4(0., 0., 5., 1.); return; } gl_Position = projectionMatrix * c; }`,fragmentShader:an+`uniform sampler2D uRausch; uniform vec3 uNacht, uFlammeFarbe; uniform vec4 uFlammeOrt, uNahOrt[3]; uniform vec3 uNahFarbe[3]; varying vec2 vP, vD; varying vec4 vF; varying vec3 vW; varying float vA, vS, vRing;
    void main() { float r = length(vP); if (r > 1.) discard; vec2 q = vD * .23 + vec2(vS * 7.3, vS * 3.1); float n = texture2D(uRausch, q + vec2(0., vA * .10)).g, m = texture2D(uRausch, q * 2.3 - vA * .13).r, dichte = mix(smoothstep(1., .15, r + (n - .5) * 1.1 + (m - .5) * .45), smoothstep(.24, .02, abs(length(vP * vec2(1., 1.35)) - .66 + (n - .5) * .16) + (m - .5) * .10), vRing); dichte *= vF.a * mix(1., smoothstep(.25, .75, n), vA); if (dichte < .002) discard;
      vec3 nn = normalize(vec3(vP.x, vP.y, sqrt(max(0., 1. - r * r)) + .15) + vec3(n - .5, m - .5, 0.) * 1.2); nn = normalize(transpose(mat3(viewMatrix)) * nn);
      vec3 licht = uNacht * (.6 + .5 * nn.y) + feuerLicht(vW, nn) * .55 + feuerLicht(vW, -nn) * .25; vec3 f = uFlammeOrt.xyz - vW; float d2 = dot(f, f); licht += uFlammeFarbe * uFlammeOrt.w * (.35 + .65 * max(0., dot(nn, f / sqrt(d2 + 1e-4)))) / (.12 + d2) * .06; for (int i = 0; i < 3; i++) { vec3 h = uNahOrt[i].xyz - vW; float e = dot(h, h); licht += uNahFarbe[i] * uNahOrt[i].w * (.45 + .55 * max(0., dot(nn, h / sqrt(e + 1e-4)))) / (.25 + e) * .30; }
      gl_FragColor = vec4(vF.rgb * licht * dichte, dichte);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),c=new Ne(o,l);c.frustumCulled=!1,c.renderOrder=20,o.instanceCount=yf,i.add(c);let d=0,f=null,u=1,m=(v,p,h,M,y,x,z,R,S,P,_,b,T,I,U,Y)=>{let V=v.platz(),B=v.daten;B[V]=p,B[V+1]=h,B[V+2]=M,B[V+3]=d,B[V+4]=y,B[V+5]=x,B[V+6]=z,B[V+7]=R,B[V+8]=S,B[V+9]=P,B[V+10]=_,B[V+11]=b,B[V+12]=T,B[V+13]=I,B[V+14]=U,B[V+15]=Y},g={funken:s,rauch:c,wind:e.uWind.value,zufall:Px,funke(v,p,h,M,y,x,z,R,S,P=1.5,_=.5,b=.02){u<1&&Math.random()>u||m(n,v,p,h,M,y,x,z,S[0],S[1],S[2],R,P,_,0,b)},punkt(v,p,h,M,y,x,z=!1,R=0,S=0,P=0){m(n,v,p,h,R,S,P,M,x[0],x[1],x[2],y,2,0,z?2:1,0)},wolke(v,p,h,M,y,x,z,R,S,P,_=Mf,b=.1){u<1&&Math.random()>u||m(a,v,p,h,M,y,x,z,_[0],_[1],_[2],P,R,S,Math.random(),b)},kringel(v,p,h,M,y,x,z,R,S,P,_=Mf){m(a,v,p,h,M,y,x,z,_[0],_[1],_[2],10+P,R,S,Math.random(),.06)},tick(v,p,h){if(f||=h,f!==h)return;d+=v,e.uZeit.value=d,Ix(v);let M=(p?.windX||0)*(.5+2.4*(p?.wind||0));e.uWind.value.set(M+.1,0,.05),n.laden(),a.laden()},guete(v){u=[1,.75,.5][v]??.5},leeren(){n.leeren(),a.leeren()},get zeit(){return d}};return Pc.set(i,g),g}var Zr=.25,Ut={uArbeit:{value:new Ie(1,.78,.54).multiplyScalar(4.6)},uArbeitOrt:{value:new X(-.9,3.1,1.9)},uMond:{value:new Ie(.42,.58,1).multiplyScalar(1.4)},uMondRicht:{value:new X(-.38,.62,-.68).normalize()},uBirne:{value:new Ie(1,.6,.26)},uBirnen:{value:1},uTakt:{value:new He},uStreu:{value:new Ie(0,0,0)},uRegen:{value:0},uRZeit:{value:0},uRausch:{value:null},...Fi,uReihe:{value:fn.map(i=>new Ge(wt.z-i.r+Zr-.016,i.y+.026,i.weit,i.weit*4.5-.005))}},zx=new Yn,wf=[];function It(i,e=!1,t=!1){let n;wf.push(new Promise(s=>{n=s}));let r=zx.load(new URL(`./material/${i}.webp`,import.meta.url).href,()=>n(),void 0,()=>{console.error("Bild fehlt: "+i),n()});return r.flipY=!1,r.anisotropy=8,e&&(r.colorSpace=Ct),t&&(r.wrapS=r.wrapT=en),r}var to=()=>Promise.all(wf),Lx=new Ie;function Sf(){Ut.uStreu.value.copy(Lx.copy(Zn.farbe)).multiplyScalar(.2)}var no="float birneHell(float k) { float an = mod(k + floor(uTakt.y), 2.); return mix(1., .25 + 1.7 * an * (1. - .6 * fract(uTakt.y)), uTakt.x); }",Dx=`uniform vec4 uNahOrt[3]; uniform vec3 uNahFarbe[3]; uniform vec3 uArbeit, uArbeitOrt, uMond, uMondRicht, uBirne, uStreu; uniform float uRegen, uRZeit, uBirnen; uniform vec2 uTakt; uniform vec4 uReihe[3]; uniform sampler2D uRausch; ${no}`,eo=(i,e)=>`al.direction = normalize((viewMatrix * vec4(${i}, 0.)).xyz); al.color = ${e}; al.visible = true; RE_Direct(al, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);`;function Rn(i,{schluessel:e="",vKopf:t="",vLage:n="",vBild:r="",fKopf:s="",farbig:o="",rauig:a="",relief:l="",eigenRelief:c="",leuchtet:d="",schatten:f="",licht:u="",arbeit:m="1.",mond:g="1.",birnen:v=0,werte:p={}}={},h=1){return Ut.uRausch.value||=ir(),i.onBeforeCompile=M=>{Object.assign(M.uniforms,Ut,p),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
uniform float uRZeit; ${t}`).replace("#include <uv_vertex>",`#include <uv_vertex>
${r}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${n}`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
${Dx} ${s}`).replace("#include <map_fragment>",`#include <map_fragment>
${o}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
${a}`).replace("#include <normal_fragment_maps>",`${c||"#include <normal_fragment_maps>"}
${l}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${d}`).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
{ IncidentLight al; vec3 aw = uArbeitOrt - vBlitzWelt; float ad = length(aw); ${eo("aw",`uArbeit * smoothstep(9., 2.5, ad) / (1. + ad * ad * .10) * (${m})`)}
  ${eo("uMondRicht",`uMond * (${g})`)}
  for (int i = 0; i < 3; i++) { if (uNahOrt[i].w > .003) { vec3 nw = uNahOrt[i].xyz - vBlitzWelt; float nd = dot(nw, nw); ${eo("nw","uNahFarbe[i] * uNahOrt[i].w / (.05 + nd)")} } }
  ${v?`vec3 vorher = reflectedLight.directDiffuse; for (int r = 0; r < 3; r++) { vec4 R = uReihe[r]; vec3 bw = vec3(0., R.y, R.x) - vBlitzWelt; if (abs(bw.z) > .9 || abs(vBlitzWelt.x) > R.w + .6) continue; float k0 = floor(vBlitzWelt.x / R.z - .5);
    for (int j = 0; j < 2; j++) { float k = clamp(k0 + float(j), -5., 4.); bw.x = (k + .5) * R.z - vBlitzWelt.x; float d2 = dot(bw, bw); ${eo("bw","uBirne * uBirnen * birneHell(k) * .085 / (.006 + d2) * smoothstep(.9, .5, sqrt(d2))")} } } ${v===2?"reflectedLight.directDiffuse = vorher;":""}`:""}
  vec3 wn = normalize((vec4(geometryNormal, 0.) * viewMatrix).xyz); irradiance += uStreu * (.75 + .5 * wn.y); ${u} }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
${f}`)},i.customProgramCacheKey=()=>"rampe "+e,zu(i,h)}var Ui="{ float fr = clamp(vFrei, 0., 1.); reflectedLight.indirectDiffuse *= fr; reflectedLight.directDiffuse *= mix(.45, 1., fr); float sp = mix(.10, 1., fr * fr); reflectedLight.indirectSpecular *= sp; reflectedLight.directSpecular *= sp; }";var Fx={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ux={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},Nx={POSITION:"position",NORMAL:"normal",TEXCOORD_0:"uv",_UV1:"uv1"},kx=i=>Nx[i]||"a"+i[1]+i.slice(2).toLowerCase();async function Kr(i){let e=await Ox(i);if(!e.ok)throw new Error("Modell fehlt: "+i);let t=await e.arrayBuffer(),n=new DataView(t).getUint32(12,!0),r=28+n,s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,20,n))),o=(l,c,d)=>{let f=s.accessors[l],u=s.bufferViews[f.bufferView],m=Ux[f.type],g=new Fx[f.componentType](t,r+(u.byteOffset||0)+(f.byteOffset||0),f.count*m);if(c==="POSITION"&&f.componentType===5123){let{ab:v,mass:p}=d.extras,h=new Float32Array(f.count*3);for(let M=0;M<f.count;M++)for(let y=0;y<3;y++)h[M*3+y]=v[y]+g[M*4+y]/65535*p[y];return new nt(h,3)}if(c==="NORMAL"&&f.componentType===5123){let v=new Float32Array(f.count*3);for(let p=0;p<f.count;p++){let h=g[p*2]/32767.5-1,M=g[p*2+1]/32767.5-1,y=1-Math.abs(h)-Math.abs(M);if(y<0){let z=h;h=(1-Math.abs(M))*(h>=0?1:-1),M=(1-Math.abs(z))*(M>=0?1:-1)}let x=Math.hypot(h,M,y)||1;v[p*3]=h/x,v[p*3+1]=M/x,v[p*3+2]=y/x}return new nt(v,3)}return new nt(g,m,!!f.normalized)},a={};for(let l of s.nodes){if(l.mesh==null)continue;let c=s.meshes[l.mesh].primitives[0],d=new xt;for(let[f,u]of Object.entries(c.attributes))d.setAttribute(kx(f),o(u,f,l));d.setIndex(o(c.indices)),d.computeBoundingSphere(),a[l.name]=d}return{netze:a,extras:s.asset.extras||{}}}async function Ox(i){let e=i.split("/").pop(),t=await fetch(new URL("./modelle/"+e+".bin",import.meta.url));if(!t.ok)throw Error("Modell fehlt: "+e);return new Response(t.body.pipeThrough(new DecompressionStream("gzip")))}var io=i=>new X(...i),Bx=40,Vx=["herz","stern","smiley","spirale"],rr=(...i)=>i.map(([e,t])=>({farbe:ve[e],farbe2:ve[t]})),Hx=rr(["rot","gold"],["blau","silber"],["gruen","gelb"],["violett","rosa"]),Gx={rakete_bunt:rr(["orange","blau"],["tuerkis","gruen"],["rosa","tuerkis"],["gelb","violett"]),rakete_gross:rr(["gold","rot"],["silber","blau"],["gruen","gold"],["violett","gold"]),rakete_form:rr(["rot","rosa"],["gold","blau"],["gelb","orange"],["violett","tuerkis"]).map((i,e)=>({...i,form:Vx[e]})),vulkan:rr(["orange","rot"],["silber","blau"],["gruen","gelb"],["rosa","violett"]),batterie_gross:rr(["gold","rot"],["blau","silber"],["gruen","gelb"],["rosa","violett"]),batterie_klein:rr(["orange","gelb"],["blau","weiss"],["gruen","gelb"],["rosa","violett"])};async function Tf({szene:i}){let{netze:e,extras:t}=await Kr("../../feuerwerk/modelle/rampe-ware.glb"),n={};for(let[h,M]of Object.entries(t.typ))n[h]={...M,lunte:M.lunte.map(io),mund:M.mund.map(io),nabe:M.nabe&&io(M.nabe),schild:M.schild&&io(M.schild),varianten:Gx[h]||Hx,schwer:/^(kugel|batterie|riese)/.test(h)};let r=Rn(new $t({map:It("rampe-ware",!0),roughnessMap:null,normalMap:It("rampe-ware-normal"),normalScale:new He(1.5,1.5),roughness:1,metalness:1,envMapIntensity:1.6}),{schluessel:"ware",vKopf:"attribute vec4 aArt, aFrei, aLage, aMehr; varying vec4 vArt, vLage; varying vec3 vMehr; varying float vFrei;",vBild:"{ float sch = (aArt.x > .75 ? .125 : aArt.x > .25 ? .03125 : 0.) * aLage.x; vMapUv.x += sch; vNormalMapUv.x += sch; vRoughnessMapUv.x += sch; vMetalnessMapUv.x += sch; }",vLage:"vArt = aArt; vLage = aLage; vMehr = aMehr.xyz; vFrei = aFrei.x; if (aArt.y > 0.) { float sw = aArt.y * aArt.y; transformed.x += sin(uRZeit * 2.3 + aMehr.y * 40.) * .0035 * sw; transformed.y += sin(uRZeit * 1.7 + aMehr.y * 23.) * .002 * sw; }",fKopf:"varying vec4 vArt, vLage; varying vec3 vMehr; varying float vFrei;",farbig:`float rest = 1. - vLage.y; if (vArt.y > .004 && vArt.y > rest) discard; bool offen = vArt.w < .03 || vMehr.z > vArt.w * 16. - .5; if (offen && vArt.w > .03 && vArt.z < .3) discard; float mund = offen ? vArt.z : 0.;
      if (vArt.y > .004 && vLage.y > 0.) diffuseColor.rgb *= mix(.12, 1., smoothstep(0., .10, rest - vArt.y)); if (vArt.y > .004) diffuseColor.rgb *= 1. - .75 * vLage.z * smoothstep(.86, 1., vArt.y);
      diffuseColor.rgb *= 1. - .82 * vLage.w * smoothstep(.0, 1., mund);`,rauig:"metalnessFactor *= 1. - .6 * vLage.w * mund;",leuchtet:`if (vArt.y > .004) { float s = vLage.y > 0. ? smoothstep(.07, 0., rest - vArt.y) * 2. : vLage.z * smoothstep(.90, 1., vArt.y); totalEmissiveRadiance += vec3(7., 1.7, .22) * s; }
      totalEmissiveRadiance += vec3(1.15, .20, .02) * vMehr.x * vMehr.x * mund * mund * (.25 + 1.3 * texture2D(uRausch, vBlitzWelt.xz * 3.1 + vMehr.y).g);`,schatten:Ui,birnen:1});r.roughnessMap=r.metalnessMap=It("rampe-ware-werte");let s={};for(let[h,M]of Object.entries(e)){let y=h.startsWith("Riese")?2:Bx;for(let z of["aLage","aMehr"]){let R=new at(new Float32Array(y*4),4);R.setUsage(Tt),M.setAttribute(z,R)}let x=new Fr(M,r,y);x.instanceMatrix.setUsage(Tt),x.frustumCulled=!1,x.count=0,x.receiveShadow=!0,x.name=h,i.add(x),s[h]=x}let o=document.createElement("canvas");o.width=1024,o.height=192;let a=o.getContext("2d"),l=new zi(o);l.colorSpace=Ct,l.anisotropy=8;let[c,d]=t.typ.riese.kugel,f=new bt(1,1,48,6),u=f.attributes.position,m=f.attributes.normal;for(let h=0;h<u.count;h++){let M=u.getX(h)*2.25,y=.17+u.getY(h)*.54,x=d+.01;m.setXYZ(h,Math.sin(M)*Math.cos(y),Math.sin(y),Math.cos(M)*Math.cos(y)),u.setXYZ(h,Math.sin(M)*Math.cos(y)*x,c+Math.sin(y)*x,Math.cos(M)*Math.cos(y)*x)}let g=new Ne(f,Rn(new $t({map:l,roughness:.62,side:st}),{schluessel:"banderole"}));g.matrixAutoUpdate=!1,g.frustumCulled=!1,g.visible=!1,i.add(g);function v(h,M,y){let x=y?.farbe||"#f5192b",z=String(h||"Riesenbombe").replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,"").trim()||"Riesenbombe",R=M>1?"×"+M.toLocaleString("de-DE"):"",S="'Jakarta', Lilita, 'Segoe UI', 'Segoe UI Emoji', sans-serif";a.fillStyle=x,a.fillRect(0,0,1024,192),a.fillStyle="#ffd76a",a.fillRect(0,12,1024,6),a.fillRect(0,174,1024,6);let P=a.createLinearGradient(0,22,0,170);P.addColorStop(0,"#fff8ea"),P.addColorStop(1,"#e9dbc0"),a.fillStyle=P,a.fillRect(0,22,1024,148),a.textBaseline="middle",a.textAlign="center";let _=124,b=()=>(a.font=`${_}px ${S}`,a.measureText(z+(R?"  "+R:"")).width);for(;b()>860&&_>34;)_-=2;let T=a.measureText(z).width,I=R?a.measureText("  "+R).width:0,U=512-(T+I)/2;T+I>960&&(a.save(),a.translate(512,0),a.scale(960/(T+I),1),a.translate(-512,0)),a.textAlign="left",a.fillStyle="#20121a",a.fillText(z,U,100),R&&(a.fillStyle="#d4121f",a.fillText("  "+R,U+T,100)),T+I>960&&a.restore(),l.needsUpdate=!0}v("",1);let p=(h,M,y)=>h.setXYZW(M,y.x,y.y,y.z,y.w);return{typ:n,netze:s,stoff:r,band:g,banderole:v,anfang(){for(let h of Object.values(s))h.count=0;g.visible=!1},stueck(h,M,y,x){h==="RaketeForm"&&(h+=Math.round(y.x));let z=s[h],R=z.count;R>=z.instanceMatrix.count||(z.count++,z.setMatrixAt(R,M),p(z.geometry.attributes.aLage,R,y),p(z.geometry.attributes.aMehr,R,x),h==="RieseKugel"&&(g.matrix.copy(M),g.matrixWorldNeedsUpdate=!0,g.visible=!0))},ende(){for(let h of Object.values(s))h.count&&(h.instanceMatrix.needsUpdate=h.geometry.attributes.aLage.needsUpdate=h.geometry.attributes.aMehr.needsUpdate=!0)}}}var Wx=null,Xx=()=>Wx||=Kr("../../feuerwerk/modelle/rampe-deck.glb");async function Af({szene:i}){let{netze:e,extras:t}=await Xx(),n={uLichtbild:{value:It("rampe-licht")}},r=`varying vec2 vUv1; uniform sampler2D uLichtbild; float wasser = 0.; vec3 lb = vec3(0.);
    float hz2(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
    vec2 ringe(vec2 p) { vec2 s = vec2(0.); for (int i = 0; i < 2; i++) { vec2 q = p * (i == 0 ? 9. : 13.) + float(i) * 3.7, z = floor(q); float h = hz2(z + float(i) * 17.), t = fract(uRZeit * 1.5 + h), da = step(hz2(z + floor(uRZeit * 1.5 + h) * 3.1), uRegen * .8); vec2 d = fract(q) - (.3 + .4 * vec2(hz2(z + 5.), hz2(z + 9.))); float r = length(d); s += da * d / max(r, .02) * sin((r - t * .45) * 60.) * smoothstep(.10, 0., abs(r - t * .45)) * (1. - t); } return s; }`,s=I=>`lb = texture2D(uLichtbild, vUv1).rgb; lb *= lb * 4.; float oben = smoothstep(.7, .95, normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz).y); { float n = texture2D(uRausch, vBlitzWelt.xz * .31).g, f = texture2D(uRausch, vBlitzWelt.xz * 1.7).r; wasser = oben * smoothstep(.53 - .22 * uRegen, .70 - .24 * uRegen, n + (f - .5) * .12 ${I}); } diffuseColor.rgb *= mix(1., .66, wasser) * mix(1., .84, oben);`,o=I=>`{ float r0 = texture2D(normalMap, vNormalMapUv).b; roughnessFactor = mix(r0 * ${I}, .045, wasser * .94); roughnessFactor = mix(roughnessFactor, roughnessFactor * .72, oben); }`,c={vKopf:"attribute vec2 uv1; varying vec2 vUv1;",vLage:"vUv1 = uv1;",fKopf:r,eigenRelief:"{ vec2 nx = (texture2D(normalMap, vNormalMapUv).xy * 2. - 1.) * normalScale * (1. - .88 * wasser); nx += ringe(vBlitzWelt.xz) * oben * (.25 + .75 * wasser) * .55; nx += (texture2D(uRausch, vBlitzWelt.xz * .9 + uRZeit * .01).rg - .5) * .05 * wasser; normal = normalize(tbn * vec3(nx, sqrt(max(.05, 1. - min(.95, dot(nx, nx)))))); }",schatten:"{ float h = clamp(lb.g * 1.05, 0., 1.); reflectedLight.indirectDiffuse = reflectedLight.indirectDiffuse * h + diffuseColor.rgb * uBirne * uBirnen * lb.r * .75; reflectedLight.indirectSpecular *= mix(.10, 1., h * h); reflectedLight.directSpecular *= mix(.25, 1., h); reflectedLight.directDiffuse *= mix(.35, 1., h); }",birnen:2,arbeit:"min(1., lb.b * 7.)",mond:"smoothstep(.05, .6, lb.g)",werte:n},d=It("rampe-holz-relief",!1,!0),f=It("rampe-blech-relief",!1,!0),u=It("rampe-blech",!0,!0),m={Holz:Rn(new $t({map:It("rampe-holz",!0,!0),normalMap:d,roughness:1,metalness:0}),{...c,schluessel:"holz",farbig:s(""),rauig:o(".86")}),Blech:Rn(new $t({map:u,normalMap:f,roughness:1,metalness:.55,color:"#c9ced6"}),{...c,schluessel:"blech",farbig:s("- .06"),rauig:o(".95")},.55),Ding:Rn(new $t({map:It("rampe-ware",!0),normalMap:It("rampe-ware-normal"),roughness:1,metalness:1}),{...c,schluessel:"ding",eigenRelief:"",fKopf:"varying vec2 vUv1; uniform sampler2D uLichtbild; vec3 lb = vec3(0.);",farbig:"lb = texture2D(uLichtbild, vUv1).rgb; lb *= lb * 4.;",rauig:"roughnessFactor *= .82; metalnessFactor *= .8;"})};m.Ding.roughnessMap=m.Ding.metalnessMap=It("rampe-ware-werte");for(let I of["Holz","Blech","Ding"]){let U=new Ne(e[I],m[I]);U.name=I,U.receiveShadow=!0,U.matrixAutoUpdate=!1,i.add(U)}let g=new qe({uniforms:Ut,vertexShader:"varying vec3 vW, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uBirne; uniform float uBirnen; uniform vec2 uTakt; ${no} varying vec3 vW, vN; void main() { float r = max(0., dot(normalize(vN), normalize(cameraPosition - vW))); gl_FragColor = vec4((uBirne * 1.6 + vec3(5., 3.1, 1.3) * r * r) * uBirnen * birneHell(floor(vW.x * 2.2)), 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});{let I=new Ne(e.Lampe,g);I.matrixAutoUpdate=!1,i.add(I)}let v=new Mt,p=t.birnen.length;v.setAttribute("position",new Qe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),v.setIndex([0,1,2,0,2,3]),v.setAttribute("aOrt",new at(new Float32Array(t.birnen.flat()),3)),v.instanceCount=p;let h=new Ne(v,new qe({uniforms:Ut,transparent:!0,depthWrite:!1,blending:yn,vertexShader:"attribute vec3 aOrt; varying vec2 vP; varying float vK; void main() { vP = position.xy; vK = floor(aOrt.x * 2.2); vec4 c = viewMatrix * vec4(aOrt, 1.); c.xyz += normalize(-c.xyz) * .03; c.xy += position.xy * .075; gl_Position = projectionMatrix * c; }",fragmentShader:`uniform vec3 uBirne; uniform float uBirnen; uniform vec2 uTakt; ${no} varying vec2 vP; varying float vK; void main() { float r = max(0., 1. - length(vP)); gl_FragColor = vec4(uBirne * r * r * r * .55 * uBirnen * birneHell(vK), 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));h.frustumCulled=!1,h.renderOrder=6,i.add(h);let M=Rn(new $t({map:u,normalMap:f,roughness:1,metalness:.55,color:"#b4bac4"}),{schluessel:"lose",vKopf:"attribute vec4 aFrei; varying float vFrei;",vLage:"vFrei = aFrei.x;",fKopf:"varying float vFrei;",rauig:"roughnessFactor = texture2D(normalMap, vNormalMapUv).b * .8;",eigenRelief:"{ vec2 nx = (texture2D(normalMap, vNormalMapUv).xy * 2. - 1.) * normalScale; normal = normalize(tbn * vec3(nx, sqrt(max(.05, 1. - min(.95, dot(nx, nx)))))); }",schatten:Ui,birnen:1},.55),y=(I,U,Y)=>{let V=new Fr(I,U,Y);return V.instanceMatrix.setUsage(Tt),V.frustumCulled=!1,i.add(V),V},x=y(e.Klappe,M,54),z=y(e.Teller,M,27),R=y(new bt(1,1).rotateX(-Math.PI/2),new qe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 vP; varying float vA; void main() { vP = position.xz * 2.; vA = instanceMatrix[1][1]; mat4 m = instanceMatrix; m[1] = vec4(0., 1., 0., 0.); gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.); }",fragmentShader:"varying vec2 vP; varying float vA; void main() { float r = length(vP); gl_FragColor = vec4(0., 0., 0., vA * .78 * smoothstep(1., .35, r)); }"}),27);R.renderOrder=1;let S=new We,P=new We().makeRotationY(Math.PI),_=t.loch[1];function b(I,U,Y,V=.28){let B=sn[I],ue=1-.3*U,W=B.y-.0015-(U>.01?.01:0),Z=U*_/2;S.makeScale(1,1,ue).setPosition(B.x,W,B.z+Z),x.setMatrixAt(I*2,S),S.makeScale(1,1,ue).premultiply(P).setPosition(B.x,W,B.z-Z),x.setMatrixAt(I*2+1,S),S.makeTranslation(B.x,B.y+Math.min(0,Y)-.001-(U>.01?0:.3),B.z),z.setMatrixAt(I,S);let j=U>.01&&Y>-.05?1+Y/.05:0;S.makeScale(V*1.45,Math.max(1e-4,j),V*1.35).setPosition(B.x,B.y+.004,B.z),R.setMatrixAt(I,S)}for(let I of sn)b(I.nr,0,-.6);let T=0;return{klappen:b,stoffe:m,extras:t,tick(I,U){T+=((U.tanz||0)-T)*Math.min(1,I*3),Ut.uTakt.value.set(T,U.schlag||0),Ut.uBirnen.value=1+.03*Math.sin(Ut.uRZeit.value*13),x.instanceMatrix.needsUpdate=z.instanceMatrix.needsUpdate=R.instanceMatrix.needsUpdate=!0}}}var dn=[512,128],Ni=4,ro=8,Qn=384,Ef=Ni*ro,zc="'Jakarta', Lilita, 'Segoe UI', 'Segoe UI Emoji', 'Segoe UI Symbol', sans-serif";function Rf({szene:i,renderer:e,kamera:t}){let n=document.createElement("canvas");n.width=dn[0],n.height=dn[1];let r=n.getContext("2d",{willReadFrequently:!0}),s=new zi(n);s.flipY=!1,s.premultiplyAlpha=!0,s.generateMipmaps=!1,s.minFilter=_t,s.colorSpace=Ct;let o=new qt(new Uint8Array(dn[0]*Ni*dn[1]*ro*4),dn[0]*Ni,dn[1]*ro);o.colorSpace=Ct,o.premultiplyAlpha=!0,o.generateMipmaps=!0,o.minFilter=Pt,o.magFilter=_t,o.anisotropy=8,o.needsUpdate=!0;let a=new Float32Array(Ef).fill(.5),l=new He,c=S=>Intl.Segmenter?[...new Intl.Segmenter("de",{granularity:"grapheme"}).segment(S)].map(P=>P.segment):[...S];function d(S,P,_,b){if(r.clearRect(0,0,...dn),r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",P){let T=66,I=String(P).replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,"").trim()||"Zuschauer",U=Qn-52,Y=/[^\u0000-\u024f…]/.test(I)?"bold ":"",V=()=>(r.font=`${Y}${T}px ${zc}`,r.measureText(I).width);for(;V()>U&&T>36;)T-=2;if(V()>U){let Z=c(I);for(;Z.length>2&&V()>U;)Z.pop(),I=Z.join("").trimEnd()+"…"}let B=Math.max(120,Math.min(Qn-6,V()+46)),ue=(Qn-B)/2;a[S]=B/Qn,r.fillStyle=b||"#f5192b",r.beginPath(),r.roundRect(ue,12,B,104,16),r.fill(),r.fillStyle="rgba(0,0,0,.16)",r.beginPath(),r.roundRect(ue,64,B,52,[0,0,16,16]),r.fill();let W=r.createLinearGradient(0,20,0,108);W.addColorStop(0,"#fffaf0"),W.addColorStop(1,"#ecdfc8"),r.fillStyle=W,r.beginPath(),r.roundRect(ue+8,20,B-16,88,10),r.fill(),r.fillStyle="#1b1016",V(),r.fillText(I,Qn/2,66)}else a[S]=0;if(_>1){let T="×"+(_>9999?Math.round(_/1e3)+"k":_),I=56;for(r.font=`${I}px ${zc}`;r.measureText(T).width>104&&I>20;)I-=2,r.font=`${I}px ${zc}`;let U=Math.max(70,Math.min(122,r.measureText(T).width+26)),Y=Qn+64-U/2;r.fillStyle="rgba(30,12,4,.9)",r.beginPath(),r.roundRect(Y,34,U,60,11),r.fill();let V=r.createLinearGradient(0,37,0,91);V.addColorStop(0,"#ffe27a"),V.addColorStop(1,"#f2b321"),r.fillStyle=V,r.beginPath(),r.roundRect(Y+3,37,U-6,54,9),r.fill(),r.fillStyle="#2a1206",r.fillText(T,Qn+64,66)}s.needsUpdate=!0,e.copyTextureToTexture(s,o,null,l.set(S%Ni*dn[0],Math.floor(S/Ni)*dn[1]))}let f=new Mt,u=[],m=[],g=10;for(let S=0;S<2;S++)for(let P=0;P<=g;P++)u.push(P/g*2-1,S*2-1,0);for(let S=0;S<g;S++){let P=S,_=S+1,b=S+g+1,T=b+1;m.push(P,_,T,P,T,b)}let v=u.length/3;u.push(-1,-1,1,1,-1,1,1,1,1,-1,1,1),m.push(v,v+1,v+2,v,v+2,v+3),f.setAttribute("position",new Qe(u,3)),f.setIndex(m),f.boundingSphere=new cn(new X,1e4);let p=60,h=new at(new Float32Array(p*4),4),M=new at(new Float32Array(p*4),4);h.setUsage(Tt),M.setUsage(Tt),f.setAttribute("aOrt",h),f.setAttribute("aSchild",M),f.instanceCount=0;let y={uBild:{value:o},uZeit:Ut.uRZeit,uStreu:Ut.uStreu,uWindX:{value:0},...yt},x=new qe({uniforms:y,transparent:!0,side:st,blending:Nn,blendSrc:kn,blendDst:_n,depthWrite:!0,vertexShader:`attribute vec4 aOrt, aSchild; uniform float uZeit, uWindX; varying vec2 vB; varying vec3 vW, vN; varying float vStab;
    void main() { vec3 zur = cameraPosition - aOrt.xyz; zur.y *= .25; vec3 n = normalize(zur), r = normalize(cross(vec3(0., 1., 0.), n)), o = cross(n, r); vStab = position.z; vec2 p = position.xy; float h = aSchild.z * .5, b = aSchild.y; vec3 w = aOrt.xyz; float wo = aOrt.w;
      if (position.z > .5) { w += r * p.x * .0035 + vec3(0., 1., 0.) * (p.y > 0. ? .0 : -h - .17) - n * .006; vN = r * p.x * .8 + n; if (aSchild.w > .5) w = vec3(0., -99., 0.); }
      else { float flatter = sin(uZeit * 5. + wo * 9. + p.x * 2.2) * .010 * (1. + 2. * abs(uWindX)) * abs(p.x); if (aSchild.w > .5) flatter = 0.; w += r * p.x * b + o * p.y * h + n * (flatter - .05 * p.x * p.x * b); vN = n + r * (p.x * .35 + flatter * 12.); }
      float feld = aSchild.x, sp = mod(feld, ${Ni}.), ze = floor(feld / ${Ni}.); float mitte = aSchild.w > .5 ? ${((Qn+64)/dn[0]).toFixed(5)} : ${(Qn/2/dn[0]).toFixed(5)}, halb = aSchild.w > .5 ? .125 : aSchild.y / aSchild.z * ${(dn[1]/dn[0]).toFixed(5)};
      vB = vec2((sp + mitte + p.x * halb) / ${Ni}., (ze + .5 - p.y * .5) / ${ro}.); vW = w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:an+`uniform sampler2D uBild; uniform vec3 uStreu; varying vec2 vB; varying vec3 vW, vN; varying float vStab;
    void main() { vec4 c = vStab > .5 ? vec4(.42, .27, .13, 1.) : texture2D(uBild, vB); if (c.a < .03) discard; vec3 n = normalize(vN); vec3 l = vec3(.62, .56, .49) * (.62 + .38 * clamp(n.y * .4 + n.z, 0., 1.)) + uStreu * 1.1 + feuerLicht(vW, n) * .3 + feuerLicht(vW, -n) * .35; gl_FragColor = vec4(c.rgb * l, c.a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),z=new Ne(f,x);z.frustumCulled=!1,z.renderOrder=8,i.add(z);let R=0;return d(Ef-1,"Aä🌹🎆Жя花ア한ع",88,"#f5192b"),{zeichne:d,netz:z,anfang(S){R=0,y.uWindX.value=S||0},name(S,P,_,b,T=1){if(R>=p||!a[S]||T<.02)return;let I=Math.hypot(t.position.x-P,t.position.y-_,t.position.z-b),U=.046*I*T;h.setXYZW(R,P,_+U*.5,b,S),M.setXYZW(R,S,U*4*(Qn/dn[0])*.5*a[S],U,0),R++},menge(S,P,_,b,T=1){if(R>=p||T<.02)return;let I=Math.hypot(t.position.x-P,t.position.y-_,t.position.z-b),U=.057*I*T;h.setXYZW(R,P,_,b,S),M.setXYZW(R,S,U*.5,U,1),R++},ende(){f.instanceCount=R,R&&(h.needsUpdate=M.needsUpdate=!0)}}}function Cf({szene:i}){let e=g=>wt.z-fn[g].r,t=[[e(2)-Zr-.04,.1,.62,.5,.1],[e(2)+Zr+.012,fn[1].y,.6,.58,.13],[e(1)+Zr+.012,fn[0].y,.58,.66,.16],[e(0)+Zr+.05,-.3,.52,.74,.2],[wt.z-1.02,.2,.3,.95,.28]],n=14,r=5,s=[],o=[],a=[];for(let[g,[v,p,h,M,y]]of t.entries()){let x=Math.abs(v-wt.z)*1.45+.4,z=s.length/3;for(let R=0;R<=r;R++)for(let S=0;S<=n;S++)s.push((S/n*2-1)*x,p+(2.15-p)*R/r,v),o.push(h,M,y,g===3||g===4?-9:p);for(let R=0;R<r;R++)for(let S=0;S<n;S++){let P=z+R*(n+1)+S;a.push(P,P+1,P+n+2,P,P+n+2,P+n+1)}}let l=new xt;l.setAttribute("position",new Qe(s,3)),l.setAttribute("aTafel",new Qe(o,4)),l.setIndex(a);let c={uRausch:{value:ir()},uRZeit:Ut.uRZeit,uBirne:Ut.uBirne,uDicht:{value:0},uZug:{value:0},...yt,...Yr,...Fi},d=new qe({uniforms:c,transparent:!0,depthWrite:!1,side:st,blending:Nn,blendSrc:kn,blendDst:_n,vertexShader:an+`attribute vec4 aTafel; uniform vec4 uNahOrt[3]; uniform vec3 uNahFarbe[3]; uniform vec3 uBirne; varying vec4 vT; varying vec3 vW, vLicht;
    void main() { vT = aTafel; vW = position; vec3 l = vec3(.046, .052, .072) * (.75 + .35 * smoothstep(.3, 1.8, position.y)); l += feuerLicht(vW, normalize(vec3(0., .75, .66))) * .15 + feuerLicht(vW, vec3(0., .5, -.86)) * .20; for (int i = 0; i < 3; i++) { vec3 w = uNahOrt[i].xyz - vW; l += uNahFarbe[i] * uNahOrt[i].w * .16 / (.10 + dot(w, w)); }
      l += uBirne * .11 * smoothstep(.75, .0, abs(position.y - max(aTafel.w, .3) - .05)); vLicht = l; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D uRausch; uniform float uRZeit, uDicht, uZug; uniform vec4 uFlammeOrt; uniform vec3 uFlammeFarbe; varying vec4 vT; varying vec3 vW, vLicht;
    void main() { float t = uRZeit; vec2 p = vW.xy * vT.y * vec2(.42, .62) + vec2(vW.z * .37 - uZug * vT.z * 2., vW.z * .71 - t * vT.z * .10); vec2 w = texture2D(uRausch, p * .45 + vec2(t * .011, -t * .007)).gb - .5; float a = texture2D(uRausch, p + w * .62).b, b = texture2D(uRausch, p * 2.3 - w * .5 + vec2(-t * .021, t * .013)).g;
      float wolke = a * .66 + b * .40, oben = smoothstep(1.95, .95, vW.y + (a - .5) * .9), unten = vT.w > -5. ? smoothstep(vT.w, vT.w + .10, vW.y) : 1.;
      float rollt = clamp(uDicht * 2.1 - .55 + (b - .5) * .8 - vW.x * .10 * (1. - uDicht), 0., 1.), dichte = smoothstep(.40, .70, wolke + .07 * uDicht) * oben * unten * rollt;
      // Blickstrahl auf die Tiefe der Flamme verlängert: Abstand im Bild von der Flamme
      vec3 r = vW - cameraPosition; vec2 q = (cameraPosition + r * ((uFlammeOrt.z - cameraPosition.z) / min(-.05, r.z))).xy - uFlammeOrt.xy; float d = length(q * vec2(1., .85)), klar = min(1., uFlammeOrt.w) * smoothstep(.80, .14, d);
      float alpha = clamp(dichte * (vT.x + .22 * uDicht) * (1. - .84 * klar), 0., .90); if (alpha < .004) discard; float plastik = .30 + 1.35 * smoothstep(.30, .78, b * .62 + a * .48 + w.y * .35);
      vec3 l = vLicht * plastik; vec3 f = uFlammeOrt.xyz - vW; l += uFlammeFarbe * uFlammeOrt.w * (.11 / (.10 + dot(f, f)) + .10 * exp(-d * 3.2)) * plastik; gl_FragColor = vec4(vec3(.80, .79, .78) * l * alpha, alpha);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),f=new Ne(l,d);f.frustumCulled=!1,f.renderOrder=12,f.visible=!1,i.add(f);let u=n*r*6,m=0;return{netz:f,guete(g){l.setDrawRange(0,u*(g>1?4:5))},tick(g,v){m+=((v.rauch||0)-m)*Math.min(1,g*1.6),c.uDicht.value=m,c.uZug.value+=g*(.35+1.2*Math.abs(v.windX||0)*(1+(v.wind||0)))*Math.sign(v.windX||1),f.visible=m>.004}}}var qx=.45,$x=.22,If=Or.z-.16,Ds=.6,Vn=(i=0,e=0,t=0)=>new X(i,e,t),vi=An.clamp,Le=(i,e)=>i+Math.random()*(e-i),Pf=i=>1+(1.35+1)*(i-1)**3+1.35*(i-1)**2,Fs=[6,2.2,.5],so=[9,6.2,3.2],ao=[14,11,7.5],ei=[.66,.63,.6],Yx=Vn(.1,.07,.17),zf=[.55,.27,.08],Lf=[1,.62,.28],oo=[1,1,1],Zx=[7.5,4.6,1.9],Lc=new Map,Dc=i=>(Lc.has(i)||Lc.set(i,new Ie(i).toArray()),Lc.get(i));async function Df({szene:i,kamera:e,renderer:t}){let n=Qa(i),[r,s]=await Promise.all([Tf({szene:i,renderer:t}),Af({szene:i,renderer:t})]),o=Rf({szene:i,renderer:t,kamera:e}),a=Cf({szene:i}),l=new We,c=new We,d=new rn,f=new rn,u=new hn,m=Vn(1,1,1),g=Vn(0,1,0),v=Vn(),p=Vn(),h=Vn(),M=new Ge,y=new Ge,x=sn.map(A=>({...A,w:null,t:null,art:"leer",zeit:0,hoehe:-1,v:0,menge:1,name:"",karte:0,karteZiel:0,plopp:0,hitze:0,warm:0,frisch:0,brand:0,dauer:.42,losDa:!0,russ:0,glut:0,schuss:0,nx:0,nz:0,vx:0,vz:0,sy:0,vy:0,rad:0,radV:0,funkt:0,wartet:null,M:new We,offen:0,saat:Math.random()})),z=Array.from({length:16},()=>({an:!1,name:"",v:0,t:0,warte:0,ort:Vn(),start:Vn(),ziel:Vn(0,1,0),tempo:Vn(),kopf:Vn(0,1,0),dreh:0,kugel:!1,gross:1,sockel:.14})),R=new Map,S=0,P=0,_=0,b=(A,G,w)=>w.copy(G).applyMatrix4(A.M);function T(A,G,w){A.menge=G||1,A.name=w||"",A.karteZiel=A.name?1:0,(A.name||A.menge>1)&&o.zeichne(A.nr,A.name,A.menge,A.t.varianten[A.v].farbe)}function I(A,G,{menge:w=1,name:te="",variante:q=0}){R.set(G.id,q),Object.assign(A,{w:G,t:r.typ[G.id],v:q,art:"hoch",zeit:0,losDa:!0,russ:0,glut:0,brand:0,hitze:0,warm:0,schuss:0,rad:0,radV:0,saat:Math.random(),wartet:null,karte:0,plopp:0}),T(A,w,te),A.M.makeRotationY(A.dreh).setPosition(A.x,A.y-Ds,A.z)}function U(A,G,w){let te=w[0],q=-1e9;for(let oe of w){let fe=Math.random()*.8-(R.get(G)===oe?.5:0);for(let D of x){let Re=D.wartet||D.w&&D.art!=="runter"&&{w:D.w,variante:D.v};if(!Re||D===A||Re.variante!==oe)continue;let Se=Math.abs(D.reihe-A.reihe),Ee=Math.abs(D.spalte-A.spalte);Se+Ee<4&&(fe-=(Re.w.id===G?6:1.2)/(Se*Se+Ee*Ee))}fe>q&&(q=fe,te=oe)}return te}let Y=(A,G)=>{A.vx+=Le(-1,1)*G,A.vz+=Le(-1,1)*G};function V(A,G){for(let w of x)if(w!==A&&w.w){let te=Math.hypot(w.x-A.x,w.z-A.z);te<1.1&&Y(w,G*(1.1-te))}}function B(A,G,w){let te=A.t.lunte,q=(1-vi(G,0,1))*(te.length-1),oe=Math.min(te.length-2,Math.floor(q));return b(A,w.copy(te[oe]).lerp(te[oe+1],q-oe),w)}function ue(A,G,w=1){for(S+=G*230*w;S>1;){S--;let te=Le(0,6.283),q=Le(.5,2)*Math.sqrt(w),oe=Le(-.2,1);n.funke(A.x,A.y,A.z,Math.cos(te)*q,oe*q+.5,Math.sin(te)*q*.8+.3,Le(.1,.34),Le(.0014,.003)*Math.sqrt(w),Math.random()<.5?so:Fs,3.2,.8,.018)}for(n.punkt(A.x,A.y,A.z,.025,Le(.018,.036)*Math.sqrt(w),ao),n.punkt(A.x,A.y,A.z,.025,Le(.09,.14)*Math.sqrt(w),zf),Math.random()<.5&&Ls(A.x,A.y+.03,A.z+.05,Lf,.14*w*Le(.6,1.2),.12),P+=G*14*w;P>1;)P--,n.wolke(A.x,A.y+.01,A.z,Le(-.05,.05),Le(.15,.35),Le(-.1,.05),Le(.7,1.3),.015,Le(.07,.13),.34,ei,.16)}function W(A,G,w){let te=Math.sqrt(G);n.punkt(A.x,A.y+.03,A.z,.1,.11*te,ao,!0),n.punkt(A.x,A.y+.08*te,A.z,.12,.085*te,ao,!0,0,1.2*te,0),oo[0]=w[0]*.9+.5,oo[1]=w[1]*.8+.28,oo[2]=w[2]*.7+.1,n.punkt(A.x,A.y+.06,A.z,.17,.34*te,oo,!0),Ls(A.x,A.y+.1*te,A.z+.06,[w[0]*.5+.8,w[1]*.5+.5,w[2]*.5+.25],.55*G,.3+.08*G);let q=Math.round(16*G);for(let oe=0;oe<q;oe++){let fe=Le(0,6.283),D=Le(0,.42),Re=Le(1.6,5.5)*Math.sqrt(G);n.funke(A.x,A.y,A.z,Math.cos(fe)*D*Re,Re,Math.sin(fe)*D*Re-.3,Le(.18,.55),Le(.002,.0042),Math.random()<.4?so:Fs,2.4,.7,.024)}for(let oe=0;oe<3+3*G;oe++){let fe=Le(0,6.283),D=Le(.1,.5)*G;n.wolke(A.x+Math.cos(fe)*.02,A.y+Le(0,.06),A.z+Math.sin(fe)*.02,Math.cos(fe)*D,Le(.4,1.3)*Math.sqrt(G),Math.sin(fe)*D-.55,Le(.8,1.7),.04*G,Le(.16,.28)*Math.sqrt(G),.4,ei,.18)}}function Z(A,G,w,te){let q=z.find(fe=>!fe.an)||z[0],oe=A.w.id;Object.assign(q,{an:!0,name:A.t.los,v:A.v,t:0,warte:w?0:.09,kugel:w,dreh:A.dreh,gross:oe==="rakete_gross"?1.5:oe==="rakete_klein"?.75:1}),q.ort.setFromMatrixPosition(A.M),q.kopf.set(Le(-.1,.1),1,-.22).normalize(),te?(p.set(te.x-G.x,te.y-G.y,te.z-G.z).normalize(),q.ziel.copy(p),q.kopf.lerp(p,.3).normalize()):q.ziel.copy(q.kopf),q.start.copy(q.ort),q.tempo.copy(q.kopf).multiplyScalar(w?26:.3),q.sockel=G.y-q.ort.y}function j(A,G=0){let w=x[A];if(!w.w||w.art==="runter")return;let te=w.t.mund,q=b(w,te[G%te.length],h),oe=w.t.varianten[w.v],fe=w.w.id==="batterie_gross";W(q,fe?1:.7,Dc(G%2?oe.farbe2:oe.farbe)),w.vy-=fe?.5:.3,Y(w,.5),w.glut=1,w.schuss=Math.max(w.schuss,G+1),V(w,.12)}function re(A,G){A.art="aus",A.zeit=0,A.brand=1,A.hitze=0;let w=b(A,A.t.mund[0],h),te=A.w.id,q=A.t.varianten[A.v];if(te.startsWith("rakete")){let oe=te==="rakete_gross"?1.3:te==="rakete_klein"?.7:1;W(w,oe*.8,[1,.6,.25]),Z(A,w,!1,G),A.losDa=!1,A.vy-=.5*oe,Y(A,.5),V(A,.35*oe),A.russ=.5,A.glut=.6}else if(te==="kugelbombe"){W(w,2,[1,.55,.2]);for(let oe=0;oe<12;oe++){let fe=oe/12*6.283;n.wolke(w.x+Math.cos(fe)*.1,w.y,w.z+Math.sin(fe)*.1,Math.cos(fe)*1.3,.5,Math.sin(fe)*1.3,1.3,.05,.24,.3,ei,.12)}Z(A,w,!0,G),A.losDa=!1,A.vy-=2.2,Y(A,.8),V(A,.9),A.russ=.7,A.glut=1}else te==="vulkan"||te==="sonne"?(A.art="feuer",W(w,.6,Dc(q.farbe))):(j(A.nr,0),A.russ=.6)}let F={nr:27,t:r.typ.riese,art:"weg",zeit:0,hoehe:0,dauer:1.5,brand:0,hitze:0,frisch:0,da:!0,glut:0,sy:0,vy:0,menge:1,name:"",v:0,funkt:0,M:new We},O=()=>F.t.varianten[F.v],k={kommt(A="",G=1){return F.v=Math.floor(Math.random()*F.t.varianten.length),Object.assign(F,{art:"hoch",zeit:0,hoehe:0,brand:0,hitze:0,da:!0,glut:0,name:A,menge:G}),r.banderole(A,G,O()),O()},menge(A){F.menge=A,F.art!=="weg"&&(r.banderole(F.name,A,O()),F.vy+=.5)},hitze(A){F.hitze=vi(A,0,1),F.frisch=.12},zuenden(A=1.5){(F.art==="da"||F.art==="hoch")&&(F.art="brennt",F.zeit=0,F.dauer=Math.max(.05,A))},start(){if(F.art==="weg"||!F.da)return;F.art="aus",F.zeit=0,F.da=!1,F.brand=1,F.glut=1,F.vy-=3.2;let A=k.muendung(h);W(A,4.2,[1,.6,.25]);for(let G=0;G<26;G++){let w=G/26*6.283,te=Le(1.5,3);n.wolke(A.x+Math.cos(w)*.3,A.y-.05,A.z+Math.sin(w)*.3,Math.cos(w)*te,Le(.1,.9),Math.sin(w)*te,Le(1.8,3),.15,Le(.5,.9),.42,ei,.15)}for(let G of x)G.w&&Y(G,2.2/(1+Math.hypot(G.x-Or.x,G.z-Or.z)*.8))},weg(){F.art!=="weg"&&F.art!=="runter"&&(F.art="runter",F.zeit=0)},lunte:A=>B(F,F.brand,A),muendung:A=>b(F,F.t.mund[0],A),get da(){return F.art==="da"||F.art==="brennt"}};F.M.makeTranslation(Or.x,F.t.fuss,If),await to();let ne=A=>{if(A.art==="runter"&&A.wartet){let G=A.wartet;I(A,G.w,G),A.art="da",A.hoehe=0,A.offen=1}return A},se={stellen(A,G,{menge:w=1,name:te="",sofort:q=!1,form:oe}={}){let fe=x[A];if(!fe)return null;let D=()=>{fe.w&&fe.art!=="runter"&&(fe.art="runter",fe.zeit=0,fe.karteZiel=0)};if(!G)return fe.wartet=null,q?(fe.w=null,fe.art="leer",fe.hoehe=-1):D(),null;let Re=r.typ[G.id],Se=Re.varianten.map((be,Xe)=>Xe).filter(be=>!oe||!Re.varianten[be].form||Re.varianten[be].form===oe);Se.length||(Se=[0]);let Ee=U(fe,G.id,Se);return fe.w&&!q?(fe.wartet={w:G,menge:w,name:te,variante:Ee},D()):(I(fe,G,{menge:w,name:te,variante:Ee}),q&&(fe.art="da",fe.hoehe=0,fe.offen=1,fe.karte=fe.karteZiel)),Re.varianten[Ee]},aendern(A,{menge:G,name:w}={}){let te=x[A];if(!te)return;if(te.wartet){G!=null&&(te.wartet.menge=G),w!=null&&(te.wartet.name=w);return}if(!te.w||te.art==="runter"||te.art==="aus")return;let q=w!=null&&w!==te.name;T(te,G??te.menge,w??te.name),te.plopp=1,q&&(te.karte=Math.min(te.karte,.4),te.vy+=1.1)},hitze(A,G){let w=x[A];w?.w&&(w.hitze=vi(G,0,1),w.frisch=.12)},zuenden(A,G=.42){let w=ne(x[A]);!w?.w||w.art==="aus"||w.art==="feuer"||w.art==="runter"||(w.art="brennt",w.zeit=0,w.hoehe=0,w.dauer=Math.max(.05,G))},start(A,{nach:G}={}){let w=ne(x[A]);w?.w&&w.art!=="aus"&&w.art!=="feuer"&&w.art!=="runter"&&re(w,G)},schuss:j,lunte(A,G){let w=x[A];return w.w?B(w,w.art==="brennt"?w.brand:0,G):G.set(w.x,w.y+.3,w.z)},muendung(A,G,w=0){let te=x[A];return te.t?b(te,te.t.mund[w%te.t.mund.length],G):G.set(te.x,te.y+.3,te.z)},oben(A,G){let w=x[A];return G.set(w.x,w.y+(w.t?.oben||.3),w.z)},platz:A=>x[A],bereit(A){return x[A].art==="da"},farben(A){let G=x[A];return G.w?G.t.varianten[G.v]:null},plaetze(A){let G=new Set(Oa(!!A));for(let w of x)G.has(w.nr)||se.stellen(w.nr,null)},guete(A){_=A,n.guete(A),a.guete(A)},riese:k,ware:r,deck:s,schilder:o,nebel:a,fx:n,leeren(){for(let A of x)Object.assign(A,{w:null,wartet:null,art:"leer",hoehe:-1,karte:0,karteZiel:0,nx:0,nz:0,vx:0,vz:0,sy:0,vy:0});for(let A of z)A.an=!1;F.art="weg",F.hoehe=0,n.leeren()},tick(A,G={}){A=Math.min(A,.05),Sf(),Ut.uRZeit.value+=A,Ut.uRegen.value+=((G.regen||0)-Ut.uRegen.value)*Math.min(1,A*1.5),n.tick(A,G,"rampe"),r.anfang(),o.anfang(G.windX);for(let w of x){if(w.zeit+=A,w.art==="hoch"){let D=Math.min(1,w.zeit/qx);w.hoehe=Pf(D)-1,D>=1&&(w.art="da",w.hoehe=0)}else if(w.art==="runter"){let D=Math.min(1,w.zeit/$x);if(w.hoehe=-D*D,D>=1&&(w.w=null,w.art="leer",w.wartet)){let Re=w.wartet;I(w,Re.w,Re)}}let te=w.w?1:0;if(w.offen+=(te-w.offen)*Math.min(1,A*(te?26:12)),s.klappen(w.nr,w.offen,w.w?w.hoehe*Ds:-Ds,w.t?.breit),!w.w)continue;let q=Math.exp(-A*7);w.vx=(w.vx-w.nx*420*A)*q,w.vz=(w.vz-w.nz*420*A)*q,w.nx+=w.vx*A,w.nz+=w.vz*A,w.vy=(w.vy-w.sy*520*A)*q,w.sy=vi(w.sy+w.vy*A,-.09,.08);let oe=w.t.schwer?.045:.12;if(u.set(vi(w.nx,-oe,oe),w.dreh,vi(w.nz,-oe,oe)),d.setFromEuler(u),w.M.compose(v.set(w.x,w.y+w.hoehe*Ds+w.sy,w.z),d,m),w.frisch-=A,w.frisch<0&&(w.hitze=Math.max(0,w.hitze-A*5)),w.warm+=(w.hitze-w.warm)*Math.min(1,A*14),w.art==="brennt")w.brand=Math.min(1,w.zeit/w.dauer),ue(B(w,w.brand,v),A),Math.random()<A*8&&Y(w,.08);else if(w.warm>.15&&w.art==="da"){w.funkt+=A*26*w.warm;let D=B(w,0,v);for(;w.funkt>1;)w.funkt--,n.wolke(D.x,D.y,D.z,Le(-.03,.03),Le(.1,.25),0,Le(.5,.9),.008,.05,.3*w.warm,ei,.15),w.warm>.5&&Math.random()<.5&&n.funke(D.x,D.y,D.z,Le(-.5,.5),Le(.2,1),Le(-.3,.5),.2,.0015,Fs,3,.8,.015);n.punkt(D.x,D.y,D.z,.05,.045*w.warm,[5*w.warm,1.5*w.warm,.3])}else if(w.art==="aus"){w.glut=Math.max(0,w.glut-A*2.2),w.funkt+=A*13;let D=w.t.mund,Re=w.schuss?Math.floor(Math.random()*Math.min(D.length,w.schuss)):0;for(;w.funkt>1;){w.funkt--;let Se=b(w,D[Re],v);n.wolke(Se.x,Se.y,Se.z,Le(-.06,.06),Le(.25,.6),Le(-.12,0),Le(.7,1.4),.03,Le(.1,.2),.3,ei,.15)}}else if(w.art==="feuer"){if(w.glut=1,Math.random()<A*18){let D=b(w,w.t.mund[0],v),Re=Dc(w.t.varianten[w.v].farbe);Ls(D.x,D.y+(w.t.nabe?0:.22),D.z+.1,[Re[0]*.8+.35,Re[1]*.8+.25,Re[2]*.8+.12],Le(.45,.75),.22)}if(w.russ=Math.min(1,w.russ+A*.4),w.radV=Math.min(26,w.radV+A*34),w.funkt+=A*12,w.funkt>1){w.funkt=0;let D=b(w,w.t.mund[0],v);n.wolke(D.x,D.y+.05,D.z-.03,Le(-.15,.15),Le(.3,.8),Le(-.4,-.1),Le(1,1.8),.06,.28,.32,ei,.2)}}else w.art==="runter"&&(w.radV*=Math.exp(-A*2.2),w.glut=Math.max(0,w.glut-A*3));if(w.t.nabe&&(w.rad-=w.radV*A),M.set(w.v,w.brand,w.warm,w.russ),y.set(w.glut,w.saat,w.schuss,0),r.stueck(w.t.fest,w.M,M,y),w.t.los&&w.losDa){if(w.t.nabe&&w.rad){let D=w.t.nabe;l.copy(w.M).multiply(c.makeTranslation(D.x,D.y,D.z)).multiply(c.makeRotationZ(w.rad)).multiply(c.makeTranslation(-D.x,-D.y,-D.z))}else l.copy(w.M);r.stueck(w.t.los,l,M,y)}w.karte+=(w.karteZiel-w.karte)*Math.min(1,A*9),w.plopp=Math.max(0,w.plopp-A*4);let fe=vi(1+w.hoehe,0,1);w.karte>.02&&w.name&&o.name(w.nr,w.x+w.nz*-.4,w.y+w.t.oben+.012+w.hoehe*Ds+w.sy,w.z-.02,w.karte*fe),w.menge>1&&w.art!=="aus"&&w.art!=="feuer"&&fe>.1&&(p.copy(w.t.schild||Yx).applyMatrix4(w.M),o.menge(w.nr,p.x,p.y,p.z,fe*(1+.35*Math.sin(w.plopp*Math.PI))))}for(let w of z){if(!w.an)continue;w.t+=A;let te=w.ort;if(w.t>w.warte&&(w.kopf.lerp(w.ziel,Math.min(1,A*5)).normalize(),w.tempo.addScaledVector(w.kopf,(w.kugel?-10:125)*A),te.addScaledVector(w.tempo,A),te.distanceTo(w.start)>3.4)){w.an=!1;continue}if(f.setFromAxisAngle(g,w.dreh),d.setFromUnitVectors(g,w.kopf).multiply(f),w.t<=w.warte&&d.slerp(f,1-w.t/w.warte),l.compose(te,d,m),M.set(w.v,1,0,0),y.set(1,.5,0,0),r.stueck(w.name,l,M,y),w.kugel){for(let Ee=0;Ee<6;Ee++){let be=Ee/6*A;n.funke(te.x-w.tempo.x*be+Le(-.05,.05),te.y-w.tempo.y*be+.1,te.z-w.tempo.z*be,Le(-.4,.4),Le(-1,2),Le(-.4,.4),Le(.12,.4),.005,Math.random()<.4?so:Fs,2,.4,.03)}n.wolke(te.x,te.y+.1,te.z,0,.6,-.2,.9,.1,.24,.22,ei,.1);continue}let q=p.copy(w.kopf).multiplyScalar(w.t<=w.warte?w.sockel:.14).add(te),oe=w.gross,fe=Math.ceil(A*(_>1?450:900)*oe),D=w.tempo.x*A,Re=w.tempo.y*A,Se=w.tempo.z*A;for(let Ee=0;Ee<fe;Ee++){let be=Le(1.5,5),Xe=Ee/fe;n.funke(q.x-D*Xe,q.y-Re*Xe,q.z-Se*Xe,-w.kopf.x*be+Le(-.5,.5),-w.kopf.y*be+Le(-.2,.2),-w.kopf.z*be+Le(-.5,.5),Le(.12,.45),Le(.0025,.0055)*oe,Math.random()<.5?so:Fs,3,.5,.02)}for(let Ee=0;Ee<3;Ee++){let be=Ee/3;n.funke(q.x-D*be,q.y-Re*be,q.z-Se*be,-w.kopf.x*6,-w.kopf.y*6,-w.kopf.z*6,.045,Le(.012,.02)*oe,Zx,1,0,.035),n.punkt(q.x-D*be,q.y-Re*be,q.z-Se*be,.035,Le(.03,.045)*oe,ao)}n.punkt(q.x,q.y-.05,q.z,.045,.26*oe,zf),Ls(q.x,q.y,q.z+.05,Lf,.5*oe,.16);for(let Ee=0;Ee<2;Ee++)n.wolke(q.x-D*Ee*.5,q.y-Re*Ee*.5,q.z-Se*Ee*.5,Le(-.15,.15),Le(-.6,.1),Le(-.4,0),Le(.8,1.5),.04*oe,Le(.14,.24)*oe,.32,ei,.14)}if(F.art!=="weg"){if(F.zeit+=A,F.art==="hoch"){let w=Math.min(1,F.zeit/1.2);F.hoehe=vi(Pf(w),0,1.06),w>=1&&(F.art="da")}else if(F.art==="runter"){let w=Math.min(1,F.zeit/.9);F.hoehe=1-w*w,w>=1&&(F.art="weg")}else F.hoehe+=(1-F.hoehe)*Math.min(1,A*8);if(F.vy=(F.vy-F.sy*420*A)*Math.exp(-A*6),F.sy=vi(F.sy+F.vy*A,-.16,.08),F.frisch-=A,F.frisch<0&&(F.hitze=Math.max(0,F.hitze-A*5)),F.M.makeTranslation(Or.x,F.t.fuss-(1-F.hoehe)*1.75+F.sy,If),F.art==="brennt"&&(F.brand=Math.min(1,F.zeit/F.dauer),ue(B(F,F.brand,v),A,2.6)),F.art==="aus")for(F.glut=Math.max(0,F.glut-A*.5),F.funkt+=A*22;F.funkt>1;){F.funkt--;let w=Le(0,6.283),te=Le(0,.25),q=b(F,F.t.mund[0],v);n.wolke(q.x+Math.cos(w)*te,q.y,q.z+Math.sin(w)*te,Le(-.1,.1),Le(.4,1),Le(-.2,0),Le(1.4,2.6),.12,Le(.35,.6),.34,ei,.2)}M.set(F.v,F.brand,F.hitze,F.da?0:.7),y.set(F.glut,.5,0,0),r.stueck(F.t.fest,F.M,M,y),F.da&&r.stueck(F.t.los,F.M,M,y)}r.ende(),o.ende(),a.tick(A,G),s.tick(A,G,F.art==="weg"?0:1)}};return se}function Ff(){let i={uRausch:{value:ir()},uZeit:{value:0},uFuss:{value:new X},uAchse:{value:new X(0,1,0)},uLang:{value:.2},uBreit:{value:.1},uStark:{value:1},uTurbo:{value:0},uFlackern:{value:0}},e=new qe({uniforms:i,transparent:!0,depthWrite:!1,side:st,blending:Nn,blendSrc:kn,blendDst:_n,vertexShader:`uniform vec3 uFuss, uAchse; uniform float uLang, uBreit; varying vec2 vP;
    void main() { vP = vec2(position.x, position.y); vec3 zur = normalize(cameraPosition - uFuss), a = normalize(uAchse), r = cross(a, zur); float l = length(r); r = l > .05 ? r / l : vec3(1., 0., 0.); vec3 w = uFuss + a * (position.y * 1.08 - .06) * uLang + r * position.x * uBreit; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:`uniform sampler2D uRausch; uniform float uZeit, uStark, uTurbo, uFlackern; varying vec2 vP;
    void main() { float y = clamp((vP.y * 1.08 - .06), 0., 1.), t = uZeit, s = mix(1., 2.1, uTurbo);
      vec2 a = texture2D(uRausch, vec2(vP.x * .10 + t * .05, y * .22 - t * .62 * s)).gb - .5; float b = texture2D(uRausch, vec2(vP.x * .28 - t * .04, y * .50 - t * 1.15 * s)).r - .5, f = texture2D(uRausch, vec2(t * .9, .37)).g - .5;
      float schwank = mix(1., .55, uTurbo) * (1. + uFlackern * 1.4), x = vP.x + (a.x * 2.3 + b * .9) * y * schwank + f * .35 * y * y * schwank;
      float hoch = y / clamp(1. + f * .55 * schwank + a.y * .5 * schwank, .55, 1.6), w = mix(.62 * pow(hoch + .015, .42) * pow(max(0., 1. - hoch), .95) * 1.75, .30 * (1. - pow(hoch, 2.2)) + .02, uTurbo);
      float d = abs(x) / max(w, .001) + b * 1.1 * y * schwank, leib = smoothstep(1.02, .42, d) * step(hoch, 1.), kern = smoothstep(.72, .08, d) * smoothstep(.98, .10, hoch), innen = smoothstep(.5, .0, d) * smoothstep(.50, .02, hoch);
      vec3 warm = mix(vec3(2.3, .36, .02), vec3(4.2, 1.45, .16), clamp(leib * .55 + kern * .8, 0., 1.)); warm = mix(warm, vec3(6.0, 3.5, 1.05), kern * kern * .85); warm *= .55 + .75 * leib; vec3 fuss = vec3(.12, .40, 1.8) * exp(-y * 16.) * smoothstep(1.1, .5, abs(vP.x) / .34);
      warm = mix(warm, vec3(1.6, .75, .20), innen * .35); // unten durchscheinend, dort brennt das Gas noch blau
      vec3 kalt = mix(vec3(.05, .28, 2.2), vec3(.7, 2.0, 5.0), kern) + vec3(3.2, 4.4, 5.5) * smoothstep(.42, .05, d) * smoothstep(.50, .1, hoch) + vec3(2.2, .55, .08) * leib * smoothstep(.62, 1., hoch + b * .5);
      vec3 c = mix(warm * leib + fuss, kalt * leib, uTurbo); float alpha = leib * mix(.62, .30, uTurbo) * smoothstep(.0, .06, y); c *= uStark * (1. + f * .5); gl_FragColor = vec4(c, alpha * min(1., uStark * 1.4));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),t=new bt(2,1,1,1);t.translate(0,.5,0);let n=new Ne(t,e);return n.frustumCulled=!1,n.renderOrder=26,{netz:n,U:i}}var Vt=(i=0,e=0,t=0)=>new X(i,e,t),Jr=An.clamp,Uf=Vt(0,1,0),Kx=[9,6.5,3.4],Jx=[6,2,.4],Nf=[.5,.48,.46],jx=`uniform sampler2D uDruck; varying vec2 vA; float sz(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float sn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(sz(i), sz(i + vec2(1., 0.)), f.x), mix(sz(i + vec2(0., 1.)), sz(i + 1.), f.x), f.y); }
  float falte(vec2 q) { float w = q.x * 6.2832, z = q.y; vec2 r = vec2(cos(w), sin(w)); float k = sn(vec2(z * 17., r.x * 1.3 + 4.)) * 2.2 + sn(vec2(z * 9. + 7., r.y * 1.5 + 9.)) * 2.6, a = sin(z * 74. + k * 3.1 + r.x * 1.9), b = sin(z * 43. - k * 2.3 - r.y * 2.4), s = smoothstep(.085, .13, z); return s * (pow(.5 + .5 * a, 2.2) * (.35 + .65 * sn(vec2(r.x * 2.1 + 3., z * 13.))) * .62 + pow(.5 + .5 * b, 1.6) * .5 * sn(vec2(r.y * 2. + 8., z * 8. + 2.))); }`,Qx={tief:[.85,1.05],x:[.6,.8],y:-.68,ex:[1,.85],ey:[-.49,-.6]},ey={tief:[.93,.93],x:[.62,.8],y:-.7,ex:[1,.12],ey:[-.6,-.55]};async function kf({szene:i,kamera:e}){let t=Qa(i),{netze:n,extras:r}=await Kr("../../feuerwerk/modelle/rampe-hand.glb"),s=Vt(...r.gelenk),o=Vt(...r.arm).normalize(),a=r.kopf,l={vKopf:"attribute vec4 aFrei; varying float vFrei;",vLage:"vFrei = aFrei.x;",fKopf:"varying float vFrei;",schatten:Ui},c=Rn(new $t({map:It("rampe-handschuh-farbe",!0),normalMap:It("rampe-handschuh-normal"),normalScale:new He(1.2,1.2),roughness:1}),{...l,schluessel:"leder",arbeit:"1.25"});c.roughnessMap=It("rampe-handschuh-orm");let d=document.createElement("canvas");d.width=512,d.height=128;{let _e=d.getContext("2d");_e.fillStyle="#000",_e.fillRect(0,0,512,128),_e.fillStyle="#fff",_e.font="104px 'Jakarta', Lilita, sans-serif",_e.textAlign="center",_e.textBaseline="middle",_e.fillText("TikOne.io",256,68,492)}let f=new zi(d);f.anisotropy=8;let u=Rn(new $t({color:"#27303f",roughness:.82,side:st}),{schluessel:"jacke",vKopf:l.vKopf+" varying vec2 vA;",vLage:l.vLage+" vA = vec2(uv.x, uv.y * 1.15);",fKopf:l.fKopf+jx,schatten:Ui,arbeit:"1.25",werte:{uDruck:{value:f}},farbig:`float fa = falte(vA), z = vA.y; diffuseColor.rgb *= .72 + .62 * fa + .14 * sn(vA * vec2(260., 900.)); float rand = smoothstep(.0012, .0, abs(abs(z - .185) - .037));
      if (abs(z - .185) < .037) diffuseColor.rgb = mix(vec3(.95, .26, .02), vec3(.62, .66, .70), smoothstep(.0195, .0185, abs(z - .185))) * (.62 + .55 * fa); diffuseColor.rgb *= 1. - .5 * rand;
      { vec2 d = vec2((z - .245) / .21, .5 + (fract(vA.x * 3. + .15) - .5) * 1.9); if (d.x > 0. && d.x < 1. && d.y > 0. && d.y < 1.) { float k = texture2D(uDruck, d).r; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.90, .86, .78) * (.7 + .4 * fa), k * .94); } }`,rauig:"if (abs(vA.y - .185) < .019) roughnessFactor = .30;",leuchtet:"if (abs(vA.y - .185) < .0185) totalEmissiveRadiance += diffuseColor.rgb * (vec3(.10) + uStreu * 1.5);",relief:"{ vec3 vp = -vViewPosition, sx = dFdx(vp), sy = dFdy(vp), r1 = cross(sy, normal), r2 = cross(normal, sx); float h = falte(vA) * .0050, det = dot(sx, r1); normal = normalize(abs(det) * normal - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2)); }"}),m={value:1},g={value:0},v=Rn(new $t({map:It("rampe-ware",!0),normalMap:It("rampe-ware-normal"),roughness:1,metalness:1,envMapIntensity:1.5}),{schluessel:"stab",vKopf:l.vKopf+" attribute vec4 aArt; uniform float uLang; varying float vKopf;",vLage:l.vLage+" vKopf = aArt.z; transformed.z -= aArt.w * uLang;",fKopf:l.fKopf+" varying float vKopf; uniform float uHeiss;",schatten:Ui,werte:{uLang:m,uHeiss:g},leuchtet:"totalEmissiveRadiance += vec3(3.4, .62, .06) * uHeiss * vKopf * smoothstep(.2, .9, vKopf);"});v.roughnessMap=v.metalnessMap=It("rampe-ware-werte");let p=new Ei,h=n.Hand,M=h.attributes.position.count,y=h.attributes.aArm,x=new Uint8Array(M*4),z=new Float32Array(M*4);for(let _e=0;_e<M;_e++)x[_e*4+1]=1,z[_e*4]=1-y.getX(_e),z[_e*4+1]=y.getX(_e);h.setAttribute("skinIndex",new nt(x,4)),h.setAttribute("skinWeight",new nt(z,4)),h.deleteAttribute("aArm");let R=new Dr,S=new Dr;S.position.copy(s),p.add(R,S);let P=new Aa(h,c);P.bind(new Ea([R,S],[new We,new We().makeTranslation(-s.x,-s.y,-s.z)]),new We);let _=new Ne(n.Aermel,u),b=new Ne(n.Stab,v);_.position.copy(s).negate(),S.add(_),p.add(P,b);for(let _e of[P,_,b])_e.frustumCulled=!1,_e.receiveShadow=!0;i.add(p);let T=Ff();i.add(T.netz);let I=new La("#ff9348",0,3.6,2);i.add(I),await to();let U=Vt(0,1,-2),Y=Vt(0,1,-2),V=Vt(),B=Vt(.45,1.15,-.45),ue={ja:!0},W=Vt(),Z=Vt(),j=Vt(),re=Vt(),F=Vt(),O=Vt(),k=Vt(),ne=Vt(),se=Vt(),A=new We,G=new rn,w=Vt(),te=1,q=0,oe=0,fe=0,D=0,Re=0,Se=0,Ee=0,be=.56,Xe=-.3;return{spitze:U,faust:p,licht:I,flammeNetz:T.netz,get knick(){return Se},fuehren(_e,L,{drueckt:E=!1,turbo:Q=0,wind:pe=0}={}){U.copy(_e),q+=(Q-q)*Math.min(1,L*6),oe+=((E?1:0)-oe)*Math.min(1,L*12),ue.ja&&Y.copy(U),e.updateMatrixWorld(),k.copy(U).project(e);let ge=e.aspect<1?ey:Qx,de=Math.tan(e.fov*Math.PI/360),N=Jr(k.x*.5+.5,0,1),ee=Me=>ge[Me][0]+(ge[Me][1]-ge[Me][0])*N,ie=ee("tief")+oe*.03,we=Jr((-.52-k.y)/.3,0,1)*Jr(k.x*2.2-.5,0,1);W.set((ee("x")+.32*we)*de*ie*e.aspect,ge.y*de*ie,-ie).applyMatrix4(e.matrixWorld),W.y+=Math.sin(fe*1.3)*.004,W.x+=Math.sin(fe*.9+1)*.003,B.lerp(W,ue.ja?1:1-Math.exp(-L*8)),ue.ja=!1,Z.copy(U).sub(B);let he=Z.length();Z.divideScalar(he),m.value=Math.max(0,he-a),he<a&&B.copy(U).addScaledVector(Z,-a),j.copy(Z).negate(),F.copy(Uf).addScaledVector(j,-j.y).normalize(),re.crossVectors(F,j),F.multiplyScalar(Math.cos(Xe)).addScaledVector(re,Math.sin(Xe)).normalize(),re.crossVectors(F,j),p.quaternion.setFromRotationMatrix(A.makeBasis(re,F,j)),p.position.copy(B),se.set(ee("ex")+.9*we,ee("ey"),-.5).applyMatrix4(e.matrixWorld),O.copy(s).applyQuaternion(p.quaternion).add(B),ne.copy(se).sub(O).normalize(),ne.applyQuaternion(G.copy(p.quaternion).invert());let H=Jr(ne.dot(o),-1,1),ye=Math.acos(H);ye>be&&(k.copy(ne).addScaledVector(o,-H).normalize(),ne.copy(o).multiplyScalar(Math.cos(be)).addScaledVector(k,Math.sin(be))),Se=Math.min(ye,be),S.quaternion.setFromUnitVectors(o,ne)},flamme(_e){te=Jr(_e,0,1)},tick(_e,L={}){_e=Math.min(_e,.05),fe+=_e,t.tick(_e,L,"fackel"),_e>0&&(O.copy(U).sub(Y).divideScalar(_e),O.length()>12&&O.setLength(12),V.lerp(O,Math.min(1,_e*14)),Y.copy(U));let E=te,Q=T.U,pe=(L.windX||0)*(.35+1.5*(L.wind||0)),ge=1+.16*oe+.45*q;D+=((E>.3?1:0)-D)*Math.min(1,_e*(E>.3?5:.8)),g.value=D*(.35+.65*q),w.set(pe*1.1-V.x*.26,1-Math.min(.55,Math.abs(pe)*.35),.1-V.z*.2).addScaledVector(Z,.28),w.lerp(O.copy(Z).addScaledVector(Uf,.55),q*.85),Q.uAchse.value.lerp(w.normalize(),Math.min(1,_e*18)).normalize(),Q.uFuss.value.copy(U).addScaledVector(Z,-.006),Q.uZeit.value=fe,Q.uStark.value=E,Q.uTurbo.value=q,Q.uFlackern.value=Jr(L.wind||0,0,1);let de=.215*ge*(.35+.65*E);Q.uLang.value=de,Q.uBreit.value=de*(.4-.06*q),T.netz.visible=E>.01;let N=.86+.1*Math.sin(fe*23)*Math.sin(fe*13.7)+.06*Math.sin(fe*41);for(Ee+=(E*N*(1+1.3*q)-Ee)*Math.min(1,_e*25),I.color.setRGB(1-.55*q,.5+.12*q,.2+.75*q),I.position.copy(U),I.position.y+=.13,I.position.x+=(e.position.x-U.x)*.06,I.position.z+=.17,I.intensity=.42*Ee,Yr.uFlammeOrt.value.set(U.x,U.y+de*.4,U.z,Ee),Yr.uFlammeFarbe.value.copy(I.color),t.punkt(U.x,U.y+de*.32,U.z,.04,.2*(1+.3*q),[.34*E*(1-q*.8),.14*E*(1-q*.2),(.03+q*.28)*E]),Re+=_e*(E>.05?7+14*q:16);Re>1;)Re--,E>.05?Math.random()<.55?t.funke(U.x,U.y+de*.5,U.z,t.zufall(-.12,.12)+pe*.4,t.zufall(.4,1),t.zufall(-.1,.1),t.zufall(.35,.8),.0013,Math.random()<.5?Jx:Kx,1.2,-.12,.02):t.wolke(U.x+pe*.05,U.y+de*1.02,U.z,pe*.3,t.zufall(.25,.4),0,t.zufall(.9,1.5),.02,t.zufall(.07,.12),.1,Nf,.22):t.wolke(U.x,U.y+.01,U.z,pe*.2,t.zufall(.12,.24),0,t.zufall(1.2,2),.01,t.zufall(.06,.1),.34*Math.max(.35,D),Nf,.2)}}}var Of=globalThis.Intl?.Segmenter?new Intl.Segmenter("de",{granularity:"grapheme"}):null,ty=i=>Of?Array.from(Of.segment(String(i??"")),e=>e.segment):[...String(i??"")];var jr=(i,e=22)=>{let t=ty(i);return t.length>e?t.slice(0,e-1).join("").trimEnd()+"…":String(i??"")};var Fc=i=>/^https?:/.test(i)?"/api/avatar?u="+encodeURIComponent(i):i;var Bf=3*1.4;var ny=["regen","wind","rauch","heuler","flamme","herz","turbo","tanz"];var Vf=.17,Hf=(i,e)=>i.schuesse?Math.max(e,Math.min(i.schuesse,3)):Math.max(1,e),n1=[...ny,"riese","kette","helfer","stopp"];var co=Math.random,on=(i,e)=>i+(e-i)*co(),xi=i=>i[Math.floor(co()*i.length)],Us=(...i)=>new X(...i),ki=An.clamp,lo=i=>Math.round(i).toLocaleString("de-DE"),wn=i=>jr(i)||"Der Chat",Uc=i=>`${lo(i)} ${i===1?"Feuerwerk":"Feuerwerke"}`,Nc=[["rot","gold"],["blau","silber"],["gruen","gelb"],["violett","rosa"],["gold","weiss"],["tuerkis","violett"],["orange","blau"],["rosa","silber"],["rot","weiss"],["gruen","violett"],["gelb","blau"],["tuerkis","gold"]].map(i=>i.map(e=>ve[e])),Gf={quer:[{x:0,y:46,z:-150,breit:78},{x:-82,y:38,z:-150,breit:58},{x:82,y:38,z:-150,breit:58}],hoch:[{x:0,y:74,z:-150,breit:62},{x:0,y:40,z:-150,breit:62}]};function Wf({kamera:i,himmel:e,see:t,rampe:n,pult:r,heuler:s,anzeige:o,ton:a,spiel:l}){let c=null,d=!1,f=0,u=0,m=!1,g=0,v=0,p=0,h=0,M=1,y=ve.gold,x=Us(),z=new Array(sn.length).fill(null),R=new Array(sn.length).fill(""),S=[],P=[],_=[0,0,0],b=new Map,T=F=>(x.copy(F).project(i),[x.x,x.y,x.z]),I=F=>ki(F/(m?40:90),-1,1);function U(F){if(!F)return null;let O=b.get(F);return O||(O=new Image,O.decoding="async",O.crossOrigin="anonymous",O.src=Fc(F),b.set(F,O),b.size>80&&b.delete(b.keys().next().value)),O}let Y=F=>F&&F.complete&&F.naturalWidth>0;function V(F,O,k=0,ne=1){let se=On.x(m),[A,G]=On.y(m),w=ki(F.x/1.7,-1,1)*se*(m?.45:.62),te=ne>1?(k/(ne-1)-.5)*se*.55:0,q=ki(w+te+on(-.24,.24)*se,-se,se),oe=ki(A+(G-A)*ki(.12+.5*(O-.4)+on(-.1,.3),0,1)-(ne>1?8*Math.abs(k/(ne-1)-.5):0),A,G);return _[0]>.6&&(m?oe=Math.abs(oe-74)<24?on(34,46):oe:Math.abs(q)<52&&(q=(q||on(-1,1))<0?on(-se,-60):on(60,se))),{x:q,y:oe,z:on(...On.z)}}function B(F,O,k){e.starten({von:{x:F.x,y:F.y,z:F.z},nach:O,...k})}function ue(F,O,k){let[ne,se]=z[F]||xi(Nc),A=Us(),G=/^(batterie|roemer)/.test(k.id),w=k.id.startsWith("rakete")?.15:0;n.muendung(F,A);let te=sn[F],q=c.herz>0;if(k.wo==="boden")n.start(F),e.boden({art:k.id,ort:{x:A.x,y:A.y,z:A.z},dauer:k.brennt,farbe:ne}),k.id==="sonne"?a.sonne(te.x/2,k.brennt):a.vulkan(te.x/2,k.brennt),(q||O.menge>1||O.name)&&S.push({t:.5,von:A,nach:V(te,.7),form:q?"herz":"kugel",farbe:ne,farbe2:se,gross:.7});else{let oe=Hf(k,O.menge),fe=R[F]||xi(k.formen);for(let D=0;D<oe;D++){let Re=on(...k.gross),Se=k.id==="roemer"?{...V(te,.3,D,oe),y:on(20,32),z:on(-100,-70)}:V(te,Re,D,oe);D||n.start(F,{nach:Se}),S.push({t:w+D*(k.schuesse?Vf:.28),von:A,rohr:G&&D?D:0,nach:Se,form:q?"herz":oe>3&&D%3===2&&!R[F]?xi(k.formen):fe,farbe:D%2?se:ne,farbe2:D%2?ne:se,gross:Re,heult:k.id==="rakete_klein"&&co()<.35,platz:F})}}O.name&&P.push({name:O.name,bild:O.bild,follow:O.follow,t:1.1,x:te.x}),g=Math.min(1,g+.06+.03*O.menge)}function W(F){let O=m?Gf.hoch:Gf.quer;for(let q=0;q<_.length;q++)_[q]=Math.max(0,_[q]-F);for(let q of P)q.t-=F;let k=P[0];if(!k||k.t>0||c.feier||c.ende&&c.ende<5.5)return;let ne=P.length>2&&!k.gross,se=O.findIndex((q,oe)=>!_[oe]&&(ne||oe===0||!m&&_[0]>0));if(se<0)return;P.shift();let A=O[se],G=Y(b.get(k.bild))&&!ne&&se===0?b.get(k.bild):null,w=ne?3:4.2,te=k.gross?ve.weiss:k.follow?ve.gold:xi([ve.silber,ve.tuerkis,ve.rosa,ve.gelb]);_[se]=w+.7,G?(e.bild({quelle:G,x:A.x,y:A.y+11,z:A.z,breit:m?36:30,dauer:w+.4,rund:!0}),e.schrift({text:jr(k.name,18),x:A.x,y:A.y-(m?15:12),z:A.z,breit:Math.min(A.breit,60),farbe:te,dauer:w}),m&&(_[1]=Math.max(_[1],1.5))):e.schrift({text:jr(k.name,18),x:A.x,y:A.y,z:A.z,breit:A.breit,farbe:te,dauer:w})}function Z(F,O){if(d)if(F==="runde")o.feier(!1),f=0,u=0,S.length=0,n.leeren(),z.fill(null),re(),l.beiRunde(O.nummer),O.nummer>1&&(o.mitteilen(`Runde ${O.nummer}: Die Rampe ist wieder voll`),a.neu());else if(F==="stellen"){let k=O.stueck,ne=Wu(k.art),se=n.stellen(O.platz,ne,{menge:k.menge,name:k.name});z[O.platz]=se?.farbe?[se.farbe,se.farbe2||ve.gold]:xi(Nc),R[O.platz]=se?.form||"",k.bild&&U(k.bild),a.bestellt(sn[O.platz].x/2)}else if(F==="name"||F==="menge"){let k=O.stueck;n.aendern(O.platz,{menge:k.menge,name:k.name}),k.bild&&U(k.bild)}else if(F==="einfahren"||F==="frei")n.stellen(O.platz,null),z[O.platz]=null;else if(F==="zuenden"){let k=O.stueck,ne=sn[O.platz];n.zuenden(O.platz,O.dauer),a.lunte(ne.x/2),O.vonSelbst||(n.oben(O.platz,x),o.punkt(T(Us(x.x,x.y+.1,x.z)),"−"+lo(k.menge)),O.serie%25===0&&O.serie&&(o.mitteilen(`${O.serie} am Stück, ${O.serie<=50?"deine Flamme wird schneller":"das Publikum tobt"}`,2.4),g=1)),j(k.menge)}else F==="start"?ue(O.platz,O.stueck,O.ware):F==="dazu"?(o.stoss(),O.menge&&o.blase(O.menge,O.name,O.art==="follow"?Fc(O.bild):O.bild,!1),O.art==="follow"?(a.follow(),o.mitteilen(`${wn(O.name)} ist neu dabei, der Name steht gleich am Himmel`)):a.dazu(O.menge)):F==="weg"?(o.stoss(),o.blase(O.menge,O.name,O.bild,!0),a.weg(O.menge)):F==="riese"?(o.blase(O.menge,O.name,O.bild,!1),o.mitteilen(`${wn(O.name)} bringt die Riesenbombe, sie zählt ${lo(O.menge)}`,4),o.stoss()):F==="rieseKommt"?(y=n.riese.kommt(jr(O.riese.name,18),O.riese.menge)?.farbe||xi([ve.gold,ve.rot,ve.violett,ve.blau]),O.riese.bild&&U(O.riese.bild),a.riese(),l.ruck(.25)):F==="rieseZuenden"?(n.riese.zuenden(O.dauer),a.lunte(0),a.lunte(.1),j(O.riese.menge),n.riese.lunte(x),o.punkt(T(x),"−"+lo(O.riese.menge))):F==="rieseStart"?(n.riese.start(),a.rieseSteigt(),l.ruck(.8),e.riese({von:n.riese.muendung(Us()),nach:{x:0,y:m?84:60,z:-165},farbe:y,marke:"riese"}),O.riese.name&&P.unshift({name:O.riese.name,bild:O.riese.bild,follow:!1,t:5.4,x:0,gross:!0})):F==="rieseMenge"?n.riese.menge(O.riese.menge):F==="rieseWeg"?n.riese.weg():F==="kette"?(a.kette(),o.mitteilen(O.menge?`${wn(O.name)} startet eine Kettenreaktion, ${Uc(O.menge)} gehen von selbst los`:"Das letzte Feuerwerk zündest du selbst",3.6),O.menge&&o.blase(O.menge,O.name,O.bild,!0)):F==="regen"?o.mitteilen(`${wn(O.name)} schickt Regen, nasse Lunten brennen schlechter`):F==="wind"?o.mitteilen(`${wn(O.name)} schickt eine Sturmböe`):F==="rauch"?(a.rauch(),o.mitteilen(`${wn(O.name)} hüllt die Rampe in Rauch`)):F==="heuler"?(s.los(ki(3+Math.round(O.sekunden/3),3,12),c.heuler),a.heuler(O.sekunden),o.mitteilen(`${wn(O.name)} lässt die Heuler los`)):F==="flamme"?(a.flammeAus(),o.mitteilen(`${wn(O.name)} pustet deine Flamme aus`)):F==="herz"?(a.herz(),o.mitteilen(`${wn(O.name)} verteilt Herzen, alles geht als Herz auf`)):F==="turbo"?(a.turbo(),o.mitteilen(`${wn(O.name)} gibt dir den Turbo Brenner`)):F==="tanz"?o.mitteilen(`${wn(O.name)} startet das Musik Feuerwerk`):F==="klick"?(a.klick(),o.klick(),l.funke()):F==="vorbei"?O.art==="flamme"&&(a.flammeAn(),o.mitteilen("Die Flamme brennt wieder",1.8)):F==="stopp"?(s.los(0,0),o.mitteilen("Alle Störungen sind beendet",2.2)):F==="helfer"?(a.helfer(),r.kommt(O.dauer),o.mitteilen(`${wn(O.name)} schaltet das Zündpult ein, es zündet ${Uc(O.menge)}`,4)):F==="geholfen"?(h+=O.menge,o.stoss()):F==="wahl"?a.wahl():F==="spaeter"?o.mitteilen(`Das Geschenk von ${wn(O.name)} gilt gleich in der ${c.feier?"neuen":"nächsten"} Runde`,2.6):F==="gestoppt"?(o.countdown(0),f=0,o.mitteilen("Neue Feuerwerke, der Countdown ist gestoppt"),a.gestoppt()):F==="null"?a.null_():F==="geschafft"&&(u=.001,a.feier(),e.finale(4.5),o.feier(!0,"Was für ein Himmel!",`${Uc(c.gezuendet)} hast du schon gezündet, Runde ${c.nummer+1} beginnt gleich`),g=1,l.beiFeier())}function j(F){o.stoss();let O=c.uebrig+F,k=[500,250,100,50,10].find(ne=>O>ne&&c.uebrig<=ne&&c.uebrig>0);k&&c.start>k&&(o.mitteilen(`Nur noch ${k} Feuerwerke`,2.6),g=1)}let re=()=>{t.stelle(t.namen[(c.nummer-1)%t.namen.length])};return e.beiEreignis=(F,O)=>{let k=Math.hypot(O.x||0,O.y||0,O.z||-150),ne=I(O.x||0),se=O.gross||.7;F==="steigt"?a.steigt(ne*.6,se,!!O.heult,!!O.leise):F==="knall"?(a.knall(se,ne,k,!!O.leise),se>1.2&&l.ruck(.1*se),co()<.12*se&&(g=Math.min(1,g+.3))):F==="knister"?a.knister(ne,k,O.form==="weide"?"weide":""):F==="schrift"?a.knister(ne*.5,k):F==="riese"&&(a.rieseKnall(),l.ruck(1),g=1)},{ereignis:Z,bildOrt:T,namen:P,offen:S,get feierT(){return u},get jubel(){return g},verbinden(F){c=F,d=!0,re()},format(F){m=F},stimmung:re,leeren(){S.length=0,P.length=0,h=0,a.ruhe?.(),e.leeren(),s.los(0,0)},tick(F,O){for(let ne=S.length-1;ne>=0;ne--){let se=S[ne];(se.t-=F)>0||(S.splice(ne,1),se.rohr&&(n.schuss(se.platz,se.rohr),se.von=Us(),n.muendung(se.platz,se.von,se.rohr)),B(se.von,se.nach,{form:se.form,farbe:se.farbe,farbe2:se.farbe2,gross:se.gross,heult:se.heult,steigt:se.steigt}),a.abschuss(ki(se.von.x/2,-1,1),se.gross))}if(W(F),g=Math.max(0,g-F*.28),t.jubel(u?1:g),a.jubel(u?1:g),!c.helfer.length&&h<=0&&r.geht(),h>0&&(p-=F)<=0){p=on(.1,.2);let ne=Math.max(1,Math.ceil(h/9));h-=ne,M=-M;let se=M>0?1:0,A=r.schuss[se];r.feuer?.(se),B(A,{x:ki(A.x*2.2+on(-20,20),-On.x(m),On.x(m)),y:on(...On.y(m)),z:on(...On.z)},{form:c.herz>0?"herz":xi(["kugel","pfingstrose","ring","chrysantheme","knister"]),farbe:xi(xi(Nc)),farbe2:ve.gold,gross:on(.6,1)}),a.abschuss(M*.7,.5)}if(c.tanz>0&&!c.feier){let ne=Math.floor(O.schlag);if(ne!==v){v=ne;let se=ne%8,A=se<4?se/3-.5:.5-(se-4)/3,G=On.x(m);B({x:A*G*1.5,y:-2,z:-120},{x:A*G*1.7,y:se%4===3?56:32+8*(se%2),z:-170},{form:c.herz>0?"herz":se%4===3?"saturn":"ring",farbe:Object.values(ve)[ne%9],farbe2:ve.silber,gross:se%4===3?.95:.55,steigt:60/124*2,leise:!0})}}a.tanz(c.tanz>0),u>0&&(u+=F);let k=c.countdown;k!==f&&(f=k,k?(o.countdown(k),a.sekunde(k),k<=3&&e.starten({von:{x:(k-2)*14,y:-2,z:-90},nach:{x:(k-2)*(m?16:34),y:m?62:48,z:-140},form:"pfingstrose",farbe:ve.rot,farbe2:ve.gold,gross:.9,steigt:1})):c.feier||o.countdown(0))},wirkungen:()=>[["flamme","Flamme aus"],["turbo","Turbo Brenner"],["regen","Regen"],["wind","Sturmböe"],["rauch","Rauchwand"],["heuler","Heuler"],["herz","Herzen"],["tanz","Musik Feuerwerk"]].filter(([F])=>c[F]>0).map(([F,O])=>[O,Math.ceil(c[F])]).concat([c.helfer.length>0&&["Zündpult",Math.ceil(Math.max(...c.helfer.map(F=>F.dauer)))],c.kette>0&&["Kettenreaktion",c.kette],(c.riese||c.riesen.length>0)&&["Riesenbombe",c.grosse]].filter(Boolean)),FINALE:Bf}}var ho=(...i)=>new X(...i),Qr=An.clamp,iy=matchMedia("(prefers-reduced-motion: reduce)"),gt=()=>{};async function y1(i,e,t,n){let r=new Sa({canvas:i,context:e,antialias:!1});r.toneMapping=lc,r.info.autoReset=!1;let s=new $n,o=new kt(66,1,.05,1600),a={value:0},l={szene:s,kamera:o,renderer:r,zeit:a};n("Lade Modelle"),await document.fonts.load("800 32px Jakarta").catch(gt);let[c,d,f,u]=await Promise.all([Hu(l),vf(l),Df(l),kf(l)]),m=Ru(r,s,o),g=!1,v=null,p=0,h=0,M=0,y=0,x=0,z=!1,R={regen:0,wind:0,windX:0,rauch:0,tanz:0,schlag:0,turbo:0,hochkant:!1,feier:0},S={x:0,y:0,hoch:0},P=new He(-.12,-.38),_=ho(0,.8,-2.2),b=ho(),T=ho(),I=P.clone(),U=sn.map(({nr:q})=>({platz:q,ort:ho(),x:0,y:0})),Y={feier:gt,mitteilen:gt,blase:gt,stoss:gt,punkt:gt,countdown:gt},V=q=>{z&&t.spielen(q)},W=Wf({kamera:o,himmel:d,see:c,rampe:f,pult:{geht:gt},heuler:{los:gt},anzeige:Y,ton:{lunte:()=>V("fump1"),steigt:()=>V("steigt1"),knall:q=>V(q>.96?"gross2":"mittel1"),sonne:()=>V("steigt1"),vulkan:()=>V("fump1"),bestellt:gt,abschuss:gt,knister:gt,jubel:gt,tanz:gt,herz:gt,kette:gt,dazu:gt,follow:gt,gestoppt:gt,null_:gt,feier:gt,sekunde:gt,neu:gt},spiel:{ruck:q=>{p=Math.min(.35,p+q)},beiRunde:gt,beiFeier:gt}});function Z(){let q=Math.min(devicePixelRatio,1.5,Math.sqrt(125e4/(h*M)))*[1,.84,.69,.55][y];r.setPixelRatio(q),r.setSize(h,M,!1);let oe=Math.min(2,y);c.guete(oe),d.guete(oe),f.guete?.(oe),m.sparsam(y>0)}function j(){return h=Math.max(1,i.clientWidth),M=Math.max(1,i.clientHeight),o.aspect=h/M,g=o.aspect<1.38,R.hochkant=g,o.fov=g?80:Math.max(66,2*Math.atan(.92/o.aspect)*180/Math.PI),o.updateProjectionMatrix(),W.format(g),f.plaetze(g),Z(),Oa(g)}function re(q){let oe=a.value,fe=1-Math.exp(-q*3),D=!!v.feier;S.x+=((D?0:P.x*(g?.075:.025))-S.x)*fe,S.y+=((D?0:Qr(P.y+.3,-.5,.5)*.035)-S.y)*fe,S.hoch+=((D?g?.1:.14:0)-S.hoch)*(1-Math.exp(-q*1.2)),p=Math.max(0,p-q*2.6);let Re=p*p*.02;o.position.set(wt.x,wt.y,wt.z);let Se=Cu(g?.8:1.78).neigung;iy.matches?o.rotation.set(Se,0,0):(o.position.x+=Math.sin(oe*.62)*.006+(Math.random()-.5)*Re,o.position.y+=Math.sin(oe*.83)*.008+(Math.random()-.5)*Re,o.rotation.set(Se+S.y+S.hoch+Math.sin(oe*.71)*.0016,-S.x,Math.sin(oe*.53)*.0035)),o.updateMatrixWorld()}function F(){let q=[];for(let oe of v.stuecke){if(oe?.zustand!=="steht")continue;let fe=U[oe.platz];f.lunte(oe.platz,fe.ort),T.copy(fe.ort).project(o),fe.x=.5+.5*T.x,fe.y=.5-.5*T.y,fe.meter=-T.copy(fe.ort).applyMatrix4(o.matrixWorldInverse).z*Math.tan(o.fov*Math.PI/360),q.push(fe)}return q}function O(q){let oe=i.getBoundingClientRect(),fe=(q.clientX-oe.left)/oe.width,D=(q.clientY-oe.top)/oe.height;P.set(Qr(fe*2-1,-.98,.98),Qr(1-D*2,-.98,.6));let Re=q.type==="pointermove"&&q.buttons&1,Se=-1,Ee=Re?M*(g?.045:.066):Math.max(q.pointerType==="touch"?29:19,M*.086);for(let be of F()){let Xe=(D-be.y)*M,_e=Math.hypot((fe-be.x)*h,Xe>0&&!Re?Xe*.75:Xe);_e<Ee&&(Ee=_e,Se=be.platz)}return q.type==="pointerdown"&&I.copy(P),Se}function k(q,oe){let fe=F(),D=Math.hypot((P.x-I.x)*o.aspect,P.y-I.y),Re=Qr(Math.ceil(D/.06),1,12),Se=[];for(let Ee=1;Ee<=Re;Ee++){let be=I.x+(P.x-I.x)*Ee/Re,Xe=I.y+(P.y-I.y)*Ee/Re;Se.length=0;for(let _e of fe){let L=Math.hypot((2*_e.x-1-be)*o.aspect,1-2*_e.y-Xe)*_e.meter,E=Qr(1.55-L/.17,0,1);E>0&&Se.push([_e.platz,_e.platz===oe&&L<.19?1:E])}Se.length&&v.flammeAn(Se,q/Re)}I.copy(P)}let ne=(fn[2].y-fn[0].y)/(fn[2].r-fn[0].r);function se(q,oe,fe){let D=v.stuecke[oe];T.set(P.x,P.y,.5).unproject(o).sub(o.position).normalize();let Re=Math.max(.15,-T.z),Se=T.y-Re*ne,Ee=Se<-.02?(fn[0].y+.36-fn[0].r*ne-o.position.y)/Se:9;b.copy(o.position).addScaledVector(T,Qr(Ee,1.5/Re,3.05/Re)),D?.zustand==="steht"&&b.lerp(f.lunte(oe,T),fe?1:.45),fe||(b.y+=.07),_.lerp(b,1-Math.exp(-q*26));for(let be of v.stuecke)be?.zustand==="steht"&&f.hitze(be.platz,be.hitze);u.fuehren(_,q,{drueckt:fe}),u.flamme(1)}function A(q,oe,fe){a.value+=q,R.schlag+=q*124/60,R.regen+=((v.aktiv("regen")?1:0)-R.regen)*(1-Math.exp(-q*1.6)),R.windX=.12*Math.sin(a.value*.13)+.08*Math.sin(a.value*.37+1),R.feier+=((v.feier?1:0)-R.feier)*(1-Math.exp(-q*2)),re(q),se(q,oe,fe),Iu(q),W.tick(q,R),f.tick(q,R),u.tick(q,R),d.tick(q,R),c.tick(q,R)}function G(){r.info.reset(),c.spiegeln(),m.zeichnen(a.value)}function w(q){z=!1,v=q,W.leeren(),Pu(),W.verbinden(v),W.ereignis("runde",{nummer:1}),Object.assign(R,{regen:0,feier:0}),Object.assign(S,{x:0,y:0,hoch:0}),P.set(-.12,-.38),_.set(0,.8,-2.2),v.plaetze(j());for(let[oe,fe,D,Re,Se]of[[-1,45,"weide","gold",.46],[1,40,"chrysantheme","blau",.58],[.25,61,"herz","rosa",.77]]){let Ee=oe*(g?41:72);d.starten({von:{x:Ee*.6,y:-1,z:-95},nach:{x:Ee,y:g?fe*1.24:fe,z:-157},form:D,farbe:ve[Re],farbe2:ve.gold,gross:1.17,steigt:Se,leise:!0})}for(let oe=0;oe<34;oe++)v.tick(.04),A(.04,-1,!1);z=!0}function te(q){y>=3||q>.5||(x=Math.max(0,x+(q>.034?q:-q*.55)),x>1.3&&(y++,x=0,Z()))}return n("Bereite 3D vor"),j(),o.position.set(wt.x,wt.y,wt.z),o.updateMatrixWorld(),await m.vorbereiten(),{start:w,groesse:j,treffen:O,streichen:k,schritt:A,zeichnen:G,anpassen:te,ereignis:W.ereignis,get lunten(){return F().map(({platz:q,x:oe,y:fe})=>({platz:q,x:oe,y:fe}))},get spitze(){let q=T.copy(u.spitze).project(o);return{x:.5+q.x*.5,y:.5-q.y*.5}}}}export{y1 as baueSzene};
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
