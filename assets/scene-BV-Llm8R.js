import{Cu as e,Gu as t,Ka as n,Ku as r,Wu as i,_i as a,_u as o,co as s,eu as c,fi as l,gi as u,hi as d,lo as f,oo as p,pi as m,ro as h,vi as g,wu as _}from"./App-CPZGNCJG.js";import{St as v}from"./exits-BZx3f7Jf.js";import{a as y,n as b,r as x,t as S}from"./fieldLights-C6XL19fE.js";var C=(e,t,n,r)=>({left:{e,az:t},right:{e:n,az:r}}),w=Math.PI/180,T={identify:{poses:[C(172*w,10*w,172*w,10*w)],period:1},guide:{poses:[C(15*w,10*w,170*w,15*w)],period:1},straight:{poses:[C(95*w,70*w,95*w,70*w),C(150*w,60*w,150*w,60*w)],period:1.1},left:{poses:[C(95*w,70*w,90*w,0),C(150*w,60*w,90*w,0)],period:1.1},right:{poses:[C(90*w,0,95*w,70*w),C(90*w,0,150*w,60*w)],period:1.1},slow:{poses:[C(25*w,40*w,25*w,40*w),C(50*w,45*w,50*w,45*w)],period:.9},stop:{poses:[C(90*w,0,90*w,0),C(192*w,0,192*w,0)],period:1,progress:!0},stopNow:{poses:[C(192*w,0,192*w,0)],period:1},brakes:{poses:[C(8*w,0,120*w,35*w)],period:1},chocks:{poses:[C(168*w,0,168*w,0),C(186*w,0,186*w,0)],period:.7},cut:{poses:[C(8*w,0,100*w,150*w),C(8*w,0,100*w,20*w)],period:1},clear:{poses:[C(20*w,15*w,155*w,20*w)],period:1},hold:{poses:[C(45*w,0,45*w,0)],period:1},pin:{poses:[C(8*w,0,160*w,35*w)],period:1},salute:{poses:[C(8*w,0,140*w,115*w)],period:1},rest:{poses:[C(6*w,0,6*w,0)],period:1}},E=(e,t,n)=>e+(t-e)*n,D=(e,t,n)=>({left:{e:E(e.left.e,t.left.e,n),az:E(e.left.az,t.left.az,n)},right:{e:E(e.right.e,t.right.e,n),az:E(e.right.az,t.right.az,n)}});function O(e,t,n=0,r=0){let i=T[e];if(i.progress){let e=Math.min(1,Math.max(0,r));return D(i.poses[0],i.poses[i.poses.length-1],e*e*(3-2*e))}if(i.poses.length===1)return i.poses[0];let a=((t/i.period+n)%1+1)%1,o=.5-.5*Math.cos(a*Math.PI*2);return D(i.poses[0],i.poses[1],o)}function k(e,t){let n=Math.sin(e.e);return{x:n*Math.sin(e.az),y:-Math.cos(e.e),z:t*n*Math.cos(e.az)}}var A={y:1.46,z:.23},j=.62,M=.5;function N(e){if(e.toGo<=.05)return{name:`stop`,k:1};if(e.toGo<6)return{name:`stop`,k:1-e.toGo/6};if(e.toGo>70)return{name:`identify`,k:0};let t=Math.min(12,e.toGo*.5),n=e.off+Math.sin(e.hdgOff*w)*t;return n>.6?{name:`left`,k:0}:n<-.6?{name:`right`,k:0}:e.toGo<25&&e.speed>2.6?{name:`slow`,k:0}:{name:`straight`,k:0}}function P(e){return e<4?`stop`:e<9?`brakes`:e<16?`hold`:e<22?`chocks`:e<28?`cut`:e<34?`clear`:null}var F=1e3,I=1001,ee=1002,L=1003,te=1004,R=1005,ne=1006,re=1007,ie=1008,ae=1009,oe=1010,z=1011,se=1012,ce=1013,le=1014,ue=1015,de=1016,fe=1017,pe=1018,me=1020,he=35902,ge=35899,_e=1021,ve=1022,ye=1023,be=1026,xe=1027,Se=1028,Ce=1029,we=1030,Te=1031,Ee=1033,De=33776,Oe=33777,ke=33778,B=33779,Ae=35840,je=35841,Me=35842,V=35843,Ne=36196,H=37492,Pe=37496,Fe=37488,Ie=37489,Le=37490,Re=37491,ze=37808,Be=37809,Ve=37810,He=37811,Ue=37812,We=37813,Ge=37814,Ke=37815,qe=37816,Je=37817,Ye=37818,Xe=37819,Ze=37820,Qe=37821,$e=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,st=2301,ct=2302,lt=2303,ut=2400,dt=2401,ft=2402,pt=3200,mt=`srgb`,ht=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=35048,xt=2e3;function St(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ct(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function wt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Tt(){let e=wt(`canvas`);return e.style.display=`block`,e}var Et={};function Dt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ot(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=Ot(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=Ot(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function kt(...e){let t=e.join(` `);t in Et||(Et[t]=!0,U(...e))}function At(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var jt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Mt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Nt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Pt=Math.PI/180,Ft=180/Math.PI;function It(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Nt[e&255]+Nt[e>>8&255]+Nt[e>>16&255]+Nt[e>>24&255]+`-`+Nt[t&255]+Nt[t>>8&255]+`-`+Nt[t>>16&15|64]+Nt[t>>24&255]+`-`+Nt[n&63|128]+Nt[n>>8&255]+`-`+Nt[n>>16&255]+Nt[n>>24&255]+Nt[r&255]+Nt[r>>8&255]+Nt[r>>16&255]+Nt[r>>24&255]).toLowerCase()}function Lt(e,t,n){return Math.max(t,Math.min(n,e))}function Rt(e,t){return(e%t+t)%t}function zt(e,t,n){return(1-n)*e+n*t}function Bt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Vt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ht(e,t){if(t.constructor===Float32Array)return e;let n=Vt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ut(e,t){if(t.constructor===Float32Array)return e;let n=Vt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gt.copy(this).projectOnVector(e),this.sub(Gt)}reflect(e){return this.sub(Gt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gt=new K,Kt=new Wt,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return kt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(qt.makeScale(e,t)),this}rotate(e){return kt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(qt.makeRotation(-e)),this}translate(e,t){return kt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(qt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qt=new q,Jt=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yt=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xt(){let e={enabled:!0,workingColorSpace:ht,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Qt(e.r),e.g=Qt(e.g),e.b=Qt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=$t(e.r),e.g=$t(e.g),e.b=$t(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ht]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:Jt,fromXYZ:Yt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:Jt,fromXYZ:Yt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}var Zt=Xt();function Qt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function $t(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var en,tn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{en===void 0&&(en=wt(`canvas`)),en.width=e.width,en.height=e.height;let t=en.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=en}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Qt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Qt(t[e]/255)*255):t[e]=Qt(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},nn=0,rn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nn++}),this.uuid=It(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(an(r[t].image)):e.push(an(r[t]))}else e=an(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function an(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?tn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var on=0,sn=new K,cn=class e extends Mt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=I,i=I,a=ne,o=ie,s=ye,c=ae,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:on++}),this.uuid=It(),this.name=``,this.source=new rn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sn).x}get height(){return this.source.getSize(sn).y}get depth(){return this.source.getSize(sn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case F:e.x-=Math.floor(e.x);break;case I:e.x=e.x<0?0:1;break;case ee:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case F:e.y-=Math.floor(e.y);break;case I:e.y=e.y<0?0:1;break;case ee:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null,cn.DEFAULT_MAPPING=300,cn.DEFAULT_ANISOTROPY=1;var ln=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},un=class extends Mt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ne,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ln(0,0,e,t),this.scissorTest=!1,this.viewport=new ln(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new cn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ne,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new rn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},dn=class extends un{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fn=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=L,this.minFilter=L,this.wrapR=I,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pn=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=L,this.minFilter=L,this.wrapR=I,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},mn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hn.setFromMatrixColumn(e,0).length(),i=1/hn.setFromMatrixColumn(e,1).length(),a=1/hn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_n,e,vn)}lookAt(e,t,n){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),yn.crossVectors(n,xn),yn.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),yn.crossVectors(n,xn)),yn.normalize(),bn.crossVectors(xn,yn),r[0]=yn.x,r[4]=bn.x,r[8]=xn.x,r[1]=yn.y,r[5]=bn.y,r[9]=xn.y,r[2]=yn.z,r[6]=bn.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hn.set(r[0],r[1],r[2]).length(),o=hn.set(r[4],r[5],r[6]).length(),s=hn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gn.copy(this);let c=1/a,l=1/o,u=1/s;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=l,gn.elements[5]*=l,gn.elements[6]*=l,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hn=new K,gn=new mn,_n=new K(0,0,0),vn=new K(1,1,1),yn=new K,bn=new K,xn=new K,Sn=new mn,Cn=new Wt,wn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Lt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Lt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cn.setFromEuler(this),this.setFromQuaternion(Cn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER=`XYZ`;var Tn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},En=0,Dn=new K,On=new Wt,kn=new mn,An=new K,jn=new K,Mn=new K,Nn=new Wt,Pn=new K(1,0,0),Fn=new K(0,1,0),In=new K(0,0,1),Ln={type:`added`},Rn={type:`removed`},zn={type:`childadded`,child:null},Bn={type:`childremoved`,child:null},Vn=class e extends Mt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=It(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new wn,r=new Wt,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mn},normalMatrix:{value:new q}}),this.matrix=new mn,this.matrixWorld=new mn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return On.setFromAxisAngle(e,t),this.quaternion.multiply(On),this}rotateOnWorldAxis(e,t){return On.setFromAxisAngle(e,t),this.quaternion.premultiply(On),this}rotateX(e){return this.rotateOnAxis(Pn,e)}rotateY(e){return this.rotateOnAxis(Fn,e)}rotateZ(e){return this.rotateOnAxis(In,e)}translateOnAxis(e,t){return Dn.copy(e).applyQuaternion(this.quaternion),this.position.add(Dn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pn,e)}translateY(e){return this.translateOnAxis(Fn,e)}translateZ(e){return this.translateOnAxis(In,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?An.copy(e):An.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),jn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(jn,An,this.up):kn.lookAt(An,jn,this.up),this.quaternion.setFromRotationMatrix(kn),r&&(kn.extractRotation(r.matrixWorld),On.setFromRotationMatrix(kn),this.quaternion.premultiply(On.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ln),zn.child=e,this.dispatchEvent(zn),zn.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rn),Bn.child=e,this.dispatchEvent(Bn),Bn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ln),zn.child=e,this.dispatchEvent(zn),zn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,e,Mn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,Nn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Vn.DEFAULT_UP=new K(0,1,0),Vn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=class extends Vn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Un={type:`move`},Wn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Un)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Kn={h:0,s:0,l:0},qn={h:0,s:0,l:0};function Jn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Zt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Zt.workingColorSpace){if(e=Rt(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Jn(i,r,e+1/3),this.g=Jn(i,r,e),this.b=Jn(i,r,e-1/3)}return Zt.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=Gn[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qt(e.r),this.g=Qt(e.g),this.b=Qt(e.b),this}copyLinearToSRGB(e){return this.r=$t(e.r),this.g=$t(e.g),this.b=$t(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return Zt.workingToColorSpace(Yn.copy(this),e),Math.round(Lt(Yn.r*255,0,255))*65536+Math.round(Lt(Yn.g*255,0,255))*256+Math.round(Lt(Yn.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Zt.workingColorSpace){Zt.workingToColorSpace(Yn.copy(this),t);let n=Yn.r,r=Yn.g,i=Yn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Zt.workingColorSpace){return Zt.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=mt){Zt.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,n=Yn.g,r=Yn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(qn);let n=zt(Kn.h,qn.h,t),r=zt(Kn.s,qn.s,t),i=zt(Kn.l,qn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new J;J.NAMES=Gn;var Xn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new J(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Zn=class extends Vn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new K,$n=new K,er=new K,tr=new K,nr=new K,rr=new K,ir=new K,ar=new K,or=new K,sr=new K,cr=new ln,lr=new ln,ur=new ln,dr=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Qn.subVectors(e,t),r.cross(Qn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Qn.subVectors(r,t),$n.subVectors(n,t),er.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot($n),s=Qn.dot(er),c=$n.dot($n),l=$n.dot(er),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,tr)!==null&&tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,tr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,tr.x),s.addScaledVector(a,tr.y),s.addScaledVector(o,tr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return cr.setScalar(0),lr.setScalar(0),ur.setScalar(0),cr.fromBufferAttribute(e,t),lr.fromBufferAttribute(e,n),ur.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(cr,i.x),a.addScaledVector(lr,i.y),a.addScaledVector(ur,i.z),a}static isFrontFacing(e,t,n,r){return Qn.subVectors(n,t),$n.subVectors(e,t),Qn.cross($n).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Qn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;nr.subVectors(r,n),rr.subVectors(i,n),ar.subVectors(e,n);let s=nr.dot(ar),c=rr.dot(ar);if(s<=0&&c<=0)return t.copy(n);or.subVectors(e,r);let l=nr.dot(or),u=rr.dot(or);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(nr,a);sr.subVectors(e,i);let f=nr.dot(sr),p=rr.dot(sr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(rr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ir.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ir,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(nr,a).addScaledVector(rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fr=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,mr):mr.fromBufferAttribute(r,t),mr.applyMatrix4(e.matrixWorld),this.expandByPoint(mr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mr),mr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),Cr.subVectors(this.max,Sr),gr.subVectors(e.a,Sr),_r.subVectors(e.b,Sr),vr.subVectors(e.c,Sr),yr.subVectors(_r,gr),br.subVectors(vr,_r),xr.subVectors(gr,vr);let t=[0,-yr.z,yr.y,0,-br.z,br.y,0,-xr.z,xr.y,yr.z,0,-yr.x,br.z,0,-br.x,xr.z,0,-xr.x,-yr.y,yr.x,0,-br.y,br.x,0,-xr.y,xr.x,0];return!Er(t,gr,_r,vr,Cr)||(t=[1,0,0,0,1,0,0,0,1],!Er(t,gr,_r,vr,Cr))?!1:(wr.crossVectors(yr,br),t=[wr.x,wr.y,wr.z],Er(t,gr,_r,vr,Cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pr=[new K,new K,new K,new K,new K,new K,new K,new K],mr=new K,hr=new fr,gr=new K,_r=new K,vr=new K,yr=new K,br=new K,xr=new K,Sr=new K,Cr=new K,wr=new K,Tr=new K;function Er(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Tr.fromArray(e,a);let o=i.x*Math.abs(Tr.x)+i.y*Math.abs(Tr.y)+i.z*Math.abs(Tr.z),s=t.dot(Tr),c=n.dot(Tr),l=r.dot(Tr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Dr=new K,Or=new G,kr=0,Y=class extends Mt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=ue,this.version=0,this._normalizationScale=e===void 0?void 0:Vt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix4(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyNormalMatrix(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.transformDirection(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ht(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ut(e,this.array):Math.round(e*t)}},Ar=class extends Y{constructor(e,t,n){super(new Uint16Array(e),t,n)}},jr=class extends Y{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Mr=class extends Y{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nr=new fr,Pr=new K,Fr=new K,Ir=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Nr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Pr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Fr)),this.expandByPoint(Pr.copy(e.center).sub(Fr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Lr=0,Rr=new mn,zr=new Vn,Br=new K,Vr=new fr,Hr=new fr,Ur=new K,Wr=class e extends Mt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lr++}),this.uuid=It(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(St(e)?jr:Ar)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rr.makeRotationFromQuaternion(e),this.applyMatrix4(Rr),this}rotateX(e){return Rr.makeRotationX(e),this.applyMatrix4(Rr),this}rotateY(e){return Rr.makeRotationY(e),this.applyMatrix4(Rr),this}rotateZ(e){return Rr.makeRotationZ(e),this.applyMatrix4(Rr),this}translate(e,t,n){return Rr.makeTranslation(e,t,n),this.applyMatrix4(Rr),this}scale(e,t,n){return Rr.makeScale(e,t,n),this.applyMatrix4(Rr),this}lookAt(e){return zr.lookAt(e),zr.updateMatrix(),this.applyMatrix4(zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Mr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Vr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ur.addVectors(this.boundingBox.min,Vr.min),this.boundingBox.expandByPoint(Ur),Ur.addVectors(this.boundingBox.max,Vr.max),this.boundingBox.expandByPoint(Ur)):(this.boundingBox.expandByPoint(Vr.min),this.boundingBox.expandByPoint(Vr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(Vr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Hr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ur.addVectors(Vr.min,Hr.min),Vr.expandByPoint(Ur),Ur.addVectors(Vr.max,Hr.max),Vr.expandByPoint(Ur)):(Vr.expandByPoint(Hr.min),Vr.expandByPoint(Hr.max))}Vr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ur.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ur));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ur.fromBufferAttribute(a,t),o&&(Br.fromBufferAttribute(e,t),Ur.add(Br)),r=Math.max(r,n.distanceToSquared(Ur))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Y(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Y(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ur.fromBufferAttribute(e,t),Ur.normalize(),e.setXYZ(t,Ur.x,Ur.y,Ur.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Y(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yt,this.updateRanges=[],this.version=0,this.uuid=It()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Kr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=It()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var qr=new K,Jr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Vt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix4(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyNormalMatrix(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.transformDirection(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Dt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Y(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Dt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ht(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ut(e,this.data.array):Math.round(e*t)}},Yr=new K,Xr=new K,Zr=new q,Qr=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Yr.subVectors(n,t).cross(Xr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Yr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zr.getNormalMatrix(e),r=this.coplanarPoint(Yr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$r=0,ei=class extends Mt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$r++}),this.uuid=It(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Qr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ti=class extends ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ni,ri=new K,ii=new K,ai=new K,oi=new G,si=new G,ci=new mn,li=new K,ui=new K,di=new K,fi=new G,pi=new G,mi=new G,hi=class extends Vn{constructor(e=new ti){if(super(),this.isSprite=!0,this.type=`Sprite`,ni===void 0){ni=new Wr;let e=new Gr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ni.setIndex([0,1,2,0,2,3]),ni.setAttribute(`position`,new Jr(e,3,0,!1)),ni.setAttribute(`uv`,new Jr(e,2,3,!1))}this.geometry=ni,this.material=e,this.center=new G(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&W(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ii.setFromMatrixScale(this.matrixWorld),ci.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ai.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ii.multiplyScalar(-ai.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;gi(li.set(-.5,-.5,0),ai,a,ii,r,i),gi(ui.set(.5,-.5,0),ai,a,ii,r,i),gi(di.set(.5,.5,0),ai,a,ii,r,i),fi.set(0,0),pi.set(1,0),mi.set(1,1);let o=e.ray.intersectTriangle(li,ui,di,!1,ri);if(o===null&&(gi(ui.set(-.5,.5,0),ai,a,ii,r,i),pi.set(0,1),o=e.ray.intersectTriangle(li,di,ui,!1,ri),o===null))return;let s=e.ray.origin.distanceTo(ri);s<e.near||s>e.far||t.push({distance:s,point:ri.clone(),uv:dr.getInterpolation(ri,li,ui,di,fi,pi,mi,new G),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function gi(e,t,n,r,i,a){oi.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?si.copy(oi):(si.x=a*oi.x-i*oi.y,si.y=i*oi.x+a*oi.y),e.copy(t),e.x+=si.x,e.y+=si.y,e.applyMatrix4(ci)}var _i=new K,vi=new K,yi=new K,bi=new K,xi=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vi.copy(e).add(t).multiplyScalar(.5),yi.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(vi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(yi),o=bi.dot(this.direction),s=-bi.dot(yi),c=bi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vi).addScaledVector(yi,d),f}intersectSphere(e,t){if(e.radius<0)return null;_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),r=_i.dot(_i)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,L=E-F*D,te=O-P*A,R=k-F*A,ne=j-P*N,re=M-F*N,ie=ne*R-re*te,ae=ee*re-L*ne,oe=te*L-R*ee;if(r){if(ie<0||ae<0||oe<0)return null}else if((ie<0||ae<0||oe<0)&&(ie>0||ae>0||oe>0))return null;let z=ie+ae+oe;if(z===0)return null;let se=I*(ie*D+ae*A+oe*N);return(z>0?se<0:se>0)?null:this.at(se/z,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Si=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ci=new mn,wi=new xi,Ti=new Ir,Ei=new K,Di=new K,Oi=new K,ki=new K,Ai=new K,ji=new K,Mi=new K,Ni=new K,Pi=class extends Vn{constructor(e=new Wr,t=new Si){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ji.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ai.fromBufferAttribute(s,e),a?ji.addScaledVector(Ai,r):ji.addScaledVector(Ai.sub(t),r))}t.add(ji)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ti.copy(n.boundingSphere),Ti.applyMatrix4(i),wi.copy(e.ray).recast(e.near),Ti.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Ti,Ei)===null||wi.origin.distanceToSquared(Ei)>(e.far-e.near)**2)||(Ci.copy(i).invert(),wi.copy(e.ray).applyMatrix4(Ci),(n.boundingBox===null||wi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ii(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ii(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ii(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ii(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Fi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ni.copy(s),Ni.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ni);return l<n.near||l>n.far?null:{distance:l,point:Ni.clone(),object:e}}function Ii(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Di),e.getVertexPosition(c,Oi),e.getVertexPosition(l,ki);let u=Fi(e,t,n,r,Di,Oi,ki,Mi);if(u){let e=new K;dr.getBarycoord(Mi,Di,Oi,ki,e),i&&(u.uv=dr.getInterpolatedAttribute(i,s,c,l,e,new G)),a&&(u.uv1=dr.getInterpolatedAttribute(a,s,c,l,e,new G)),o&&(u.normal=dr.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};dr.getNormal(Di,Oi,ki,t.normal),u.face=t,u.barycoord=e}return u}var Li=class extends cn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=L,l=L,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ri=class extends Y{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zi=new mn,Bi=new mn,Vi=[],Hi=new fr,Ui=new mn,Wi=new Pi,Gi=new Ir,Ki=class extends Pi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ui)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),Hi.copy(e.boundingBox).applyMatrix4(zi),this.boundingBox.union(Hi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ir),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),Gi.copy(e.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(Gi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Wi.geometry=this.geometry,Wi.material=this.material,Wi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gi.copy(this.boundingSphere),Gi.applyMatrix4(n),e.ray.intersectsSphere(Gi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,zi),Bi.multiplyMatrices(n,zi),Wi.matrixWorld=Bi,Wi.raycast(e,Vi);for(let e=0,n=Vi.length;e<n;e++){let n=Vi[e];n.instanceId=i,n.object=this,t.push(n)}Vi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(r*this.count),r,this.count,Se,ue));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qi=new Ir,Ji=new G(.5,.5),Yi=new K,Xi=class{constructor(e=new Qr,t=new Qr,n=new Qr,r=new Qr,i=new Qr,a=new Qr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){return qi.center.set(0,0,0),qi.radius=.7071067811865476+Ji.distanceTo(e.center),qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Yi.x=r.normal.x>0?e.max.x:e.min.x,Yi.y=r.normal.y>0?e.max.y:e.min.y,Yi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zi=new mn,Qi=class e{constructor(){this.coordinateSystem=xt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Zi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Xi),n[e].setFromProjectionMatrix(Zi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Xi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},$i=class extends ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ea=new K,ta=new K,na=new mn,ra=new xi,ia=new Ir,aa=new K,oa=new K,sa=class extends Vn{constructor(e=new Wr,t=new $i){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ea.fromBufferAttribute(t,e-1),ta.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ea.distanceTo(ta);e.setAttribute(`lineDistance`,new Mr(n,1))}else U(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),ia.radius+=i,e.ray.intersectsSphere(ia)===!1)return;na.copy(r).invert(),ra.copy(e.ray).applyMatrix4(na);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ca(this,e,ra,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ca(this,e,ra,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ca(this,e,ra,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ca(this,e,ra,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ca(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ea.fromBufferAttribute(s,i),ta.fromBufferAttribute(s,a),n.distanceSqToSegment(ea,ta,aa,oa)>r)return;aa.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(aa);if(!(c<t.near||c>t.far))return{distance:c,point:oa.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var la=class extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ua=new mn,da=new xi,fa=new Ir,pa=new K,ma=class extends Vn{constructor(e=new Wr,t=new la){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),fa.radius+=i,e.ray.intersectsSphere(fa)===!1)return;ua.copy(r).invert(),da.copy(e.ray).applyMatrix4(ua);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);pa.fromBufferAttribute(l,n),ha(pa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)pa.fromBufferAttribute(l,a),ha(pa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ha(e,t,n,r,i,a,o){let s=da.distanceSqToPoint(e);if(s<n){let n=new K;da.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ga=class extends cn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=L,this.minFilter=L,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new rn(Object.assign({},e.image)),this}},_a=class extends cn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},va=class extends cn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ya=class extends cn{constructor(e,t,n=le,r,i,a,o=L,s=L,c,l=be,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ba=class extends ya{constructor(e,t=le,n=301,r,i,a=L,o=L,s,c=be){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sa=class e extends Wr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Mr(c,3)),this.setAttribute(`normal`,new Mr(l,3)),this.setAttribute(`uv`,new Mr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ca=class e extends Wr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Mr(a,3)),this.setAttribute(`normal`,new Mr(o,3)),this.setAttribute(`uv`,new Mr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wa=class e extends Wr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Mr(u,3)),this.setAttribute(`normal`,new Mr(d,3)),this.setAttribute(`uv`,new Mr(f,2));function _(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ta=class e extends wa{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ea=class e extends Wr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Mr(i,3)),this.setAttribute(`normal`,new Mr(i.slice(),3)),this.setAttribute(`uv`,new Mr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}};function Da(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Oa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Fa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Aa(a,o,n,s,c,l,0),o}function Oa(e,t,n,r,i){let a;if(i===ao(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=no(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=no(i/r|0,e[i],e[i+1],a);return a&&Ja(a,a.next)&&(ro(a),a=a.next),a}function ka(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ja(n,n.next)||qa(n.prev,n,n.next)===0)){if(ro(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Aa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ba(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ma(e,r,i,a):ja(e))t.push(c.i,e.i,l.i),ro(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Na(ka(e),t),Aa(e,t,n,r,i,a,2)):o===2&&Pa(e,t,n,r,i,a):Aa(ka(e),t,n,r,i,a,1);break}}}function ja(e){let t=e.prev,n=e,r=e.next;if(qa(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ga(i,s,a,c,o,l,m.x,m.y)&&qa(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ma(e,t,n,r){let i=e.prev,a=e,o=e.next;if(qa(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ha(p,m,t,n,r),v=Ha(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ga(s,u,c,d,l,f,y.x,y.y)&&qa(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ga(s,u,c,d,l,f,b.x,b.y)&&qa(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ga(s,u,c,d,l,f,y.x,y.y)&&qa(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ga(s,u,c,d,l,f,b.x,b.y)&&qa(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Na(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ja(r,i)&&Ya(r,n,n.next,i)&&$a(r,i)&&$a(i,r)&&(t.push(r.i,n.i,i.i),ro(n),ro(n.next),n=e=i),n=n.next}while(n!==e);return ka(n)}function Pa(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ka(o,e)){let s=to(o,e);o=ka(o,o.next),s=ka(s,s.next),Aa(o,t,n,r,i,a,0),Aa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Fa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Oa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ua(o))}i.sort(Ia);for(let e=0;e<i.length;e++)n=La(i[e],n);return n}function Ia(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function La(e,t){let n=Ra(e,t);if(!n)return t;let r=to(n,e);return ka(r,r.next),ka(n,n.next)}function Ra(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ja(e,n))return n;do{if(Ja(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Wa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);$a(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&za(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function za(e,t){return qa(e.prev,e,t.prev)<0&&qa(t.next,e,e.next)<0}function Ba(e,t,n,r){let i=e;do i.z===0&&(i.z=Ha(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Va(i)}function Va(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ha(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ua(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Wa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ga(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Wa(e,t,n,r,i,a,o,s)}function Ka(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Qa(e,t)&&($a(e,t)&&$a(t,e)&&eo(e,t)&&(qa(e.prev,e,t.prev)||qa(e,t.prev,t))||Ja(e,t)&&qa(e.prev,e,e.next)>0&&qa(t.prev,t,t.next)>0)}function qa(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ja(e,t){return e.x===t.x&&e.y===t.y}function Ya(e,t,n,r){let i=Za(qa(e,t,n)),a=Za(qa(e,t,r)),o=Za(qa(n,r,e)),s=Za(qa(n,r,t));return!!(i!==a&&o!==s||i===0&&Xa(e,n,t)||a===0&&Xa(e,r,t)||o===0&&Xa(n,e,r)||s===0&&Xa(n,t,r))}function Xa(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Za(e){return e>0?1:e<0?-1:0}function Qa(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ya(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function $a(e,t){return qa(e.prev,e,e.next)<0?qa(e,t,e.next)>=0&&qa(e,e.prev,t)>=0:qa(e,t,e.prev)<0||qa(e,e.next,t)<0}function eo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function to(e,t){let n=io(e.i,e.x,e.y),r=io(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function no(e,t,n,r){let i=io(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ro(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function io(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ao(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var oo=class{static triangulate(e,t,n=2){return Da(e,t,n)}},so=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];co(e),lo(n,e);let a=e.length;t.forEach(co);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,lo(n,t[e]);let o=oo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function co(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function lo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var uo=class e extends Ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},fo=class e extends Ea{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},po=class e extends Wr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Mr(p,3)),this.setAttribute(`normal`,new Mr(m,3)),this.setAttribute(`uv`,new Mr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},mo=class e extends Wr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Mr(s,3)),this.setAttribute(`normal`,new Mr(c,3)),this.setAttribute(`uv`,new Mr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ho=class e extends Wr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Mr(p,3)),this.setAttribute(`normal`,new Mr(m,3)),this.setAttribute(`uv`,new Mr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},go=class e extends Wr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Mr(c,3)),this.setAttribute(`normal`,new Mr(l,3)),this.setAttribute(`uv`,new Mr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function _o(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(yo(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(yo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function vo(e){let t={};for(let n=0;n<e.length;n++){let r=_o(e[n]);for(let e in r)t[e]=r[e]}return t}function yo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function xo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var So={clone:_o,merge:vo},Co=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,To=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Co,this.fragmentShader=wo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=bo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ln().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new mn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Eo=class extends To{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Do=class extends ei{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new J(0xffffff),this.specular=new J(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oo=class extends ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ko=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ao=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Mo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var No=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Po=class extends No{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Fo=class extends No{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Io=class extends No{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Lo=class extends No{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Bo(n,t,g,y,r);i[p]=Ro(x,o,_,b,m)}return i}};function Ro(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function zo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Bo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ro(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=zo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Vo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=jo(t,this.TimeBufferType),this.values=jo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jo(e.times,Array),values:jo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Mo(e.settings)&&(n.settings={inTangents:jo(e.settings.inTangents,Array),outTangents:jo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case ct:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return ct;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Mo(this.settings)&&(Ho(this.settings.inTangents,e),Ho(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Mo(this.settings)&&(Uo(this.settings.inTangents,e),Uo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ct(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ct,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Mo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ho(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Uo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Vo.prototype.ValueTypeName=``,Vo.prototype.TimeBufferType=Float32Array,Vo.prototype.ValueBufferType=Float32Array,Vo.prototype.DefaultInterpolation=st;var Wo=class extends Vo{constructor(e,t,n){super(e,t,n)}};Wo.prototype.ValueTypeName=`bool`,Wo.prototype.ValueBufferType=Array,Wo.prototype.DefaultInterpolation=ot,Wo.prototype.InterpolantFactoryMethodLinear=void 0,Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}};Go.prototype.ValueTypeName=`color`;var Ko=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}};Ko.prototype.ValueTypeName=`number`;var qo=class extends No{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Wt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Jo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}};Jo.prototype.ValueTypeName=`quaternion`,Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Vo{constructor(e,t,n){super(e,t,n)}};Yo.prototype.ValueTypeName=`string`,Yo.prototype.ValueBufferType=Array,Yo.prototype.DefaultInterpolation=ot,Yo.prototype.InterpolantFactoryMethodLinear=void 0,Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}};Xo.prototype.ValueTypeName=`vector`;var Zo=class extends Vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qo=class extends Zo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$o=new mn,es=new K,ts=new K,ns=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=ae,this.map=null,this.mapPass=null,this.matrix=new mn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;es.setFromMatrixPosition(e.matrixWorld),t.position.copy(es),ts.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ts),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){$o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($o,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply($o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rs=new K,is=new Wt,as=new K,os=class extends Vn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new mn,this.projectionMatrix=new mn,this.projectionMatrixInverse=new mn,this.coordinateSystem=xt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rs,is,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,is,as.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(rs,is,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,is,as.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ss=new K,cs=new G,ls=new G,us=class extends os{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ft*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ft*2*Math.atan(Math.tan(Pt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,cs,ls),t.subVectors(ls,cs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=class extends os{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fs=class extends ns{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends Zo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new fs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ms=class extends Wr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},hs=-90,gs=1,_s=class extends Vn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new us(hs,gs,e,t);r.layers=this.layers,this.add(r);let i=new us(hs,gs,e,t);i.layers=this.layers,this.add(i);let a=new us(hs,gs,e,t);a.layers=this.layers,this.add(a);let o=new us(hs,gs,e,t);o.layers=this.layers,this.add(o);let s=new us(hs,gs,e,t);s.layers=this.layers,this.add(s);let c=new us(hs,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vs=class extends us{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ys=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=bs.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function bs(){this._document.hidden===!1&&this.reset()}var xs=`\\[\\]\\.:\\/`,Ss=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cs=`[^\\[\\]\\.:\\/]`,ws=`[^`+xs.replace(`\\.`,``)+`]`,Ts=`((?:WC+[\\/:])*)`.replace(`WC`,Cs),Es=`(WCOD+)?`.replace(`WCOD`,ws),Ds=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cs),Os=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cs),ks=RegExp(`^`+Ts+Es+Ds+Os+`$`),As=[`material`,`materials`,`bones`,`map`],js=class{constructor(e,t,n){let r=n||Ms.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ms=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ss,``)}static parseTrackName(e){let t=ks.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);As.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ms.Composite=js,Ms.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ms.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ms.prototype.GetterByBindingType=[Ms.prototype._getValue_direct,Ms.prototype._getValue_array,Ms.prototype._getValue_arrayElement,Ms.prototype._getValue_toArray],Ms.prototype.SetterByBindingTypeAndVersioning=[[Ms.prototype._setValue_direct,Ms.prototype._setValue_direct_setNeedsUpdate,Ms.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ms.prototype._setValue_array,Ms.prototype._setValue_array_setNeedsUpdate,Ms.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ms.prototype._setValue_arrayElement,Ms.prototype._setValue_arrayElement_setNeedsUpdate,Ms.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ms.prototype._setValue_fromArray,Ms.prototype._setValue_fromArray_setNeedsUpdate,Ms.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ns=class extends Gr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Ps(e,t,n,r){let i=Fs(r);switch(n){case _e:return e*t;case Se:case Ce:return e*t/i.components*i.byteLength;case we:case Te:return e*t*2/i.components*i.byteLength;case ve:return e*t*3/i.components*i.byteLength;case ye:case Ee:return e*t*4/i.components*i.byteLength;case De:case Oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ke:case B:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case je:case V:return Math.max(e,16)*Math.max(t,8)/4;case Ae:case Me:return Math.max(e,8)*Math.max(t,8)/2;case Ne:case H:case Fe:case Ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Pe:case Le:case Re:case ze:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Be:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ve:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case He:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ue:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case We:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ke:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case qe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Je:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ze:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Qe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case $e:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Fs(e){switch(e){case ae:case oe:return{byteLength:1,components:1};case se:case z:case de:return{byteLength:2,components:1};case fe:case pe:return{byteLength:2,components:4};case le:case ce:case ue:return{byteLength:4,components:1};case he:case ge:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Is(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ls(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Z={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},Rs={basic:{uniforms:vo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:vo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:vo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:vo([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:vo([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new J(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:vo([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:vo([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:vo([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:vo([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:vo([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:vo([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:vo([Z.common,Z.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:vo([Z.lights,Z.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};Rs.physical={uniforms:vo([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var zs={r:0,b:0,g:0},Bs=new mn,Vs=new q;Vs.set(-1,0,0,0,1,0,0,0,1);function Hs(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Pi(new Sa(1,1,1),new To({name:`BackgroundCubeMaterial`,uniforms:_o(Rs.backgroundCube.uniforms),vertexShader:Rs.backgroundCube.vertexShader,fragmentShader:Rs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Bs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vs),l.material.toneMapped=Zt.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Pi(new po(2,2),new To({name:`BackgroundMaterial`,uniforms:_o(Rs.background.uniforms),vertexShader:Rs.background.vertexShader,fragmentShader:Rs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(zs,xo(e)),n.buffers.color.setClear(zs.r,zs.g,zs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Us(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ws(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Gs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(U(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ks(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Qr,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var qs=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _a(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sa(5,5,5),i=new To({name:`CubemapFromEquirect`,uniforms:_o(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Pi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ne),new _s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Js=256,Ys=3,Xs=20,Zs=256,Qs=16,$s=3,ec=new K,tc=new J,nc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _s(1,10,null),this._boxMesh=new Pi(new Sa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ec}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(tc));let h=new _s(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Js,Bt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Js:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rc(e,!1,!1),n=Math.log2(e)-Ys;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=lc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ac(),this._integrationMaterial=oc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Qs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-$s)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Zs*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function rc(e,t,n){return new qs(e,{minFilter:ie,generateMipmaps:t,type:de,colorSpace:ht,depthBuffer:n})}function ic(e,t,n){return new To({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ac(){return ic(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zs}u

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
	`)}function oc(){return ic(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qs}},`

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
	`)}function sc(){return ic(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xs}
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
	`)}function cc(){return ic(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function lc(){return ic(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new qs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new nc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new nc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function dc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&kt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function fc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?jr:Ar)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function pc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function mc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function hc(e,t,n){let r=new WeakMap,i=new ln;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fn(h,p,m,u);g.type=ue,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function gc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var _c={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function vc(e,t,n,r,i,a){let o=new dn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Wr;u.setAttribute(`position`,new Mr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Mr([0,2,0,0,2,0],2));let d=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Pi(u,d),p=new ds(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new dn(t,n,{type:de,depthBuffer:!1,stencilBuffer:!1}),c=new dn(t,n,{type:de,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ya(t,n),a===!0&&(l.format=xe,l.type=me)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Zt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_c[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var yc=new cn,bc=new ya(1,1),xc=new ba(1),Sc=new fn,Cc=new pn,wc=new _a,Tc=[],Ec=[],Dc=new Float32Array(16),Oc=new Float32Array(9),kc=new Float32Array(4);function Ac(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Tc[i];if(a===void 0&&(a=new Float32Array(i),Tc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function jc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Mc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Nc(e,t){let n=Ec[t];n===void 0&&(n=new Int32Array(t),Ec[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Pc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(jc(n,t))return;e.uniform2fv(this.addr,t),Mc(n,t)}}function Ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(jc(n,t))return;e.uniform3fv(this.addr,t),Mc(n,t)}}function Lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(jc(n,t))return;e.uniform4fv(this.addr,t),Mc(n,t)}}function Rc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(jc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Mc(n,t)}else{if(jc(n,r))return;kc.set(r),e.uniformMatrix2fv(this.addr,!1,kc),Mc(n,r)}}function zc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(jc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Mc(n,t)}else{if(jc(n,r))return;Oc.set(r),e.uniformMatrix3fv(this.addr,!1,Oc),Mc(n,r)}}function Bc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(jc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Mc(n,t)}else{if(jc(n,r))return;Dc.set(r),e.uniformMatrix4fv(this.addr,!1,Dc),Mc(n,r)}}function Vc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(jc(n,t))return;e.uniform2iv(this.addr,t),Mc(n,t)}}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(jc(n,t))return;e.uniform3iv(this.addr,t),Mc(n,t)}}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(jc(n,t))return;e.uniform4iv(this.addr,t),Mc(n,t)}}function Gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(jc(n,t))return;e.uniform2uiv(this.addr,t),Mc(n,t)}}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(jc(n,t))return;e.uniform3uiv(this.addr,t),Mc(n,t)}}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(jc(n,t))return;e.uniform4uiv(this.addr,t),Mc(n,t)}}function Yc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Xc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Yc(bc):yc,n.setTexture2D(t||a,i)}function Zc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Cc,i)}function Qc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Yc(xc):wc,n.setTextureCube(t||a,i)}function $c(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Sc,i)}function el(e){switch(e){case 5126:return Pc;case 35664:return Fc;case 35665:return Ic;case 35666:return Lc;case 35674:return Rc;case 35675:return zc;case 35676:return Bc;case 5124:case 35670:return Vc;case 35667:case 35671:return Hc;case 35668:case 35672:return Uc;case 35669:case 35673:return Wc;case 5125:return Gc;case 36294:return Kc;case 36295:return qc;case 36296:return Jc;case 35678:case 36198:case 36298:case 36306:case 35682:return Xc;case 35679:case 36299:case 36307:return Zc;case 35680:case 36300:case 36308:case 36293:return Qc;case 36289:case 36303:case 36311:case 36292:return $c}}function tl(e,t){e.uniform1fv(this.addr,t)}function nl(e,t){let n=Ac(t,this.size,2);e.uniform2fv(this.addr,n)}function rl(e,t){let n=Ac(t,this.size,3);e.uniform3fv(this.addr,n)}function il(e,t){let n=Ac(t,this.size,4);e.uniform4fv(this.addr,n)}function al(e,t){let n=Ac(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ol(e,t){let n=Ac(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sl(e,t){let n=Ac(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function cl(e,t){e.uniform1iv(this.addr,t)}function ll(e,t){e.uniform2iv(this.addr,t)}function ul(e,t){e.uniform3iv(this.addr,t)}function dl(e,t){e.uniform4iv(this.addr,t)}function fl(e,t){e.uniform1uiv(this.addr,t)}function pl(e,t){e.uniform2uiv(this.addr,t)}function ml(e,t){e.uniform3uiv(this.addr,t)}function hl(e,t){e.uniform4uiv(this.addr,t)}function gl(e,t,n){let r=this.cache,i=t.length,a=Nc(n,i);jc(r,a)||(e.uniform1iv(this.addr,a),Mc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Yc(bc):yc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _l(e,t,n){let r=this.cache,i=t.length,a=Nc(n,i);jc(r,a)||(e.uniform1iv(this.addr,a),Mc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Cc,a[e])}function vl(e,t,n){let r=this.cache,i=t.length,a=Nc(n,i);jc(r,a)||(e.uniform1iv(this.addr,a),Mc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Yc(xc):wc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function yl(e,t,n){let r=this.cache,i=t.length,a=Nc(n,i);jc(r,a)||(e.uniform1iv(this.addr,a),Mc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Sc,a[e])}function bl(e){switch(e){case 5126:return tl;case 35664:return nl;case 35665:return rl;case 35666:return il;case 35674:return al;case 35675:return ol;case 35676:return sl;case 5124:case 35670:return cl;case 35667:case 35671:return ll;case 35668:case 35672:return ul;case 35669:case 35673:return dl;case 5125:return fl;case 36294:return pl;case 36295:return ml;case 36296:return hl;case 35678:case 36198:case 36298:case 36306:case 35682:return gl;case 35679:case 36299:case 36307:return _l;case 35680:case 36300:case 36308:case 36293:return vl;case 36289:case 36303:case 36311:case 36292:return yl}}var xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=el(t.type)}},Sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bl(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},wl=/(\w+)(\])?(\[|\.)?/g;function Tl(e,t){e.seq.push(t),e.map[t.id]=t}function El(e,t,n){let r=e.name,i=r.length;for(wl.lastIndex=0;;){let a=wl.exec(r),o=wl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Tl(n,l===void 0?new xl(s,e,t):new Sl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Cl(s),Tl(n,e)),n=e}}}var Dl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);El(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ol(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var kl=37297,Al=0;function jl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ml=new q;function Nl(e){Zt._getMatrix(Ml,Zt.workingColorSpace,e);let t=`mat3( ${Ml.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Pl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+jl(e.getShaderSource(t),r)}return i}function Fl(e,t){let n=Nl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Il={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ll(e,t){let n=Il[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Rl=new K;function zl(){return Zt.getLuminanceCoefficients(Rl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Rl.x.toFixed(4)}, ${Rl.y.toFixed(4)}, ${Rl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Bl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ul).join(`
`)}function Vl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Hl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ul(e){return e!==``}function Wl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kl=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(e){return e.replace(Kl,Jl)}function Jl(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ql(n)}var Yl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xl(e){return e.replace(Yl,Zl)}function Zl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ql(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var $l={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function eu(e){return $l[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var tu={302:`ENVMAP_MODE_REFRACTION`};function nu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:tu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ru={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function iu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ru[e.combine]||`ENVMAP_BLENDING_NONE`}function au(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=eu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=nu(n),d=iu(n),f=Bl(n),p=Vl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ul).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ul).join(`
`),g.length>0&&(g+=`
`)):(h=[Ql(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ul).join(`
`),g=[Ql(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:Ll(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,Fl(`linearToOutputTexel`,n.outputColorSpace),zl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ul).join(`
`)),o=ql(o),o=Wl(o,n),o=Gl(o,n),s=ql(s),s=Wl(s,n),s=Gl(s,n),o=Xl(o),s=Xl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Ol(i,i.VERTEX_SHADER,v),x=Ol(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Pl(i,b,`vertex`),n=Pl(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Dl(i,m),w=Hl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,kl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Al++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ou=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cu(e),t.set(e,n)),n}},cu=class{constructor(e){this.id=ou++,this.code=e,this.usedTimes=0}};function lu(e){return e===1030||e===37490||e===36285}function uu(e,t,n,r,i,a){let o=new Tn,s=new su,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Rs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,L=!!i.aoMap,te=!!i.lightMap,R=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,z=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=z&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,Se=fe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=pe&&!!i.transmissionMap,De=pe&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,B=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let V=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ne={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?V.length-1:null,envMapSize:ee?V[0].width:null,aoMap:L,lightMap:te,bumpMap:R,normalMap:ne,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&lu(i.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:z,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:pe,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:B,alphaHash:Ae,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:R&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||z),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Zt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Rs[t];n=So.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new au(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function du(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function fu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||fu),r.length>1&&r.sort(t||pu),i.length>1&&i.sort(t||pu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function hu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new mu,e.set(t,[i])):n>=r.length?(i=new mu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function gu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new J};break;case`SpotLight`:n={position:new K,direction:new K,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function _u(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var vu=0;function yu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function bu(e){let t=new gu,n=_u(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new mn,o=new mn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(yu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=vu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function xu(e){let t=new bu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Su(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new xu(e),t.set(n,[a])):r>=i.length?(a=new xu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Cu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wu=`uniform sampler2D shadow_pass;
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
}`,Tu=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Eu=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Du=new mn,Ou=new K,ku=new K;function Au(e,t,n){let r=new Xi,i=new G,a=new G,o=new ln,s=new ko,c=new Ao,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new To({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:Cu,fragmentShader:wu}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Wr;m.setAttribute(`position`,new Y(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Pi(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new dn(i.x,i.y,{format:we,type:de,minFilter:ne,magFilter:ne,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ya(i.x,i.y,ue),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=be,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L}else l.isPointLight?(d.map=new qs(i.x),d.map.depthTexture=new ba(i.x,le)):(d.map=new dn(i.x,i.y),d.map.depthTexture=new ya(i.x,i.y,le)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=be,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ne,d.map.depthTexture.magFilter=ne):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ou.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ou),ku.copy(e.position),ku.add(Tu[t]),e.up.copy(Eu[t]),e.lookAt(ku),e.updateMatrixWorld(),n.makeTranslation(-Ou.x,-Ou.y,-Ou.z),Du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Du,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new dn(i.x,i.y,{format:we,type:de}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ju(e,t){function n(){let t=!1,n=new ln,r=null,i=new ln(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=jt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},L=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),R=new ln().fromArray(L),ne=new ln().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ae(e.DEPTH_TEST),o.setFunc(3),pe(!1),me(1),ae(e.CULL_FACE),de(0);function ae(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function z(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function se(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ce(t){return h!==t&&(e.useProgram(t),h=t,!0)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(oe(e.BLEND),g=!1);else if(g===!1&&(ae(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(le[n],le[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function fe(t,n){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let r=t.side===1;n&&(r=!r),pe(r),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function me(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function he(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ge(t,n,r){t?(ae(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function _e(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function ye(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function be(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function B(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Me(t){R.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),R.copy(t))}function V(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function H(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,R.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ae,disable:oe,bindFramebuffer:z,drawBuffers:se,useProgram:ce,setBlending:de,setMaterial:fe,setFlipSided:pe,setCullFace:me,setLineWidth:he,setPolygonOffset:ge,setScissorTest:_e,activeTexture:ve,bindTexture:ye,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:ke,texImage3D:B,pixelStorei:je,getParameter:Ae,updateUBOMapping:Ne,uniformBlockBinding:H,texStorage2D:De,texStorage3D:Oe,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:Me,viewport:V,reset:Pe}}function Mu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):wt(`canvas`)}function v(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:Zt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&we(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function z(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[F]:e.REPEAT,[I]:e.CLAMP_TO_EDGE,[ee]:e.MIRRORED_REPEAT},ce={[L]:e.NEAREST,[te]:e.NEAREST_MIPMAP_NEAREST,[R]:e.NEAREST_MIPMAP_LINEAR,[ne]:e.LINEAR,[re]:e.LINEAR_MIPMAP_NEAREST,[ie]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ae(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Zt.getPrimaries(Zt.workingColorSpace),r=o.colorSpace===``?null:Zt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Te(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ue(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===xe,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&pe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Ps(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Ps(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Ee(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Ee(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Zt.getPrimaries(Zt.workingColorSpace),r=o.colorSpace===``?null:Zt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Te(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);ue(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===xe,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?z(i.depthTexture,0):oe(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Zt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=z,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ue(c,a),ge(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Nu(e,t){function n(n,r=``){let i,a=Zt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Pu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fu=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new To({vertexShader:Pu,fragmentShader:Fu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pi(new po(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends Mt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Iu,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new us;T.viewport=new ln;let E=new us;E.viewport=new ln;let D=[T,E],O=new vs,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Wn,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Wn,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Wn,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?xe:be,a=_.stencil?me:le);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new dn(d.textureWidth,d.textureHeight,{format:ye,type:ae,depthTexture:new ya(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new dn(f.framebufferWidth,f.framebufferHeight,{format:ye,type:ae,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ft*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function ee(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new us,o.layers.enable(n),o.viewport=new ln,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new xa,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let L=new Is;L.setAnimationLoop(ee),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},Ru=new mn,zu=new q;zu.set(-1,0,0,0,1,0,0,0,1);function Bu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,xo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ru.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(zu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Vu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Hu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Uu=null;function Wu(){return Uu===null&&(Uu=new Li(Hu,16,16,we,de),Uu.name=`DFG_LUT`,Uu.minFilter=ne,Uu.magFilter=ne,Uu.wrapS=I,Uu.wrapT=I,Uu.generateMipmaps=!1,Uu.needsUpdate=!0),Uu}var Gu=class{constructor(e={}){let{canvas:t=Tt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ae}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Ee,Te,Ce]),g=new Set([ae,le,se,me,fe,pe]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=mt;let j=0,M=0,N=null,P=-1,F=null,I=new ln,ee=new ln,L=null,te=new J(0),R=0,ne=t.width,re=t.height,oe=1,z=null,ce=null,ue=new ln(0,0,ne,re),he=new ln(0,0,ne,re),ge=!1,_e=new Xi,ve=new Qi,ye=!1,be=!1,xe=new mn,Se=new K,we=new ln,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return N===null?oe:1}let B=n;function Ae(e,n){return t.getContext(e,n)}let je,Me,V,Ne,H,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,et,!1),t.addEventListener(`webglcontextrestored`,tt,!1),t.addEventListener(`webglcontextcreationerror`,nt,!1),B===null){let t=`webgl2`;if(B=Ae(t,e),B===null)throw Ae(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Qe()}catch(e){throw t.removeEventListener(`webglcontextlost`,et,!1),t.removeEventListener(`webglcontextrestored`,tt,!1),t.removeEventListener(`webglcontextcreationerror`,nt,!1),W(`WebGLRenderer: `+e.message),e}function Qe(){je=new dc(B),je.init(),Ye=new Nu(B,je),Me=new Gs(B,je,e,Ye),V=new ju(B,je),Me.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),O=B.createFramebuffer(),k=B.createFramebuffer(),A=B.createFramebuffer(),Ne=new mc(B),H=new du,Pe=new Mu(B,je,V,H,Me,Ye,Ne),Fe=new uc(T),Ie=new Ls(B),Xe=new Us(B,Ie),Le=new fc(B,Ie,Ne,Xe),Re=new gc(B,Le,Ie,Xe,Ne),Ke=new hc(B,Me,Pe),Ue=new Ks(H),ze=new uu(T,Fe,je,Me,Xe,Ue),Be=new Bu(T,H),Ve=new hu,He=new Su(je),Ge=new Hs(T,Fe,V,Re,p,s),We=new Au(T,Re,Me),Ze=new Vu(B,Ne,Me,V),qe=new Ws(B,je,Ne),Je=new pc(B,je,Ne),Ne.programs=ze.programs,T.capabilities=Me,T.extensions=je,T.properties=H,T.renderLists=Ve,T.shadowMap=We,T.state=V,T.info=Ne}m!==1009&&(w=new vc(m,t.width,t.height,o,r,i));let $e=new Lu(T,B);this.xr=$e,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=je.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=je.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&(oe=e,this.setSize(ne,re,!1))},this.getSize=function(e){return e.set(ne,re)},this.setSize=function(e,n,r=!0){$e.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(ne=e,re=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ne*oe,re*oe).floor()},this.setDrawingBufferSize=function(e,n,r){ne=e,re=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),V.viewport(I.copy(ue).multiplyScalar(ke()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),V.scissor(ee.copy(he).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){V.setScissorTest(ge=e)},this.setOpaqueSort=function(e){z=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Ge.getClearColor(),r=Ge.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,et,!1),t.removeEventListener(`webglcontextrestored`,tt,!1),t.removeEventListener(`webglcontextcreationerror`,nt,!1),Ge.dispose(),Ve.dispose(),He.dispose(),Pe.dispose(),H.dispose(),Fe.dispose(),Re.dispose(),Le.dispose(),Xe.dispose(),Ze.dispose(),ze.dispose(),$e.dispose(),$e.removeEventListener(`sessionstart`,lt),$e.removeEventListener(`sessionend`,ut),dt.stop()};function et(e){e.preventDefault(),Dt(`WebGLRenderer: Context Lost.`),E=!0}function tt(){Dt(`WebGLRenderer: Context Restored.`),E=!1;let e=Ne.autoReset,t=We.enabled,n=We.autoUpdate,r=We.needsUpdate,i=We.type;Qe(),Ne.autoReset=e,We.enabled=t,We.autoUpdate=n,We.needsUpdate=r,We.type=i}function nt(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function rt(e){let t=e.target;t.removeEventListener(`dispose`,rt),it(t)}function it(e){at(e),H.remove(e)}function at(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){ze.releaseProgram(e)}),e.isShaderMaterial&&ze.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wt(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Le.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Xe.setup(i,r,s,n,c);let h,g=qe;if(c!==null&&(h=Ie.get(c),g=Je,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ke()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ke()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(je.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ie.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ot(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ye===!0&&Ue.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yt(e,t,r),e.side=0,e.needsUpdate=!0,yt(e,t,r),e.side=2):yt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=He.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),be=this.localClippingEnabled,ye=Ue.init(this.clippingPlanes,be),ye===!0&&Ue.setGlobalState(this.clippingPlanes,t),D!==null&&We.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ot(o,n,t,e),r.add(o)}else ot(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}je.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let st=null;function ct(e){st&&st(e)}function lt(){dt.stop()}function ut(){dt.start()}let dt=new Is;dt.setAnimationLoop(ct),typeof self<`u`&&dt.setContext(self),this.setAnimationLoop=function(e){st=e,$e.setAnimationLoop(e),e===null?dt.stop():dt.start()},$e.addEventListener(`sessionstart`,lt),$e.addEventListener(`sessionend`,ut),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=$e.enabled===!0&&$e.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera(t),t=$e.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=He.get(e,C.length),x.init(t),x.state.textureUnits=Pe.getTextureUnits(),C.push(x),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ve.setFromArrayCamera(t):_e.setFromProjectionMatrix(xe,xt,t.reversedDepth),be=this.localClippingEnabled,ye=Ue.init(this.clippingPlanes,be),b=Ve.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,$e.enabled===!0&&$e.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ft(e,t,-1/0,T.sortObjects)}ft(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(z,ce),Oe=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,Oe&&Ge.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ye===!0&&Ue.beginShadows();let i=x.state.shadowsArray;if(We.render(i,e,t),ye===!0&&Ue.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ht(n,r,e,i[t]);Oe&&Ge.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pt(b,e,n,n.viewport)}}else r.length>0&&ht(n,r,e,t),Oe&&Ge.render(e),pt(b,e,t)}N!==null&&M===0&&(Pe.updateMultisampleRenderTarget(N),Pe.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Xe.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],Pe.setTextureUnits(x.state.textureUnits),ye===!0&&Ue.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ft(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let i=Re.update(e),a=e.material;a.visible&&b.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Re.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,we.z,s,t)}}else a.visible&&b.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ft(i[e],t,n,r)}function pt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ye===!0&&Ue.setGlobalState(T.clippingPlanes,n),r&&V.viewport(I.copy(r)),i.length>0&&gt(i,t,n),a.length>0&&gt(a,t,n),o.length>0&&gt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function ht(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=je.has(`EXT_color_buffer_half_float`)||je.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new dn(1,1,{generateMipmaps:!0,type:e?de:ae,minFilter:ie,samples:Math.max(4,Me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(te),R=T.getClearAlpha(),R<1&&T.setClearColor(0xffffff,.5),T.clear(),Oe&&Ge.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ye===!0&&Ue.setGlobalState(T.clippingPlanes,r),gt(e,n,r),Pe.updateMultisampleRenderTarget(a),Pe.updateRenderTargetMipmap(a),je.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_t(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Pe.updateMultisampleRenderTarget(a),Pe.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(te,R),d!==void 0&&(r.viewport=d),T.toneMapping=u}function gt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_t(o,t,n,s,l,c)}}function _t(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function vt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yt(e,t,n){t.isScene!==!0&&(t=De);let r=H.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ze.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ze.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Fe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,rt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ct(e,s),d}else s.uniforms=ze.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ze.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ue.uniform),Ct(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bt(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function St(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Dl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ct(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wt(e,t,n,r,i){t.isScene!==!0&&(t=De),Pe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Zt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Fe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),b=x.state.lights;if(ye===!0&&(be===!0||e!==F)){let t=e===F&&r.id===P;Ue.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ue.numPlanes||v.numIntersection!==Ue.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?bt(r,t,i,s,h):yt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(V.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(B,`projectionMatrix`,e.projectionMatrix),A.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(B,Se.setFromMatrixPosition(e.matrixWorld)),Me.logarithmicDepthBuffer&&A.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(B,`sunShadowMap`,b.state.sunShadowMap,Pe),b.state.directionalShadowMap.length>0&&A.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,Pe),b.state.spotShadowMap.length>0&&A.setValue(B,`spotShadowMap`,b.state.spotShadowMap,Pe),b.state.pointShadowMap.length>0&&A.setValue(B,`pointShadowMap`,b.state.pointShadowMap,Pe)),i.isSkinnedMesh){A.setOptional(B,i,`bindMatrix`),A.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(B,`boneTexture`,e.boneTexture,Pe))}i.isBatchedMesh&&(A.setOptional(B,i,`batchingTexture`),A.setValue(B,`batchingTexture`,i._matricesTexture,Pe),A.setOptional(B,i,`batchingIdTexture`),A.setValue(B,`batchingIdTexture`,i._indirectTexture,Pe),A.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(B,`batchingColorTexture`,i._colorsTexture,Pe));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ke.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Wu()),O){if(A.setValue(B,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Et(j,k),a&&r.fog===!0&&Be.refreshFogUniforms(j,a),Be.refreshMaterialUniforms(j,r,oe,re,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Dl.upload(B,St(v),j,Pe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Dl.upload(B,St(v),j,Pe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(B,`center`,i.center),A.setValue(B,`modelViewMatrix`,i.modelViewMatrix),A.setValue(B,`normalMatrix`,i.normalMatrix),A.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ze.update(n,w),Ze.bind(n,w)}}return w}function Et(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ee.copy(e.scissor),L=e.scissorTest,V.viewport(I),V.scissor(ee),V.setScissorTest(L),P=-1;return}if(o.__webglFramebuffer===void 0)Pe.setupRenderTarget(e);else if(o.__hasExternalTextures)Pe.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Pe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Pe.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ee.copy(e.scissor),L=e.scissorTest}else I.copy(ue).multiplyScalar(oe).floor(),ee.copy(he).multiplyScalar(oe).floor(),L=ge;if(n!==0&&(r=O),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(I),V.scissor(ee),V.setScissorTest(L),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}P=-1};function kt(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Me.textureFormatReadable(e.format),t.__typeReadable=Me.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=kt(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Ye.convert(c),Ye.convert(l),a)}finally{let e=N===null?null:H.get(N).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=kt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Ye.convert(l),Ye.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=N===null?null:H.get(N).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await At(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Pe.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ye.convert(t.format),_=Ye.convert(t.type),v;t.isData3DTexture?(Pe.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Pe.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Pe.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,k),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&Pe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Pe.setTextureCube(e,0):e.isData3DTexture?Pe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Pe.setTexture2DArray(e,0):Pe.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,V.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Zt._getUnpackColorSpace()}},Ku=.1035,qu=.235,Ju=.3,Yu={front:[.095,.112],rear:[.7915,.8085],overwing:[.47,.478],holdF:[.25,.285],holdA:[.68,.71],holdC:[-.86,-.42],bulk:[.748,.762],bulkC:[-.86,-.6]},Xu=(Yu.rear[0]+Yu.rear[1])/2,Zu=4.8;function Qu(e){let t=e.fuselage>=Zu,n=t?1.07:.83,r=[{id:`L1`,side:`L`,station:e.length*Ku,sill:e.sill,width:n,use:`pax`}];return t&&r.push({id:`L2`,side:`L`,station:e.length*qu,sill:e.sill,width:n,use:`pax`}),(e.decks??1)>1&&e.upperSill!==void 0&&r.push({id:`UL1`,side:`L`,station:e.length*Ju,sill:e.upperSill,width:n,use:`pax`}),r}var $u=[`pax`,`service`,`cargo`,`mainDeck`];function ed(e,t){if(!Array.isArray(e))return{ok:!1,errors:[`doors: a list of doors is needed`]};let n=[],r=new Set,i=[];return e.forEach((e,a)=>{let o=e,s=o&&typeof o.id==`string`&&o.id?`door ${o.id}`:`door ${a+1}`,c=n.length;if(!o||typeof o!=`object`){n.push(`${s}: not an object`);return}typeof o.id!=`string`||!o.id?n.push(`${s}: an id is needed ("L1")`):r.has(o.id)?n.push(`${s}: listed twice`):r.add(o.id),o.side!==`L`&&o.side!==`R`&&n.push(`${s}: side must be "L" or "R"`);let l=e=>typeof e==`number`&&Number.isFinite(e);l(o.station)?o.station<=0?n.push(`${s}: station ${o.station} m is not behind the nose`):o.station>=t.length&&n.push(`${s}: station ${o.station} m is past the tail at ${t.length} m`):n.push(`${s}: station (metres from the nose) is needed`),l(o.sill)?o.sill<=0?n.push(`${s}: sill ${o.sill} m is not above the ground`):o.sill>=t.height&&n.push(`${s}: sill ${o.sill} m is above the fin at ${t.height} m`):n.push(`${s}: sill (metres above the ground) is needed`),l(o.width)?(o.width<.5||o.width>4.5)&&n.push(`${s}: width ${o.width} m is not a door's (0.5 to 4.5 m)`):n.push(`${s}: width (metres) is needed`),$u.includes(o.use)||n.push(`${s}: use must be one of ${$u.join(`, `)}`),n.length===c&&i.push({id:o.id,side:o.side,station:o.station,sill:o.sill,width:o.width,use:o.use})}),n.length?{ok:!1,errors:n}:{ok:!0,spec:i}}function td(e){return e.filter(e=>e.side===`L`&&e.use===`pax`)}var nd=new Set;function rd(e,t,n){if(t===void 0)return Qu(n);let r=ed(t,n);return r.ok?r.spec:(nd.has(e)||(nd.add(e),console.warn(`${e}: its doors are refused, the defaults used instead:\n  ${r.errors.join(`
  `)}`)),Qu(n))}var id=[`L`,`R`];function ad(e){let t=(e?.fuselage??0)>=4.8?[`R`]:[];return{...e?.airstair?{front:[`L`],rear:[],overwing:id,holdF:[],holdA:[`L`],bulk:[]}:{front:id,rear:id,overwing:id,holdF:id,holdA:id,bulk:t},...e?.painted??{}}}function od(e,t){return e+10*t}function sd(e,t,n){let r=n<.5?e.front:e.rear;return+!e.holdF.includes(t)|(e.holdA.includes(t)?0:2)|(e.overwing.includes(t)?0:4)|(r.includes(t)?0:8)|(t===`L`?16:0)|(e.bulk.includes(t)?32:0)}var cd={none:0,gear:1,door:2,flap:3,spoiler:4,sleeve:5,fan:6,stowed:7,aileron:8,elevator:9,rudder:10,slat:11,blades:12,detail:13},ld={none:0,main:1,nose:2,steer:4},ud={paint:0,rubber:1,chrome:2,glass:3,cabin:4};function dd(e,t){if(e){if(/^A35/.test(e))return`a350`;if(/^A3\d|^A[12]\dN$/.test(e))return`airbus`;if(/^B78/.test(e))return`b787`;if(/^B7\d|^B3\dM$|^B38M$/.test(e))return`boeing`}switch(t){case`light`:return`light`;case`turboprop`:return`turboprop`;case`regional`:case`rearjet`:return`regional`;case`wide`:case`widerk`:case`b747`:return`boeing`;default:return`airbus`}}var fd={airbus:[[[.046,.04],[.052,.56],[.064,.58],[.059,.04]],[[.055,.64],[.068,.68],[.069,.98],[.057,1]],[[.071,.72],[.08,.76],[.079,.98],[.072,1]]],a350:[[[.046,.04],[.052,.56],[.064,.58],[.059,.04]],[[.055,.64],[.068,.68],[.069,.98],[.057,1]],[[.071,.72],[.08,.76],[.079,.98],[.072,1]]],boeing:[[[.045,.05],[.048,.5],[.06,.5],[.057,.05]],[[.051,.56],[.062,.56],[.064,.93],[.053,.93]],[[.062,.98],[.073,.98],[.073,1.16],[.064,1.16]]],b787:[[[.044,.04],[.051,.62],[.066,.6],[.062,.04]],[[.055,.68],[.072,.7],[.072,1.08],[.058,1.1]]],regional:[[[.047,.05],[.051,.55],[.064,.55],[.06,.05]],[[.054,.62],[.068,.62],[.069,.98],[.056,1]],[[.071,.7],[.079,.72],[.079,.98],[.072,.98]]],turboprop:[[[.05,.05],[.056,.6],[.068,.6],[.063,.05]],[[.058,.66],[.074,.66],[.075,1.02],[.06,1.04]],[[.077,.72],[.086,.74],[.086,1],[.078,1]]],light:[[[.19,0],[.205,.92],[.27,.92],[.255,0]]]},pd=[[[.041,0],[.048,.61],[.069,.63],[.066,0]],[[.048,.61],[.053,1.08],[.085,1.05],[.069,.63]]],md={none:0,tail:1,skin:2,engine:3,winglet:4},hd={light:{L:8.3,span:11,r:.62,cy:1.35,wingAt:.3,rootChord:1.6,tipChord:1.2,sweep:0,dihedral:2,wingY:.95,finH:1.5,finChord:1.2,hsSpan:1.7,hsChord:.8,engines:[],noseProp:!0,tip:`none`,mainWheels:1},turboprop:{L:27.2,span:27.1,r:1.35,cy:2.3,wingAt:.38,rootChord:2.6,tipChord:1.4,sweep:3,dihedral:2,wingY:.92,finH:5,finChord:3.6,hsSpan:3.8,hsChord:1.6,ttail:!0,engines:[{at:.3,r:.6,len:4.2}],props:!0,tip:`none`,mainWheels:2},regional:{L:36.2,span:28.7,r:1.5,cy:2.5,wingAt:.38,rootChord:5,tipChord:1.3,sweep:25,dihedral:5,wingY:-.6,finH:5.6,finChord:4.6,hsSpan:5.2,hsChord:2.2,engines:[{at:.33,r:.75,len:3.4}],tip:`winglet`,mainWheels:2},rearjet:{L:36.2,span:24.9,r:1.35,cy:2.2,wingAt:.42,rootChord:4.8,tipChord:1.2,sweep:26,dihedral:4,wingY:-.6,finH:5.2,finChord:4.4,hsSpan:4.6,hsChord:2,ttail:!0,engines:[{at:`rear`,r:.72,len:4}],tip:`winglet`,mainWheels:2},narrow:{L:37.6,span:35.8,r:1.98,cy:3.05,wingAt:.37,rootChord:6.3,tipChord:1.5,sweep:27,dihedral:5,wingY:-.55,finH:6.4,finChord:5.6,hsSpan:6.3,hsChord:2.9,engines:[{at:.33,r:1.05,len:4.3}],tip:`sharklet`,mainWheels:2},wide:{L:63.7,span:60.3,r:2.95,cy:4.6,wingAt:.37,rootChord:10.5,tipChord:2.4,sweep:30,dihedral:5,wingY:-.55,finH:9.8,finChord:9,hsSpan:10,hsChord:4.6,engines:[{at:.33,r:1.6,len:6}],tip:`winglet`,mainWheels:4},widerk:{L:63.7,span:60.9,r:3.1,cy:4.7,wingAt:.37,rootChord:11,tipChord:2.2,sweep:31,dihedral:6,wingY:-.55,finH:9.6,finChord:9.4,hsSpan:10.6,hsChord:4.8,engines:[{at:.32,r:1.85,len:7}],tip:`raked`,mainWheels:4},quad:{L:63.6,span:60.3,r:2.82,cy:4.5,wingAt:.37,rootChord:10.5,tipChord:2.3,sweep:30,dihedral:5,wingY:-.55,finH:9.6,finChord:9,hsSpan:10,hsChord:4.6,engines:[{at:.3,r:1.05,len:4.8},{at:.56,r:1,len:4.6}],tip:`winglet`,mainWheels:4,bodyGear:2},b747:{L:70.6,span:64.4,r:3.25,cy:5.3,hump:{end:.33,h:2.1},wingAt:.39,rootChord:13.5,tipChord:2.8,sweep:37,dihedral:6,wingY:-.6,finH:11.2,finChord:10,hsSpan:11,hsChord:5.2,engines:[{at:.34,r:1.4,len:5.6},{at:.62,r:1.35,len:5.4}],tip:`winglet`,mainWheels:4,bodyGear:4},jumbo:{L:72.7,span:79.8,r:3.4,cy:5.6,deck:1.28,wingAt:.4,rootChord:15,tipChord:3,sweep:33,dihedral:5,wingY:-.6,finH:11.5,finChord:11,hsSpan:12.5,hsChord:5.5,engines:[{at:.28,r:1.5,len:5.6},{at:.53,r:1.45,len:5.4}],tip:`fence`,mainWheels:4,bodyGear:6,decks:2}},gd=0xeef1f4,_d=0xc3c9cf,vd=0xaab1b8,yd=1712166,bd=1054236,xd=9278619,Sd=0xd2d6da,Cd=1448220,wd=3158838,Td=0xaab0b6,Ed=5001816,Dd=0xd5dade,Od=9278619,kd=2830389,Ad=new J,jd=class{rotors=[];pos=[];nor=[];col=[];hinge=[];axis=[];skin=[];skinFn=null;r=1;g=1;b=1;paint=0;kind=0;pv={x:0,y:0,z:0};ax={x:0,y:0,z:0};slide=0;extra=[];exY=0;exZ=0;exCode=0;fin=0;color(e,t=1){return Ad.setHex(e),this.r=Ad.r*t,this.g=Ad.g*t,this.b=Ad.b*t,this}painted(e,t=null){return this.paint=e,this.skinFn=t,this}part(e,t={x:0,y:0,z:0},n={x:0,y:0,z:0},r=0){return this.kind=e,this.pv=t,this.ax=n,this.slide=r,this}fixed(){return this.part(cd.none)}spin(e,t=0,n=0){return this.exCode=e,this.exY=t,this.exZ=n,this}finish(e){return this.fin=e,this}vert(e,t){if(this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.col.push(this.r,this.g,this.b),this.hinge.push(this.pv.x,this.pv.y,this.pv.z,this.kind+16*this.paint),this.axis.push(this.ax.x,this.ax.y,this.ax.z,this.slide),this.extra.push(this.exY,this.exZ,this.exCode+16*this.fin,0),this.skinFn){let t=this.skinFn(e);this.skin.push(t[0],t[1],t[2],t[3])}else this.skin.push(0,0,0,0)}tri(e,t,n,r,i=!1){let a=t.x-e.x,o=t.y-e.y,s=t.z-e.z,c=n.x-e.x,l=n.y-e.y,u=n.z-e.z,d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=Math.hypot(d,f,p);if(m<1e-12)return this;if(d/=m,f/=m,p/=m,r){let a=r.x,o=r.y,s=r.z;if(i&&(a=(e.x+t.x+n.x)/3-r.x,o=(e.y+t.y+n.y)/3-r.y,s=(e.z+t.z+n.z)/3-r.z),d*a+f*o+p*s<0){let e=t;t=n,n=e,d=-d,f=-f,p=-p}}let h={x:d,y:f,z:p};return this.vert(e,h),this.vert(t,h),this.vert(n,h),this}quad(e,t,n,r,i,a=!1){return this.tri(e,t,n,i,a),this.tri(e,n,r,i,a)}triS(e,t,n,r,i,a){let o=t.x-e.x,s=t.y-e.y,c=t.z-e.z,l=n.x-e.x,u=n.y-e.y,d=n.z-e.z,f=s*d-c*u,p=c*l-o*d,m=o*u-s*l;return Math.hypot(f,p,m)<1e-12||(f*(r.x+i.x+a.x)+p*(r.y+i.y+a.y)+m*(r.z+i.z+a.z)<0?(this.vert(e,r),this.vert(n,a),this.vert(t,i)):(this.vert(e,r),this.vert(t,i),this.vert(n,a))),this}geometry(e,t={x:0,y:0,z:0}){let n=e.index?e.toNonIndexed():e;n.getAttribute(`normal`)||n.computeVertexNormals();let r=n.getAttribute(`position`),i=n.getAttribute(`normal`);for(let e=0;e<r.count;e++)this.vert({x:r.getX(e)+t.x,y:r.getY(e)+t.y,z:r.getZ(e)+t.z},{x:i.getX(e),y:i.getY(e),z:i.getZ(e)});return n!==e&&n.dispose(),e.dispose(),this}get triangles(){return this.pos.length/9}build(){let e=new Wr;return e.setAttribute(`position`,new Y(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new Y(new Float32Array(this.nor),3)),e.setAttribute(`color`,new Y(new Float32Array(this.col),3)),e.setAttribute(`aHinge`,new Y(new Float32Array(this.hinge),4)),e.setAttribute(`aAxis`,new Y(new Float32Array(this.axis),4)),e.setAttribute(`aSkin`,new Y(new Float32Array(this.skin),4)),e.setAttribute(`aExtra`,new Y(new Float32Array(this.extra),4)),e.computeBoundingSphere(),e}},Q=(e,t,n)=>({x:e,y:t,z:n}),Md=(e,t)=>Q(e.x-t.x,e.y-t.y,e.z-t.z),Nd=e=>{let t=Math.hypot(e.x,e.y,e.z)||1;return Q(e.x/t,e.y/t,e.z/t)},Pd=(e,t)=>Q(e.x*t,e.y*t,e.z*t),Fd=(e,t,n)=>e+(t-e)*n,Id=[[0,.06],[.006,.34],[.016,.52],[.03,.68],[.05,.82],[.075,.91],[.1,.965],[.13,.99],[.16,1],[.66,1],[.72,.975],[.78,.9],[.84,.77],[.9,.58],[.95,.38],[.985,.2],[1,.12]];function Ld(e){for(let t=1;t<Id.length;t++){let[n,r]=Id[t];if(e<=n){let[i,a]=Id[t-1];return Fd(a,r,(e-i)/(n-i))}}return Id[Id.length-1][1]}function Rd(e,t){let n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let r=1;for(;t>e[r][0];)r++;let[i,a]=e[r-1],[o,s]=e[r],c=o-i,l=(s-a)/c,u=t=>{if(t===0||t===n-1){let r=t===0?1:n-1;return(e[r][1]-e[r-1][1])/(e[r][0]-e[r-1][0])}let r=(e[t][1]-e[t-1][1])/(e[t][0]-e[t-1][0]),i=(e[t+1][1]-e[t][1])/(e[t+1][0]-e[t][0]);return r*i<=0?0:3*(r+i)/((2*i+r)/r+(i+2*r)/i)},d=u(r-1),f=u(r);l===0&&(d=f=0);let p=(t-i)/c,m=p*p,h=m*p;return(2*h-3*m+1)*a+(h-2*m+p)*c*d+(-2*h+3*m)*s+(h-m)*c*f}var zd={airbus:{len:1.42,top:[[0,-.3],[.05,.02],[.12,.3],[.22,.54],[.35,.74],[.5,.88],[.7,.97],[1,1]],bot:[[0,-.36],[.05,-.6],[.12,-.75],[.25,-.88],[.45,-.96],[.7,-1],[1,-1]],wid:[[0,.05],[.05,.4],[.12,.58],[.25,.76],[.45,.9],[.7,.98],[1,1]]},a350:{len:1.7,top:[[0,-.28],[.06,-.06],[.14,.18],[.26,.42],[.4,.64],[.55,.8],[.75,.94],[1,1]],bot:[[0,-.36],[.08,-.55],[.2,-.74],[.38,-.88],[.6,-.96],[1,-1]],wid:[[0,.04],[.06,.32],[.14,.5],[.28,.7],[.48,.87],[.72,.97],[1,1]]},a380:{len:1.2,top:[[0,-.52],[.05,-.28],[.12,.06],[.2,.38],[.3,.64],[.42,.82],[.6,.94],[1,1]],bot:[[0,-.6],[.06,-.76],[.15,-.87],[.3,-.94],[.55,-.99],[1,-1]],wid:[[0,.06],[.05,.42],[.12,.6],[.25,.78],[.45,.91],[.7,.98],[1,1]],paneAt:.72},b737:{len:1.65,top:[[0,-.44],[.05,-.2],[.12,.08],[.22,.34],[.33,.57],[.45,.77],[.6,.92],[.8,.985],[1,1]],bot:[[0,-.52],[.06,-.65],[.15,-.77],[.3,-.88],[.5,-.95],[.75,-.99],[1,-1]],wid:[[0,.04],[.05,.3],[.12,.47],[.25,.66],[.45,.84],[.7,.96],[1,1]]},b757:{len:1.75,top:[[0,-.42],[.05,-.2],[.12,.06],[.22,.32],[.34,.56],[.47,.76],[.62,.91],[.8,.985],[1,1]],bot:[[0,-.5],[.06,-.63],[.15,-.76],[.3,-.87],[.5,-.95],[.75,-.99],[1,-1]],wid:[[0,.04],[.05,.29],[.12,.45],[.25,.64],[.45,.83],[.7,.96],[1,1]]},b777:{len:1.45,top:[[0,-.38],[.05,-.1],[.12,.2],[.22,.46],[.35,.69],[.5,.85],[.7,.96],[1,1]],bot:[[0,-.46],[.06,-.68],[.15,-.82],[.3,-.92],[.55,-.98],[1,-1]],wid:[[0,.05],[.05,.38],[.12,.56],[.25,.75],[.45,.9],[.7,.98],[1,1]]},b787:{len:1.85,top:[[0,-.3],[.06,-.08],[.14,.14],[.26,.38],[.4,.6],[.55,.78],[.75,.93],[1,1]],bot:[[0,-.4],[.08,-.57],[.2,-.74],[.38,-.87],[.6,-.96],[1,-1]],wid:[[0,.04],[.06,.29],[.14,.46],[.28,.66],[.48,.85],[.72,.96],[1,1]]},ejet:{len:1.75,top:[[0,-.34],[.06,-.1],[.14,.14],[.26,.4],[.4,.63],[.55,.8],[.75,.94],[1,1]],bot:[[0,-.44],[.08,-.6],[.2,-.76],[.38,-.88],[.6,-.96],[1,-1]],wid:[[0,.04],[.06,.31],[.14,.48],[.28,.68],[.48,.86],[.72,.97],[1,1]]},crj:{len:2.15,top:[[0,-.3],[.07,-.1],[.16,.1],[.3,.36],[.45,.6],[.62,.8],[.8,.94],[1,1]],bot:[[0,-.36],[.1,-.52],[.25,-.7],[.45,-.85],[.68,-.95],[1,-1]],wid:[[0,.04],[.07,.26],[.16,.42],[.3,.6],[.5,.8],[.75,.95],[1,1]]},atr:{len:1.95,top:[[0,-.28],[.06,-.02],[.15,.22],[.28,.45],[.42,.65],[.58,.82],[.78,.95],[1,1]],bot:[[0,-.36],[.08,-.56],[.2,-.73],[.4,-.87],[.62,-.96],[1,-1]],wid:[[0,.05],[.06,.34],[.15,.52],[.3,.7],[.5,.87],[.75,.97],[1,1]]},dash8:{len:2.3,top:[[0,-.4],[.07,-.18],[.16,.04],[.3,.3],[.45,.55],[.62,.77],[.8,.93],[1,1]],bot:[[0,-.46],[.1,-.6],[.25,-.74],[.45,-.87],[.68,-.96],[1,-1]],wid:[[0,.04],[.07,.26],[.16,.42],[.3,.6],[.5,.8],[.75,.95],[1,1]]}};function Bd(e,t){if(e){if(/^A38/.test(e))return`a380`;if(/^A35/.test(e))return`a350`;if(/^A3\d|^A[12]\dN$/.test(e))return`airbus`;if(/^B73|^B3\dM$/.test(e))return`b737`;if(/^B75|^B76/.test(e))return`b757`;if(/^B78/.test(e))return`b787`;if(/^B7/.test(e))return`b777`;if(/^E1\d|^E7/.test(e))return`ejet`;if(/^CRJ/.test(e))return`crj`;if(/^AT\d/.test(e))return`atr`;if(/^DH8/.test(e))return`dash8`}switch(t){case`light`:return null;case`turboprop`:return`atr`;case`regional`:return`ejet`;case`rearjet`:return`crj`;case`jumbo`:return`a380`;case`wide`:case`quad`:return`airbus`;case`widerk`:case`b747`:return`b777`;default:return`airbus`}}function Vd(e,t,n){return Math.min(.24,e.len*2*t/n)}function Hd(e,t){let n=e.deck??1;if(e.nose){let r=Vd(e.nose,e.r,e.L);if(t<r){let i=t/r,a=Rd(e.nose.top,i),o=Rd(e.nose.bot,i);return{y:e.cy+(a+o)/2*e.r*n,R:(a-o)/2*e.r,W:Rd(e.nose.wid,i)*e.r}}if(t<=.62)return{y:e.cy,R:e.r,W:e.r}}let r=e.r*Ld(t);return{y:e.cy+(t>.62?(e.r-r)*.9:t<.16?-(e.r-r)*.38:0),R:r,W:r}}function Ud(e,t,n,r,i){if(!e){let e=t*Ld(i);return{m:i<.16?-(t-e)*.38:0,R:e}}let a=Vd(e,t,n);if(i>=a)return{m:0,R:t};let o=i/a,s=Rd(e.top,o),c=Rd(e.bot,o);return{m:(s+c)/2*t*r,R:(s-c)/2*t}}function Wd(e,t){if(!e.hump)return 0;let n=e.hump.end,r=Math.min(1,Math.max(0,(t-.005)/.09)),i=1-Math.min(1,Math.max(0,(t-(n-.1))/.1));return e.hump.h*r*r*(3-2*r)*i*i*(3-2*i)}function Gd(e){let t=e.deck??1,n=qd(e,Hf),r=qd(e,Xu),i=ad(e.af);return a=>{let o=Math.min(1,Math.max(0,(a.z+e.L/2)/e.L)),s=Hd(e,o),c=Math.min(1,Math.max(-1,(a.y-s.y)/Math.max(s.R*t,.05))),[l,u]=o<.5?n:r;return[l,od(u,sd(i,a.x<0?`L`:`R`,o)),c,o]}}var Kd=1.85;function qd(e,t){let n=Hd(e,t).R*(e.deck??1),r=Math.max(-.9,(Kf(e).y-Hd(e,t).y)/n);return[r,Math.min(.95,r+Kd/n)]}function Jd(e,t,n,r=0){let i=Hd(e,t),a=e.deck??1,o=Math.cos(n),s=Math.sin(n),c=o>0?Wd(e,t)*o**1.4:0;return Q((i.W+r)*s,i.y+(i.R+r)*o*a+c,-e.L/2+t*e.L)}function Yd(e,t,n){let r=.001,i=Jd(e,t,n),a=Md(Jd(e,Math.min(1,t+r),n),Jd(e,Math.max(0,t-r),n)),o=Md(Jd(e,t,n+r),Jd(e,t,n-r)),s=Nd(Q(a.y*o.z-a.z*o.y,a.z*o.x-a.x*o.z,a.x*o.y-a.y*o.x)),c=Hd(e,t).y;return s.x*i.x+s.y*(i.y-c)<0&&t>.002&&t<.998&&(s=Pd(s,-1)),s}function Xd(e,t,n,r,i,a,o,s=1,c=1){for(let l=0;l<s;l++)for(let u=0;u<c;u++){let d=Fd(n,r,l/s),f=Fd(n,r,(l+1)/s),p=Fd(i,a,u/c),m=Fd(i,a,(u+1)/c),h=[Jd(t,d,p,o),Jd(t,f,p,o),Jd(t,f,m,o),Jd(t,d,m,o)],g=[Yd(t,d,p),Yd(t,f,p),Yd(t,f,m),Yd(t,d,m)];e.triS(h[0],h[1],h[2],g[0],g[1],g[2]),e.triS(h[0],h[2],h[3],g[0],g[2],g[3])}}function Zd(e,t,n,r,i,a){let o=(e,t)=>[Fd(Fd(n[0][0],n[1][0],e),Fd(n[3][0],n[2][0],e),t),Fd(Fd(n[0][1],n[1][1],e),Fd(n[3][1],n[2][1],e),t)];for(let n=0;n<i;n++)for(let s=0;s<a;s++){let c=[o(s/a,n/i),o((s+1)/a,n/i),o((s+1)/a,(n+1)/i),o(s/a,(n+1)/i)],l=c.map(([e,n])=>Jd(t,e,n,r)),u=c.map(([e,n])=>Yd(t,e,n));e.triS(l[0],l[1],l[2],u[0],u[1],u[2]),e.triS(l[0],l[2],l[3],u[0],u[2],u[3])}}function Qd(e,t,n){let r=e.reduce((e,t)=>e+t[0],0)/e.length,i=e.reduce((e,t)=>e+t[1],0)/e.length;return e.map(([e,a])=>[e+Math.sign(e-r)*t,a<.08?0:a+Math.sign(a-i)*n])}function $d(e,t){return t>0?e:e.map(([e,t])=>[e,Math.PI*2-t]).reverse()}var ef=[0,.006,.016,.03,.05,.075,.1,.13,.16,.2,.25,.3,.35,.4,.48,.56,.66,.72,.78,.84,.9,.95,.985,1],tf=[0,.012,.035,.07,.12,.18,.26,.36,.5,.66,.75,.84,.92,.97,1],nf=[0,.016,.05,.1,.16,.3,.66,.78,.9,1],rf=[0,.015,.04,.075,.12,.17,.23,.3,.38,.47,.57,.68,.8,.9,1],af=[0,.03,.08,.15,.25,.4,.6,.8,1],of=[0,.06,.16,.32,.55,1];function sf(e,t){let n=t===`near`?ef:t===`mid`?tf:nf;if(!e.nose)return n;let r=Vd(e.nose,e.r,e.L);return[...(t===`near`?rf:t===`mid`?af:of).map(e=>e*r),...n.filter(e=>e>r+.01)]}function cf(e,t,n){let r=n===`near`,i=r?24:n===`mid`?16:10,a=sf(t,n),o=[],s=[];for(let e of a){let n=[],r=[];for(let a=0;a<=i;a++){let o=a/i*Math.PI*2;n.push(Jd(t,e,o)),r.push(Yd(t,e,o))}o.push(n),s.push(r)}let c=Gd(t);e.color(0xffffff).painted(md.skin,c);for(let t=0;t+1<a.length;t++)for(let n=0;n<i;n++){let r=o[t][n],i=o[t+1][n],a=o[t+1][n+1],c=o[t][n+1];e.triS(r,i,a,s[t][n],s[t+1][n],s[t+1][n+1]),e.triS(r,a,c,s[t][n],s[t+1][n+1],s[t][n+1])}let l=Jd(t,0,0,-t.r*.06),u=Jd(t,1,0,-t.r*.12);for(let t=0;t<i;t++)e.tri(l,o[0][t],o[0][t+1],Q(0,0,-1));e.painted(md.none).color(6975864);for(let t=0;t<i;t++)e.tri(u,o[a.length-1][t],o[a.length-1][t+1],Q(0,0,1));let d=t.deck??1,f=Math.acos(.3/d),p=.19/t.r,m=t.flightDeck??`airbus`,h=t.nose?Vd(t.nose,t.r,t.L)/.16*(t.nose.paneAt??1):1,g=e=>e.map(([e,t])=>[e*h,t]),_=fd[m].map(g),v=pd.map(g),y=Math.max(.008,t.r*.005),b=y*2;for(let i of[1,-1]){let a=e=>i>0?e:Math.PI*2-e;if(n===`mid`){if(e.finish(ud.paint).color(1448220),m===`a350`)for(let n of v)Zd(e,t,$d(n,i),y*2,2,3);for(let n of _)Zd(e,t,$d(Qd(n,.0016,.03),i),y*2.5,2,3);e.finish(ud.glass).color(bd);for(let n of _)Zd(e,t,$d(n,i),y*3.5,2,m===`light`?4:3);e.finish(ud.cabin).color(bd);let n=p*(t.noseProp?.8:.5),r=i>0?[a(f-n),a(f+n)]:[a(f+n),a(f-n)];if(Xd(e,t,t.noseProp?.24:.13,t.noseProp?.46:.8,r[0],r[1],.07,6,1),t.decks===2){let r=Math.acos(.72),o=i>0?[a(r-n),a(r+n)]:[a(r+n),a(r-n)];Xd(e,t,.12,.74,o[0],o[1],.07,6,1)}e.finish(ud.paint)}else if(r){if(e.finish(ud.paint).color(1448220),m===`a350`)for(let n of v)Zd(e,t,$d(n,i),y*.6,3,6);for(let n of _)Zd(e,t,$d(Qd(n,.0016,.03),i),y,4,6);e.finish(ud.glass).color(bd);for(let n of _)Zd(e,t,$d(n,i),b,5,m===`light`?10:8);e.finish(ud.cabin).color(bd);let n=t.decks??1;for(let r=0;r<n;r++){let n=r===0?f:Math.acos(.72),o=t.noseProp?.24:r===0?.13:.12,s=t.noseProp?.46:r===0?.8:.74,c=t.noseProp?2:Math.round((s-o)*t.L/.55),l=t.noseProp?.2*(s-o):.24/t.L*.5;for(let r=0;r<c;r++){let u=o+(r+.5)/c*(s-o),d=i>0?[a(n-p),a(n+p)]:[a(n+p),a(n-p)];Xd(e,t,u-l,u+l,d[0],d[1],.05)}}e.finish(ud.paint)}else{e.finish(ud.cabin).color(bd);let n=i>0?[a(f-p*.8),a(f+p*.8)]:[a(f+p*.8),a(f-p*.8)];if(Xd(e,t,t.noseProp?.24:.13,t.noseProp?.46:.8,n[0],n[1],.09,4,1),t.decks===2){let n=i>0?[a(Math.acos(.72)-p),a(Math.acos(.72)+p)]:[a(Math.acos(.72)+p),a(Math.acos(.72)-p)];Xd(e,t,.12,.74,n[0],n[1],.09,4,1)}e.finish(ud.glass);for(let n of _.slice(0,2))Zd(e,t,$d(n,i),.06,1,2);e.finish(ud.paint)}}e.color(gd)}var lf=[[0,0,0],[.12,.42,.3],[.35,.55,.42],[.7,.3,.18],[1,.03,0]],uf=.7;function df(e,t,n){let r=1;for(;r<lf.length-1&&t>lf[r][0];)r++;let[i,a,o]=lf[r-1],[s,c,l]=lf[r],u=(t-i)/(s-i),d=n?Fd(a,c,u):-Fd(o,l,u);return Q(e.le.x,e.le.y+d*e.t,e.le.z+t*e.chord)}function ff(e,t,n,r){let i=e.span/2,a=e.deck??1,o=e.r*.55,s=e.cy+e.wingY*e.r*a,c=-e.L/2+e.wingAt*e.L,l=Math.tan(e.dihedral*Math.PI/180)*(i-o),u=Math.tan(e.sweep*Math.PI/180)*(i-o),d=.33,f;if(r){let t=Math.max(e.tipChord*1.3,e.rootChord-d*u);f=n<d?Fd(e.rootChord,t,n/d):Fd(t,e.tipChord,(n-d)/.6699999999999999)}else f=Fd(e.rootChord,e.tipChord,n);let p=Fd(Math.max(.25,e.rootChord*.12),Math.max(.1,e.tipChord*.1),n);return{le:Q(t*Fd(o,i,n),s+l*n,c+u*n),chord:f,t:p}}var pf=.12;function mf(e,t,n,r,i=!1){let a=r>=1?[0,pf,.35,.7,1]:[0,pf,.35,r],o=Q((t.le.x+n.le.x)/2,(t.le.y+n.le.y)/2,(t.le.z+t.chord*.35+n.le.z+n.chord*.35)/2);for(let r=+!!i;r+1<a.length;r++)for(let i of[!0,!1])e.quad(df(t,a[r],i),df(n,a[r],i),df(n,a[r+1],i),df(t,a[r+1],i),o,!0);i&&e.color(vd).quad(df(t,pf,!0),df(n,pf,!0),df(n,pf,!1),df(t,pf,!1),Q(0,0,-1)).color(_d),r<1&&e.quad(df(t,r,!0),df(n,r,!0),df(n,r,!1),df(t,r,!1),Q(0,0,1))}function hf(e,t,n,r){if(r){let r=df(t,pf,!1),i=Nd(Md(df(n,pf,!1),r));i.x>0&&(i=Pd(i,-1)),e.part(cd.slat,r,Pd(i,.36),.1*(t.chord+n.chord)*.5)}let i=Q((t.le.x+n.le.x)/2,(t.le.y+n.le.y)/2,(t.le.z+t.chord*.06+n.le.z+n.chord*.06)/2);for(let r of[!0,!1])e.quad(df(t,0,r),df(n,0,r),df(n,pf,r),df(t,pf,r),i,!0);if(r){e.quad(df(t,pf,!0),df(n,pf,!0),df(n,pf,!1),df(t,pf,!1),Q(0,0,1));let r=Math.sign(n.le.x-t.le.x)||1;gf(e,t,0,pf,Q(-r,0,0)),gf(e,n,0,pf,Q(r,0,0)),e.fixed()}}function gf(e,t,n,r,i){let a=[n,...lf.map(e=>e[0]).filter(e=>e>n&&e<r),r];for(let n=0;n+1<a.length;n++)e.quad(df(t,a[n],!0),df(t,a[n+1],!0),df(t,a[n+1],!1),df(t,a[n],!1),i)}function _f(e,t,n,r){let i=r!==`fixed`;if(i){let i=Q(t.le.x,t.le.y,t.le.z+t.chord*uf),a=Nd(Md(Q(n.le.x,n.le.y,n.le.z+n.chord*uf),i));a.x<0&&(a=Pd(a,-1)),r===`flap`?e.part(cd.flap,i,Pd(a,.62),.1*(t.chord+n.chord)*.5):e.part(cd.aileron,i,Pd(a,.35))}let a=Q((t.le.x+n.le.x)/2,(t.le.y+n.le.y)/2,(t.le.z+t.chord*.85+n.le.z+n.chord*.85)/2);for(let r of[!0,!1])e.quad(df(t,uf,r),df(n,uf,r),df(n,1,r),df(t,1,r),a,!0);e.quad(df(t,uf,!0),df(n,uf,!0),df(n,uf,!1),df(t,uf,!1),Q(0,0,-1)),i&&(gf(e,t,uf,1,Q(-Math.sign(t.le.x),0,0)),gf(e,n,uf,1,Q(Math.sign(t.le.x),0,0))),e.fixed()}function vf(e,t,n){let r=.46,i=.6849999999999999,a=df(t,r,!0),o=df(n,r,!0),s=df(n,i,!0),c=df(t,i,!0);for(let e of[a,o,s,c])e.y+=.035;let l=Nd(Md(o,a));l.x>0&&(l=Pd(l,-1)),e.part(cd.spoiler,a,Pd(l,.85)),e.color(vd).quad(a,o,s,c,Q(0,1,0)),e.quad(a,o,s,c,Q(0,-1,0)),e.fixed().color(_d)}function yf(e,t,n,r,i,a,o,s){let c=(e,t)=>s===`y`?Q(e.x,e.y+t,e.z):Q(e.x+t,e.y,e.z),l=t,u=Q(t.x,t.y,t.z+n),d=r,f=Q(r.x,r.y,r.z+i),p=Q(t.x,t.y,t.z+n*.3),m=Q(r.x,r.y,r.z+i*.3),h=c(p,a/2),g=c(p,-a/2),_=c(m,o/2),v=c(m,-o/2),y=Q((t.x+r.x)/2,(t.y+r.y)/2,(t.z+n/2+r.z+i/2)/2);e.quad(l,d,_,h,y,!0),e.quad(h,_,f,u,y,!0),e.quad(l,d,v,g,y,!0),e.quad(g,v,f,u,y,!0),e.tri(d,_,f,y,!0),e.tri(d,v,f,y,!0)}function bf(e,t,n,r,i,a,o,s,c,l,u){let d=(e,t)=>s===`y`?Q(e.x,e.y+t,e.z):Q(e.x+t,e.y,e.z),f=(e,t,n)=>Q(e.x,e.y,e.z+t*n),p=(e,t)=>t<=.3?e:e*(1-t)/.7,m=t,h=r,g=d(f(t,n,.3),a/2),_=d(f(t,n,.3),-a/2),v=d(f(r,i,.3),o/2),y=d(f(r,i,.3),-o/2),b=d(f(t,n,c.f),p(a,c.f)/2),x=d(f(t,n,c.f),-p(a,c.f)/2),S=d(f(r,i,c.f),p(o,c.f)/2),C=d(f(r,i,c.f),-p(o,c.f)/2),w=f(t,n,1),T=f(r,i,1),E=Q((t.x+r.x)/2,(t.y+r.y)/2,(t.z+n*.3+r.z+i*.3)/2);e.quad(m,h,v,g,E,!0),e.quad(m,h,y,_,E,!0),e.quad(g,v,S,b,E,!0),e.quad(_,y,C,x,E,!0);let D=Q(0,0,1);e.quad(b,S,C,x,D),u&&(e.tri(h,v,y,E,!0),e.quad(v,S,C,y,E,!0)),l&&(e.tri(m,g,_,E,!0),e.quad(g,b,x,_,E,!0)),e.part(c.kind,c.pivot,c.axis);let O=Q((w.x+T.x+b.x+S.x)/4,(w.y+T.y+b.y+S.y+x.y+C.y)/6,(w.z+T.z+b.z+S.z)/4),k=s===`y`?Q(O.x,(b.y+x.y+S.y+C.y)/4,O.z):Q((b.x+x.x+S.x+C.x)/4,O.y,O.z);e.quad(b,S,T,w,k,!0),e.quad(x,C,T,w,k,!0),e.quad(b,S,C,x,Q(0,0,-1)),u&&e.tri(S,C,T,k,!0),l&&e.tri(b,x,w,k,!0),e.fixed()}function xf(e,t,n){let r=t.sweep>15,i=!t.props&&!t.noseProp,a=[];for(let o of[-1,1]){let s=e=>ff(t,o,e,r);if(e.color(_d),!n)mf(e,s(0),s(r?.33:.5),1),mf(e,s(r?.33:.5),s(1),1);else{let n=r?[0,.33,.72,1]:[0,.5,.75,1],a=i&&r;for(let t=0;t+1<n.length;t++)mf(e,s(n[t]),s(n[t+1]),uf,a),e.color(t<2?_d:vd),_f(e,s(n[t]+(t===0?.02:.004)),s(n[t+1]-.004),t<2?`flap`:`aileron`),e.color(_d);if(a){let n=t.span/2,r=t.r*.55,i=t.engines.filter(e=>e.at!==`rear`).map(e=>(e.at*n-r)/(n-r)),a=[0,.05,...i.flatMap(e=>[e-.03,e+.03]),1].sort((e,t)=>e-t);for(let t=0;t+1<a.length;t++){let n=a[t],r=a[t+1];if(t===0||i.some(e=>Math.abs((n+r)/2-e)<.031)){hf(e,s(n),s(r),!1);continue}let o=Math.max(1,Math.ceil((r-n)/.2));for(let t=0;t<o;t++){let i=n+(r-n)*t/o,a=n+(r-n)*(t+1)/o;hf(e,s(i+.003),s(a-.003),!0)}}}if(i){let t=r?[.07,.2,.33,.47,.6,.7]:[.1,.3,.5];for(let n=0;n+1<t.length;n++)vf(e,s(t[n]+.006),s(t[n+1]-.006))}}gf(e,s(1),0,1,Q(o,0,0)),a.push(s(1));let c=s(1),l=t.span/2;if(e.color(0xffffff).painted(md.winglet),t.tip===`sharklet`||t.tip===`winglet`){let n=t.span*(t.tip===`sharklet`?t.span>50?.056:.068:.06),r=Q(c.le.x,c.le.y,c.le.z+c.chord*.05);yf(e,r,c.chord*.9,Q(o*(l+n*.12),r.y+n,r.z+c.chord*.75+n*.35),c.chord*.38,.14,.06,`x`)}else if(t.tip===`fence`){let t=1.3,n=Q(c.le.x+o*.05,c.le.y,c.le.z-c.chord*.1);yf(e,n,+c.chord,Q(n.x,n.y+t,n.z+c.chord*.45),c.chord*.45,.12,.06,`x`),yf(e,n,c.chord*.9,Q(n.x,n.y-t*.6,n.z+c.chord*.4),c.chord*.4,.12,.06,`x`)}else if(t.tip===`blended`||t.tip===`split`){let n=t.span*.07,r=Q(c.le.x,c.le.y,c.le.z+c.chord*.02),i=Q(o*(l+n*.16),r.y+n*.22,r.z+c.chord*.3);yf(e,r,c.chord*.96,i,c.chord*.66,.16,.1,`x`),yf(e,i,c.chord*.66,Q(o*(l+n*.28),r.y+n,i.z+n*.62),c.chord*.24,.1,.05,`x`),t.tip===`split`&&yf(e,Q(r.x,r.y-.05,r.z+c.chord*.2),c.chord*.6,Q(o*(l+n*.12),r.y-n*.42,r.z+c.chord*.2+n*.18),c.chord*.18,.1,.04,`x`)}else if(t.tip===`curved`){e.color(_d).painted(md.none);let r=t.span*.04,i=Q(c.le.x,c.le.y,c.le.z),a=c.chord,s=n?4:2;for(let t=1;t<=s;t++){let n=t/s*(Math.PI/2)*.8,u=Q(o*(l+r*.75*Math.sin(n)),c.le.y+r*(1-Math.cos(n)),c.le.z+c.chord*.4*(t/s)+r*.8*(t/s)**2),d=c.chord*Fd(1,.3,t/s);yf(e,i,a,u,d,t===1?c.t*.8:.1,.07,t===1?`y`:`x`),i=u,a=d}}else if(t.tip===`raked`){e.color(_d).painted(md.none);let n=t.span*.035;yf(e,Q(c.le.x,c.le.y,c.le.z),c.chord,Q(o*(l+n),c.le.y+.3,c.le.z+c.chord*1.05),c.chord*.18,c.t*.8,.05,`y`)}e.painted(md.none)}return{tip:a}}function Sf(e,t,r,i,a=!1){for(let o=0;o+1<r.length;o++){let[s,c]=r[o],[l,u]=r[o+1],d=l-s,f=u-c,p=n(d,f)||1,m=d/p*(a?-1:1),h=-f/p*(a?-1:1);for(let n=0;n<i;n++){let r=n/i*Math.PI*2,a=(n+1)/i*Math.PI*2,o=(e,n,r)=>Q(t.x+Math.sin(r)*e,t.y+Math.cos(r)*e,t.z+n),d=e=>Q(Math.sin(e)*m,Math.cos(e)*m,h);e.triS(o(c,s,r),o(u,l,r),o(u,l,a),d(r),d(r),d(a)),e.triS(o(c,s,r),o(u,l,a),o(c,s,a),d(r),d(a),d(a))}}}function Cf(e,t,n,r,i=!1){for(let a=0;a<r;a++){let o=a/r*Math.PI*2,s=(a+1)/r*Math.PI*2;e.tri(t,Q(t.x+Math.sin(o)*n,t.y+Math.cos(o)*n,t.z),Q(t.x+Math.sin(s)*n,t.y+Math.cos(s)*n,t.z),Q(0,0,i?1:-1))}}function wf(e,t,n,r,i,a,o,s,c,l){e.rotors.push({x:t.x,y:t.y,z:t.z,r0:r,r1:i,prop:l}),e.part(cd.blades,t,Q(0,0,1)),e.color(o);for(let o=0;o<n;o++){let s=o/n*Math.PI*2,c=(e,n,r)=>Q(t.x+Math.sin(s+n)*e,t.y+Math.cos(s+n)*e,t.z+r),l=a/r,u=a*.8/i,d=[c(r,-l,-a*.25),c(i,-u+.06,-a*.1),c(i,u+.06,a*.1),c(r,l,a*.25)];e.quad(d[0],d[1],d[2],d[3],Q(0,0,-1)),e.quad(d[0],d[1],d[2],d[3],Q(0,0,1))}e.part(cd.fan,t,Q(0,0,1));let u=Q(t.x,t.y,t.z-c);for(let n=0;n<8;n++){let r=n/8*Math.PI*2,i=(n+1)/8*Math.PI*2;e.color(n===0?0xf2f4f6:4014922);let a=Q(t.x+Math.sin(r)*s,t.y+Math.cos(r)*s,t.z),o=Q(t.x+Math.sin(i)*s,t.y+Math.cos(i)*s,t.z),l=Nd(Q(Math.sin(r),Math.cos(r),-s/c)),d=Nd(Q(Math.sin(i),Math.cos(i),-s/c));e.triS(u,a,o,Q(0,0,-1),l,d)}e.fixed()}function Tf(e,t,n,r,i){let a=i===`near`,o=a?16:i===`mid`?12:8,s=e=>e*r;i===`far`?(e.color(Dd),Sf(e,t,[[s(0),n*.9],[s(.06),n]],o),e.color(0xffffff).painted(md.engine),Sf(e,t,[[s(.06),n],[s(.45),n],[s(.72),n*.86]],o),e.painted(md.none).color(Od),Sf(e,t,[[s(.72),n*.6],[s(.95),n*.4]],o),e.color(yd),Cf(e,Q(t.x,t.y,t.z+s(.03)),n*.88,o)):(e.color(2896440),Sf(e,t,[[s(0),n*.87],[s(.1),n*.8]],o,!0),e.color(Dd),Sf(e,t,[[s(0),n*.87],[s(.015),n*.955],[s(.055),n]],o),e.color(0xffffff).painted(md.engine),Sf(e,t,[[s(.055),n],[s(.28),+n],[s(.5),n*.965]],o),e.painted(md.none).color(2501424),Sf(e,t,[[s(.49),n*.935],[s(.63),n*.905]],o),e.part(cd.sleeve,t,Q(0,0,0),r*.16).color(0xffffff).painted(md.engine),Sf(e,t,[[s(.5),n*.965],[s(.66),n*.9],[s(.72),n*.83]],o),e.painted(md.none).color(2304045),Sf(e,t,[[s(.72),n*.83],[s(.72),n*.62]],o),e.fixed(),e.color(Od),Sf(e,t,[[s(.72),n*.62],[s(.86),n*.55],[s(.94),n*.46]],o),e.color(2304045),Sf(e,t,[[s(.94),n*.46],[s(.94),n*.32]],o),e.color(7041400),Sf(e,t,[[s(.94),n*.32],[s(1.05),n*.07]],o),e.color(1909286),Cf(e,Q(t.x,t.y,t.z+s(.105)),n*.82,o),wf(e,Q(t.x,t.y,t.z+s(.095)),a?18:0,n*.24,n*.8,n*.07,9344412,n*.26,s(.07),!1))}function Ef(e,t,n,r,i,a,o){let s=i===`near`?12:i===`mid`?10:8;if(e.color(0xffffff).painted(md.engine),Sf(e,t,[[0,n*.45],[r*.12,n*.8],[r*.4,n*.85],[r,n*.45]],s),e.painted(md.none),i!==`far`)wf(e,Q(t.x,t.y,t.z-.05),o,n*.3,a,.16,kd,n*.42,.7,!0);else{e.part(cd.fan,Q(t.x,t.y,t.z),Q(0,0,1)).color(kd);for(let n=0;n<3;n++){let r=n/3*Math.PI,i=Math.sin(r)*a,o=Math.cos(r)*a,s=.16,c=[Q(t.x-i-Math.cos(r)*s,t.y-o+Math.sin(r)*s,t.z-.1),Q(t.x+i-Math.cos(r)*s,t.y+o+Math.sin(r)*s,t.z-.1),Q(t.x+i+Math.cos(r)*s,t.y+o-Math.sin(r)*s,t.z-.1),Q(t.x-i+Math.cos(r)*s,t.y-o-Math.sin(r)*s,t.z-.1)];e.quad(c[0],c[1],c[2],c[3],Q(0,0,-1)),e.quad(c[0],c[1],c[2],c[3],Q(0,0,1))}e.fixed()}}function Df(e,t,n,r){let i=new wa(t,e,n,r,1,!1);return i.rotateX(Math.PI/2),i}function Of(e,t,n,r,i,a){let o=new wa(n,r,i,a,1,!0);o.rotateZ(Math.PI/2),e.geometry(o,t)}function kf(e,t,n,r){let i=n*.74;if(e.finish(ud.rubber),r!==`near`){let a=new wa(n,n,i,r===`mid`?8:6,1,!1);a.rotateZ(Math.PI/2),e.color(Cd).geometry(a,t),e.finish(ud.paint);return}e.color(wd),Of(e,t,n,n,i*.8,16),e.color(Cd),Of(e,Q(t.x-i*.45,t.y,t.z),n*.92,n,i*.1,16),Of(e,Q(t.x+i*.45,t.y,t.z),n,n*.92,i*.1,16);let a=n*.6;for(let r of[-1,1]){let o=t.x+r*i*.5;for(let i=0;i<16;i++){let s=i/16*Math.PI*2,c=(i+1)/16*Math.PI*2,l=(e,n)=>Q(o,t.y+Math.cos(n)*e,t.z+Math.sin(n)*e);e.quad(l(a,s),l(n*.92,s),l(n*.92,c),l(a,c),Q(r,0,0))}}e.finish(ud.paint).color(Ed),Of(e,Q(t.x-i*.46,t.y,t.z),a,a,i*.08,12),Of(e,Q(t.x+i*.46,t.y,t.z),a,a,i*.08,12);for(let n of[-1,1]){let r=t.x+n*i*.42,o=Q(r+n*.01,t.y,t.z);for(let i=0;i<10;i++){let s=i/10*Math.PI*2,c=(i+1)/10*Math.PI*2;e.color(i%2?Ed:Td).tri(o,Q(r,t.y+Math.cos(s)*a,t.z+Math.sin(s)*a),Q(r,t.y+Math.cos(c)*a,t.z+Math.sin(c)*a),Q(n,0,0))}}}function Af(e,t,n,r,i,a){let o=new K(n.x-t.x,n.y-t.y,n.z-t.z),s=o.length();if(s<.001)return;let c=new wa(i,r,s,a);c.applyQuaternion(new Wt().setFromUnitVectors(new K(0,1,0),o.normalize())),e.geometry(c,Q((t.x+n.x)/2,(t.y+n.y)/2,(t.z+n.z)/2))}function jf(e,t,n,r){e.part(cd.detail).painted(md.none);let i=t.L>50?1.3:t.L<30?.8:1;if(r&&n){let r=t.span/2,i=t.r*.55,a=t.engines.filter(e=>e.at!==`rear`).map(e=>(e.at*r-i)/(r-i)),o=t.L>50?[.14,.3,.46,.62]:[.18,.42,.62];for(let r of[-1,1])for(let i of o){if(a.some(e=>Math.abs(e-i)<.06))continue;let o=ff(t,r,i,n),s=.1+o.chord*.016,c=.08+o.chord*.009,l=o.chord*.32+.2,u=new ho(1,10,6);u.scale(c,s,l),e.color(vd).geometry(u,Q(o.le.x,o.le.y-o.t*.4-s*.45,o.le.z+o.chord*.92))}}e.color(0xd9dde1);let a=(n,r,a)=>{let o=Jd(t,n,r?0:Math.PI,-.02),s=r?1:-1;yf(e,o,.5*i,Q(o.x,o.y+s*a*i,o.z+.32*i),.22*i,.06,.03,`x`)};if(a(.24,!0,.42),a(.4,!0,.3),a(.3,!1,.36),a(.52,!1,.28),t.nose){let n=Vd(t.nose,t.r,t.L);e.color(Od);for(let r of[-1,1]){let i=n*.62,a=r>0?1.95:Math.PI*2-1.95,o=Jd(t,i,a,-.01),s=Yd(t,i,a),c=Q(o.x+s.x*.14,o.y+s.y*.14,o.z+s.z*.14);Af(e,o,c,.03,.022,5),Af(e,c,Q(c.x,c.y,c.z-.26),.018,.014,5)}}e.color(gd).fixed()}function Mf(e,t){let n=Math.PI/2;return e===`fwd`?Q(n,0,0):e===`aft`?Q(-n,0,0):Q(0,0,t>0?-n:n)}function Nf(e,t){return e>=4?t*2.2*(e/2-1)+t*2:t*2}function Pf(e,t,n,r){let i=n===`near`,a=Q(t.x,t.top,t.z),o=t.top-t.wr,s=Math.max(.05,t.wr*.22);r||e.part(cd.gear,a,t.axis);let c=t.nose?ld.nose|ld.steer:ld.main;if(t.nose&&e.spin(ld.steer,0,t.z),e.color(xd),t.rootX!==void 0)Af(e,Q(t.rootX,t.top,t.z),Q(t.x,t.wr,t.z),s*.7,s*.7,i?6:4);else if(!i)e.geometry(new wa(s,s*1.1,o,5),Q(t.x,t.wr+o/2,t.z));else{let n=t.wr+o*.38;e.geometry(new wa(s*1.05,s*1.12,t.top-n,8),Q(t.x,(t.top+n)/2,t.z)),e.finish(ud.chrome).color(Sd).geometry(new wa(s*.72,s*.72,n-t.wr+.05,8),Q(t.x,(n+t.wr)/2,t.z)),e.finish(ud.paint).color(xd)}!r&&t.level&&e.part(cd.gear,a,t.axis,o);let l=t.wr*.85,u=0,d=r=>{e.spin(c,r.y,r.z),kf(e,r,t.wr,n),e.spin(t.nose?ld.steer:ld.none,0,t.z)};if(t.wheels===1)d(Q(t.x,t.wr,t.z)),u=1;else if(t.wheels===2)d(Q(t.x-l,t.wr,t.z)),d(Q(t.x+l,t.wr,t.z)),u=2;else{let n=t.wheels/2,r=t.wr*2.2;e.color(xd).geometry(Df(s*.8,s*.8,r*(n-1)+t.wr,i?6:4),Q(t.x,t.wr,t.z));for(let e=0;e<n;e++){let i=t.z+(e-(n-1)/2)*r;d(Q(t.x-l,t.wr,i)),d(Q(t.x+l,t.wr,i)),u+=2}}if(e.spin(ld.none),n!==`far`&&t.legDoor){r||e.part(cd.gear,a,t.axis);let n=t.x+t.legDoor*(l+t.wr*.5),i=t.z-t.wr*1.1,o=t.z+t.wr*1.1;e.color(gd).quad(Q(n,t.top-.1,i),Q(n,t.top-.1,o),Q(n,t.wr*1.6,o),Q(n,t.wr*1.6,i),Q(t.legDoor,0,0)),e.quad(Q(n,t.top-.1,i),Q(n,t.top-.1,o),Q(n,t.wr*1.6,o),Q(n,t.wr*1.6,i),Q(-t.legDoor,0,0))}return e.fixed(),u}function Ff(e,t,n,r,i,a){let o=Q(0,0,n>t?-1.45:1.45);e.part(cd.door,Q(t,r,i),o).color(If);let s=[Q(t,r,i),Q(n,r,i),Q(n,r,a),Q(t,r,a)];e.quad(s[0],s[1],s[2],s[3],Q(0,-1,0)),e.quad(s[0],s[1],s[2],s[3],Q(0,1,0)),e.fixed()}var If=0xc9d0d6;function Lf(e,t,n,r,i,a){Ff(e,t+n,t+.04,r,i,a),Ff(e,t-n,t-.04,r,i,a)}function Rf(e,t,n,r,i){let a=hd[e.cls],o=t/a.span,s=n/a.L,c=a.deck??1,l=e.fuselage/2,u=Ud(i,l,n,c,Hf),d=(e.sill===void 0?e.belly??a.cy-a.r*c:e.sill+Gf(u.R,c)-u.m-l*c)+l*c,f=d+l*.75*c;return{...a,L:n,span:t,r:l,cy:d,hump:a.hump?{end:a.hump.end,h:a.hump.h*s}:void 0,wingY:e.lowWing?-.6:a.wingY,wingAt:e.wingAt??a.wingAt,tip:e.tip??a.tip,rootChord:a.rootChord*o,tipChord:a.tipChord*o,finH:Math.max(a.finH*s*.5,e.height-f),finChord:a.finChord*Math.sqrt(o*s),hsSpan:a.hsSpan*o,hsChord:a.hsChord*Math.sqrt(o*s),ttail:e.ttail||a.ttail,engines:a.noseProp?[]:a.engines.map(t=>({at:t.at,r:e.nacelle[0]/2,len:e.nacelle[1]})),mainWheels:e.main.wheels,bodyGear:e.body?.wheels,af:e,propR:e.prop?e.prop[0]/2:void 0,blades:e.prop?.[1],flightDeck:r??dd(null,e.cls),nose:i}}function zf(e,t,n,r,i,a){let o=a===`near`,s=a!==`far`,c=.42;e.color(0xffffff).painted(md.tail,e=>{let a=(e.y-n)/t.finH,o=r+i*a,s=t.finChord*Fd(1,c,Math.min(1,Math.max(0,a)));return[(e.z-o)/Math.max(s,.1),a,0,1]});let l=o?4:2,u=Math.max(.15,t.finChord*.09),d=Math.max(.08,t.finChord*.05),f=.7,p=Q(0,n,r+t.finChord*f),m=Q(0,n+t.finH,r+i+t.finChord*c*f),h={f,kind:cd.rudder,pivot:p,axis:Pd(Nd(Md(m,p)),.5)};for(let a=0;a<l;a++){let o=a/l,f=(a+1)/l,p=Q(0,n+t.finH*o,r+i*o),m=Q(0,n+t.finH*f,r+i*f);s?bf(e,p,t.finChord*Fd(1,c,o),m,t.finChord*Fd(1,c,f),Fd(u,d,o),Fd(u,d,f),`x`,h,a===0,a===l-1):yf(e,p,t.finChord*Fd(1,c,o),m,t.finChord*Fd(1,c,f),Fd(u,d,o),Fd(u,d,f),`x`)}!t.noseProp&&s&&yf(e,Q(0,n-.1,r-t.finChord*.35),t.finChord*.5,Q(0,n+t.finH*.12,r+t.finH*.12*Math.tan(60*Math.PI/180)),t.finChord*.2,.12,.06,`x`),e.painted(md.none)}function Bf(e,t){let n=e.getAttribute(`position`),r=e.getAttribute(`aExtra`),i=[t.strobeL,t.strobeR,t.strobeTail],a=[t.beaconTop,t.beaconBottom],o=(e,t,n,r,i)=>{let a=0;for(let o of r)a=Math.max(a,Math.exp(-Math.hypot(e-o.x,t-o.y,n-o.z)/i));return a};for(let e=0;e<n.count;e++){let t=n.getX(e),s=n.getY(e),c=n.getZ(e),l=Math.min(.99,o(t,s,c,i,2.2)),u=Math.floor(o(t,s,c,a,2.6)*63);r.setW(e,u+(l<.02?0:l))}}function Vf(e){let t=e.af,n={near:null,mid:null,far:null},r=[],i=e.deck??1,a=e.span/2,o=-e.L/2+e.wingAt*e.L,s=e.r*.55,c=e.sweep>15,l=!!t.fixed,u=!e.props&&!e.noseProp,d=e.cy-e.r*i,f=t.main.tyre/2,p=t.nose.tyre/2,m=t.main.track/2,{mainZ:h,noseZ:g}=rp(e),_=t=>ff(e,1,Math.min(1,Math.max(0,(Math.abs(t)-s)/(a-s))),c),v=(t,n)=>{let r=Hd(e,n);return r.y-r.R*Math.sqrt(Math.max(0,1-(t/r.W)**2))*i},y=!!e.props&&m>e.r*2,b=e.noseProp?e.wingY>0?d+.12:_(m).le.y:e.props?y?_(m).le.y-.35:d+e.r*.35:_(m).le.y+_(m).t*.2,x=b-f,S=t.main.fold,C=S===`in`?Math.max(f*1.1,m-x):m,w=Math.max(e.r*.86,C+f*.85),T=e.r*.42,E=d+e.r*.36,D=o+e.rootChord*.5,O=Math.max(e.rootChord*.72,Math.abs(h-D)+Nf(t.main.wheels,f)*.6+.5),k=e=>E-T*Math.sqrt(Math.max(0,1-(e/w)**2)),A=(g+e.L/2)/e.L,j=v(0,A)+e.r*.25,M=[],N=[],P={mainLegs:0,mainWheels:0,noseWheels:0,engines:0},F=0,I=null;for(let ee of[`near`,`mid`,`far`]){let L=ee===`near`,te=ee!==`far`,R=new jd;cf(R,e,ee);let{tip:ne}=xf(R,e,te);if(u){let t=new ho(1,L?16:te?12:8,L?8:te?6:5);t.scale(w,T,O),R.color(0xffffff).painted(md.skin,Gd(e)).geometry(t,Q(0,E,D)).painted(md.none)}L&&!e.noseProp&&jf(R,e,c,u);let re=0;for(let t of e.engines)for(let n of[-1,1]){if(re++,t.at===`rear`){let r=e.L/2-e.L*.31,i=ip(e,t,n,c);Tf(R,i,t.r,t.len,ee),R.color(_d),yf(R,Q(n*e.r*.6,i.y,r+t.len*.25),t.len*.5,Q(n*(e.r+t.r*.2),i.y,r+t.len*.3),t.len*.4,.3,.3,`y`),L&&M.push(i);continue}let r=n*t.at*a,i=ff(e,n,(Math.abs(r)-s)/(a-s),c);if(e.props){let r=ip(e,t,n,c);Ef(R,r,t.r,t.len,ee,e.propR??t.r*3.2,e.blades??6),L&&M.push(r)}else{let a=ip(e,t,n,c);Tf(R,a,t.r,t.len,ee),R.color(_d);let o=a.y+t.r*.86;yf(R,Q(r,o,a.z+t.len*.22),t.len*.8,Q(r,Math.max(i.le.y+.05,o+.25),i.le.z-t.len*.05),t.len*.62,Math.max(.3,t.r*.28),Math.max(.25,t.r*.24),`x`),L&&M.push(a)}}if(e.noseProp){re=1;let t=Q(0,e.cy-e.r*.05,-e.L/2-.05);R.color(0xd8dde2).geometry(new ho(e.r*.3,8,6),t),wf(R,Q(t.x,t.y,t.z-.12),e.blades??2,e.r*.2,e.propR??e.r*2.6,.09,kd,e.r*.28,.25,!0)}L&&(P.engines=re);let ie=e.L/2-e.finChord*1.12,ae=e.cy+e.r*.75*i;F=ae+e.finH;let oe=Math.tan((e.props?30:40)*Math.PI/180)*e.finH;zf(R,e,ae,ie,oe,ee);let z=e.ttail?F-.2:e.cy+e.r*.25,se=e.ttail?ie+oe-e.hsChord*.15:e.L/2-e.hsChord*2.1,ce=Math.tan((e.props?8:30)*Math.PI/180)*e.hsSpan;R.color(_d);for(let t of[-1,1]){let n=Q(t*(e.ttail?.1:e.r*.4),z,se),r=Q(t*e.hsSpan,z+(e.ttail?0:e.hsSpan*.08),se+ce),i=Math.max(.12,e.hsChord*.1);if(!te){yf(R,n,e.hsChord,r,e.hsChord*.45,i,.08,`y`);continue}let a=.7,o=Q(n.x,n.y,n.z+e.hsChord*a),s=Nd(Md(Q(r.x,r.y,r.z+e.hsChord*.45*a),o));s.x<0&&(s=Pd(s,-1)),bf(R,n,e.hsChord,r,e.hsChord*.45,i,.08,`y`,{f:a,kind:cd.elevator,pivot:o,axis:Pd(s,.44)},!0,!0)}let le=Pf(R,{x:0,z:g,top:j,wr:p,wheels:t.nose.wheels,axis:Q(Math.PI/2,0,0),nose:!0},ee,l);L&&(P.noseWheels=le),te&&!l&&Lf(R,0,t.nose.wheels>1?p*.85+p*.5+.1:p*.6+.1,v(0,A)-.03,g-(j-p)-p*1.2,g+p*1.2);for(let n of[-1,1]){let r=n*m,i=Pf(R,{x:r,z:h,top:b,wr:f,wheels:t.main.wheels,axis:Mf(S,n),legDoor:u&&S===`in`?n:void 0,rootX:l&&e.wingY>0?n*e.r*.7:void 0,level:S!==`in`&&t.main.wheels>=4},ee,l);if(L&&(P.mainLegs++,P.mainWheels+=i,N.push(Q(r,.05,h))),e.props&&!l){let t=x+f*2.6,n=h+(S===`aft`?x/2:-x/2),i=new ho(1,L?12:te?8:6,L?6:te?5:4);i.scale(f*1.9,f*1.25,t/2+.4),y?R.color(0xffffff).painted(md.engine):R.color(0xffffff).painted(md.skin,Gd(e)),R.geometry(i,Q(r,b,n)).painted(md.none),te&&Lf(R,r,f*1.5,b-f*1.2,Math.min(h,h+(S===`aft`?1:-1)*x)-f*1.2,Math.max(h,h+(S===`aft`?1:-1)*x)+f*1.2)}else if(te&&u&&S===`in`){let r=Nf(t.main.wheels,f)/2+.25;if(t.openWells){let e=k(C)-.02,t=Q(n*C,e,h);R.part(cd.stowed,t);let r=new wa(f,f,.06,L?16:8);R.finish(ud.rubber).color(Cd).geometry(r,t).finish(ud.paint);let i=new wa(f*.55,f*.55,.08,L?12:6);R.color(Td).geometry(i,t),R.fixed()}else Ff(R,n*e.r*.1,n*(C+f*.9),k(C*.6)-.03,h-r,h+r)}}let ue=t.body;if(ue){let t=ue.tyre/2,n=h+ue.aft,r=(n+e.L/2)/e.L,a=v(0,r)+e.r*.55*i,o=ue.legs===1?[0]:[-ue.track/2,ue.track/2],s=a-t,c=ue.fold===`aft`?1:-1;for(let e of o){let i=Pf(R,{x:e,z:n,top:a,wr:t,wheels:ue.wheels,axis:Mf(ue.fold,1),level:ue.wheels>=4},ee,l);if(L&&(P.mainLegs++,P.mainWheels+=i,N.push(Q(e,.05,n))),te){let i=Nf(ue.wheels,t)/2+.2,a=Math.min(n-i,n+c*s-i),o=Math.max(n+i,n+c*s+i);Lf(R,e,(ue.wheels>1?t*.85:0)+t*.6+.1,v(Math.abs(e),r)-.03,a,o)}}}if(!I){let t=ne[1],n=e.r*1.25+.4,r=_(n),s=n+Math.max(.5,e.r*.35),c=_(s);I={navL:Q(-a-.2,t.le.y,t.le.z+t.chord*.1),navR:Q(a+.2,t.le.y,t.le.z+t.chord*.1),tail:Q(0,e.cy+e.r*.6,e.L/2+.3),strobeL:Q(-a-.25,t.le.y+.05,t.le.z+t.chord*.45),strobeR:Q(a+.25,t.le.y+.05,t.le.z+t.chord*.45),strobeTail:Q(0,e.cy+e.r*.6+.15,e.L/2+.35),beaconTop:Q(0,e.cy+e.r*i+.15,o+e.rootChord*.3),beaconBottom:Q(0,d-(u?T*.2:0)-.15,o),landingL:Q(-n,r.le.y-r.t*.25-.05,r.le.z-.15),landingR:Q(n,r.le.y-r.t*.25-.05,r.le.z-.15),turnoffL:Q(-s,c.le.y-c.t*.25-.05,c.le.z-.15),turnoffR:Q(s,c.le.y-c.t*.25-.05,c.le.z-.15),taxi:Q(0,p*2+Math.max(.25,(j-p*2)*.3),g-p-.15)}}let de=R.build();Bf(de,I),L&&(r=R.rotors),n[ee]=de}return{near:n.near,mid:n.mid,far:n.far,tiny:Qf(e,c,M,i,I),rotors:r,lights:I,height:F,noseGearZ:g,mainGearZ:h,noseZ:-e.L/2,mainWheels:N,engines:M,counts:P,tyre:t.main.tyre,noseTyre:t.nose.tyre,nacelle:e.noseProp?0:Math.max(0,...e.engines.map(e=>e.r*2)),fixedGear:l,belly:d,door:Kf(e),doors:Xf(e,F),kitDoors:Jf(e,Xf(e,F)),airstair:!!e.af?.airstair,wingRootZ:-e.L/2+e.wingAt*e.L}}var Hf=Ku,Uf=1,Wf=.85;function Gf(e,t){return Math.min(Uf-e*.3,Wf*e*t)}function Kf(e){let t=Hf,n=Hd(e,t),r=e.deck??1,i=n.y-Gf(n.R,r),a=Math.min(1,Math.max(-1,(i-n.y)/(n.R*r))),o=Jd(e,t,Math.PI*2-Math.acos(a));return{x:o.x,y:o.y,z:o.z,halfW:n.W}}function qf(e,t){let r=e.deck??1,i=t.station/e.L,a=Hd(e,i),o=a.R*r,s=(t.sill-a.y)/o;if(Math.abs(s)>=.97)return`door ${t.id}: sill ${t.sill.toFixed(2)} m is not on the fuselage at ${t.station.toFixed(1)} m (${(a.y-o).toFixed(2)} to ${(a.y+o).toFixed(2)} m there)`;let c=Jd(e,i,Math.PI*2-Math.acos(s)),l=t.side===`L`?1:-1,u=c.x/(a.W*a.W),d=(c.y-a.y)/(o*o),f=n(u,d);return{id:t.id,side:t.side,use:t.use,sill:[c.x*l,c.y,c.z],normal:[u/f*l,d/f,0],width:t.width,height:Kd,radius:a.W}}function Jf(e,t){let n=e.deck??1,r=t=>{let r=Hd(e,t);return r.y+r.R*n+Wd(e,t)},i=t=>{let n=t.sill[2]+e.L/2;return{id:t.id,side:t.side,use:t.use,station:n,sill:t.sill[1],skin:Math.abs(t.sill[0]),crown:r(n/e.L),width:t.width}},a=t.map(i),o=e.r*2>=Zu,s=Kf(e).y,c=(t,n,r,o,s,c)=>{let l=qf(e,{id:t,side:n,station:r*e.L,sill:o,width:c,use:s});typeof l!=`string`&&a.push(i(l))},l=t=>Hd(e,t).y+Yu.holdC[0]*Hd(e,t).R*n;if(e.af?.airstair){let t=(Yu.holdA[0]+Yu.holdA[1])/2;return c(`AH`,`L`,t,l(t),`cargo`,(Yu.holdA[1]-Yu.holdA[0])*e.L),a}c(o?`L4`:`L2`,`L`,Xu,s,`pax`,o?1.07:.83),c(o?`R4`:`R2`,`R`,Xu,s,`service`,o?1.07:.83),c(`R1`,`R`,Hf,s,`service`,o?1.07:.83);for(let[t,[n,r]]of[[`FH`,Yu.holdF],[`AH`,Yu.holdA]]){let i=(n+r)/2;c(t,`R`,i,l(i),`cargo`,(r-n)*e.L)}if(ad(e.af).bulk.includes(`R`)){let t=(Yu.bulk[0]+Yu.bulk[1])/2;c(`BK`,`R`,t,l(t),`cargo`,(Yu.bulk[1]-Yu.bulk[0])*e.L)}return a}function Yf(e){let t=Hd(e,Ju);return t.y+.72*t.R*(e.deck??1)-Uf}function Xf(e,t){let n={length:e.L,fuselage:e.r*2,height:t,decks:e.decks,sill:Kf(e).y,upperSill:(e.decks??1)>1?Yf(e):void 0},r=[];for(let t of rd(e.doorKey??`model`,e.af?.doors,n)){let n=qf(e,t);typeof n==`string`?Zf.has(n)||(Zf.add(n),console.warn(`${e.doorKey??`model`}: ${n}; left out`)):r.push(n)}return r}var Zf=new Set;function Qf(e,t,n,r,i){let a=new jd;e.cy;let o=[0,.07,.62,1];a.color(0xffffff).painted(md.skin,Gd(e));let s=o.map(t=>Array.from({length:6},(n,r)=>Jd(e,t,r/6*Math.PI*2+Math.PI/6)));for(let e=0;e+1<s.length;e++)for(let t=0;t<6;t++){let n=s[e][t],r=s[e][(t+1)%6],i=s[e+1][(t+1)%6],o=s[e+1][t];a.quad(n,r,i,o,Q(0,$f(n,i).y,$f(n,i).z),!0)}Jd(e,0,0,0),Jd(e,1,0,0);let c=Q(0,(s[0][0].y+s[0][3].y)/2,-e.L/2),l=Q(0,(s[3][0].y+s[3][3].y)/2,e.L/2);for(let t=0;t<6;t++)a.tri(c,s[0][t],s[0][(t+1)%6],Q(0,c.y,-e.L)),a.tri(l,s[3][(t+1)%6],s[3][t],Q(0,l.y,e.L));a.painted(md.none);let u=e=>{a.quad(e[0],e[1],e[2],e[3],Q(0,1,0)),a.quad(e[0],e[3],e[2],e[1],Q(0,-1,0))};a.color(_d);for(let n of[-1,1]){let r=ff(e,n,0,t),i=ff(e,n,1,t);u([r.le,i.le,Q(i.le.x,i.le.y,i.le.z+i.chord),Q(r.le.x,r.le.y,r.le.z+r.chord)])}let d=e.L/2-e.finChord*1.12,f=e.cy+e.r*.75*r,p=f+e.finH,m=Math.tan((e.props?30:40)*Math.PI/180)*e.finH,h=e.ttail?p-.2:e.cy+e.r*.25,g=e.ttail?d+m-e.hsChord*.15:e.L/2-e.hsChord*2.1,_=Math.tan((e.props?8:30)*Math.PI/180)*e.hsSpan;for(let t of[-1,1]){let n=Q(t*e.r*.4,h,g),r=Q(t*e.hsSpan,h,g+_);u([n,r,Q(r.x,r.y,r.z+e.hsChord*.45),Q(n.x,n.y,n.z+e.hsChord)])}a.color(0xffffff).painted(md.tail);let v=Q(0,f,d),y=Q(0,p,d+m),b=Q(0,p,d+m+e.finChord*.45),x=Q(0,f,d+e.finChord);a.quad(v,y,b,x,Q(1,0,0)),a.quad(v,x,b,y,Q(-1,0,0)),a.painted(md.none),a.color(0xffffff).painted(md.engine);let S=e.engines.flatMap(e=>[e,e]);n.forEach((e,t)=>{let n=S[t]??{r:1,len:3},r=n.r,i=e.z-n.len*.5,o=e.z+n.len*.5,s=(t,n)=>{let i=n/4*Math.PI*2+Math.PI/4;return Q(e.x+Math.cos(i)*r,e.y+Math.sin(i)*r,t)};for(let t=0;t<4;t++)a.quad(s(i,t),s(i,t+1),s(o,t+1),s(o,t),Q(e.x,e.y,e.z),!0)}),a.painted(md.none);let C=a.build();return Bf(C,i),C}function $f(e,t){return Q((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2)}function ep(e,t){return a[e]?e:`cls:${t}`}function tp(e){return!e.startsWith(`cls:`)}var np=new Map;function rp(e){let t=e.sweep>15,n=-e.L/2+e.wingAt*e.L+ff(e,1,0,t).chord*(e.noseProp?.85:e.props?.55:.72);return{mainZ:n,noseZ:Math.max(-e.L/2+e.L*.035,n-e.af.wheelbase)}}function ip(e,t,n,r){if(t.at===`rear`)return Q(n*(e.r+t.r*.95),e.cy+e.r*.35,e.L/2-e.L*.31);let i=e.span/2,a=e.r*.55,o=n*t.at*i,s=ff(e,n,(Math.abs(o)-a)/(i-a),r);if(e.props)return Q(o,s.le.y+.1,s.le.z-t.len*.32);let c=t.r+(e.L>50?.8:.45),l=e.af?.engineLow,u=l===void 0?Math.max(s.le.y-t.r*1.2,c):l+t.r,d=u>s.le.y-t.r*1.1;return Q(o,u,s.le.z-t.len*(d?.74:.6))}var ap=new Map;function op(e){let t=np.get(e);if(t)return t;let n=ap.get(e);if(!n){let t=sp(e),r=t.sweep>15,{mainZ:i,noseZ:a}=rp(t),o=[];for(let e of t.noseProp?[]:t.engines)for(let n of[-1,1])o.push(ip(t,e,n,r));n={door:Kf(t),doors:Xf(t,t.af?.height??t.cy*3),noseGearZ:a,mainGearZ:i,noseZ:-t.L/2,wingRootZ:-t.L/2+t.wingAt*t.L,engines:o,nacelle:t.noseProp?0:Math.max(0,...t.engines.map(e=>e.r*2))},ap.set(e,n)}return n}function sp(t){let n=a[t];if(n){let r=e[t],i=Bd(t,n.cls);return{...Rf(n,r?.span??m[n.cls].span,r?.length??m[n.cls].length,dd(t,n.cls),i?zd[i]:void 0),doorKey:t}}let r=t.slice(4),i=Bd(null,r);return{...Rf(g[r]??g.narrow,m[r].span,m[r].length,void 0,i?zd[i]:void 0),doorKey:t}}function cp(e){let t=np.get(e);return t||(t=Vf(sp(e)),np.set(e,t)),t}function lp(){for(let e of np.values())e.near.dispose(),e.mid.dispose(),e.far.dispose();np.clear()}function up(){let e=new jd;return e.color(0xe8641c).geometry(new wa(.03,.17,.32,8),Q(0,.16,0)),e.color(0xeeeeee).geometry(new wa(.035,.06,.1,8),Q(0,.37,0)),e.color(0xe8641c).geometry(new wa(.02,.035,.1,8),Q(0,.47,0)),e.color(2764080).geometry(new Sa(.4,.03,.4),Q(0,.015,0)),e.build()}function dp(){let e=new jd;e.color(9278618).geometry(new Sa(1.5,1,2.4),Q(0,.85,0)),e.color(3817284).geometry(new Sa(1.52,.12,2.42),Q(0,.36,0)),e.color(0xe0b430).geometry(new Sa(.06,.06,1.2),Q(0,.3,-1.8));for(let t of[-.7,.7])for(let n of[-.8,.8]){let r=new wa(.25,.25,.18,8);r.rotateZ(Math.PI/2),e.color(Cd).geometry(r,Q(t,.25,n))}return e.build()}var fp={x:0,y:3.9,z:-3.2};function pp(){let e=new jd,t=(t,n,r,i,a,o,s)=>{e.color(s).geometry(new Sa(n-t,i-r,o-a),Q((t+n)/2,(r+i)/2,(a+o)/2))},n=0xc6d22e;t(-1.35,1.35,.75,1.15,-5.6,5.6,2369580),t(-1.45,1.45,1.15,3.35,-2.4,5.4,n),t(-1.47,1.47,2.35,2.62,-2.4,5.42,0xf2f2ee),t(-1.48,1.48,1.3,2.2,-1.9,4.9,0xa9b326),t(-1.45,1.45,1.15,2.4,-5.7,-2.4,n),t(-1.4,1.4,2.4,3.35,-5.2,-2.4,n),t(-1.42,1.42,2.5,3.2,-5.25,-2.6,2503228),t(-1.4,1.4,3.35,3.45,-5.2,-2.4,0xf2f2ee),t(-1.4,1.4,.7,1.05,-5.95,-5.6,3817284),t(-1.3,-.9,1.6,1.85,-5.72,-5.68,0xfff6d8),t(.9,1.3,1.6,1.85,-5.72,-5.68,0xfff6d8),t(-.9,.9,3.45,3.62,-4.9,-4.6,2842576);let r=new wa(.32,.4,.5,10);e.color(0xd9dcde).geometry(r,Q(fp.x,3.65,fp.z+.8)),t(-.1,.1,3.75,3.95,fp.z,fp.z+.8,0xd9dcde),t(-1.2,-.8,3.35,3.5,-2,4.8,0x9aa1a6);for(let t of[-3.9,1.9,4.1])for(let n of[-1.3,1.3]){let r=new wa(.62,.62,.55,12);r.rotateZ(Math.PI/2),e.color(Cd).geometry(r,Q(n,.62,t))}return e.build()}function mp(){let e=new jd().color(0xffffff),t=[Q(-.5,0,-.42),Q(.1,.18,-.5),Q(.5,.05,-.3),Q(.42,.2,.25),Q(-.05,.5,.48),Q(-.5,.1,.3)],n=Q(0,.25,0);for(let r=0;r<t.length;r++){let i=t[r],a=t[(r+1)%t.length];e.tri(n,i,a,Q(0,1,0));let o=Q(i.x,i.y-.3,i.z),s=Q(a.x,a.y-.3,a.z);e.color(0x9a9a9a).quad(i,a,s,o,Q(i.x+a.x,0,i.z+a.z)).color(0xffffff)}return e.build()}for(let e of Object.keys(hd))if(Math.abs(hd[e].span-m[e].span)>.01||Math.abs(hd[e].L-m[e].length)>.01)throw Error(`model template ${e}: size mismatch`);function hp(e,t=.2){let n=e.getAttribute(`position`),r=new Set,i=[];for(let e=0;e<n.count;e++){let a=n.getY(e);if(a>t)continue;let o=n.getX(e),s=n.getZ(e),c=`${Math.round(o*50)},${Math.round(a*50)},${Math.round(s*50)}`;r.has(c)||(r.add(c),i.push(o,a,s))}return i}function gp(e){let t=[],n=(n,r,i,a=!0)=>{let o=e[n];o!==void 0&&(typeof o!=`number`||!Number.isFinite(o)?t.push(`${n} must be a number, got ${String(o)}`):((a?o<=r:o<r)||o>i)&&t.push(`${n} ${o} is outside ${a?`(`:`[`}${r}, ${i}]`))};if(n(`length`,0,40),n(`width`,0,6),n(`wheelbase`,0,30),n(`maxSteer`,0,1.3),n(`maxSteerRate`,0,5),n(`accel`,0,8),n(`brake`,0,12),n(`maxSpeed`,0,40),n(`maxReverse`,0,40),n(`maxLatAccel`,0,10),n(`rearAxle`,0,20,!1),t.length)return t;e.wheelbase>e.length&&t.push(`wheelbase ${e.wheelbase} m is longer than the vehicle (${e.length} m)`);let r=e.rearAxle??e.wheelbase/2;return r>e.length/2&&t.push(`rear axle ${r} m behind the middle is outside the vehicle (${e.length/2} m)`),e.wheelbase-r>e.length/2&&t.push(`front axle ${e.wheelbase-r} m ahead of the middle is outside the vehicle (${e.length/2} m)`),e.maxReverse!==void 0&&e.maxReverse>e.maxSpeed&&t.push(`maxReverse ${e.maxReverse} is faster than maxSpeed ${e.maxSpeed}`),t}var _p=class extends Error{problems;constructor(e){super(`impossible vehicle: ${e.join(`; `)}`),this.problems=e,this.name=`VehicleSpecError`}};function vp(e){let t=gp(e);if(t.length)throw new _p(t);let n=e.rearAxle??e.wheelbase/2;return{...e,rearAxle:n,maxReverse:e.maxReverse??Math.min(2.5,e.maxSpeed/3),maxLatAccel:e.maxLatAccel??1.5,minRadius:e.wheelbase/Math.tan(e.maxSteer)}}function yp(e,t,n,r,i){let a=t.v,o=a>0?-e.brake:-e.accel,s=a<0?e.brake:e.accel,c=Math.max(o,Math.min(s,n)),l=a+c*i;(a>0&&l<0&&c<0||a<0&&l>0&&c>0)&&(l=0),l=Math.max(-e.maxReverse,Math.min(e.maxSpeed,l));let u=(a+l)/2*i,d=Math.max(-e.maxSteer,Math.min(e.maxSteer,r)),f=e.maxSteerRate*i;t.steer=Math.max(-e.maxSteer,Math.min(e.maxSteer,t.steer+Math.max(-f,Math.min(f,d-t.steer)))),bp(e,t,u,t.steer),t.v=l}function bp(e,t,n,r){let i=e.rearAxle,a=Math.cos(t.psi),o=Math.sin(t.psi),s=t.x-i*a,c=t.y-i*o,l=n*Math.tan(r)/e.wheelbase,u=t.psi+l/2,d=Math.abs(l)>1e-9?2*n*Math.sin(l/2)/l:n,f=t.psi+l;t.x=s+d*Math.cos(u)+i*Math.cos(f),t.y=c+d*Math.sin(u)+i*Math.sin(f),t.psi=f}function xp(e,t,r,i,a){let o=e.rearAxle,s=t.x-o*Math.cos(t.psi),c=t.y-o*Math.sin(t.psi),l=r-s,u=i-c,d=Math.max(.5,n(l,u)),f=Sp(Math.atan2(u,l)-t.psi-(a<0?Math.PI:0));if(Math.cos(f)<0)return a*(f>=0?1:-1)*e.maxSteer;let p=2*Math.sin(f)/d,m=Math.atan(a*p*e.wheelbase);return Math.max(-e.maxSteer,Math.min(e.maxSteer,m))}function Sp(e){let t=e%(2*Math.PI);return t>Math.PI&&(t-=2*Math.PI),t<=-Math.PI&&(t+=2*Math.PI),t}var Cp=.5,wp=2,Tp=2.5,Ep=1.2,Dp=1.5;function Op(e){return Math.max(3,Math.min(9,e.wheelbase*1.3))}function kp(e,t,r){let i={x:t.x,y:t.y,psi:t.psi},a=0,o={x:[i.x],y:[i.y],psi:[i.psi],steer:[0],gear:[],ends:[]},s=Op(e),c=e.maxSteerRate/Tp*Cp,l=e.rearAxle;for(let t of r){if(t.turn!==void 0){let n=e.maxSteer*(t.lock??.85),r=0,s=2*Math.PI*(e.wheelbase/Math.tan(n))+10;for(;;){let l=Sp(t.turn-i.psi);if(Math.abs(l)<.01||t.dist!==void 0&&r>=t.dist-1e-6)break;if(r>s)return null;let u=Math.sign(l)*t.gear*n;a+=Math.max(-c,Math.min(c,u-a));let d=Math.abs(Math.tan(a))/e.wheelbase,f=d>1e-6?Math.min(Cp,Math.abs(l)/d):Cp;t.dist!==void 0&&(f=Math.min(f,t.dist-r)),bp(e,i,t.gear*Math.max(.01,f),a),r+=f,o.x.push(i.x),o.y.push(i.y),o.psi.push(i.psi),o.steer.push(a),o.gear.push(t.gear)}o.ends.push(o.x.length-1);continue}let r=t.fromHere?[i.x,i.y,...t.pts]:t.pts;if(r.length<4){o.ends.push(o.x.length-1);continue}let u=r.length/2-1,d=new Float64Array(u+1);for(let e=0;e<u;e++)d[e+1]=d[e]+n(r[e*2+2]-r[e*2],r[e*2+3]-r[e*2+1]);let f=d[u]*3+80,p=0,m=0,h=0;for(;;){let n=i.x-l*Math.cos(i.psi),g=i.y-l*Math.sin(i.psi);for(Np(r,p,n,g,Ap);p+1<u&&(Ap.k>1||Np(r,p+1,n,g,jp).d<=Ap.d);)p++,Np(r,p,n,g,Ap);let _=Ap.k,v=d[p]+Math.max(0,Math.min(1,_))*Ap.L,y=p+1>=u;if(y&&_>=1-1e-9)break;if(m>f||++h>4e4)return null;Pp(r,d,p,v+s,Mp);let b=xp(e,i,Mp.x,Mp.y,t.gear);a+=Math.max(-c,Math.min(c,b-a));let x=Cp;if(y){let e=(1-_)*Ap.L;if(e<1e-6)break;e<Cp&&(x=e)}bp(e,i,t.gear*x,a),m+=x,o.x.push(i.x),o.y.push(i.y),o.psi.push(i.psi),o.steer.push(a),o.gear.push(t.gear)}o.ends.push(o.x.length-1)}return o}var Ap={k:0,d:0,L:0},jp={k:0,d:0,L:0},Mp={x:0,y:0};function Np(e,t,r,i,a){let o=e[t*2],s=e[t*2+1],c=e[t*2+2],l=e[t*2+3],u=n(c-o,l-s)||1e-9,d=((r-o)*(c-o)+(i-s)*(l-s))/(u*u),f=Math.max(0,Math.min(1,d));return a.k=d,a.L=u,a.d=n(o+(c-o)*f-r,s+(l-s)*f-i),a}function Pp(e,t,n,r,i){let a=t.length-1,o=n;for(;o+1<a&&t[o+1]<r;)o++;let s=t[o+1]-t[o],c=s>1e-9?(r-t[o])/s:0;i.x=e[o*2]+(e[o*2+2]-e[o*2])*c,i.y=e[o*2+1]+(e[o*2+3]-e[o*2+1])*c}function Fp(e,t,n,r,i){let a;if(r===`start`)a=kp(e,n,t);else{let r=t.slice().reverse().map(e=>{let t=[];for(let n=e.pts.length-2;n>=0;n-=2)t.push(e.pts[n],e.pts[n+1]);return{gear:e.gear>0?-1:1,pts:t}});if(t.some(e=>e.turn!==void 0||e.fromHere))throw Error(`planDrive: a turn or a leg from where it is can be planned only from its start`);if(a=kp(e,n,r),a){let e=a.x.length,t=a.ends.map(t=>e-1-t).filter(t=>t>0&&t<e-1);a={x:a.x.reverse(),y:a.y.reverse(),psi:a.psi.reverse(),steer:a.steer.reverse(),gear:a.gear.reverse().map(e=>-e),ends:[...t.reverse(),e-1]}}}return!a||a.x.length<2?null:Ip(e,a,i)}function Ip(e,t,r){let i=t.x.length,a=new Float64Array(i);for(let e=1;e<i;e++)a[e]=n(t.x[e]-t.x[e-1],t.y[e]-t.y[e-1]);let o=new Float64Array(i);for(let e=1;e<i;e++)o[e]=o[e-1]+a[e];let s=o[i-1],c=new Uint8Array(i),l=new Float64Array(i);c[0]=1,c[i-1]=1;for(let e=1;e+1<i;e++)t.gear[e-1]!==t.gear[e]&&(c[e]=1,l[e]=Ep);let u=new Float64Array(i),d=e.maxSteerRate;for(let n=0;n<i;n++){let a=(n<i-1?t.gear[n]:t.gear[i-2])>0?e.maxSpeed:e.maxReverse,c=Math.abs(Math.tan(t.steer[n]))/e.wheelbase;c>1e-6&&(a=Math.min(a,Math.sqrt(e.maxLatAccel/c)));let l=Math.max(0,n-1),f=Math.min(i-1,n+1),p=Math.abs(t.steer[f]-t.steer[l]),m=o[f]-o[l];p>1e-6&&m>1e-6&&(a=Math.min(a,d*m/p)),r&&s-o[n]<=r.dist+1e-6&&(a=Math.min(a,r.speed)),u[n]=a}if(r?.stop){let e=i-1;for(;e>0&&s-o[e]<r.dist;)e--;e>0&&e<i-1&&(c[e]=1,l[e]=Math.max(l[e],Dp))}for(let e=0;e<i;e++)c[e]&&(u[e]=0);let f=new Float64Array(i);for(let e=0;e<i;e++)f[e]=u[e];for(let t=1;t<i;t++)f[t]=Math.min(f[t],Math.sqrt(f[t-1]*f[t-1]+2*e.accel*a[t]));for(let t=i-2;t>=0;t--)f[t]=Math.min(f[t],Math.sqrt(f[t+1]*f[t+1]+2*e.brake*a[t+1]));let p=new Float64Array(i);for(let t=1;t<i;t++){let n=f[t-1]+f[t];p[t]=p[t-1]+l[t-1]+(a[t]>0?n>1e-9?2*a[t]/n:Math.sqrt(2*a[t]/e.accel):0)}let m=[];for(let e=0;e<i;e++)(e%wp===0||e===i-1||c[e]||e>0&&t.gear[e-1]!==t.gear[Math.min(e,i-2)])&&m.push(e);let h=[];for(let e of m)h.push({i:e,t:p[e]}),l[e]>0&&h.push({i:e,t:p[e]+l[e]});let g=h.length,_={n:g,x:new Float32Array(g),y:new Float32Array(g),psi:new Float32Array(g),steer:new Float32Array(g),s:new Float32Array(g),t:new Float32Array(g),gear:new Int8Array(g),T:0,length:s},v=t.psi[0];for(let e=0;e<g;e++){let n=h[e].i,r=t.psi[n];r=v+Sp(r-v),v=r,_.x[e]=t.x[n],_.y[e]=t.y[n],_.psi[e]=r,_.steer[e]=t.steer[n],_.s[e]=o[n],_.t[e]=h[e].t,_.gear[e]=t.gear[Math.min(n,i-2)]??1}return _.T=_.t[g-1],_}function Lp(e,t,n){let r=e.t;if(t<=0||e.n<2)return zp(e,0,n,0);if(t>=e.T)return zp(e,e.n-1,n,0);let i=0,a=e.n-1;for(;a-i>1;){let e=i+a>>1;r[e]<=t?i=e:a=e}let o=r[a]-r[i],s=o>1e-9?(t-r[i])/o:0;return n.x=e.x[i]+(e.x[a]-e.x[i])*s,n.y=e.y[i]+(e.y[a]-e.y[i])*s,n.psi=e.psi[i]+(e.psi[a]-e.psi[i])*s,n.steer=e.steer[i]+(e.steer[a]-e.steer[i])*s,n.v=o>1e-9?e.gear[i]*(e.s[a]-e.s[i])/o:0,n}function Rp(e,t,n){let r=e.s;if(t<=0||e.n<2){let r=e.gear[0]||1;return n.psi=e.psi[0],n.x=e.x[0]+Math.cos(e.psi[0])*t*r,n.y=e.y[0]+Math.sin(e.psi[0])*t*r,n}if(t>=e.length){let r=e.n-1,i=e.gear[Math.max(0,r-1)]||1;return n.psi=e.psi[r],n.x=e.x[r]+Math.cos(e.psi[r])*(t-e.length)*i,n.y=e.y[r]+Math.sin(e.psi[r])*(t-e.length)*i,n}let i=0,a=e.n-1;for(;a-i>1;){let e=i+a>>1;r[e]<=t?i=e:a=e}let o=r[a]-r[i],s=o>1e-9?(t-r[i])/o:0;return n.x=e.x[i]+(e.x[a]-e.x[i])*s,n.y=e.y[i]+(e.y[a]-e.y[i])*s,n.psi=e.psi[i]+(e.psi[a]-e.psi[i])*s,n}function zp(e,t,n,r){return n.x=e.x[t],n.y=e.y[t],n.psi=e.psi[t],n.steer=e.steer[t],n.v=r,n}function Bp(e,t,n,r){if(e<=0||r<=0)return 0;let i=Math.min(t,Math.sqrt(n*e)),a=i/n,o=i*a/2,s=(e-2*o)/i;if(r<a)return n*r*r/2;if(r<a+s)return o+i*(r-a);let c=r-a-s;return c>=a?e:e-n*(a-c)*(a-c)/2}function Vp(e,t,n){if(e<=0)return 0;let r=Math.min(t,Math.sqrt(n*e));return 2*r/n+(e-r*r/n)/r}var Hp={gpu:{wheelbase:1.5,maxSteer:.6,maxSteerRate:.8,accel:.7,brake:2,maxSpeed:4},belt:{wheelbase:3.6,maxSteer:.6,maxSteerRate:.7,accel:.8,brake:2.5,maxSpeed:5.5},kloader:{wheelbase:4.4,maxSteer:.55,maxSteerRate:.6,accel:.6,brake:2,maxSpeed:4.5},tractor:{wheelbase:1.8,maxSteer:.55,maxSteerRate:.9,accel:1,brake:3,maxSpeed:7},cart:{wheelbase:2,maxSteer:.5,maxSteerRate:.8,accel:1,brake:3,maxSpeed:7},dolly:{wheelbase:2,maxSteer:.5,maxSteerRate:.8,accel:1,brake:3,maxSpeed:7},fuel:{wheelbase:5,maxSteer:.55,maxSteerRate:.6,accel:.7,brake:2.5,maxSpeed:7},hydrant:{wheelbase:4,maxSteer:.55,maxSteerRate:.6,accel:.8,brake:2.5,maxSpeed:7},catering:{wheelbase:4.8,maxSteer:.55,maxSteerRate:.6,accel:.7,brake:2.5,maxSpeed:6.5},water:{wheelbase:3.6,maxSteer:.6,maxSteerRate:.7,accel:.9,brake:3,maxSpeed:7},lav:{wheelbase:3.6,maxSteer:.6,maxSteerRate:.7,accel:.9,brake:3,maxSpeed:7},van:{wheelbase:3.2,maxSteer:.6,maxSteerRate:.8,accel:1.2,brake:3.5,maxSpeed:8},clean:{wheelbase:3.5,maxSteer:.6,maxSteerRate:.7,accel:1,brake:3,maxSpeed:7.5},tug:{wheelbase:3.3,maxSteer:.6,maxSteerRate:.6,accel:.6,brake:2,maxSpeed:6},stairs:{wheelbase:4.2,maxSteer:.55,maxSteerRate:.6,accel:.6,brake:2,maxSpeed:5.5},bus:{wheelbase:6.8,maxSteer:.6,maxSteerRate:.6,accel:.9,brake:2.5,maxSpeed:8},platform:{wheelbase:1.4,maxSteer:.6,maxSteerRate:1,accel:.4,brake:1,maxSpeed:1.2},cone:{wheelbase:.3,maxSteer:.6,maxSteerRate:1,accel:.5,brake:1,maxSpeed:1},car:{wheelbase:2.7,maxSteer:.6,maxSteerRate:1,accel:1.6,brake:4,maxSpeed:9},ops:{wheelbase:2.9,maxSteer:.6,maxSteerRate:1,accel:1.5,brake:4,maxSpeed:9},mdl:{wheelbase:5.5,maxSteer:.5,maxSteerRate:.5,accel:.5,brake:2,maxSpeed:4},pdolly:{wheelbase:2.4,maxSteer:.5,maxSteerRate:.8,accel:1,brake:3,maxSpeed:7},semi:{wheelbase:8,maxSteer:.55,maxSteerRate:.5,accel:.6,brake:2,maxSpeed:8},airstair:{wheelbase:.3,maxSteer:.6,maxSteerRate:1,accel:.5,brake:1,maxSpeed:1}},Up=new Map;function Wp(e){let t=Up.get(e);return t||Up.set(e,t=vp({...Hp[e],length:uh[e].l,width:uh[e].w})),t}var Gp={light:20,turboprop:25,regional:35,rearjet:35,narrow:50,wide:100,widerk:110,quad:115,b747:120,jumbo:140};function Kp(e){switch(e){case`light`:return{doors:1,uld:!1,holds:1,catering:1,pax:4,hydrant:!1};case`turboprop`:return{doors:1,uld:!1,holds:1,catering:1,pax:70,hydrant:!1};case`regional`:case`rearjet`:return{doors:1,uld:!1,holds:2,catering:1,pax:90,hydrant:!1};case`narrow`:return{doors:1,uld:!1,holds:2,catering:1,pax:170,hydrant:!1};case`jumbo`:return{doors:2,uld:!0,holds:2,catering:2,pax:500,hydrant:!0};case`b747`:return{doors:2,uld:!0,holds:2,catering:2,pax:380,hydrant:!0};default:return{doors:2,uld:!0,holds:2,catering:2,pax:300,hydrant:!0}}}function qp(e){let t=Math.imul(e^0x7f4a7c15,0x9e3779b1)>>>0;return t=Math.imul(t^t>>>15,0x85ebca77)>>>0,((t^t>>>13)>>>0)/4294967296}function Jp(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619)>>>0;return t}function Yp(e){return Math.min(2.4,Math.max(.5,Gp[e]/Gp.narrow))}var Xp=[[`deboard`,1.5,9],[`unload`,2.5,15],[`walkround`,3,9],[`cleaning`,9,22],[`water`,8,17],[`lav`,9,18]],Zp=[[`catering`,36,22],[`fuel`,33,14],[`load`,30,6],[`board`,24,6],[`check`,11,5.5]];function Qp(e){return e===`b747`||e===`jumbo`||e===`quad`?150:e===`wide`||e===`widerk`?120:90}var $p=[[`mainDeck`,3,40],[`unload`,4,30],[`walkround`,3,10]],em=[[`mainDeck`,55,9],[`load`,45,8],[`fuel`,38,16],[`check`,12,6]],tm=1200,nm=150,rm=120,im=60,am=300,om=150,sm=15,cm=50,lm=70;function um(e){let t={},n=(e,n,r)=>{r>n&&(t[e]??=[]).push({from:n,to:r})},r=Yp(e.cls),i=t=>qp(e.seed*13+t),a=1/0;if(e.kind===`cold`)return n(`chocks`,-1/0,a),t;if(e.leaving)return e.leaving===`push`&&n(`marshal`,-1/0,a),t;if(e.kind===`arrival`){let r=e.arrivedAt??0,o=Math.min(Yp(e.cls),1.3),s=r+tm-40,c=(e,t,r)=>{let i=Math.min(r,s);n(e,Math.min(t,i-120),i)};n(`chocks`,r+sm,a),n(`gpu`,r+cm,a),n(`door`,r+lm,a);let l=e.cargo?Math.min(Qp(e.cls)/90,1.3):o;for(let[t,n,a]of e.cargo?$p:Xp){let o=l,s=(i(t.length*7+n)-.5)*2*60,u=Math.min(1,1100/(60*o*Math.max(...(e.cargo?$p:Xp).map(e=>e[2]))));c(t,r+Math.max(130,n*60*o*u+Math.max(0,s)),r+a*60*o*u+s)}return i(41)<(e.cargo?.6:.35)&&c(`topup`,r+540,r+1020),i(43)<.12&&c(`maint`,r+300,r+1080),t}let o=e.pushAt??(e.arrivedAt??0)+Gp[e.cls]*60;n(`chocks`,-1/0,o-im),n(`gpu`,-1/0,o-rm),n(`door`,-1/0,o-nm);let s=e.cargo?em:Zp,c=e.cargo?Qp(e.cls)/90:r,l=s[0][1]*60*c,u=e.arrivedAt===void 0?l:o-e.arrivedAt-60,d=Math.min(1,Math.max(.1,u/l));for(let[e,t,r]of s){let a=(i(e.length*5+t)-.5)*2*45*d,s=Math.min(o-r*60*c*d+a,o-nm-20);n(e,Math.min(o-t*60*c*d+a,s-120),s)}return n(`tug`,o-am,a),n(`marshal`,o-om,a),t}function dm(e,t){if(!e)return null;for(let n of e)if(t>=n.from-45&&t<=n.to+40)return n;return null}function fm(e,t,n=um(e),r){let i=r??[],a=0;for(let e in n){let o=dm(n[e],t);if(!o)continue;let s=o.to-o.from,c=s===1/0||!Number.isFinite(s)?t>=o.from?.5:0:Math.min(1,Math.max(0,(t-o.from)/s)),l=i[a];r&&l?(l.service=e,l.k=c,l.since=t-o.from,l.left=o.to-t,l.win=o):i[a]={service:e,k:c,since:t-o.from,left:o.to-t,win:o},a++}return i.length=a,i}function pm(e,t){let n=e.ground;if(!n?.stand)return null;let r=n.arrivedAt!==void 0||n.mode===`parked`,i=n.mode===`push`||n.mode===`start`?n.mode:void 0;return!r&&!i?null:{kind:e.kind===`departure`?`departure`:`arrival`,cls:t,seed:Jp(e.callsign),arrivedAt:n.arrivedAt,pushAt:n.pushAt,leaving:i,cargo:e.airline?.cargo||void 0}}var $={bagsPerPax:.75,holdShare:{F:.45,A:.55,B:.12},beltSpeed:.5,cart:{capacity:40,bed:{u:1.38,v:.68,floor:.55},roof:1.93},walk:{pace:1.3,acc:.8},pickS:1.8,placeS:1.8,cartStand:.5,beltStand:.38,intoDoor:1.6},mm={case:0,duffel:1,box:2,pram:3,pile:4,container:5},hm=[1908772,2899548,5971748,3817284,0x9aa3ab,2050620,0xc23b2e,6966419,0xd9a400,2508371,8016434,0xe6e2da],gm=[2237995,3887208,5595194,8203822,3092293,0xb5651d],_m=[0xb48a5a,0xa47c4e,0xc49a68],vm=[4540750,2830132],ym=[.56,.68,.78],bm=[.38,.45,.52],xm=[.23,.27,.31];function Sm(e,t,n){let r=qp(e*131+t*7919),i=qp(e*17+t*104729),a=qp(e*29+t*0xec4ba7);if(r<.62){let e=i<.3?0:i<.75?1:2;n.shape=mm.case,n.l=ym[e],n.w=bm[e],n.h=xm[e],n.col=hm[Math.floor(a*hm.length)]}else r<.9?(n.shape=mm.duffel,n.l=.62+i*.22,n.w=.34+i*.06,n.h=.3+i*.05,n.col=gm[Math.floor(a*gm.length)]):r<.97?(n.shape=mm.box,n.l=.45+i*.2,n.w=.35+i*.12,n.h=.3+i*.1,n.col=_m[Math.floor(a*_m.length)]):(n.shape=mm.pram,n.l=.8,n.w=.45,n.h=.3,n.col=vm[Math.floor(a*vm.length)])}function Cm(e,t,n){let r=Math.floor(e/12),i=e%12,a=i%4,o=Math.floor(i/4),s=$.cart.bed;n.u=-s.u+s.u*2*(a+.5)/4+(qp(t*977+e*31+1)-.5)*.08,n.v=-s.v+s.v*2*(o+.5)/3+(qp(t*977+e*31+2)-.5)*.06,n.y=r*.3,n.rot=Math.PI/2+(qp(t*977+e*31+3)-.5)*.35}function wm(e,t,n,r,i){let a=t??e*$.bagsPerPax,o=r===`B`?$.holdShare.B:n===1?1:$.holdShare[r];return Math.max(0,Math.round(a*o*(.65+.35*qp(i*43+(r===`F`?1:r===`A`?2:3)))))}function Tm(e,t,n,r,i){return r+(t-r)*(e-n)/(i-n)}function Em(e,t,n,r){let i=Math.cos(e.phi),a=Math.sin(e.phi);r.a=e.a+t*i-n*a,r.c=e.c+t*a+n*i}var Dm={a:0,c:0};function Om(e,t,n,r,i,a,o){let s=Math.cos(e.phi),c=Math.sin(e.phi),l=(i.length?-(i[0].a-e.a)*c+(i[0].c-e.c)*s:1)>=0?1:-1,u=l*(r.half+$.beltStand),d=e.phi-Math.PI/2*l,f=[n.hingeU+.4,n.hingeU+1.2].map(t=>(Em(e,t,u,Dm),{a:Dm.a,c:Dm.c,phi:d,u:t})),p=i.map(t=>{let n=Math.cos(t.phi),i=Math.sin(t.phi),o=-(e.a-t.a)*i+(e.c-t.c)*n>=0?1:-1,s=o*(a.w+$.cartStand),c={a:t.a,c:t.c,d:1/0};for(let o=0;Math.abs(o)<=a.l-.4;o=o<=0?-o+.25:-o){let a=t.a+o*n-s*i,l=t.c+o*i+s*n;if(!km(e,r,a,l,.35)){c={a,c:l,d:0};break}}return{a:t.a,c:t.c,phi:t.phi,sa:c.a,sc:c.c,sphi:t.phi+Math.PI/2*o+Math.PI}}),m=f.map(t=>p.map(n=>{let i=[t.a,t.c];Am(e,r,t.a,t.c,n.sa,n.sc)&&(Em(e,r.u0-.5,l*(r.half+.5),Dm),i.push(Dm.a,Dm.c)),i.push(n.sa,n.sc);let a=0;for(let e=2;e<i.length;e+=2)a+=Math.hypot(i[e]-i[e-2],i[e+1]-i[e-1]);return{pts:i,len:a,T:Vp(a,$.walk.pace,$.walk.acc)}})),h=null;for(let r=n.endU-1.4;r>n.hingeU+2.5;r-=.25){let i=Tm(r,t,n.hingeU,n.hingeY,n.endU)+.4;if(Em(e,r,-l*.62,Dm),o(Dm.a,Dm.c)>i+1.05){h={u:r,v:-l*.62,y:i};break}}return{belt:e,sill:t,conv:n,side:l,homes:f,carts:p,walks:m,seat:h}}function km(e,t,n,r,i){let a=Math.cos(e.phi),o=Math.sin(e.phi),s=(n-e.a)*a+(r-e.c)*o,c=-(n-e.a)*o+(r-e.c)*a;return s>t.u0-i&&s<t.u1+i&&Math.abs(c)<t.half+i}function Am(e,t,n,r,i,a){for(let o=1;o<20;o++)if(km(e,t,n+(i-n)*o/20,r+(a-r)*o/20,.15))return!0;return!1}function jm(e,t,n,r){let i=e.pts,a=i.length/2,o=t;for(let e=0;e<a-1;e++){let t=n?a-1-e:e,s=n?a-2-e:e+1,c=i[t*2],l=i[t*2+1],u=i[s*2],d=i[s*2+1],f=Math.hypot(u-c,d-l);if(r.phi=Math.atan2(d-l,u-c),o<=f||e===a-2){let e=f>1e-9?Math.min(1,o/f):1;r.a=c+(u-c)*e,r.c=l+(d-l)*e;return}o-=f}}function Mm(e,t,n){return 2*e.walks[t][n].T+$.pickS+$.placeS}function Nm(e,t,n,r,i,a){let o=$.cart.capacity,s=Math.min(r,e.carts.length*o),c=0;for(let t=0;t<e.homes.length;t++)for(let n=0;n<e.carts.length;n++)c=Math.max(c,Mm(e,t,n));let l=c/e.homes.length+.3,u=(e.homes[0]?$.intoDoor+6.5:0)/$.beltSpeed,d=Math.max(0,n-t-u-c),f=Math.max(0,Math.min(s,Math.floor(d/l))),p=f>0?Math.max(l,d/f):l;return{t0:t+(i?0:u),gap:p,n:f,load:i,seed:a}}function Pm(e){return Math.floor(e/$.cart.capacity)}function Fm(e,t){let n=$.cart.capacity,r=Math.floor(t/n),i=Math.min(n,e.n-r*n),a=t-r*n;return e.load?i-1-a:a}var Im={rest:.22,carry:1.2,az:Math.PI/2-.12};function Lm(e,t,n,r){let i=j*Math.sin(t)*Math.sin(Im.az)+.12;r.a=e.a+Math.cos(e.phi)*i,r.c=e.c+Math.sin(e.phi)*i,r.y=A.y-j*Math.cos(t)-n*.55}function Rm(e,t){let n=(A.y-(e+t*.55))/j;return Math.acos(Math.max(-.95,Math.min(.98,n)))}var zm=1,Bm=e=>e<=0?0:e>=1?1:e*e*(3-2*e),Vm=(e,t,n)=>{let r=t-e;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;return e+r*n},Hm={shape:0,l:0,h:0,w:0,col:0},Um={u:0,v:0,y:0,rot:0},Wm={a:0,c:0,phi:0},Gm={a:0,c:0,y:0},Km={a:0,c:0};function qm(e,t,n,r,i,a,o,s,c){let l=$.cart.capacity,u=$.cart.bed,d=$.beltSpeed,f=e.conv,p=(e.sill-f.hingeY)/(f.endU-f.hingeU),m=Ym(e,t,n);for(let n=0;n<e.carts.length;n++){let e=Math.max(0,Math.min(l,t.n-n*l));if(!e)continue;let r=a(n);if(!r)continue;let s=t.load?Math.max(n*l,m):n*l,c=t.load?n*l+e:Math.min(n*l+e,m),d=Math.max(0,c-s);if(i)for(let e=s;e<c;e++){Cm(Fm(t,e),t.seed+n,Um),Sm(t.seed,e,Hm);let i=Math.cos(r.phi),a=Math.sin(r.phi);o(Hm.shape,r.a+Um.u*i-Um.v*a,r.c+Um.u*a+Um.v*i,u.floor+Um.y,r.phi+Um.rot,Hm.l,Hm.h,Hm.w,0,Hm.col,e)}!i&&d&&o(mm.pile,r.a,r.c,u.floor,r.phi,u.u*2,Math.min($.cart.roof-u.floor-.05,Math.ceil(d/12)*.3),u.v*2,0,4869973,-1)}if(!r){if(s)for(let t=0;t<e.homes.length;t++)s(t,e.homes[t].a,e.homes[t].c,e.homes[t].phi,!1,Im.rest,Im.az);c&&e.seat&&Jm(e,.6,c);return}let h=e.homes.length;for(let r=0;r<h;r++){let c=e.homes[r],l=Math.floor((n-t.t0)/t.gap);l-=((l-r)%h+h)%h;let d=c.a,m=c.c,g=c.phi,_=!1,v=Im.rest;for(let s=0;s<2&&l>=0;s++,l-=h){if(l>=t.n)continue;let s=Zm(e,t,l);if(n<s.start||n>=s.end)continue;Sm(t.seed,l,Hm);let h=Pm(l),y=e.walks[r][h],b=e.carts[h],x=a(h)??b;Cm(Fm(t,l),t.seed+h,Um);let S=Math.cos(x.phi),C=Math.sin(x.phi),w=x.a+Um.u*S-Um.v*C,T=x.c+Um.u*C+Um.v*S,E=u.floor+Um.y;Em(e.belt,c.u,0,Km);let D=Tm(c.u,e.sill,f.hingeU,f.hingeY,f.endU),O=Rm(E,Hm.h),k=Rm(D,Hm.h),A=y.T,j=$.pickS,M=$.placeS,N=n-s.start,P=!1,F=null,I=0;if(t.load)N<A?(jm(y,Bp(y.len,$.walk.pace,$.walk.acc,N),!1,Wm),Wm.phi=Vm(c.phi,Wm.phi,Bm(N/zm)),_=!0):N<A+j?(I=(N-A)/j,F=`fromSlot`,jm(y,y.len,!1,Wm),Wm.phi=Vm(Wm.phi,b.sphi,Bm(I/.6)),v=I<.45?Im.rest+(O-Im.rest)*Bm(I/.45):O+(Im.carry-O)*Bm((I-.45)/.55)):N<2*A+j?(jm(y,Bp(y.len,$.walk.pace,$.walk.acc,N-A-j),!0,Wm),Wm.phi=Vm(b.sphi,Wm.phi,Bm((N-A-j)/zm)),_=!0,P=!0,F=`hand`):(I=(N-2*A-j)/M,F=`toBelt`,jm(y,y.len,!0,Wm),Wm.phi=Vm(Wm.phi,c.phi,Bm(I/.6)),v=Im.carry+(k-Im.carry)*Bm(I/.6));else if(N<j)I=N/j,F=`fromBelt`,Wm.a=c.a,Wm.c=c.c,Wm.phi=c.phi,v=I<.45?Im.rest+(k-Im.rest)*Bm(I/.45):k+(Im.carry-k)*Bm((I-.45)/.55);else if(N<j+A)jm(y,Bp(y.len,$.walk.pace,$.walk.acc,N-j),!1,Wm),Wm.phi=Vm(c.phi,Wm.phi,Bm((N-j)/zm)),_=!0,P=!0,F=`hand`;else if(N<j+A+M)I=(N-j-A)/M,F=`toSlot`,jm(y,y.len,!1,Wm),Wm.phi=Vm(Wm.phi,b.sphi,Bm(I/.6)),v=Im.carry+(O-Im.carry)*Bm(I/.6);else{let e=N-j-A-M;jm(y,Bp(y.len,$.walk.pace,$.walk.acc,e),!0,Wm),Wm.phi=Vm(Vm(b.sphi,Wm.phi,Bm(e/zm)),c.phi,Bm((e-(A-zm))/zm)),_=!0}if(d=Wm.a,m=Wm.c,g=Wm.phi,P&&(v=Im.carry),F&&i){Lm(Wm,v,Hm.h,Gm);let t=Gm.a,n=Gm.c,r=Gm.y,i=g+Math.PI/2,a=0;if(F===`fromSlot`||F===`toSlot`){let e=F===`fromSlot`?Bm((I-.3)/.7):1-Bm((I-.25)/.75);t=w+(Gm.a-w)*e,n=T+(Gm.c-T)*e,r=E+(Gm.y-E)*e,i=Vm(x.phi+Um.rot,i,e)}else if(F===`toBelt`||F===`fromBelt`){let o=F===`toBelt`?1-Bm((I-.25)/.75):Bm((I-.3)/.7);t=Km.a+(Gm.a-Km.a)*o,n=Km.c+(Gm.c-Km.c)*o,r=D+(Gm.y-D)*o,i=Vm(e.belt.phi,i,o),a=p*(1-o)}o(Hm.shape,t,n,r,i,Hm.l,Hm.h,Hm.w,a,Hm.col,l)}break}s&&s(r,d,m,g,_,v,Im.az)}if(!i&&!(c&&e.seat))return;let g=1/0,_=0;for(let t=0;t<h;t++){let n=0;for(let r=0;r<e.carts.length;r++)n=Math.max(n,Mm(e,t,r));_=Math.max(_,n+Qm(e,t))}let v=Math.max(0,Math.floor((n-t.t0-_)/t.gap)-1),y=Math.min(t.n,Math.ceil((n-t.t0+_)/t.gap)+1);for(let r=v;r<y;r++){let a=Zm(e,t,r);if(n<a.beltFrom||n>=a.beltTo){g=Math.min(g,Math.abs(n-a.door));continue}if(g=Math.min(g,Math.abs(n-a.door)),!i)continue;let s=r%h,c=e.homes[s].u,l=f.endU+$.intoDoor,u=d/Math.sqrt(1+p*p),m=t.load?c+u*(n-a.beltFrom):l-u*(n-a.beltFrom);Sm(t.seed,r,Hm);let _=Math.min(m,f.endU);Em(e.belt,m,0,Km),o(Hm.shape,Km.a,Km.c,Tm(_,e.sill,f.hingeU,f.hingeY,f.endU),e.belt.phi,Hm.l,Hm.h,Hm.w,m<f.endU?p:0,Hm.col,r)}c&&e.seat&&Jm(e,.75+.55*Math.exp(-g*g*2.5),c)}function Jm(e,t,n){Em(e.belt,e.seat.u,e.seat.v,Dm),n(Dm.a,Dm.c,e.seat.y,e.belt.phi,t,Im.az-e.side*.25)}function Ym(e,t,n){let r=0,i=t.n;for(;r<i;){let a=r+i>>1,o=Zm(e,t,a);(t.load?o.pick:o.placed)<=n?r=a+1:i=a}return r}var Xm={start:0,end:0,pick:0,placed:0,beltFrom:0,beltTo:0,door:0};function Zm(e,t,n){let r=n%e.homes.length,i=Pm(n),a=e.walks[r][i].T,o=$.pickS,s=$.placeS,c=t.t0+n*t.gap,l=(e.sill-e.conv.hingeY)/(e.conv.endU-e.conv.hingeU),u=$.intoDoor/($.beltSpeed/Math.sqrt(1+l*l));return Xm.start=c,Xm.end=c+2*a+o+s,t.load?(Xm.pick=c+a,Xm.placed=1/0,Xm.beltFrom=c+2*a+o+s,Xm.beltTo=Xm.beltFrom+Qm(e,r),Xm.door=Xm.beltTo-u):(Xm.pick=-1/0,Xm.placed=c+o+a+s,Xm.beltTo=c,Xm.beltFrom=c-Qm(e,r),Xm.door=Xm.beltFrom+u),Xm}function Qm(e,t){let n=(e.sill-e.conv.hingeY)/(e.conv.endU-e.conv.hingeU);return(e.conv.endU+$.intoDoor-e.homes[t].u)/($.beltSpeed/Math.sqrt(1+n*n))}function $m(e,t,n,r){let i=t.c>=0?-1:1,a={a:t.a,c:t.c-i*.78,phi:Math.atan2(i,0)},o=Math.cos(e.phi),s=Math.sin(e.phi),c=-(t.a-e.a)*s+(t.c-e.c)*o>=0?1:-1,l=c*(r.w+$.cartStand),u={a:e.a-l*s,c:e.c+l*o,phi:e.phi+Math.PI/2*c+Math.PI},d=[a.a,a.c,u.a,u.c],f=Math.hypot(u.a-a.a,u.c-a.c);return{cart:e,door:t,sill:n,inC:i,home:a,station:u,walk:{pts:d,len:f,T:Vp(f,$.walk.pace,$.walk.acc)}}}function eh(e,t,n,r,i,a){let o=2*e.walk.T+$.pickS+$.placeS,s=Math.max(0,n-t-o),c=Math.max(0,Math.min(r,$.cart.capacity,Math.floor(s/(o+.5))));return{t0:t,gap:c>0?Math.max(o+.5,s/c):o,n:c,load:i,seed:a}}function th(e,t,n,r,i,a,o,s){let c=$.cart.bed,l=a??e.cart,u=Math.cos(l.phi),d=Math.sin(l.phi),f=e.walk.T,p=$.pickS,m=$.placeS,h=0;for(let e=0;e<t.n;e++){let r=t.t0+e*t.gap;(t.load?n<r+f:n>=r+p+f+m)&&a&&(h++,i&&(Cm(t.load?t.n-1-e:e,t.seed,Um),Sm(t.seed,e,Hm),o(Hm.shape,l.a+Um.u*u-Um.v*d,l.c+Um.u*d+Um.v*u,c.floor+Um.y,l.phi+Um.rot,Hm.l,Hm.h,Hm.w,0,Hm.col,e)))}a&&!i&&h&&o(mm.pile,l.a,l.c,c.floor,l.phi,c.u*2,Math.min($.cart.roof-c.floor-.05,Math.ceil(h/12)*.3),c.v*2,0,4869973,-1);let g=e.home.a,_=e.home.c,v=e.home.phi,y=!1,b=Im.rest,x=Math.floor((n-t.t0)/t.gap);if(r&&x>=0&&x<t.n){let r=n-(t.t0+x*t.gap);if(r<2*f+p+m){Sm(t.seed,x,Hm),Cm(t.load?t.n-1-x:x,t.seed,Um);let n=l.a+Um.u*u-Um.v*d,a=l.c+Um.u*d+Um.v*u,s=c.floor+Um.y,h=Rm(s,Hm.h),S=Rm(e.sill+.05,Hm.h),C=t.load?r>=f&&r<f+p:r>=p+f&&r<p+f+m,w=t.load?r>=2*f+p:r<p,T=!C&&!w,E=0,D=null;if(T){let n=t.load?r<f:r>=p+f+m,i=t.load?r<f?r:r-f-p:r<p+f?r-p:r-p-f-m;jm(e.walk,Bp(e.walk.len,$.walk.pace,$.walk.acc,i),!n,Wm),Wm.phi=Vm(n?e.home.phi:e.station.phi,Wm.phi,Bm(i/zm)),n||(Wm.phi=Vm(Wm.phi,e.home.phi,Bm((i-(f-zm))/zm))),y=!0;let a=t.load?!n:n;b=a?Im.carry:Im.rest,a&&(D=`hand`)}else C?(E=t.load?(r-f)/p:(r-p-f)/m,Wm.a=e.station.a,Wm.c=e.station.c,Wm.phi=e.station.phi,b=t.load?E<.45?Im.rest+(h-Im.rest)*Bm(E/.45):h+(Im.carry-h)*Bm((E-.45)/.55):Im.carry+(h-Im.carry)*Bm(E/.6),D=`cart`):(E=t.load?(r-2*f-p)/m:r/p,Wm.a=e.home.a,Wm.c=e.home.c,Wm.phi=e.home.phi,b=t.load?Im.carry+(S-Im.carry)*Bm(E/.6):E<.45?Im.rest+(S-Im.rest)*Bm(E/.45):S+(Im.carry-S)*Bm((E-.45)/.55),D=`door`);if(g=Wm.a,_=Wm.c,v=Wm.phi,D&&i){Lm(Wm,b,Hm.h,Gm);let r=Gm.a,i=Gm.c,c=Gm.y,u=v+Math.PI/2;if(D===`cart`){let e=t.load?Bm((E-.3)/.7):1-Bm((E-.25)/.75);r=n+(Gm.a-n)*e,i=a+(Gm.c-a)*e,c=s+(Gm.y-s)*e,u=Vm(l.phi+Um.rot,u,e)}else if(D===`door`){let n=t.load?1-Bm((E-.25)/.75):Bm((E-.3)/.7),a=e.door.a,o=e.door.c+e.inC*.7;r=a+(Gm.a-a)*n,i=o+(Gm.c-o)*n,c=e.sill+.03+(Gm.y-e.sill-.03)*n}o(Hm.shape,r,i,c,u,Hm.l,Hm.h,Hm.w,0,Hm.col,x)}}}s&&s(0,g,_,v,y,b,Im.az)}var nh={perDolly:1,size:{l:2.4,w:1.56,h:1.62},dollyY:.5,bedY:1.1,rollerMs:.35,liftMs:.18,deckU:2.6,deckLow:1.23,rearU:-3.2,intoDoor:2.2};function rh(e,t,n){Em(e,nh.rearU,0,Dm);let r={a:Dm.a,c:Dm.c};Em(e,nh.deckU,0,Dm);let i={a:Dm.a,c:Dm.c},a=n.map((e,t)=>{let a=[e.a,e.c,nh.dollyY];t>0&&a.push(n[0].a,n[0].c,nh.dollyY),a.push(r.a,r.c,nh.bedY,i.a,i.c,nh.deckLow);let o=0;for(let e=3;e<a.length;e+=3)o+=Math.hypot(a[e]-a[e-3],a[e+1]-a[e-2],a[e+2]-a[e-1]);return{pts:a,len:o}});return{loader:e,sill:t,dollies:n.slice(),ways:a}}function ih(e,t){let n=e.ways[t].len/nh.rollerMs,r=Math.max(0,e.sill-nh.deckLow)/nh.liftMs,i=nh.intoDoor/nh.rollerMs+nh.size.l/2/nh.rollerMs;return{roll:n,rise:r,inS:i,cycle:n+2*r+i}}function ah(e,t,n,r,i){let a=0;for(let t=0;t<e.dollies.length;t++)a=Math.max(a,ih(e,t).cycle);let o=e.dollies.length*nh.perDolly,s=Math.max(0,Math.min(o,Math.floor((n-t)/(a+2))));return{t0:t,gap:s>0?Math.max(a+2,(n-t-a)/Math.max(1,s)):a,n:s,load:r,seed:i}}var oh=[0xb8bec2,0xaeb5ba,0xc4c9cc];function sh(e,t,n,r,i){let a=nh.deckLow,o=nh.size,s=e.dollies[0]?.phi??e.loader.phi;for(let c=0;c<t.n;c++){let l=t.load?c:t.n-1-c,u=ih(e,l),d=n-(t.t0+c*t.gap),f=oh[(t.seed+l)%oh.length],p=r(l),m=u.roll+2*u.rise+u.inS,h=t.load?d:m-d;if(d<0||d>=m){(t.load?d<0:d>=m)&&p&&i&&i(5,p.a,p.c,nh.dollyY,p.phi,o.l,o.h,o.w,0,f,c);continue}let g=u.roll,_=g+u.rise,v=_+u.inS;if(a=h<g?nh.deckLow:h<_?nh.deckLow+(e.sill-nh.deckLow)*Bm((h-g)/u.rise):h<v?e.sill:e.sill-(e.sill-nh.deckLow)*Bm((h-v)/u.rise),i){if(h<g)lh(e.ways[l].pts,h/u.roll*e.ways[l].len,ch),i(5,ch.a,ch.c,ch.y,s,o.l,o.h,o.w,0,f,c);else if(h<v){let t=h<_?nh.deckU:nh.deckU+nh.rollerMs*(h-_);Em(e.loader,t,0,Dm),i(5,Dm.a,Dm.c,a,s,o.l,o.h,o.w,0,f,c)}}}return a}var ch={a:0,c:0,y:0};function lh(e,t,n){let r=t;for(let t=3;t<e.length;t+=3){let i=Math.hypot(e[t]-e[t-3],e[t+1]-e[t-2],e[t+2]-e[t-1]);if(r<=i||t===e.length-3){let a=i>1e-9?Math.min(1,r/i):1;n.a=e[t-3]+(e[t]-e[t-3])*a,n.c=e[t-2]+(e[t+1]-e[t-2])*a,n.y=e[t-1]+(e[t+2]-e[t-1])*a;return}r-=i}}var uh={gpu:{l:2.4,w:1.4,h:1.5,reach:0},belt:{l:7.6,w:2.1,h:2.3,reach:2.2},kloader:{l:8.5,w:3.4,h:2.6,reach:2.4},tractor:{l:2.9,w:1.5,h:2.1,reach:0},cart:{l:3.1,w:1.6,h:2.05,reach:0},dolly:{l:3.1,w:1.7,h:2.1,reach:0},fuel:{l:9.2,w:2.5,h:3.2,reach:0},hydrant:{l:7,w:2.4,h:2.4,reach:0},catering:{l:8.6,w:2.5,h:3.9,reach:1.4},water:{l:6.2,w:2.2,h:2.6,reach:1},lav:{l:6.2,w:2.2,h:2.6,reach:1},van:{l:5.2,w:2,h:2.3,reach:0},clean:{l:6,w:2.1,h:2.6,reach:0},tug:{l:6.2,w:2.9,h:2.3,reach:0},stairs:{l:7.8,w:2.4,h:3,reach:2.6},bus:{l:13.5,w:2.9,h:3.1,reach:0},platform:{l:2.6,w:1.6,h:2.6,reach:0},cone:{l:.4,w:.4,h:.5,reach:0},car:{l:4.6,w:1.8,h:1.9,reach:0},mdl:{l:10.5,w:4,h:3,reach:2.6},pdolly:{l:3.6,w:2.7,h:2.6,reach:0},semi:{l:16.5,w:2.55,h:4,reach:0},ops:{l:4.8,w:1.9,h:1.8,reach:0},airstair:{l:1.6,w:.8,h:1.2,reach:0}},dh=.5;function fh(e,t,n){let r=Math.floor((t-e.a0)/dh),i=Math.floor((n-e.c0)/dh);return r<0||i<0||r>=e.na||i>=e.nc?1/0:e.grid[r*e.nc+i]}function ph(e,t,r,i,a=!0){let{pos:o}=e,s=e.index?e.index.length:o.length/3,c=t=>e.index?e.index[t]:t,l=n=>(e.noseGearZ-o[n*3+2])*t.sz,u=e=>o[e*3]*t.sx,d=e=>o[e*3+1]*t.sy,f=1/0,p=-1/0,m=0;for(let e=0;e<s;e++){let t=c(e);f=Math.min(f,l(t)),p=Math.max(p,l(t)),m=Math.max(m,Math.abs(u(t)))}let h=Math.floor(f)-1,g=-Math.ceil(m)-1,_=Math.ceil((p+1-h)/dh)+1,v=Math.ceil(-g*2/dh)+1,y=new Float32Array(_*v).fill(1/0),b=(e,t,n)=>{let r=Math.floor((e-h)/dh),i=Math.floor((t-g)/dh);r>=0&&i>=0&&r<_&&i<v&&n<y[r*v+i]&&(y[r*v+i]=n)};for(let e=0;e+2<s;e+=3){let t=c(e),r=c(e+1),i=c(e+2),a=l(t),o=u(t),s=l(r),f=u(r),p=l(i),m=u(i),x=Math.min(d(t),d(r),d(i));for(let[e,t,r,i]of[[a,o,s,f],[s,f,p,m],[p,m,a,o]]){let a=Math.ceil(n(r-e,i-t)/(dh*.5))+1;for(let n=0;n<=a;n++)b(e+(r-e)*n/a,t+(i-t)*n/a,x)}let S=(s-a)*(m-o)-(p-a)*(f-o);if(Math.abs(S)<1e-6)continue;let C=Math.max(0,Math.floor((Math.min(a,s,p)-h)/dh)),w=Math.min(_-1,Math.floor((Math.max(a,s,p)-h)/dh)),T=Math.max(0,Math.floor((Math.min(o,f,m)-g)/dh)),E=Math.min(v-1,Math.floor((Math.max(o,f,m)-g)/dh));for(let e=C;e<=w;e++){let t=h+(e+.5)*dh;for(let n=T;n<=E;n++){let r=g+(n+.5)*dh,i=((s-t)*(m-r)-(p-t)*(f-r))/S,c=((p-t)*(o-r)-(a-t)*(m-r))/S;i>=0&&c>=0&&i+c<=1&&x<y[e*v+n]&&(y[e*v+n]=x)}}}let x=a?new Float32Array(y.length):y;for(let e=0;a&&e<_;e++)for(let t=0;t<v;t++){let n=1/0;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=e+r,o=t+i;a>=0&&o>=0&&a<_&&o<v&&(n=Math.min(n,y[a*v+o]))}x[e*v+t]=n}let S=e.belly*t.sy;return{nose:(e.noseGearZ-e.noseZ)*t.sz,tail:f,fus:r/2,span:i,belly:S,sill:e.doorY===void 0?S+r*.55:e.doorY*t.sy,doors:(e.doors??[]).map(e=>({...e,station:e.station*t.sz,sill:e.sill*t.sy,skin:e.skin*t.sx,crown:e.crown*t.sy,width:e.width*t.sz})),...e.airstair?{airstair:!0}:{},eng:e.engines.map(n=>({a:(e.noseGearZ-n.z)*t.sz,c:n.x*t.sx,r:e.nacelle/2*t.sy})),grid:x,a0:h,c0:g,na:_,nc:v}}function mh(e,t,n,r=0){let i=uh[e],a=Math.cos(t.phi),o=Math.sin(t.phi),s=Math.max(1,Math.ceil(i.l/.5)),c=Math.max(1,Math.ceil(i.w/.5));for(let e=0;e<=s;e++){let l=-i.l/2+i.l*e/s;if(!(l>i.l/2-r))for(let e=0;e<=c;e++){let r=-i.w/2+i.w*e/c;if(!n(t.a+l*a-r*o,t.c+l*o+r*a))return!1}}return!0}var hh=.5;function gh(e,t,n,r=!1){let i=uh[t].h+hh;return mh(t,n,(t,n)=>fh(e,t,n)>i,r?uh[t].reach:0)}function _h(e,t,n=.6){let r=uh[e];return{a:t.a,c:t.c,ua:Math.cos(t.phi),uc:Math.sin(t.phi),hu:r.l/2+n,hv:r.w/2+n}}function vh(e,t,n){let r=(t-e.a)*e.ua+(n-e.c)*e.uc,i=-(t-e.a)*e.uc+(n-e.c)*e.ua;return Math.abs(r)<e.hu&&Math.abs(i)<e.hv}var yh={openDeg:50,foldS:6};function bh(e){if(!e)return 0;let t=Math.min(e.since,e.left)/yh.foldS;return Math.max(0,Math.min(1,t))}var xh={u0:-3.9,steps:14,run:7.2/14,rise:3.05/14,base:.35,platform:[3.3,3.95],top:3.4,tread:[-.22,1.02],v:.4};function Sh(e){if(e<xh.u0)return 0;let t=Math.floor((e-xh.u0)/xh.run);return t>=xh.steps-1?xh.top:xh.base+(t+1)*xh.rise}function Ch(e){return e>0?Math.min(2.6,Math.max(.3,e/xh.top)):1}var wh={hinge:[-2.4,1.35],end:[3.8,3.6],stowed:2},Th={stairs:{front:xh.platform[1],v:xh.v},belt:{front:wh.end[0],v:0},catering:{front:4.3,v:0},kloader:{front:4.25,v:0},mdl:{front:5.9,v:0}},Eh=.05,Dh=.3,Oh={floor:1.32,roof:3.9},kh=.18,Ah={a:3.65,c:0,phi:Math.PI};function jh(e,t,n=!1,r){let i=t=>e.doors.find(e=>e.id===t.id&&e.side===t.side)??[...e.doors].filter(e=>e.side===t.side&&e.use!==`cargo`).sort((e,n)=>Math.abs(e.station-t.station)-Math.abs(n.station-t.station))[0],a=t=>{let n=i(t);return{...t,skin:n?.skin??e.fus-.1,crown:n?.crown??1/0}};if(r?.length)return r.filter(t=>t.station>0&&t.station<e.nose-e.tail&&t.sill>0).map(a);let o=Kp(t);if(e.doors.length){let r=(t,n)=>e.doors.find(e=>e.id===t&&e.side===n),i=e.doors.find(e=>e.side===`L`&&e.use===`pax`);if(!i)return[];let s=[{...i,id:`L1`}];if(e.airstair)return[...s,...e.doors.filter(e=>e.use===`cargo`)];let c=e.doors.filter(e=>e.side===`L`&&e.use===`pax`&&e.station>i.station).sort((e,t)=>t.station-e.station)[0];if(!n&&c&&(o.doors===2||t===`narrow`)&&s.push(c),n){let n=e.nose-e.tail;s.push(a({id:`MD`,side:`L`,station:(t===`b747`||t===`widerk`||t===`jumbo`||t===`quad`?.74:.27)*n,sill:i.sill,width:3.4,use:`mainDeck`}))}if(t!==`light`&&!n){let n=e.doors.filter(e=>e.side===`R`&&e.use===`service`).sort((e,t)=>t.station-e.station),r=t===`regional`||t===`rearjet`||t===`turboprop`;s.push(...r?n.slice(-1):n.slice(0,o.catering))}if(t!==`light`){let e=[r(`FH`,`R`),r(`AH`,`R`)].filter(e=>!!e);s.push(...o.holds===1?e.slice(1):e);let t=o.uld?r(`BK`,`R`):void 0;t&&s.push(t)}return s}let s=e.nose-e.tail,c=(t,n,r,i,a=.85)=>({id:t,side:n,station:r,sill:e.sill,width:a,use:i,skin:e.fus-.1,crown:1/0}),l=[c(`L1`,`L`,e.nose-Math.min(e.nose*.15,e.nose-.13*s),`pax`)];return n||o.doors!==2&&t!==`narrow`||l.push(c(t===`narrow`?`L2`:`L4`,`L`,(t===`narrow`?.84:.8)*s,`pax`)),n&&l.push(c(`MD`,`L`,(t===`b747`||t===`widerk`||t===`jumbo`||t===`quad`?.74:.27)*s,`mainDeck`,3.4)),t!==`light`&&!n&&(l.push(c(t===`narrow`?`R2`:`R4`,`R`,(t===`narrow`?.85:.86)*s,`service`)),o.catering===2&&l.push(c(`R2`,`R`,.26*s,`service`))),l}function Mh(e,t,r,i=!1,a,o){let s=Kp(t),c=e.nose-e.tail,l=t=>e.nose-t*c,u=jh(e,t,i,a),d=u.filter(e=>e.side===`L`&&e.use===`pax`).sort((e,t)=>e.station-t.station),f=d[0],p=d.length>1?d[d.length-1]:void 0,m=u.filter(e=>e.side===`R`&&e.use===`service`).sort((e,t)=>t.station-e.station),h=u.find(e=>e.use===`mainDeck`),g=u.filter(e=>e.use===`cargo`&&e.side===`R`),_=t=>e.nose-t.station,v=[],y={},b=(t,n,r)=>gh(e,t,n,r)&&mh(t,n,(e,t)=>!v.some(n=>vh(n,e,t)),r?uh[t].reach:0),x=(t,n,r,i,a,o=0,s=8)=>{let c=uh[t];for(let l=0;l<=(a?0:12);l+=.5)for(let u=0;u<=s*4;u++){let s=(u%2?1:-1)*Math.ceil(u/2)*.5,d=a?r*(e.fus-.1+c.l/2-c.reach*.5+l):r*(e.fus+o+l),f={a:n+s,c:d,phi:i};if(b(t,f,a))return f}return null},S=(t,r,i)=>{let a=uh[t],o=a.h+hh,s=Math.ceil(n(i.a-r.a,i.c-r.c)/.5);for(let t=0;t<=s;t++){let n=r.a+(i.a-r.a)*t/s,c=r.c+(i.c-r.c)*t/s;for(let t of[-a.w/2,0,a.w/2])if(fh(e,n,c+t)<=o)return!1}return!0},C=(t,n,r,i,a=0)=>{let o=uh[t],s=Math.cos(n.phi),c=Math.sin(n.phi),l={a:e.nose+14,c:i*(e.fus+4+Math.abs(n.c)*.25)},u=[i*(e.span/2+3+o.w/2),i*(e.span/2-o.w/2-.5)];if(t===`platform`)return[{path:[n.a,n.c,n.a,n.c]}];let d=(e,n)=>{for(let r=0;r+3<e.length-(n?2:0);r+=2)if(!S(t,{a:e[r],c:e[r+1]},{a:e[r+2],c:e[r+3]}))return!1;return!0},f=[];if(a){let e=[n.a,n.c,l.a,n.c];if(!d(e,!1))return[];for(let t of[0,3,6,10]){let r=n.a-a-4-t;for(let t of u){let i=[l.a,l.c,l.a,t,r,t,r,n.c,n.a,n.c];d(i,!1)&&f.push({path:i,out:e})}}return f}if(!r&&s>.5){let e={a:n.a+o.l+3,c:n.c},t={path:[l.a,l.c,e.a,e.c,n.a,n.c],out:[n.a,n.c,l.a,n.c]};return d(t.path,!1)&&d(t.out,!1)?[t]:[]}for(let[e,t]of r?[[0,0],[.6,0],[-.6,0],[1,0]]:[[0,6],[0,11],[.5,8],[-.5,8]]){let i=r?o.l+3:t,a={a:n.a-(s*Math.cos(e)+Math.sin(e))*i,c:n.c-c*Math.cos(e)*i};for(let e of[[l.a,l.c,a.a,a.c,n.a,n.c],...u.map(e=>[l.a,l.c,l.a,e,a.a,e,a.a,a.c,n.a,n.c])])d(e,r)&&f.push({path:e})}return f},w=(t,n,r,i,a,o={},s=0)=>{if(!r)return;let c=n===`platform`?`still`:s?`train`:!i&&Math.cos(r.phi)>.5?`back`:`nose`,l=(t,r)=>C(n,t,i,a,s).flatMap(o=>Array.from({length:r===`nose`?6:1},(s,c)=>{let l={...o,at:t};return r!==`still`&&Qh.set(l,()=>ng(e,n,t,o,r,i,a,c)),l})),u=l(r,c);c===`back`&&(u=[...u,...l({...r,phi:r.phi+Math.PI},`nose`)]);let d=c===`still`?u[0]:u.find(e=>!!eg(e));d&&(r=d.at??r,u=u.filter(e=>!$h.has(e)),v.push(_h(n,r)),y[t]={kind:n,...o,path:d.path,out:d.out,drive:d.drive,ways:u,at:r})},T=-Math.PI/2,E=Math.PI/2,D=(e,t,n)=>{let r=n>0?T:E,i=Th[e]??{front:uh[e].l/2,v:0},a=-Math.sin(r),o=_(t)-a*i.v,s=n*(t.skin+Eh+i.front),c=e===`catering`?.45:.1;for(let t of[0,.05,-.05,.1,-.1,.2,-.2,.3,-.3,.45,-.45].filter(e=>Math.abs(e)<=c)){let n={a:o+t,c:s,phi:r};if(b(e,n,!0))return n}return null};if((r||i)&&f&&!e.airstair&&(w(`stairsF`,`stairs`,D(`stairs`,f,-1),!0,-1,{lift:f.sill,sill:f.sill}),!i&&p&&w(`stairsA`,`stairs`,D(`stairs`,p,-1),!0,-1,{lift:p.sill,sill:p.sill})),i&&h){let t=D(`mdl`,h,-1);if(t){w(`mdl`,`mdl`,t,!0,-1,{lift:h.sill-Dh,sill:h.sill});let n=uh.tractor.l+11.7,r=uh.mdl.l+1.2;e:for(let i=0;i<=10;i+=.5)for(let a=0;a<=32;a++){let o={a:t.a+2+(a%2?1:-1)*Math.ceil(a/2)*.5,c:-(e.fus+r+i),phi:0};if(!b(`tractor`,o,!1)||!zh(e,o,3,`pdolly`,v,3.9)||!S(`tractor`,o,{a:e.nose+14,c:o.c}))continue;let s={a:o.a-n-4,c:o.c};if(S(`tractor`,{a:s.a,c:-(e.span/2+4)},s)&&S(`tractor`,s,o)){for(let e=0;e<3;e++)v.push(_h(`pdolly`,{a:o.a-Rh(e,3.9),c:o.c,phi:0}));if(w(`trainM`,`tractor`,o,!1,-1,{cars:{kind:`pdolly`,n:3,pitch:3.9}},n),y.trainM)break e;v.length-=3}}}}!i&&e.airstair&&f&&w(`catA`,`van`,x(`van`,_(f)+4,-1,0,!1,2.5,6),!1,-1),!i&&m[0]&&(w(`catA`,`catering`,D(`catering`,m[0],1),!0,1,{lift:m[0].sill,sill:m[0].sill,roof:m[0].crown}),m[1]&&w(`catF`,`catering`,D(`catering`,m[1],1),!0,1,{lift:m[1].sill,sill:m[1].sill,roof:m[1].crown})),w(`gpu`,`gpu`,x(`gpu`,e.nose*.45,1,0,!1,1.6,4),!1,1);let O=s.uld?`kloader`:`belt`,k=s.uld?`dolly`:`cart`;s.uld;let A=(t,n,r,i=O,a=k)=>{let o=D(i,r,1);if(!o)return;w(t,i,o,!0,1,{sill:r.sill});let s=uh[i].l+1.2,c=uh.tractor.l+10.2;for(let t=0;t<=10;t+=.5)for(let r=0;r<=32;r++){let i={a:o.a+2+(r%2?1:-1)*Math.ceil(r/2)*.5,c:e.fus+s+t,phi:0};if(!b(`tractor`,i,!1)||!zh(e,i,3,a,v)||!S(`tractor`,i,{a:e.nose+14,c:i.c}))continue;let l={a:i.a-c-4,c:i.c};if(S(`tractor`,{a:l.a,c:e.span/2+4},l)&&S(`tractor`,l,i)){for(let e=0;e<3;e++)v.push(_h(a,{a:i.a-uh.tractor.l/2-1.85-e*3.4,c:i.c,phi:0}));if(w(n,`tractor`,i,!1,1,{cars:{kind:a,n:3}},c),y[n])return;v.length-=3}}},j=(t,n)=>e.doors.length?g.find(e=>e.id===t):{id:t,side:`R`,station:n*c,sill:e.belly+.3,width:1.5,use:`cargo`,skin:e.fus*.6,crown:1/0},M=e.airstair?u.find(e=>e.id===`AH`&&e.use===`cargo`):void 0;if(M){let t=M.side===`L`?-1:1,n={a:_(M),c:t*M.skin},r=uh.cart,i=[];for(let a of[t>0?T:E,0]){let o=a===0?r.w/2:r.l/2;for(let r=0;r<=9;r+=.25)for(let s=-9;s<=9;s+=.25){let c={a:n.a+s,c:t*(e.fus+.4+r+o),phi:a},l=Math.hypot(c.a-n.a,c.c-n.c);Math.abs(c.c-n.c)-o<Lh||b(`cart`,c,!1)&&i.push({p:c,d:l})}}i.sort((e,t)=>e.d-t.d);for(let e=0;e<i.length&&e<80&&!y.holdA;e++)w(`holdA`,`cart`,i[e].p,!1,t,{sill:M.sill,door:n})}let N=t===`light`||e.airstair?void 0:s.holds===1?j(`AH`,t===`turboprop`?.78:.25):j(`FH`,.25);N&&A(`holdF`,`trainF`,N);let P=s.holds>=2&&!e.airstair?j(`AH`,s.uld?.66:.69):void 0;P&&A(`holdA`,`trainA`,P);let F=s.uld?j(`BK`,.8):void 0;if(F){let e=v.length;A(`bulk`,`trainB`,F,`belt`,`cart`),y.bulk&&!y.trainB&&(delete y.bulk,v.length=e)}let I=e.eng.filter(e=>e.c>0).sort((e,t)=>e.c-t.c)[0];if(t!==`light`){let t=s.hydrant?`hydrant`:`fuel`,n=I?I.c+I.r+3.5+uh[t].w/2:e.fus+6,r=null;for(let i=0;i<=8&&!r;i+=.5)for(let a=(I?I.a:l(.4))-8;a<e.nose+4;a+=.5){let o={a,c:n+i,phi:0};if(b(t,o,!1)&&S(t,o,{a:e.nose+14,c:o.c})){r=o;break}}if(r){let n;for(let i=0;i<40;i++){let a=r.a-uh[t].l/2-i*.5,o=fh(e,a,r.c);if(o<12){n=[a,r.c,o];break}}w(`fuel`,t,r,!1,1,{hose:n})}}t!==`light`&&t!==`turboprop`&&!i&&!e.airstair&&(w(`water`,`water`,x(`water`,l(.76),1,T,!0,0,10),!0,1),w(`lav`,`lav`,x(`lav`,l(.74),-1,E,!0,0,10),!0,-1)),i||w(`clean`,`clean`,x(`clean`,e.nose+2,1,Math.PI,!1,5,6),!1,1),I&&(w(`platform`,`platform`,x(`platform`,I.a-1,1,0,!1,I.c+I.r+.4-e.fus,2),!1,1),w(`maint`,`van`,x(`van`,I.a+7,1,Math.PI,!1,I.c+1-e.fus,6),!1,1));for(let t=Math.max(e.nose+1+uh.tug.l/2,Ah.a+3);t<=e.nose+12;t+=.5){let e={a:t,c:0,phi:Math.PI};if(!b(`tug`,e,!1))continue;w(`tug`,`tug`,e,!1,1);let n=y.tug;if(n){let t=Wp(`tug`),r=t.rearAxle,i=[{gear:1,pts:[e.a+r,e.c,Ah.a+r,Ah.c]}];n.connect=Fp(t,i,{x:e.a,y:e.c,psi:e.phi},`start`,{dist:1.2,speed:.3,stop:!0})??void 0,n.connectFast=Fp(t,i,{x:e.a,y:e.c,psi:e.phi},`start`)??void 0}break}let ee={};if(r&&!i){let t=uh.bus,r=(t,n)=>{for(let r of[-1,0,1])for(let i of[-1,0,1])if(fh(e,t+r,n+i)!==1/0)return!1;return!0},i=(e,t)=>{let i=Math.max(1,Math.ceil(n(t.a-e.a,t.c-e.c)/.5));for(let n=0;n<=i;n++)if(!r(e.a+(t.a-e.a)*n/i,e.c+(t.c-e.c)*n/i))return!1;return!0};for(let[e,n,a]of[[`stairsF`,`bus`,1],[`stairsA`,`bus2`,-1]]){let o=y[e];if(!o)continue;let s=Ih(o),c=!1;for(let o=0;o<30&&!c;o++)for(let l=0;l<16&&!c;l++){let u={a:s.a+a*(t.w/2+2.5+o*.5),c:s.c-(t.l/2+1.5+l*.5),phi:Math.PI/2};if(!mh(`bus`,u,r)||!b(`bus`,u,!1))continue;let d={a:u.a-a*(t.w/2+.4),c:u.c+t.l/2-3};i(d,s)&&(w(n,`bus`,u,!1,-1),y[n]&&(ee[e]=[s.a,s.c,d.a,d.c],c=!0))}}}let L=[{a:l(.55),c:e.span/2+.8,phi:0},{a:l(.55),c:-e.span/2-.8,phi:0},{a:e.nose+1.5,c:0,phi:0},{a:e.tail-1.2,c:0,phi:0},...e.eng.map(e=>({a:e.a+2.2,c:e.c,phi:0}))],te=l(.55),R=[e.nose+2,0,te+3,e.span/2+2,te-4,e.span/2+2,e.tail+6,e.fus+4,e.tail-2,0,e.tail+6,-e.fus-4,te-4,-e.span/2-2,te+3,-e.span/2-2],ne;if(e.airstair&&f&&!i){let t=yh.openDeg*Math.PI/180,n=f.sill/Math.sin(t),r=_(f),i=-f.skin,a={a:r,c:i-n*Math.cos(t)},o=-(e.fus+6);ne={a:r,c:i,phi:-Math.PI/2,sill:f.sill,len:n,foot:a,walk:[a.a,a.c,a.a-.5,o,e.nose+6,o]}}return{hull:e,slots:y,cones:L,walk:R,paxWays:ee,...ne?{airstair:ne}:{},...o===void 0?{}:{bags:o}}}var Nh=(xh.platform[0]+xh.platform[1])/2,Ph=xh.u0-.6;function Fh(e,t){let n=Math.cos(e.phi),r=Math.sin(e.phi);return{a:e.a+n*t-r*xh.v,c:e.c+r*t+n*xh.v}}function Ih(e){return Fh(e.at,Ph)}var Lh=1.5;function Rh(e,t=3.4){return uh.tractor.l/2+1.85+(t-3.4)/2+e*t}function zh(e,t,n,r,i,a=3.4){for(let o=0;o<n;o++){let n={a:t.a-Rh(o,a),c:t.c,phi:0};if(!gh(e,r,n)||!mh(r,n,(e,t)=>!i.some(n=>vh(n,e,t))))return!1}return!0}var Bh={stand:0,walk:1,marshal:2,load:3,sit:6},Vh=new WeakMap;function Hh(e){let t=Vh.get(e);return t||Vh.set(e,t={items:[],people:[],lines:[],bags:[]}),t}function Uh(e,t,n,r,i,a,o,s,c,l,u){if(!e.bags)return;let d=Hh(e).bags,f=e.bags.length,p=d[f];p?(p.shape=t,p.a=n,p.c=r,p.y=i,p.phi=a,p.l=o,p.h=s,p.w=c,p.tilt=l,p.col=u):d[f]=p={shape:t,a:n,c:r,y:i,phi:a,l:o,h:s,w:c,tilt:l,col:u},e.bags.push(p)}function Wh(e,t,n,r,i,a,o,s){let c=Hh(e).items,l=e.items.length,u=c[l];u?(u.kind=t,u.a=n,u.c=r,u.phi=i,u.lift=a,u.moving=o,u.top=s):c[l]=u={kind:t,a:n,c:r,phi:i,lift:a,moving:o,top:s},e.items.push(u)}function Gh(e,t,n,r,i,a,o,s,c,l){let u=Hh(e).people,d=e.people.length,f=u[d];f?(f.a=t,f.c=n,f.phi=r,f.anim=i,f.ph=a,f.y=o,f.pax=s,f.sig=c,f.sk=void 0,f.wands=l):u[d]=f={a:t,c:n,phi:r,anim:i,ph:a,y:o,pax:s,sig:c,sk:void 0,wands:l},f.ae=void 0,f.aaz=void 0,e.people.push(f)}function Kh(e,t,n,r,i,a,o){let s=Hh(e).lines,c=e.lines.length,l=s[c];l?(l.a0=t,l.c0=n,l.y0=r,l.a1=i,l.c1=a,l.y1=o):s[c]=l={a0:t,c0:n,y0:r,a1:i,c1:a,y1:o},e.lines.push(l)}var qh={a:0,c:0,phi:0,moving:!1},Jh={x:0,y:0,psi:0,v:0,steer:0},Yh={x:0,y:0,psi:0};function Xh(e,t,n,r=0,i=0){let a=e.drive,o=null,s=0;if(a){let e=t.since+Math.min(a.in.T,45),n=-t.left+Math.max(0,a.out.T-40);if(e<0)return!1;if(e<a.in.T)o=a.in,s=e;else if(n>0){if(n>a.out.T)return!1;o=a.out,s=n}}else if(t.since<0||t.left<0)return!1;if(o?(Lp(o,s,Jh),Wh(n,e.kind,Jh.x,Jh.y,Jh.psi,i,!0)):Wh(n,e.kind,e.at.a,e.at.c,e.at.phi,r,!1),e.cars){let t=o?Zh(o,s):0;for(let r=0;r<e.cars.n;r++){let i=Rh(r,e.cars.pitch);o?(o===a?.out||t-i>=0)&&(Rp(o,t-i,Yh),Wh(n,e.cars.kind,Yh.x,Yh.y,Yh.psi,0)):Wh(n,e.cars.kind,e.at.a-Math.cos(e.at.phi)*i,e.at.c-Math.sin(e.at.phi)*i,e.at.phi,0)}}return!o}function Zh(e,t){if(t<=0)return 0;if(t>=e.T)return e.length;let n=0,r=e.n-1;for(;r-n>1;){let i=n+r>>1;e.t[i]<=t?n=i:r=i}let i=e.t[r]-e.t[n];return e.s[n]+(i>1e-9?(t-e.t[n])/i*(e.s[r]-e.s[n]):0)}var Qh=new WeakMap,$h=new WeakSet;function eg(e){if(e.drive)return e.drive;let t=Qh.get(e);if(!t)return null;Qh.delete(e);let n=t();return n?e.drive=n:$h.add(e),n}function tg(e,t,n,r){let i=uh[t],a=i.h+hh;for(let t=0;t<n.n;t++){let o=(r===`end`?n.length-n.s[t]<i.l:r===`start`&&n.s[t]<i.l)?i.reach:0,s=Math.cos(n.psi[t]),c=Math.sin(n.psi[t]);for(let r=-i.l/2;r<=i.l/2-o+1e-6;r+=Math.min(1,i.l))for(let o of[-i.w/2,0,i.w/2])if(fh(e,n.x[t]+r*s-o*c,n.y[t]+r*c+o*s)<=a)return!1}return!0}function ng(e,t,r,i,a,o,s,c=0){let l=Wp(t),u={x:r.a,y:r.c,psi:r.phi},d=Math.cos(r.phi),f=Math.sin(r.phi),p=o?{dist:3,speed:.5,stop:!0}:{dist:2,speed:1};if(a===`train`){if(!i.out)return null;let n=Fp(l,[{gear:1,pts:i.path}],u,`end`,{dist:2,speed:1.2});if(!n||!tg(e,t,n,null))return null;let r=Fp(l,[{gear:1,pts:i.out}],u,`start`);return r&&tg(e,t,r,null)?{in:n,out:r}:null}if(a===`back`){if(!i.out)return null;let n=Fp(l,[{gear:1,pts:i.out}],u,`start`);if(!n||!tg(e,t,n,null))return null;let a={a:i.path[0],c:i.path[1]},o=uh[t].l,c=l.minRadius*1.3,p={a:r.a+d*(o+3),c:r.c+f*(o+3)};for(let i of[s,-s]){let o=p.a-5,s=[a.a,a.c,o+6,r.c+i*2*c];for(let e=0;e<=8;e++){let t=e/8*Math.PI;s.push(o-c*Math.sin(t),r.c+i*c+i*c*Math.cos(t))}s.push(p.a,p.c);let d=Fp(l,[{gear:1,pts:s},{gear:-1,pts:[p.a,p.c,r.a,r.c]}],u,`end`,{dist:2,speed:.8});if(d&&tg(e,t,d,null))return{in:d,out:n}}return null}let m=ig.get(i.path);if(m===void 0){let n=Fp(l,[{gear:1,pts:i.path}],u,`end`,p);m=n&&tg(e,t,n,o?`end`:null)?n:null,ig.set(i.path,m)}if(!m)return null;let h=i.path,g=n(h[h.length-4]-r.a,h[h.length-3]-r.c),_=rg[c%rg.length],v=uh[t].l,y=c<2?[0,3]:c<4?[6,10]:[-1];for(let r of y){let i=Math.min(m.length-1,r<0?_>0?v*.5+l.minRadius+1:v*.5+2:Math.max(g,v*.5+2)+r+(_>0?l.minRadius:0)),a=[];for(let e=m.n-1;e>=0&&m.length-m.s[e]<=i+1e-6;e--)a.push(m.x[e],m.y[e]);if(a.length<4)continue;let s=a[a.length-2],c=a[a.length-1],d=[];for(let e=h.length-4;e>=0;e-=2)(d.length||n(h[e]-s,h[e+1]-c)>l.minRadius*1.5)&&d.push(h[e],h[e+1]);if(!d.length)continue;let f=Fp(l,[{gear:-1,pts:a},{gear:_,pts:[],turn:Math.atan2(d[1]-c,d[0]-s)},{gear:1,pts:d,fromHere:!0}],u,`start`);if(f&&tg(e,t,f,o?`start`:null))return{in:m,out:f}}return null}var rg=[-1,1],ig=new WeakMap,ag=1.1,og=.7,sg=6;function cg(e,t,r,i){let a=e.length/2,o=0;for(let t=0;t<a;t++)o+=Vp(n(e[(t+1)%a*2]-e[t*2],e[(t+1)%a*2+1]-e[t*2+1]),ag,og)+sg;let s=o>0?t%o:0;for(let t=0;t<a;t++){let o=(r+t)%a,c=e[o*2],l=e[o*2+1],u=e[(o+1)%a*2],d=e[(o+1)%a*2+1],f=n(u-c,d-l),p=Vp(f,ag,og);if(s<sg){i.a=c,i.c=l,i.phi=Math.atan2(d-l,u-c),i.moving=!1;return}if(s-=sg,s<p){let e=f>0?Bp(f,ag,og,s)/f:0;i.a=c+(u-c)*e,i.c=l+(d-l)*e,i.phi=Math.atan2(d-l,u-c),i.moving=!0;return}s-=p}i.a=e[r*2],i.c=e[r*2+1],i.moving=!1}var lg={gpu:[`gpu`],unload:[`holdF`,`holdA`,`bulk`,`trainF`,`trainA`,`trainB`],mainDeck:[`mdl`,`trainM`],load:[`holdF`,`holdA`,`bulk`,`trainF`,`trainA`,`trainB`],catering:[`catA`,`catF`],fuel:[`fuel`],topup:[`fuel`],water:[`water`],lav:[`lav`],cleaning:[`clean`],maint:[`maint`,`platform`],tug:[`tug`]};function ug(e,t,n,r,i,a,o,s=0){let{slots:c,hull:l}=t,u=t=>qp(e.seed*7+t),d=r.find(e=>e.service===`door`),f={};for(let e of[`stairsF`,`stairsA`]){let t=c[e];if(!t||!d)continue;let n=i.items.length;Xh(t,d,i,t.lift??l.sill,t.lift??l.sill)&&(f[e]=i.items[n])}for(let p of r){let r=p.service;if(r===`chocks`){if(p.since<0)continue;for(let e of t.cones)Wh(i,`cone`,e.a,e.c,0,0);a&&(p.since<50||p.left<70&&p.left>0)&&Gh(i,1.2,-2.1,0,Bh.load,u(1));continue}if(r===`door`){let e=t.airstair,n=bh(p);e&&n>0&&Wh(i,`airstair`,e.a,e.c,e.phi,e.sill,!1,n);continue}if(r===`deboard`||r===`board`){c.bus?$g(e,t,p,n,i,a,r===`board`,f,d?.win??null):t.airstair&&d&&a&&Zg(e,t.airstair,p,n,i,r===`board`,d);continue}if(r===`walkround`||r===`check`){if(!a||p.since<0||p.left<0)continue;cg(t.walk,p.since,Math.floor(u(3)*8),qh),Gh(i,qh.a,qh.c,qh.phi,qh.moving?Bh.walk:Bh.stand,u(4));continue}if(r===`marshal`){if(!a||e.leaving)continue;let t=l.nose-(l.nose-l.tail)*.55;Gh(i,2.5,-2.5,Math.PI,Bh.stand,u(5),void 0,void 0,`rest`);for(let n of[-1,1])(!e.wingWalk||e.wingWalk[n<0?0:1])&&Gh(i,t,n*(l.span/2+1.5),-n*(Math.PI/2),Bh.stand,u(6+n),void 0,void 0,`hold`,!0);continue}let m=lg[r];if(!m)continue;let h=s>0&&(r===`unload`||r===`load`);h&&(fg.holdF.on=fg.holdA.on=fg.trainF.on=fg.trainA.on=fg.bulk.on=fg.trainB.on=!1);for(let t of m){let s=c[t];if(!s||r===`tug`&&o)continue;let d=e.pushAt===void 0?1/0:e.tugAt??e.pushAt-90;if(r===`tug`&&s.connect&&n>=d&&p.since>=0){let t=s.connectFast&&e.pushAt-d<s.connect.T?s.connectFast:s.connect,r=n-d;Lp(t,r,Jh),Wh(i,`tug`,Jh.x,Jh.y,Jh.psi,0,r<t.T);continue}let f=0,m=s.drive?p.since-Math.max(0,s.drive.in.T-45):p.since,g=s.drive?p.left-Math.max(0,s.drive.out.T-40):p.left,_=m>0&&g>0;if(s.lift&&_&&(f=+Math.min(s.lift,Math.min(m,g)*.06)),s.kind===`kloader`&&_&&(f=((s.sill??l.belly+.3)-kh)*(.5+.5*Math.sin(n*.08+u(9)*6))),s.kind===`kloader`&&h&&(t===`holdF`||t===`holdA`)){let i=c[t===`holdF`?`trainF`:`trainA`];if(i?.cars){let a=jg(s,i);f=_?sh(a,Ng(p,s,i,a,r===`load`,t===`holdF`?`F`:`A`,e.seed),n,kg,null)-kh:0}}s.kind===`belt`&&(f=_?s.sill??0:0),s.kind===`mdl`&&(f=_?1+((s.lift??5)-1)*(.5+.5*Math.sin(n*.07+u(10)*6)):0);let v=i.items.length,y=Xh(s,p,i,f);if(h&&t in fg){let e=fg[t];e.on=!0,e.i0=v,e.i1=i.items.length,e.there=y}if(i.items.length>v&&(s.kind===`mdl`&&(i.items[v].top=s.sill),s.kind===`catering`&&(i.items[v].top=s.roof)),!y||(s.hose&&Kh(i,s.at.a-uh[s.kind].l/2+.3,s.at.c,1.2,s.hose[0],s.hose[1],s.hose[2]),!a))continue;let b=uh[s.kind],x=Math.cos(s.at.phi),S=Math.sin(s.at.phi);if((!h||s.kind!==`belt`||t!==`holdF`&&t!==`holdA`||!c.trainF?.cars&&!c.trainA?.cars)&&!(h&&t===`bulk`&&c.trainB?.cars)&&!(h&&s.kind===`cart`&&s.door)){if(s.kind===`belt`||s.kind===`kloader`){let e=s.at.a-x*(b.l/2+.8),t=s.at.c-S*(b.l/2+.8);Gh(i,e+.9,t,s.at.phi,Bh.load,u(11)),s.kind===`belt`&&Gh(i,e-.9,t,s.at.phi,Bh.load,u(12))}else s.kind===`cart`?Gh(i,s.at.a+x*(b.l/2+.6),s.at.c+S*(b.l/2+.6),s.at.phi,Bh.load,u(11)):s.kind===`fuel`||s.kind===`hydrant`?Gh(i,s.at.a-x*(b.l/2+.8),s.at.c-b.w/2-.6,Math.PI/2,Bh.stand,u(13)):s.kind===`platform`?Gh(i,s.at.a,s.at.c,-Math.PI/2,Bh.load,u(14),Qg):s.kind===`gpu`&&p.since<40&&Gh(i,s.at.a-1.4,s.at.c-1.2,-Math.PI/2,Bh.load,u(15))}}if(h){pg=i,mg=a,hg=e.seed;let o=r===`load`;for(let r=0;r<dg.length;r++){let l=dg[r][0],u=dg[r][1],d=dg[r][2],f=c[l],m=+(r===0),h=dg[m][1],g=r<2&&!c[u]?.cars,_=g?h:u,v=c[_];if(f?.kind!==`belt`||!v?.cars||!fg[l].on)continue;let y=v.cars.n,b=y;if(g){let n=Kp(e.cls),r=c[dg[m][0]]?.kind===`belt`?wm(n.pax,t.bags,n.holds,dg[m][2],e.seed+(o?101:0)):0;b=Math.max(1,y-Math.ceil(r/$.cart.capacity))}let x=Eg(t,f,v,g,b),S=Og(e,t,p,f,v,x,o,d),C=fg[_];gg=C.on?i.items:null,_g=C.i0+1,vg=C.i1,yg=g,bg=y,qm(x,S,n,fg[l].there&&C.on&&C.there,s===2,xg,Sg,a?Cg:null,a?wg:null)}for(let t=0;t<dg.length;t++){let r=dg[t][0],a=dg[t][1],s=c[r],l=c[a];if(s?.kind!==`kloader`||!l?.cars||!fg[a].on)continue;let u=jg(s,l),d=fg[a];gg=i.items,_g=d.i0+1,vg=d.i1,yg=!1,sh(u,Ng(p,s,l,u,o,dg[t][2],e.seed),n,xg,Sg)}let l=c.holdA;if(l?.kind===`cart`&&l.door&&fg.holdA.on){let r=Fg(l),c=Lg(e,t,p,l,r,o),u=i.items[fg.holdA.i0];th(r,c,n,fg.holdA.there,s===2,u??null,Sg,a?Cg:null)}}}}var dg=[[`holdF`,`trainF`,`F`],[`holdA`,`trainA`,`A`],[`bulk`,`trainB`,`B`]],fg={holdF:{on:!1,i0:0,i1:0,there:!1},holdA:{on:!1,i0:0,i1:0,there:!1},trainF:{on:!1,i0:0,i1:0,there:!1},trainA:{on:!1,i0:0,i1:0,there:!1},bulk:{on:!1,i0:0,i1:0,there:!1},trainB:{on:!1,i0:0,i1:0,there:!1}},pg=null,mg=!1,hg=0,gg=null,_g=0,vg=0,yg=!1,bg=0;function xg(e){let t=_g+(yg?bg-1-e:e);return gg&&t<vg?gg[t]:null}function Sg(e,t,n,r,i,a,o,s,c,l){pg&&Uh(pg,e,t,n,r,i,a,o,s,c,l)}function Cg(e,t,n,r,i,a,o){if(!pg||!mg)return;Gh(pg,t,n,r,i?Bh.walk:Bh.stand,qp(hg*7+11+e));let s=pg.people[pg.people.length-1];s.ae=a,s.aaz=o}function wg(e,t,n,r,i,a){if(!pg||!mg)return;Gh(pg,e,t,r,Bh.sit,qp(hg*7+19),n-.88);let o=pg.people[pg.people.length-1];o.ae=i,o.aaz=a}var Tg=new WeakMap;function Eg(e,t,n,r=!1,i=n.cars?.n??0){let a=Tg.get(t);if(a&&a.tr===n&&a.rev===r&&a.use===i)return a.w;let o=[],s=n.cars?.n??0;for(let e=0;e<Math.min(i,s);e++){let t=Rh(r?s-1-e:e,n.cars?.pitch);o.push({a:n.at.a-Math.cos(n.at.phi)*t,c:n.at.c-Math.sin(n.at.phi)*t,phi:n.at.phi})}let c=uh.belt,l=uh[n.cars?.kind??`cart`],u=Om(t.at,t.sill??e.hull.belly+.3,{hingeU:wh.hinge[0],hingeY:wh.hinge[1],endU:wh.end[0]},{u0:-c.l/2,u1:wh.end[0]-1.2,half:c.w/2},o,{l:l.l/2,w:l.w/2},(t,n)=>fh(e.hull,t,n));return Tg.set(t,{tr:n,rev:r,use:i,w:u}),u}var Dg=new WeakMap;function Og(e,t,n,r,i,a,o,s){let c=Dg.get(n.win);c||Dg.set(n.win,c={});let l=c[s];if(l)return l;let u=e=>e.drive?Math.max(0,e.drive.in.T-45):0,d=e=>e.drive?Math.max(0,e.drive.out.T-40):0,f=n.win.from+Math.max(u(r),u(i))+6,p=n.win.to-Math.max(d(r),d(i))-6,m=Kp(e.cls),h=wm(m.pax,t.bags,m.holds,s,e.seed+(o?101:0));return c[s]=Nm(a,f,p,h,o,e.seed%1e5*3+(s===`F`?1:s===`A`?2:3)+(o?7:0))}function kg(){return null}var Ag=new WeakMap;function jg(e,t){let n=Ag.get(e);if(n&&n.tr===t)return n.w;let r=[];for(let e=0;e<(t.cars?.n??0);e++){let n=Rh(e,t.cars?.pitch);r.push({a:t.at.a-Math.cos(t.at.phi)*n,c:t.at.c-Math.sin(t.at.phi)*n,phi:t.at.phi})}let i=rh(e.at,e.sill??2.5,r);return Ag.set(e,{tr:t,w:i}),i}var Mg=new WeakMap;function Ng(e,t,n,r,i,a,o){let s=Mg.get(e.win);s||Mg.set(e.win,s={});let c=s[a];if(c)return c;let l=e=>e.drive?Math.max(0,e.drive.in.T-45):0,u=e=>e.drive?Math.max(0,e.drive.out.T-40):0;return s[a]=ah(r,e.win.from+Math.max(l(t),l(n))+6,e.win.to-Math.max(u(t),u(n))-6,i,o%1e3+(a===`F`?1:2))}var Pg=new WeakMap;function Fg(e){let t=Pg.get(e);if(!t){let n=uh.cart;Pg.set(e,t=$m(e.at,e.door,e.sill??1.3,{l:n.l/2,w:n.w/2}))}return t}var Ig=new WeakMap;function Lg(e,t,n,r,i,a){let o=Ig.get(n.win);if(o)return o;let s=r.drive?Math.max(0,r.drive.in.T-45):0,c=r.drive?Math.max(0,r.drive.out.T-40):0,l=wm(Kp(e.cls).pax,t.bags,1,`A`,e.seed+(a?101:0));return o=eh(i,n.win.from+s+6,n.win.to-c-6,l,a,e.seed%1e5*3+(a?7:0)),Ig.set(n.win,o),o}var Rg=.8;function zg(e,t,n=()=>!1){let r=e.hull,i=(e,i)=>n(e,i)||!(e>=r.tail&&e<=r.nose&&Math.abs(i)<=r.span/2)&&t(e,i),a={};for(let[t,n]of Object.entries(e.slots)){let e=n.ways.find(e=>(n.kind===`platform`||!!eg(e))&&Bg({...n,...e,out:e.out,drive:e.drive,at:e.at??n.at},i));e&&(a[t]={...n,path:e.path,out:e.out,drive:e.drive,at:e.at??n.at})}return{...e,slots:a}}function Bg(e,t){let r=uh[e.kind],i=Math.cos(e.at.phi),a=Math.sin(e.at.phi);if(!mh(e.kind,e.at,(e,n)=>!t(e,n)))return!1;for(let[n,o]of[[0,0],[-r.l/2,-r.w/2],[r.l/2,-r.w/2],[r.l/2,r.w/2],[-r.l/2,r.w/2]])if(t(e.at.a+n*i-o*a,e.at.c+n*a+o*i))return!1;if(e.cars)for(let n=0;n<e.cars.n;n++){let r=Rh(n,e.cars.pitch)+1.5;if(t(e.at.a-i*r,e.at.c-a*r))return!1}if(e.drive){for(let n of[e.drive.in,e.drive.out])for(let e=0;e<n.n;e++)if(t(n.x[e],n.y[e]))return!1;if(e.connect){for(let n=0;n<e.connect.n;n++)if(t(e.connect.x[n],e.connect.y[n]))return!1}return!0}for(let r of[e.path,e.out??[]])for(let e=0;e+3<r.length;e+=2){let i=Math.max(1,Math.ceil(n(r[e+2]-r[e],r[e+3]-r[e+1])/2));for(let n=0;n<=i;n++)if(t(r[e]+(r[e+2]-r[e])*n/i,r[e+1]+(r[e+3]-r[e+1])*n/i))return!1}return!0}var Vg=1.3,Hg=.6,Ug=.6,Wg=Hg/Ug,Gg=Hg*Wg/2;function Kg(e,t){let n=Hg,r=Math.max(n,Math.min(Vg,Math.sqrt((2*Ug*e+n*n)/2))),i=(r-n)/Ug,a=(n+r)/2*i,o=r/Ug,s=r*o/2,c=Math.max(0,(e-a-s)/r);if(t<=0)return 0;if(t<i)return n*t+.5*Ug*t*t;if(t<i+c)return a+r*(t-i);let l=Math.min(o,t-i-c);return Math.min(e,a+r*c+r*l-.5*Ug*l*l)}function qg(e){let t=Hg,n=Math.max(t,Math.min(Vg,Math.sqrt((2*Ug*e+t*t)/2))),r=(n-t)/Ug,i=(t+n)/2*r,a=n/Ug,o=n*a/2;return r+Math.max(0,(e-i-o)/n)+a}var Jg=150,Yg=80,Xg=7;function Zg(e,t,r,i,a,o,s){let c=t.len/.6,l=[];for(let e=0;e+3<t.walk.length;e+=2)l.push(n(t.walk[e+2]-t.walk[e],t.walk[e+3]-t.walk[e+1]));let u=l.reduce((e,t)=>e+t,0),d=u/Vg,f=c+d,p=Math.max(r.win.from,s.win.from)+yh.foldS+10,m=Math.min(r.win.to,s.win.to)-yh.foldS-10-f;if(m<=p)return;let h=Math.max(4,(m-p)/Xg),g=Math.max(0,Math.ceil((i-f-p)/h)),_=Math.min(6,Math.floor((i-p)/h));for(let n=g;n<=_;n++){let r=i-(p+n*h);if(r<0||r>f)continue;o&&(r=f-r);let s,m,g=0,_;if(r<c){let e=r/c;s=t.a,m=t.c+(t.foot.c-t.c)*e,g=t.sill*(1-e),_=t.phi}else{let e=(r-c)/d*u,n=0;for(;n<l.length-1&&e>l[n];)e-=l[n++];let i=l[n]>0?Math.min(1,e/l[n]):1,a=2*n;s=t.walk[a]+(t.walk[a+2]-t.walk[a])*i,m=t.walk[a+1]+(t.walk[a+3]-t.walk[a+1])*i,_=Math.atan2(t.walk[a+3]-t.walk[a+1],t.walk[a+2]-t.walk[a])}Gh(a,s,m,_+(o?Math.PI:0),Bh.walk,qp(e.seed*5+n*311),g,!0)}}var Qg=1.62;function $g(e,t,r,i,a,o,s,c,l){let u=Kp(e.cls),d=[[`stairsF`,`bus`],[`stairsA`,`bus2`]].map(([e,n])=>({sn:e,st:t.slots[e],bus:t.slots[n],way:t.paxWays[e]})).filter(e=>!!e.st&&!!e.bus&&!!e.way);if(!d.length||!l)return;let f=Math.max(d.length,Math.min(6,Math.round(u.pax/Yg))),p=Math.ceil(f/d.length),m=r.win.to-r.win.from;for(let t=0;t<f;t++){let u=d[t%d.length],f=Math.floor(t/d.length),h=m/p,g=r.win.from+f*h,_=g+Math.max(Jg,h-45-40),v=i-g,y=Math.min(_,r.win.to+40),b=y-i;if(v<-45||b<-40)continue;let x={service:r.service,k:0,since:v,left:b,win:{from:g,to:_}};if(!Xh(u.bus,x,a)||!o)continue;let S=u.way,C={a:S[0],c:S[1]},w={a:S[2],c:S[3]},T=n(w.a-C.a,w.c-C.c),E=(w.a-C.a)/(T||1),D=(w.c-C.c)/(T||1);for(let e=1.5;e<T-1;e+=3)for(let t of[-1,1])Wh(a,`cone`,C.a+E*e-D*t*1.6,C.c+D*e+E*t*1.6,0,0);Gh(a,C.a+E*T*.5-D*2.4,C.c+D*T*.5+E*2.4,Math.atan2(E,-D),Bh.stand,qp(e.seed+t),void 0,void 0,`rest`);let O=Wg+(Nh-Ph-Gg)/Hg,k=O+qg(T),A=Math.max(2.4,(_-g-50)/Yg),j=Math.max(g,l.from)+15,M=Math.min(y,l.to)-20-k;if(M<=j)continue;let N=c[u.sn],P=Math.max(0,Math.ceil((i-k-j)/A)),F=Math.min(Math.floor((M-j)/A),Math.floor((i-j)/A));for(let n=P;n<=F&&a.people.length<400;n++){let r=i-(j+n*A);if(r<0||r>k)continue;s&&(r=k-r);let o=0,c,l,u;if(r<O){if(!N)continue;let e=Nh-(r<Wg?.5*Hg*r*r/Wg:Gg+(r-Wg)*Hg),t=Fh(N,e);c=t.a,l=t.c,u=N.phi+Math.PI,o=Sh(e)*Ch(N.lift)}else{let i=Kg(T,r-O)/(T||1);c=C.a+(w.a-C.a)*i,l=C.c+(w.c-C.c)*i,u=Math.atan2(D,E);let a=(qp(e.seed+t*131+n)-.5)*1.4;c+=-D*a,l+=E*a}Gh(a,c,l,u+(s?Math.PI:0),Bh.walk,qp(e.seed*3+t*977+n),o,!0)}}}var e_=new Map;function t_(t,n=!1){let r=n?`${t}|near`:t,i=e_.get(r);if(i!==void 0)return i;let o=e[t];if(!o)return e_.set(r,null),null;let s=d(o),c=ep(t,s),l=cp(c),f=tp(c)?{sx:1,sy:1,sz:1}:u(o,s),p=a[c]??g[s],m=n?l.near:l.far;return i={hull:ph({pos:m.getAttribute(`position`).array,index:m.index?.array,noseGearZ:l.noseGearZ,noseZ:l.noseZ,engines:l.engines,nacelle:l.nacelle,belly:l.belly,doorY:l.door?.y,doors:l.kitDoors,airstair:l.airstair},f,p.fuselage*f.sx,_(o).span,!n),cls:s},e_.set(r,i),i}function n_(e){return e_.get(e)}function r_(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Wr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=i_(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=i_(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function i_(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Y(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var a_=new J,o_=class{pos=[];nor=[];col=[];tags=[];tagNow=0;tagged=!1;r=1;g=1;b=1;get triangles(){return this.pos.length/9}color(e,t=1){return a_.setHex(e),this.r=a_.r*t,this.g=a_.g*t,this.b=a_.b*t,this}tag(e){return this.tagNow=e,e&&(this.tagged=!0),this}tri(e,t,n,r,i=!1){let a=t.x-e.x,o=t.y-e.y,s=t.z-e.z,c=n.x-e.x,l=n.y-e.y,u=n.z-e.z,d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=Math.hypot(d,f,p);if(m<1e-12)return this;if(d/=m,f/=m,p/=m,r){let a=r.x,o=r.y,s=r.z;if(i&&(a=(e.x+t.x+n.x)/3-r.x,o=(e.y+t.y+n.y)/3-r.y,s=(e.z+t.z+n.z)/3-r.z),d*a+f*o+p*s<0){let e=t;t=n,n=e,d=-d,f=-f,p=-p}}return this.pos.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z),this.nor.push(d,f,p,d,f,p,d,f,p),this.col.push(this.r,this.g,this.b,this.r,this.g,this.b,this.r,this.g,this.b),this.tags.push(this.tagNow,this.tagNow,this.tagNow),this}quad(e,t,n,r,i,a=!1){return this.tri(e,t,n,i,a),this.tri(e,n,r,i,a),this}groundTri(e,t,n,r,i,a){return this.tri({x:e,y:0,z:t},{x:n,y:0,z:r},{x:i,y:0,z:a},s_)}band(e,t,r,i,a){let o=r-e,s=i-t,c=n(o,s);if(c<1e-6)return this;let l=-s/c*(a/2),u=o/c*(a/2);return this.groundTri(e+l,t+u,r+l,i+u,r-l,i-u),this.groundTri(e+l,t+u,r-l,i-u,e-l,t-u)}disc(e,t,n,r=8){for(let i=0;i<r;i++){let a=i/r*Math.PI*2,o=(i+1)/r*Math.PI*2;this.groundTri(e,t,e+Math.cos(a)*n,t+Math.sin(a)*n,e+Math.cos(o)*n,t+Math.sin(o)*n)}return this}addGeometry(e,t,n,r=1){let i=e.index?e.toNonIndexed():e;i.getAttribute(`normal`)||i.computeVertexNormals();let a=i.getAttribute(`position`),o=i.getAttribute(`normal`);this.color(t,r);for(let e=0;e<a.count;e++)this.pos.push(a.getX(e)+(n?.x??0),a.getY(e)+(n?.y??0),a.getZ(e)+(n?.z??0)),this.nor.push(o.getX(e),o.getY(e),o.getZ(e)),this.col.push(this.r,this.g,this.b),this.tags.push(this.tagNow);return i!==e&&i.dispose(),this}build(){let e=new Wr;return e.setAttribute(`position`,new Y(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new Y(new Float32Array(this.nor),3)),e.setAttribute(`color`,new Y(new Float32Array(this.col),3)),this.tagged&&e.setAttribute(`aFacade`,new Y(new Float32Array(this.tags),1)),e.computeBoundingSphere(),e}},s_={x:0,y:1,z:0};function c_(e){let t=r_(e,!1);for(let t of e)t.dispose();if(!t)throw Error(`merge failed`);return t}function l_(e){return e.polygonOffset=!0,e.polygonOffsetFactor=2,e.polygonOffsetUnits=4,e}var u_={atmCloud:{value:new ln(0,0,0,0)},atmCloudOff:{value:new ln(0,0,1/1500,0)},atmCloudShape:{value:new ln(60,1,0,0)},atmCloudCol:{value:new J(.6,.62,.65)},atmSunDir:{value:new K(0,1,0)},atmFog:{value:new ln(0,0,0,0)},atmFogCol:{value:new J(.7,.72,.74)},atmHaze:{value:new ln(0,0,0,0)},atmWet:{value:new ln(0,0,0,0)},atmWetSky:{value:new J(.5,.55,.6)},atmAir:{value:new ln(0,0,40,.5)},atmAirSun:{value:new ln(1,.95,.85,0)},atmMirage:{value:new ln(0,0,0,0)}},d_=`
uniform vec4 atmCloud;
uniform vec4 atmCloudOff;
uniform vec4 atmCloudShape;
uniform vec3 atmCloudCol;
uniform vec3 atmSunDir;
uniform vec4 atmAir;
uniform vec4 atmAirSun;
uniform vec4 atmMirage;
uniform vec4 atmFog;
uniform vec3 atmFogCol;
uniform vec4 atmHaze;
uniform vec4 atmWet;
uniform vec3 atmWetSky;
float atmHash(vec2 i) {
  i = mod(i, 256.0);
  return fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453);
}
float atmVN(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(atmHash(i), atmHash(i + vec2(1.0, 0.0)), f.x), mix(atmHash(i + vec2(0.0, 1.0)), atmHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
// The pattern 0..1 at a world point (x, z): sheets wider and smoother than heaps.
float atmCloudN(vec2 xz) {
  vec2 p = (xz + atmCloudOff.xy) * atmCloudOff.z;
  float n = atmVN(p) * 0.55 + atmVN(p * 2.3 + 17.0) * 0.3 + atmVN(p * 5.1 + 41.0) * 0.15;
  return clamp((n - 0.5) * mix(2.6, 1.8, atmCloudShape.y) + 0.5, 0.0, 1.0);
}
float atmCoverAt(float n) {
  float c = atmCloud.w;
  return smoothstep(1.0 - c, 1.0 - c + 0.22, n);
}
// The density's integral up to height y (0 below the base's ragged edge).
float atmRamp(float y, float a, float r) {
  float u = clamp(y - a, 0.0, r);
  return u * u / (2.0 * r) + max(y - a - r, 0.0);
}
float atmG(float y) {
  return atmRamp(y, atmCloud.x - atmCloudShape.x * 0.35, atmCloudShape.x) - atmRamp(y, atmCloud.y - 80.0, 80.0);
}
// The deck between a and b: x the light that gets through (1: no cloud in the way), y how far from a the line reaches
// the base (where the sky draws it, skyDome.ts), z the pattern there: what flies into the deck takes the very colour
// and haze the sky gives its base along the same line.
vec3 atmCloudPath(vec3 a, vec3 b) {
  if (atmCloud.z <= 0.0) return vec3(1.0, 0.0, 0.5);
  float slabLo = atmCloud.x - atmCloudShape.x * 0.35;
  float lo = min(a.y, b.y);
  float hi = max(a.y, b.y);
  if (hi < slabLo || lo > atmCloud.y) return vec3(1.0, 0.0, 0.5);
  float dy = hi - lo;
  float inside = atmG(hi) - atmG(lo);
  if (inside <= 0.0) return vec3(1.0, 0.0, 0.5);
  vec3 d = b - a;
  float len = dy > 1.0 ? length(d) * inside / dy : length(d);
  // (The pattern where the line is in the deck: halfway through the part inside it.)
  float ym = clamp((max(lo, atmCloud.x) + min(hi, atmCloud.y)) * 0.5, lo, hi);
  vec3 pm = abs(d.y) > 1e-3 ? a + d * clamp((ym - a.y) / d.y, 0.0, 1.0) : a + d * 0.5;
  float yIn = a.y < atmCloud.x ? atmCloud.x : min(a.y, atmCloud.y);
  float tIn = abs(d.y) > 1e-3 ? clamp((yIn - a.y) / d.y, 0.0, 1.0) : 0.0;
  return vec3(exp(-atmCloud.z * len * atmCoverAt(atmCloudN(pm.xz))), length(d) * tIn, atmCloudN(a.xz + d.xz * tIn));
}
float atmCloudTrans(vec3 a, vec3 b) {
  return atmCloudPath(a, b).x;
}
// The deck's colour where the pattern is n: round the colour inside it, thick parts darker (as the sky draws its base,
// skyDome.ts, so what flies into it fades to the very grey round it).
vec3 atmCloudShade(float n) {
  return atmCloudCol * (1.14 - 0.28 * smoothstep(0.45, 1.0, n) * clamp(atmCloud.w, 0.0, 1.0));
}
// The haze's fraction at a distance (post.ts and weather.ts hazeDepth: the same formula), for the scene's density.
float atmHazeF(float dd) {
  float k = atmHaze.x;
  float lin = k * 0.3 * (1.0 - smoothstep(7.4e-5, 8.2e-5, k));
  float nr = k * 1.2 * smoothstep(2.2e-4, 5e-4, k);
  return 1.0 - exp(-(k * k * dd * dd + lin * max(dd - 4000.0, 0.0) + nr * dd));
}
// The near air's optical depth between two points: everywhere the same (x) plus the ground layer, exp(-h/H) (its
// mean along the line, exactly), so a ramp a few kilometres off sits in soft air while the cab's own surroundings stay
// clear.
float atmNearOD(vec3 a, vec3 b) {
  float d = length(b - a);
  float H = max(atmAir.z, 1.0);
  float h0 = max(a.y, 0.0);
  float h1 = max(b.y, 0.0);
  float dh = h1 - h0;
  float g = abs(dh) < 0.5 ? exp(-h0 / H) : H * (exp(-h0 / H) - exp(-h1 / H)) / dh;
  return d * (atmAir.x + atmAir.y * g);
}
// Ground fog: full from the ground to 70% of its top, thinning to nothing at the top; its integral up to y.
float atmFogG(float y) {
  float t = atmFog.x;
  float r = t * 0.3;
  float yy = clamp(y, 0.0, t);
  float u = max(yy - (t - r), 0.0);
  return min(yy, t - r) + u - u * u / (2.0 * r);
}
// Its banks: a slow pattern (cells of 400 m) drifting with the surface wind (half the deck's drift aloft).
float atmFogPatch(vec2 xz) {
  if (atmFog.z <= 0.0) return 1.0;
  vec2 p = (xz + atmCloudOff.xy * 0.5) / 420.0;
  float n = atmVN(p) * 0.65 + atmVN(p * 2.7 + 9.0) * 0.35;
  return mix(1.0, smoothstep(0.38, 0.62, n), atmFog.z);
}
// The ground fog between a and b: x the light that gets through, y how far from a the line enters it.
vec2 atmFogPath(vec3 a, vec3 b) {
  if (atmFog.y <= 0.0) return vec2(1.0, 0.0);
  float lo = min(a.y, b.y);
  float hi = max(a.y, b.y);
  if (lo >= atmFog.x) return vec2(1.0, 0.0);
  vec3 d = b - a;
  float dy = hi - lo;
  float t = atmFog.x;
  float len;
  if (dy > 0.5) len = length(d) * (atmFogG(hi) - atmFogG(lo)) / dy;
  else len = length(d) * clamp((t - lo) / (t * 0.3), 0.0, 1.0);
  float ym = (max(lo, 0.0) + min(hi, t)) * 0.5;
  vec3 pm = abs(d.y) > 1e-3 ? a + d * clamp((ym - a.y) / d.y, 0.0, 1.0) : a + d * 0.5;
  float entry = a.y > t && abs(d.y) > 1e-3 ? length(d) * clamp((t - a.y) / d.y, 0.0, 1.0) : 0.0;
  return vec2(exp(-atmFog.y * len * atmFogPatch(pm.xz)), entry);
}
// A light's brightness through the air to the eye: the deck and the ground fog between, and the haze's (square root:
// a light is seen further than a shape).
float atmAirTrans(vec3 w, float dist) {
  return atmCloudTrans(cameraPosition, w) * atmFogPath(cameraPosition, w).x * sqrt(1.0 - atmHazeF(dist));
}
// How much larger a light's glow is: spread while it is dimmed (not quite gone), and the halo fog makes round it.
float atmGlow(vec3 w, float t) {
  float halo = atmFog.y > 0.0 && w.y < atmFog.x ? min(1.8, atmFog.y * 70.0) : 0.0;
  return 1.0 + (1.6 * (1.0 - t) + halo) * step(0.03, t);
}
// The cloud's shadow on a world point: the sun's ray up through the deck.
float atmCloudShadow(vec3 w) {
  if (atmCloudOff.w <= 0.0 || atmCloud.z <= 0.0 || atmSunDir.y < 0.02 || w.y > atmCloud.y) return 1.0;
  float mid = (atmCloud.x + atmCloud.y) * 0.5;
  vec2 p = w.xz + atmSunDir.xz / atmSunDir.y * max(mid - w.y, 0.0);
  float depth = (atmG(atmCloud.y) - atmG(max(w.y, atmCloud.x - atmCloudShape.x))) / atmSunDir.y;
  float k = 1.0 - exp(-atmCloud.z * depth * atmCoverAt(atmCloudN(p)));
  return 1.0 - atmCloudOff.w * k;
}
`,f_=!1;function p_(){f_||(f_=!0,X.fog_pars_vertex=X.fog_pars_vertex.replace(`varying float vFogDepth;`,`varying float vFogDepth;
	varying vec3 vAtmW;`),X.fog_vertex=X.fog_vertex.replace(`vFogDepth = - mvPosition.z;`,`vFogDepth = - mvPosition.z;
	vAtmW = cameraPosition + mvPosition.xyz * mat3( viewMatrix );`),X.fog_pars_fragment=X.fog_pars_fragment.replace(`varying float vFogDepth;`,`varying float vFogDepth;\n\tvarying vec3 vAtmW;\n${d_}`),X.fog_fragment=X.fog_fragment.replace(`gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );`,`// Heat mirage: hot ground seen at a grazing angle (under about half a degree: from the ramp, or far out from
	// the cab) mirrors the sky low over it, a pale wavering sheet that lifts off the tarmac's far end.
	if ( atmMirage.x > 0.0 && vAtmW.y < 1.5 ) {
		float atmMd = length( vAtmW.xz - cameraPosition.xz );
		float atmMe = ( cameraPosition.y - vAtmW.y ) / max( atmMd, 1.0 );
		float atmM = atmMirage.x * smoothstep( 0.0085, 0.0025, atmMe ) * smoothstep( 120.0, 500.0, atmMd );
		if ( atmM > 0.001 ) {
			float atmMr = sin( vAtmW.x * 0.045 + vAtmW.z * 0.029 + atmMirage.y * 2.3 ) * sin( vAtmW.x * 0.013 - vAtmW.z * 0.051 - atmMirage.y * 1.7 );
			gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor * 1.03, clamp( atmM * ( 0.8 + 0.2 * atmMr ), 0.0, 0.85 ) );
		}
	}
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
	// The air near (even on a clear day): a little of the haze's colour and a little grey with distance, brighter
	// towards the sun (light scattered forward), so the field's far side sits in air instead of looking cut out.
	float atmNear = 1.0 - exp( - atmNearOD( cameraPosition, vAtmW ) );
	if ( atmNear > 0.002 ) {
		float atmMu = max( dot( normalize( vAtmW - cameraPosition ), atmSunDir ), 0.0 );
		vec3 atmGlow = linearToOutputTexel( vec4( atmAirSun.rgb, 1.0 ) ).rgb * atmAirSun.w * ( 0.5 * pow( atmMu, 6.0 ) + pow( atmMu, 48.0 ) );
		gl_FragColor.rgb = mix( gl_FragColor.rgb, vec3( dot( gl_FragColor.rgb, vec3( 0.299, 0.587, 0.114 ) ) ), atmNear * atmAir.w );
		gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor + atmGlow, atmNear );
	}
	vec2 atmF = atmFogPath( cameraPosition, vAtmW );
	if ( atmF.x < 0.999 ) gl_FragColor.rgb = mix( mix( linearToOutputTexel( vec4( atmFogCol, 1.0 ) ).rgb, fogColor, atmHazeF( atmF.y ) ), gl_FragColor.rgb, atmF.x );
	vec3 atmC = atmCloudPath( cameraPosition, vAtmW );
	if ( atmC.x < 0.999 ) gl_FragColor.rgb = mix( mix( linearToOutputTexel( vec4( atmCloudShade( atmC.z ), 1.0 ) ).rgb, fogColor, atmHazeF( atmC.y ) ), gl_FragColor.rgb, atmC.x );`),X.lights_pars_begin=`#ifndef USE_FOG\n${d_}\n#endif\n${X.lights_pars_begin}`,X.lights_fragment_begin=X.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight );
		#if ( UNROLLED_LOOP_INDEX == 0 )
		directLight.color *= atmCloudShadow( cameraPosition + geometryPosition * mat3( viewMatrix ) );
		#endif`),X.lights_fragment_begin=X.lights_fragment_begin.replace(`vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );`,`vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
float atmWetK = 0.0;
if ( atmWet.x > 0.0 ) {
	float atmUp = inverseTransformDirection( geometryNormal, viewMatrix ).y;
	float atmY = ( cameraPosition + geometryPosition * mat3( viewMatrix ) ).y;
	atmWetK = atmWet.x * smoothstep( 0.75, 0.95, atmUp ) * ( 1.0 - smoothstep( 2.0, 4.0, atmY ) );
	material.diffuseColor *= 1.0 - 0.42 * atmWetK;
}`),X.lights_fragment_end=`${X.lights_fragment_end}
if ( atmWetK > 0.0 ) {
	float atmFr = 0.02 + 0.98 * pow( 1.0 - saturate( dot( geometryNormal, geometryViewDir ) ), 5.0 );
	// The sky in the wet (Fresnel: strongest at a grazing look down a runway). A Lambert material (the paving's) drops
	// the specular term from its output, so there it goes in as light.
	#ifdef LAMBERT
	// (Softly on the paving, a wet film with ripples and grain, never a mirror; hardly at all on wet grass.)
	#ifdef GD_GRASS
	reflectedLight.indirectDiffuse += atmWetSky * atmFr * atmWetK * 0.08;
	#else
	reflectedLight.indirectDiffuse += atmWetSky * atmFr * atmWetK * 0.38;
	#endif
	#else
	reflectedLight.indirectSpecular += atmWetSky * atmFr * atmWetK * 0.9;
	#endif
	// The sun in the wet: a soft glint and a streak drawn out towards the eye (a low sun down a wet runway).
	// (The sun's own light, whichever directional light it is: never the moon's.)
	#if NUM_DIR_LIGHTS > 0
	if ( atmSunDir.y > -0.02 ) {
		vec3 atmSv = normalize( ( viewMatrix * vec4( atmSunDir, 0.0 ) ).xyz );
		vec3 atmSc = vec3( 0.0 );
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
			if ( dot( directionalLights[ i ].direction, atmSv ) > 0.98 ) atmSc = directionalLights[ i ].color;
		}
		vec3 atmSd = reflect( - geometryViewDir, geometryNormal ) - atmSv;
		float atmSk = exp( - dot( atmSd, atmSd ) / 0.002 ) * 0.9 + exp( - atmSd.x * atmSd.x / 0.004 - atmSd.y * atmSd.y / 0.06 ) * 0.14;
		vec3 atmSg = atmSc * atmWetK * atmSk * 0.3;
		#ifdef LAMBERT
		reflectedLight.indirectDiffuse += atmSg;
		#else
		reflectedLight.indirectSpecular += atmSg;
		#endif
	}
	#endif
}`,ei.prototype.onBeforeCompile=function(e){m_(e)})}function m_(e){Object.assign(e.uniforms,u_)}function h_(e,t){let n=256/t;return(e%n+n)%n}var g_=null;function __(e,t,n){let r=new Float32Array(t*t),i=n;for(let e=0;e<r.length;e++)i=Math.imul(i,0x41c64e6d)+12345>>>0,r[e]=(i>>>8)/16777216;let a=new Float32Array(e*e);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let o=i/e*t,s=n/e*t,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=(e,n)=>r[(n+t)%t*t+(e+t)%t],p=f(c,l)+(f(c+1,l)-f(c,l))*u,m=f(c,l+1)+(f(c+1,l+1)-f(c,l+1))*u;a[n*e+i]=p+(m-p)*d}return a}function v_(){if(g_)return g_;let e=[__(256,128,11),__(256,64,12)],t=[__(256,16,21),__(256,32,22),__(256,8,23)],n=[__(256,4,31),__(256,8,32)],r=new Uint8Array(262144);for(let i=0;i<65536;i++){let a=e[0][i]*.65+e[1][i]*.35,o=t[0][i]*.5+t[1][i]*.3+t[2][i]*.2,s=n[0][i]*.7+n[1][i]*.3;r[i*4]=Math.round(a*255),r[i*4+1]=Math.round(o*255),r[i*4+2]=Math.round(s*255),r[i*4+3]=255}return g_=new Li(r,256,256,ye),g_.wrapS=g_.wrapT=F,g_.generateMipmaps=!0,g_.minFilter=ie,g_.magFilter=ne,g_.anisotropy=8,g_.needsUpdate=!0,g_}function y_(){g_?.dispose(),g_=null}var b_={value:new G(1,0)};function x_(e){let t=e*Math.PI/180;b_.value.set(Math.cos(t),Math.sin(t))}function S_(){let e=new Li(new Uint8Array([0]),1,1,Se);return e.needsUpdate=!0,e}var C_={uGdStraw:{value:new K(.3,.27,.14)},uGdSoil:{value:new K(.22,.17,.11)},uGdBare:{value:0},uGdEdge:{value:S_()},uGdEdgeXf:{value:new ln(0,0,0,0)}},w_=(e,t)=>{let n=new J().setHex(e);t.set(n.r,n.g,n.b)};function T_(e){w_(e.straw,C_.uGdStraw.value),w_(e.soil,C_.uGdSoil.value),C_.uGdBare.value=e.bare}function E_(e,t,n,r,i){let a=C_.uGdEdge.value;C_.uGdEdge.value=e,C_.uGdEdgeXf.value.set(t,n,1/r,1/i),a!==e&&a.dispose()}function D_(e){C_.uGdEdge.value===e&&(C_.uGdEdge.value=S_(),C_.uGdEdgeXf.value.set(0,0,0,0)),e.dispose()}function O_(e,t,n=2048){let r=1/0,i=1/0,a=-1/0,o=-1/0,s=e=>{r=Math.min(r,e.x),i=Math.min(i,e.z),a=Math.max(a,e.x),o=Math.max(o,e.z)};for(let t of e)t.pts.forEach(s);for(let e of t)e.forEach(s);if(!Number.isFinite(r)||typeof document>`u`)return null;r-=150,i-=150,a+=150,o+=150;let c=Math.max(a-r,o-i),l=n/c,u=document.createElement(`canvas`);u.width=u.height=n;let d=u.getContext(`2d`,{willReadFrequently:!0});if(!d)return null;d.fillStyle=`#000`,d.fillRect(0,0,n,n),d.fillStyle=d.strokeStyle=`#fff`,d.lineJoin=d.lineCap=`round`;for(let e of t)e.length<3||(d.beginPath(),e.forEach((e,t)=>t?d.lineTo((e.x-r)*l,(e.z-i)*l):d.moveTo((e.x-r)*l,(e.z-i)*l)),d.closePath(),d.fill());for(let t of e)t.pts.length<2||(d.lineWidth=Math.max(1,t.w*l),d.beginPath(),t.pts.forEach((e,t)=>t?d.lineTo((e.x-r)*l,(e.z-i)*l):d.moveTo((e.x-r)*l,(e.z-i)*l)),d.stroke());let f=d.getImageData(0,0,n,n).data,p=new Uint8Array(n*n);for(let e=0;e<p.length;e++)p[e]=f[e*4];let m=Math.max(1,Math.round(3.5*l)),h=new Uint8Array(p.length);for(let e=0;e<3;e++)for(let e of[!0,!1]){for(let t=0;t<n;t++){let r=0,i=r=>e?t*n+r:r*n+t;for(let e=-m;e<=m;e++)r+=p[i(Math.min(n-1,Math.max(0,e)))];for(let e=0;e<n;e++)h[i(e)]=r/(2*m+1),r+=p[i(Math.min(n-1,e+m+1))]-p[i(Math.max(0,e-m))]}[p,h]=[h,p]}let g=new Li(p,n,n,Se);return g.wrapS=g.wrapT=I,g.magFilter=ne,g.minFilter=ie,g.generateMipmaps=!0,g.needsUpdate=!0,{tex:g,x0:r,z0:i,w:c,d:c}}var k_=`
uniform sampler2D uGdNoise;
uniform vec2 uGdMow;
uniform vec3 uGdStraw;
uniform vec3 uGdSoil;
uniform float uGdBare;
uniform sampler2D uGdEdge;
uniform vec4 uGdEdgeXf;
varying vec3 vGdWorld;
// How much of each scale shows goes by the ground's size on screen (metres per pixel), not by distance: the tower's
// binoculars bring the fine grain in at 2 km, and nothing shimmers when it is small.
// (Noise read with its contrast stretched: smooth noise bunches round a half.) The multipliers are in linear light.
float gdN(float v) {
  return clamp((v - 0.5) * 2.4 + 0.5, 0.0, 1.0);
}
float gdMpp(vec3 w) {
  // (Across the view, not along it: at a grazing angle the anisotropic filter keeps the detail in the long axis.)
  vec2 f = fwidth(w.xz);
  return max(max(min(f.x, f.y), max(f.x, f.y) / 8.0), 1e-4);
}
float gdHash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
// The airfield's own frame: across and along the main runway (aprons, slabs and repairs mostly line up with it).
vec2 gdFrame(vec2 p) {
  return vec2(dot(p, uGdMow), dot(p, vec2(-uGdMow.y, uGdMow.x)));
}
// Big, soft variation that never repeats within sight: two scales a prime ratio apart, the second turned.
float gdMacro(vec2 p) {
  float a = gdN(texture2D(uGdNoise, p / 290.0).b);
  float b = gdN(texture2D(uGdNoise, mat2(0.8, -0.6, 0.6, 0.8) * p / 1370.0 + 0.31).b);
  return a * 0.55 + b * 0.45;
}
// Grass: fine blades and tufts, mottling, mown stripes (mowK), and colour across the field: drier, yellower patches
// (towards the season's straw), lusher, darker ones and, in a dry season, bare earth, at scales from a few metres to a
// kilometre (tint: how much colour change; 0 brightness only). The verges along the paving are worn: dustier, a
// little lighter, with earth showing where the season is dry. Returns the colour.
vec3 gdGrass(vec3 base, vec3 w, float dist, float mowK, float tint) {
  float m = gdMpp(w);
  float fine = mix(1.0, mix(0.7, 1.24, gdN(texture2D(uGdNoise, w.xz / 2.3).r)), 1.0 - smoothstep(0.3, 1.4, m));
  float fine2 = mix(1.0, mix(0.8, 1.16, gdN(texture2D(uGdNoise, w.xz / 0.7).r)), 1.0 - smoothstep(0.08, 0.4, m));
  float midN = gdN(texture2D(uGdNoise, w.xz / 21.0).g);
  float mid = mix(1.0, mix(0.86, 1.12, midN), 1.0 - smoothstep(4.0, 16.0, m));
  float mac = gdMacro(w.xz);
  float clump = gdN(texture2D(uGdNoise, mat2(0.6, 0.8, -0.8, 0.6) * w.xz / 67.0 + 0.7).g);
  // Mown in stripes along the runways: 6 m swaths (an airfield gang mower's cut), alternately lighter and darker (the
  // grass laid one way, then the other), each a little uneven along its length; gone before they are too fine to draw.
  // (Were 18 m: three times too wide, which made everything passing over them look slow.)
  float sw = dot(w.xz, uGdMow) / 6.0;
  float wob = gdN(texture2D(uGdNoise, vec2(dot(w.xz, vec2(-uGdMow.y, uGdMow.x)) / 160.0, floor(sw) * 0.37)).g);
  float s = sin(sw * 3.14159);
  float stripe = mix(1.0, mix(0.89, 1.09, smoothstep(-0.35, 0.35, s)) * mix(0.97, 1.03, wob), (1.0 - smoothstep(2.0, 5.0, m)) * mowK);
  // Dry where the big and the middle scales agree; lush in the low places of the big one.
  float patchy = mac * 0.7 + clump * 0.45 - 0.1;
  vec3 c = base;
  c = mix(c, uGdStraw, smoothstep(0.45, 0.9, patchy) * 0.7 * tint);
  c = mix(c, base * vec3(0.84, 0.92, 0.8), smoothstep(0.45, 0.15, mac) * 0.7 * tint);
  // Bare earth in the dry season: blotches where a third scale agrees with the dry patches.
  float blot = gdN(texture2D(uGdNoise, mat2(0.8, 0.6, -0.6, 0.8) * w.xz / 37.0 + 0.13).b);
  c = mix(c, uGdSoil, smoothstep(0.62, 0.9, blot * 0.6 + patchy * 0.5) * uGdBare * tint);
  // The worn verge along the paving (the pavement map, blurred, rises towards the edge).
  vec2 eu = (w.xz - uGdEdgeXf.xy) * uGdEdgeXf.zw;
  float edge = texture2D(uGdEdge, eu).r * step(1e-9, uGdEdgeXf.z);
  float verge = smoothstep(0.03, 0.5, edge) * mix(0.6, 1.0, fine);
  c = mix(c, mix(uGdStraw, uGdSoil, 0.35 + 0.5 * uGdBare) * 0.95, verge * (0.32 + 0.4 * uGdBare) * tint);
  // The shoulder: a band of gravel and bare earth a few metres wide along the paving's edge, broken up (the
  // grass meeting the concrete in a hard straight cut looked unreal).
  float shoulder = smoothstep(0.3, 0.46, edge) * mix(0.55, 1.0, gdN(texture2D(uGdNoise, w.xz / 3.3 + 0.21).g)) * mix(0.75, 1.0, fine);
  c = mix(c, vec3(0.36, 0.345, 0.305) * mix(0.85, 1.1, mid), shoulder * 0.75 * tint);
  c *= mix(0.86, 1.1, mac) * mix(0.93, 1.06, clump);
  return c * fine * fine2 * mid * stripe;
}
// Paving: grain, stains and oil spots near; repairs (rectangles of fresher or older surface) and big soft tone
// further out; on concrete (slabs = 1) joints every 7.5 m and each slab its own shade. Aligned with the runways.
vec3 gdPaved(vec3 w, float dist, float slabs) {
  float m = gdMpp(w);
  vec2 r = gdFrame(w.xz);
  // (Aggregate grain: fine and faint on concrete, a little coarser on asphalt; never a camouflage of blotches.)
  float grain = mix(1.0, mix(mix(0.84, 1.12, slabs), mix(0.9, 1.07, slabs), gdN(texture2D(uGdNoise, w.xz / mix(1.1, 0.8, slabs)).r)), 1.0 - smoothstep(0.15, 0.8, m));
  // (Soft on concrete: the stretched noise read as camouflage blotches close up.)
  // (Finer grain still within a few tens of metres: the aggregate and the brushed surface.)
  float grain2 = mix(1.0, mix(0.93, 1.06, gdN(texture2D(uGdNoise, w.xz / 0.27 + 0.4).r)), 1.0 - smoothstep(0.03, 0.12, m));
  grain *= grain2;
  float stainN = texture2D(uGdNoise, w.xz / 6.5).g;
  float stain = mix(1.0, mix(mix(0.9, 1.06, gdN(stainN)), mix(0.95, 1.04, stainN), slabs), 1.0 - smoothstep(0.8, 4.0, m));
  float mac = gdMacro(w.xz + 517.0);
  float tone = mix(0.8, 1.14, mac);
  // Oil and fuel spots: blotches of the middle noise, thick where a larger one clusters them.
  // (Fewer on concrete, where they read as a rash close up.)
  float spots = smoothstep(mix(0.74, 0.93, slabs), 1.0, gdN(texture2D(uGdNoise, w.xz / 9.0 + 0.5).g)) * smoothstep(mix(0.66, 0.78, slabs), 0.95, gdN(texture2D(uGdNoise, w.xz / 77.0).b)) * mix(1.0, 0.7, slabs);
  // (Big blotches of it, a few tens of metres across, still show from the cab.)
  float blot = smoothstep(0.62, 0.9, gdN(texture2D(uGdNoise, w.xz / 140.0 + 0.21).g));
  vec3 oil = mix(vec3(1.0), vec3(0.76, 0.74, 0.71), spots * (1.0 - smoothstep(3.0, 12.0, m)));
  oil *= mix(vec3(1.0), vec3(0.8, 0.78, 0.75), blot);
  // Repairs: in a grid of 46 x 28 m cells (alternate rows offset), a few cells hold a rectangle of other surface.
  vec2 pc = r / vec2(46.0, 28.0);
  pc.x += step(1.0, mod(floor(pc.y), 2.0)) * 0.5;
  vec2 cell = floor(pc);
  vec2 f = fract(pc);
  float h = gdHash(cell + 17.0);
  vec2 inset = vec2(0.08 + 0.3 * gdHash(cell + 3.1), 0.1 + 0.3 * gdHash(cell + 9.7));
  vec2 aaP = vec2(m * 1.5) / vec2(46.0, 28.0);
  float inside = smoothstep(inset.x - aaP.x, inset.x, f.x) * smoothstep(inset.x - aaP.x, inset.x, 1.0 - f.x) * smoothstep(inset.y - aaP.y, inset.y, f.y) * smoothstep(inset.y - aaP.y, inset.y, 1.0 - f.y);
  float patchK = step(h, 0.16) * inside * (1.0 - smoothstep(10.0, 30.0, m));
  float patchTone = mix(1.0, mix(0.8, 1.14, step(0.5, gdHash(cell + 5.3))), patchK);
  float j = 1.0;
  if (slabs > 0.5) {
    // Concrete slabs: 7.5 m, each its own shade (seen as a patchwork from the tower), the joints between them.
    // Concrete: 7.5 m slabs laid in 15 m bays. Each bay its own shade (strong enough to read as a patchwork from the
    // cab, faded to its average before it can shimmer), each slab a little more; the bays' joints darker lines out
    // to a kilometre or two, the slabs' close up.
    vec2 sc = floor(r / 7.5);
    vec2 bc = floor(r / 15.0);
    float bay = mix(1.0, mix(0.86, 1.12, gdHash(bc + 41.0)), 1.0 - smoothstep(5.0, 14.0, m));
    float slab = mix(1.0, mix(0.9, 1.08, gdHash(sc)), 1.0 - smoothstep(1.2, 4.0, m));
    vec2 g = abs(fract(r / 7.5) - 0.5) * 7.5;
    float jd = 3.75 - max(g.x, g.y);
    // The sealed joint: a dark line a few centimetres wide, drawn at least a pixel wide but fainter in proportion (so
    // it never flickers), seen out to a few tens of metres; dirt gathered along it, a darker margin a hand wide.
    float jw = max(0.035, m * 0.9);
    float joint = (1.0 - smoothstep(0.0, jw, jd)) * 0.62 * min(1.0, 0.11 / jw) * (1.0 - smoothstep(0.5, 1.3, m));
    float dirt = (1.0 - smoothstep(0.0, 0.25, jd)) * 0.1 * (1.0 - smoothstep(0.2, 0.6, m));
    // Each slab its own wear: a stain over part of it (where the noise, offset slab by slab, runs high), now and then
    // a crack across it from edge to edge, and a chipped corner.
    float sh = gdHash(sc + 7.7);
    vec2 sf = fract(r / 7.5);
    float stainS = smoothstep(0.6, 0.9, gdN(texture2D(uGdNoise, (sf * 7.5 + sh * 61.0) / 11.0).b)) * (1.0 - smoothstep(0.8, 2.5, m)) * 0.07;
    vec2 cn = normalize(vec2(gdHash(sc + 2.3) - 0.5, gdHash(sc + 5.9) - 0.5) + 1e-4);
    float cd = abs(dot(sf - 0.5, cn) + (gdHash(sc + 8.1) - 0.5) * 0.4) * 7.5;
    float crack = step(sh, 0.18) * (1.0 - smoothstep(0.0, max(0.02, m * 0.8), cd)) * 0.45 * min(1.0, 0.05 / max(0.02, m * 0.8)) * (1.0 - smoothstep(0.2, 0.6, m));
    vec2 cc = min(sf, 1.0 - sf) * 7.5;
    float chip = step(0.86, gdHash(sc + 3.3)) * (1.0 - smoothstep(0.15, 0.35, length(cc))) * 0.3 * (1.0 - smoothstep(0.3, 0.8, m));
    float joint2 = max(max(joint, dirt), max(crack, chip));
    joint = joint2;
    slab *= 1.0 - stainS;
    vec2 gb = abs(fract(r / 15.0) - 0.5) * 15.0;
    float jb = 7.5 - max(gb.x, gb.y);
    // (A bay joint is drawn at least a pixel wide but faint in proportion, so it never flickers.)
    float bw = max(0.12, m * 0.8);
    float bjoint = (1.0 - smoothstep(0.0, bw, jb)) * 0.3 * min(1.0, 0.25 / bw * 4.0) * (1.0 - smoothstep(2.5, 6.0, m));
    // Now and then a slab replaced: cleaner and lighter than its neighbours.
    float fresh = step(0.94, gdHash(sc + 13.7)) * (1.0 - smoothstep(1.5, 4.0, m));
    j = bay * slab * mix(1.0, 1.14, fresh) * (1.0 - max(joint, bjoint));
  }
  // Dirt and grit washed onto the paving along its edge with the grass.
  vec2 eu2 = (w.xz - uGdEdgeXf.xy) * uGdEdgeXf.zw;
  float edgeIn = texture2D(uGdEdge, eu2).r * step(1e-9, uGdEdgeXf.z);
  // (Ragged, not along the paving's straight edge: the noise moves where the grit gives way to clean surface, so the
  // edge with the grass reads as a worn shoulder on both sides.)
  float ragged = (gdN(texture2D(uGdNoise, w.xz / 4.1 + 0.6).g) - 0.5) * 0.22;
  float rim = (1.0 - smoothstep(0.6, 0.82, edgeIn + ragged)) * step(1e-9, uGdEdgeXf.z);
  vec3 grit = mix(vec3(1.0), vec3(0.66, 0.63, 0.57), rim * 0.85);
  return grain * stain * tone * patchTone * j * oil * grit;
}
// Paint (the markings: far brighter than any paving) worn by tyres and weather: patches where it has thinned to show
// the surface through, the whole of it a little dulled. Fades to its average where it would shimmer.
vec3 gdPaint(vec3 c, vec3 w) {
  float mx = max(c.r, max(c.g, c.b));
  float paint = smoothstep(0.32, 0.5, mx);
  if (paint <= 0.0) return c;
  float m = gdMpp(w);
  float wn = gdN(texture2D(uGdNoise, w.xz / 3.1 + 0.37).g) * 0.65 + gdN(texture2D(uGdNoise, w.xz / 0.9).r) * 0.35;
  float worn = mix(0.25, smoothstep(0.45, 0.85, wn), 1.0 - smoothstep(0.3, 1.5, m));
  return mix(c, c * 0.88, paint) * (1.0 - paint * worn * 0.42);
}
`;function A_(e){let t=v_();e.onBeforeCompile=e=>{m_(e),e.uniforms.uGdNoise={value:t},e.uniforms.uGdMow=b_,Object.assign(e.uniforms,C_),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGdWorld;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGdWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${k_}`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  vec2 eu = (vGdWorld.xz - uGdEdgeXf.xy) * uGdEdgeXf.zw;
  float paved = smoothstep(0.55, 0.95, texture2D(uGdEdge, eu).r) * step(1e-9, uGdEdgeXf.z);
  diffuseColor.rgb *= mix(vec3(1.0), gdPaved(vGdWorld, length(vGdWorld - cameraPosition), 1.0), paved);
  // (Wet paving throws some of the floodlights back: their pools lose less to the wet than the rest of the ground.)
  diffuseColor.rgb *= 1.0 + atmWet.x * 0.3 * paved;
}`)},e.customProgramCacheKey=()=>`gd-pool`}function j_(e,t,n={}){let r=v_(),i=n.mask??`1.0`,a=n.mow??`1.0`,o=n.tint??`1.0`,s=n.slabs?`1.0`:`0.0`;t===`grass`&&(e.defines={...e.defines??{},GD_GRASS:``}),e.onBeforeCompile=e=>{m_(e),n.chain?.(e),e.uniforms.uGdNoise={value:r},e.uniforms.uGdMow=b_,Object.assign(e.uniforms,C_),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGdWorld;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGdWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`);let c=t===`grass`?`diffuseColor.rgb = mix(diffuseColor.rgb, gdGrass(diffuseColor.rgb, vGdWorld, length(vGdWorld - cameraPosition), ${a}, ${o}), ${i});`:`vec3 gdK = gdPaved(vGdWorld, length(vGdWorld - cameraPosition), ${s});\ndiffuseColor.rgb = gdPaint(diffuseColor.rgb, vGdWorld) * gdK;`;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${k_}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${c}`),t===`paved`&&(e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= gdK;`))};let c=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>`gd-${t}-${s}-${i}-${a}-${o}-${c?c():``}`}var M_={uPxScale:{value:.0013},uPaintNight:{value:0}},N_=1.1,P_=.012,F_=.25,I_=Math.PI/10800;function L_(e,t=`1.0`){e.uniforms.uPaintNight=M_.uPaintNight,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uPaintNight;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * (${t}) * uPaintNight;`)}var R_=6,z_=class extends o_{desc=[];litTri=[];litNow=0;marksNow=!1;lit(e){return this.litNow=+!!e,this}marks(e){return this.marksNow=e,this}tri(e,t,n,r,i=!1){let a=this.triangles;return super.tri(e,t,n,r,i),this.triangles>a&&this.litTri.push(this.litNow),this}pad(){for(;this.desc.length<this.triangles*R_;)this.desc.push(0,0,0,0,0,0)}band(e,t,r,i,a){let o=n(r-e,i-t);if(o<1e-6)return this;this.pad(),super.band(e,t,r,i,a);let s=-(i-t)/o,c=(r-e)/o;for(;this.desc.length<this.triangles*R_;)this.desc.push(s,c,(e+r)/2,(t+i)/2,a/2,this.marksNow?o/2:0);return this}build(){this.pad();let e=super.build(),t=e.getAttribute(`position`),n=t.count,r=new Float32Array(n*2),i=new Float32Array(n),a=new Float32Array(n),o=new Float32Array(n*2),s=new Float32Array(n);for(let e=0;e<n;e++){s[e]=this.litTri[Math.floor(e/3)]??0;let n=Math.floor(e/3)*R_,c=this.desc[n+4];if(!c)continue;let l=this.desc[n],u=this.desc[n+1],d=t.getX(e)-this.desc[n+2],f=t.getZ(e)-this.desc[n+3];r[e*2]=l,r[e*2+1]=u,i[e]=d*l+f*u,a[e]=c,o[e*2]=d*u-f*l,o[e*2+1]=this.desc[n+5]}return e.setAttribute(`aAcross`,new Y(r,2)),e.setAttribute(`aOff`,new Y(i,1)),e.setAttribute(`aHalf`,new Y(a,1)),e.setAttribute(`aAlong`,new Y(o,2)),e.setAttribute(`aLit`,new Y(s,1)),e}};function B_(e={}){let t=new Oo({vertexColors:!0,transparent:!e.layer,depthWrite:!1,side:2});e.layer?(t.depthTest=!1,t.blending=5,t.blendSrc=204,t.blendDst=205):l_(t),t.customProgramCacheKey=()=>`paint-aa-3`;let n=e=>e.toFixed(4);return j_(t,`paved`,{chain:e=>{e.uniforms.uPxScale=M_.uPxScale,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aAcross;
attribute float aOff;
attribute float aHalf;
attribute vec2 aAlong;
attribute float aLit;
uniform float uPxScale;
varying float vCover;
varying float vLit;
// (paint.ts paintHalf: a half size widened to show at least PAINT_MIN_PX, for a size at cosine c to the line of sight.)
float paintHalf(float h, float dist, float c) {
  float k = max(sqrt(max(1.0 - c * c, 0.0)), ${n(P_)});
  return min(max(h, ${n(N_/2)} * dist * uPxScale / k), max(h, ${n(F_)} * dist));
}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vCover = 1.0;
vLit = aLit;
if (aHalf > 0.0) {
  vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz;
  vec3 v = wp - cameraPosition;
  float dist = length(v);
  vec3 dir = v / max(dist, 1e-3);
  // Across: the band's width as the screen shows it, foreshortened by how far the way across points along the view.
  float hw = paintHalf(aHalf, dist, dot(vec3(aAcross.x, 0.0, aAcross.y), dir));
  transformed.xz += aAcross * aOff * (hw / aHalf - 1.0);
  vCover = aHalf / hw;
  // Along (a separate mark): its length likewise.
  if (aAlong.y > 0.0) {
    vec2 along = vec2(aAcross.y, -aAcross.x);
    float hl = paintHalf(aAlong.y, dist, dot(vec3(along.x, 0.0, along.y), dir));
    transformed.xz += along * aAlong.x * (hl / aAlong.y - 1.0);
    vCover *= aAlong.y / hl;
  }
  // (paint.ts paintCover: faded only beyond what the eye resolves.)
  vCover = min(1.0, vCover * max(1.0, uPxScale * ${n(N_/(I_*1e4))}e4));
}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vCover;
varying float vLit;`).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
gl_FragColor.a *= vCover;`),L_(e,`vLit`)}}),t}var V_=`
attribute vec3 aColor;
attribute float aSize;
uniform float uScale;
uniform float uMinPx;
uniform float uMaxPx;
varying vec3 vColor;
varying float vFade;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float d = max(-mv.z, 0.1);
  float px = aSize * uScale / d;
  vFade = clamp(px / max(uMinPx, 0.001), 0.25, 1.0);
  gl_PointSize = aSize <= 0.0 ? 0.0 : clamp(px, uMinPx, uMaxPx);
  vColor = aColor;
  gl_Position = projectionMatrix * mv;
}
`,H_=`
uniform float uIntensity;
varying vec3 vColor;
varying float vFade;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  if (r > 1.0) discard;
  float core = smoothstep(1.0, 0.0, r);
  float a = core * core * uIntensity * vFade;
  gl_FragColor = vec4(vColor * a + vec3(a * a * 0.35), 1.0);
  #include <colorspace_fragment>
}
`;function U_(){return new To({uniforms:{uScale:{value:500},uMinPx:{value:1.5},uMaxPx:{value:24},uIntensity:{value:1}},vertexShader:V_,fragmentShader:H_,blending:2,depthWrite:!1,depthTest:!0,transparent:!0})}function W_(e,t,n,r,i,a){e.uniforms.uScale.value=t*r/(2*Math.tan(n*Math.PI/360)),e.uniforms.uMinPx.value=i*r,e.uniforms.uMaxPx.value=26*r,e.uniforms.uIntensity.value=a}var G_=new J,K_=class{pos=[];colors=[];sizes=[];material=U_();geometry=new Wr;points=new ma(this.geometry,this.material);add(e,t,n,r,i){G_.setHex(r),this.pos.push(e,t,n),this.colors.push(G_.r,G_.g,G_.b),this.sizes.push(i)}n=0;get count(){return this.n}finish(){this.geometry.setAttribute(`position`,new Y(new Float32Array(this.pos),3)),this.geometry.setAttribute(`aColor`,new Y(new Float32Array(this.colors),3)),this.geometry.setAttribute(`aSize`,new Y(new Float32Array(this.sizes),1)),this.geometry.computeBoundingSphere(),this.points.renderOrder=5,this.n=this.sizes.length,this.pos=[],this.colors=[],this.sizes=[]}dispose(){this.geometry.dispose(),this.material.dispose()}},q_={all:0,navLeft:1,navRight:2,tail:3,beam:4,wide:5},J_=`
attribute vec3 aColor;
attribute float aSize;
attribute vec4 aDir;
attribute float aGain;
uniform float uScale;
uniform float uMinPx;
uniform float uMaxPx;
uniform float uIntensity;
varying vec3 vColor;
varying float vE;
varying float vHalo;
${d_}
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec3 toCam = cameraPosition - wp.xyz;
  float dist = max(length(toCam), 0.01);
  vec3 tc = toCam / dist;
  float k = 1.0;
  // (The pattern, and for a nav light how far out it is from the aircraft's centreline: quarter metres, over 8.)
  float mode = mod(aDir.w, 8.0);
  float off = floor(aDir.w / 8.0) * 0.25;
  if (mode > 0.5 && mode < 3.5) {
    // A nav light's sector, by the bearing of the eye from the aircraft's nose (0 ahead, + right, ±180 astern),
    // measured from the centreline (the sectors are the aircraft's: close in front of it both wingtips show).
    vec3 f = normalize(vec3(aDir.x, 0.0, aDir.z) + vec3(1e-6, 0.0, 0.0));
    vec3 r = vec3(-f.z, 0.0, f.x);
    vec3 fromAxis = toCam + r * (mode < 1.5 ? -off : mode < 2.5 ? off : 0.0);
    vec3 ta = fromAxis / max(length(fromAxis), 0.01);
    float ang = degrees(atan(dot(ta, r), dot(ta, f)));
    if (mode < 1.5) k = smoothstep(-6.0, 0.0, -ang) * (1.0 - smoothstep(106.0, 114.0, -ang));
    else if (mode < 2.5) k = smoothstep(-6.0, 0.0, ang) * (1.0 - smoothstep(106.0, 114.0, ang));
    else k = 1.0 - smoothstep(66.0, 74.0, 180.0 - abs(ang));
    // (Straight above or below, the lens is seen from its top or bottom: a little of every light.)
    k = mix(k, max(k, 0.3), smoothstep(0.85, 0.98, abs(ta.y)));
  } else if (mode > 3.5) {
    float c = max(dot(tc, normalize(aDir.xyz)), 0.0);
    k = mode < 4.5 ? pow(c, 70.0) + 0.1 * pow(c, 6.0) : pow(c, 11.0) + 0.1 * c * c;
  }
  // (Through the air, atmos.ts: dimmed by the cloud and the ground fog between and, less, by the haze (a light carries
  // further than a shape does); spread into a glow while dimmed, and haloed by the fog round it.)
  float atmT = atmAirTrans(wp.xyz, dist);
  float e0 = aGain * k * uIntensity * atmT;
  // Over 1 is glare (a white-hot centre and a halo round it), tapering off with distance so a bright light far off is
  // a bright point, never a flare across the view.
  float reach = 1400.0 * sqrt(max(aGain, 0.01));
  float e = e0 > 1.0 ? 1.0 + (e0 - 1.0) * sqrt(clamp(reach / dist, 0.0, 1.0)) : e0;
  vec4 mv = viewMatrix * wp;
  float d = max(-mv.z, 0.1);
  float px = aSize * uScale / d;
  float glare = uMinPx * clamp(0.45 + 0.45 * sqrt(e), 0.6, 2.2);
  vHalo = 1.0 + 1.6 * clamp(e - 1.0, 0.0, 1.5);
  float size = min(max(px, glare) * vHalo, uMaxPx * (1.0 + clamp(e - 1.0, 0.0, 2.0))) * atmGlow(wp.xyz, atmT);
  vE = e;
  vColor = aColor;
  gl_PointSize = (e <= 0.003 || aSize <= 0.0) ? 0.0 : size;
  gl_Position = projectionMatrix * mv;
}
`,Y_=`
varying vec3 vColor;
varying float vE;
varying float vHalo;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r2 = dot(c, c) * 4.0;
  if (r2 > 1.0) discard;
  float edge = 1.0 - smoothstep(0.55, 1.0, r2);
  float core = exp(-r2 * vHalo * vHalo * 5.0);
  float halo = exp(-r2 * 2.6) * edge;
  float e = vE;
  float hot = clamp(e - 0.9, 0.0, 2.0);
  vec3 col = vColor * (core * min(e, 1.0) + halo * 0.12 * min(e, 3.0)) + vec3(core * core * (0.3 * min(e, 1.0) + 0.6 * hot));
  gl_FragColor = vec4(col * edge, 1.0);
  #include <colorspace_fragment>
}
`;function X_(){return new To({uniforms:{uScale:{value:500},uMinPx:{value:1.5},uMaxPx:{value:24},uIntensity:{value:1},...u_},vertexShader:J_,fragmentShader:Y_,blending:2,depthWrite:!1,depthTest:!0,transparent:!0})}var Z_=class{capacity;material=X_();geometry=new Wr;points;p;c;s;d;g;n=0;constructor(e){this.capacity=e,this.p=new Float32Array(e*3),this.c=new Float32Array(e*3),this.s=new Float32Array(e),this.d=new Float32Array(e*4),this.g=new Float32Array(e),this.geometry.setAttribute(`position`,new Y(this.p,3).setUsage(bt)),this.geometry.setAttribute(`aColor`,new Y(this.c,3).setUsage(bt)),this.geometry.setAttribute(`aSize`,new Y(this.s,1).setUsage(bt)),this.geometry.setAttribute(`aDir`,new Y(this.d,4).setUsage(bt)),this.geometry.setAttribute(`aGain`,new Y(this.g,1).setUsage(bt)),this.geometry.setDrawRange(0,0),this.points=new ma(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=6}begin(){this.n=0}add(e,t,n,r,i,a,o,s=1,c=0,l=0,u=0,d=-1){if(this.n>=this.capacity)return;let f=this.n++;this.p[f*3]=e,this.p[f*3+1]=t,this.p[f*3+2]=n,this.c[f*3]=r,this.c[f*3+1]=i,this.c[f*3+2]=a,this.s[f]=o,this.d[f*4]=l,this.d[f*4+1]=u,this.d[f*4+2]=d,this.d[f*4+3]=c,this.g[f]=s}get count(){return this.n}get data(){return{p:this.p,c:this.c,s:this.s,d:this.d,g:this.g}}end(){this.geometry.setDrawRange(0,this.n);for(let e of[`position`,`aColor`,`aSize`,`aDir`,`aGain`]){let t=this.geometry.getAttribute(e);t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0}}dispose(){this.geometry.dispose(),this.material.dispose()}},Q_=`
attribute vec3 aColor;
attribute vec3 aBack;
attribute vec4 aShape;
attribute vec4 aFx;
attribute vec3 aMisc;
attribute float aOn;
uniform float uScale;
uniform float uMinPx;
uniform float uMaxPx;
uniform float uIntensity;
uniform float uTime;
varying vec3 vColor;
varying float vE;
varying float vSoft;
varying float vHalo;
${d_}
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec3 toCam = cameraPosition - wp.xyz;
  float dh = max(length(toCam.xz), 0.01);
  float elev = degrees(atan(toCam.y, dh));
  vec3 col = aColor;
  float beam = 1.0;
  if (aShape.z > 0.0) {
    float c = dot(toCam.xz / dh, aShape.xy);
    if (c < 0.0) {
      col = aBack;
      c = -c;
    }
    // Aimed a few degrees up: full in the beam, falling off seen from high above (to the light's all-round part).
    float vert = exp(-pow(max(elev - 6.0, 0.0) / 22.0, 2.0));
    beam = aShape.w + (1.0 - aShape.w) * pow(c, aShape.z) * vert;
  }
  if (aFx.w > 0.0) {
    // PAPI: white above its setting angle, red below, a narrow pink transition between.
    col = mix(vec3(1.0, 0.07, 0.03), aColor, smoothstep(aFx.w - 0.05, aFx.w + 0.05, elev));
  }
  float on = aOn;
  if (aFx.x > 0.0) on *= step(fract(uTime * aFx.x + aFx.y), aFx.z);
  vec4 mv = viewMatrix * wp;
  float d = max(-mv.z, 0.1);
  // The light's brightness here. Over 1 is glare (a white-hot centre and the glow round it): it tapers off with
  // distance, the brighter classes keeping it further, so a cluster far off (a runway end on, the approach lights from
  // a long final) stays a pattern of points, never a flare. Under 1 a light keeps its brightness however far.
  float atmT = atmAirTrans(wp.xyz, length(toCam));
  float e0 = aMisc.x * beam * on * uIntensity * atmT;
  float reach = 1200.0 * sqrt(aMisc.x);
  float e = e0 > 1.0 ? 1.0 + (e0 - 1.0) * sqrt(clamp(reach / d, 0.0, 1.0)) : e0;
  float px = aMisc.y * uScale / d;
  // Its size: the lamp's own close up; far off a small disc, a little larger for the brighter ones but never much (so
  // neighbours stay apart: the pattern carries the runway, not the glow).
  float glare = uMinPx * clamp(0.45 + 0.45 * sqrt(e), 0.6, 1.6);
  // A bright light (its glare over 1) draws a soft halo round its core as well: a larger sprite, the core kept its size.
  vHalo = 1.0 + 1.4 * clamp(e - 1.0, 0.0, 1.0) * (1.0 - aMisc.z);
  float size = clamp(max(px, glare) * vHalo, 0.0, uMaxPx) * atmGlow(wp.xyz, atmT);
  vE = e;
  vSoft = aMisc.z;
  vColor = col;
  gl_PointSize = (e <= 0.002 || dot(col, col) < 1e-4) ? 0.0 : size;
  gl_Position = projectionMatrix * mv;
}
`,$_=`
varying vec3 vColor;
varying float vE;
varying float vSoft;
varying float vHalo;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r2 = dot(c, c) * 4.0;
  if (r2 > 1.0) discard;
  float edge = 1.0 - smoothstep(0.55, 1.0, r2);
  float core = exp(-r2 * vHalo * vHalo * mix(5.5, 3.0, vSoft));
  float halo = exp(-r2 * 2.5) * edge * mix(1.0, 2.2, clamp(vHalo - 1.0, 0.0, 1.0));
  float e = vE;
  // A core in its colour, a faint halo of it, and on the bright ones a white-hot centre (only that goes over the
  // glow's threshold: the high-intensity runway and approach lights glow, the taxiway lights never).
  float hot = clamp(e - 0.9, 0.0, 1.2) * (1.0 - vSoft);
  vec3 col = vColor * (core * min(e, 1.0) + halo * 0.06 * min(e, 2.0)) + vec3(core * core * core * 0.65 * hot);
  gl_FragColor = vec4(col * edge, 1.0);
  #include <colorspace_fragment>
}
`;function e1(){return new To({uniforms:{uScale:{value:500},uMinPx:{value:1.5},uMaxPx:{value:24},uIntensity:{value:1},uTime:{value:0},...u_},vertexShader:Q_,fragmentShader:$_,blending:5,blendEquation:104,depthWrite:!1,depthTest:!0,transparent:!0})}var t1=class{material=e1();geometry=new Wr;points=new ma(this.geometry,this.material);count;on;onAttr;members;state;lampData;get onState(){return this.on}constructor(e){let t=e.lights.length;this.count=t;let n=new Float32Array(t*3),r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t*4),o=new Float32Array(t*4),s=new Float32Array(t*3);this.on=new Float32Array(t).fill(1),this.members=Array.from({length:e.groups},()=>[]),this.state=Array(e.groups).fill(!0),e.lights.forEach((e,t)=>{let c=S[e.kind];n.set([e.x,e.y,e.z],t*3),G_.setHex(e.color),r.set([G_.r,G_.g,G_.b],t*3),e.back!=null&&(G_.setHex(e.back),i.set([G_.r,G_.g,G_.b],t*3));let l=e.aimX!==void 0&&c.spread>0;a.set(l?[e.aimX,e.aimZ,c.spread,c.floor]:[0,0,0,1],t*4),o.set([e.flash?.[0]??0,e.flash?.[1]??0,e.flash?.[2]??1,e.papi??0],t*4),s.set([c.gain,c.size,c.soft],t*3),e.group!==void 0&&this.members[e.group].push(t)}),this.lampData={pos:n.slice(),col:r.slice(),flood:Uint8Array.from(e.lights,e=>+(S[e.kind].soft>=1))},this.geometry.setAttribute(`position`,new Y(n,3)),this.geometry.setAttribute(`aColor`,new Y(r,3)),this.geometry.setAttribute(`aBack`,new Y(i,3)),this.geometry.setAttribute(`aShape`,new Y(a,4)),this.geometry.setAttribute(`aFx`,new Y(o,4)),this.geometry.setAttribute(`aMisc`,new Y(s,3)),this.onAttr=new Y(this.on,1).setUsage(bt),this.geometry.setAttribute(`aOn`,this.onAttr),this.geometry.computeBoundingSphere(),this.points.renderOrder=5}setGroup(e,t){if(this.state[e]!==t&&this.members[e]){this.state[e]=t;for(let n of this.members[e])this.on[n]=+!!t;this.onAttr.needsUpdate=!0}}isOn(e){return this.state[e]??!0}setTime(e){this.material.uniforms.uTime.value=e%600}dispose(){this.geometry.dispose(),this.material.dispose()}},n1=.5,r1={uTime:{value:0},uNight:{value:0},uDay:{value:1},uSky:{value:new K(.45,.55,.65)},uZenith:{value:new K(.07,.19,.38)},uGroundRefl:{value:new K(.16,.16,.15)},uSunDir:{value:new K(0,1,0)},uSunCol:{value:new K(0,0,0)},uFadeS:{value:n1}},i1=`
varying vec3 vFacW;
varying float vFacLY;
varying vec3 vFacN;
varying float vFacKind;
varying float vFadeA;
uniform float uTime;
uniform float uFadeS;
#ifdef FAC_ATTR
attribute float aFacade;
#endif
#ifdef FAC_FADE_INST
attribute vec2 aFade;
#endif
#ifdef FAC_FADE_UNI
uniform vec2 uFade;
#endif
float facFade(vec2 f) {
  if (f.y == 0.0) return 1.0;
  float k = clamp((uTime - f.x) / uFadeS, 0.0, 1.0);
  return f.y > 0.0 ? k : 1.0 - k;
}
`,a1=`
{
  vec4 fw = vec4(transformed, 1.0);
  mat3 fm = mat3(modelMatrix);
  #ifdef USE_INSTANCING
  fw = instanceMatrix * fw;
  fm = fm * mat3(instanceMatrix);
  #endif
  vFacW = (modelMatrix * fw).xyz;
  // (Height above the part's own floor: a moving jet bridge's glazing, FAC_LOCALY.)
  vFacLY = transformed.y;
  vFacN = fm * objectNormal;
  #ifdef FAC_ATTR
  vFacKind = aFacade;
  #elif defined(FAC_WINDOWS)
  vFacKind = 2.0;
  #else
  vFacKind = 0.0;
  #endif
  #ifdef FAC_FADE_INST
  vFadeA = facFade(aFade);
  #elif defined(FAC_FADE_UNI)
  vFadeA = facFade(uFade);
  #else
  vFadeA = 1.0;
  #endif
}
`,o1=`
varying vec3 vFacW;
varying float vFacLY;
varying vec3 vFacN;
varying float vFacKind;
varying float vFadeA;
uniform float uNight;
uniform float uDay;
uniform vec3 uSky;
uniform vec3 uZenith;
uniform vec3 uGroundRefl;
uniform vec3 uSunDir;
uniform vec3 uSunCol;
// What a mirror sees along r: the sky above the horizon (its horizon colour up to the zenith's), the lit ground
// below it (the apron and the grass round the building), a soft band of haze between.
vec3 facEnv(vec3 r) {
  vec3 sky = mix(uSky, uZenith, smoothstep(0.02, 0.7, r.y));
  return mix(uGroundRefl, sky, smoothstep(-0.06, 0.04, r.y));
}
// Glass by day: a dark interior (seen through it) and a reflection of the world by the Fresnel term (coated glazing,
// a little more than plain glass even face on), with the sun's glint where it lines up. Emissive (no diffuse light).
vec3 facGlass(vec3 fn, vec3 tint, float base, float jit) {
  vec3 v = normalize(vFacW - cameraPosition);
  // (Each pane a touch out of true: a long facade's reflection breaks up pane by pane, as real glazing does.)
  vec3 n = normalize(fn + vec3(jit, 0.0, -jit) * 0.035);
  vec3 r = reflect(v, n);
  float c = abs(dot(v, n));
  float f = base + (1.0 - base) * pow(1.0 - c, 5.0);
  vec3 refl = facEnv(r) * tint;
  float glint = pow(max(dot(r, uSunDir), 0.0), 350.0) * 6.0;
  return refl * f + uSunCol * glint * f;
}
float facHash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
// Smooth value noise from the hash (weathering: no texture to read).
float facNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = facHash(i);
  float b = facHash(i + vec2(1.0, 0.0));
  float c = facHash(i + vec2(0.0, 1.0));
  float d = facHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
`,s1=`
if (vFadeA < 0.999) {
  // Interleaved gradient noise: a fine, even dither.
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  if (ign >= vFadeA) discard;
}
`,c1=`
vec3 facEmit = vec3(0.0);
if (vFacKind > 0.5) {
  vec3 fn = normalize(vFacN);
  if (abs(fn.y) < 0.35) {
    vec2 tg = normalize(vec2(-fn.z, fn.x) + 1e-5);
    float along = dot(vFacW.xz, tg);
    vec3 toEye = normalize(cameraPosition - vFacW);
    float fres = pow(1.0 - abs(dot(toEye, fn)), 3.0);
    // (The glass's tint, from the vertex colour: kept faint, most coated glazing is near neutral.)
    vec3 tintN = mix(vec3(1.0), diffuseColor.rgb / max(1e-3, max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b))), 0.55);
    if (vFacKind < 1.5) {
      // Curtain wall: glass in 1.6 m panels between floor bands every 4.2 m, a solid spandrel at each floor, vertical
      // fins every 9.6 m bay; each bay's glass its own reflection, so a long facade reads as glazing from the cab.
      vec2 c = vec2(along / 1.6, (vFacW.y - 0.6) / 4.2);
      vec2 f = fract(c);
      float aa = 1.0 - smoothstep(0.3, 0.7, max(fwidth(c.x), fwidth(c.y)));
      // (Slimmer frames, spandrels and fins by day; at night the proportions the night's glow was set for.)
      float frame = mix(max(1.0 - step(0.06, f.x) * step(f.x, 0.94), 1.0 - step(0.08, f.y)), max(1.0 - step(0.04, f.x) * step(f.x, 0.96), 1.0 - step(0.06, f.y)), uDay);
      frame = mix(mix(0.16, 0.1, uDay), frame, aa);
      // The spandrels and fins: coarser, so they hold out to a kilometre or two.
      vec2 cb = vec2(along / 9.6, c.y);
      vec2 fb = fract(cb);
      float aaB = 1.0 - smoothstep(0.25, 0.6, max(fwidth(cb.x), fwidth(cb.y)));
      float spandrel = mix(mix(0.22, 0.1, uDay), mix(step(0.78, fb.y), step(0.9, fb.y), uDay), aaB);
      float fin = mix(mix(0.06, 0.05, uDay), mix(1.0 - step(0.05, fb.x) * step(fb.x, 0.95), 1.0 - step(0.035, fb.x) * step(fb.x, 0.965), uDay), aaB);
      float solid = max(spandrel, fin);
      float bayK = facHash(floor(cb) + floor(vFacW.xz / 300.0));
      float paneK = facHash(floor(c) + 3.7);
      vec3 glassOld = diffuseColor.rgb * mix(0.75, 1.15, bayK);
      vec3 panel = mix(diffuseColor.rgb, vec3(0.78, 0.8, 0.8), 0.7);
      // (By night as before; by day the glass a dark interior behind its reflection, the frames anodised aluminium.)
      // (By day the tinted glass, darker than by night, under its reflection.)
      vec3 glassDay = glassOld * 0.42 * mix(0.85, 1.15, paneK);
      // Some panes with pale blinds drawn behind the glass (an office, a lounge), a part of the way down.
      float paneB = facHash(floor(c) + 21.7);
      float blindD = step(0.84, paneB) * step(1.0 - (0.35 + 0.55 * facHash(floor(c) + 4.4)), f.y) * aa;
      glassDay = mix(glassDay, vec3(0.24, 0.23, 0.215), blindD * 0.5);
      // (The frames catch the sun on the faces turned to it, and each casts a thin shadow line on the glass beside
      // it: the facade's depth by day. Gone where they would be finer than a pixel.)
      vec3 frameC = mix(vec3(0.3, 0.31, 0.32), panel, 0.3) * mix(0.85, 1.3, max(dot(fn, uSunDir), 0.0) * step(0.0, uSunDir.y));
      float sideLit = step(0.0, dot(vec2(-fn.z, fn.x), uSunDir.xz));
      float sh = (1.0 - frame) * aa * (sideLit > 0.5 ? (1.0 - smoothstep(0.06, 0.1, f.x)) : smoothstep(0.9, 0.94, f.x));
      sh = max(sh, (1.0 - frame) * aa * (1.0 - smoothstep(0.84, 0.9, f.y)) * step(0.8, f.y));
      glassDay *= 1.0 - 0.45 * sh * clamp(uSunDir.y * 3.0, 0.0, 1.0);
      vec3 glass = mix(glassOld * mix(1.0, 0.55, frame), mix(glassDay, frameC, frame), uDay);
      diffuseColor.rgb = mix(glass, panel, solid);
      float open = (1.0 - frame) * (1.0 - solid);
      facEmit += facGlass(fn, tintN, 0.1, (paneK - 0.5) * aa + (bayK - 0.5)) * uDay * open;
      // The interior through the glass: dim by day, brighter in some bays (shops, lit halls).
      facEmit += vec3(0.02, 0.019, 0.017) * mix(0.3, 1.4, bayK) * uDay * open * (1.0 - fres);
      // The ground floor's halls and shops seen through the glass by day: lit inside, brighter, people and furniture
      // a darker band low in each pane.
      float gfl = 1.0 - step(0.999, c.y);
      float lowD = mix(0.9, 1.0 - 0.45 * (1.0 - smoothstep(0.2, 0.45, f.y)) * smoothstep(0.35, 0.65, facNoise(vec2(along / 0.7, 5.3))), aa);
      facEmit += vec3(0.11, 0.1, 0.085) * mix(0.6, 1.3, paneK) * lowD * gfl * uDay * open * (1.0 - fres);
      // At night the halls inside glow, never as one even grid: brighter in some bays than others, each storey's
      // zones warm (halls, shops) or cool (offices, LED), a few panes dark (a closed room, blinds down), each pane
      // brighter towards its ceiling with the room's furniture and people a darker band low in it; the ground floor's
      // shopfronts and gates brighter and whiter. Each pattern fades to its average where it would shimmer.
      float bay = facHash(floor(vec2(along / 9.6, c.y)) + floor(vFacW.xz / 400.0));
      float zone = facHash(vec2(floor(c.y), floor(along / 19.0)) + 2.1);
      float paneN = facHash(floor(c) + 11.3);
      float dark = mix(0.06, step(paneN, 0.1) * 0.55 + blindD * 0.4, aa);
      vec3 tone = mix(vec3(1.0, 0.78, 0.5), vec3(1.0, 0.89, 0.76), step(0.83, zone));
      float ceil = mix(0.95, mix(0.7, 1.2, smoothstep(0.05, 0.95, f.y)), aa);
      float low = facNoise(vec2(along / 0.7, floor(c.y) * 3.1));
      float people = mix(0.94, 1.0 - 0.4 * (1.0 - smoothstep(0.18, 0.4, f.y)) * smoothstep(0.35, 0.65, low), aa);
      float ground = 1.0 - step(0.999, c.y);
      vec3 glow = tone * (0.25 + 0.6 * bay) * mix(0.75, 1.2, zone) * (1.0 - dark) * ceil * people;
      glow = mix(glow, vec3(1.0, 0.9, 0.74) * mix(0.42, 0.6, bay) * ceil, ground);
      facEmit += glow * uNight * (1.0 - frame) * (1.0 - solid * 0.8);
    } else if (vFacKind < 2.5) {
      // Punched windows: 3.2 m bays, 3.6 m storeys.
      vec2 c = vec2(along / 3.2, (vFacW.y - 0.4) / 3.6);
      vec2 f = fract(c);
      float win = step(0.22, f.x) * step(f.x, 0.78) * step(0.32, f.y) * step(f.y, 0.84);
      float aa = 1.0 - smoothstep(0.25, 0.6, max(fwidth(c.x), fwidth(c.y)));
      float cover = mix(0.29, win, aa);
      // (By day dark glass with the world in it, some rooms with pale blinds drawn: their average where the windows
      // are finer than a pixel; by night as before.)
      float wk = facHash(floor(c) + 9.1);
      float blind = mix(0.3, step(0.68, wk), aa);
      vec3 winC = mix(vec3(0.06, 0.075, 0.09) + uSky * 0.12, mix(vec3(0.02, 0.022, 0.025), vec3(0.4, 0.38, 0.34), blind), uDay);
      diffuseColor.rgb = mix(diffuseColor.rgb, winC, cover * mix(0.8, 0.92, uDay));
      facEmit += facGlass(fn, vec3(1.0), 0.07, (wk - 0.5) * aa) * uDay * cover;
      facEmit += uSky * fres * 0.18 * uDay * cover * (1.0 - uDay);
      // About a third of the rooms lit after dusk, each with its own warmth.
      vec2 cell = floor(c) + floor(fn.xz * 2.0) * 17.0;
      float h = facHash(cell);
      float lit = step(h, 0.34);
      vec3 warm = mix(vec3(1.0, 0.74, 0.42), vec3(0.85, 0.9, 1.0), step(0.27, h));
      // (Where the windows are finer than a pixel, the lit share's average glow.)
      facEmit += warm * uNight * 0.85 * mix(0.34 * 0.29, lit * win, aa);
    } else if (vFacKind < 3.5) {
      // Hangar doors: tall leaves 7.5 m wide sliding on a track, ribbed sheeting in 1.1 m panels, a row of
      // translucent panels near the top, a dark track along the foot.
      float leaf = along / 7.5;
      float aaL = 1.0 - smoothstep(0.2, 0.5, fwidth(leaf));
      float seam = mix(0.08, 1.0 - step(0.015, fract(leaf)) * step(fract(leaf), 0.985), aaL);
      float leafK = facHash(vec2(floor(leaf), 2.0));
      float py = vFacW.y / 1.1;
      float aaP = 1.0 - smoothstep(0.25, 0.6, fwidth(py));
      float pj = mix(0.06, 1.0 - step(0.05, fract(py)), aaP);
      float rib = mix(1.0, 0.94 + 0.06 * sin(along * 6.2832 / 0.3), 1.0 - smoothstep(0.08, 0.2, fwidth(along / 0.3)));
      vec3 d = diffuseColor.rgb * mix(0.94, 1.05, leafK) * rib * (1.0 - 0.3 * pj) * (1.0 - 0.55 * seam);
      // The translucent band: 2.2 m of it, 2.5 m under the doors' top (its height in m, in the kind's thousandths).
      float top = (vFacKind - 3.0) * 1000.0;
      float band = step(top - 4.7, vFacW.y) * step(vFacW.y, top - 2.5);
      d = mix(d, vec3(0.42, 0.46, 0.47), band * 0.8);
      facEmit += vec3(1.0, 0.86, 0.6) * band * uNight * 0.35;
      d *= mix(1.0, 0.35, 1.0 - step(0.35, vFacW.y));
      diffuseColor.rgb = d;
    } else if (vFacKind > 4.5) {
      // A jet bridge's glazed side (its floor's height in hundredths of the kind: 5 + y / 100): a band of glass from
      // knee to head height in 1.4 m panes, painted panels above and below; by day dark glass with the sky in it, after
      // dusk the corridor's ceiling lights (cool white) and the carpet dimmer below them.
      #ifdef FAC_LOCALY
      float fy = vFacLY;
      #else
      float fy = vFacW.y - (vFacKind - 5.0) * 100.0;
      #endif
      float pane = along / 1.4;
      float aaB = 1.0 - smoothstep(0.25, 0.6, max(fwidth(pane), fwidth(fy / 1.5)));
      float glassB = smoothstep(0.85, 0.9, fy) * (1.0 - smoothstep(2.35, 2.4, fy));
      float mull = mix(0.07, 1.0 - step(0.05, fract(pane)) * step(fract(pane), 0.95), aaB);
      float open = glassB * (1.0 - mull);
      float pk = facHash(vec2(floor(pane), floor(vFacW.y)) + 6.1);
      vec3 body = diffuseColor.rgb;
      vec3 glassC = mix(vec3(0.05, 0.06, 0.07) + uSky * 0.08, vec3(0.03, 0.035, 0.04), uDay);
      diffuseColor.rgb = mix(body * mix(1.0, 0.55, glassB * mull), glassC, open);
      facEmit += facGlass(fn, vec3(1.0), 0.08, (pk - 0.5) * aaB) * uDay * open;
      // (The corridor's light: brighter at the ceiling's height through the glass, the floor dimmer.)
      float inside = mix(0.75, mix(0.55, 1.0, smoothstep(0.9, 2.3, fy)), aaB);
      facEmit += vec3(0.88, 0.89, 0.9) * 0.42 * mix(0.8, 1.1, mix(0.5, pk, aaB)) * inside * uNight * open;
    } else {
      // Ribbed metal cladding: trapezoidal sheeting with a rib every 0.3 m and a lap every 6 m up the wall.
      float rib = mix(1.0, 0.92 + 0.08 * step(0.5, fract(along / 0.3)), 1.0 - smoothstep(0.08, 0.2, fwidth(along / 0.3)));
      float lap = vFacW.y / 6.0;
      float aaL = 1.0 - smoothstep(0.2, 0.5, fwidth(lap));
      float lapK = mix(0.04, 1.0 - step(0.03, fract(lap)), aaL);
      diffuseColor.rgb *= rib * (1.0 - 0.2 * lapK);
    }
  }
}
`,l1=`
diffuseColor.rgb *= mix(0.6, 1.0, smoothstep(0.0, 3.2, vFacW.y));
`,u1=`
{
  vec3 wn = normalize(vFacN);
  if (abs(wn.y) < 0.35) {
    vec2 wt = normalize(vec2(-wn.z, wn.x) + 1e-5);
    float wa = dot(vFacW.xz, wt);
    float streakK = 1.0 - smoothstep(0.5, 1.2, fwidth(wa / 1.7));
    float streak = facNoise(vec2(wa / 1.7, vFacW.y / 30.0)) * facNoise(vec2(wa / 9.0, 3.7));
    float bayDirt = facNoise(vec2(wa / 14.0, 1.3 + floor(vFacW.y / 40.0)));
    diffuseColor.rgb *= mix(1.0, mix(0.8, 1.0, 1.0 - streak), streakK) * mix(0.9, 1.04, bayDirt);
  } else if (wn.y > 0.8) {
    vec2 rp = vFacW.xz;
    float broad = facNoise(rp / 31.0) * 0.6 + facNoise(rp / 9.0 + 7.1) * 0.4;
    // (Ponding: darker hollows; repairs: a few lighter patches.)
    float pond = smoothstep(0.6, 0.85, facNoise(rp / 13.0 + 3.3));
    float repair = step(0.86, facHash(floor(rp / 11.0) + 5.0)) * (1.0 - smoothstep(0.6, 2.0, fwidth(rp.x / 11.0)));
    float strip = fract(rp.x / 2.1 + facNoise(rp / 50.0) * 0.3);
    float stripK = 1.0 - smoothstep(0.25, 0.6, fwidth(rp.x / 2.1));
    float lap = mix(1.0, 0.92 + 0.08 * smoothstep(0.0, 0.08, strip), stripK);
    diffuseColor.rgb *= mix(0.72, 1.1, broad) * mix(1.0, 0.78, pond) * mix(1.0, 1.12, repair) * lap;
  }
}
`;function d1(e,t){let n={};t.faces===`attr`&&(n.FAC_ATTR=``),t.faces===`windows`&&(n.FAC_WINDOWS=``),t.fade===`instanced`&&(n.FAC_FADE_INST=``),t.fade===`uniform`&&(n.FAC_FADE_UNI=``),t.localY&&(n.FAC_LOCALY=``),e.defines={...e.defines??{},...n};let r=t.fade===`uniform`?{uFade:{value:[0,0]}}:{};return e.userData.fade=r.uFade??null,e.onBeforeCompile=e=>{m_(e),Object.assign(e.uniforms,r1,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${i1}`).replace(`#include <fog_vertex>`,`#include <fog_vertex>\n${a1}`);let n=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${o1}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>\n${s1}`);t.faces!==`none`&&(n=n.replace(`#include <color_fragment>`,`#include <color_fragment>\n${c1}\n${u1}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += facEmit;`)),n=n.replace(`#include <color_fragment>`,`#include <color_fragment>\n${l1}`),e.fragmentShader=n},e.customProgramCacheKey=()=>`facade-${t.faces}-${t.fade}${t.localY?`-ly`:``}`,e}function f1(e,t={}){return d1(new Oo({vertexColors:!0,...t}),e)}function p1(e,t,n){let r=e.userData.fade;r&&(r.value[0]=t,r.value[1]=n)}var m1={open:0,water:1,residential:2,industrial:3,forest:4,park:5,farmland:6,airport:7,wetland:8,sand:9,parking:10,commercial:11},h1={house:0,apartments:1,industrial:2,commercial:3,civic:4,other:5,garage:6},g1={motorway:0,primary:1,tertiary:2,minor:3,rail:4},_1=[22,13,9,6.5,5];async function v1(e,t){let n=new Response(new Blob([e]).stream().pipeThrough(t));return new Uint8Array(await n.arrayBuffer())}async function y1(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);if(String.fromCharCode(t[0],t[1],t[2],t[3])!==`ASUR`)throw Error(`not a surroundings file`);let n=new DataView(t.buffer,t.byteOffset).getUint16(4,!0);if(n!==1)throw Error(`surroundings file version ${n}`);let r=await v1(t.subarray(6),new DecompressionStream(`deflate-raw`)),i=new DataView(r.buffer,r.byteOffset,r.byteLength),a=0,o=i.getUint16(a,!0),s=i.getFloat32(a+2,!0);a+=6;let c=r.slice(a,a+o*o);a+=o*o;let l=[],u=i.getUint32(a,!0);a+=4;for(let e=0;e<u;e++)l.push({x:i.getInt16(a,!0),y:i.getInt16(a+2,!0),w:i.getUint8(a+4)/2,d:i.getUint8(a+5)/2,angle:i.getUint8(a+6)/256*Math.PI,h:i.getUint8(a+7),kind:i.getUint8(a+8)}),a+=9;let d=[],f=i.getUint32(a,!0);a+=4;for(let e=0;e<f;e++){let e=i.getUint8(a),t=i.getUint8(a+1),n=i.getUint8(a+2);a+=3;let r=[];for(let t=0;t<e;t++)r.push(i.getInt16(a,!0),i.getInt16(a+2,!0)),a+=4;d.push({pts:r,h:t,kind:n})}let p=[],m=i.getUint32(a,!0);a+=4;for(let e=0;e<m;e++){let e=i.getUint8(a),t=i.getUint16(a+1,!0);a+=3;let n=[];for(let e=0;e<t;e++)n.push(i.getInt16(a,!0),i.getInt16(a+2,!0)),a+=4;p.push({cls:e,pts:n})}return{n:o,extent:s,land:c,boxes:l,polys:d,roads:p}}function b1(e){let t=e.length/2,r=0;for(let n=0;n<t;n++){let i=(n+1)%t;r+=e[n*2]*e[i*2+1]-e[i*2]*e[n*2+1]}r=Math.abs(r)/2;let i=[],a=0,o=0;for(let r=0;r<t;r++){let i=(r+1)%t,s=e[i*2]-e[r*2],c=e[i*2+1]-e[r*2+1],l=n(s,c);l>a&&(a=l,o=Math.atan2(c,s))}i.push(o);for(let e=0;e<90;e+=2)i.push(e*Math.PI/180);let s={x:0,y:0,w:0,d:0,angle:0,fill:0,area:r},c=1/0;for(let n of i){let i=Math.cos(n),a=Math.sin(n),o=1/0,l=-1/0,u=1/0,d=-1/0;for(let n=0;n<t;n++){let t=e[n*2],r=e[n*2+1],s=t*i+r*a,c=-t*a+r*i;s<o&&(o=s),s>l&&(l=s),c<u&&(u=c),c>d&&(d=c)}let f=(l-o)*(d-u);if(f<c-1e-6){c=f;let e=(o+l)/2,t=(u+d)/2;s={x:e*i-t*a,y:e*a+t*i,w:l-o,d:d-u,angle:n,fill:f>0?r/f:0,area:r}}}return s}var x1={rotFloor:4.2,rotR:2.6,turn:95*Math.PI/180,sections:3,tunnelMin:17,tunnelMax:42,floorMin:2.1,floorMax:6,maxSlope:1/12,cabSwivel:115*Math.PI/180,cabW:3.6,cabD:3,cabH:3.4,cabOpening:1.6,pivotBack:.9,tunnelW:2.8,tunnelH:2.7,bogieBack:7,gap:.12,approach:1.6},S1=.03,C1=.3;function w1(e,t,n=0){let r=e-S1,i=t/2;return e-Math.max(0,Math.sqrt(Math.max(0,r*r-i*i))-n)}var T1=1.2;function E1(e){let t={...x1,...e},n=Math.max(1,Math.round(t.sections));return t.sections=n,n===1?t.tunnelMax=t.tunnelMin:t.tunnelMin=Math.max(t.tunnelMin,(t.tunnelMax+(n-1)*T1)/n,t.bogieBack+1),t}function D1(e){return{angle:0,turn:0,length:0,ax:0,az:0,ya:0,bx:0,bz:0,yb:0,sec:new Float64Array(e.sections),secLen:e.tunnelMin,cabX:0,cabZ:0,cabFloor:0,cabAngle:0,swivel:0,canopy:0,column:0,bogieX:0,bogieZ:0,bogieAngle:0}}function O1(e,t){return t.angle=e.angle,t.turn=e.turn,t.length=e.length,t.ax=e.ax,t.az=e.az,t.ya=e.ya,t.bx=e.bx,t.bz=e.bz,t.yb=e.yb,t.sec.set(e.sec),t.secLen=e.secLen,t.cabX=e.cabX,t.cabZ=e.cabZ,t.cabFloor=e.cabFloor,t.cabAngle=e.cabAngle,t.swivel=e.swivel,t.canopy=e.canopy,t.column=e.column,t.bogieX=e.bogieX,t.bogieZ=e.bogieZ,t.bogieAngle=e.bogieAngle,t}var k1=1.85,A1=e=>{let t=e%(2*Math.PI);return t>Math.PI&&(t-=2*Math.PI),t<-Math.PI&&(t+=2*Math.PI),t},j1=e=>{let t=e<0?0:e>1?1:e;return t*t*(3-2*t)},M1=e=>`${Math.round(e*180/Math.PI)}°`;function N1(e,t){let n=Math.cos(t.angle),r=Math.sin(t.angle);t.ax=e.rot.x+n*e.rotR,t.az=e.rot.z+r*e.rotR,t.bx=t.ax+n*t.length,t.bz=t.az+r*t.length,t.ya=e.rotFloor,t.yb=t.cabFloor;let i=e.sections,a=e.tunnelMin;t.secLen=a;let o=i>1?Math.max(0,t.length-a)/(i-1):0;for(let e=0;e<i;e++)t.sec[e]=e*o;let s=Math.min(e.bogieBack,t.length);t.bogieX=t.bx-n*s,t.bogieZ=t.bz-r*s,t.column=t.length>0?t.yb+(t.ya-t.yb)*(s/t.length):t.ya,t.bogieAngle=t.angle}function P1(e,t,r,i,a,o){let s=Math.cos(i),c=Math.sin(i),l=t-s*e.pivotBack,u=r-c*e.pivotBack,d=l-e.rot.x,f=u-e.rot.z,p=n(d,f);return o.angle=Math.atan2(f,d),o.turn=A1(o.angle-e.home),o.length=p-e.rotR,o.cabX=t,o.cabZ=r,o.cabAngle=i,o.swivel=A1(i-o.angle),o.cabFloor=a,o.canopy=0,N1(e,o),a<e.floorMin-1e-6?`too-low`:a>e.floorMax+1e-6?`too-high`:Math.abs(o.turn)>e.turn+1e-6?`turn-limit`:o.length<e.tunnelMin-1e-6?`too-close`:o.length>e.tunnelMax+1e-6?`out-of-reach`:Math.abs(a-e.rotFloor)>e.maxSlope*o.length+1e-6?`too-steep`:Math.abs(o.swivel)>e.cabSwivel+1e-6?`swivel-limit`:null}function F1(e,t,n,r,i,a){a.angle=e.home+t,a.turn=t,a.length=n,a.swivel=r,a.cabAngle=a.angle+r,a.cabFloor=i,a.canopy=0,N1(e,a);let o=Math.cos(a.cabAngle),s=Math.sin(a.cabAngle);a.cabX=a.bx+o*e.pivotBack,a.cabZ=a.bz+s*e.pivotBack}function I1(e,t,n){let r=e.maxSlope*Math.max(0,n);return Math.min(e.floorMax,Math.max(e.floorMin,Math.min(e.rotFloor+r,Math.max(e.rotFloor-r,t))))}function L1(e,t=D1(e)){let r=e.rest,i=0,a=e.tunnelMin,o=e.rotFloor;if(r){let t=r.x-e.rot.x,s=r.z-e.rot.z;i=Math.max(-e.turn,Math.min(e.turn,A1(Math.atan2(s,t)-e.home))),a=Math.min(e.tunnelMax,Math.max(e.tunnelMin,n(t,s)-e.rotR-e.pivotBack)),o=r.floor}return F1(e,i,a,0,I1(e,o,a),t),t}function R1(e,t,n=[J1(),J1()]){let r=n[0],i=Math.cos(t.angle),a=Math.sin(t.angle);r.x=(t.ax+t.bx)/2,r.z=(t.az+t.bz)/2,r.ux=i,r.uz=a,r.hu=Math.max(.5,t.length)/2,r.hv=U1(e),r.why=`tunnel`;let o=n[1];return o.x=t.cabX,o.z=t.cabZ,o.ux=Math.cos(t.cabAngle),o.uz=Math.sin(t.cabAngle),o.hu=e.cabD/2,o.hv=e.cabW/2,o.why=`cab`,n}function z1(e,t=J1()){return t.x=e.bogieX,t.z=e.bogieZ,t.ux=Math.cos(e.bogieAngle),t.uz=Math.sin(e.bogieAngle),t.hu=1.6,t.hv=1.9,t.why=`bogie`,t}var B1=.07,V1=.05,H1=.18;function U1(e){return(e.tunnelW+H1*(e.sections-1))/2}function W1(e){return Array.from({length:e.sections},()=>({start:0,len:0,floor:0,h:0,hw:0}))}var G1=e=>{let t=e.yb-e.ya;return t/Math.sqrt(t*t+Math.max(.01,e.length)**2)};function K1(e,t,n){let r=e.sections,i=Math.max(.01,t.length),a=(t.yb-t.ya)/i,o=G1(t),s=w1(e.rotR,e.tunnelW,Math.max(0,-o)*e.tunnelH);for(let i=0;i<r;i++){let r=n[i],o=i===0?s:0;r.start=t.sec[i]-o,r.len=t.secLen+o,r.floor=t.ya+a*r.start-B1*i,r.h=e.tunnelH*(1+V1*i),r.hw=(e.tunnelW+H1*i)/2}return n}function q1(e,t,n){let r=e.sections,i=U1(e),a=e.tunnelH*(1+V1*(r-1)),o=t.yb-B1*(r-1),s=Math.max(Math.abs(G1(t)),e.maxSlope/Math.sqrt(1+e.maxSlope*e.maxSlope));return n.x=t.bx,n.z=t.bz,n.y0=Math.min(o,t.cabFloor)-.05,n.y1=o+a+.05,n.r=Math.hypot(i,a*s)+S1,n}var J1=()=>({x:0,z:0,ux:1,uz:0,hu:0,hv:0,why:``});function Y1(e,t){for(let n=0;n<4;n++){let r=n===0?e.ux:n===1?-e.uz:n===2?t.ux:-t.uz,i=n===0?e.uz:n===1?e.ux:n===2?t.uz:t.ux;if(Math.abs((t.x-e.x)*r+(t.z-e.z)*i)>Math.abs(e.ux*r+e.uz*i)*e.hu+Math.abs(-e.uz*r+e.ux*i)*e.hv+(Math.abs(t.ux*r+t.uz*i)*t.hu+Math.abs(-t.uz*r+t.ux*i)*t.hv))return!1}return!0}function X1(e,t,n){let r=R1(e,t,Z1),i=[Math.min(t.ya,t.yb)-.35-B1*(e.sections-1),t.cabFloor-.4];for(let e=0;e<r.length;e++){let t=r[e];for(let r of n)if((r.top===void 0||r.top>i[e])&&Y1(t,r))return`${t.why} into ${r.why||`an obstacle`}`}return null}var Z1=[J1(),J1()];function Q1(e,t){let n=e.radius;if(!n||n<=0)return 0;let r=Math.hypot(e.nx,e.ny,e.nz)||1,i=-Math.max(-.999,Math.min(.999,e.ny/r))*n,a=e=>{let t=(e-i)/n;return n*Math.sqrt(Math.max(0,1-t*t))};return a(t)-a(0)}function $1(e,t){if(t.width>e.cabOpening)return null;let r=n(t.nx,t.nz);if(r<1e-6)return null;let i=t.nx/r,a=t.nz/r,o=Math.max(t.height??k1,e.cabH),s=0;for(let e=0;e<=16;e++)s=Math.max(s,Q1(t,o*e/16));let c=e.gap+s+e.cabD/2;return e0&&e0.sec.length===e.sections||(e0=D1(e)),P1(e,t.x+i*c,t.z+a*c,Math.atan2(-a,-i),t.y,e0),{length:e0.length,turn:e0.turn,swivel:e0.swivel,floor:t.y}}var e0=null;function t0(e,t,r=[]){if(t.width>e.cabOpening)return{ok:!1,reason:`door-too-wide`,detail:`door ${t.width.toFixed(2)} m wide, the cab takes ${e.cabOpening} m`};let i=n(t.nx,t.nz);if(i<1e-6)return{ok:!1,reason:`turn-limit`,detail:`the door faces straight up or down`};let a=t.nx/i,o=t.nz/i,s=t.height??k1,c=new Float64Array(4),l=0,u=Math.max(s,e.cabH);for(let e=0;e<=16;e++)l=Math.max(l,Q1(t,u*e/16));let d=e.gap+l,f=t.x+a*d,p=t.z+o*d,m=Math.atan2(-o,-a),h=D1(e),g=t=>[f+a*(e.cabD/2+t),p+o*(e.cabD/2+t)],[_,v]=g(0),y=P1(e,_,v,m,t.y,h);if(y)return{ok:!1,reason:y,detail:r0(y,e,h,t)};h.canopy=1;let b=X1(e,h,r);if(b)return{ok:!1,reason:`obstacle`,detail:b};let x=D1(e),S=!1;for(let n of[e.approach,e.approach/2,0]){let[i,a]=g(n);if(!P1(e,i,a,m,t.y,x)&&!X1(e,x,r)){S=!0;break}}S||O1(h,x),x.canopy=0;let C=new Float64Array(4);for(let e=0;e<4;e++){c[e]=s*e/4;let n=-1/0;for(let r=0;r<=4;r++)n=Math.max(n,Q1(t,c[e]+s/4*(r/4)));C[e]=d-n}let w={spec:e,door:t,park:L1(e),approach:x,docked:h,bands:C,bandY:c,doorH:s,frontX:f,frontZ:p};if(r.length){let t=D1(e);for(let n of n0){let i=X1(e,f0(w,n,t),r);if(i)return{ok:!1,reason:`obstacle`,detail:`on the way, ${i}`}}}return{ok:!0,dock:w}}var n0=[.1,.2,.35,.5,.65,.78,.85,.92];function r0(e,t,n,r){switch(e){case`too-low`:return`sill ${r.y.toFixed(2)} m, the cab goes down to ${t.floorMin} m`;case`too-high`:return`sill ${r.y.toFixed(2)} m, the cab goes up to ${t.floorMax} m`;case`turn-limit`:return`the tunnel would turn ${M1(n.turn)}, the rotunda turns ${M1(t.turn)} either way`;case`too-close`:return`${n.length.toFixed(1)} m away, the tunnel retracts to ${t.tunnelMin.toFixed(1)} m`;case`out-of-reach`:return`${n.length.toFixed(1)} m away, the tunnel reaches ${t.tunnelMax.toFixed(1)} m`;case`too-steep`:return`the floor would fall ${Math.abs(t.rotFloor-r.y).toFixed(2)} m over ${n.length.toFixed(1)} m (1:${(n.length/Math.abs(t.rotFloor-r.y)).toFixed(1)}), at most 1:${(1/t.maxSlope).toFixed(0)}`;case`swivel-limit`:return`the cab would swivel ${M1(n.swivel)}, it turns ${M1(t.cabSwivel)} either way`;default:return e}}var i0={lift:.2,drive:.78,approach:.92},a0=.3,o0={a:null,b:null};function s0(e,t,n){let r=e.spec,i=e.park,a=e.approach,o=e.docked,s=a.turn-i.turn,c=o.cabFloor;if(t<=0)O1(i,n);else if(t>=1)O1(o,n);else if(t<i0.lift){let e=j1(t/i0.lift),o=i.length;F1(r,i.turn+s*a0*e,o,i.swivel+(a.swivel-i.swivel)*e,I1(r,i.cabFloor+(c-i.cabFloor)*e,o),n)}else if(t<i0.drive){let e=j1((t-i0.lift)/(i0.drive-i0.lift)),o=i.length+(a.length-i.length)*e;F1(r,i.turn+s*(a0+.7*e),o,a.swivel,I1(r,c,o),n)}else if(t<i0.approach){let e=j1((t-i0.drive)/(i0.approach-i0.drive));P1(r,a.cabX+(o.cabX-a.cabX)*e,a.cabZ+(o.cabZ-a.cabZ)*e,o.cabAngle,I1(r,c,a.length+(o.length-a.length)*e),n)}else O1(o,n),n.canopy=j1((t-i0.approach)/(1-i0.approach))}var c0=[[0,i0.lift],[i0.lift,i0.drive],[i0.drive,i0.approach]];function l0(e){return e<=0||e>=i0.approach?null:e<i0.lift?c0[0]:e<i0.drive?c0[1]:c0[2]}var u0=e=>{let t=A1(e);return t>Math.PI/2?t-Math.PI:t<=-Math.PI/2?t+Math.PI:t};function d0(e,t,r,i){s0(e,Math.min(1,t+.001),i);let a=i.bogieX-r.bogieX,o=i.bogieZ-r.bogieZ;return n(a,o)>1e-7?Math.atan2(o,a)-r.angle:NaN}function f0(e,t,n){s0(e,t,n);let r=l0(t);if(!r)return n;let i=e.spec.sections;o0.a&&o0.a.sec.length===i||(o0.a=D1(e.spec)),o0.b&&o0.b.sec.length===i||(o0.b=D1(e.spec));let a=(r[0]+r[1])/2;s0(e,a,o0.b);let o=d0(e,a,o0.b,o0.a),s=Number.isNaN(o)?0:u0(o),c=d0(e,t,n,o0.a),l=Number.isNaN(c)?s:s+u0(c-s),u=(t-r[0])/(r[1]-r[0]),d=j1(Math.min(u,1-u)/.12);return n.bogieAngle=n.angle+l*d,n}function p0(e,t){return[e.rot.x,e.rot.z,t.cabX+Math.cos(t.cabAngle)*(e.cabD/2),t.cabZ+Math.sin(t.cabAngle)*(e.cabD/2)]}function m0(e,t){let n=(e,t,n,r,i,a)=>Math.sign((n-e)*(a-t)-(r-t)*(i-e));return n(e[0],e[1],e[2],e[3],t[0],t[1])!==n(e[0],e[1],e[2],e[3],t[2],t[3])&&n(t[0],t[1],t[2],t[3],e[0],e[1])!==n(t[0],t[1],t[2],t[3],e[2],e[3])}var h0=.16;function g0(e,t,n=0){let r=D1(e.spec),i=D1(t.spec),a=[J1(),J1()],o=[J1(),J1()];for(let s of n?[n,0]:[0]){let n=Math.min(0,s),c=1+Math.max(0,s);for(let l=0;l<=40;l++){let u=n+(c-n)*l/40,d=Math.min(1,Math.max(0,u)),f=Math.min(1,Math.max(0,u-s));R1(e.spec,f0(e,d,r),a),R1(t.spec,f0(t,f,i),o);for(let e of a)for(let t of o)if(Y1(e,t))return!0}}return m0(p0(e.spec,e.docked),p0(t.spec,t.docked))}function _0(e,t,n=[],r=h0){let i=e=>n.length&&Array.isArray(n[0])?n[e]??[]:n,a=e.map((e,n)=>t.map(t=>{let r=t0(e,t,i(n));return r.ok?r.dock:null})),o=new Map,s=(e,t,n,r,i)=>{let s=`${e}.${t}.${n}.${r}.${i}`,c=o.get(s);return c===void 0&&o.set(s,c=g0(a[e][t],a[n][r],i)),c},c=e.map(()=>-1),l=-1/0,u=e.map(()=>-1),d=t.map(()=>!1),f=()=>{if(t.length&&!d[0]&&u.some(e=>e>=0))return-1/0;let e=0,n=0,r=0;return u.forEach((i,o)=>{i<0||(e++,n+=2**(t.length-i),r+=a[o][i].docked.length)}),e*1e9+n*1e4-r},p=n=>{if(n===e.length){let e=f();e>l&&(l=e,c=u.slice())}else{u[n]=-1,p(n+1);for(let e=0;e<t.length;e++){if(d[e]||!a[n][e])continue;let t=!0,i=0;for(let e=0;e<n;e++)u[e]>=0&&i++;let o=0;for(let a=0;a<n&&t;a++)u[a]<0||(s(a,u[a],n,e,(i-o)*r)&&(t=!1),o++);t&&(u[n]=e,d[e]=!0,p(n+1),d[e]=!1,u[n]=-1)}}};return p(0),c.map((e,t)=>e>=0?a[t][e]:null)}function v0(e,t,n,r){return t===1&&n===1&&r===1?e.slice():e.map(e=>{let i=[e.normal[0]/t,e.normal[1]/n,e.normal[2]/r],a=Math.hypot(...i)||1;return{...e,sill:[e.sill[0]*t,e.sill[1]*n,e.sill[2]*r],normal:[i[0]/a,i[1]/a,i[2]/a],width:e.width*r,height:e.height*n,radius:e.radius===void 0?void 0:e.radius*t}})}function y0(e,t,n,r){let i=Math.sin(r*Math.PI/180),a=-Math.cos(r*Math.PI/180),o=-a,s=i;return e.map(e=>({name:e.id,x:t+o*e.sill[0]-i*e.sill[2],y:e.sill[1],z:n+s*e.sill[0]-a*e.sill[2],nx:o*e.normal[0]-i*e.normal[2],ny:e.normal[1],nz:s*e.normal[0]-a*e.normal[2],width:e.width,height:e.height,radius:e.radius}))}var b0=[{sections:2,min:9,max:16.8},{sections:3,min:12,max:33.6},{sections:3,min:16,max:45.6},{sections:3,min:19,max:49}],x0=2.1,S0=4.2,C0=3.6,w0=3.6,T0=2.8,E0=2.6,D0=75*h0,O0=e=>({x:Math.sin(e*Math.PI/180),z:-Math.cos(e*Math.PI/180)});function k0(e,t){let n=O0(e.hdg);return y0(td(t.doors),e.x+n.x*t.noseGearZ,e.z+n.z*t.noseGearZ,e.hdg)}function A0(e,t,n=0){if(!t)return 0;let r=e=>Math.min(1,Math.max(0,e)),i=1;return t.kind===`arrival`&&t.arrivedAt!==void 0?i=r((e-t.arrivedAt-15-n*D0)/75):t.kind===`arrival`&&(i=0),t.pushAt!==void 0&&(i=Math.min(i,r((t.pushAt-5-e)/75))),i}function j0(e){let t=O0(e.stand.hdg);return{x:e.stand.x+t.z*9+t.x*3,z:e.stand.z-t.x*9+t.z*3}}var M0=new WeakMap;function N0(e){return[2.65,e===void 0?5.05:e<45?3.55:e<70?5.05:5.8]}function P0(e,t,n=1/12){let[r,i]=N0(e),a=t*n,o=i-a<=r+a?Math.min(r+a,Math.max(i-a,(r+i)/2)):i-a;return Math.min(5,Math.max(3,o))}function F0(e){let t=M0.get(e);if(!t){let r=e.home??Math.atan2(e.stand.z-e.rot.z,e.stand.x-e.rot.x),i=e.rest===null?null:e.rest??j0(e),a=O0(e.stand.hdg),o={x:e.stand.x-a.x+a.z*5.2,z:e.stand.z-a.z-a.x*5.2},s=i?n(i.x-e.rot.x,i.z-e.rot.z)-3.5:1/0,c=n(o.x-e.rot.x,o.z-e.rot.z)-E0,l=e.tunnel?e.tunnel.min:Math.max(6,Math.min(19,s,c-5)),u=e.tunnel?e.tunnel.max:Math.min(e.maxLen-E0-3-.3,3*l-2.4),d=e.tunnel?e.tunnel.sections:3,f=e.upper?{rotFloor:7.6,floorMin:5.5,floorMax:8.6}:{rotFloor:e.floor??P0(e.span,Math.min(u,Math.max(l,c)))};t=E1({rot:e.rot,home:r,rotR:E0,cabW:w0,cabD:3,tunnelW:T0,floorMin:x0,sections:d,tunnelMin:l,tunnelMax:u,bogieBack:Math.min(7,l-1.5),rest:i?{x:i.x,z:i.z,floor:C0}:void 0,...f}),M0.set(e,t)}return t}function I0(e,t){return L1(F0(e),t)}function L0(e,t){let n=O0(e.hdg),r=-n.z,i=n.x,a=(a,o)=>({x:e.x+r*a+n.x*(t.noseGearZ-o),z:e.z+i*a+n.z*(t.noseGearZ-o)}),o=(e,t,r,i,o,s)=>{let c=a((e+t)/2,(r+i)/2),l={x:c.x,z:c.z,ux:n.x,uz:n.z,hu:Math.abs(i-r)/2,hv:Math.abs(t-e)/2,why:o};return s!==void 0&&(l.top=s),l},s=t.door.halfW,c=t.noseZ+t.length,l=td(t.doors).map(e=>e.sill[2]).sort((e,t)=>e-t),u=[],d=t.noseZ,f=!0;for(let e of l){let t=e-w0/2-.3,n=e+w0/2+.3;t>d&&u.push(o(-s,s,d,t,f?`nose`:`fuselage`)),u.push(o(-s+.6,s,Math.max(d,t),n,`fuselage`)),d=Math.max(d,n),f=!1}c>d&&u.push(o(-s,s,d,c,f?`nose`:`fuselage`));let p=Math.min(t.mainGearZ-4,...t.engines.map(e=>e.z-(t.wingRootZ===void 0?2.5:0))),m=t.wingRootZ===void 0?p:t.wingRootZ-.5,h=t.engines.length?Math.min(...t.engines.map(e=>Math.abs(e.x)))-1.6:t.span/2,g=t.engines.map(e=>e.top).filter(e=>e!==void 0),_=g.length?Math.max(...g)+1.5:void 0;for(let e of[-1,1])h>s&&u.push(o(e*s,e*h,m,t.mainGearZ+2,`wing`,_)),u.push(o(e*Math.max(s,h),e*t.span/2,p,t.mainGearZ+2,`wing`,_));for(let e of t.engines)u.push(o(e.x-1.6,e.x+1.6,e.z-2.5,e.z+3.5,`engine`,e.top===void 0?void 0:e.top+1.5));return u}function R0(e,t,n,r=e[0]?.stand){if(!e.length)return[];let i=k0(r,t),a=L0(r,t),o=e.map((e,t)=>[...(Array.isArray(n[0])?n[t]:n)??[],...a]);return _0(e.map(F0),i,o)}function z0(e,t){let n=Math.max(1.4,.03*t+.8),r=-t/2,i={x:-n,y:3,z:r+t*.1035,halfW:n};return{door:i,doors:[{id:`L1`,side:`L`,use:`pax`,sill:[i.x,i.y,i.z],normal:[-1,0,0],width:.9,height:1.85,radius:n}],noseGearZ:r+t*.12,noseZ:r,mainGearZ:r+t*.55,wingRootZ:r+t*.37,span:e,length:t,engines:[-1,1].map(n=>({x:n*e*.17,z:r+t*.38}))}}var B0=c*h;function V0(e,t){let r=[],i=e[t];return e.forEach((e,a)=>{if(!(a===t||n(e.x-i.x,e.z-i.z)<=B0||n(e.x-i.x,e.z-i.z)>160))for(let t of L0(e,z0(e.span??80,e.len??76)))r.push({...t,hu:t.hu+2,hv:t.hv+2,why:`a neighbouring stand`})}),r}function H0(e,t,n){let r=Array.isArray(e)?e:[e],i=R0(r,t,r.map(e=>e.others),n),a=[];return r.forEach((e,t)=>{let n=i[t],r=F0(e),o=D1(r);for(let t=0;t<=12;t++){n?f0(n,t/12,o):I0(e,o);for(let e of R1(r,o))a.push({...e});if(a.push({...z1(o),why:`leg`}),!n)break}}),{boxes:a,docks:i.some(Boolean),rot:r[0].rot}}function U0(e,t,n,r){let i=v0(e.doors,t.sx,t.sy,t.sz),a=td(i)[0];return{door:a?{x:a.sill[0],y:a.sill[1],z:a.sill[2],halfW:a.radius??Math.abs(a.sill[0])}:{x:e.door.x*t.sx,y:e.door.y*t.sy,z:e.door.z*t.sz,halfW:e.door.halfW*t.sx},doors:i,noseGearZ:e.noseGearZ*t.sz,noseZ:e.noseZ*t.sz,mainGearZ:e.mainGearZ*t.sz,wingRootZ:e.wingRootZ*t.sz,span:n,length:r,engines:e.engines.map(n=>({x:n.x*t.sx,z:n.z*t.sz,top:(n.y+e.nacelle/2)*t.sy}))}}function W0(e){let t=d(e),n=ep(e.icao,t),r=tp(n)?{sx:1,sy:1,sz:1}:u(e,t),i=_(e);return U0(op(n),r,i.span,i.length)}var G0=2.5,K0=55,q0=2,J0=45,Y0=-12,X0=2.8,Z0=5.6,Q0=150,$0=50,ev=2e3,tv=1e3,nv=7;function rv(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length];t+=r.x*i.z-i.x*r.z}return t/2}var iv=e=>({x:Math.sin(e*Math.PI/180),z:-Math.cos(e*Math.PI/180)}),av=[2.5,7,12];function ov(e,t){let r=iv(t.hdg),i={x:t.x+r.x*7,z:t.z+r.z*7},a=i.x+r.z*16,o=i.z-r.x*16,s=[];for(let c of e){let e=rv(c)>0;for(let l=0;l<c.length;l++){let u=c[l],d=c[(l+1)%c.length],f=d.x-u.x,p=d.z-u.z,m=n(f,p);if(m<2)continue;let h=e?p/m:-p/m,g=e?-f/m:f/m,_=Math.max(0,Math.min(1,((i.x-u.x)*f+(i.z-u.z)*p)/(m*m)));if(n(i.x-(u.x+f*_),i.z-(u.z+p*_))>J0)continue;let v=Math.min(.45,3/m),y=Math.max(1,Math.floor(m*(1-2*v)/q0));for(let e=0;e<=y;e++){let i=v+(1-2*v)*e/y,c=u.x+f*i,l=u.z+p*i;if(!((c-t.x)*r.x+(l-t.z)*r.z<=Y0||h*(t.x-c)+g*(t.z-l)<=0))for(let e of av)s.push({rot:{x:c+h*e,z:l+g*e},wall:{x:c,z:l},wallAngle:Math.atan2(g,h),d:n(a-c,o-l)+(e-G0)*1.5})}}}return s.sort((e,t)=>e.d-t.d||e.rot.x-t.rot.x||e.rot.z-t.rot.z)}function sv(e,t,r,i){let a=[];for(let o of e)for(let e=0;e<o.length;e++){let s=o[e],c=o[(e+1)%o.length],l=n(c.x-s.x,c.z-s.z);if(l<.1)continue;let u=(s.x+c.x)/2,d=(s.z+c.z)/2;n(u-t,d-r)>i+l/2||a.push({x:u,z:d,ux:(c.x-s.x)/l,uz:(c.z-s.z)/l,hu:l/2,hv:.15,why:`the terminal`})}return a}var cv=new Map;function lv(t){return Object.values(e).filter(e=>o(t,_(e))).map(e=>{let t=cv.get(e.icao);return t||cv.set(e.icao,t=W0(e)),{icao:e.icao,type:t,span:_(e).span}}).filter(e=>e.type.door.y>=x0).sort((e,t)=>t.span-e.span||(e.icao<t.icao?-1:1))}var uv=e=>({...e});function dv(e){let t=e.rot.x-e.wall.x,r=e.rot.z-e.wall.z,i=n(t,r);return i<=3?null:{x:(e.rot.x+e.wall.x)/2,z:(e.rot.z+e.wall.z)/2,ux:t/i,uz:r/i,hu:i/2,hv:1.5,why:`walkway`}}function fv(e){return{...e,hu:Math.max(.1,e.hu-E0-.6)}}function pv(e,t){let r=F0({...e,rest:null}),i=t.x-e.rot.x,a=t.z-e.rot.z,o=n(i,a)||1,s=r.rotR+r.tunnelMin+r.pivotBack;return{x:e.rot.x+i/o*s,z:e.rot.z+a/o*s}}function mv(e,t,n,r,i){let a=[i,X0,Z0];for(let n=0;n<e.length;n++)a.push(e[n]-t[n]*r+.001,e[n]+t[n]*r-.001);let o=i,s=-1,c=1/0;for(let l of a){let a=Math.min(Z0,Math.max(X0,l)),u=0;for(let i=0;i<e.length;i++)Math.abs(e[i]-a)<=t[i]*r+1e-6&&(u+=n[i]);let d=Math.abs(a-i);(u>s||u===s&&d<c)&&(o=a,s=u,c=d)}return o}function hv(e,t){let n=F0(e),r=D1(n),i={x:e.rot.x,z:e.rot.z,ux:1,uz:0,hu:E0+.3,hv:E0+.3,why:`${e.ref}'s rotunda`},a=e.link?dv({rot:e.rot,wall:e.link}):null,o=R1(n,L1(n,r)).map(uv),s=[];for(let e of t){let t=t0(n,e);t.ok&&s.push(...R1(n,t.dock.docked).map(uv))}a&&o.push(a);for(let t of[...o,...s])t.why=`${e.ref}'s bridge`;return{stand:e.me,rot:i,parked:o,docked:s}}function gv(e,t,r,i){let a=(e,r)=>n(t[e].x-t[r].x,t[e].z-t[r].z)<=B0;r.forEach((r,o)=>{let s=t[r.me],c=[];i.forEach((e,t)=>{t===o||n(e.rot.x-s.x,e.rot.z-s.z)>150||(c.push(e.rot,...e.parked),a(e.stand,r.me)||c.push(...e.docked))}),r.others=[...V0(t,r.me).filter(e=>n(e.x-s.x,e.z-s.z)<110),...sv(e,s.x,s.z,90),...c]})}var _v=0;function vv(e,t,r=new Set){_v++;let i=[],a=[],o=[],s=(e,r)=>n(t[e].x-t[r].x,t[e].z-t[r].z)<=B0;return t.forEach((c,l)=>{if(r.has(l))return;let u=ov(e,c);if(!u.length)return;let d=lv(c),f=V0(t,l),p=f.filter(e=>n(e.x-c.x,e.z-c.z)<110),m=sv(e,c.x,c.z,90),h=L0(c,z0(c.span??80,c.len??76)),g=d.reduce((e,t,n)=>t.type.door.y<d[e].type.door.y?n:e,0),_=d.map((e,t)=>({...e,door:k0(c,e.type)[0],own:L0(c,e.type),w:t===0?ev:t===g?tv:1})),v=_.reduce((e,t)=>e+t.w,0),y=o.filter(e=>n(e.rot.x-c.x,e.rot.z-c.z)<120),b=[];for(let e of y)b.push(e.rot,...e.parked),s(e.stand,l)||b.push(...e.docked);let x=[...p,...m],S=null,C=D1(E1({rot:{x:0,z:0},home:0})),w=(e,t)=>X1(e,C,t),T=(e,t,r)=>e.filter(e=>n(e.x-t.x,e.z-t.z)<r+e.hu+e.hv),E=_.map((e,t)=>t).sort((e,t)=>_[t].w-_[e].w||e-t),D=new Map,O=e=>D.set(e,(D.get(e)??0)+1),k=-1,A=0;e:for(let e of u.slice(0,Q0)){if(k++,S&&k-A>$0)break;if(o.some(t=>n(t.rot.x-e.rot.x,t.rot.z-e.rot.z)<nv)){O(`another rotunda already there`);continue}let t={x:e.rot.x,z:e.rot.z,ux:1,uz:0,hu:E0,hv:E0,why:`rotunda`},r=dv(e);if((r?[t,r]:[t]).some(e=>b.some(t=>Y1(e,t))||p.some(t=>Y1(e,t))||h.some(t=>Y1(e,t)))){O(`no room for a rotunda (aircraft or bridges there)`);continue}if(r&&m.some(e=>Y1(fv(r),e))){O(`its walkway would cross the terminal`);continue}let i=T(x,e.rot,63),a=T(b,e.rot,63),s=T(h,e.rot,63),u=F0({rot:e.rot,stand:c,maxLen:K0,home:e.wallAngle,floor:4}),g=_.map(e=>$1(u,e.door));for(let t of[void 0,...b0]){let n=F0({rot:e.rot,stand:c,maxLen:K0,home:e.wallAngle,tunnel:t,floor:4}),o=[],u=[],p=[];if(g.forEach((e,t)=>{e&&e.length>=n.tunnelMin-1e-6&&e.length<=n.tunnelMax+1e-6&&Math.abs(e.turn)<=n.turn&&Math.abs(e.swivel)<=n.cabSwivel&&e.floor>=n.floorMin&&e.floor<=n.floorMax&&(o.push(e.floor),u.push(e.length),p.push(_[t].w))}),u.length||O(`no door within reach, turn and swivel`),!u.length||S&&p.reduce((e,t)=>e+t,0)<=S.score)continue;let m=mv(o,u,p,n.maxSlope,P0(c.span,u.reduce((e,t)=>e+t,0)/u.length)),h=0;for(let e=0;e<o.length;e++)Math.abs(o[e]-m)<=u[e]*n.maxSlope+1e-6&&(h+=p[e]);if(h||O(`too steep a walk to every door it reaches`),!(!h||S&&h<=S.score))for(let n of[`nose`,`door`,`line`]){let o={rot:e.rot,stand:c,maxLen:K0,home:e.wallAngle,span:c.span,tunnel:t,floor:m,ref:c.ref,me:l,wallAngle:e.wallAngle,link:r?e.wall:null,others:f,fleet:d.map(e=>e.icao),serves:[],docked:0,refused:[]};o.rest=n===`nose`?void 0:n===`line`?null:pv(o,_[0].door);let u=F0(o);L1(u,C);let p=w(u,i)??w(u,s)??w(u,a);if(p){O(`parked, its ${p}`);continue}let h=_.map(()=>null),g=[],y=0,b=0,x=v,T=-1,D=[...i,...a];for(let e=0;e<E.length;e++){let t=E[e],n=_[t];if(S&&b+x<=S.score)break;x-=n.w;let r=t0(u,n.door,D.concat(n.own));r.ok?(h[t]=r.dock,y++,b+=n.w):(g.push(`${n.icao}: ${r.reason} (${r.detail})`),O(r.reason===`obstacle`?`docking, its ${r.detail}`:r.reason),T<0&&(T=e))}if(y&&(!S||b>S.score)&&(S={site:{...o,docked:y,refused:g},docks:h,n:y,score:b},A=k),b===v)break e;if(T>=0&&_[E[T]].w===1){let e=E.findIndex(e=>_[e].w===1);T>e&&E.splice(e,0,...E.splice(T,1))}}}}if(!S||!S.n){let e=[...D.entries()].sort((e,t)=>t[1]-e[1]||(e[0]<t[0]?-1:1)).slice(0,3);a.push({ref:c.ref,fleet:_.length,docked:0,refused:e.map(([e,t])=>`${e} (${t} tries)`)});return}let j=S.site;j.serves=_.filter((e,t)=>S.docks[t]).map(e=>e.icao),i.push(j),a.push({ref:c.ref,fleet:_.length,docked:S.n,refused:j.refused}),o.push(hv(j,_.filter((e,t)=>S.docks[t]).map(e=>e.door)))}),gv(e,t,i,o),{sites:i,report:a}}var yv=e=>({x:s(e[0]),z:f(e[1])});function bv(e,t){let n=[];return t.forEach((e,t)=>{(e.bridges??[]).forEach((r,i)=>{let a=p(r.home),o=Math.atan2(a.z,a.x),c=lv(e),l={rot:{x:s(r.x),z:f(r.y)},stand:e,maxLen:55,home:o,upper:r.upper,span:e.span,floor:r.floor,tunnel:r.tunnel?{sections:r.tunnel[0],min:r.tunnel[1],max:r.tunnel[2]}:void 0,rest:r.rest===void 0?i===0?void 0:null:r.rest===null?null:yv(r.rest),ref:e.ref,me:t,wallAngle:o,link:r.link?yv(r.link):null,others:[],fleet:c.map(e=>e.icao),serves:r.serves??c.map(e=>e.icao),docked:(r.serves??c).length,refused:[]};n.push(l)})}),gv(e,t,n,n.map(e=>{let n=t[e.me],r=new Set(e.serves);return hv(e,lv(n).filter(e=>r.has(e.icao)).map(e=>k0(n,e.type)[0]))})),n}function xv(e){return e.some(e=>e.bridges?.length)}function Sv(e,t){return xv(t)?bv(e,t):vv(e,t).sites}var Cv=class{pos=[];col=[];r=0;g=0;b=0;tint(e,t,n){return this.r=e,this.g=t,this.b=n,this}v(e,t,n){this.pos.push(e,0,t),this.col.push(this.r,this.g,this.b,n)}band(e,t){if(e.length<2||t.length<2)return;let r=[];for(let t=0;t<e.length;t++){let i=e[Math.max(0,t-1)],a=e[Math.min(e.length-1,t+1)],o=a.x-i.x,s=a.z-i.z,c=n(o,s)||1;o/=c,s/=c;let l=-s,u=o;if(t>0&&t<e.length-1){let r=e[t],a=r.x-i.x,o=r.z-i.z,s=n(a,o)||1,c=Math.abs(l*(-o/s)+a/s*u),d=1/Math.max(.5,c);l*=d,u*=d}r.push({x:l,z:u})}for(let i=0;i+1<e.length;i++){let a=e[i],o=e[i+1];if(n(o.x-a.x,o.z-a.z)<.05)continue;let s=r[i],c=r[i+1];for(let e=0;e+1<t.length;e++){let[n,r]=t[e],[i,l]=t[e+1];if(r<=0&&l<=0)continue;let u={x:a.x+s.x*n,z:a.z+s.z*n},d={x:a.x+s.x*i,z:a.z+s.z*i},f={x:o.x+c.x*n,z:o.z+c.z*n},p={x:o.x+c.x*i,z:o.z+c.z*i};this.v(u.x,u.z,r),this.v(f.x,f.z,r),this.v(p.x,p.z,l),this.v(u.x,u.z,r),this.v(p.x,p.z,l),this.v(d.x,d.z,l)}}}blot(e,t,n,r,i,a=0,o=1,s=1){let c=Math.cos(a),l=Math.sin(a),u=[];for(let r=0;r<12;r++){let a=r/12*Math.PI*2,d=n*(.65+.35*wv(Math.sin(i*12.9898+r*78.233)*43758.5453)),f=Math.cos(a)*d*o,p=Math.sin(a)*d*s;u.push({x:e+f*c-p*l,z:t+f*l+p*c})}for(let n=0;n<12;n++){let i=u[n],a=u[(n+1)%12];this.v(e,t,r),this.v(i.x,i.z,0),this.v(a.x,a.z,0)}}build(){let e=new Wr;return e.setAttribute(`position`,new Y(new Float32Array(this.pos),3)),e.setAttribute(`color`,new Y(new Float32Array(this.col),4)),e}},wv=e=>e-Math.floor(e);function Tv(){let e=l_(new Si({vertexColors:!0,transparent:!0,depthWrite:!1,side:2})),t=v_();return e.onBeforeCompile=e=>{m_(e),e.uniforms.uWearNoise={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vWearW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWearW = (modelMatrix * vec4(transformed, 1.0)).xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uWearNoise;
varying vec2 vWearW;`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  float n1 = texture2D(uWearNoise, vWearW / 5.0).g;
  float n2 = texture2D(uWearNoise, vWearW / 31.0 + 0.4).b;
  // (Clamped to 1: in the bloom's half-float buffer an alpha over 1 is kept, and 1 - alpha below 0 turned the
  // stains into bright smears after dusk.)
  // (Broken up softly: a hard threshold on the noise read as camouflage blotches close up.)
  diffuseColor.a = clamp(diffuseColor.a * clamp(0.62 + (n1 - 0.5) * 0.9 + (n2 - 0.5) * 1.1, 0.3, 1.25), 0.0, 1.0);
}`)},e.customProgramCacheKey=()=>`ground-wear`,e}function Ev(e){let t=new Cv;t.tint(.02,.02,.02);for(let n of e.taxiways){let e=n.w/2;t.band(n.pts,[[-Math.min(6.5,e*.7),0],[-2.2,.3],[0,.42],[2.2,.3],[Math.min(6.5,e*.7),0]]),t.band(n.pts,[[-e,.36],[-e+Math.min(3.5,e*.3),0]]),t.band(n.pts,[[e-Math.min(3.5,e*.3),0],[e,.36]])}for(let n of e.runways){let e=n.w/2;t.band(n.pts,[[-e*.55,0],[-e*.28,.3],[-e*.12,.2],[e*.12,.2],[e*.28,.3],[e*.55,0]]),t.band(n.pts,[[-e,.22],[-e+4,0]]),t.band(n.pts,[[e-4,0],[e,.22]])}t.tint(.02,.02,.02);for(let n of e.leadIns??[]){t.band(n,[[-1.4,0],[-.35,.34],[.35,.34],[1.4,0]]);for(let e of[-1,1])t.band(n,[[e*3.2-1.6,0],[e*3.2,.14],[e*3.2+1.6,0]].sort((e,t)=>e[0]-t[0]))}t.tint(.035,.03,.022);for(let n of e.stands){let e=n.hdg*Math.PI/180,r=Math.sin(e),i=-Math.cos(e),a=(e,t)=>({x:n.x-r*e-i*t,z:n.z-i*e+r*t}),o=Math.atan2(i,r),s=n.seed,c=a(1.5,0);t.blot(c.x,c.z,7,.44,s+1,o,1,.8);for(let e of[-1,1])for(let[n,r,i]of[[14,5.8,4.6],[19,10.5,5.2]]){let c=a(n,e*r);t.blot(c.x,c.z,i,.52+.14*wv(Math.sin((s+n)*7.1+e)*911.3),s*3+n+e,o,1.2,.8)}let l=a(38,0);t.blot(l.x,l.z,5,.2,s+9,o);let u=a(20,0);t.blot(u.x,u.z,26,.2,s+5,o,.9,1.3)}let n=new Pi(t.build(),Tv());return n.renderOrder=-8.85,n.frustumCulled=!1,n}var Dv={gpu:[2.4,1.4],airstart:[3.6,1.9],tractor:[2.9,1.5],cart:[3.1,1.6],uld:[3.1,1.7],belt:[7.6,2.1],catering:[8.6,2.5],fuel:[9.2,2.5],tug:[6.2,2.9]};function Ov(e){let t=Math.imul(e^739982445,0x9e3779b1)>>>0;return t=Math.imul(t^t>>>15,0x85ebca77)>>>0,((t^t>>>13)>>>0)/4294967296}function kv(e,t){let n=[];for(let r of e){if(Ov(r.seed*31+7)>.82)continue;let e=Math.sin(r.hdg*Math.PI/180),i=-Math.cos(r.hdg*Math.PI/180),a=-i,o=e,s=Math.atan2(i,e),c=Math.atan2(o,a),l=(t,n)=>({x:r.x+e*t+a*n,z:r.z+i*t+o*n}),u=(e,i,a,o,s)=>{let c=l(i,a),[u,d]=Dv[e],f=Math.cos(o),p=Math.sin(o);for(let[e,n]of[[0,0],[-u/2-1,-d/2-1],[u/2+1,-d/2-1],[u/2+1,d/2+1],[-u/2-1,d/2+1]])if(!t(c.x+e*f-n*p,c.z+e*p+n*f))return!1;return n.push({kind:e,x:c.x,z:c.z,angle:o,seed:r.seed*17+s}),!0};Ov(r.seed+3)<.8&&u(`gpu`,10,6.8,c,1);let d=Ov(r.seed*7+1);if(d<.45){if(u(`tractor`,13.5,9.5,c+Math.PI,2)){let e=2+Math.floor(Ov(r.seed+9)*3);for(let t=0;t<e&&u(Ov(r.seed*3+t)<.5?`cart`:`uld`,13.5,12.8+t*3.5,c+Math.PI,3+t);t++);}u(`belt`,19.5,9,s+Math.PI,8)}else d<.7?(u(`catering`,14,10.5,s+Math.PI,2),u(`airstart`,10,11,c,3)):(u(`fuel`,15,11,c,2),u(`tug`,12,12.5,s+Math.PI,3))}return n}function Av(e,t,n,r){let i=new wa(n,n,.26,14);i.rotateX(Math.PI/2),i.rotateY(-r),e.addGeometry(i,1842720,t),i.dispose();let a=new wa(n*.55,n*.55,.28,10);a.rotateX(Math.PI/2),a.rotateY(-r),e.addGeometry(a,9146774,t),a.dispose();let o=new wa(n*.18,n*.18,.3,6);o.rotateX(Math.PI/2),o.rotateY(-r),e.addGeometry(o,0xc9ced2,t),o.dispose()}var jv=[0xeeeeea,0xe8c33a,0xe07b2a,0x9aa1a6,4091292,0xf2f1ec];function Mv(e,t,n=!1){let r=Math.cos(t.angle),i=Math.sin(t.angle),a=(e,n,a)=>({x:t.x+e*r-n*i,y:a,z:t.z+e*i+n*r}),o=(e,t,n)=>a(e,t,n),s=(t,n,r,i,s,c,l,u=1,d=c)=>{let f=o((t+n)/2,(r+i)/2,(s+Math.min(c,d))/2),p=e=>e===t?c:d,m=[[t,r],[n,r],[n,i],[t,i]];for(let t=0;t<4;t++){let[n,r]=m[t],[i,o]=m[(t+1)%4];e.color(l,u*(t%2?.86:1)),e.quad(a(n,r,s),a(i,o,s),a(i,o,p(i)),a(n,r,p(n)),f,!0)}e.color(l,u*1.06),e.quad(a(t,r,c),a(n,r,d),a(n,i,d),a(t,i,c),{x:0,y:1,z:0})},c=(r,i,o=.3)=>{for(let c of r)for(let r of[-i,i])n?Av(e,a(c,r,o),o,t.angle):s(c-o,c+o,r-.12,r+.12,0,o*2,1842720)},l=jv[Math.floor(Ov(t.seed)*jv.length)],u=2503226;switch(e.tag(0),t.kind){case`gpu`:s(-1.2,1.2,-.7,.7,.35,1.45,Ov(t.seed)<.5?0xd9dbd8:0xe2c23f),s(-1.15,-.5,-.72,.72,.5,1.3,5265244),c([-.8,.8],.62,.22);break;case`airstart`:s(-1.8,1.8,-.95,.95,.4,1.75,Ov(t.seed)<.5?0xeeeeea:0x9ea6ab),s(1.2,1.8,-.7,.7,1.75,2.1,5923174),c([-1.2,1.2],.85);break;case`tractor`:s(-1.45,1.45,-.75,.75,.3,1.05,l);for(let e of[-.9,.3])for(let t of[-.65,.6])s(e,e+.08,t,t+.08,1.05,2,2829873);s(-1,.45,-.72,.72,2,2.1,l),s(.55,1.4,-.6,.6,1.05,1.4,2829873),c([-.95,.95],.7,.34);break;case`cart`:s(-1.55,1.55,-.8,.8,.35,.55,7239034),t.bare||s(-1.4,1.4,-.7,.7,.55,1.15+Ov(t.seed+1)*.4,[3885660,5913914,3092788,4872766][Math.floor(Ov(t.seed+2)*4)]);for(let e of[-1.5,1.42])for(let t of[-.8,.72])s(e,e+.08,t,t+.08,.55,1.95,4870228);s(-1.55,1.55,-.82,.82,1.95,2.02,8358546),c([-1.1,1.1],.62,.2);break;case`uld`:s(-1.55,1.55,-.85,.85,.3,.5,7239034),t.bare||(s(-1.25,1.25,-.78,.78,.5,2.1,0xb8bec2,1,2.1),s(-1.25,-.6,-.78,.78,.5,2.1,0xa6adb2,1,1.3)),c([-1.1,1.1],.7,.2);break;case`belt`:if(s(-3.8,2.6,-1.05,1.05,.35,1.1,l),s(-3.8,-2.2,-1,.1,1.1,2.3,l),s(-3.7,-2.3,-.95,.05,1.6,2.2,u),!t.bare){s(-2.4,3.8,-.45,.45,1.2,1.35,2763822,1,3.6);for(let e of[-.52,.45])s(-2.4,3.8,e,e+.07,1.35,1.75,0x9aa0a4,1,4)}c([-2.8,1.8],.95,.35);break;case`catering`:s(2.6,4.3,-1.2,1.2,.5,2.9,0xeeeeea),s(3.6,4.32,-1.1,1.1,1.7,2.6,u),s(-4.3,2.5,-1.15,1.15,.5,1.1,3817025),s(-4.2,2.3,-1.25,1.25,1.2,3.9,l===0xe8c33a?0xf2f1ec:l),c([-3,-1.8,3.2],1.05,.45);break;case`fuel`:{s(3,4.6,-1.2,1.2,.5,2.9,Ov(t.seed)<.5?0xe9e9e4:0xd8b734),s(3.95,4.62,-1.1,1.1,1.7,2.6,u),s(-4.6,2.9,-1,1,.5,1,3817025);let n=new wa(1.15,1.15,7.2,12);n.rotateZ(Math.PI/2),n.rotateY(-t.angle),e.addGeometry(n,0xdcdedc,a(-.9,0,2.05)),n.dispose(),c([-3.6,-2.4,3.6],1.05,.45);break}case`tug`:s(-3.1,3.1,-1.45,1.45,.3,1.35,Ov(t.seed)<.6?0xe2c23f:0xeeeeea),s(-3.1,-1.6,-1.2,1.2,1.35,2.25,3422267),s(-3.12,-1.62,-1.1,1.1,1.5,2.1,u),s(2.6,3.2,-1,1,.45,.9,1974306),c([-2.1,2.1],1.35,.5)}}function Nv(e){return i({icao:e}).standard}var Pv=8;function Fv(e,t){if(e===`faa`){if(t<1200)return{tdz:[],aim:null};let e=.3048;return{tdz:[[500*e,3],[1500*e,2],[2e3*e,2],[2500*e,1],[3e3*e,1]],aim:{at:1020*e,len:150*e,w:30*e,inner:36*e}}}if(t<800)return{tdz:[],aim:null};let n=t>=2400?{at:400,len:55,w:9,inner:10}:t>=1200?{at:300,len:45,w:6,inner:9}:{at:250,len:30,w:4,inner:6},r=t>=2400?6:t>=1500?5:t>=1200?4:3,i=[3,3,2,2,1,1],a=[];for(let e=0;e<r;e++){let t=150*(e+1);t+22.5>n.at-50&&t<n.at+n.len+50||a.push([t,i[e]])}return{tdz:a,aim:n}}function Iv(e){let t=[],n=(e,n,r,i)=>t.push({color:`white`,kind:e,a:n,c:r,w:i}),r=e.width,i=e.len/2,a=e.behind>=Pv?e.behind:0,o=Math.min(a,Math.max(0,e.displaced)),s=a-o,c=r>=55?16:r>=44?12:r>=29?8:6,l=r-6,u=l/c;for(let e=0;e<c;e++){let t=-l/2+u*(e+.5);t+=t<0?-1.2:1.2,n(`key`,[6,t],[36,t],1.8)}if(a>0){let t=e.style===`faa`?3:1.8;n(`bar`,[-t/2,-(r/2-.5)],[-t/2,r/2-.5],t)}let[d,f]=e.style===`faa`?[36.576,24.384]:[30,20];for(let t=90;t<i-10;t+=d+f)n(`centre`,[t,0],[Math.min(i-10,t+d),0],e.style===`faa`?.9:1.2);for(let e of[-1,1])n(`edge`,[-o,e*(r/2-1.2)],[i,e*(r/2-1.2)],.9);let{tdz:p,aim:m}=Fv(e.style,e.len);if(m&&m.at+m.len<i)for(let e of[-1,1]){let t=e*(m.inner+m.w/2);n(`aim`,[m.at,t],[m.at+m.len,t],m.w)}let h=1.8;e.style;let g=m?m.inner:9;for(let[e,t]of p){if(e+22.5>i-100)break;for(let r of[-1,1])for(let i=0;i<t;i++){let t=r*(g+h/2+i*3.3);n(`tdz`,[e,t],[e+22.5,t],h)}}if(o>0){let e=(e,t,r,i)=>{n(`arrow`,[e,t],[e-r,t-i],.9),n(`arrow`,[e,t],[e-r,t+i],.9)};if(o>14)for(let t of[-r*.3,0,r*.3])e(-4,t,6,3);for(let t=-24;t-30>-o+2;t-=60)n(`arrow`,[t-30,0],[t,0],.9),e(t,0,6,3)}if(s>0){let e=-o,n=-a,i=r/2-1;for(let r=e-10;r>n+2;r-=30)for(let e of[-1,1]){let a=Math.min(i,r-n);t.push({color:`yellow`,kind:`chevron`,a:[r,0],c:[r-a,e*a],w:.9})}}return t}var Lv=e=>e.replace(/^0+(?=\d)/,``).toUpperCase();function Rv(e,t,n){let r=x(t),i=Lv(t.id),a=0;for(let t of e)if(t.ref.split(`/`).map(Lv).includes(i)){for(let e of[t.line,t.poly])if(e)for(let t=0;t+1<e.length;t+=2){let i=s(e[t])-r.t.x,o=f(e[t+1])-r.t.z,c=i*r.ux+o*r.uz,l=i*r.rx+o*r.rz;Math.abs(l)<=n&&c<0&&(a=Math.max(a,-c))}}return a>1e3?0:a}function zv(e){return e<15?`A`:e<24?`B`:e<36?`C`:e<52?`D`:e<65?`E`:`F`}var Bv={A:15.5,B:20,C:26,D:37,E:43.5,F:51},Vv={A:12,B:16.5,C:22.5,D:33.5,E:42,F:50.5};function Hv(e){return e<=36?4.5:7.5}var Uv=100,Wv=(e,t)=>({x:s(e.x[t]),z:f(e.y[t])});function Gv(e,t,n,r,i,a=``){let o=Math.sin(n*Math.PI/180),s=-Math.cos(n*Math.PI/180),c=Hv(i),l=r-7+c,u=(8-l)/2,d=(7-(r-7))/2,f={x:e+o*d,z:t+s*d,hu:r/2,hv:i/2};return{x:e+o*u,z:t+s*u,ux:o,uz:s,hu:(8+l)/2,hv:i/2+c,why:a,craft:f}}function Kv(e){let t=[],n=[];for(let n of e.edges){if(n.kind===2||n.kind===3)continue;let r=Wv(e,n.a),i=Wv(e,n.b),a=zv(n.maxSpan??80),o=n.kind===1?Vv[a]:Bv[a];t.push({ax:r.x,az:r.z,bx:i.x,bz:i.z,r:o,why:`taxi ${n.ref||`-`}`})}let r=new Map;e.edges.forEach((e,t)=>{if(e.kind!==3||!e.ref)return;let n=r.get(e.ref);n||r.set(e.ref,n=[]),n.push(t)});for(let i of e.stands)qv(e,i,r.get(i.ref)??[],t,n);let i={caps:t,boxes:n,cells:new Map},a=(e,t,n,r,a)=>{for(let o=Math.floor(t/Uv);o<=Math.floor(r/Uv);o++)for(let t=Math.floor(n/Uv);t<=Math.floor(a/Uv);t++){let n=`${o},${t}`,r=i.cells.get(n);r||i.cells.set(n,r=[]),r.push(e)}};return t.forEach((e,t)=>a(t,Math.min(e.ax,e.bx)-e.r,Math.min(e.az,e.bz)-e.r,Math.max(e.ax,e.bx)+e.r,Math.max(e.az,e.bz)+e.r)),n.forEach((e,n)=>{let r=Math.abs(e.ux)*e.hu+Math.abs(e.uz)*e.hv,i=Math.abs(e.uz)*e.hu+Math.abs(e.ux)*e.hv;a(t.length+n,e.x-r,e.z-i,e.x+r,e.z+i)}),i}function qv(e,t,r,i,a){let o=t.span??80,s=t.len??76,c=Wv(e,t.node);a.push(Gv(c.x,c.z,t.hdg,s,o,`stand ${t.ref}`));let l=Hv(o),u=o/2+l,d=Math.max(u,s*.75+l);for(let o of r){let r=e.edges[o],s=Wv(e,r.a),c=Wv(e,r.b),l=n(c.x-s.x,c.z-s.z);l>=.001&&a.push({x:(s.x+c.x)/2,z:(s.z+c.z)/2,ux:(c.x-s.x)/l,uz:(c.z-s.z)/l,hu:l/2,hv:u,why:`push ${t.ref}`});for(let n of[r.a,r.b]){let r=Wv(e,n),a=e.adj[n].some(t=>e.edges[t].kind!==3&&e.edges[t].kind!==2);n!==t.node&&i.push({ax:r.x,az:r.z,bx:r.x,bz:r.z,r:a?d:u,why:a?`push turn ${t.ref}`:`push ${t.ref}`})}}let f=v(e,t);if(!f)return;for(let r=0;r+1<f.length;r++){let o=Wv(e,f[r]),s=Wv(e,f[r+1]),c=n(s.x-o.x,s.z-o.z);c<.001||(a.push({x:(o.x+s.x)/2,z:(o.z+s.z)/2,ux:(s.x-o.x)/c,uz:(s.z-o.z)/c,hu:c/2,hv:u,why:`push ${t.ref}`}),r>0&&i.push({ax:o.x,az:o.z,bx:o.x,bz:o.z,r:u,why:`push ${t.ref}`}))}let p=Wv(e,f[f.length-1]);i.push({ax:p.x,az:p.z,bx:p.x,bz:p.z,r:d,why:`push turn ${t.ref}`})}function Jv(e,t,r,i=0){let a=e.cells.get(`${Math.floor(t/Uv)},${Math.floor(r/Uv)}`);if(!a)return null;let o=e.caps.length;for(let s of a)if(s<o){let a=e.caps[s],o=a.bx-a.ax,c=a.bz-a.az,l=o*o+c*c,u=l>0?Math.max(0,Math.min(1,((t-a.ax)*o+(r-a.az)*c)/l)):0;if(n(a.ax+o*u-t,a.az+c*u-r)<a.r+i)return a.why}else{let n=e.boxes[s-o],a=(t-n.x)*n.ux+(r-n.z)*n.uz,c=-(t-n.x)*n.uz+(r-n.z)*n.ux;if(Math.abs(a)<n.hu+i&&Math.abs(c)<n.hv+i)return n.why}return null}function Yv(e,t,n,r=0,i=!1){let a=e.cells.get(`${Math.floor(t/Uv)},${Math.floor(n/Uv)}`);if(!a)return null;let o=e.caps.length;for(let s of a){if(s<o)continue;let a=e.boxes[s-o];if(!a.why.startsWith(`stand `))continue;let c=i&&a.craft?a.craft:a,l=(t-c.x)*a.ux+(n-c.z)*a.uz,u=-(t-c.x)*a.uz+(n-c.z)*a.ux;if(Math.abs(l)<c.hu+r&&Math.abs(u)<c.hv+r)return a.why.slice(6)}return null}function Xv(e,t,r,i=0,a=`any`){let o=e.cells.get(`${Math.floor(t/Uv)},${Math.floor(r/Uv)}`);if(!o)return null;let s=e.caps.length;for(let c of o)if(c<s){let a=e.caps[c];if(!a.why.startsWith(`push `))continue;let o=a.bx-a.ax,s=a.bz-a.az,l=o*o+s*s,u=l>0?Math.max(0,Math.min(1,((t-a.ax)*o+(r-a.az)*s)/l)):0;if(n(a.ax+o*u-t,a.az+s*u-r)<a.r+i)return a.why.slice(a.why.startsWith(`push turn `)?10:5)}else{let n=e.boxes[c-s];if(!(n.why.startsWith(`push `)||a===`any`&&n.why.startsWith(`stand `)))continue;let o=(t-n.x)*n.ux+(r-n.z)*n.uz,l=-(t-n.x)*n.uz+(r-n.z)*n.ux;if(Math.abs(o)<n.hu+i&&Math.abs(l)<n.hv+i)return n.why.slice(n.why.indexOf(` `)+1)}return null}function Zv(e,t,n,r=0){return Jv(e,t,n,r)===null}var Qv=.75,$v=.42,ey=.4,ty=.3;function ny(e){return ey+$v*[...e.text].length}function ry(e){let t=(e+540)%360-180;return t<-112?`↙`:t<-67?`←`:t<-22?`↖`:t<=22?`↑`:t<=67?`↗`:t<=112?`→`:`↘`}var iy=(e,t)=>({x:s(e.x[t]),z:f(e.y[t])});function ay(e,t=240){let r=e=>e.kind!==2&&/^[A-Z]{1,2}\d{0,2}[A-Z]?$/.test(e.ref),i=[];for(let t=0;t<e.adj.length;t++){let a=e.adj[t].map(t=>e.edges[t]).filter(r);if(new Set(a.map(e=>e.ref)).size<2)continue;let o=iy(e,t);for(let r of a){let s=iy(e,r.a===t?r.b:r.a),c=n(o.x-s.x,o.z-s.z);if(c<45)continue;let l=(o.x-s.x)/c,u=(o.z-s.z)/c,d=Math.atan2(l,-u),f=[];for(let n of a){if(n.ref===r.ref)continue;let i=iy(e,n.a===t?n.b:n.a),a=((Math.atan2(i.x-o.x,-(i.z-o.z))-d)*180/Math.PI+540)%360-180;f.some(e=>e.ref===n.ref)||f.push({ref:n.ref,turn:a})}if(!f.length)continue;f.sort((e,t)=>e.turn-t.turn);let p=[];for(let e of f.filter(e=>e.turn<-22))p.push({text:`${ry(e.turn)}${e.ref}`,style:`dir`});p.push({text:r.ref,style:`loc`});for(let e of f.filter(e=>e.turn>=-22))p.push({text:`${e.ref}${ry(e.turn)}`,style:`dir`});i.push({s:{x:o.x-l*35+u*24,z:o.z-u*35-l*24,fx:-l,fz:-u,parts:p},w:a.length})}}return i.sort((e,t)=>t.w-e.w),i.slice(0,t).map(e=>e.s)}var oy=64,sy=16,cy=1024,ly={mand:{bg:`#b8241c`,fg:`#ffffff`},loc:{bg:`#121212`,fg:`#f2c430`},dir:{bg:`#f2c430`,fg:`#121212`}};function uy(e){let t=[...new Set(e.map(e=>`${e.style}|${e.text}`))],n=new Map,r=t.map(e=>{let[t,n]=e.split(`|`);return Math.min(cy,Math.round(ny({text:n,style:t})/Qv*oy))}),i=[],a=0,o=0;r.forEach(e=>{a>0&&a+e>cy&&(a=0,o+=80),i.push({x:a,y:o}),a+=e+sy});let s=Math.ceil((o+128+sy)/4)*4,c=typeof document<`u`?document.createElement(`canvas`):null,l=c?.getContext(`2d`)??null;return c&&(c.width=cy,c.height=s),t.forEach((e,t)=>{let[a,o]=e.split(`|`),c=r[t],{x:u,y:d}=i[t];if(n.set(e,{v0:d/s,v1:(d+oy)/s,u0:u/cy,u1:(u+c)/cy}),!l)return;let f=ly[a];l.save(),l.translate(u,0),l.fillStyle=f.bg,l.fillRect(0,d,c,oy),l.fillStyle=f.fg,l.font=`bold ${Math.round(oy*.7)}px "DejaVu Sans", Arial, sans-serif`,l.textAlign=`center`,l.textBaseline=`middle`,l.fillText(o,c/2,d+oy/2+2),a!==`dir`&&(l.strokeStyle=a===`mand`?`#ffffff`:`#f2c430`,l.lineWidth=3,l.strokeRect(4,d+4,c-8,56)),l.restore()}),{canvas:c,cells:n}}function dy(e,t=e.length){let n=uy(e.flatMap(e=>e.parts)),r=[],i=[],a=[],o=(e,t,n,o,s,c,l=0,u=1)=>{let d=c?1-c.v1:1e-4,f=c?1-c.v0:2e-4,p=c?c.u0+l*(c.u1-c.u0):.9999,m=c?c.u0+u*(c.u1-c.u0):.99995;for(let[c,l]of[[e,[p,d]],[t,[m,d]],[n,[m,f]],[e,[p,d]],[n,[m,f]],[o,[p,f]]])r.push(c[0],c[1],c[2]),i.push(l[0],l[1]),a.push(s[0],s[1],s[2])},s=ty,c=1.05,l=.3,u=0;for(let[i,a]of e.entries()){i===t&&(u=r.length/3);let e=a.parts.reduce((e,t)=>e+ny(t),0),d=a.fz,f=-a.fx,p=-e/2;for(let e of a.parts){let t=ny(e),r=n.cells.get(`${e.style}|${e.text}`),i=a.x+d*p+a.fx*(l/2),u=a.z+f*p+a.fz*(l/2),m=i+d*t,h=u+f*t;o([i,s,u],[m,s,h],[m,c,h],[i,c,u],[a.fx,0,a.fz],r),p+=t}let m=a.x-e/2*d-a.fx*(l/2),h=a.z-e/2*f-a.fz*(l/2),g=m+d*e,_=h+f*e;o([g,s,_],[m,s,h],[m,c,h],[g,c,_],[-a.fx,0,-a.fz],null);let v=m+a.fx*l,y=h+a.fz*l,b=g+a.fx*l,x=_+a.fz*l;o([m,c,h],[g,c,_],[b,c,x],[v,c,y],[0,1,0],null),o([m,s,h],[v,s,y],[v,c,y],[m,c,h],[-d,0,-f],null),o([b,s,x],[g,s,_],[g,c,_],[b,c,x],[d,0,f],null);for(let t of[-.35,.35]){let n=a.x+d*e*t,r=a.z+f*e*t;o([n-d*.06,0,r-f*.06],[n+d*.06,0,r+f*.06],[n+d*.06,s,r+f*.06],[n-d*.06,s,r-f*.06],[a.fx,0,a.fz],null)}}t>=e.length&&(u=r.length/3);let d=new Wr;d.setAttribute(`position`,new Y(new Float32Array(r),3)),d.setAttribute(`uv`,new Y(new Float32Array(i),2)),d.setAttribute(`normal`,new Y(new Float32Array(a),3));let f=n.canvas?new va(n.canvas):null;f&&(f.colorSpace=mt,f.anisotropy=8);let p=new Oo({map:f,emissive:0xffffff,emissiveMap:f,emissiveIntensity:0}),m=new Pi(d,p);return m.castShadow=!0,{mesh:m,setNight:e=>{p.emissiveIntensity=.05+.75*Math.min(1,Math.max(0,e))},setDetail:e=>{d.setDrawRange(0,e?1/0:u)},dispose:()=>{d.dispose(),p.dispose(),f?.dispose()}}}function fy(e){let t=uy(e.map(e=>({text:e.text,style:`mand`}))),n=[],r=[],i=[],a=3.2,o=a/Qv;for(let s of e){let e=t.cells.get(`mand|${s.text}`),c=ny({text:s.text,style:`mand`})*o,l=-s.fz,u=s.fx,d=(e,t)=>[s.x+l*e+s.fx*t,0,s.z+u*e+s.fz*t],f=1-e.v1,p=1-e.v0,m=[[d(-c/2,-1.6),[e.u0,f]],[d(c/2,-1.6),[e.u1,f]],[d(c/2,a/2),[e.u1,p]],[d(-c/2,a/2),[e.u0,p]]];for(let e of[0,1,2,0,2,3])n.push(...m[e][0]),r.push(...m[e][1]),i.push(0,1,0)}let s=new Wr;s.setAttribute(`position`,new Y(new Float32Array(n),3)),s.setAttribute(`uv`,new Y(new Float32Array(r),2)),s.setAttribute(`normal`,new Y(new Float32Array(i),3));let c=t.canvas?new va(t.canvas):null;c&&(c.colorSpace=mt,c.anisotropy=8);let l=l_(new Oo({map:c,transparent:!0,depthWrite:!1,side:2})),u=new Pi(s,l);return u.renderOrder=-8,{mesh:u,dispose:()=>{s.dispose(),l.dispose(),c?.dispose()}}}var py={uGlintK:{value:0},uGlintTime:{value:0},uGlintPx:{value:.001}},my=`
attribute vec2 corner;
attribute vec3 iPos;
attribute vec3 iColor;
attribute vec3 iBack;
attribute vec4 iShape;
attribute vec4 iFx;
attribute vec3 iMisc;
attribute float iOn;
uniform float uGlintK;
uniform float uGlintTime;
uniform float uGlintPx;
varying vec3 vCol;
varying vec2 vUV;
varying vec2 vW;
varying float vS;
${d_}
void main() {
  vec3 E = cameraPosition;
  float H = max(E.y, 0.5);
  vec2 toEye = E.xz - iPos.xz;
  float D = max(length(toEye), 0.5);
  vec2 dir = toEye / D;
  // The mirror image's depression seen from the eye, and the ripples' spread of it: some six degrees towards the eye,
  // two beyond (the streak runs mostly towards the eye, as on a wet road at night).
  float a0 = atan(H + max(iPos.y, 0.0), D);
  float kN = 0.105;
  float kF = 0.035;
  // (The quad only as long as the streak shows: to where its profile falls to a few per cent.)
  float sNear = H / tan(min(a0 + kN * 0.75, 1.5));
  float sFar = min(H / tan(max(a0 - kF * 0.75, 0.002)), D + 1.5);
  float s = mix(sNear, sFar, corner.y);
  vec2 g = E.xz - dir * s;
  // (At least a couple of pixels wide, wider for the soft floodlights and the lit walls.)
  float w = max(iMisc.y * (0.22 + 0.3 * iMisc.z), s * uGlintPx * 1.6) * 0.8;
  vec2 side = vec2(-dir.y, dir.x);
  vec2 gp = g + side * corner.x * w;
  vec3 wp = vec3(gp.x, 0.06, gp.y);
  // Its colour and brightness: the light's beam towards the eye (the reflection leaves the light the same way in plan),
  // its flashing and switching, Fresnel at the angle seen, the air between, and dimmer far off.
  vec3 col = iColor;
  float beam = 1.0;
  if (iShape.z > 0.0) {
    float c = dot(dir, iShape.xy);
    if (c < 0.0) { col = iBack; c = -c; }
    beam = iShape.w + (1.0 - iShape.w) * pow(c, iShape.z);
  }
  float on = iOn;
  if (iFx.x > 0.0) on *= step(fract(uGlintTime * iFx.x + iFx.y), iFx.z);
  float fr = 0.03 + 0.97 * pow(1.0 - sin(a0), 5.0);
  float far = 1.0 / (1.0 + pow(D / 2200.0, 2.0));
  float atmT = atmAirTrans(wp, length(E - wp));
  float e = min(iMisc.x, 2.0) * 0.75 * beam * on * fr * far * atmT * uGlintK;
  // (Too faint to see: not drawn at all, so its strip costs nothing.)
  vCol = col * e * (e > 0.01 ? 1.0 : 0.0);
  float da = atan(H, s) - a0;
  vUV = vec2(corner.x * 0.8, da / (da > 0.0 ? kN : kF));
  vW = wp.xz;
  // (Along the streak in metres, and a seed a light, for its breaks.)
  vS = s * 0.9 + dot(iPos.xz, vec2(0.37, 0.71));
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  if (dot(vCol, vCol) < 1e-8) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,hy=`
uniform sampler2D uGdEdge;
uniform vec4 uGdEdgeXf;
uniform float uGlintTime;
varying vec3 vCol;
varying vec2 vUV;
varying vec2 vW;
varying float vS;
float gh(float n) { return fract(sin(n) * 43758.5453); }
float gn(float x) { float i = floor(x); float f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(gh(i), gh(i + 1.0), f); }
void main() {
  // Soft across, brightest at the mirror angle, broken along by the ripples (slowly moving in the rain); the strip's
  // faint fringes left out before anything is read.
  float across = exp(-vUV.x * vUV.x * 3.2);
  float along = exp(-vUV.y * vUV.y * 3.0) * (1.0 - smoothstep(0.6, 0.75, abs(vUV.y)));
  if (across * along * max(vCol.r, max(vCol.g, vCol.b)) < 0.002) discard;
  // Paving only.
  vec2 eu = (vW - uGdEdgeXf.xy) * uGdEdgeXf.zw;
  float paved = smoothstep(0.55, 0.95, texture2D(uGdEdge, eu).r) * step(1e-9, uGdEdgeXf.z);
  if (paved < 0.01) discard;
  float t = uGlintTime * 0.7;
  float br = 0.25 + 0.75 * smoothstep(0.3, 0.8, gn(vS * 0.55 + t)) * (0.55 + 0.45 * gn(vS * 2.3 - t * 1.7));
  gl_FragColor = vec4(vCol * across * along * br * paved, 1.0);
  #include <colorspace_fragment>
}
`;function gy(){return l_(new To({uniforms:{...py,uGdEdge:C_.uGdEdge,uGdEdgeXf:C_.uGdEdgeXf,...u_},vertexShader:my,fragmentShader:hy,blending:2,side:2,depthWrite:!1,depthTest:!0,transparent:!0}))}function _y(){let e=new ms;return e.setAttribute(`corner`,new Mr([-1,0,1,0,1,1,-1,1],2)),e.setIndex([0,1,2,0,2,3]),e}var vy=class{material=gy();mesh;geometry=_y();onSrc;onAttr;onVersion=-1;constructor(e,t,r){let i=t=>e?.getAttribute(t),a=e?i(`position`)?.count??0:0,o=[];for(let e of r){let t=e.pts.length,r=0;for(let n=0;n<t;n++)r+=e.pts[n].x*e.pts[(n+1)%t].z-e.pts[(n+1)%t].x*e.pts[n].z;let i=r>0?1:-1;for(let r=0;r<t;r++){let a=e.pts[r],s=e.pts[(r+1)%t],c=n(s.x-a.x,s.z-a.z);if(c<4)continue;let l=-(s.z-a.z)/c*-i,u=(s.x-a.x)/c*-i,d=Math.max(1,Math.round(c/7));for(let t=0;t<d;t++){let n=(t+.5)/d;o.push([a.x+(s.x-a.x)*n+l*.6,Math.max(2.5,e.h*.16),a.z+(s.z-a.z)*n+u*.6,l,u])}}}let s=a+o.length,c=new Float32Array(s*3),l=new Float32Array(s*3),u=new Float32Array(s*3),d=new Float32Array(s*4),f=new Float32Array(s*4),p=new Float32Array(s*3),m=new Float32Array(s).fill(1);if(e&&a){c.set(i(`position`).array.subarray(0,a*3)),l.set(i(`aColor`).array.subarray(0,a*3)),u.set(i(`aBack`).array.subarray(0,a*3)),d.set(i(`aShape`).array.subarray(0,a*4)),f.set(i(`aFx`).array.subarray(0,a*4)),p.set(i(`aMisc`).array.subarray(0,a*3));for(let e=0;e<a;e++)f[e*4+3]>0&&(p[e*3]=0)}let h=S.flood;o.forEach((e,t)=>{let n=a+t;c.set([e[0],e[1],e[2]],n*3),l.set([1,.84,.62],n*3),d.set([e[3],e[4],1,0],n*4),f.set([0,0,1,0],n*4),p.set([h.gain*.6,2.2,1],n*3)});let g=this.geometry;g.setAttribute(`iPos`,new Ri(c,3)),g.setAttribute(`iColor`,new Ri(l,3)),g.setAttribute(`iBack`,new Ri(u,3)),g.setAttribute(`iShape`,new Ri(d,4)),g.setAttribute(`iFx`,new Ri(f,4)),g.setAttribute(`iMisc`,new Ri(p,3)),this.onAttr=new Ri(m,1),g.setAttribute(`iOn`,this.onAttr),g.instanceCount=s,this.onSrc=i(`aOn`)??null,this.mesh=new Pi(g,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(e,t){if(this.mesh.visible=e>.003&&this.geometry.instanceCount>0,!this.mesh.visible)return;py.uGlintK.value=e,py.uGlintTime.value=t%600;let n=this.onSrc;n&&n.version!==this.onVersion&&(this.onVersion=n.version,this.onAttr.array.set(n.array.subarray(0,n.count)),this.onAttr.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}},yy=class{capacity;material=gy();mesh;geometry=_y();attrs;pos;color;shape;misc;constructor(e){this.capacity=e;let t=this.geometry;this.pos=new Float32Array(e*3),this.color=new Float32Array(e*3),this.shape=new Float32Array(e*4),this.misc=new Float32Array(e*3);let n=(e,n,r)=>{let i=new Ri(n,r);return i.setUsage(bt),t.setAttribute(e,i),i};this.attrs=[n(`iPos`,this.pos,3),n(`iColor`,this.color,3),n(`iShape`,this.shape,4),n(`iMisc`,this.misc,3)],t.setAttribute(`iBack`,new Ri(new Float32Array(e*3),3)),t.setAttribute(`iFx`,new Ri(new Float32Array(e*4),4)),t.setAttribute(`iOn`,new Ri(new Float32Array(e).fill(1),1)),t.instanceCount=0,this.mesh=new Pi(t,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(e,t){if(this.mesh.visible=!1,e<=.003)return;let{p:r,c:i,s:a,d:o,g:s}=t.data,c=0;for(let e=0;e<t.count;e++){let t=o[e*4+3]%8;if(t>.5&&t<3.5||s[e]<.3||r[e*3+1]>600)continue;let l=c*3,u=c*4;if(this.pos[l]=r[e*3],this.pos[l+1]=r[e*3+1],this.pos[l+2]=r[e*3+2],this.color[l]=i[e*3],this.color[l+1]=i[e*3+1],this.color[l+2]=i[e*3+2],t>3.5){let r=n(o[e*4],o[e*4+2])||1;this.shape[u]=o[e*4]/r,this.shape[u+1]=o[e*4+2]/r,this.shape[u+2]=t<4.5?24:6,this.shape[u+3]=.02,this.misc[l]=Math.min(s[e],3)*.6,this.misc[l+1]=a[e]*.8}else this.shape[u]=0,this.shape[u+1]=0,this.shape[u+2]=0,this.shape[u+3]=1,this.misc[l]=Math.min(s[e],2.5)*.45,this.misc[l+1]=a[e]*.7;this.misc[l+2]=0,c++}if(this.geometry.instanceCount=c,c){for(let e of this.attrs)e.clearUpdateRanges(),e.addUpdateRange(0,c*e.itemSize),e.needsUpdate=!0;this.mesh.visible=!0}}dispose(){this.geometry.dispose(),this.material.dispose()}},by={grass:5925697,apron:8750979,taxiway:4409163,runway:3553597,white:0xe4e8eb,yellow:0xd1b14e,shoulder:4936264,taxiShoulder:5593178},xy=(e,t)=>({x:s(e),z:f(t)});function Sy(e){let t=[];for(let n=0;n+1<e.length;n+=2)t.push(xy(e[n],e[n+1]));if(t.length>2){let e=t[0],n=t[t.length-1];Math.abs(e.x-n.x)<.01&&Math.abs(e.z-n.z)<.01&&t.pop()}return t}function Cy(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length];t+=r.x*i.z-i.x*r.z}return t/2}function wy(e,t,n=0){if(t.length<3)return;let r=t.map(e=>new G(e.x,e.z)),i;try{i=so.triangulateShape(r,[])}catch{return}for(let[r,a,o]of i)e.tri({x:t[r].x,y:n,z:t[r].z},{x:t[a].x,y:n,z:t[a].z},{x:t[o].x,y:n,z:t[o].z},s_)}function Ty(e,t,n,r=!0){for(let r=0;r+1<t.length;r++)e.band(t[r].x,t[r].z,t[r+1].x,t[r+1].z,n);if(r)for(let r of t)e.disc(r.x,r.z,n/2,n>10?10:6)}function Ey(e,t,r){let i=[],a=(e,t)=>`${e},${t}`,o=new Map;e.forEach((e,t)=>e.forEach((e,n)=>{let r=a(Math.floor(e.x/4),Math.floor(e.z/4)),i=o.get(r);i?i.push({li:t,i:n}):o.set(r,[{li:t,i:n}])}));let s=t=>{let r=[],i=Math.floor(t.x/4),s=Math.floor(t.z/4);for(let c=i-1;c<=i+1;c++)for(let i=s-1;i<=s+1;i++)for(let s of o.get(a(c,i))??[]){let i=e[s.li][s.i];n(i.x-t.x,i.z-t.z)<1.5&&r.push(s)}return r},c=new Set,l=(r,a,o,u,d)=>{let f=e[r],p=f[a],m=f[a+1],h=[{x:p.x+(m.x-p.x)*o,z:p.z+(m.z-p.z)*o}],g=d;for(let i=u?a+1:a;d>0&&i>=0&&i<f.length;i+=u?1:-1){let a=h[h.length-1],o=n(f[i].x-a.x,f[i].z-a.z);if(o>=d){h.push({x:a.x+(f[i].x-a.x)*d/o,z:a.z+(f[i].z-a.z)*d/o}),d=0;break}o>.001&&h.push(f[i]),d-=o;for(let a of s(f[i])){if(a.li===r||c.has(a.li))continue;let i=e[a.li];c.add(a.li);for(let e of[!0,!1]){let r=i[a.i+(e?1:-1)];if(!r)continue;let o=i[a.i];(r.x-o.x)*-t.ux+(r.z-o.z)*-t.uz<-.3*n(r.x-o.x,r.z-o.z)||(e?l(a.li,a.i,0,!0,d):l(a.li,a.i-1,1,!1,d))}}}h.length<2||i.push({len:g-d,point(e,t){for(let r=0;r+1<h.length;r++){let i=h[r],a=h[r+1],o=n(a.x-i.x,a.z-i.z)||1;if(e<=o||r+2===h.length){let n=Math.min(1,e/o),r=(a.x-i.x)/o,s=(a.z-i.z)/o;return{x:i.x+(a.x-i.x)*n-s*t,z:i.z+(a.z-i.z)*n+r*t}}e-=o}return h[0]}})},u=-t.uz,d=t.ux;return e.forEach((e,n)=>{for(let i=0;i+1<e.length;i++){let a=e[i],o=e[i+1],s=o.x-a.x,f=o.z-a.z,p=s*d-f*u;if(Math.abs(p)<1e-9)continue;let m=((t.x-a.x)*d-(t.z-a.z)*u)/p,h=((t.x-a.x)*f-(t.z-a.z)*s)/p;m<0||m>1||Math.abs(h)>t.w/2+1||(c.add(n),l(n,i,m,s*-t.ux+f*-t.uz>0,r))}}),i}function Dy(e,t,r,i,a,o){let s=n(r.x-t.x,r.z-t.z);if(s<.001)return e;let c=(r.x-t.x)/s,l=(r.z-t.z)/s;for(let n=0;n<s;n+=a+o){let r=Math.min(s,n+a);e.band(t.x+c*n,t.z+l*n,t.x+c*r,t.z+l*r,i)}return e}var Oy=e=>e.replace(/^0+(?=\d)/,``).toUpperCase();function ky(e,t){let n=Oy(t.id);for(let t of e?.runways??[])if(t.ref.split(`/`).map(Oy).includes(n)&&t.w>0)return t.w*h;return 45}function Ay(e,t,n,r,i,a){let o=x(t);for(let t of Iv({len:o.len,width:n,style:r,behind:i,displaced:a})){e.color(t.color===`yellow`?by.yellow:by.white);let n=o.at(t.a[0],t.a[1]),r=o.at(t.c[0],t.c[1]);e.band(n.x,n.z,r.x,r.z,t.w)}}function jy(e){let t=document.createElement(`canvas`);t.width=Math.max(1,e.length)*128,t.height=192;let n=t.getContext(`2d`);n.clearRect(0,0,t.width,t.height),n.fillStyle=`#ffffff`,n.textAlign=`center`,n.textBaseline=`middle`;let r=new Map;e.forEach((t,i)=>{let a=t.replace(/[LRC]$/,``),o=t.slice(a.length);n.font=`bold ${o?92:120}px ui-monospace, Menlo, monospace`,n.fillText(a.padStart(2,`0`),i*128+64,o?126.72:96,122),o&&(n.font=`bold 72px ui-monospace, Menlo, monospace`,n.fillText(o,i*128+64,42.24,122)),r.set(t,{u0:i/e.length,u1:(i+1)/e.length})});let i=new va(t);return i.colorSpace=mt,i.anisotropy=8,{tex:i,cell:r}}function My(e,t){if(!e.length)return null;let{tex:n,cell:r}=jy(e.map(e=>e.id)),i=[],a=[],o=[];for(let n of e){let e=x(n),s=t.get(n.id)??45,c=Math.min(36,s*.75),l=128/192*c,u=r.get(n.id),d=e.at(48,-l/2),f=e.at(48,l/2),p=e.at(48+c,l/2),m=e.at(48+c,-l/2),h=[[d,u.u0,0],[f,u.u1,0],[p,u.u1,1],[d,u.u0,0],[p,u.u1,1],[m,u.u0,1]];for(let[e,t,n]of h)i.push(e.x,0,e.z),a.push(t,n),o.push(0,1,0)}let s=new Wr;s.setAttribute(`position`,new Y(new Float32Array(i),3)),s.setAttribute(`uv`,new Y(new Float32Array(a),2)),s.setAttribute(`normal`,new Y(new Float32Array(o),3));let c=l_(new Oo({map:n,transparent:!0,depthWrite:!1,side:2,color:0xe4e8eb})),l=new Pi(s,c);return l.renderOrder=-8,{mesh:l,dispose(){s.dispose(),c.dispose(),n.dispose()}}}function Ny(e){let t=[...new Set(e.map(e=>e.ref).filter(Boolean))];if(!t.length)return null;let n=Math.ceil(t.length/16),r=document.createElement(`canvas`);r.width=2048,r.height=n*80;let i=r.getContext(`2d`);i.textAlign=`center`,i.textBaseline=`middle`;let a=new Map;t.forEach((e,t)=>{let n=t%16*128,o=Math.floor(t/16)*80;i.fillStyle=`rgba(16,16,16,0.9)`,i.fillRect(n+4,o+6,120,68),i.fillStyle=`#e2bd3c`,i.font=`bold ${e.length>3?46:58}px ui-monospace, Menlo, monospace`,i.fillText(e,n+64,o+40+2,110),a.set(e,{u0:n/r.width,u1:(n+128)/r.width,v0:1-(o+80)/r.height,v1:1-o/r.height})});let o=[],s=[],c=[],l=6.4;for(let t of e){let e=a.get(t.ref);if(!e)continue;let n=Math.sin(t.hdg*Math.PI/180),r=-Math.cos(t.hdg*Math.PI/180),i=-r,u=n,d=(e,a)=>[t.x+n*e+i*a,t.z+r*e+u*a],f=[[d(11,-3.2),e.u0,e.v0],[d(11,l/2),e.u1,e.v0],[d(15,l/2),e.u1,e.v1],[d(15,-3.2),e.u0,e.v1]];for(let e of[0,1,2,0,2,3])o.push(f[e][0][0],0,f[e][0][1]),s.push(f[e][1],f[e][2]),c.push(0,1,0)}let u=new Wr;u.setAttribute(`position`,new Y(new Float32Array(o),3)),u.setAttribute(`uv`,new Y(new Float32Array(s),2)),u.setAttribute(`normal`,new Y(new Float32Array(c),3));let d=new va(r);d.colorSpace=mt,d.anisotropy=8;let f=l_(new Oo({map:d,transparent:!0,depthWrite:!1,side:2}));f.onBeforeCompile=e=>L_(e),f.customProgramCacheKey=()=>`stand-numbers-lit`;let p=new Pi(u,f);return p.renderOrder=-8,{mesh:p,dispose(){u.dispose(),f.dispose(),d.dispose()}}}function Py(e,t,n){let r=n*n,i=null;for(let n=0;n<e.length;n+=5){let a=e[n],o=e[n+1],s=e[n+2],c=e[n+3],l=s-a,u=c-o,d=l*l+u*u;if(d<1e-6)continue;let f=((t.x-a)*l+(t.z-o)*u)/d;f=f<0?0:f>1?1:f;let p=a+l*f-t.x,m=o+u*f-t.z,h=p*p+m*m;if(h<r){r=h;let t=Math.sqrt(d);i={ux:l/t,uz:u/t,w:e[n+4]}}}return i}function Fy(){let e=document.createElement(`canvas`);e.width=128,e.height=512;let t=e.getContext(`2d`),n=4242,r=()=>(n=n*0x41c64e6d+12345&0x7fffffff,n/0x7fffffff),i=e=>64+e/26*128;for(let e of[-5,5]){let n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,`rgba(0,0,0,0.05)`),n.addColorStop(.12,`rgba(0,0,0,0.42)`),n.addColorStop(.45,`rgba(0,0,0,0.22)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.filter=`blur(6px)`,t.fillRect(i(e)-3.2/26*128,0,6.4/26*128,512)}t.filter=`none`;for(let e=0;e<1400;e++){let e=[-6,-5.5,-3.9,3.9,5.5,6,0],n=Math.floor(r()*e.length),a=i(e[n]+(r()-.5)*2.4),o=r()**1.6*512*.9,s=20+r()*140;t.strokeStyle=`rgba(0,0,0,${((n===6?.07:.15)*(1-o/512)+r()*.05).toFixed(3)})`,t.lineWidth=1+r()*2.5,t.beginPath(),t.moveTo(a,o),t.lineTo(a+(r()-.5)*3,o+s),t.stroke()}let a=new va(e);return a.anisotropy=8,a.flipY=!1,a}function Iy(e,t){let n=[],r=[];for(let i of e){let e=x(i);if(e.len<1200)continue;let a=Math.min(13,(t.get(i.id)??45)*.32),o=[e.at(120,-a),e.at(120,a),e.at(1150,a),e.at(1150,-a)],s=[[0,0],[1,0],[1,1],[0,1]];for(let e of[0,1,2,0,2,3])n.push(o[e].x,0,o[e].z),r.push(s[e][0],s[e][1])}let i=new Wr;i.setAttribute(`position`,new Y(new Float32Array(n),3)),i.setAttribute(`uv`,new Y(new Float32Array(r),2));let a=Fy(),o=l_(new Si({map:a,transparent:!0,depthWrite:!1,side:2,color:789516})),s=new Pi(i,o);return s.renderOrder=-8.9,{mesh:s,dispose(){i.dispose(),o.dispose(),a.dispose()}}}function Ly(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`),n=t.createImageData(256,256),r=1234567,i=()=>(r=r*0x41c64e6d+12345&0x7fffffff,r/0x7fffffff);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let r=.9+i()*.12,a=(e*256+t)*4;n.data[a]=Math.min(255,255*r),n.data[a+1]=Math.min(255,255*r),n.data[a+2]=Math.min(255,255*r),n.data[a+3]=255}t.putImageData(n,0,0);let a=new va(e);return a.wrapS=a.wrapT=F,a.repeat.set(220,220),a.anisotropy=8,a.colorSpace=mt,a}function Ry(e,t,r){let i=e[t],a=e[(t+1)%e.length],o=a.x-i.x,s=a.z-i.z,c=n(o,s);return c<1e-6?{nx:0,nz:0,len:0}:r?{nx:s/c,nz:-o/c,len:c}:{nx:-s/c,nz:o/c,len:c}}function zy(e,t){let r=Cy(e)>0,i=e.length,a=e.map((t,n)=>Ry(e,n,r));return e.map((e,r)=>{let o=a[(r-1+i)%i],s=a[r],c=o.nx+s.nx,l=o.nz+s.nz,u=n(c,l);if(u<1e-6)return{x:e.x+s.nx*t,z:e.z+s.nz*t};c/=u,l/=u;let d=Math.min(2.5,1/Math.max(.4,c*s.nx+l*s.nz));return{x:e.x+c*t*d,z:e.z+l*t*d}})}function By(e,t,n,r,i){let a=[];for(let e of t)a.push(e.x,-e.z);let o=b1(a);if(o.fill<.86||Math.min(o.w,o.d)<40)return;let s=o.w>=o.d,c=s?o.w:o.d,l=s?o.d:o.w,u=o.angle+(s?0:Math.PI/2),d=Math.cos(u),f=-Math.sin(u),p=-f,m=d,h=o.x,g=-o.y,_=Math.min(9,l*.1),v=n+(r.parapet||.4),y=(e,t,n)=>({x:h+p*e+d*t,y:n,z:g+m*e+f*t}),b=e=>v+_*(1-(2*e/l)**2),x=c/2-.5,S=Gy(i*5+2)<.5?0xb9c0c5:0xa8b1b8,C={x:h,y:v-20,z:g};for(let t=0;t<10;t++){let n=-l/2+l*t/10,r=-l/2+l*(t+1)/10,i=t===3||t===6;e.tag(+!!i).color(i?5927812:S,i?1:.94+.06*Math.cos(t/10*Math.PI)),e.quad(y(n,-x,b(n)),y(r,-x,b(r)),y(r,x,b(r)),y(n,x,b(n)),C,!0),e.tag(1).color(6189440);for(let t of[-x,x])e.tri(y(n,t,v),y(r,t,v),y(r,t,b(r)),{x:d*Math.sign(t),y:0,z:f*Math.sign(t)}).tri(y(n,t,v),y(r,t,b(r)),y(n,t,b(n)),{x:d*Math.sign(t),y:0,z:f*Math.sign(t)})}e.tag(0),Uy(e,h,g,2.4,c*.8,Math.atan2(f,d)+Math.PI/2,v+_-.2,v+_+1.1,9410719)}function Vy(e,t,r,i,a){if(t.length<3)return;let o=Cy(t)>0,s=i.overhang?zy(t,i.overhang):null;for(let n=0;n<t.length;n++){let a=t[n],c=t[(n+1)%t.length],{nx:l,nz:u,len:d}=Ry(t,n,o);if(d<.2)continue;let f={x:l,y:0,z:u},p=.86+.14*(l*.5-u*.5);for(let[t,n,o,s,l]of i.bands)e.tag(d<4&&o===1?0:o).color(s,p*l),e.quad({x:a.x,y:r*t,z:a.z},{x:c.x,y:r*t,z:c.z},{x:c.x,y:r*n,z:c.z},{x:a.x,y:r*n,z:a.z},f);if(i.overhang&&i.parapet>0){let o=s,d=o[n],m=o[(n+1)%t.length],h=r-.4,g=r+i.parapet;e.tag(0).color(i.parapetColor,.62),e.quad({x:a.x,y:h,z:a.z},{x:d.x,y:h,z:d.z},{x:m.x,y:h,z:m.z},{x:c.x,y:h,z:c.z},{x:0,y:-1,z:0}),e.color(i.parapetColor,p*1.02),e.quad({x:d.x,y:h,z:d.z},{x:m.x,y:h,z:m.z},{x:m.x,y:g,z:m.z},{x:d.x,y:g,z:d.z},f),e.color(i.parapetColor,1.05),e.quad({x:a.x,y:g,z:a.z},{x:c.x,y:g,z:c.z},{x:m.x,y:g,z:m.z},{x:d.x,y:g,z:d.z},s_);let _=-l*.6,v=-u*.6;e.color(i.parapetColor,.8),e.quad({x:a.x+_,y:r,z:a.z+v},{x:c.x+_,y:r,z:c.z+v},{x:c.x+_,y:g,z:c.z+v},{x:a.x+_,y:g,z:a.z+v},{x:-l,y:0,z:-u}),e.color(i.parapetColor,1.05),e.quad({x:a.x,y:g,z:a.z},{x:c.x,y:g,z:c.z},{x:c.x+_,y:g,z:c.z+v},{x:a.x+_,y:g,z:a.z+v},s_)}else if(i.parapet>0){e.tag(0).color(i.parapetColor,p);let t=r+i.parapet;e.quad({x:a.x,y:r,z:a.z},{x:c.x,y:r,z:c.z},{x:c.x,y:t,z:c.z},{x:a.x,y:t,z:a.z},f);let n=-l*.6,o=-u*.6;e.color(i.parapetColor,.8),e.quad({x:a.x+n,y:r,z:a.z+o},{x:c.x+n,y:r,z:c.z+o},{x:c.x+n,y:t,z:c.z+o},{x:a.x+n,y:t,z:a.z+o},{x:-l,y:0,z:-u}),e.color(i.parapetColor,1.05),e.quad({x:a.x,y:t,z:a.z},{x:c.x,y:t,z:c.z},{x:c.x+n,y:t,z:c.z+o},{x:a.x+n,y:t,z:a.z+o},s_)}}if(e.tag(0).color(i.roof),wy(e,t,r),i.vault&&By(e,t,r,i,a),i.plant){let i=t.reduce((e,n)=>({x:e.x+n.x/t.length,z:e.z+n.z/t.length}),{x:0,z:0}),o=Math.min(16,4+Math.floor(Math.abs(Cy(t))/4e3)),s=0,c=0;for(let e=0;e<t.length;e++){let r=t[e],i=t[(e+1)%t.length],a=n(i.x-r.x,i.z-r.z);a>c&&(c=a,s=Math.atan2(i.z-r.z,i.x-r.x))}let l=[0xa9aeb2,9344410,0xc4c6c3,8225929,0xb7b3a8];for(let n=0;n<o;n++){let o=t[Math.floor(Gy(a*13+n)*t.length)],c=.25+Gy(a*7+n)*.5,u=i.x+(o.x-i.x)*c,d=i.z+(o.z-i.z)*c;if(!Hy(t,u,d))continue;let f=6+Gy(a+n*3)*10,p=4+Gy(a+n*5)*8,m=s+(Gy(a+n)>.5?Math.PI/2:0);Uy(e,u,d,f,p,m,r,r+2.5+Gy(a*3+n)*2,l[Math.floor(Gy(a*11+n)*l.length)]);let h=2+Math.floor(Gy(a*5+n)*3),g=Math.cos(m),_=Math.sin(m);for(let n=0;n<h;n++){let i=-f/2+1.2+n*2.6,a=p/2+2,o=u+i*g-a*_,s=d+i*_+a*g;Hy(t,o,s)&&Uy(e,o,s,2,2,m,r,r+1.3,6054502)}}}}function Hy(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o.z>n!=s.z>n&&t<(s.x-o.x)*(n-o.z)/(s.z-o.z)+o.x&&(r=!r)}return r}function Uy(e,t,n,r,i,a,o,s,c,l=1){let u=Math.cos(a),d=Math.sin(a),f=(e,r)=>({x:t+e*u-r*d,z:n+e*d+r*u}),p=[f(-r/2,-i/2),f(r/2,-i/2),f(r/2,i/2),f(-r/2,i/2)],m={x:t,y:(o+s)/2,z:n};for(let t=0;t<4;t++){let n=p[t],r=p[(t+1)%4];e.color(c,l*(t%2?.9:1)),e.quad({x:n.x,y:o,z:n.z},{x:r.x,y:o,z:r.z},{x:r.x,y:s,z:r.z},{x:n.x,y:s,z:n.z},m,!0)}e.color(c,l*1.08),e.quad({x:p[0].x,y:s,z:p[0].z},{x:p[1].x,y:s,z:p[1].z},{x:p[2].x,y:s,z:p[2].z},{x:p[3].x,y:s,z:p[3].z},s_)}function Wy(e,t,r,i,a,o,s,c){let l=n(r.x-t.x,r.z-t.z)||1,u=-(r.z-t.z)/l*(i/2),d=(r.x-t.x)/l*(i/2),f=(e,t,n)=>({x:e.x+u*t,y:n,z:e.z+d*t}),p={x:(t.x+r.x)/2,y:(a+o)/2+s/2,z:(t.z+r.z)/2};for(let n of[-1,1])e.tag(5+(a+o)/2/100).color(c,.95),e.quad(f(t,n,a),f(r,n,o),f(r,n,o+s),f(t,n,a+s),p,!0);e.tag(0).color(c,1.05),e.quad(f(t,-1,a+s),f(r,-1,o+s),f(r,1,o+s),f(t,1,a+s),p,!0),e.color(c,.6),e.quad(f(t,-1,a),f(r,-1,o),f(r,1,o),f(t,1,a),p,!0)}function Gy(e){let t=e*0x9e3779b1;return t^=t>>>15,(t>>>0)/4294967296}function Ky(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);for(let e=0;e<=12;e++){let t=e/12,r=(1-Math.min(1,t*t*1))**2.4*(1-.25*t*t);n.addColorStop(t,`rgba(255,255,255,${r.toFixed(3)})`)}t.fillStyle=n,t.fillRect(0,0,64,64);let r=new va(e);return r.colorSpace=mt,r}function qy(e){let t=new o_,n=e.eye-9;t.tag(2),Uy(t,0,7,30,18,0,0,9,0xc3c6c4),t.tag(0),Uy(t,4,9,8,5,0,9,11.2,0x9ea4a8),t.addGeometry(new wa(3.3,5,n,16),0xc6c9c8,{x:0,y:n/2,z:0});for(let e=14;e<n-6;e+=14){let r=5-1.7*e/n+.15;t.addGeometry(new wa(r,r,.7,16),0x9aa0a3,{x:0,y:e,z:0})}t.tag(1),Uy(t,0,3.9-.2,1.4,.6,0,10,n-2,5333099),t.tag(2),t.addGeometry(new wa(6.6,6.2,3.4,10),0xb9bec1,{x:0,y:n+1.7,z:0}),t.addGeometry(new wa(8.2,7.4,3.6,10),0xc0c5c8,{x:0,y:n+5.2,z:0}),t.tag(1),t.addGeometry(new wa(10.4,8.6,5.2,12),2242629,{x:0,y:e.eye+.3,z:0}),t.tag(0),t.addGeometry(new wa(8.6,8.4,.8,12),9278360,{x:0,y:e.eye-2.7,z:0}),t.addGeometry(new wa(11.2,10.6,1.2,12),0xb4b9bd,{x:0,y:e.eye+3.5,z:0}),t.addGeometry(new wa(4.5,5.5,1.6,10),0x9ea4a8,{x:0,y:e.eye+4.9,z:0});let r=Math.max(2,e.height-e.eye-5.7);t.addGeometry(new wa(.25,.45,r,6),0xd0d4d8,{x:0,y:e.eye+5.7+r/2,z:0}),t.addGeometry(new ho(1.6,10,6),0xe9ecee,{x:3.2,y:e.eye+7,z:1.5});let i=f1({faces:`attr`,fade:`none`}),a=new Pi(t.build(),i);return a.position.set(s(e.x),0,f(e.y)),a}function Jy(e){let t=new Hn,n=1/Math.tan(24*Math.PI/180),r=n-.75,i=e.eye-1,a=new o_,o=new o_,c=(e,t,n,r)=>{r.updateMatrix(),t.applyMatrix4(r.matrix),e.addGeometry(t,n),t.dispose()},l=new Vn;l.rotation.x=-Math.PI/2,l.position.y=i,c(a,new mo(r,n,32,1),2830647,l),l.rotation.set(0,0,0),l.position.y=i-.33,c(a,new wa(r,r,.66,32,1,!0),1777701,l),l.rotation.x=-Math.PI/2,l.position.y=e.eye-1.65,c(a,new Ca(n+.6,32),2369581,l);for(let e=0;e<14;e++){let t=e/14*Math.PI*2+.11,n=r+.32;for(let[e,r,s,u,d]of[[.56,.32,a,1119255,.055],[.5,.26,o,1521730,.06]])l.position.set(Math.sin(t)*n,i+d,-Math.cos(t)*n),l.rotation.set(0,-t,0,`YXZ`),l.rotateX(-1.2),c(s,new po(e,r),u,l)}let u=a.build(),d=o.build(),p=new Oo({vertexColors:!0,side:2}),m=new Si({vertexColors:!0});return t.add(new Pi(u,p),new Pi(d,m)),t.position.set(s(e.x),0,f(e.y)),t.visible=!1,{group:t,dispose(){for(let e of[u,d])e.dispose();for(let e of[p,m])e.dispose()}}}function Yy(e,t){let r=[];for(let i of t){let t=Math.sin(i.hdg*Math.PI/180),a=-Math.cos(i.hdg*Math.PI/180),o={x:i.x+t*7,z:i.z+a*7},s=a,c=-t,l=o.x+s*16,u=o.z+c*16,d=1/0,f=null;for(let r of e){let e=Cy(r)>0;for(let s=0;s<r.length;s++){let c=r[s],p=r[(s+1)%r.length],m=p.x-c.x,h=p.z-c.z,g=m*m+h*h;if(g<4)continue;let _=Ry(r,s,e),v=Math.max(0,Math.min(1,((o.x-c.x)*m+(o.z-c.z)*h)/g));if(n(o.x-(c.x+m*v),o.z-(c.z+h*v))>45)continue;let y=Math.min(.45,3/Math.sqrt(g)),b=Math.max(y,Math.min(1-y,((l-c.x)*m+(u-c.z)*h)/g)),x=c.x+m*b,S=c.z+h*b;if((x-i.x)*t+(S-i.z)*a<=4||_.nx*(i.x-x)+_.nz*(i.z-S)<=0)continue;let C=n(l-x,u-S);C<d&&(d=C,f={q:{x,z:S},nx:_.nx,nz:_.nz})}}if(!f)continue;let p={x:f.q.x+f.nx*2.5,z:f.q.z+f.nz*2.5},m={x:i.x-+t+s*4.2,z:i.z-+a+c*4.2},h=n(m.x-p.x,m.z-p.z);h<5||(h>55&&(m={x:p.x+(m.x-p.x)/h*55,z:p.z+(m.z-p.z)/h*55},h=55),r.push({stand:i,rot:p,door:m,len:h,ux:(m.x-p.x)/h,uz:(m.z-p.z)/h,wallAngle:Math.atan2(f.nz,f.nx)}))}return r}function Xy(e,t,r=48,i=90){let a=[],o=(e,n)=>t.some(t=>Hy(t,e,n)),s=(t,n)=>e.some(e=>Hy(e,t,n));return e.forEach((e,t)=>{let c=Cy(e)>0;for(let l=0;l<e.length&&a.length<i;l++){let u=e[l],d=e[(l+1)%e.length],f=Ry(e,l,c);if(f.len<r+20)continue;let p=(d.x-u.x)/f.len,m=(d.z-u.z)/f.len;for(let e=25;e<=f.len-25&&a.length<i;e+=r){let i=u.x+p*e+f.nx*15,c=u.z+m*e+f.nz*15,d=i+f.nx*40,h=c+f.nz*40;if(!o(i,c)||!o(d,h)||s(i,c)||s(d,h)||s(i+f.nx*20,c+f.nz*20)||a.some(e=>n(e.x-i,e.z-c)<r*.8))continue;let g=Math.atan2(-f.nx,f.nz)*180/Math.PI;g<0&&(g+=360),a.push({x:i,z:c,hdg:g,seed:t*1e3+l*37+Math.round(e)})}}}),a}var Zy={us:{walls:[0xd6d3cb,0xc6bfaf,0xb5b7b3,0x98a2a7,0xcbb898,0xe0ddd5],cladding:[0xd9dad6,0xb9c0c6,0xcfc6b4,0x9ea6ad,0xe4e3de],doors:[0xd8dcdc,0xb9c3c9,9346988,0xe3e1d9],roofs:[0x9a9c9a,9080204,8225413,0xa5a49f,7304311]},uk:{walls:[0xc7c6bf,9070166,9990750,0xb2b6b5,7240064,0xd6d4cc,8227462],cladding:[0xc9ced0,0xdadad3,0x9aa3aa,0xb4bcc3,8358802],doors:[0xc9cfd2,7307148,0xdad9d2,0x9aa8b2],roofs:[8817807,7765119,9803926,6844531,0x9e9f9c]},in:{walls:[0xe0d9c8,0xd3c4a4,0xb98a6f,0xcac9c1,0xa8b2b6,0xe8e2d4,0xc7b08c],cladding:[0xe2e0d8,0xcfc8b6,0xb9c1c6,0xd8cfc0,0xa9b3b9],doors:[0xd9dbd6,9413294,0xe3dfd2,0xb5bec2],roofs:[0x9d9b95,9407878,8751242,0xa6a39b,8028033]},other:{walls:[0xc9c8c1,0xb4b6b3,0xa59f94,0x9aa2a6,0xd5d2c9],cladding:[0xb4bcc3,0xdadad3,0xc2b8a5,9410462,0xc9ced0],doors:[0xd0d4d4,0x9aa8b2,0xdcdad2],roofs:[0x9a9d9f,8686480,9604742,8028808,0xa4a49f]}};function Qy(e){return Zy[i({icao:e}).palette]}function $y(e,t){if(e.length<4||Math.abs(Cy(e))<2500)return-1;let n=[];for(let t of e)n.push(t.x,-t.z);if(b1(n).fill<.85)return-1;let r=Cy(e)>0,i=-1,a=30;for(let n=0;n<e.length;n++){let o=Ry(e,n,r);if(o.len<=a)continue;let s=e[n],c=e[(n+1)%e.length],l=(s.x+c.x)/2+o.nx*20,u=(s.z+c.z)/2+o.nz*20;t.some(e=>Hy(e,l,u))&&(i=n,a=o.len)}return i}function e2(e,t=.42){let n=[],r=[],i=(e,t,i)=>{n.push(e,0,t),r.push(0,0,0,i)};for(let{pts:n,h:r}of e){if(n.length<3)continue;let e=Cy(n)>0,a=Math.min(11,Math.max(3,r*.45)),o=t*Math.min(1,.55+r/40),s=n.map((t,r)=>Ry(n,r,e));for(let e=0;e<n.length;e++){let t=n[e],r=n[(e+1)%n.length],{nx:c,nz:l,len:u}=s[e];if(u<.5)continue;i(t.x,t.z,o),i(r.x,r.z,o),i(r.x+c*a,r.z+l*a,0),i(t.x,t.z,o),i(r.x+c*a,r.z+l*a,0),i(t.x+c*a,t.z+l*a,0);let d=s[(e+1)%n.length];d.len>=.5&&c*d.nz-l*d.nx!==0&&(i(r.x,r.z,o),i(r.x+c*a,r.z+l*a,0),i(r.x+d.nx*a,r.z+d.nz*a,0))}}return{pos:n,col:r}}function t2(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a of e)t=Math.min(t,a.x),n=Math.min(n,a.z),r=Math.max(r,a.x),i=Math.max(i,a.z);return{pts:e,x0:t,z0:n,x1:r,z1:i}}function n2(e,t,n,r=0){return e.some(e=>t>=e.x0-r&&t<=e.x1+r&&n>=e.z0-r&&n<=e.z1+r&&(Hy(e.pts,t,n)||r>0&&r2(e.pts,t,n)<r))}function r2(e,t,r){let i=1/0;for(let a=0;a<e.length;a++){let o=e[a],s=e[(a+1)%e.length],c=s.x-o.x,l=s.z-o.z,u=c*c+l*l||1,d=Math.max(0,Math.min(1,((t-o.x)*c+(r-o.z)*l)/u));i=Math.min(i,n(o.x+c*d-t,o.z+l*d-r))}return i}function i2(e,t,r,i,a=[],o){let s=[],c=(e,t)=>a.some(({a:r,b:i})=>{let a=i.x-r.x,o=i.z-r.z,s=a*a+o*o||1,c=Math.max(0,Math.min(1,((e-r.x)*a+(t-r.z)*o)/s));return n(r.x+a*c-e,r.z+o*c-t)<9}),l=(r,a)=>s.some(e=>n(e.x-r,e.z-a)<70)||n2(t,r,a,3)||c(r,a)||!e.some(e=>Hy(e,r,a)||r2(e,r,a)<12)?!1:!i||Zv(i,r,a,1);r.forEach((e,t)=>{let n=Math.sin(e.hdg*Math.PI/180),r=-Math.cos(e.hdg*Math.PI/180),i=(o?.[t]??60)/2;for(let[t,a]of[[16,-i],[16,i],[18,0]]){let i=e.x+n*t-r*a,o=e.z+r*t+n*a;l(i,o)&&s.push({x:i,z:o})}});for(let t of e){if(Math.abs(Cy(t))<12e3)continue;let e=0,r=0;for(let n of t)e+=n.x/t.length,r+=n.z/t.length;let i=60;for(let a=0;a<t.length;a++){let o=t[a],c=t[(a+1)%t.length],u=n(c.x-o.x,c.z-o.z);for(;i<u;i+=170){let t=i/u,a=o.x+(c.x-o.x)*t,d=o.z+(c.z-o.z)*t,f=n(e-a,r-d)||1;a+=(e-a)/f*6,d+=(r-d)/f*6,l(a,d)&&s.push({x:a,z:d})}i-=u}}return s.slice(0,220)}function a2(e,t,r,i){let a=null;if(!r){let e=i;a=(t,r)=>{for(let i=0;i<e.length;i+=5){let a=e[i],o=e[i+1],s=e[i+2]-a,c=e[i+3]-o,l=s*s+c*c||1,u=Math.max(0,Math.min(1,((t-a)*s+(r-o)*c)/l));if(n(a+s*u-t,o+c*u-r)<e[i+4]/2+8)return!0}return!1}}return(n,i)=>e.some(e=>Hy(e,n,i))&&!n2(t,n,i)&&(r?Zv(r,n,i):!a(n,i))}function o2(e,a,o,c,u){let d=new Hn,p=[],m=[],g=null,_=[],v=t=>{let r=null;for(let i of e.runways){let a=xy(i.threshold.x,i.threshold.y),o=xy(i.end.x,i.end.y),s=o.x-a.x,c=o.z-a.z,l=s*s+c*c||1,u=Math.max(0,Math.min(1,((t.x-a.x)*s+(t.z-a.z)*c)/l)),d=a.x+s*u,f=a.z+c*u,p=n(t.x-d,t.z-f);if(r&&p>=r.d)continue;let m=s*(t.z-a.z)-c*(t.x-a.x),h=e.runways.find(e=>e.id===i.opposite)?.id??``;r={d:p,name:h?m>0?`${i.id}-${h}`:`${h}-${i.id}`:i.id,ils:i.ils||!!e.runways.find(e=>e.id===i.opposite)?.ils,x:d,z:f}}return r},S=Ly(),C=new Oo({color:u?.grass??by.grass,map:S,depthTest:!1,depthWrite:!1});j_(C,`grass`);let w=new po(6e4,6e4);w.rotateX(-Math.PI/2);let T=new Pi(w,C);T.renderOrder=-10,T.receiveShadow=!0,T.frustumCulled=!1,d.add(T),p.push(S,C,w);let E=new o_().color(by.apron);for(let e of a?.aprons??[])wy(E,Sy(e));for(let e of a?.pads??[])wy(E,Sy(e));let D=o?l(o):[];for(let e of D)wy(E,e);let O=new Oo({vertexColors:!0,depthTest:!1,depthWrite:!1,side:2});j_(O,`paved`,{slabs:!0});let k=E.build(),A=new Pi(k,O);A.renderOrder=-9.5,A.receiveShadow=!0,d.add(A),p.push(O,k);let j=new o_,M=[];{let e=(a?.aprons??[]).map(Sy).filter(e=>e.length>=3),t=(t,n)=>e.some(e=>Hy(e,t,n));j.color(by.taxiShoulder);for(let e of a?.taxiways??[]){let n=Math.max(10,e.w*h);if(n<20)continue;let r=Sy(e.line);for(let e=0;e+1<r.length;e++){let i=r[e],a=r[e+1];t((i.x+a.x)/2,(i.z+a.z)/2)||(j.band(i.x,i.z,a.x,a.z,n+14),t(a.x,a.z)||j.disc(a.x,a.z,n/2+7,10))}}}j.color(by.taxiway);for(let e of a?.taxiways??[]){let t=Sy(e.line),n=Math.max(10,e.w*h);Ty(j,t,n);for(let e=0;e+1<t.length;e++)M.push(t[e].x,t[e].z,t[e+1].x,t[e+1].z,n)}let N=new Float64Array(M),P=new Map;for(let t of e.runways)P.set(t.id,ky(a,t));j.color(by.shoulder);let F=new Set;if(a?.runways.length){for(let e of a.runways)e.line&&Ty(j,Sy(e.line),e.w*h+15,!1);j.color(by.runway);for(let e of a.runways)e.poly?wy(j,Sy(e.poly)):e.line&&Ty(j,Sy(e.line),e.w*h,!1)}else{j.color(by.runway);for(let t of e.runways){let e=[t.id,t.opposite].sort().join(`/`);if(F.has(e))continue;F.add(e);let n=x(t),r=n.at(-60,0),i=n.at(n.len+60,0);j.band(r.x,r.z,i.x,i.z,P.get(t.id)??45)}}let I=Nv(e.icao),ee=I===`faa`,L=new z_().marks(!0);{let n=t[e.icao]??{};for(let t of e.runways){let e=P.get(t.id)??45;Ay(L,t,e,I,Rv(a?.runways??[],t,e),n[Oy(t.id).padStart(2,`0`)]?.before??n[t.id]?.before??0)}}let te=new z_,R=new z_;te.color(by.yellow);for(let e of a?.taxiways??[])Ty(te,Sy(e.line),.15,!1);{let e=(a?.taxiways??[]).map(e=>({pts:Sy(e.line),w:Math.max(10,e.w*h),ref:e.ref})),t=(a?.aprons??[]).map(Sy).filter(e=>e.length>=3).map(e=>({r:e,x0:Math.min(...e.map(e=>e.x)),x1:Math.max(...e.map(e=>e.x)),z0:Math.min(...e.map(e=>e.z)),z1:Math.max(...e.map(e=>e.z))})),r=(a?.runways??[]).filter(e=>e.line).map(e=>({pts:Sy(e.line),w:e.w*h})),i=new Map,o=new Map,s=(e,t)=>e?o.get(e)??(o.set(e,t),t):t,c=[...e.map((e,t)=>({...e,band:s(e.ref,t)})),...r.map(e=>({...e,band:-1}))];for(let e of c)for(let t=0;t+1<e.pts.length;t++){let n=e.pts[t],r=e.pts[t+1],a=e.w/2+1;for(let t=Math.floor((Math.min(n.x,r.x)-a)/60);t<=Math.floor((Math.max(n.x,r.x)+a)/60);t++)for(let o=Math.floor((Math.min(n.z,r.z)-a)/60);o<=Math.floor((Math.max(n.z,r.z)+a)/60);o++){let a=`${t},${o}`,s=i.get(a);s||i.set(a,s=[]),s.push({a:n,c:r,w:e.w,band:e.band})}}let l=(e,t,r)=>{for(let a of i.get(`${Math.floor(e/60)},${Math.floor(t/60)}`)??[]){if(a.band===r)continue;let i=a.c.x-a.a.x,o=a.c.z-a.a.z,s=Math.max(0,Math.min(1,((e-a.a.x)*i+(t-a.a.z)*o)/(i*i+o*o||1)));if(n(e-a.a.x-i*s,t-a.a.z-o*s)<a.w/2+1)return!0}return!1};e.forEach((e,r)=>{if(!(e.w<20))for(let i=0;i+1<e.pts.length;i++){let a=e.pts[i],o=e.pts[i+1],c=n(o.x-a.x,o.z-a.z);if(c<1)continue;let u=(o.x-a.x)/c,d=(o.z-a.z)/c;for(let n of[-1,1])for(let i of[e.w/2-.5,e.w/2-.8]){let f=-d*i*n,p=u*i*n,m=-1;for(let n=0;n<=c;n+=4){let i=Math.min(c,n+4),o=a.x+u*(n+i)/2+f,h=a.z+d*(n+i)/2+p,g=n<c&&!l(o,h,s(e.ref,r))&&!t.some(e=>o>=e.x0&&o<=e.x1&&h>=e.z0&&h<=e.z1&&Hy(e.r,o,h));g&&m<0&&(m=n),!g&&m>=0&&(te.band(a.x+u*m+f,a.z+d*m+p,a.x+u*n+f,a.z+d*n+p,.15),m=-1)}m>=0&&te.band(a.x+u*m+f,a.z+d*m+p,o.x+f,o.z+p,.15)}}})}if(o){R.color(by.yellow).lit(!0);for(let e of o.edges){if(e.kind!==3&&e.kind!==1)continue;let t=xy(o.x[e.a],o.y[e.a]),n=xy(o.x[e.b],o.y[e.b]);R.band(t.x,t.z,n.x,n.z,.15)}R.marks(!0);for(let e of o.stands){let t=xy(o.x[e.node],o.y[e.node]),n=Math.sin(e.hdg*Math.PI/180),r=-Math.cos(e.hdg*Math.PI/180);R.band(t.x-r*3.5+n*2,t.z+n*3.5+r*2,t.x+r*3.5+n*2,t.z-n*3.5+r*2,.3)}}for(let e of a?.holds??[]){let t=null,r=null;if(e.at)t=xy(e.at[0],e.at[1]);else if(e.line&&e.line.length>=4){let i=xy(e.line[0],e.line[1]),a=xy(e.line[e.line.length-2],e.line[e.line.length-1]);t={x:(i.x+a.x)/2,z:(i.z+a.z)/2};let o=n(a.x-i.x,a.z-i.z)||1;r={ux:-(a.z-i.z)/o,uz:(a.x-i.x)/o,w:o}}if(!t||(r??=Py(N,t,60),!r))continue;let i=Math.min(60,Math.max(18,r.w)),a=-r.uz,o=r.ux,s=v(t),c=s&&s.d<=160?`A`:s&&s.d<=330&&s.ils?`B`:`I`,l=s&&Math.sign((s.x-t.x)*r.ux+(s.z-t.z)*r.uz)||1,u=e=>{let n=t.x+r.ux*e*l,s=t.z+r.uz*e*l;return[{x:n-a*i*.5,z:s-o*i*.5},{x:n+a*i*.5,z:s+o*i*.5}]};if(c===`A`){let e=ee?.3:.15,t=ee?.91:1;for(let n=0;n<4;n++){let[r,i]=u((n-1.5)*e*2);n<2?te.band(r.x,r.z,i.x,i.z,e):Dy(te.marks(!0),r,i,e,t,t).marks(!1)}}else if(c===`B`){if(ee){for(let e of[-.45,.45]){let[t,n]=u(e);te.band(t.x,t.z,n.x,n.z,.3)}for(let e=-i/2+1;e<=i/2-1;e+=3.05)for(let n of[0,.6])te.band(t.x+a*(e+n)-r.ux*.45,t.z+o*(e+n)-r.uz*.45,t.x+a*(e+n)+r.ux*.45,t.z+o*(e+n)+r.uz*.45,.3)}else{for(let e of[-.75,.75]){let[t,n]=u(e);te.band(t.x,t.z,n.x,n.z,.3)}for(let e=-i/2+1;e<=i/2-1;e+=3)te.band(t.x+a*e-r.ux*.75,t.z+o*e-r.uz*.75,t.x+a*e+r.ux*.75,t.z+o*e+r.uz*.75,.3)}}else{let[e,t]=u(0);Dy(te.marks(!0),e,t,ee?.3:.15,ee?.91:1,ee?.91:1).marks(!1)}c!==`I`&&m.push({x:t.x,z:t.z,ux:r.ux,uz:r.uz,w:i}),_.push({x:t.x,z:t.z,ux:r.ux*l,uz:r.uz*l,w:i,kind:c,runway:s?.name??``,ref:e.ref})}if(ee){let e=(a?.taxiways??[]).map(e=>Sy(e.line));te.marks(!0);for(let t of _)if(t.kind===`A`)for(let n of Ey(e,t,45.7))for(let e of[-1,1]){let t=e*.3;for(let e=0;e+.5<n.len;e+=3.66){let r=Math.min(n.len,e+2.74),i=n.point(e,t),a=n.point(r,t);te.band(i.x,i.z,a.x,a.z,.15)}}te.marks(!1)}{let e=B_();p.push(e);for(let[t,n]of[[L,-8.95],[te,-8.84],[R,-8.55]]){let r=t.build(),i=new Pi(r,e);i.renderOrder=n,i.frustumCulled=!1,i.receiveShadow=!0,d.add(i),p.push(r)}}let ne=new Oo({vertexColors:!0,depthTest:!1,depthWrite:!1,side:2});j_(ne,`paved`);let re=j.build(),ie=new Pi(re,ne);ie.renderOrder=-9,ie.receiveShadow=!0,d.add(ie),p.push(ne,re);let ae=Iy(e.runways,P);d.add(ae.mesh),p.push(ae);{let e=o?o.stands.map(e=>({...xy(o.x[e.node],o.y[e.node]),hdg:e.hdg,seed:e.node})):Xy((a?.terminals??[]).map(Sy).filter(e=>e.length>=3),(a?.aprons??[]).map(Sy).filter(e=>e.length>=3)),t=Ev({taxiways:(a?.taxiways??[]).map(e=>({pts:Sy(e.line),w:Math.max(10,e.w*h)})),runways:(a?.runways??[]).filter(e=>e.line).map(e=>({pts:Sy(e.line),w:e.w*h})),stands:e,leadIns:o?o.edges.filter(e=>e.kind===3).map(e=>[xy(o.x[e.a],o.y[e.a]),xy(o.x[e.b],o.y[e.b])]):[]});d.add(t),p.push(t.geometry,t.material)}{let e=O_([...(a?.taxiways??[]).map(e=>({pts:Sy(e.line),w:Math.max(10,e.w*h)})),...(a?.runways??[]).filter(e=>e.line).map(e=>({pts:Sy(e.line),w:e.w*h+15}))],[...(a?.aprons??[]).map(Sy),...(a?.pads??[]).map(Sy),...(a?.runways??[]).filter(e=>e.poly).map(e=>Sy(e.poly)),...D]);e&&(E_(e.tex,e.x0,e.z0,e.w,e.d),p.push({dispose:()=>D_(e.tex)}))}let oe=My(e.runways,P);if(oe&&(d.add(oe.mesh),p.push(oe)),o?.stands.length){let e=[];for(let t of o.stands){let r=t.node,i=-1,a=0;for(let e=0;e<40&&!o.adj[r].some(e=>o.edges[e].kind!==3);e++){let e=o.adj[r].find(e=>(o.edges[e].a===r?o.edges[e].b:o.edges[e].a)!==i);if(e===void 0)break;let t=o.edges[e].a===r?o.edges[e].b:o.edges[e].a,s=xy(o.x[r],o.y[r]),c=xy(o.x[t],o.y[t]);a+=n(c.x-s.x,c.z-s.z),i=r,r=t}if(i<0||a<30)continue;let s=xy(o.x[r],o.y[r]),c=xy(o.x[i],o.y[i]),l=n(c.x-s.x,c.z-s.z);if(l<12)continue;let u=(c.x-s.x)/l,d=(c.z-s.z)/l;e.push({x:s.x-u*3,z:s.z-d*3,hdg:Math.atan2(u,-d)*180/Math.PI,ref:t.ref})}let t=Ny([...o.stands.map(e=>({...xy(o.x[e.node],o.y[e.node]),hdg:e.hdg,ref:e.ref})),...e]);t&&(d.add(t.mesh),p.push(t))}let z=new o_,se=s(c.x),ce=f(c.y),le=e=>e.reduce((t,n)=>({x:t.x+n.x/e.length,z:t.z+n.z/e.length}),{x:0,z:0}),ue=e=>{if(Hy(e,se,ce))return Math.abs(Cy(e))<4e3;if(Math.abs(Cy(e))>2500)return!1;let t=le(e);return n(t.x-se,t.z-ce)<45},de=[],fe=[],pe=[],me=new Set;for(let e of a?.terminals??[]){let t=Sy(e);if(t.length<3)continue;let n=le(t),r=`${Math.round(n.x/8)},${Math.round(n.z/8)},${Math.round(Math.abs(Cy(t))/400)}`;me.has(r)||(me.add(r),fe.push(t))}let he=Qy(e.icao),ge=(e,t)=>e[Math.floor(Gy(t)*e.length)],_e=(a?.aprons??[]).map(Sy).filter(e=>e.length>=3);fe.forEach((e,t)=>{let n=Math.abs(Cy(e)),r=[];for(let t of e)r.push(t.x,-t.z);let i=b1(r),a=Math.max(i.w,i.d)/Math.max(1,Math.min(i.w,i.d)),o=(a>3.2||n<6e3?11:n>6e4?21:n>25e3?18:15)+Gy(t*31+5)*4;pe.push({pts:e,h:o});let s=ge([4940404,4153187,6185568,3428460,5399658],t*23+4),c=ge(he.cladding,t*29+7),l=a>3.2,u={wall:c,roof:ge(he.roofs,t*17+1),bands:l?[[0,.1,0,c,.72],[.1,.9,1,s,1],[.9,1,0,c,1.04]]:[[0,.12,0,c,.7],[.12,.88,1,s,1],[.88,1,0,c,1]],parapet:1.3,parapetColor:c,plant:n>8e3,vault:n>2e4&&a<3.2,overhang:l?1.8:3.2};Vy(z,e,o,u,t),de.push({pts:e,h:o})});let ve=(r[e.icao]?.fireStations??[]).map(e=>xy(e.x,e.y)),ye=e=>{if(ve.some(t=>Hy(e,t.x,t.z)))return!0;if(Math.abs(Cy(e))>8e3)return!1;let t=le(e);return ve.some(e=>n(t.x-e.x,t.z-e.z)<25)};(a?.buildings??[]).forEach((e,t)=>{let r=Sy(e);if(r.length<3||ue(r)||ye(r))return;let i=Math.abs(Cy(r)),a=i>5e3,o=a?$y(r,_e):-1,s=o>=0,c=a?9+Math.min(14,Math.sqrt(i)/9)+Gy(t+999)*3:5+Math.min(12,Math.sqrt(i)/6)+Gy(t+999)*4;s&&(c=Math.max(c,16+Math.min(14,Math.sqrt(i)/10)+Gy(t+31)*3));let l=ge(he.walls,t+7),u=ge(he.roofs,t*13+3),d=a?{wall:l,roof:u,bands:[[0,.06,0,l,.72],[.06,.82,4,l,1],[.82,.93,1,5662063,1],[.93,1,4,l,1.03]],parapet:0,parapetColor:l,plant:!1,vault:s&&Gy(t*3+11)<.55}:{wall:l,roof:u,bands:[[0,.15,0,l,.8],[.15,1,2,l,1]],parapet:.8,parapetColor:l,plant:i>1500};if(Vy(z,r,c,d,t+500),s){let e=Cy(r)>0,i=r[o],a=r[(o+1)%r.length],s=Ry(r,o,e),u=(a.x-i.x)/s.len,d=(a.z-i.z)/s.len,f=Math.min(c-3,Math.max(12,c*.8)),p={x:i.x+u*3+s.nx*.35,z:i.z+d*3+s.nz*.35},m={x:a.x-u*3+s.nx*.35,z:a.z-d*3+s.nz*.35};z.tag(3+f/1e3).color(ge(he.doors,t*7+1)),z.quad({x:p.x,y:0,z:p.z},{x:m.x,y:0,z:m.z},{x:m.x,y:f,z:m.z},{x:p.x,y:f,z:p.z},{x:s.nx,y:0,z:s.nz}),z.tag(0),Uy(z,(p.x+m.x)/2+s.nx*.5,(p.z+m.z)/2+s.nz*.5,n(m.x-p.x,m.z-p.z)+1.6,1.4,Math.atan2(d,u),f,f+1.6,l,.85);for(let e of[p,m])Uy(z,e.x+s.nx*.5,e.z+s.nz*.5,1.4,1.4,Math.atan2(d,u),0,f,l,.8)}de.push({pts:r,h:c})});let be=[],xe=(a?.aprons??[]).map(Sy).filter(e=>e.length>=3),Se=o?[]:Xy(fe,xe);{let e=o?o.stands.map(e=>({...xy(o.x[e.node],o.y[e.node]),hdg:e.hdg,seed:e.node})):Se,t=!!o,n=o?o.stands.map(e=>({...xy(o.x[e.node],o.y[e.node]),hdg:e.hdg,len:e.len,span:e.span})):[],r=o?[]:Yy(fe,e);if(o){let t=Sv(fe,o.stands.map((e,t)=>({ref:e.ref,x:n[t].x,z:n[t].z,hdg:e.hdg,len:e.len,span:e.span,bridges:e.bridges})));for(let n of t)r.push({stand:e[n.me],rot:n.rot,door:n.rot,len:0,ux:1,uz:0,wallAngle:n.wallAngle,placed:{...n,stand:e[n.me]}})}for(let e of r){let{rot:n,door:r,len:i,ux:a,uz:o,wallAngle:s}=e,c=S0,l=E0,u={x:n.x-Math.cos(s)*2.5,z:n.z-Math.sin(s)*2.5};if(t&&e.placed){let t=e.placed;if(c=F0(t).rotFloor,l=F0(t).rotR,be.push(t),e.placed?.link){u=e.placed.link;let t=n.x-Math.cos(s)*2.4,r=n.z-Math.sin(s)*2.4;Wy(z,u,{x:t,z:r},2.8,c,c,2.7,0xc9ced2),z.tag(0),Uy(z,(u.x+t)/2,(u.z+r)/2,.8,.8,s,0,c,7107448)}}z.tag(0),Uy(z,u.x+Math.cos(s)*.25,u.z+Math.sin(s)*.25,.6,5.2,s,c-1.6,c+3.4,1448220),z.tag(0),z.addGeometry(new wa(.6,.7,c+.2,8),7107448,{x:n.x,y:(c+.2)/2,z:n.z}),z.tag(5+c/100);let d=l/Math.cos(Math.PI/16);if(z.addGeometry(new wa(d,d,3.4,16),0x9aa3aa,{x:n.x,y:c+1.7,z:n.z}),z.tag(0),z.addGeometry(new wa(d+.2,d+.2,.4,10),8226445,{x:n.x,y:c+3.6,z:n.z}),z.addGeometry(new wa(d,d,C1,16),7107448,{x:n.x,y:c-C1/2,z:n.z}),t)continue;let f=Math.atan2(o,a),p={x:n.x+a*i*.55,z:n.z+o*i*.55};Wy(z,{x:n.x+a*2.2,z:n.z+o*2.2},{x:p.x+a*2,z:p.z+o*2},2.6,4.6,4.05,2.7,0xc9ced2),Wy(z,p,r,3.1,3.9,3.45,3.1,0xd3d7da),z.tag(5.034),Uy(z,r.x-a*1.5,r.z-o*1.5,3.8,4,f,3.2,6.8,0xb9bfc4),z.tag(0),Uy(z,r.x+a*.6,r.z+o*.6,1.2,3.4,f,3.4,6.5,4278350);let m={x:n.x+a*i*.72,z:n.z+o*i*.72};Uy(z,m.x,m.z,.8,.8,f,.9,3.9,6186347),Uy(z,m.x-o*1.1,m.z+a*1.1,.7,.7,f,.9,3.9,6186347),Uy(z,m.x-o*.55,m.z+a*.55,2.2,3.4,f,.35,1.05,3422268);for(let e of[-1,1]){let t=m.x-o*(.55+e*1.5),n=m.z+a*(.55+e*1.5),r=new wa(.5,.5,.42,12).rotateZ(Math.PI/2).rotateY(-f-Math.PI/2);z.addGeometry(r,1908771,{x:t,y:.5,z:n}),r.dispose();let i=new wa(.22,.22,.46,8).rotateZ(Math.PI/2).rotateY(-f-Math.PI/2);z.addGeometry(i,8226187,{x:t,y:.5,z:n}),i.dispose()}}}let Ce=o?Kv(o):null,we=[...fe,...(a?.buildings??[]).map(Sy).filter(e=>e.length>=3)].map(t2),Te=o?o.stands.map(e=>({...xy(o.x[e.node],o.y[e.node]),hdg:e.hdg,seed:e.node})):Se;{let t=[],r=1/0,a=(e,t)=>{if(!o)return``;let r=``,i=70;for(let a of o.edges){if(a.kind===3||!/^[A-Z]{1,2}\d{0,2}[A-Z]?$/.test(a.ref))continue;let s=xy(o.x[a.a],o.y[a.a]),c=xy(o.x[a.b],o.y[a.b]),l=c.x-s.x,u=c.z-s.z,d=Math.max(0,Math.min(1,((e-s.x)*l+(t-s.z)*u)/(l*l+u*u||1))),f=n(e-s.x-l*d,t-s.z-u*d);f<i&&(i=f,r=a.ref)}return r};for(let e of _){if(e.kind===`I`)continue;let n=/^[A-Z]{1,2}\d{0,2}[A-Z]?$/.test(e.ref)?e.ref:a(e.x,e.z),r=[{text:e.kind===`B`?`${e.runway} CAT II/III`:e.runway,style:`mand`}];n&&r.push({text:n,style:`loc`});let i=-e.uz,o=e.ux;for(let n of[-1,1]){let a=e.w/2+16;t.push({x:e.x+i*a*n-e.ux*2,z:e.z+o*a*n-e.uz*2,fx:-e.ux,fz:-e.uz,parts:r})}}if(o){let e=new Map;o.edges.forEach((t,n)=>{let r=xy(o.x[t.a],o.y[t.a]),i=xy(o.x[t.b],o.y[t.b]);for(let t=Math.floor((Math.min(r.x,i.x)-60)/50);t<=Math.floor((Math.max(r.x,i.x)+60)/50);t++)for(let a=Math.floor((Math.min(r.z,i.z)-60)/50);a<=Math.floor((Math.max(r.z,i.z)+60)/50);a++){let r=`${t},${a}`,i=e.get(r);i?i.push(n):e.set(r,[n])}});let i=(t,r)=>{for(let i of e.get(`${Math.floor(t/50)},${Math.floor(r/50)}`)??[]){let e=o.edges[i],a=xy(o.x[e.a],o.y[e.a]),s=xy(o.x[e.b],o.y[e.b]),c=s.x-a.x,l=s.z-a.z,u=Math.max(0,Math.min(1,((t-a.x)*c+(r-a.z)*l)/(c*c+l*l||1))),d=e.kind===2?30:12;if(n(t-a.x-c*u,r-a.z-l*u)<d+10)return!1}return!xe.some(e=>Hy(e,t,r))&&!we.some(e=>Hy(e.pts,t,r))};r=t.length;for(let e of ay(o))i(e.x,e.z)&&t.push(e)}let s=dy(t,r);if(d.add(s.mesh),p.push(s),g=s,i(e).standard===`faa`){let e=fy(_.filter(e=>e.kind===`A`&&e.runway).map(e=>({x:e.x-e.ux*6,z:e.z-e.uz*6,fx:e.ux,fz:e.uz,text:e.runway})));d.add(e.mesh),p.push(e)}}for(let e of kv(Te,a2(xe,we,Ce,M)))Mv(z,e);let Ee=Yy(fe,Te).map(e=>({a:e.rot,b:e.door})),De=new Set(be.map(e=>e.ref)),Oe=o?o.stands.flatMap((e,t)=>!De.has(e.ref)&&be.some(e=>Math.hypot(e.stand.x-Te[t].x,e.stand.z-Te[t].z)<=B0)?[{ref:e.ref,stand:Te[t]}]:[]):[],ke=new Set([...De,...Oe.map(e=>e.ref)]),B=o?o.stands.map((e,t)=>({ref:e.ref,x:Te[t].x,z:Te[t].z,hdg:e.hdg,bridged:ke.has(e.ref)})):[],Ae=i2(xe,we,Te,Ce,Ee,o?o.stands.map(e=>e.span??60):void 0);for(let e of Ae)z.tag(0).addGeometry(new wa(.3,.55,30,6),0x9aa0a5,{x:e.x,y:15,z:e.z}),Uy(z,e.x,e.z,5,1.2,Gy(Math.round(e.x))*Math.PI,29.6,30.9,7304828);let je=f1({faces:`attr`,fade:`none`}),Me=z.build(),V=new Pi(Me,je);V.castShadow=!0,V.receiveShadow=!0,d.add(V),p.push(je,Me);{let{pos:e,col:t}=e2(de),n=new Wr;n.setAttribute(`position`,new Y(new Float32Array(e),3)),n.setAttribute(`color`,new Y(new Float32Array(t),4));let r=l_(new Si({vertexColors:!0,transparent:!0,depthWrite:!1,side:2})),i=new Pi(n,r);i.renderOrder=-8.8,i.frustumCulled=!1,d.add(i),p.push(n,r)}let Ne=[],H=[],Pe=[],Fe=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]],Ie=(e,t,n,r,i,a)=>{let o=Math.cos(i),s=Math.sin(i);for(let[i,c]of Fe)Ne.push(e+i*n*o-c*r*s,0,t+i*n*s+c*r*o),H.push((i+1)/2,(c+1)/2),Pe.push(a,a*.97,a*.9)};for(let e of Ae)Ie(e.x,e.z,80,80,0,.28);let Le=o?o.stands.map(e=>({...xy(o.x[e.node],o.y[e.node]),hdg:e.hdg})):Se;for(let e of Le){let t=Math.sin(e.hdg*Math.PI/180),n=-Math.cos(e.hdg*Math.PI/180);Ie(e.x-t*18,e.z-n*18,30,42,Math.atan2(n,t)-Math.PI/2,1.25)}let Re=new Wr;Re.setAttribute(`position`,new Y(new Float32Array(Ne),3)),Re.setAttribute(`uv`,new Y(new Float32Array(H),2)),Re.setAttribute(`color`,new Y(new Float32Array(Pe),3));let ze=Ky(),Be=new Si({map:ze,color:0xffd9a8,vertexColors:!0,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2});l_(Be),A_(Be);let Ve=new Pi(Re,Be);Ve.renderOrder=-8.6,Ve.frustumCulled=!1,d.add(Ve),p.push(Re,Be,ze);let He=qy(c);He.castShadow=!0,He.receiveShadow=!0,d.add(He),p.push(He.geometry,He.material);let Ue=Jy(c);d.add(Ue.group),p.push(Ue);let We=b({runways:e.runways,widths:P,standard:i(e).standard,ends:y(e.icao,e.runways,i(e).standard,r[e.icao]?.runwayLights),taxiSegs:N,holds:m,stands:o?o.stands.map(e=>xy(o.x[e.node],o.y[e.node])):[],masts:Ae.map(e=>({...e,h:30}))});We.lights.push({x:s(c.x),y:c.height+.5,z:f(c.y),kind:`obstruction`,color:0xff2a1a});let Ge=new t1(We);d.add(Ge.points);let Ke=new vy(Ge.geometry,We,pe);return d.add(Ke.mesh),{group:d,grass:T,decor:Se,bridgeSites:be,bridgeBare:Oe,sites:B,swept:Ce,lights:Ge,glints:Ke,tower:He,cab:Ue.group,poolMaterial:Be,field:We,apronMaterial:O,signs:g,dispose(){for(let e of p)e.dispose();Ge.dispose(),Ke.dispose()}}}export{h_ as $,Ir as $n,Zt as $t,_1 as A,Pi as An,vp as At,W_ as B,po as Bn,cp as Bt,f0 as C,sa as Cn,Jp as Ct,h1 as D,ht as Dn,Bp as Dt,K1 as E,ie as En,Fp as Et,r1 as F,L as Fn,lp as Ft,y_ as G,Eo as Gn,fr as Gt,B_ as H,Wt as Hn,X as Ht,p1 as I,Vn as In,dp as It,x_ as J,mt as Jn,Wr as Jt,v_ as K,Se as Kn,Sa as Kt,K_ as L,fo as Ln,hp as Lt,b1 as M,ko as Mn,pp as Mt,n1 as N,Oo as Nn,up as Nt,m1 as O,q as On,Vp as Ot,f1 as P,Do as Pn,mp as Pt,p_ as Q,so as Qn,J as Qt,Z_ as R,ds as Rn,ep as Rt,O1 as S,Jr as Sn,um as St,W1 as T,ne as Tn,Lp as Tt,M_ as U,ye as Un,Z as Ut,z_ as V,ma as Vn,Yu as Vt,j_ as W,we as Wn,Gu as Wt,m_ as X,Zn as Xn,Ca as Xt,d_ as Y,_t as Yn,va as Yt,u_ as Z,To as Zn,I as Zt,A0 as _,uo as _n,k as _r,Mh as _t,yy as a,ya as an,go as ar,t_ as at,R0 as b,Ns as bn,qp as bt,Yv as c,wn as cn,le as cr,Bh as ct,Av as d,Xn as dn,ln as dr,uh as dt,Ta as en,ho as er,o_ as et,U0 as f,ga as fn,dn as fr,Rg as ft,T0 as g,Qo as gn,P as gr,zg as gt,w0 as h,de as hn,M as hr,ug as ht,Sy as i,be as in,ys as ir,r_ as it,y1 as j,Si as jn,fp as jt,g1 as k,mn as kn,yp as kt,Jv as l,Mr as ln,G as lr,wh as lt,B0 as m,Hn as mn,A as mr,Ah as mt,o2 as n,pn as nn,ti as nr,l_ as nt,py as o,ps as on,So as or,n_ as ot,H0 as p,Xi as pn,j as pr,xh as pt,T_ as q,F as qn,Y as qt,Yy as r,Li as rn,yt as rr,c_ as rt,Xv as s,bt as sn,ae as sr,yh as st,by as t,wa as tn,hi as tr,s_ as tt,Mv as u,ue as un,K as ur,Oh as ut,I0 as v,Ri as vn,N as vr,Ch as vt,D1 as w,$i as wn,Wp as wt,q1 as x,Ki as xn,pm as xt,F0 as y,ms as yn,O as yr,fm as yt,q_ as z,us as zn,tp as zt};